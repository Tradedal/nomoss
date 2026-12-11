// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z][a-z0-9]+(?:[._-][a-z0-9]+)*$", "u"),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const RegistryNotFoundException = InvalidParameterException;

export type RegistryNotFoundException = typeof RegistryNotFoundException.Type;

export const RepositoryNotFoundException = InvalidParameterException;

export type RepositoryNotFoundException =
  typeof RepositoryNotFoundException.Type;

export const UnsupportedCommandException = InvalidParameterException;

export type UnsupportedCommandException =
  typeof UnsupportedCommandException.Type;

export const ServerException = InvalidParameterException;

export type ServerException = typeof ServerException.Type;

export const EmptyUploadException = InvalidParameterException;

export type EmptyUploadException = typeof EmptyUploadException.Type;

export const InvalidLayerException = InvalidParameterException;

export type InvalidLayerException = typeof InvalidLayerException.Type;

export const LayerAlreadyExistsException = InvalidParameterException;

export type LayerAlreadyExistsException =
  typeof LayerAlreadyExistsException.Type;

export const LayerPartTooSmallException = InvalidParameterException;

export type LayerPartTooSmallException = typeof LayerPartTooSmallException.Type;

export const UploadNotFoundException = InvalidParameterException;

export type UploadNotFoundException = typeof UploadNotFoundException.Type;

export const InvalidTagParameterException = InvalidParameterException;

export type InvalidTagParameterException =
  typeof InvalidTagParameterException.Type;

export const LimitExceededException = InvalidParameterException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const RepositoryAlreadyExistsException = InvalidParameterException;

export type RepositoryAlreadyExistsException =
  typeof RepositoryAlreadyExistsException.Type;

export const TooManyTagsException = InvalidParameterException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const RepositoryNotEmptyException = InvalidParameterException;

export type RepositoryNotEmptyException =
  typeof RepositoryNotEmptyException.Type;

export const RepositoryPolicyNotFoundException = InvalidParameterException;

export type RepositoryPolicyNotFoundException =
  typeof RepositoryPolicyNotFoundException.Type;

export const ImageNotFoundException = InvalidParameterException;

export type ImageNotFoundException = typeof ImageNotFoundException.Type;

export const DescribeRegistriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type DescribeRegistriesRequest = typeof DescribeRegistriesRequest.Type;

export const GetAuthorizationTokenRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetAuthorizationTokenRequest =
  typeof GetAuthorizationTokenRequest.Type;

export const GetRegistryCatalogDataRequest = GetAuthorizationTokenRequest;

export type GetRegistryCatalogDataRequest =
  typeof GetRegistryCatalogDataRequest.Type;

export const RepositoryCatalogDataNotFoundException = InvalidParameterException;

export type RepositoryCatalogDataNotFoundException =
  typeof RepositoryCatalogDataNotFoundException.Type;

export const ImageAlreadyExistsException = InvalidParameterException;

export type ImageAlreadyExistsException =
  typeof ImageAlreadyExistsException.Type;

export const ImageDigestDoesNotMatchException = InvalidParameterException;

export type ImageDigestDoesNotMatchException =
  typeof ImageDigestDoesNotMatchException.Type;

export const ImageTagAlreadyExistsException = InvalidParameterException;

export type ImageTagAlreadyExistsException =
  typeof ImageTagAlreadyExistsException.Type;

export const LayersNotFoundException = InvalidParameterException;

export type LayersNotFoundException = typeof LayersNotFoundException.Type;

export const ReferencedImagesNotFoundException = InvalidParameterException;

export type ReferencedImagesNotFoundException =
  typeof ReferencedImagesNotFoundException.Type;

export const RegistryIdOrAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(50).annotate({ identifier: "RegistryIdOrAlias" }),
  ),
);

export type RegistryIdOrAlias = typeof RegistryIdOrAlias.Type;

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(205),
    schemaPattern.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof RepositoryName.Type;

export const BatchedOperationLayerDigest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000).annotate({
        identifier: "BatchedOperationLayerDigest",
      }),
    ),
);

