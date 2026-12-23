// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z._*-]{1,128}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|arn:aws[a-z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z-]{2,25}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:signer:[a-z0-9-]+:[0-9]{12}:\\/signing-profiles\\/[a-zA-Z0-9_]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9*]+(?:[._-][a-z0-9*]+)*\\/)*[a-z0-9*]+(?:[._-][a-z0-9*]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$",
      "u",
    ),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const RepositoryNotFoundException = InvalidParameterException;

export type RepositoryNotFoundException =
  typeof RepositoryNotFoundException.Type;

export const ServerException = InvalidParameterException;

export type ServerException = typeof ServerException.Type;

export const LimitExceededException = InvalidParameterException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const UnableToGetUpstreamImageException = InvalidParameterException;

export type UnableToGetUpstreamImageException =
  typeof UnableToGetUpstreamImageException.Type;

export const ValidationException = InvalidParameterException;

export type ValidationException = typeof ValidationException.Type;

export const EmptyUploadException = InvalidParameterException;

export type EmptyUploadException = typeof EmptyUploadException.Type;

export const InvalidLayerException = InvalidParameterException;

export type InvalidLayerException = typeof InvalidLayerException.Type;

export const KmsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    kmsError: optionalKey(Schema_String),
  }),
);

export type KmsException = typeof KmsException.Type;

export const LayerAlreadyExistsException = InvalidParameterException;

export type LayerAlreadyExistsException =
  typeof LayerAlreadyExistsException.Type;

export const LayerPartTooSmallException = InvalidParameterException;

export type LayerPartTooSmallException = typeof LayerPartTooSmallException.Type;

export const UploadNotFoundException = InvalidParameterException;

export type UploadNotFoundException = typeof UploadNotFoundException.Type;

export const PullThroughCacheRuleAlreadyExistsException =
  InvalidParameterException;

export type PullThroughCacheRuleAlreadyExistsException =
  typeof PullThroughCacheRuleAlreadyExistsException.Type;

export const SecretNotFoundException = InvalidParameterException;

export type SecretNotFoundException = typeof SecretNotFoundException.Type;

export const UnableToAccessSecretException = InvalidParameterException;

export type UnableToAccessSecretException =
  typeof UnableToAccessSecretException.Type;

export const UnableToDecryptSecretValueException = InvalidParameterException;

export type UnableToDecryptSecretValueException =
  typeof UnableToDecryptSecretValueException.Type;

export const UnsupportedUpstreamRegistryException = InvalidParameterException;

export type UnsupportedUpstreamRegistryException =
  typeof UnsupportedUpstreamRegistryException.Type;

export const InvalidTagParameterException = InvalidParameterException;

export type InvalidTagParameterException =
  typeof InvalidTagParameterException.Type;

export const RepositoryAlreadyExistsException = InvalidParameterException;

export type RepositoryAlreadyExistsException =
  typeof RepositoryAlreadyExistsException.Type;

export const TooManyTagsException = InvalidParameterException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const TemplateAlreadyExistsException = InvalidParameterException;

export type TemplateAlreadyExistsException =
  typeof TemplateAlreadyExistsException.Type;

export const LifecyclePolicyNotFoundException = InvalidParameterException;

export type LifecyclePolicyNotFoundException =
  typeof LifecyclePolicyNotFoundException.Type;

export const PullThroughCacheRuleNotFoundException = InvalidParameterException;

export type PullThroughCacheRuleNotFoundException =
  typeof PullThroughCacheRuleNotFoundException.Type;

export const DeleteRegistryPolicyRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type DeleteRegistryPolicyRequest =
  typeof DeleteRegistryPolicyRequest.Type;

export const RegistryPolicyNotFoundException = InvalidParameterException;

export type RegistryPolicyNotFoundException =
  typeof RegistryPolicyNotFoundException.Type;

export const RepositoryNotEmptyException = InvalidParameterException;

export type RepositoryNotEmptyException =
  typeof RepositoryNotEmptyException.Type;

export const TemplateNotFoundException = InvalidParameterException;

export type TemplateNotFoundException = typeof TemplateNotFoundException.Type;

export const RepositoryPolicyNotFoundException = InvalidParameterException;

export type RepositoryPolicyNotFoundException =
  typeof RepositoryPolicyNotFoundException.Type;

export const DeleteSigningConfigurationRequest = DeleteRegistryPolicyRequest;

export type DeleteSigningConfigurationRequest =
  typeof DeleteSigningConfigurationRequest.Type;

export const SigningConfigurationNotFoundException = InvalidParameterException;

export type SigningConfigurationNotFoundException =
  typeof SigningConfigurationNotFoundException.Type;

export const ExclusionNotFoundException = InvalidParameterException;

export type ExclusionNotFoundException = typeof ExclusionNotFoundException.Type;

export const ImageNotFoundException = InvalidParameterException;

export type ImageNotFoundException = typeof ImageNotFoundException.Type;

export const ScanNotFoundException = InvalidParameterException;

export type ScanNotFoundException = typeof ScanNotFoundException.Type;

export const DescribeRegistryRequest = DeleteRegistryPolicyRequest;

export type DescribeRegistryRequest = typeof DescribeRegistryRequest.Type;

export const ReplicationBackfillNotFoundException = InvalidParameterException;

export type ReplicationBackfillNotFoundException =
  typeof ReplicationBackfillNotFoundException.Type;

export const LayerInaccessibleException = InvalidParameterException;

export type LayerInaccessibleException = typeof LayerInaccessibleException.Type;

export const LayersNotFoundException = InvalidParameterException;

export type LayersNotFoundException = typeof LayersNotFoundException.Type;

export const UnableToGetUpstreamLayerException = InvalidParameterException;

export type UnableToGetUpstreamLayerException =
  typeof UnableToGetUpstreamLayerException.Type;

export const LifecyclePolicyPreviewNotFoundException =
  InvalidParameterException;

export type LifecyclePolicyPreviewNotFoundException =
  typeof LifecyclePolicyPreviewNotFoundException.Type;

export const GetRegistryPolicyRequest = DeleteRegistryPolicyRequest;

export type GetRegistryPolicyRequest = typeof GetRegistryPolicyRequest.Type;

export const GetRegistryScanningConfigurationRequest =
  DeleteRegistryPolicyRequest;

export type GetRegistryScanningConfigurationRequest =
  typeof GetRegistryScanningConfigurationRequest.Type;

export const GetSigningConfigurationRequest = DeleteRegistryPolicyRequest;

export type GetSigningConfigurationRequest =
  typeof GetSigningConfigurationRequest.Type;

export const UnableToListUpstreamImageReferrersException =
  InvalidParameterException;

export type UnableToListUpstreamImageReferrersException =
  typeof UnableToListUpstreamImageReferrersException.Type;

export const ListPullTimeUpdateExclusionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListPullTimeUpdateExclusionsRequest =
  typeof ListPullTimeUpdateExclusionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ImageAlreadyExistsException = InvalidParameterException;

export type ImageAlreadyExistsException =
  typeof ImageAlreadyExistsException.Type;

export const ImageDigestDoesNotMatchException = InvalidParameterException;

export type ImageDigestDoesNotMatchException =
  typeof ImageDigestDoesNotMatchException.Type;

export const ImageTagAlreadyExistsException = InvalidParameterException;

export type ImageTagAlreadyExistsException =
  typeof ImageTagAlreadyExistsException.Type;

export const ReferencedImagesNotFoundException = InvalidParameterException;

export type ReferencedImagesNotFoundException =
  typeof ReferencedImagesNotFoundException.Type;

export const BlockedByOrganizationPolicyException = InvalidParameterException;

export type BlockedByOrganizationPolicyException =
  typeof BlockedByOrganizationPolicyException.Type;

export const ExclusionAlreadyExistsException = InvalidParameterException;

export type ExclusionAlreadyExistsException =
  typeof ExclusionAlreadyExistsException.Type;

export const ImageArchivedException = InvalidParameterException;

export type ImageArchivedException = typeof ImageArchivedException.Type;

export const UnsupportedImageTypeException = InvalidParameterException;

export type UnsupportedImageTypeException =
  typeof UnsupportedImageTypeException.Type;

export const LifecyclePolicyPreviewInProgressException =
  InvalidParameterException;

export type LifecyclePolicyPreviewInProgressException =
  typeof LifecyclePolicyPreviewInProgressException.Type;

export const ReplicationBackfillInProgressException = InvalidParameterException;

export type ReplicationBackfillInProgressException =
  typeof ReplicationBackfillInProgressException.Type;

export const ReplicationBackfillInvalidStatusException =
  InvalidParameterException;

export type ReplicationBackfillInvalidStatusException =
  typeof ReplicationBackfillInvalidStatusException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ImageStorageClassUpdateNotSupportedException =
  InvalidParameterException;

export type ImageStorageClassUpdateNotSupportedException =
  typeof ImageStorageClassUpdateNotSupportedException.Type;

export const RegistryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "RegistryId" })),
);

