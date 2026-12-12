import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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

const ecrErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const ecrErrorRepositoryNotFoundException = {
  name: "RepositoryNotFoundException",
  retryable: null,
  schema: Schemas.RepositoryNotFoundException,
};

const ecrErrorServerException = {
  name: "ServerException",
  retryable: null,
  schema: Schemas.ServerException,
};

const ecrErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const ecrErrorUnableToGetUpstreamImageException = {
  name: "UnableToGetUpstreamImageException",
  retryable: null,
  schema: Schemas.UnableToGetUpstreamImageException,
};

const ecrErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const ecrErrorEmptyUploadException = {
  name: "EmptyUploadException",
  retryable: null,
  schema: Schemas.EmptyUploadException,
};

const ecrErrorInvalidLayerException = {
  name: "InvalidLayerException",
  retryable: null,
  schema: Schemas.InvalidLayerException,
};

const ecrErrorKmsException = {
  name: "KmsException",
  retryable: null,
  schema: Schemas.KmsException,
};

const ecrErrorLayerAlreadyExistsException = {
  name: "LayerAlreadyExistsException",
  retryable: null,
  schema: Schemas.LayerAlreadyExistsException,
};

const ecrErrorLayerPartTooSmallException = {
  name: "LayerPartTooSmallException",
  retryable: null,
  schema: Schemas.LayerPartTooSmallException,
};

const ecrErrorUploadNotFoundException = {
  name: "UploadNotFoundException",
  retryable: null,
  schema: Schemas.UploadNotFoundException,
};

const ecrErrorPullThroughCacheRuleAlreadyExistsException = {
  name: "PullThroughCacheRuleAlreadyExistsException",
  retryable: null,
  schema: Schemas.PullThroughCacheRuleAlreadyExistsException,
};

const ecrErrorSecretNotFoundException = {
  name: "SecretNotFoundException",
  retryable: null,
  schema: Schemas.SecretNotFoundException,
};

const ecrErrorUnableToAccessSecretException = {
  name: "UnableToAccessSecretException",
  retryable: null,
  schema: Schemas.UnableToAccessSecretException,
};

const ecrErrorUnableToDecryptSecretValueException = {
  name: "UnableToDecryptSecretValueException",
  retryable: null,
  schema: Schemas.UnableToDecryptSecretValueException,
};

const ecrErrorUnsupportedUpstreamRegistryException = {
  name: "UnsupportedUpstreamRegistryException",
  retryable: null,
  schema: Schemas.UnsupportedUpstreamRegistryException,
};

const ecrErrorInvalidTagParameterException = {
  name: "InvalidTagParameterException",
  retryable: null,
  schema: Schemas.InvalidTagParameterException,
};

const ecrErrorRepositoryAlreadyExistsException = {
  name: "RepositoryAlreadyExistsException",
  retryable: null,
  schema: Schemas.RepositoryAlreadyExistsException,
};

const ecrErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas.TooManyTagsException,
};

const ecrErrorTemplateAlreadyExistsException = {
  name: "TemplateAlreadyExistsException",
  retryable: null,
  schema: Schemas.TemplateAlreadyExistsException,
};

const ecrErrorLifecyclePolicyNotFoundException = {
  name: "LifecyclePolicyNotFoundException",
  retryable: null,
  schema: Schemas.LifecyclePolicyNotFoundException,
};

const ecrErrorPullThroughCacheRuleNotFoundException = {
  name: "PullThroughCacheRuleNotFoundException",
  retryable: null,
  schema: Schemas.PullThroughCacheRuleNotFoundException,
};

const ecrErrorRegistryPolicyNotFoundException = {
  name: "RegistryPolicyNotFoundException",
  retryable: null,
  schema: Schemas.RegistryPolicyNotFoundException,
};

const ecrErrorRepositoryNotEmptyException = {
  name: "RepositoryNotEmptyException",
  retryable: null,
  schema: Schemas.RepositoryNotEmptyException,
};

const ecrErrorTemplateNotFoundException = {
  name: "TemplateNotFoundException",
  retryable: null,
  schema: Schemas.TemplateNotFoundException,
};

const ecrErrorRepositoryPolicyNotFoundException = {
  name: "RepositoryPolicyNotFoundException",
  retryable: null,
  schema: Schemas.RepositoryPolicyNotFoundException,
};

const ecrErrorSigningConfigurationNotFoundException = {
  name: "SigningConfigurationNotFoundException",
  retryable: null,
  schema: Schemas.SigningConfigurationNotFoundException,
};

const ecrErrorExclusionNotFoundException = {
  name: "ExclusionNotFoundException",
  retryable: null,
  schema: Schemas.ExclusionNotFoundException,
};

const ecrErrorImageNotFoundException = {
  name: "ImageNotFoundException",
  retryable: null,
  schema: Schemas.ImageNotFoundException,
};

const ecrErrorScanNotFoundException = {
  name: "ScanNotFoundException",
  retryable: null,
  schema: Schemas.ScanNotFoundException,
};

const ecrErrorReplicationBackfillNotFoundException = {
  name: "ReplicationBackfillNotFoundException",
  retryable: null,
  schema: Schemas.ReplicationBackfillNotFoundException,
};

const ecrErrorLayerInaccessibleException = {
  name: "LayerInaccessibleException",
  retryable: null,
  schema: Schemas.LayerInaccessibleException,
};

const ecrErrorLayersNotFoundException = {
  name: "LayersNotFoundException",
  retryable: null,
  schema: Schemas.LayersNotFoundException,
};

const ecrErrorUnableToGetUpstreamLayerException = {
  name: "UnableToGetUpstreamLayerException",
  retryable: null,
  schema: Schemas.UnableToGetUpstreamLayerException,
};

const ecrErrorLifecyclePolicyPreviewNotFoundException = {
  name: "LifecyclePolicyPreviewNotFoundException",
  retryable: null,
  schema: Schemas.LifecyclePolicyPreviewNotFoundException,
};

const ecrErrorUnableToListUpstreamImageReferrersException = {
  name: "UnableToListUpstreamImageReferrersException",
  retryable: null,
  schema: Schemas.UnableToListUpstreamImageReferrersException,
};

const ecrErrorImageAlreadyExistsException = {
  name: "ImageAlreadyExistsException",
  retryable: null,
  schema: Schemas.ImageAlreadyExistsException,
};