export type BatchedOperationLayerDigest =
  typeof BatchedOperationLayerDigest.Type;

export const UploadId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "UploadId" })),
);

export type UploadId = typeof UploadId.Type;

export const LayerDigest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "LayerDigest" })),
);

export type LayerDigest = typeof LayerDigest.Type;

export const RegistryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "RegistryId" })),
);

export type RegistryId = typeof RegistryId.Type;

export const RepositoryPolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10240).annotate({
      identifier: "RepositoryPolicyText",
    }),
  ),
);

export type RepositoryPolicyText = typeof RepositoryPolicyText.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const ImageManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4194304).annotate({ identifier: "ImageManifest" }),
  ),
);

export type ImageManifest = typeof ImageManifest.Type;

export const ImageTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "ImageTag" }),
  ),
);

export type ImageTag = typeof ImageTag.Type;

export const RegistryDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100).annotate({ identifier: "RegistryDisplayName" }),
  ),
);

export type RegistryDisplayName = typeof RegistryDisplayName.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LayerPartBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(20971520).annotate({ identifier: "LayerPartBlob" }),
  ),
);

export type LayerPartBlob = typeof LayerPartBlob.Type;

export const LayerAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("UNAVAILABLE"),
  ]).annotate({ identifier: "LayerAvailability" }),
);

export type LayerAvailability = typeof LayerAvailability.Type;

export const LayerFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InvalidLayerDigest"),
    Schema_Literal("MissingLayerDigest"),
  ]).annotate({ identifier: "LayerFailureCode" }),
);

export type LayerFailureCode = typeof LayerFailureCode.Type;

export const ImageFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InvalidImageDigest"),
    Schema_Literal("InvalidImageTag"),
    Schema_Literal("ImageTagDoesNotMatchDigest"),
    Schema_Literal("ImageNotFound"),
    Schema_Literal("MissingDigestAndTag"),
    Schema_Literal("ImageReferencedByManifestList"),
    Schema_Literal("KmsError"),
  ]).annotate({ identifier: "ImageFailureCode" }),
);

export type ImageFailureCode = typeof ImageFailureCode.Type;

export const RepositoryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "RepositoryDescription",
    }),
  ),
);

export type RepositoryDescription = typeof RepositoryDescription.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "Architecture" }),
  ),
);

export type Architecture = typeof Architecture.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "OperatingSystem" }),
  ),
);

export type OperatingSystem = typeof OperatingSystem.Type;

export const LogoImageBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512000).annotate({ identifier: "LogoImageBlob" }),
  ),
);

export type LogoImageBlob = typeof LogoImageBlob.Type;

export const AboutText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(25600).annotate({ identifier: "AboutText" }),
  ),
);

export type AboutText = typeof AboutText.Type;

export const UsageText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(25600).annotate({ identifier: "UsageText" }),
  ),
);

export type UsageText = typeof UsageText.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ResourceUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ResourceUrl" }),
  ),
);

export type ResourceUrl = typeof ResourceUrl.Type;

export const ReferencedImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageDigest: Schema_optionalKey(Schema_String),
    imageSizeInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    imagePushedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageManifestMediaType: Schema_optionalKey(Schema_String),
    artifactMediaType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ReferencedImageDetail" }),
);

export type ReferencedImageDetail = typeof ReferencedImageDetail.Type;

export const Base64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "Base64" })),
);

export type Base64 = typeof Base64.Type;

export const RegistryAliasName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(50),
    schemaPattern_6.annotate({ identifier: "RegistryAliasName" }),
  ),
);

export type RegistryAliasName = typeof RegistryAliasName.Type;

export const RegistryAliasStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("PENDING"),
    Schema_Literal("REJECTED"),
  ]).annotate({ identifier: "RegistryAliasStatus" }),
);

export type RegistryAliasStatus = typeof RegistryAliasStatus.Type;

export const InitiateLayerUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
  }),
);

export type InitiateLayerUploadRequest = typeof InitiateLayerUploadRequest.Type;

export const BatchCheckLayerAvailabilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryId: Schema_optionalKey(RegistryIdOrAlias),
      repositoryName: RepositoryName,
      layerDigests: Schema_Array(BatchedOperationLayerDigest).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type BatchCheckLayerAvailabilityRequest =
  typeof BatchCheckLayerAvailabilityRequest.Type;

export const InitiateLayerUploadResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      uploadId: Schema_optionalKey(UploadId),
      partSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type InitiateLayerUploadResponse =
  typeof InitiateLayerUploadResponse.Type;

export const CompleteLayerUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    uploadId: UploadId,
    layerDigests: Schema_Array(LayerDigest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type CompleteLayerUploadRequest = typeof CompleteLayerUploadRequest.Type;

export const CompleteLayerUploadResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_optionalKey(RegistryId),
      repositoryName: Schema_optionalKey(RepositoryName),
      uploadId: Schema_optionalKey(UploadId),
      layerDigest: Schema_optionalKey(LayerDigest),
    }),
);

export type CompleteLayerUploadResponse =
  typeof CompleteLayerUploadResponse.Type;

export const DeleteRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: RepositoryName,
    force: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequest.Type;

export const DeleteRepositoryPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_optionalKey(RegistryId),
      repositoryName: RepositoryName,
    }),
);

export type DeleteRepositoryPolicyRequest =
  typeof DeleteRepositoryPolicyRequest.Type;

export const DescribeImageTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: RepositoryName,
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type DescribeImageTagsRequest = typeof DescribeImageTagsRequest.Type;

export const DescribeRepositoriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_optionalKey(RegistryId),
      repositoryNames: Schema_optionalKey(
        Schema_Array(RepositoryName).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type DescribeRepositoriesRequest =
  typeof DescribeRepositoriesRequest.Type;

export const GetRepositoryCatalogDataRequest = DeleteRepositoryPolicyRequest;

export type GetRepositoryCatalogDataRequest =
  typeof GetRepositoryCatalogDataRequest.Type;

export const GetRepositoryPolicyRequest = DeleteRepositoryPolicyRequest;

export type GetRepositoryPolicyRequest = typeof GetRepositoryPolicyRequest.Type;

export const UploadLayerPartResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: Schema_optionalKey(RepositoryName),
    uploadId: Schema_optionalKey(UploadId),
    lastByteReceived: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UploadLayerPartResponse = typeof UploadLayerPartResponse.Type;

export const InvalidLayerPartException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: Schema_optionalKey(RepositoryName),
    uploadId: Schema_optionalKey(UploadId),
    lastValidByteReceived: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidLayerPartException = typeof InvalidLayerPartException.Type;

export const DeleteRepositoryPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_optionalKey(RegistryId),
      repositoryName: Schema_optionalKey(RepositoryName),
      policyText: Schema_optionalKey(RepositoryPolicyText),
    }),
);

export type DeleteRepositoryPolicyResponse =
  typeof DeleteRepositoryPolicyResponse.Type;

export const GetRepositoryPolicyResponse = DeleteRepositoryPolicyResponse;

export type GetRepositoryPolicyResponse =
  typeof GetRepositoryPolicyResponse.Type;

export const SetRepositoryPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: RepositoryName,
    policyText: RepositoryPolicyText,
    force: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type SetRepositoryPolicyRequest = typeof SetRepositoryPolicyRequest.Type;

export const SetRepositoryPolicyResponse = DeleteRepositoryPolicyResponse;

export type SetRepositoryPolicyResponse =
  typeof SetRepositoryPolicyResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryArn: Schema_optionalKey(Arn),
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: Schema_optionalKey(RepositoryName),
    repositoryUri: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Repository" }),
);

export type Repository = typeof Repository.Type;

export const PutImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    imageManifest: ImageManifest,
    imageManifestMediaType: Schema_optionalKey(Schema_String),
    imageTag: Schema_optionalKey(ImageTag),
    imageDigest: Schema_optionalKey(Schema_String),
  }),
);

export type PutImageRequest = typeof PutImageRequest.Type;