export type RegistryId = typeof RegistryId.Type;

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof RepositoryName.Type;

export const BatchedOperationLayerDigest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000).annotate({
        identifier: "BatchedOperationLayerDigest",
      }),
    ),
);

export type BatchedOperationLayerDigest =
  typeof BatchedOperationLayerDigest.Type;

export const UploadId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "UploadId" })),
);

export type UploadId = typeof UploadId.Type;

export const LayerDigest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "LayerDigest" })),
);

export type LayerDigest = typeof LayerDigest.Type;

export const PullThroughCacheRuleRepositoryPrefix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(30),
      schemaPattern_5.annotate({
        identifier: "PullThroughCacheRuleRepositoryPrefix",
      }),
    ),
  );

export type PullThroughCacheRuleRepositoryPrefix =
  typeof PullThroughCacheRuleRepositoryPrefix.Type;

export const UpstreamRegistry = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ecr"),
    Literal("ecr-public"),
    Literal("ecr-public-premium"),
    Literal("quay"),
    Literal("k8s"),
    Literal("docker-hub"),
    Literal("github-container-registry"),
    Literal("azure-container-registry"),
    Literal("gitlab-container-registry"),
    Literal("chainguard"),
  ]).annotate({ identifier: "UpstreamRegistry" }),
);

export type UpstreamRegistry = typeof UpstreamRegistry.Type;

export const CredentialArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(50),
    isMaxCodePoints(612),
    schemaPattern_6.annotate({ identifier: "CredentialArn" }),
  ),
);

export type CredentialArn = typeof CredentialArn.Type;

export const CustomRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "CustomRoleArn" }),
  ),
);

export type CustomRoleArn = typeof CustomRoleArn.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ImageTagMutability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MUTABLE"),
    Literal("IMMUTABLE"),
    Literal("IMMUTABLE_WITH_EXCLUSION"),
    Literal("MUTABLE_WITH_EXCLUSION"),
  ]).annotate({ identifier: "ImageTagMutability" }),
);

export type ImageTagMutability = typeof ImageTagMutability.Type;

export const ImageScanningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanOnPush: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ImageScanningConfiguration" }),
);

export type ImageScanningConfiguration = typeof ImageScanningConfiguration.Type;

export const Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "Prefix" }),
  ),
);

export type Prefix = typeof Prefix.Type;

export const RepositoryTemplateDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256).annotate({
        identifier: "RepositoryTemplateDescription",
      }),
    ),
);

export type RepositoryTemplateDescription =
  typeof RepositoryTemplateDescription.Type;

export const RepositoryPolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10240).annotate({ identifier: "RepositoryPolicyText" }),
  ),
);

export type RepositoryPolicyText = typeof RepositoryPolicyText.Type;

export const LifecyclePolicyTextForRepositoryCreationTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(30720).annotate({
        identifier: "LifecyclePolicyTextForRepositoryCreationTemplate",
      }),
    ),
  );

export type LifecyclePolicyTextForRepositoryCreationTemplate =
  typeof LifecyclePolicyTextForRepositoryCreationTemplate.Type;

export const RCTAppliedFor = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REPLICATION"),
    Literal("PULL_THROUGH_CACHE"),
    Literal("CREATE_ON_PUSH"),
  ]).annotate({ identifier: "RCTAppliedFor" }),
);

export type RCTAppliedFor = typeof RCTAppliedFor.Type;

export const LifecyclePolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(100),
    isMaxCodePoints(30720).annotate({ identifier: "LifecyclePolicyText" }),
  ),
);

export type LifecyclePolicyText = typeof LifecyclePolicyText.Type;

export const RegistryPolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10240).annotate({ identifier: "RegistryPolicyText" }),
  ),
);

export type RegistryPolicyText = typeof RegistryPolicyText.Type;

export const PrincipalArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(200),
    schemaPattern_7.annotate({ identifier: "PrincipalArn" }),
  ),
);

export type PrincipalArn = typeof PrincipalArn.Type;

export const ReplicationBackfillId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "ReplicationBackfillId" }),
  ),
);

export type ReplicationBackfillId = typeof ReplicationBackfillId.Type;

export const ReplicationBackfillResultStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("COMPLETE"), Literal("FAILED")]).annotate({
      identifier: "ReplicationBackfillResultStatus",
    }),
);

export type ReplicationBackfillResultStatus =
  typeof ReplicationBackfillResultStatus.Type;

export const ReplicationBackfillStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PREPARING"),
    Literal("IN_PROGRESS"),
    Literal("COMPLETE"),
    Literal("FAILED"),
    Literal("STOPPING"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "ReplicationBackfillStatus" }),
);

export type ReplicationBackfillStatus = typeof ReplicationBackfillStatus.Type;

export const ReplicationBackfillProgress = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      totalReplicationCount: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      completedReplicationCount: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      failedReplicationCount: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      failureCodes: Schema_Array(Schema_String),
    }).annotate({ identifier: "ReplicationBackfillProgress" }),
);

export type ReplicationBackfillProgress =
  typeof ReplicationBackfillProgress.Type;

export const AccountSettingName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "AccountSettingName" }),
  ),
);

export type AccountSettingName = typeof AccountSettingName.Type;

export const LifecyclePolicyPreviewStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("COMPLETE"),
      Literal("EXPIRED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "LifecyclePolicyPreviewStatus" }),
);

export type LifecyclePolicyPreviewStatus =
  typeof LifecyclePolicyPreviewStatus.Type;

export const SubjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageDigest: Schema_String,
  }).annotate({ identifier: "SubjectIdentifier" }),
);

export type SubjectIdentifier = typeof SubjectIdentifier.Type;

export const ImageManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4194304).annotate({ identifier: "ImageManifest" }),
  ),
);

export type ImageManifest = typeof ImageManifest.Type;

export const ImageTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "ImageTag" }),
  ),
);

export type ImageTag = typeof ImageTag.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BASIC"), Literal("ENHANCED")]).annotate({
    identifier: "ScanType",
  }),
);

export type ScanType = typeof ScanType.Type;

export const TargetStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("ARCHIVE")]).annotate({
    identifier: "TargetStorageClass",
  }),
);

export type TargetStorageClass = typeof TargetStorageClass.Type;

export const ImageStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("ARCHIVED"),
    Literal("ACTIVATING"),
  ]).annotate({ identifier: "ImageStatus" }),
);

export type ImageStatus = typeof ImageStatus.Type;

export const LayerPartBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(20971520).annotate({ identifier: "LayerPartBlob" }),
  ),
);

export type LayerPartBlob = typeof LayerPartBlob.Type;

export const LayerAvailability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("UNAVAILABLE"),
    Literal("ARCHIVED"),
  ]).annotate({ identifier: "LayerAvailability" }),
);

export type LayerAvailability = typeof LayerAvailability.Type;

export const LayerFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InvalidLayerDigest"),
    Literal("MissingLayerDigest"),
  ]).annotate({ identifier: "LayerFailureCode" }),
);

export type LayerFailureCode = typeof LayerFailureCode.Type;

export const ImageFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InvalidImageDigest"),
    Literal("InvalidImageTag"),
    Literal("ImageTagDoesNotMatchDigest"),
    Literal("ImageNotFound"),
    Literal("MissingDigestAndTag"),
    Literal("ImageReferencedByManifestList"),
    Literal("KmsError"),
    Literal("UpstreamAccessDenied"),
    Literal("UpstreamTooManyRequests"),
    Literal("UpstreamUnavailable"),
    Literal("ImageInaccessible"),
  ]).annotate({ identifier: "ImageFailureCode" }),
);

export type ImageFailureCode = typeof ImageFailureCode.Type;

export const ScanFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SCAN_ON_PUSH"),
    Literal("CONTINUOUS_SCAN"),
    Literal("MANUAL"),
  ]).annotate({ identifier: "ScanFrequency" }),
);

export type ScanFrequency = typeof ScanFrequency.Type;

export const ScanningConfigurationFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("REPOSITORY_NOT_FOUND").annotate({
      identifier: "ScanningConfigurationFailureCode",
    }),
  );

export type ScanningConfigurationFailureCode =
  typeof ScanningConfigurationFailureCode.Type;

export const ImageTagMutabilityExclusionFilterType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("WILDCARD").annotate({
      identifier: "ImageTagMutabilityExclusionFilterType",
    }),
  );

export type ImageTagMutabilityExclusionFilterType =
  typeof ImageTagMutabilityExclusionFilterType.Type;

export const ImageTagMutabilityExclusionFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8.annotate({
        identifier: "ImageTagMutabilityExclusionFilterValue",
      }),
    ),
  );

export type ImageTagMutabilityExclusionFilterValue =
  typeof ImageTagMutabilityExclusionFilterValue.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AES256"), Literal("KMS"), Literal("KMS_DSSE")]).annotate({
    identifier: "EncryptionType",
  }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const KmsKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "KmsKey" }),
  ),
);

export type KmsKey = typeof KmsKey.Type;

export const KmsKeyForRepositoryCreationTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_9.annotate({
        identifier: "KmsKeyForRepositoryCreationTemplate",
      }),
    ),
  );

export type KmsKeyForRepositoryCreationTemplate =
  typeof KmsKeyForRepositoryCreationTemplate.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(25),
    schemaPattern_10.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Region.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETE"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const ScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETE"),
    Literal("FAILED"),
    Literal("UNSUPPORTED_IMAGE"),
    Literal("ACTIVE"),
    Literal("PENDING"),
    Literal("SCAN_ELIGIBILITY_EXPIRED"),
    Literal("FINDINGS_UNAVAILABLE"),
    Literal("LIMIT_EXCEEDED"),
    Literal("IMAGE_ARCHIVED"),
    Literal("IMAGE_SIZE_EXCEEDED"),
  ]).annotate({ identifier: "ScanStatus" }),
);

export type ScanStatus = typeof ScanStatus.Type;

export const FindingSeverityCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    isPropertyNames(
      Union([
        Literal("INFORMATIONAL"),
        Literal("LOW"),
        Literal("MEDIUM"),
        Literal("HIGH"),
        Literal("CRITICAL"),
        Literal("UNDEFINED"),
      ]),
    ).annotate({
      identifier: "FindingSeverityCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FindingSeverityCounts = typeof FindingSeverityCounts.Type;

export const SigningProfileArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(200),
    schemaPattern_11.annotate({ identifier: "SigningProfileArn" }),
  ),
);

export type SigningProfileArn = typeof SigningProfileArn.Type;

export const SigningStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETE"),
    Literal("FAILED"),
  ]).annotate({ identifier: "SigningStatus" }),
);

export type SigningStatus = typeof SigningStatus.Type;

export const TagStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TAGGED"), Literal("UNTAGGED"), Literal("ANY")]).annotate({
    identifier: "TagStatus",
  }),
);

export type TagStatus = typeof TagStatus.Type;

export const ImageStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("ARCHIVED"),
    Literal("ACTIVATING"),
    Literal("ANY"),
  ]).annotate({ identifier: "ImageStatusFilter" }),
);

export type ImageStatusFilter = typeof ImageStatusFilter.Type;

export const Base64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "Base64" })),
);

export type Base64 = typeof Base64.Type;

export const LifecyclePolicyStorageClass = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ARCHIVE"), Literal("STANDARD")]).annotate({
      identifier: "LifecyclePolicyStorageClass",
    }),
);

export type LifecyclePolicyStorageClass =
  typeof LifecyclePolicyStorageClass.Type;

export const ArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ArtifactType" }),
  ),
);

export type ArtifactType = typeof ArtifactType.Type;

export const ArtifactStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("ARCHIVED"),
    Literal("ACTIVATING"),
    Literal("ANY"),
  ]).annotate({ identifier: "ArtifactStatusFilter" }),
);

export type ArtifactStatusFilter = typeof ArtifactStatusFilter.Type;

export const Annotations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Annotations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Annotations = typeof Annotations.Type;

export const ArtifactStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("ARCHIVED"),
    Literal("ACTIVATING"),
  ]).annotate({ identifier: "ArtifactStatus" }),
);

export type ArtifactStatus = typeof ArtifactStatus.Type;

export const ScanningRepositoryFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_13.annotate({
        identifier: "ScanningRepositoryFilterValue",
      }),
    ),
);

export type ScanningRepositoryFilterValue =
  typeof ScanningRepositoryFilterValue.Type;

export const ScanningRepositoryFilterType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("WILDCARD").annotate({
      identifier: "ScanningRepositoryFilterType",
    }),
);

export type ScanningRepositoryFilterType =
  typeof ScanningRepositoryFilterType.Type;

export const FindingSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INFORMATIONAL"),
    Literal("LOW"),
    Literal("MEDIUM"),
    Literal("HIGH"),
    Literal("CRITICAL"),
    Literal("UNDEFINED"),
  ]).annotate({ identifier: "FindingSeverity" }),
);

export type FindingSeverity = typeof FindingSeverity.Type;

export const DeleteReplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DeleteReplication" }),
);

export type DeleteReplication = typeof DeleteReplication.Type;

export const ImageActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EXPIRE"), Literal("TRANSITION")]).annotate({
    identifier: "ImageActionType",
  }),
);

export type ImageActionType = typeof ImageActionType.Type;

export const LifecyclePolicyTargetStorageClass =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("ARCHIVE").annotate({
      identifier: "LifecyclePolicyTargetStorageClass",
    }),
  );

export type LifecyclePolicyTargetStorageClass =
  typeof LifecyclePolicyTargetStorageClass.Type;

export const SigningRepositoryFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14.annotate({ identifier: "SigningRepositoryFilterValue" }),
    ),
);

export type SigningRepositoryFilterValue =
  typeof SigningRepositoryFilterValue.Type;

export const SigningRepositoryFilterType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("WILDCARD_MATCH").annotate({
      identifier: "SigningRepositoryFilterType",
    }),
);

export type SigningRepositoryFilterType =
  typeof SigningRepositoryFilterType.Type;

export const AttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AttributeKey" }),
  ),
);

export type AttributeKey = typeof AttributeKey.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "AttributeValue" }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const CvssScore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseScore: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    scoringVector: optionalKey(Schema_String),
    source: optionalKey(Schema_String),
    version: optionalKey(Schema_String),
  }).annotate({ identifier: "CvssScore" }),
);

export type CvssScore = typeof CvssScore.Type;

export const VulnerablePackage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arch: optionalKey(Schema_String),
    epoch: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    filePath: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    packageManager: optionalKey(Schema_String),
    release: optionalKey(Schema_String),
    sourceLayerHash: optionalKey(Schema_String),
    version: optionalKey(Schema_String),
    fixedInVersion: optionalKey(Schema_String),
  }).annotate({ identifier: "VulnerablePackage" }),
);

export type VulnerablePackage = typeof VulnerablePackage.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(Schema_String),
    text: optionalKey(Schema_String),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const RepositoryFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(256),
    schemaPattern_15.annotate({ identifier: "RepositoryFilterValue" }),
  ),
);

export type RepositoryFilterValue = typeof RepositoryFilterValue.Type;

export const RepositoryFilterType = /* @__PURE__ */ initializeSchema(() =>
  Literal("PREFIX_MATCH").annotate({ identifier: "RepositoryFilterType" }),
);

export type RepositoryFilterType = typeof RepositoryFilterType.Type;

export const CvssScoreAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metric: optionalKey(Schema_String),
    reason: optionalKey(Schema_String),
  }).annotate({ identifier: "CvssScoreAdjustment" }),
);

export type CvssScoreAdjustment = typeof CvssScoreAdjustment.Type;

export const GetAuthorizationTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryIds: optionalKey(
        Schema_Array(RegistryId).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
);

export type GetAuthorizationTokenRequest =
  typeof GetAuthorizationTokenRequest.Type;

export const ListReplicationBackfillsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListReplicationBackfillsRequest =
  typeof ListReplicationBackfillsRequest.Type;

export const BatchGetRepositoryScanningConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositoryNames: Schema_Array(RepositoryName).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
  );

export type BatchGetRepositoryScanningConfigurationRequest =
  typeof BatchGetRepositoryScanningConfigurationRequest.Type;

export const DeleteLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
    }),
);

export type DeleteLifecyclePolicyRequest =
  typeof DeleteLifecyclePolicyRequest.Type;

export const DeleteRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    force: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequest.Type;

export const DeleteRepositoryPolicyRequest = DeleteLifecyclePolicyRequest;

export type DeleteRepositoryPolicyRequest =
  typeof DeleteRepositoryPolicyRequest.Type;

export const DescribeRepositoriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryNames: optionalKey(
        Schema_Array(RepositoryName).check(isMinLength(1), isMaxLength(100)),
      ),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type DescribeRepositoriesRequest =
  typeof DescribeRepositoriesRequest.Type;

export const GetLifecyclePolicyRequest = DeleteLifecyclePolicyRequest;

export type GetLifecyclePolicyRequest = typeof GetLifecyclePolicyRequest.Type;

export const GetRepositoryPolicyRequest = DeleteLifecyclePolicyRequest;

export type GetRepositoryPolicyRequest = typeof GetRepositoryPolicyRequest.Type;

export const InitiateLayerUploadRequest = DeleteLifecyclePolicyRequest;

export type InitiateLayerUploadRequest = typeof InitiateLayerUploadRequest.Type;

export const BatchCheckLayerAvailabilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      layerDigests: Schema_Array(BatchedOperationLayerDigest).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
  );

export type BatchCheckLayerAvailabilityRequest =
  typeof BatchCheckLayerAvailabilityRequest.Type;

export const InitiateLayerUploadResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      uploadId: optionalKey(UploadId),
      partSize: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type InitiateLayerUploadResponse =
  typeof InitiateLayerUploadResponse.Type;

export const UploadLayerPartResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    uploadId: optionalKey(UploadId),
    lastByteReceived: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UploadLayerPartResponse = typeof UploadLayerPartResponse.Type;