const ecrErrorImageDigestDoesNotMatchException = {
  name: "ImageDigestDoesNotMatchException",
  retryable: null,
  schema: Schemas.ImageDigestDoesNotMatchException,
};

const ecrErrorImageTagAlreadyExistsException = {
  name: "ImageTagAlreadyExistsException",
  retryable: null,
  schema: Schemas.ImageTagAlreadyExistsException,
};

const ecrErrorReferencedImagesNotFoundException = {
  name: "ReferencedImagesNotFoundException",
  retryable: null,
  schema: Schemas.ReferencedImagesNotFoundException,
};

const ecrErrorBlockedByOrganizationPolicyException = {
  name: "BlockedByOrganizationPolicyException",
  retryable: null,
  schema: Schemas.BlockedByOrganizationPolicyException,
};

const ecrErrorExclusionAlreadyExistsException = {
  name: "ExclusionAlreadyExistsException",
  retryable: null,
  schema: Schemas.ExclusionAlreadyExistsException,
};

const ecrErrorImageArchivedException = {
  name: "ImageArchivedException",
  retryable: null,
  schema: Schemas.ImageArchivedException,
};

const ecrErrorUnsupportedImageTypeException = {
  name: "UnsupportedImageTypeException",
  retryable: null,
  schema: Schemas.UnsupportedImageTypeException,
};

const ecrErrorLifecyclePolicyPreviewInProgressException = {
  name: "LifecyclePolicyPreviewInProgressException",
  retryable: null,
  schema: Schemas.LifecyclePolicyPreviewInProgressException,
};

const ecrErrorReplicationBackfillInProgressException = {
  name: "ReplicationBackfillInProgressException",
  retryable: null,
  schema: Schemas.ReplicationBackfillInProgressException,
};

const ecrErrorReplicationBackfillInvalidStatusException = {
  name: "ReplicationBackfillInvalidStatusException",
  retryable: null,
  schema: Schemas.ReplicationBackfillInvalidStatusException,
};

const ecrErrorImageStorageClassUpdateNotSupportedException = {
  name: "ImageStorageClassUpdateNotSupportedException",
  retryable: null,
  schema: Schemas.ImageStorageClassUpdateNotSupportedException,
};

const ecrErrorInvalidLayerPartException = {
  name: "InvalidLayerPartException",
  retryable: null,
  schema: Schemas.InvalidLayerPartException,
};