export const ImageIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageDigest: Schema_optionalKey(Schema_String),
    imageTag: Schema_optionalKey(ImageTag),
  }).annotate({ identifier: "ImageIdentifier" }),
);

export type ImageIdentifier = typeof ImageIdentifier.Type;

export const ImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: Schema_optionalKey(RepositoryName),
    imageDigest: Schema_optionalKey(Schema_String),
    imageTags: Schema_optionalKey(Schema_Array(ImageTag)),
    imageSizeInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    imagePushedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageManifestMediaType: Schema_optionalKey(Schema_String),
    artifactMediaType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ImageDetail" }),
);

export type ImageDetail = typeof ImageDetail.Type;

export const PutRegistryCatalogDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      displayName: Schema_optionalKey(RegistryDisplayName),
    }),
);

export type PutRegistryCatalogDataRequest =
  typeof PutRegistryCatalogDataRequest.Type;

export const RegistryCatalogData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(RegistryDisplayName),
  }).annotate({ identifier: "RegistryCatalogData" }),
);

export type RegistryCatalogData = typeof RegistryCatalogData.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UploadLayerPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    uploadId: UploadId,
    partFirstByte: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    partLastByte: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    layerPartBlob: LayerPartBlob,
  }),
);

export type UploadLayerPartRequest = typeof UploadLayerPartRequest.Type;

export const Layer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    layerDigest: Schema_optionalKey(LayerDigest),
    layerAvailability: Schema_optionalKey(LayerAvailability),
    layerSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    mediaType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Layer" }),
);

export type Layer = typeof Layer.Type;

export const LayerFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    layerDigest: Schema_optionalKey(BatchedOperationLayerDigest),
    failureCode: Schema_optionalKey(LayerFailureCode),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LayerFailure" }),
);

export type LayerFailure = typeof LayerFailure.Type;

export const RepositoryCatalogDataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(RepositoryDescription),
    architectures: Schema_optionalKey(
      Schema_Array(Architecture).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    operatingSystems: Schema_optionalKey(
      Schema_Array(OperatingSystem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    logoImageBlob: Schema_optionalKey(LogoImageBlob),
    aboutText: Schema_optionalKey(AboutText),
    usageText: Schema_optionalKey(UsageText),
  }).annotate({ identifier: "RepositoryCatalogDataInput" }),
);

export type RepositoryCatalogDataInput = typeof RepositoryCatalogDataInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const RepositoryCatalogData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(RepositoryDescription),
    architectures: Schema_optionalKey(
      Schema_Array(Architecture).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    operatingSystems: Schema_optionalKey(
      Schema_Array(OperatingSystem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    logoUrl: Schema_optionalKey(ResourceUrl),
    aboutText: Schema_optionalKey(AboutText),
    usageText: Schema_optionalKey(UsageText),
    marketplaceCertified: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "RepositoryCatalogData" }),
);

export type RepositoryCatalogData = typeof RepositoryCatalogData.Type;

export const ImageTagDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageTag: Schema_optionalKey(ImageTag),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageDetail: Schema_optionalKey(ReferencedImageDetail),
  }).annotate({ identifier: "ImageTagDetail" }),
);

export type ImageTagDetail = typeof ImageTagDetail.Type;

export const AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizationToken: Schema_optionalKey(Base64),
    expiresAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AuthorizationData" }),
);

export type AuthorizationData = typeof AuthorizationData.Type;

export const RegistryAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: RegistryAliasName,
    status: RegistryAliasStatus,
    primaryRegistryAlias: Schema_Boolean.annotate({ default: false }),
    defaultRegistryAlias: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "RegistryAlias" }),
);

export type RegistryAlias = typeof RegistryAlias.Type;

export const DeleteRepositoryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repository: Schema_optionalKey(Repository),
  }),
);

export type DeleteRepositoryResponse = typeof DeleteRepositoryResponse.Type;