export const InvalidLayerPartException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    uploadId: optionalKey(UploadId),
    lastValidByteReceived: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: optionalKey(Schema_String),
  }),
);

export type InvalidLayerPartException = typeof InvalidLayerPartException.Type;

export const CompleteLayerUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    uploadId: UploadId,
    layerDigests: Schema_Array(LayerDigest).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type CompleteLayerUploadRequest = typeof CompleteLayerUploadRequest.Type;

export const CompleteLayerUploadResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      uploadId: optionalKey(UploadId),
      layerDigest: optionalKey(LayerDigest),
    }),
);

export type CompleteLayerUploadResponse =
  typeof CompleteLayerUploadResponse.Type;

export const GetDownloadUrlForLayerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      layerDigest: LayerDigest,
    }),
);

export type GetDownloadUrlForLayerRequest =
  typeof GetDownloadUrlForLayerRequest.Type;

export const GetDownloadUrlForLayerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      downloadUrl: optionalKey(Schema_String),
      layerDigest: optionalKey(LayerDigest),
    }),
);

export type GetDownloadUrlForLayerResponse =
  typeof GetDownloadUrlForLayerResponse.Type;

export const DeletePullThroughCacheRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ecrRepositoryPrefix: PullThroughCacheRuleRepositoryPrefix,
      registryId: optionalKey(RegistryId),
    }),
  );

export type DeletePullThroughCacheRuleRequest =
  typeof DeletePullThroughCacheRuleRequest.Type;

export const DescribePullThroughCacheRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      ecrRepositoryPrefixes: optionalKey(
        Schema_Array(PullThroughCacheRuleRepositoryPrefix).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type DescribePullThroughCacheRulesRequest =
  typeof DescribePullThroughCacheRulesRequest.Type;

export const ValidatePullThroughCacheRuleRequest =
  DeletePullThroughCacheRuleRequest;

export type ValidatePullThroughCacheRuleRequest =
  typeof ValidatePullThroughCacheRuleRequest.Type;

export const CreatePullThroughCacheRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ecrRepositoryPrefix: PullThroughCacheRuleRepositoryPrefix,
      upstreamRegistryUrl: Schema_String,
      registryId: optionalKey(RegistryId),
      upstreamRegistry: optionalKey(UpstreamRegistry),
      credentialArn: optionalKey(CredentialArn),
      customRoleArn: optionalKey(CustomRoleArn),
      upstreamRoleArn: optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type CreatePullThroughCacheRuleRequest =
  typeof CreatePullThroughCacheRuleRequest.Type;

export const CreatePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ecrRepositoryPrefix: optionalKey(PullThroughCacheRuleRepositoryPrefix),
      upstreamRegistryUrl: optionalKey(Schema_String),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      registryId: optionalKey(RegistryId),
      upstreamRegistry: optionalKey(UpstreamRegistry),
      credentialArn: optionalKey(CredentialArn),
      customRoleArn: optionalKey(CustomRoleArn),
      upstreamRoleArn: optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type CreatePullThroughCacheRuleResponse =
  typeof CreatePullThroughCacheRuleResponse.Type;

export const DeletePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ecrRepositoryPrefix: optionalKey(PullThroughCacheRuleRepositoryPrefix),
      upstreamRegistryUrl: optionalKey(Schema_String),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      registryId: optionalKey(RegistryId),
      credentialArn: optionalKey(CredentialArn),
      customRoleArn: optionalKey(CustomRoleArn),
      upstreamRoleArn: optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type DeletePullThroughCacheRuleResponse =
  typeof DeletePullThroughCacheRuleResponse.Type;

export const UpdatePullThroughCacheRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      ecrRepositoryPrefix: PullThroughCacheRuleRepositoryPrefix,
      credentialArn: optionalKey(CredentialArn),
      customRoleArn: optionalKey(CustomRoleArn),
      upstreamRoleArn: optionalKey(CustomRoleArn),
    }),
  );

export type UpdatePullThroughCacheRuleRequest =
  typeof UpdatePullThroughCacheRuleRequest.Type;

export const UpdatePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ecrRepositoryPrefix: optionalKey(PullThroughCacheRuleRepositoryPrefix),
      registryId: optionalKey(RegistryId),
      updatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      credentialArn: optionalKey(CredentialArn),
      customRoleArn: optionalKey(CustomRoleArn),
      upstreamRoleArn: optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type UpdatePullThroughCacheRuleResponse =
  typeof UpdatePullThroughCacheRuleResponse.Type;

export const ValidatePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ecrRepositoryPrefix: optionalKey(PullThroughCacheRuleRepositoryPrefix),
      registryId: optionalKey(RegistryId),
      upstreamRegistryUrl: optionalKey(Schema_String),
      credentialArn: optionalKey(CredentialArn),
      customRoleArn: optionalKey(CustomRoleArn),
      upstreamRoleArn: optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
      isValid: optionalKey(Schema_Boolean.annotate({ default: false })),
      failure: optionalKey(Schema_String),
    }),
  );

export type ValidatePullThroughCacheRuleResponse =
  typeof ValidatePullThroughCacheRuleResponse.Type;

export const PullThroughCacheRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ecrRepositoryPrefix: optionalKey(PullThroughCacheRuleRepositoryPrefix),
    upstreamRegistryUrl: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    registryId: optionalKey(RegistryId),
    credentialArn: optionalKey(CredentialArn),
    customRoleArn: optionalKey(CustomRoleArn),
    upstreamRoleArn: optionalKey(CustomRoleArn),
    upstreamRepositoryPrefix: optionalKey(PullThroughCacheRuleRepositoryPrefix),
    upstreamRegistry: optionalKey(UpstreamRegistry),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PullThroughCacheRule" }),
);

export type PullThroughCacheRule = typeof PullThroughCacheRule.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PutImageScanningConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageScanningConfiguration: ImageScanningConfiguration,
    }),
  );

export type PutImageScanningConfigurationRequest =
  typeof PutImageScanningConfigurationRequest.Type;

export const PutImageScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      imageScanningConfiguration: optionalKey(ImageScanningConfiguration),
    }),
  );

export type PutImageScanningConfigurationResponse =
  typeof PutImageScanningConfigurationResponse.Type;

export const DeleteRepositoryCreationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      prefix: Prefix,
    }),
  );

export type DeleteRepositoryCreationTemplateRequest =
  typeof DeleteRepositoryCreationTemplateRequest.Type;

export const DescribeRepositoryCreationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      prefixes: optionalKey(Schema_Array(Prefix)),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type DescribeRepositoryCreationTemplatesRequest =
  typeof DescribeRepositoryCreationTemplatesRequest.Type;

export const DeleteRepositoryPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      policyText: optionalKey(RepositoryPolicyText),
    }),
);

export type DeleteRepositoryPolicyResponse =
  typeof DeleteRepositoryPolicyResponse.Type;

export const GetRepositoryPolicyResponse = DeleteRepositoryPolicyResponse;

export type GetRepositoryPolicyResponse =
  typeof GetRepositoryPolicyResponse.Type;

export const SetRepositoryPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    policyText: RepositoryPolicyText,
    force: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type SetRepositoryPolicyRequest = typeof SetRepositoryPolicyRequest.Type;

export const SetRepositoryPolicyResponse = DeleteRepositoryPolicyResponse;

export type SetRepositoryPolicyResponse =
  typeof SetRepositoryPolicyResponse.Type;

export const DeleteLifecyclePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      lifecyclePolicyText: optionalKey(LifecyclePolicyText),
      lastEvaluatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DeleteLifecyclePolicyResponse =
  typeof DeleteLifecyclePolicyResponse.Type;

export const GetLifecyclePolicyResponse = DeleteLifecyclePolicyResponse;

export type GetLifecyclePolicyResponse = typeof GetLifecyclePolicyResponse.Type;

export const PutLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    lifecyclePolicyText: LifecyclePolicyText,
  }),
);

export type PutLifecyclePolicyRequest = typeof PutLifecyclePolicyRequest.Type;

export const PutLifecyclePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    lifecyclePolicyText: optionalKey(LifecyclePolicyText),
  }),
);

export type PutLifecyclePolicyResponse = typeof PutLifecyclePolicyResponse.Type;

export const StartLifecyclePolicyPreviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      lifecyclePolicyText: optionalKey(LifecyclePolicyText),
    }),
  );

export type StartLifecyclePolicyPreviewRequest =
  typeof StartLifecyclePolicyPreviewRequest.Type;

export const DeleteRegistryPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      policyText: optionalKey(RegistryPolicyText),
    }),
);

export type DeleteRegistryPolicyResponse =
  typeof DeleteRegistryPolicyResponse.Type;

export const GetRegistryPolicyResponse = DeleteRegistryPolicyResponse;

export type GetRegistryPolicyResponse = typeof GetRegistryPolicyResponse.Type;

export const PutRegistryPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyText: RegistryPolicyText,
  }),
);