const batchCheckLayerAvailabilityOperation = () =>
  ({
    name: "BatchCheckLayerAvailability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchCheckLayerAvailabilityRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchCheckLayerAvailabilityRequest,
    output: Schemas.BatchCheckLayerAvailabilityResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const batchDeleteImageOperation = () =>
  ({
    name: "BatchDeleteImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchDeleteImageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchDeleteImageRequest,
    output: Schemas.BatchDeleteImageResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const batchGetImageOperation = () =>
  ({
    name: "BatchGetImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.BatchGetImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetImageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetImageRequest,
    output: Schemas.BatchGetImageResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorUnableToGetUpstreamImageException,
      ecrErrorServerException,
    ],
  }) as const;

const batchGetRepositoryScanningConfigurationOperation = () =>
  ({
    name: "BatchGetRepositoryScanningConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetRepositoryScanningConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetRepositoryScanningConfigurationRequest,
    output: Schemas.BatchGetRepositoryScanningConfigurationResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const completeLayerUploadOperation = () =>
  ({
    name: "CompleteLayerUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CompleteLayerUploadRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CompleteLayerUploadRequest,
    output: Schemas.CompleteLayerUploadResponse,
    errors: [
      ecrErrorEmptyUploadException,
      ecrErrorInvalidLayerException,
      ecrErrorInvalidParameterException,
      ecrErrorKmsException,
      ecrErrorLayerAlreadyExistsException,
      ecrErrorLayerPartTooSmallException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorUploadNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const createPullThroughCacheRuleOperation = () =>
  ({
    name: "CreatePullThroughCacheRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreatePullThroughCacheRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreatePullThroughCacheRuleRequest,
    output: Schemas.CreatePullThroughCacheRuleResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorPullThroughCacheRuleAlreadyExistsException,
      ecrErrorSecretNotFoundException,
      ecrErrorUnableToAccessSecretException,
      ecrErrorUnableToDecryptSecretValueException,
      ecrErrorUnsupportedUpstreamRegistryException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const createRepositoryOperation = () =>
  ({
    name: "CreateRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.CreateRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateRepositoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateRepositoryRequest,
    output: Schemas.CreateRepositoryResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorInvalidTagParameterException,
      ecrErrorKmsException,
      ecrErrorLimitExceededException,
      ecrErrorRepositoryAlreadyExistsException,
      ecrErrorTooManyTagsException,
      ecrErrorServerException,
    ],
  }) as const;

const createRepositoryCreationTemplateOperation = () =>
  ({
    name: "CreateRepositoryCreationTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.CreateRepositoryCreationTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateRepositoryCreationTemplateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateRepositoryCreationTemplateRequest,
    output: Schemas.CreateRepositoryCreationTemplateResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorTemplateAlreadyExistsException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const deleteLifecyclePolicyOperation = () =>
  ({
    name: "DeleteLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteLifecyclePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteLifecyclePolicyRequest,
    output: Schemas.DeleteLifecyclePolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLifecyclePolicyNotFoundException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const deletePullThroughCacheRuleOperation = () =>
  ({
    name: "DeletePullThroughCacheRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeletePullThroughCacheRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeletePullThroughCacheRuleRequest,
    output: Schemas.DeletePullThroughCacheRuleResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorPullThroughCacheRuleNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const deleteRegistryPolicyOperation = () =>
  ({
    name: "DeleteRegistryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteRegistryPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteRegistryPolicyRequest,
    output: Schemas.DeleteRegistryPolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRegistryPolicyNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const deleteRepositoryOperation = () =>
  ({
    name: "DeleteRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DeleteRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteRepositoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteRepositoryRequest,
    output: Schemas.DeleteRepositoryResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorKmsException,
      ecrErrorRepositoryNotEmptyException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const deleteRepositoryCreationTemplateOperation = () =>
  ({
    name: "DeleteRepositoryCreationTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryCreationTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteRepositoryCreationTemplateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteRepositoryCreationTemplateRequest,
    output: Schemas.DeleteRepositoryCreationTemplateResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorTemplateNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const deleteRepositoryPolicyOperation = () =>
  ({
    name: "DeleteRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteRepositoryPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteRepositoryPolicyRequest,
    output: Schemas.DeleteRepositoryPolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorRepositoryPolicyNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const deleteSigningConfigurationOperation = () =>
  ({
    name: "DeleteSigningConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DeleteSigningConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteSigningConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteSigningConfigurationRequest,
    output: Schemas.DeleteSigningConfigurationResponse,
    errors: [
      ecrErrorSigningConfigurationNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const deregisterPullTimeUpdateExclusionOperation = () =>
  ({
    name: "DeregisterPullTimeUpdateExclusion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DeregisterPullTimeUpdateExclusion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterPullTimeUpdateExclusionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterPullTimeUpdateExclusionRequest,
    output: Schemas.DeregisterPullTimeUpdateExclusionResponse,
    errors: [
      ecrErrorExclusionNotFoundException,
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const describeImageReplicationStatusOperation = () =>
  ({
    name: "DescribeImageReplicationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeImageReplicationStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeImageReplicationStatusRequest,
    output: Schemas.DescribeImageReplicationStatusResponse,
    errors: [
      ecrErrorImageNotFoundException,
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const describeImageScanFindingsOperation = () =>
  ({
    name: "DescribeImageScanFindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribeImageScanFindingsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeImageScanFindingsRequest,
    output: Schemas.DescribeImageScanFindingsResponse,
    errors: [
      ecrErrorImageNotFoundException,
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorScanNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const describeImageSigningStatusOperation = () =>
  ({
    name: "DescribeImageSigningStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DescribeImageSigningStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeImageSigningStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeImageSigningStatusRequest,
    output: Schemas.DescribeImageSigningStatusResponse,
    errors: [
      ecrErrorImageNotFoundException,
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const describeImagesOperation = () =>
  ({
    name: "DescribeImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DescribeImages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribeImagesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeImagesRequest,
    output: Schemas.DescribeImagesResponse,
    errors: [
      ecrErrorImageNotFoundException,
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const describePullThroughCacheRulesOperation = () =>
  ({
    name: "DescribePullThroughCacheRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribePullThroughCacheRulesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePullThroughCacheRulesRequest,
    output: Schemas.DescribePullThroughCacheRulesResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorPullThroughCacheRuleNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const describeRegistryOperation = () =>
  ({
    name: "DescribeRegistry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DescribeRegistry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeRegistryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeRegistryRequest,
    output: Schemas.DescribeRegistryResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const describeReplicationBackfillResultsOperation = () =>
  ({
    name: "DescribeReplicationBackfillResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DescribeReplicationBackfillResults",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribeReplicationBackfillResultsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeReplicationBackfillResultsRequest,
    output: Schemas.DescribeReplicationBackfillResultsResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorReplicationBackfillNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const describeRepositoriesOperation = () =>
  ({
    name: "DescribeRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DescribeRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribeRepositoriesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeRepositoriesRequest,
    output: Schemas.DescribeRepositoriesResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const describeRepositoryCreationTemplatesOperation = () =>
  ({
    name: "DescribeRepositoryCreationTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.DescribeRepositoryCreationTemplates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribeRepositoryCreationTemplatesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeRepositoryCreationTemplatesRequest,
    output: Schemas.DescribeRepositoryCreationTemplatesResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const getAccountSettingOperation = () =>
  ({
    name: "GetAccountSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.GetAccountSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetAccountSettingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetAccountSettingRequest,
    output: Schemas.GetAccountSettingResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const getAuthorizationTokenOperation = () =>
  ({
    name: "GetAuthorizationToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetAuthorizationTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetAuthorizationTokenRequest,
    output: Schemas.GetAuthorizationTokenResponse,
    errors: [ecrErrorInvalidParameterException, ecrErrorServerException],
  }) as const;

const getDownloadUrlForLayerOperation = () =>
  ({
    name: "GetDownloadUrlForLayer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetDownloadUrlForLayerRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDownloadUrlForLayerRequest,
    output: Schemas.GetDownloadUrlForLayerResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLayerInaccessibleException,
      ecrErrorLayersNotFoundException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorUnableToGetUpstreamLayerException,
      ecrErrorServerException,
    ],
  }) as const;

const getLifecyclePolicyOperation = () =>
  ({
    name: "GetLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetLifecyclePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetLifecyclePolicyRequest,
    output: Schemas.GetLifecyclePolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLifecyclePolicyNotFoundException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const getLifecyclePolicyPreviewOperation = () =>
  ({
    name: "GetLifecyclePolicyPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.GetLifecyclePolicyPreviewRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetLifecyclePolicyPreviewRequest,
    output: Schemas.GetLifecyclePolicyPreviewResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLifecyclePolicyPreviewNotFoundException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const getRegistryPolicyOperation = () =>
  ({
    name: "GetRegistryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRegistryPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRegistryPolicyRequest,
    output: Schemas.GetRegistryPolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRegistryPolicyNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const getRegistryScanningConfigurationOperation = () =>
  ({
    name: "GetRegistryScanningConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRegistryScanningConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRegistryScanningConfigurationRequest,
    output: Schemas.GetRegistryScanningConfigurationResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const getRepositoryPolicyOperation = () =>
  ({
    name: "GetRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRepositoryPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRepositoryPolicyRequest,
    output: Schemas.GetRepositoryPolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorRepositoryPolicyNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const getSigningConfigurationOperation = () =>
  ({
    name: "GetSigningConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.GetSigningConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetSigningConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetSigningConfigurationRequest,
    output: Schemas.GetSigningConfigurationResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorSigningConfigurationNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const initiateLayerUploadOperation = () =>
  ({
    name: "InitiateLayerUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.InitiateLayerUploadRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.InitiateLayerUploadRequest,
    output: Schemas.InitiateLayerUploadResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorKmsException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const listImageReferrersOperation = () =>
  ({
    name: "ListImageReferrers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.ListImageReferrers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListImageReferrersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListImageReferrersRequest,
    output: Schemas.ListImageReferrersResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorUnableToListUpstreamImageReferrersException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const listImagesOperation = () =>
  ({
    name: "ListImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.ListImages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListImagesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListImagesRequest,
    output: Schemas.ListImagesResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const listPullTimeUpdateExclusionsOperation = () =>
  ({
    name: "ListPullTimeUpdateExclusions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.ListPullTimeUpdateExclusions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListPullTimeUpdateExclusionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPullTimeUpdateExclusionsRequest,
    output: Schemas.ListPullTimeUpdateExclusionsResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const listReplicationBackfillsOperation = () =>
  ({
    name: "ListReplicationBackfills",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.ListReplicationBackfills",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListReplicationBackfillsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListReplicationBackfillsRequest,
    output: Schemas.ListReplicationBackfillsResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const putAccountSettingOperation = () =>
  ({
    name: "PutAccountSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutAccountSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutAccountSettingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutAccountSettingRequest,
    output: Schemas.PutAccountSettingResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const putImageOperation = () =>
  ({
    name: "PutImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutImageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutImageRequest,
    output: Schemas.PutImageResponse,
    errors: [
      ecrErrorImageAlreadyExistsException,
      ecrErrorImageDigestDoesNotMatchException,
      ecrErrorImageTagAlreadyExistsException,
      ecrErrorInvalidParameterException,
      ecrErrorKmsException,
      ecrErrorLayersNotFoundException,
      ecrErrorLimitExceededException,
      ecrErrorReferencedImagesNotFoundException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const putImageScanningConfigurationOperation = () =>
  ({
    name: "PutImageScanningConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutImageScanningConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutImageScanningConfigurationRequest,
    output: Schemas.PutImageScanningConfigurationResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const putImageTagMutabilityOperation = () =>
  ({
    name: "PutImageTagMutability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutImageTagMutabilityRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutImageTagMutabilityRequest,
    output: Schemas.PutImageTagMutabilityResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const putLifecyclePolicyOperation = () =>
  ({
    name: "PutLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutLifecyclePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutLifecyclePolicyRequest,
    output: Schemas.PutLifecyclePolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const putRegistryPolicyOperation = () =>
  ({
    name: "PutRegistryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutRegistryPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutRegistryPolicyRequest,
    output: Schemas.PutRegistryPolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const putRegistryScanningConfigurationOperation = () =>
  ({
    name: "PutRegistryScanningConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutRegistryScanningConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutRegistryScanningConfigurationRequest,
    output: Schemas.PutRegistryScanningConfigurationResponse,
    errors: [
      ecrErrorBlockedByOrganizationPolicyException,
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const putReplicationConfigurationOperation = () =>
  ({
    name: "PutReplicationConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutReplicationConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutReplicationConfigurationRequest,
    output: Schemas.PutReplicationConfigurationResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const putSigningConfigurationOperation = () =>
  ({
    name: "PutSigningConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.PutSigningConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutSigningConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutSigningConfigurationRequest,
    output: Schemas.PutSigningConfigurationResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const registerPullTimeUpdateExclusionOperation = () =>
  ({
    name: "RegisterPullTimeUpdateExclusion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.RegisterPullTimeUpdateExclusion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterPullTimeUpdateExclusionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterPullTimeUpdateExclusionRequest,
    output: Schemas.RegisterPullTimeUpdateExclusionResponse,
    errors: [
      ecrErrorExclusionAlreadyExistsException,
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const setRepositoryPolicyOperation = () =>
  ({
    name: "SetRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetRepositoryPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetRepositoryPolicyRequest,
    output: Schemas.SetRepositoryPolicyResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const startImageScanOperation = () =>
  ({
    name: "StartImageScan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.StartImageScan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartImageScanRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartImageScanRequest,
    output: Schemas.StartImageScanResponse,
    errors: [
      ecrErrorImageArchivedException,
      ecrErrorImageNotFoundException,
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorUnsupportedImageTypeException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const startLifecyclePolicyPreviewOperation = () =>
  ({
    name: "StartLifecyclePolicyPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartLifecyclePolicyPreviewRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartLifecyclePolicyPreviewRequest,
    output: Schemas.StartLifecyclePolicyPreviewResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLifecyclePolicyNotFoundException,
      ecrErrorLifecyclePolicyPreviewInProgressException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const startReplicationBackfillOperation = () =>
  ({
    name: "StartReplicationBackfill",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.StartReplicationBackfill",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartReplicationBackfillRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartReplicationBackfillRequest,
    output: Schemas.StartReplicationBackfillResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorLimitExceededException,
      ecrErrorReplicationBackfillInProgressException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const stopReplicationBackfillOperation = () =>
  ({
    name: "StopReplicationBackfill",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.StopReplicationBackfill",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopReplicationBackfillRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopReplicationBackfillRequest,
    output: Schemas.StopReplicationBackfillResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorReplicationBackfillInvalidStatusException,
      ecrErrorReplicationBackfillNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorInvalidTagParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorTooManyTagsException,
      ecrErrorServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorInvalidTagParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorTooManyTagsException,
      ecrErrorServerException,
    ],
  }) as const;

const updateImageStorageClassOperation = () =>
  ({
    name: "UpdateImageStorageClass",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.UpdateImageStorageClass",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateImageStorageClassRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateImageStorageClassRequest,
    output: Schemas.UpdateImageStorageClassResponse,
    errors: [
      ecrErrorImageNotFoundException,
      ecrErrorImageStorageClassUpdateNotSupportedException,
      ecrErrorInvalidParameterException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const updatePullThroughCacheRuleOperation = () =>
  ({
    name: "UpdatePullThroughCacheRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.UpdatePullThroughCacheRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdatePullThroughCacheRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdatePullThroughCacheRuleRequest,
    output: Schemas.UpdatePullThroughCacheRuleResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorPullThroughCacheRuleNotFoundException,
      ecrErrorSecretNotFoundException,
      ecrErrorUnableToAccessSecretException,
      ecrErrorUnableToDecryptSecretValueException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const updateRepositoryCreationTemplateOperation = () =>
  ({
    name: "UpdateRepositoryCreationTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.UpdateRepositoryCreationTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateRepositoryCreationTemplateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateRepositoryCreationTemplateRequest,
    output: Schemas.UpdateRepositoryCreationTemplateResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorTemplateNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

const uploadLayerPartOperation = () =>
  ({
    name: "UploadLayerPart",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.UploadLayerPart",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UploadLayerPartRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UploadLayerPartRequest,
    output: Schemas.UploadLayerPartResponse,
    errors: [
      ecrErrorInvalidLayerPartException,
      ecrErrorInvalidParameterException,
      ecrErrorKmsException,
      ecrErrorLimitExceededException,
      ecrErrorRepositoryNotFoundException,
      ecrErrorUploadNotFoundException,
      ecrErrorServerException,
    ],
  }) as const;

const validatePullThroughCacheRuleOperation = () =>
  ({
    name: "ValidatePullThroughCacheRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonEC2ContainerRegistry_V20150921.ValidatePullThroughCacheRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ValidatePullThroughCacheRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ValidatePullThroughCacheRuleRequest,
    output: Schemas.ValidatePullThroughCacheRuleResponse,
    errors: [
      ecrErrorInvalidParameterException,
      ecrErrorPullThroughCacheRuleNotFoundException,
      ecrErrorValidationException,
      ecrErrorServerException,
    ],
  }) as const;

/** Checks the availability of one or more image layers in a repository. */
export const makeBatchCheckLayerAvailability = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(batchCheckLayerAvailabilityOperation()),
  );

/** Deletes a list of specified images within a repository. Images are specified with either an imageTag or imageDigest. */
export const makeBatchDeleteImage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(batchDeleteImageOperation()),
  );

/** Gets detailed information for an image. Images are specified with either an imageTag or imageDigest. */
export const makeBatchGetImage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(batchGetImageOperation()),
  );

/** Gets the scanning configuration for one or more repositories. */
export const makeBatchGetRepositoryScanningConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(
      batchGetRepositoryScanningConfigurationOperation(),
    ),
  );

/** Informs Amazon ECR that the image layer upload has completed for a specified registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. */
export const makeCompleteLayerUpload = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(completeLayerUploadOperation()),
  );

/** Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an upstream registry source in your Amazon ECR private registry. For more information, see Using pull through cache rules in the Amazon Elastic Container Registry User Guide. */
export const makeCreatePullThroughCacheRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(createPullThroughCacheRuleOperation()),
  );

/** Creates a repository. For more information, see Amazon ECR repositories in the Amazon Elastic Container Registry User Guide. */
export const makeCreateRepository = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(createRepositoryOperation()),
  );

/** Creates a repository creation template. This template is used to define the settings for repositories created by Amazon ECR on your behalf. For example, repositories created through pull through cache actions. For more information, see Private repository creation templates in the Amazon Elastic Container Registry User Guide. */
export const makeCreateRepositoryCreationTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(createRepositoryCreationTemplateOperation()),
  );

/** Deletes the lifecycle policy associated with the specified repository. */
export const makeDeleteLifecyclePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deleteLifecyclePolicyOperation()),
  );

/** Deletes a pull through cache rule. */
export const makeDeletePullThroughCacheRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deletePullThroughCacheRuleOperation()),
  );

/** Deletes the registry permissions policy. */
export const makeDeleteRegistryPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deleteRegistryPolicyOperation()),
  );

/** Deletes a repository. If the repository isn't empty, you must either delete the contents of the repository or use the force option to delete the repository and have Amazon ECR delete all of its contents on your behalf. */
export const makeDeleteRepository = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deleteRepositoryOperation()),
  );

/** Deletes a repository creation template. */
export const makeDeleteRepositoryCreationTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deleteRepositoryCreationTemplateOperation()),
  );

/** Deletes the repository policy associated with the specified repository. */
export const makeDeleteRepositoryPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deleteRepositoryPolicyOperation()),
  );

/** Deletes the registry's signing configuration. Images pushed after deletion of the signing configuration will no longer be automatically signed. */
export const makeDeleteSigningConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deleteSigningConfigurationOperation()),
  );

/** Removes a principal from the pull time update exclusion list for a registry. Once removed, Amazon ECR will resume updating the pull time if the specified principal pulls an image. */
export const makeDeregisterPullTimeUpdateExclusion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(deregisterPullTimeUpdateExclusionOperation()),
  );

/** Returns the replication status for a specified image. */
export const makeDescribeImageReplicationStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(describeImageReplicationStatusOperation()),
  );

/** Returns the scan findings for the specified image. This call returns one page. Use describeImageScanFindingsPages to read subsequent pages. */
export const makeDescribeImageScanFindings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(describeImageScanFindingsOperation()),
  );

/** Returns the signing status for a specified image. If the image matched signing rules that reference different signing profiles, a status is returned for each profile. */
export const makeDescribeImageSigningStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(describeImageSigningStatusOperation()),
  );

/** Returns metadata about the images in a repository. This call returns one page. Use describeImagesPages to read subsequent pages. */
export const makeDescribeImages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(describeImagesOperation()),
  );

/** Returns the pull through cache rules for a registry. This call returns one page. Use describePullThroughCacheRulesPages to read subsequent pages. */
export const makeDescribePullThroughCacheRules = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(describePullThroughCacheRulesOperation()),
  );

/** Describes the settings for a registry. The replication configuration for a repository can be created or updated with the PutReplicationConfiguration API action. */
export const makeDescribeRegistry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(describeRegistryOperation()),
  );

/** Returns the status, progress, and per-image results for a replication backfill. The backfill to describe is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. This call returns one page. Use describeReplicationBackfillResultsPages to read subsequent pages. */
export const makeDescribeReplicationBackfillResults = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(
      describeReplicationBackfillResultsOperation(),
    ),
  );

/** Describes image repositories in a registry. This call returns one page. Use describeRepositoriesPages to read subsequent pages. */
export const makeDescribeRepositories = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(describeRepositoriesOperation()),
  );

/** Returns details about the repository creation templates in a registry. The prefixes request parameter can be used to return the details for a specific repository creation template. This call returns one page. Use describeRepositoryCreationTemplatesPages to read subsequent pages. */
export const makeDescribeRepositoryCreationTemplates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(
      describeRepositoryCreationTemplatesOperation(),
    ),
  );

/** Retrieves the account setting value for the specified setting name. */
export const makeGetAccountSetting = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getAccountSettingOperation()),
  );

/** Retrieves an authorization token. An authorization token represents your IAM authentication credentials and can be used to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. */
export const makeGetAuthorizationToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getAuthorizationTokenOperation()),
  );

/** Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image. */
export const makeGetDownloadUrlForLayer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getDownloadUrlForLayerOperation()),
  );

/** Retrieves the lifecycle policy for the specified repository. */
export const makeGetLifecyclePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getLifecyclePolicyOperation()),
  );

/** Retrieves the results of the lifecycle policy preview request for the specified repository. This call returns one page. Use getLifecyclePolicyPreviewPages to read subsequent pages. */
export const makeGetLifecyclePolicyPreview = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getLifecyclePolicyPreviewOperation()),
  );

/** Retrieves the permissions policy for a registry. */
export const makeGetRegistryPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getRegistryPolicyOperation()),
  );

/** Retrieves the scanning configuration for a registry. */
export const makeGetRegistryScanningConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getRegistryScanningConfigurationOperation()),
  );

/** Retrieves the repository policy for the specified repository. */
export const makeGetRepositoryPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getRepositoryPolicyOperation()),
  );

/** Retrieves the registry's signing configuration, which defines rules for automatically signing images using Amazon Web Services Signer. */
export const makeGetSigningConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(getSigningConfigurationOperation()),
  );

/** Notifies Amazon ECR that you intend to upload an image layer. */
export const makeInitiateLayerUpload = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(initiateLayerUploadOperation()),
  );

/** Lists the artifacts associated with a specified subject image. */
export const makeListImageReferrers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(listImageReferrersOperation()),
  );

/** Lists all the image IDs for the specified repository. This call returns one page. Use listImagesPages to read subsequent pages. */
export const makeListImages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(listImagesOperation()),
  );

/** Lists the IAM principals that are excluded from having their image pull times recorded. */
export const makeListPullTimeUpdateExclusions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(listPullTimeUpdateExclusionsOperation()),
  );

/** Lists the replication backfills for a registry, including their status and progress. This call returns one page. Use listReplicationBackfillsPages to read subsequent pages. */
export const makeListReplicationBackfills = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(listReplicationBackfillsOperation()),
  );

/** List the tags for an Amazon ECR resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(listTagsForResourceOperation()),
  );

/** Allows you to change the basic scan type version or registry policy scope. */
export const makePutAccountSetting = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putAccountSettingOperation()),
  );

/** Creates or updates the image manifest and tags associated with an image. */
export const makePutImage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putImageOperation()),
  );

/** The PutImageScanningConfiguration API is being deprecated, in favor of specifying the image scanning configuration at the registry level. For more information, see PutRegistryScanningConfiguration. */
export const makePutImageScanningConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putImageScanningConfigurationOperation()),
  );

/** Updates the image tag mutability settings for the specified repository. For more information, see Image tag mutability in the Amazon Elastic Container Registry User Guide. */
export const makePutImageTagMutability = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putImageTagMutabilityOperation()),
  );

/** Creates or updates the lifecycle policy for the specified repository. For more information, see Lifecycle policy template. */
export const makePutLifecyclePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putLifecyclePolicyOperation()),
  );

/** Creates or updates the permissions policy for your registry. */
export const makePutRegistryPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putRegistryPolicyOperation()),
  );

/** Creates or updates the scanning configuration for your private registry. */
export const makePutRegistryScanningConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putRegistryScanningConfigurationOperation()),
  );

/** Creates or updates the replication configuration for a registry. The existing replication configuration for a repository can be retrieved with the DescribeRegistry API action. The first time the PutReplicationConfiguration API is called, a service-linked IAM role is created in your account for the replication process. For more information, see Using service-linked roles for Amazon ECR in the Amazon Elastic Container Registry User Guide. For more information on the custom role for replication, see Creating an IAM role for replication. */
export const makePutReplicationConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putReplicationConfigurationOperation()),
  );

/** Creates or updates the registry's signing configuration, which defines rules for automatically signing images with Amazon Web Services Signer. */
export const makePutSigningConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(putSigningConfigurationOperation()),
  );

/** Adds an IAM principal to the pull time update exclusion list for a registry. Amazon ECR will not record the pull time if an excluded principal pulls an image. */
export const makeRegisterPullTimeUpdateExclusion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(registerPullTimeUpdateExclusionOperation()),
  );

/** Applies a repository policy to the specified repository to control access permissions. For more information, see Amazon ECR Repository policies in the Amazon Elastic Container Registry User Guide. */
export const makeSetRepositoryPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(setRepositoryPolicyOperation()),
  );

/** Starts a basic image vulnerability scan. */
export const makeStartImageScan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(startImageScanOperation()),
  );

/** Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository. */
export const makeStartLifecyclePolicyPreview = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(startLifecyclePolicyPreviewOperation()),
  );

/** Starts a replication backfill for a registry. A replication backfill replicates a registry's existing images that match its replication configuration to the specified destination. Use the DescribeReplicationBackfillResults operation to monitor the progress of a replication backfill, and to retrieve its per-image results after it reaches a terminal status. */
export const makeStartReplicationBackfill = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(startReplicationBackfillOperation()),
  );

/** Stops an in progress replication backfill for a registry. The backfill to stop is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. */
export const makeStopReplicationBackfill = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(stopReplicationBackfillOperation()),
  );

/** Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(untagResourceOperation()),
  );

/** Transitions an image between storage classes. You can transition images from Amazon ECR standard storage class to Amazon ECR archival storage class for long-term storage, or restore archived images back to Amazon ECR standard. */
export const makeUpdateImageStorageClass = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(updateImageStorageClassOperation()),
  );

/** Updates an existing pull through cache rule. */
export const makeUpdatePullThroughCacheRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(updatePullThroughCacheRuleOperation()),
  );

/** Updates an existing repository creation template. */
export const makeUpdateRepositoryCreationTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(updateRepositoryCreationTemplateOperation()),
  );

/** Uploads an image layer part to Amazon ECR. */
export const makeUploadLayerPart = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(uploadLayerPartOperation()),
  );

/** Validates an existing pull through cache rule for an upstream registry that requires authentication. This will retrieve the contents of the Amazon Web Services Secrets Manager secret, verify the syntax, and then validate that authentication to the upstream registry is successful. */
export const makeValidatePullThroughCacheRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ecrService)(validatePullThroughCacheRuleOperation()),
  );

/** The makeECRClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeECRClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ecrService);
  const bindOperationPages = aws.bindOperationPages(ecrService);
  const describeImageScanFindingsOperationDefinition =
    describeImageScanFindingsOperation();
  const describeImagesOperationDefinition = describeImagesOperation();
  const describePullThroughCacheRulesOperationDefinition =
    describePullThroughCacheRulesOperation();
  const describeReplicationBackfillResultsOperationDefinition =
    describeReplicationBackfillResultsOperation();
  const describeRepositoriesOperationDefinition =
    describeRepositoriesOperation();
  const describeRepositoryCreationTemplatesOperationDefinition =
    describeRepositoryCreationTemplatesOperation();
  const getLifecyclePolicyPreviewOperationDefinition =
    getLifecyclePolicyPreviewOperation();
  const listImagesOperationDefinition = listImagesOperation();
  const listReplicationBackfillsOperationDefinition =
    listReplicationBackfillsOperation();
  return {
    /** Checks the availability of one or more image layers in a repository. */
    batchCheckLayerAvailability: bindOperation(
      batchCheckLayerAvailabilityOperation(),
    ),
    /** Deletes a list of specified images within a repository. Images are specified with either an imageTag or imageDigest. */
    batchDeleteImage: bindOperation(batchDeleteImageOperation()),
    /** Gets detailed information for an image. Images are specified with either an imageTag or imageDigest. */
    batchGetImage: bindOperation(batchGetImageOperation()),
    /** Gets the scanning configuration for one or more repositories. */
    batchGetRepositoryScanningConfiguration: bindOperation(
      batchGetRepositoryScanningConfigurationOperation(),
    ),
    /** Informs Amazon ECR that the image layer upload has completed for a specified registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. */
    completeLayerUpload: bindOperation(completeLayerUploadOperation()),
    /** Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an upstream registry source in your Amazon ECR private registry. For more information, see Using pull through cache rules in the Amazon Elastic Container Registry User Guide. */
    createPullThroughCacheRule: bindOperation(
      createPullThroughCacheRuleOperation(),
    ),
    /** Creates a repository. For more information, see Amazon ECR repositories in the Amazon Elastic Container Registry User Guide. */
    createRepository: bindOperation(createRepositoryOperation()),
    /** Creates a repository creation template. This template is used to define the settings for repositories created by Amazon ECR on your behalf. For example, repositories created through pull through cache actions. For more information, see Private repository creation templates in the Amazon Elastic Container Registry User Guide. */
    createRepositoryCreationTemplate: bindOperation(
      createRepositoryCreationTemplateOperation(),
    ),
    /** Deletes the lifecycle policy associated with the specified repository. */
    deleteLifecyclePolicy: bindOperation(deleteLifecyclePolicyOperation()),
    /** Deletes a pull through cache rule. */
    deletePullThroughCacheRule: bindOperation(
      deletePullThroughCacheRuleOperation(),
    ),
    /** Deletes the registry permissions policy. */
    deleteRegistryPolicy: bindOperation(deleteRegistryPolicyOperation()),
    /** Deletes a repository. If the repository isn't empty, you must either delete the contents of the repository or use the force option to delete the repository and have Amazon ECR delete all of its contents on your behalf. */
    deleteRepository: bindOperation(deleteRepositoryOperation()),
    /** Deletes a repository creation template. */
    deleteRepositoryCreationTemplate: bindOperation(
      deleteRepositoryCreationTemplateOperation(),
    ),
    /** Deletes the repository policy associated with the specified repository. */
    deleteRepositoryPolicy: bindOperation(deleteRepositoryPolicyOperation()),
    /** Deletes the registry's signing configuration. Images pushed after deletion of the signing configuration will no longer be automatically signed. */
    deleteSigningConfiguration: bindOperation(
      deleteSigningConfigurationOperation(),
    ),
    /** Removes a principal from the pull time update exclusion list for a registry. Once removed, Amazon ECR will resume updating the pull time if the specified principal pulls an image. */
    deregisterPullTimeUpdateExclusion: bindOperation(
      deregisterPullTimeUpdateExclusionOperation(),
    ),
    /** Returns the replication status for a specified image. */
    describeImageReplicationStatus: bindOperation(
      describeImageReplicationStatusOperation(),
    ),
    /** Returns the scan findings for the specified image. This call returns one page. Use describeImageScanFindingsPages to read subsequent pages. */
    describeImageScanFindings: bindOperation(
      describeImageScanFindingsOperationDefinition,
    ),
    /** Returns the signing status for a specified image. If the image matched signing rules that reference different signing profiles, a status is returned for each profile. */
    describeImageSigningStatus: bindOperation(
      describeImageSigningStatusOperation(),
    ),
    /** Returns metadata about the images in a repository. This call returns one page. Use describeImagesPages to read subsequent pages. */
    describeImages: bindOperation(describeImagesOperationDefinition),
    /** Returns the pull through cache rules for a registry. This call returns one page. Use describePullThroughCacheRulesPages to read subsequent pages. */
    describePullThroughCacheRules: bindOperation(
      describePullThroughCacheRulesOperationDefinition,
    ),
    /** Describes the settings for a registry. The replication configuration for a repository can be created or updated with the PutReplicationConfiguration API action. */
    describeRegistry: bindOperation(describeRegistryOperation()),
    /** Returns the status, progress, and per-image results for a replication backfill. The backfill to describe is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. This call returns one page. Use describeReplicationBackfillResultsPages to read subsequent pages. */
    describeReplicationBackfillResults: bindOperation(
      describeReplicationBackfillResultsOperationDefinition,
    ),
    /** Describes image repositories in a registry. This call returns one page. Use describeRepositoriesPages to read subsequent pages. */
    describeRepositories: bindOperation(
      describeRepositoriesOperationDefinition,
    ),
    /** Returns details about the repository creation templates in a registry. The prefixes request parameter can be used to return the details for a specific repository creation template. This call returns one page. Use describeRepositoryCreationTemplatesPages to read subsequent pages. */
    describeRepositoryCreationTemplates: bindOperation(
      describeRepositoryCreationTemplatesOperationDefinition,
    ),
    /** Retrieves the account setting value for the specified setting name. */
    getAccountSetting: bindOperation(getAccountSettingOperation()),
    /** Retrieves an authorization token. An authorization token represents your IAM authentication credentials and can be used to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. */
    getAuthorizationToken: bindOperation(getAuthorizationTokenOperation()),
    /** Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image. */
    getDownloadUrlForLayer: bindOperation(getDownloadUrlForLayerOperation()),
    /** Retrieves the lifecycle policy for the specified repository. */
    getLifecyclePolicy: bindOperation(getLifecyclePolicyOperation()),
    /** Retrieves the results of the lifecycle policy preview request for the specified repository. This call returns one page. Use getLifecyclePolicyPreviewPages to read subsequent pages. */
    getLifecyclePolicyPreview: bindOperation(
      getLifecyclePolicyPreviewOperationDefinition,
    ),
    /** Retrieves the permissions policy for a registry. */
    getRegistryPolicy: bindOperation(getRegistryPolicyOperation()),
    /** Retrieves the scanning configuration for a registry. */
    getRegistryScanningConfiguration: bindOperation(
      getRegistryScanningConfigurationOperation(),
    ),
    /** Retrieves the repository policy for the specified repository. */
    getRepositoryPolicy: bindOperation(getRepositoryPolicyOperation()),
    /** Retrieves the registry's signing configuration, which defines rules for automatically signing images using Amazon Web Services Signer. */
    getSigningConfiguration: bindOperation(getSigningConfigurationOperation()),
    /** Notifies Amazon ECR that you intend to upload an image layer. */
    initiateLayerUpload: bindOperation(initiateLayerUploadOperation()),
    /** Lists the artifacts associated with a specified subject image. */
    listImageReferrers: bindOperation(listImageReferrersOperation()),
    /** Lists all the image IDs for the specified repository. This call returns one page. Use listImagesPages to read subsequent pages. */
    listImages: bindOperation(listImagesOperationDefinition),
    /** Lists the IAM principals that are excluded from having their image pull times recorded. */
    listPullTimeUpdateExclusions: bindOperation(
      listPullTimeUpdateExclusionsOperation(),
    ),
    /** Lists the replication backfills for a registry, including their status and progress. This call returns one page. Use listReplicationBackfillsPages to read subsequent pages. */
    listReplicationBackfills: bindOperation(
      listReplicationBackfillsOperationDefinition,
    ),
    /** List the tags for an Amazon ECR resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Allows you to change the basic scan type version or registry policy scope. */
    putAccountSetting: bindOperation(putAccountSettingOperation()),
    /** Creates or updates the image manifest and tags associated with an image. */
    putImage: bindOperation(putImageOperation()),
    /** The PutImageScanningConfiguration API is being deprecated, in favor of specifying the image scanning configuration at the registry level. For more information, see PutRegistryScanningConfiguration. */
    putImageScanningConfiguration: bindOperation(
      putImageScanningConfigurationOperation(),
    ),
    /** Updates the image tag mutability settings for the specified repository. For more information, see Image tag mutability in the Amazon Elastic Container Registry User Guide. */
    putImageTagMutability: bindOperation(putImageTagMutabilityOperation()),
    /** Creates or updates the lifecycle policy for the specified repository. For more information, see Lifecycle policy template. */
    putLifecyclePolicy: bindOperation(putLifecyclePolicyOperation()),
    /** Creates or updates the permissions policy for your registry. */
    putRegistryPolicy: bindOperation(putRegistryPolicyOperation()),
    /** Creates or updates the scanning configuration for your private registry. */
    putRegistryScanningConfiguration: bindOperation(
      putRegistryScanningConfigurationOperation(),
    ),
    /** Creates or updates the replication configuration for a registry. The existing replication configuration for a repository can be retrieved with the DescribeRegistry API action. The first time the PutReplicationConfiguration API is called, a service-linked IAM role is created in your account for the replication process. For more information, see Using service-linked roles for Amazon ECR in the Amazon Elastic Container Registry User Guide. For more information on the custom role for replication, see Creating an IAM role for replication. */
    putReplicationConfiguration: bindOperation(
      putReplicationConfigurationOperation(),
    ),
    /** Creates or updates the registry's signing configuration, which defines rules for automatically signing images with Amazon Web Services Signer. */
    putSigningConfiguration: bindOperation(putSigningConfigurationOperation()),
    /** Adds an IAM principal to the pull time update exclusion list for a registry. Amazon ECR will not record the pull time if an excluded principal pulls an image. */
    registerPullTimeUpdateExclusion: bindOperation(
      registerPullTimeUpdateExclusionOperation(),
    ),
    /** Applies a repository policy to the specified repository to control access permissions. For more information, see Amazon ECR Repository policies in the Amazon Elastic Container Registry User Guide. */
    setRepositoryPolicy: bindOperation(setRepositoryPolicyOperation()),
    /** Starts a basic image vulnerability scan. */
    startImageScan: bindOperation(startImageScanOperation()),
    /** Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository. */
    startLifecyclePolicyPreview: bindOperation(
      startLifecyclePolicyPreviewOperation(),
    ),
    /** Starts a replication backfill for a registry. A replication backfill replicates a registry's existing images that match its replication configuration to the specified destination. Use the DescribeReplicationBackfillResults operation to monitor the progress of a replication backfill, and to retrieve its per-image results after it reaches a terminal status. */
    startReplicationBackfill: bindOperation(
      startReplicationBackfillOperation(),
    ),
    /** Stops an in progress replication backfill for a registry. The backfill to stop is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. */
    stopReplicationBackfill: bindOperation(stopReplicationBackfillOperation()),
    /** Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Transitions an image between storage classes. You can transition images from Amazon ECR standard storage class to Amazon ECR archival storage class for long-term storage, or restore archived images back to Amazon ECR standard. */
    updateImageStorageClass: bindOperation(updateImageStorageClassOperation()),
    /** Updates an existing pull through cache rule. */
    updatePullThroughCacheRule: bindOperation(
      updatePullThroughCacheRuleOperation(),
    ),
    /** Updates an existing repository creation template. */
    updateRepositoryCreationTemplate: bindOperation(
      updateRepositoryCreationTemplateOperation(),
    ),
    /** Uploads an image layer part to Amazon ECR. */
    uploadLayerPart: bindOperation(uploadLayerPartOperation()),
    /** Validates an existing pull through cache rule for an upstream registry that requires authentication. This will retrieve the contents of the Amazon Web Services Secrets Manager secret, verify the syntax, and then validate that authentication to the upstream registry is successful. */
    validatePullThroughCacheRule: bindOperation(
      validatePullThroughCacheRuleOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImageScanFindingsPages: bindOperationPages(
      describeImageScanFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImagesPages: bindOperationPages(describeImagesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePullThroughCacheRulesPages: bindOperationPages(
      describePullThroughCacheRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReplicationBackfillResultsPages: bindOperationPages(
      describeReplicationBackfillResultsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRepositoriesPages: bindOperationPages(
      describeRepositoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRepositoryCreationTemplatesPages: bindOperationPages(
      describeRepositoryCreationTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getLifecyclePolicyPreviewPages: bindOperationPages(
      getLifecyclePolicyPreviewOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagesPages: bindOperationPages(listImagesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReplicationBackfillsPages: bindOperationPages(
      listReplicationBackfillsOperationDefinition,
    ),
  };
});