export const DescribeRepositoriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositories: Schema_optionalKey(Schema_Array(Repository)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeRepositoriesResponse =
  typeof DescribeRepositoriesResponse.Type;

export const BatchDeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    imageIds: Schema_Array(ImageIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchDeleteImageRequest = typeof BatchDeleteImageRequest.Type;

export const DescribeImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageIds: Schema_optionalKey(
      Schema_Array(ImageIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type DescribeImagesRequest = typeof DescribeImagesRequest.Type;

export const ImageFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageId: Schema_optionalKey(ImageIdentifier),
    failureCode: Schema_optionalKey(ImageFailureCode),
    failureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ImageFailure" }),
);

export type ImageFailure = typeof ImageFailure.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_optionalKey(RegistryIdOrAlias),
    repositoryName: Schema_optionalKey(RepositoryName),
    imageId: Schema_optionalKey(ImageIdentifier),
    imageManifest: Schema_optionalKey(ImageManifest),
    imageManifestMediaType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const DescribeImagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageDetails: Schema_optionalKey(Schema_Array(ImageDetail)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeImagesResponse = typeof DescribeImagesResponse.Type;

export const GetRegistryCatalogDataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryCatalogData: RegistryCatalogData,
    }),
);

export type GetRegistryCatalogDataResponse =
  typeof GetRegistryCatalogDataResponse.Type;

export const PutRegistryCatalogDataResponse = GetRegistryCatalogDataResponse;

export type PutRegistryCatalogDataResponse =
  typeof PutRegistryCatalogDataResponse.Type;

export const BatchCheckLayerAvailabilityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      layers: Schema_optionalKey(Schema_Array(Layer)),
      failures: Schema_optionalKey(Schema_Array(LayerFailure)),
    }),
  );

export type BatchCheckLayerAvailabilityResponse =
  typeof BatchCheckLayerAvailabilityResponse.Type;

export const PutRepositoryCatalogDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_optionalKey(RegistryId),
      repositoryName: RepositoryName,
      catalogData: RepositoryCatalogDataInput,
    }),
);

export type PutRepositoryCatalogDataRequest =
  typeof PutRepositoryCatalogDataRequest.Type;

export const CreateRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    catalogData: Schema_optionalKey(RepositoryCatalogDataInput),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateRepositoryRequest = typeof CreateRepositoryRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateRepositoryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repository: Schema_optionalKey(Repository),
    catalogData: Schema_optionalKey(RepositoryCatalogData),
  }),
);

export type CreateRepositoryResponse = typeof CreateRepositoryResponse.Type;

export const GetRepositoryCatalogDataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      catalogData: Schema_optionalKey(RepositoryCatalogData),
    }),
  );

export type GetRepositoryCatalogDataResponse =
  typeof GetRepositoryCatalogDataResponse.Type;

export const PutRepositoryCatalogDataResponse =
  GetRepositoryCatalogDataResponse;

export type PutRepositoryCatalogDataResponse =
  typeof PutRepositoryCatalogDataResponse.Type;

export const DescribeImageTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageTagDetails: Schema_optionalKey(Schema_Array(ImageTagDetail)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeImageTagsResponse = typeof DescribeImageTagsResponse.Type;

export const GetAuthorizationTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorizationData: Schema_optionalKey(AuthorizationData),
    }),
);

export type GetAuthorizationTokenResponse =
  typeof GetAuthorizationTokenResponse.Type;

export const Registry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: RegistryId,
    registryArn: Arn,
    registryUri: Schema_String,
    verified: Schema_Boolean,
    aliases: Schema_Array(RegistryAlias),
  }).annotate({ identifier: "Registry" }),
);

export type Registry = typeof Registry.Type;

export const BatchDeleteImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageIds: Schema_optionalKey(
      Schema_Array(ImageIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    failures: Schema_optionalKey(Schema_Array(ImageFailure)),
  }),
);

export type BatchDeleteImageResponse = typeof BatchDeleteImageResponse.Type;

export const PutImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(Image),
  }),
);

export type PutImageResponse = typeof PutImageResponse.Type;

export const DescribeRegistriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registries: Schema_Array(Registry),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeRegistriesResponse = typeof DescribeRegistriesResponse.Type;