export type PutRegistryPolicyRequest = typeof PutRegistryPolicyRequest.Type;

export const PutRegistryPolicyResponse = DeleteRegistryPolicyResponse;

export type PutRegistryPolicyResponse = typeof PutRegistryPolicyResponse.Type;

export const DeregisterPullTimeUpdateExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      principalArn: PrincipalArn,
    }),
  );

export type DeregisterPullTimeUpdateExclusionRequest =
  typeof DeregisterPullTimeUpdateExclusionRequest.Type;

export const DeregisterPullTimeUpdateExclusionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      principalArn: optionalKey(PrincipalArn),
    }),
  );

export type DeregisterPullTimeUpdateExclusionResponse =
  typeof DeregisterPullTimeUpdateExclusionResponse.Type;

export const ListPullTimeUpdateExclusionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pullTimeUpdateExclusions: optionalKey(
        Schema_Array(PrincipalArn).check(isMinLength(0), isMaxLength(100)),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListPullTimeUpdateExclusionsResponse =
  typeof ListPullTimeUpdateExclusionsResponse.Type;

export const RegisterPullTimeUpdateExclusionRequest =
  DeregisterPullTimeUpdateExclusionRequest;

export type RegisterPullTimeUpdateExclusionRequest =
  typeof RegisterPullTimeUpdateExclusionRequest.Type;

export const RegisterPullTimeUpdateExclusionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      principalArn: optionalKey(PrincipalArn),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type RegisterPullTimeUpdateExclusionResponse =
  typeof RegisterPullTimeUpdateExclusionResponse.Type;

export const StopReplicationBackfillRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      replicationBackfillId: ReplicationBackfillId,
    }),
);

export type StopReplicationBackfillRequest =
  typeof StopReplicationBackfillRequest.Type;

export const DescribeReplicationBackfillResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      replicationBackfillId: ReplicationBackfillId,
      resultStatusFilter: optionalKey(ReplicationBackfillResultStatus),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeReplicationBackfillResultsRequest =
  typeof DescribeReplicationBackfillResultsRequest.Type;

export const GetAccountSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: AccountSettingName,
  }),
);

export type GetAccountSettingRequest = typeof GetAccountSettingRequest.Type;

export const GetAccountSettingResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(AccountSettingName),
    value: optionalKey(AccountSettingName),
  }),
);

export type GetAccountSettingResponse = typeof GetAccountSettingResponse.Type;

export const PutAccountSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: AccountSettingName,
    value: Schema_String,
  }),
);

export type PutAccountSettingRequest = typeof PutAccountSettingRequest.Type;

export const PutAccountSettingResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(AccountSettingName),
    value: optionalKey(Schema_String),
  }),
);

export type PutAccountSettingResponse = typeof PutAccountSettingResponse.Type;

export const StartLifecyclePolicyPreviewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      lifecyclePolicyText: optionalKey(LifecyclePolicyText),
      status: optionalKey(LifecyclePolicyPreviewStatus),
    }),
  );

export type StartLifecyclePolicyPreviewResponse =
  typeof StartLifecyclePolicyPreviewResponse.Type;

export const PutImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageManifest: ImageManifest,
    imageManifestMediaType: optionalKey(Schema_String),
    imageTag: optionalKey(ImageTag),
    imageDigest: optionalKey(Schema_String),
  }),
);

export type PutImageRequest = typeof PutImageRequest.Type;

export const ImageIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageDigest: optionalKey(Schema_String),
    imageTag: optionalKey(ImageTag),
  }).annotate({ identifier: "ImageIdentifier" }),
);

export type ImageIdentifier = typeof ImageIdentifier.Type;

export const AwsEcrContainerImageDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      architecture: optionalKey(Schema_String),
      author: optionalKey(Schema_String),
      imageHash: optionalKey(Schema_String),
      imageTags: optionalKey(Schema_Array(ImageTag)),
      platform: optionalKey(Schema_String),
      pushedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      lastInUseAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      inUseCount: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      registry: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
    }).annotate({ identifier: "AwsEcrContainerImageDetails" }),
);

export type AwsEcrContainerImageDetails =
  typeof AwsEcrContainerImageDetails.Type;

export const UploadLayerPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    uploadId: UploadId,
    partFirstByte: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    partLastByte: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    layerPartBlob: LayerPartBlob,
  }),
);

export type UploadLayerPartRequest = typeof UploadLayerPartRequest.Type;

export const Layer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    layerDigest: optionalKey(LayerDigest),
    layerAvailability: optionalKey(LayerAvailability),
    layerSize: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    mediaType: optionalKey(Schema_String),
  }).annotate({ identifier: "Layer" }),
);

export type Layer = typeof Layer.Type;

export const LayerFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    layerDigest: optionalKey(BatchedOperationLayerDigest),
    failureCode: optionalKey(LayerFailureCode),
    failureReason: optionalKey(Schema_String),
  }).annotate({ identifier: "LayerFailure" }),
);

export type LayerFailure = typeof LayerFailure.Type;

export const RepositoryScanningConfigurationFailure =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositoryName: optionalKey(RepositoryName),
      failureCode: optionalKey(ScanningConfigurationFailureCode),
      failureReason: optionalKey(Schema_String),
    }).annotate({ identifier: "RepositoryScanningConfigurationFailure" }),
  );

export type RepositoryScanningConfigurationFailure =
  typeof RepositoryScanningConfigurationFailure.Type;

export const ImageTagMutabilityExclusionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filterType: ImageTagMutabilityExclusionFilterType,
      filter: ImageTagMutabilityExclusionFilterValue,
    }).annotate({ identifier: "ImageTagMutabilityExclusionFilter" }),
  );

export type ImageTagMutabilityExclusionFilter =
  typeof ImageTagMutabilityExclusionFilter.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionType: EncryptionType,
    kmsKey: optionalKey(KmsKey),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const EncryptionConfigurationForRepositoryCreationTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encryptionType: EncryptionType,
      kmsKey: optionalKey(KmsKeyForRepositoryCreationTemplate),
    }).annotate({
      identifier: "EncryptionConfigurationForRepositoryCreationTemplate",
    }),
  );

export type EncryptionConfigurationForRepositoryCreationTemplate =
  typeof EncryptionConfigurationForRepositoryCreationTemplate.Type;

export const ReplicationDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: Region,
    registryId: RegistryId,
  }).annotate({ identifier: "ReplicationDestination" }),
);

export type ReplicationDestination = typeof ReplicationDestination.Type;

export const ImageReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: optionalKey(Region),
    registryId: optionalKey(RegistryId),
    status: optionalKey(ReplicationStatus),
    failureCode: optionalKey(Schema_String),
  }).annotate({ identifier: "ImageReplicationStatus" }),
);

export type ImageReplicationStatus = typeof ImageReplicationStatus.Type;

export const ImageScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ScanStatus),
    description: optionalKey(Schema_String),
  }).annotate({ identifier: "ImageScanStatus" }),
);

export type ImageScanStatus = typeof ImageScanStatus.Type;

export const ImageScanFindingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageScanCompletedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    vulnerabilitySourceUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    findingSeverityCounts: optionalKey(FindingSeverityCounts),
  }).annotate({ identifier: "ImageScanFindingsSummary" }),
);

export type ImageScanFindingsSummary = typeof ImageScanFindingsSummary.Type;

export const ImageSigningStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    signingProfileArn: optionalKey(SigningProfileArn),
    failureCode: optionalKey(Schema_String),
    failureReason: optionalKey(Schema_String),
    status: optionalKey(SigningStatus),
  }).annotate({ identifier: "ImageSigningStatus" }),
);

export type ImageSigningStatus = typeof ImageSigningStatus.Type;

export const LifecyclePolicyPreviewFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tagStatus: optionalKey(TagStatus),
    }).annotate({ identifier: "LifecyclePolicyPreviewFilter" }),
);

export type LifecyclePolicyPreviewFilter =
  typeof LifecyclePolicyPreviewFilter.Type;

export const DescribeImagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tagStatus: optionalKey(TagStatus),
    imageStatus: optionalKey(ImageStatusFilter),
  }).annotate({ identifier: "DescribeImagesFilter" }),
);

export type DescribeImagesFilter = typeof DescribeImagesFilter.Type;

export const ListImagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tagStatus: optionalKey(TagStatus),
    imageStatus: optionalKey(ImageStatusFilter),
  }).annotate({ identifier: "ListImagesFilter" }),
);

export type ListImagesFilter = typeof ListImagesFilter.Type;

export const AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationToken: optionalKey(Base64),
    expiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    proxyEndpoint: optionalKey(Schema_String),
  }).annotate({ identifier: "AuthorizationData" }),
);

export type AuthorizationData = typeof AuthorizationData.Type;

export const ListImageReferrersFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    artifactTypes: optionalKey(
      Schema_Array(ArtifactType).check(isMinLength(0), isMaxLength(5)),
    ),
    artifactStatus: optionalKey(ArtifactStatusFilter),
  }).annotate({ identifier: "ListImageReferrersFilter" }),
);

export type ListImageReferrersFilter = typeof ListImageReferrersFilter.Type;

export const ImageReferrer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    digest: Schema_String,
    mediaType: Schema_String,
    artifactType: optionalKey(ArtifactType),
    size: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    annotations: optionalKey(Annotations),
    artifactStatus: optionalKey(ArtifactStatus),
  }).annotate({ identifier: "ImageReferrer" }),
);

export type ImageReferrer = typeof ImageReferrer.Type;

export const ScanningRepositoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: ScanningRepositoryFilterValue,
    filterType: ScanningRepositoryFilterType,
  }).annotate({ identifier: "ScanningRepositoryFilter" }),
);

export type ScanningRepositoryFilter = typeof ScanningRepositoryFilter.Type;

export const LifecyclePolicyRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(ImageActionType),
    targetStorageClass: optionalKey(LifecyclePolicyTargetStorageClass),
  }).annotate({ identifier: "LifecyclePolicyRuleAction" }),
);

export type LifecyclePolicyRuleAction = typeof LifecyclePolicyRuleAction.Type;

export const TransitioningImageTotalCount = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetStorageClass: optionalKey(LifecyclePolicyTargetStorageClass),
      imageTotalCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "TransitioningImageTotalCount" }),
);

export type TransitioningImageTotalCount =
  typeof TransitioningImageTotalCount.Type;

export const SigningRepositoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: SigningRepositoryFilterValue,
    filterType: SigningRepositoryFilterType,
  }).annotate({ identifier: "SigningRepositoryFilter" }),
);

export type SigningRepositoryFilter = typeof SigningRepositoryFilter.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: AttributeKey,
    value: optionalKey(AttributeValue),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const PackageVulnerabilityDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cvss: optionalKey(Schema_Array(CvssScore)),
      referenceUrls: optionalKey(Schema_Array(Schema_String)),
      relatedVulnerabilities: optionalKey(Schema_Array(Schema_String)),
      source: optionalKey(Schema_String),
      sourceUrl: optionalKey(Schema_String),
      vendorCreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      vendorSeverity: optionalKey(Schema_String),
      vendorUpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      vulnerabilityId: optionalKey(Schema_String),
      vulnerablePackages: optionalKey(Schema_Array(VulnerablePackage)),
    }).annotate({ identifier: "PackageVulnerabilityDetails" }),
);

export type PackageVulnerabilityDetails =
  typeof PackageVulnerabilityDetails.Type;

export const Remediation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendation: optionalKey(Recommendation),
  }).annotate({ identifier: "Remediation" }),
);

export type Remediation = typeof Remediation.Type;

export const RepositoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: RepositoryFilterValue,
    filterType: RepositoryFilterType,
  }).annotate({ identifier: "RepositoryFilter" }),
);

export type RepositoryFilter = typeof RepositoryFilter.Type;

export const CvssScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adjustments: optionalKey(Schema_Array(CvssScoreAdjustment)),
    score: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    scoreSource: optionalKey(Schema_String),
    scoringVector: optionalKey(Schema_String),
    version: optionalKey(Schema_String),
  }).annotate({ identifier: "CvssScoreDetails" }),
);

export type CvssScoreDetails = typeof CvssScoreDetails.Type;

export const DescribePullThroughCacheRulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pullThroughCacheRules: optionalKey(Schema_Array(PullThroughCacheRule)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribePullThroughCacheRulesResponse =
  typeof DescribePullThroughCacheRulesResponse.Type;

export const BatchDeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageIds: Schema_Array(ImageIdentifier).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type BatchDeleteImageRequest = typeof BatchDeleteImageRequest.Type;

export const BatchGetImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageIds: Schema_Array(ImageIdentifier).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    acceptedMediaTypes: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type BatchGetImageRequest = typeof BatchGetImageRequest.Type;

export const DescribeImageReplicationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositoryName: RepositoryName,
      imageId: ImageIdentifier,
      registryId: optionalKey(RegistryId),
    }),
  );

export type DescribeImageReplicationStatusRequest =
  typeof DescribeImageReplicationStatusRequest.Type;

export const DescribeImageScanFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageId: ImageIdentifier,
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type DescribeImageScanFindingsRequest =
  typeof DescribeImageScanFindingsRequest.Type;

export const DescribeImageSigningStatusRequest =
  DescribeImageReplicationStatusRequest;

export type DescribeImageSigningStatusRequest =
  typeof DescribeImageSigningStatusRequest.Type;

export const ListImagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageIds: optionalKey(
      Schema_Array(ImageIdentifier).check(isMinLength(1), isMaxLength(100)),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListImagesResponse = typeof ListImagesResponse.Type;

export const StartImageScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageId: ImageIdentifier,
  }),
);

export type StartImageScanRequest = typeof StartImageScanRequest.Type;

export const UpdateImageStorageClassRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageId: ImageIdentifier,
      targetStorageClass: TargetStorageClass,
    }),
);

export type UpdateImageStorageClassRequest =
  typeof UpdateImageStorageClassRequest.Type;

export const UpdateImageStorageClassResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      imageId: optionalKey(ImageIdentifier),
      imageStatus: optionalKey(ImageStatus),
    }),
);

export type UpdateImageStorageClassResponse =
  typeof UpdateImageStorageClassResponse.Type;

export const ImageFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageId: optionalKey(ImageIdentifier),
    failureCode: optionalKey(ImageFailureCode),
    failureReason: optionalKey(Schema_String),
  }).annotate({ identifier: "ImageFailure" }),
);

export type ImageFailure = typeof ImageFailure.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    imageId: optionalKey(ImageIdentifier),
    imageManifest: optionalKey(ImageManifest),
    imageManifestMediaType: optionalKey(Schema_String),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const ReplicationBackfillResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryName: RepositoryName,
    imageId: ImageIdentifier,
    status: ReplicationBackfillResultStatus,
    failureCode: optionalKey(Schema_String),
    subImageFailureCodes: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ReplicationBackfillResult" }),
);

export type ReplicationBackfillResult = typeof ReplicationBackfillResult.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsEcrContainerImage: optionalKey(AwsEcrContainerImageDetails),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const BatchCheckLayerAvailabilityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      layers: optionalKey(Schema_Array(Layer)),
      failures: optionalKey(Schema_Array(LayerFailure)),
    }),
  );

export type BatchCheckLayerAvailabilityResponse =
  typeof BatchCheckLayerAvailabilityResponse.Type;

export const PutImageTagMutabilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageTagMutability: ImageTagMutability,
      imageTagMutabilityExclusionFilters: optionalKey(
        Schema_Array(ImageTagMutabilityExclusionFilter).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    }),
);

export type PutImageTagMutabilityRequest =
  typeof PutImageTagMutabilityRequest.Type;

export const PutImageTagMutabilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      imageTagMutability: optionalKey(ImageTagMutability),
      imageTagMutabilityExclusionFilters: optionalKey(
        Schema_Array(ImageTagMutabilityExclusionFilter).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    }),
);

export type PutImageTagMutabilityResponse =
  typeof PutImageTagMutabilityResponse.Type;

export const CreateRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    tags: optionalKey(Schema_Array(Tag)),
    imageTagMutability: optionalKey(ImageTagMutability),
    imageTagMutabilityExclusionFilters: optionalKey(
      Schema_Array(ImageTagMutabilityExclusionFilter).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    ),
    imageScanningConfiguration: optionalKey(ImageScanningConfiguration),
    encryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type CreateRepositoryRequest = typeof CreateRepositoryRequest.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryArn: optionalKey(Schema_String),
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    repositoryUri: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageTagMutability: optionalKey(ImageTagMutability),
    imageTagMutabilityExclusionFilters: optionalKey(
      Schema_Array(ImageTagMutabilityExclusionFilter).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    ),
    imageScanningConfiguration: optionalKey(ImageScanningConfiguration),
    encryptionConfiguration: optionalKey(EncryptionConfiguration),
  }).annotate({ identifier: "Repository" }),
);

export type Repository = typeof Repository.Type;

export const CreateRepositoryCreationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      prefix: Prefix,
      description: optionalKey(RepositoryTemplateDescription),
      encryptionConfiguration: optionalKey(
        EncryptionConfigurationForRepositoryCreationTemplate,
      ),
      resourceTags: optionalKey(Schema_Array(Tag)),
      imageTagMutability: optionalKey(ImageTagMutability),
      imageTagMutabilityExclusionFilters: optionalKey(
        Schema_Array(ImageTagMutabilityExclusionFilter).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
      repositoryPolicy: optionalKey(RepositoryPolicyText),
      lifecyclePolicy: optionalKey(
        LifecyclePolicyTextForRepositoryCreationTemplate,
      ),
      appliedFor: Schema_Array(RCTAppliedFor),
      customRoleArn: optionalKey(CustomRoleArn),
    }),
  );

export type CreateRepositoryCreationTemplateRequest =
  typeof CreateRepositoryCreationTemplateRequest.Type;

export const UpdateRepositoryCreationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      prefix: Prefix,
      description: optionalKey(RepositoryTemplateDescription),
      encryptionConfiguration: optionalKey(
        EncryptionConfigurationForRepositoryCreationTemplate,
      ),
      resourceTags: optionalKey(Schema_Array(Tag)),
      imageTagMutability: optionalKey(ImageTagMutability),
      imageTagMutabilityExclusionFilters: optionalKey(
        Schema_Array(ImageTagMutabilityExclusionFilter).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
      repositoryPolicy: optionalKey(RepositoryPolicyText),
      lifecyclePolicy: optionalKey(
        LifecyclePolicyTextForRepositoryCreationTemplate,
      ),
      appliedFor: optionalKey(Schema_Array(RCTAppliedFor)),
      customRoleArn: optionalKey(CustomRoleArn),
    }),
  );

export type UpdateRepositoryCreationTemplateRequest =
  typeof UpdateRepositoryCreationTemplateRequest.Type;

export const RepositoryCreationTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    prefix: optionalKey(Prefix),
    description: optionalKey(RepositoryTemplateDescription),
    encryptionConfiguration: optionalKey(
      EncryptionConfigurationForRepositoryCreationTemplate,
    ),
    resourceTags: optionalKey(Schema_Array(Tag)),
    imageTagMutability: optionalKey(ImageTagMutability),
    imageTagMutabilityExclusionFilters: optionalKey(
      Schema_Array(ImageTagMutabilityExclusionFilter).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    ),
    repositoryPolicy: optionalKey(RepositoryPolicyText),
    lifecyclePolicy: optionalKey(
      LifecyclePolicyTextForRepositoryCreationTemplate,
    ),
    appliedFor: optionalKey(Schema_Array(RCTAppliedFor)),
    customRoleArn: optionalKey(CustomRoleArn),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RepositoryCreationTemplate" }),
);

export type RepositoryCreationTemplate = typeof RepositoryCreationTemplate.Type;

export const StartReplicationBackfillRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      destination: ReplicationDestination,
    }),
);

export type StartReplicationBackfillRequest =
  typeof StartReplicationBackfillRequest.Type;

export const StartReplicationBackfillResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationBackfillId: optionalKey(ReplicationBackfillId),
      registryId: optionalKey(RegistryId),
      destination: optionalKey(ReplicationDestination),
      status: optionalKey(ReplicationBackfillStatus),
      startedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type StartReplicationBackfillResponse =
  typeof StartReplicationBackfillResponse.Type;

export const StopReplicationBackfillResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      replicationBackfillId: optionalKey(ReplicationBackfillId),
      destination: optionalKey(ReplicationDestination),
      status: optionalKey(ReplicationBackfillStatus),
      startedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type StopReplicationBackfillResponse =
  typeof StopReplicationBackfillResponse.Type;

export const ReplicationBackfillSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    replicationBackfillId: ReplicationBackfillId,
    destination: ReplicationDestination,
    status: ReplicationBackfillStatus,
    failureCode: optionalKey(Schema_String),
    progress: optionalKey(ReplicationBackfillProgress),
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReplicationBackfillSummary" }),
);

export type ReplicationBackfillSummary = typeof ReplicationBackfillSummary.Type;

export const DescribeImageReplicationStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositoryName: optionalKey(RepositoryName),
      imageId: optionalKey(ImageIdentifier),
      replicationStatuses: optionalKey(Schema_Array(ImageReplicationStatus)),
    }),
  );

export type DescribeImageReplicationStatusResponse =
  typeof DescribeImageReplicationStatusResponse.Type;

export const StartImageScanResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    imageId: optionalKey(ImageIdentifier),
    imageScanStatus: optionalKey(ImageScanStatus),
  }),
);

export type StartImageScanResponse = typeof StartImageScanResponse.Type;

export const ImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    imageDigest: optionalKey(Schema_String),
    imageTags: optionalKey(Schema_Array(ImageTag)),
    imageSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    imagePushedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageScanStatus: optionalKey(ImageScanStatus),
    imageScanFindingsSummary: optionalKey(ImageScanFindingsSummary),
    imageManifestMediaType: optionalKey(Schema_String),
    artifactMediaType: optionalKey(Schema_String),
    lastRecordedPullTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    subjectManifestDigest: optionalKey(Schema_String),
    imageStatus: optionalKey(ImageStatus),
    lastArchivedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastActivatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ImageDetail" }),
);

export type ImageDetail = typeof ImageDetail.Type;

export const DescribeImageSigningStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositoryName: optionalKey(RepositoryName),
      imageId: optionalKey(ImageIdentifier),
      registryId: optionalKey(RegistryId),
      signingStatuses: optionalKey(Schema_Array(ImageSigningStatus)),
    }),
  );

export type DescribeImageSigningStatusResponse =
  typeof DescribeImageSigningStatusResponse.Type;

export const GetLifecyclePolicyPreviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageIds: optionalKey(
        Schema_Array(ImageIdentifier).check(isMinLength(1), isMaxLength(100)),
      ),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      filter: optionalKey(LifecyclePolicyPreviewFilter),
    }),
  );

export type GetLifecyclePolicyPreviewRequest =
  typeof GetLifecyclePolicyPreviewRequest.Type;

export const DescribeImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageIds: optionalKey(
      Schema_Array(ImageIdentifier).check(isMinLength(1), isMaxLength(100)),
    ),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    filter: optionalKey(DescribeImagesFilter),
  }),
);

export type DescribeImagesRequest = typeof DescribeImagesRequest.Type;

export const ListImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    filter: optionalKey(ListImagesFilter),
  }),
);

export type ListImagesRequest = typeof ListImagesRequest.Type;

export const GetAuthorizationTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      authorizationData: optionalKey(Schema_Array(AuthorizationData)),
    }),
);

export type GetAuthorizationTokenResponse =
  typeof GetAuthorizationTokenResponse.Type;

export const ListImageReferrersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    subjectId: SubjectIdentifier,
    filter: optionalKey(ListImageReferrersFilter),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type ListImageReferrersRequest = typeof ListImageReferrersRequest.Type;

export const ListImageReferrersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    referrers: optionalKey(Schema_Array(ImageReferrer)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListImageReferrersResponse = typeof ListImageReferrersResponse.Type;

export const RepositoryScanningConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repositoryArn: optionalKey(Schema_String),
      repositoryName: optionalKey(RepositoryName),
      scanOnPush: optionalKey(Schema_Boolean.annotate({ default: false })),
      scanFrequency: optionalKey(ScanFrequency),
      appliedScanFilters: optionalKey(
        Schema_Array(ScanningRepositoryFilter).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "RepositoryScanningConfiguration" }),
);

export type RepositoryScanningConfiguration =
  typeof RepositoryScanningConfiguration.Type;

export const RegistryScanningRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanFrequency: ScanFrequency,
    repositoryFilters: Schema_Array(ScanningRepositoryFilter).check(
      isMinLength(0),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "RegistryScanningRule" }),
);

export type RegistryScanningRule = typeof RegistryScanningRule.Type;

export const LifecyclePolicyPreviewResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imageTags: optionalKey(Schema_Array(ImageTag)),
      imageDigest: optionalKey(Schema_String),
      imagePushedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      action: optionalKey(LifecyclePolicyRuleAction),
      appliedRulePriority: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      storageClass: optionalKey(LifecyclePolicyStorageClass),
    }).annotate({ identifier: "LifecyclePolicyPreviewResult" }),
);

export type LifecyclePolicyPreviewResult =
  typeof LifecyclePolicyPreviewResult.Type;

export const LifecyclePolicyPreviewSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      expiringImageTotalCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      transitioningImageTotalCounts: optionalKey(
        Schema_Array(TransitioningImageTotalCount),
      ),
    }).annotate({ identifier: "LifecyclePolicyPreviewSummary" }),
);

export type LifecyclePolicyPreviewSummary =
  typeof LifecyclePolicyPreviewSummary.Type;

export const SigningRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    signingProfileArn: SigningProfileArn,
    repositoryFilters: optionalKey(
      Schema_Array(SigningRepositoryFilter).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "SigningRule" }),
);

export type SigningRule = typeof SigningRule.Type;

export const ImageScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    description: optionalKey(Schema_String),
    uri: optionalKey(Schema_String),
    severity: optionalKey(FindingSeverity),
    attributes: optionalKey(
      Schema_Array(Attribute).check(isMinLength(0), isMaxLength(50)),
    ),
  }).annotate({ identifier: "ImageScanFinding" }),
);

export type ImageScanFinding = typeof ImageScanFinding.Type;

export const ReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: Schema_Array(ReplicationDestination).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    repositoryFilters: optionalKey(
      Schema_Array(RepositoryFilter).check(isMinLength(1), isMaxLength(100)),
    ),
    deleteReplication: optionalKey(DeleteReplication),
  }).annotate({ identifier: "ReplicationRule" }),
);

export type ReplicationRule = typeof ReplicationRule.Type;

export const ScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cvss: optionalKey(CvssScoreDetails),
  }).annotate({ identifier: "ScoreDetails" }),
);

export type ScoreDetails = typeof ScoreDetails.Type;

export const BatchDeleteImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageIds: optionalKey(
      Schema_Array(ImageIdentifier).check(isMinLength(1), isMaxLength(100)),
    ),
    failures: optionalKey(Schema_Array(ImageFailure)),
  }),
);

export type BatchDeleteImageResponse = typeof BatchDeleteImageResponse.Type;

export const BatchGetImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    images: optionalKey(Schema_Array(Image)),
    failures: optionalKey(Schema_Array(ImageFailure)),
  }),
);

export type BatchGetImageResponse = typeof BatchGetImageResponse.Type;

export const PutImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(Image),
  }),
);

export type PutImageResponse = typeof PutImageResponse.Type;

export const DescribeReplicationBackfillResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      replicationBackfillId: optionalKey(ReplicationBackfillId),
      destination: optionalKey(ReplicationDestination),
      status: optionalKey(ReplicationBackfillStatus),
      failureCode: optionalKey(Schema_String),
      progress: optionalKey(ReplicationBackfillProgress),
      results: optionalKey(Schema_Array(ReplicationBackfillResult)),
      startedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeReplicationBackfillResultsResponse =
  typeof DescribeReplicationBackfillResultsResponse.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    details: optionalKey(ResourceDetails),
    id: optionalKey(Schema_String),
    tags: optionalKey(Tags),
    type: optionalKey(Schema_String),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const CreateRepositoryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repository: optionalKey(Repository),
  }),
);

export type CreateRepositoryResponse = typeof CreateRepositoryResponse.Type;

export const DeleteRepositoryResponse = CreateRepositoryResponse;

export type DeleteRepositoryResponse = typeof DeleteRepositoryResponse.Type;

export const DescribeRepositoriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repositories: optionalKey(Schema_Array(Repository)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type DescribeRepositoriesResponse =
  typeof DescribeRepositoriesResponse.Type;

export const CreateRepositoryCreationTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryCreationTemplate: optionalKey(RepositoryCreationTemplate),
    }),
  );

export type CreateRepositoryCreationTemplateResponse =
  typeof CreateRepositoryCreationTemplateResponse.Type;

export const DeleteRepositoryCreationTemplateResponse =
  CreateRepositoryCreationTemplateResponse;

export type DeleteRepositoryCreationTemplateResponse =
  typeof DeleteRepositoryCreationTemplateResponse.Type;

export const DescribeRepositoryCreationTemplatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryCreationTemplates: optionalKey(
        Schema_Array(RepositoryCreationTemplate),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRepositoryCreationTemplatesResponse =
  typeof DescribeRepositoryCreationTemplatesResponse.Type;

export const UpdateRepositoryCreationTemplateResponse =
  CreateRepositoryCreationTemplateResponse;

export type UpdateRepositoryCreationTemplateResponse =
  typeof UpdateRepositoryCreationTemplateResponse.Type;

export const ListReplicationBackfillsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      backfills: optionalKey(Schema_Array(ReplicationBackfillSummary)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListReplicationBackfillsResponse =
  typeof ListReplicationBackfillsResponse.Type;

export const DescribeImagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageDetails: optionalKey(Schema_Array(ImageDetail)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type DescribeImagesResponse = typeof DescribeImagesResponse.Type;

export const BatchGetRepositoryScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanningConfigurations: optionalKey(
        Schema_Array(RepositoryScanningConfiguration),
      ),
      failures: optionalKey(
        Schema_Array(RepositoryScanningConfigurationFailure),
      ),
    }),
  );

export type BatchGetRepositoryScanningConfigurationResponse =
  typeof BatchGetRepositoryScanningConfigurationResponse.Type;

export const PutRegistryScanningConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanType: optionalKey(ScanType),
      rules: optionalKey(
        Schema_Array(RegistryScanningRule).check(
          isMinLength(0),
          isMaxLength(2),
        ),
      ),
    }),
  );

export type PutRegistryScanningConfigurationRequest =
  typeof PutRegistryScanningConfigurationRequest.Type;

export const RegistryScanningConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanType: optionalKey(ScanType),
      rules: optionalKey(
        Schema_Array(RegistryScanningRule).check(
          isMinLength(0),
          isMaxLength(2),
        ),
      ),
    }).annotate({ identifier: "RegistryScanningConfiguration" }),
);

export type RegistryScanningConfiguration =
  typeof RegistryScanningConfiguration.Type;

export const GetLifecyclePolicyPreviewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      lifecyclePolicyText: optionalKey(LifecyclePolicyText),
      status: optionalKey(LifecyclePolicyPreviewStatus),
      nextToken: optionalKey(Schema_String),
      previewResults: optionalKey(Schema_Array(LifecyclePolicyPreviewResult)),
      summary: optionalKey(LifecyclePolicyPreviewSummary),
    }),
  );

export type GetLifecyclePolicyPreviewResponse =
  typeof GetLifecyclePolicyPreviewResponse.Type;

export const SigningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rules: Schema_Array(SigningRule).check(isMinLength(0), isMaxLength(10)),
  }).annotate({ identifier: "SigningConfiguration" }),
);

export type SigningConfiguration = typeof SigningConfiguration.Type;

export const ReplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rules: Schema_Array(ReplicationRule).check(isMinLength(0), isMaxLength(25)),
  }).annotate({ identifier: "ReplicationConfiguration" }),
);

export type ReplicationConfiguration = typeof ReplicationConfiguration.Type;

export const EnhancedImageScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsAccountId: optionalKey(RegistryId),
    description: optionalKey(Schema_String),
    findingArn: optionalKey(Schema_String),
    firstObservedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastObservedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    packageVulnerabilityDetails: optionalKey(PackageVulnerabilityDetails),
    remediation: optionalKey(Remediation),
    resources: optionalKey(Schema_Array(Resource)),
    score: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    scoreDetails: optionalKey(ScoreDetails),
    severity: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    title: optionalKey(Schema_String),
    type: optionalKey(Schema_String),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    fixAvailable: optionalKey(Schema_String),
    exploitAvailable: optionalKey(Schema_String),
  }).annotate({ identifier: "EnhancedImageScanFinding" }),
);

export type EnhancedImageScanFinding = typeof EnhancedImageScanFinding.Type;

export const GetRegistryScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      scanningConfiguration: optionalKey(RegistryScanningConfiguration),
    }),
  );

export type GetRegistryScanningConfigurationResponse =
  typeof GetRegistryScanningConfigurationResponse.Type;

export const PutRegistryScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryScanningConfiguration: optionalKey(RegistryScanningConfiguration),
    }),
  );

export type PutRegistryScanningConfigurationResponse =
  typeof PutRegistryScanningConfigurationResponse.Type;

export const DeleteSigningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      signingConfiguration: optionalKey(SigningConfiguration),
    }),
  );

export type DeleteSigningConfigurationResponse =
  typeof DeleteSigningConfigurationResponse.Type;

export const GetSigningConfigurationResponse =
  DeleteSigningConfigurationResponse;

export type GetSigningConfigurationResponse =
  typeof GetSigningConfigurationResponse.Type;

export const PutSigningConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      signingConfiguration: SigningConfiguration,
    }),
);

export type PutSigningConfigurationRequest =
  typeof PutSigningConfigurationRequest.Type;

export const PutSigningConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      signingConfiguration: optionalKey(SigningConfiguration),
    }),
);

export type PutSigningConfigurationResponse =
  typeof PutSigningConfigurationResponse.Type;

export const DescribeRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    replicationConfiguration: optionalKey(ReplicationConfiguration),
  }),
);

export type DescribeRegistryResponse = typeof DescribeRegistryResponse.Type;

export const PutReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationConfiguration: ReplicationConfiguration,
    }),
  );

export type PutReplicationConfigurationRequest =
  typeof PutReplicationConfigurationRequest.Type;

export const PutReplicationConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationConfiguration: optionalKey(ReplicationConfiguration),
    }),
  );

export type PutReplicationConfigurationResponse =
  typeof PutReplicationConfigurationResponse.Type;

export const ImageScanFindings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageScanCompletedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    vulnerabilitySourceUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    findingSeverityCounts: optionalKey(FindingSeverityCounts),
    findings: optionalKey(Schema_Array(ImageScanFinding)),
    enhancedFindings: optionalKey(Schema_Array(EnhancedImageScanFinding)),
  }).annotate({ identifier: "ImageScanFindings" }),
);

export type ImageScanFindings = typeof ImageScanFindings.Type;

export const DescribeImageScanFindingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      imageId: optionalKey(ImageIdentifier),
      imageScanStatus: optionalKey(ImageScanStatus),
      imageScanFindings: optionalKey(ImageScanFindings),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeImageScanFindingsResponse =
  typeof DescribeImageScanFindingsResponse.Type;
