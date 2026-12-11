// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-zA-Z._*-]{1,128}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^$|arn:aws[a-z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z-]{2,25}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:signer:[a-z0-9-]+:[0-9]{12}:\\/signing-profiles\\/[a-zA-Z0-9_]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9*]+(?:[._-][a-z0-9*]+)*\\/)*[a-z0-9*]+(?:[._-][a-z0-9*]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$",
      "u",
    ),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    kmsError: Schema.optionalKey(Schema.String),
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
  () => Schema.Record(Schema.String, Schema.Never),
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
    Schema.Struct({
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListPullTimeUpdateExclusionsRequest =
  typeof ListPullTimeUpdateExclusionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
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
  Schema.Struct({
    resourceArn: Schema.String,
    tagKeys: Schema.Array(Schema.String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ImageStorageClassUpdateNotSupportedException =
  InvalidParameterException;

export type ImageStorageClassUpdateNotSupportedException =
  typeof ImageStorageClassUpdateNotSupportedException.Type;

export const RegistryId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern.annotate({ identifier: "RegistryId" })),
);

export type RegistryId = typeof RegistryId.Type;

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_2.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof RepositoryName.Type;

export const BatchedOperationLayerDigest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1000).annotate({
        identifier: "BatchedOperationLayerDigest",
        expected: "a string with at most 1000 code points",
      }),
    ),
);

export type BatchedOperationLayerDigest =
  typeof BatchedOperationLayerDigest.Type;

export const UploadId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_3.annotate({ identifier: "UploadId" })),
);

export type UploadId = typeof UploadId.Type;

export const LayerDigest = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_4.annotate({ identifier: "LayerDigest" })),
);

export type LayerDigest = typeof LayerDigest.Type;

export const PullThroughCacheRuleRepositoryPrefix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
      schemaPattern_5.annotate({
        identifier: "PullThroughCacheRuleRepositoryPrefix",
      }),
    ),
  );

export type PullThroughCacheRuleRepositoryPrefix =
  typeof PullThroughCacheRuleRepositoryPrefix.Type;

export const UpstreamRegistry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ecr"),
    Schema.Literal("ecr-public"),
    Schema.Literal("quay"),
    Schema.Literal("k8s"),
    Schema.Literal("docker-hub"),
    Schema.Literal("github-container-registry"),
    Schema.Literal("azure-container-registry"),
    Schema.Literal("gitlab-container-registry"),
    Schema.Literal("chainguard"),
  ]).annotate({ identifier: "UpstreamRegistry" }),
);

export type UpstreamRegistry = typeof UpstreamRegistry.Type;

export const CredentialArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(50).annotate({
      expected: "a string with at least 50 code points",
    }),
    Schema.isMaxCodePoints(612).annotate({
      expected: "a string with at most 612 code points",
    }),
    schemaPattern_6.annotate({ identifier: "CredentialArn" }),
  ),
);

export type CredentialArn = typeof CredentialArn.Type;

export const CustomRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "CustomRoleArn",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type CustomRoleArn = typeof CustomRoleArn.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String,
    Value: Schema.String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ImageTagMutability = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MUTABLE"),
    Schema.Literal("IMMUTABLE"),
    Schema.Literal("IMMUTABLE_WITH_EXCLUSION"),
    Schema.Literal("MUTABLE_WITH_EXCLUSION"),
  ]).annotate({ identifier: "ImageTagMutability" }),
);

export type ImageTagMutability = typeof ImageTagMutability.Type;

export const ImageScanningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scanOnPush: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ImageScanningConfiguration" }),
);

export type ImageScanningConfiguration = typeof ImageScanningConfiguration.Type;

export const Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_5.annotate({ identifier: "Prefix" }),
  ),
);

export type Prefix = typeof Prefix.Type;

export const RepositoryTemplateDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "RepositoryTemplateDescription",
        expected: "a string with at most 256 code points",
      }),
    ),
);

export type RepositoryTemplateDescription =
  typeof RepositoryTemplateDescription.Type;

export const RepositoryPolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10240).annotate({
      identifier: "RepositoryPolicyText",
      expected: "a string with at most 10240 code points",
    }),
  ),
);

export type RepositoryPolicyText = typeof RepositoryPolicyText.Type;

export const LifecyclePolicyTextForRepositoryCreationTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(30720).annotate({
        identifier: "LifecyclePolicyTextForRepositoryCreationTemplate",
        expected: "a string with at most 30720 code points",
      }),
    ),
  );

export type LifecyclePolicyTextForRepositoryCreationTemplate =
  typeof LifecyclePolicyTextForRepositoryCreationTemplate.Type;

export const RCTAppliedFor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REPLICATION"),
    Schema.Literal("PULL_THROUGH_CACHE"),
    Schema.Literal("CREATE_ON_PUSH"),
  ]).annotate({ identifier: "RCTAppliedFor" }),
);

export type RCTAppliedFor = typeof RCTAppliedFor.Type;

export const LifecyclePolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(100).annotate({
      expected: "a string with at least 100 code points",
    }),
    Schema.isMaxCodePoints(30720).annotate({
      identifier: "LifecyclePolicyText",
      expected: "a string with at most 30720 code points",
    }),
  ),
);

export type LifecyclePolicyText = typeof LifecyclePolicyText.Type;

export const RegistryPolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10240).annotate({
      identifier: "RegistryPolicyText",
      expected: "a string with at most 10240 code points",
    }),
  ),
);

export type RegistryPolicyText = typeof RegistryPolicyText.Type;

export const PrincipalArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_7.annotate({ identifier: "PrincipalArn" }),
  ),
);

export type PrincipalArn = typeof PrincipalArn.Type;

export const ReplicationBackfillId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_3.annotate({ identifier: "ReplicationBackfillId" }),
  ),
);

export type ReplicationBackfillId = typeof ReplicationBackfillId.Type;

export const ReplicationBackfillResultStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("COMPLETE"),
      Schema.Literal("FAILED"),
    ]).annotate({ identifier: "ReplicationBackfillResultStatus" }),
);

export type ReplicationBackfillResultStatus =
  typeof ReplicationBackfillResultStatus.Type;

export const ReplicationBackfillStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PREPARING"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETE"),
    Schema.Literal("FAILED"),
    Schema.Literal("STOPPING"),
    Schema.Literal("STOPPED"),
  ]).annotate({ identifier: "ReplicationBackfillStatus" }),
);

export type ReplicationBackfillStatus = typeof ReplicationBackfillStatus.Type;

export const ReplicationBackfillProgress = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      totalReplicationCount: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      completedReplicationCount: Schema.Number.annotate({
        format: "int32",
      }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      failedReplicationCount: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      failureCodes: Schema.Array(Schema.String),
    }).annotate({ identifier: "ReplicationBackfillProgress" }),
);

export type ReplicationBackfillProgress =
  typeof ReplicationBackfillProgress.Type;

export const AccountSettingName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "AccountSettingName",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type AccountSettingName = typeof AccountSettingName.Type;

export const LifecyclePolicyPreviewStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("IN_PROGRESS"),
      Schema.Literal("COMPLETE"),
      Schema.Literal("EXPIRED"),
      Schema.Literal("FAILED"),
    ]).annotate({ identifier: "LifecyclePolicyPreviewStatus" }),
);

export type LifecyclePolicyPreviewStatus =
  typeof LifecyclePolicyPreviewStatus.Type;

export const SubjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    imageDigest: Schema.String,
  }).annotate({ identifier: "SubjectIdentifier" }),
);

export type SubjectIdentifier = typeof SubjectIdentifier.Type;

export const ImageManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4194304).annotate({
      identifier: "ImageManifest",
      expected: "a string with at most 4194304 code points",
    }),
  ),
);

export type ImageManifest = typeof ImageManifest.Type;

export const ImageTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(300).annotate({
      identifier: "ImageTag",
      expected: "a string with at most 300 code points",
    }),
  ),
);

export type ImageTag = typeof ImageTag.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("BASIC"), Schema.Literal("ENHANCED")]).annotate({
    identifier: "ScanType",
  }),
);

export type ScanType = typeof ScanType.Type;

export const TargetStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("ARCHIVE"),
  ]).annotate({ identifier: "TargetStorageClass" }),
);

export type TargetStorageClass = typeof TargetStorageClass.Type;

export const ImageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("ACTIVATING"),
  ]).annotate({ identifier: "ImageStatus" }),
);

export type ImageStatus = typeof ImageStatus.Type;

export const LayerPartBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(20971520).annotate({
      identifier: "LayerPartBlob",
      expected: "a string with at most 20971520 code points",
    }),
  ),
);

export type LayerPartBlob = typeof LayerPartBlob.Type;

export const LayerAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("UNAVAILABLE"),
    Schema.Literal("ARCHIVED"),
  ]).annotate({ identifier: "LayerAvailability" }),
);

export type LayerAvailability = typeof LayerAvailability.Type;

export const LayerFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InvalidLayerDigest"),
    Schema.Literal("MissingLayerDigest"),
  ]).annotate({ identifier: "LayerFailureCode" }),
);

export type LayerFailureCode = typeof LayerFailureCode.Type;

export const ImageFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InvalidImageDigest"),
    Schema.Literal("InvalidImageTag"),
    Schema.Literal("ImageTagDoesNotMatchDigest"),
    Schema.Literal("ImageNotFound"),
    Schema.Literal("MissingDigestAndTag"),
    Schema.Literal("ImageReferencedByManifestList"),
    Schema.Literal("KmsError"),
    Schema.Literal("UpstreamAccessDenied"),
    Schema.Literal("UpstreamTooManyRequests"),
    Schema.Literal("UpstreamUnavailable"),
    Schema.Literal("ImageInaccessible"),
  ]).annotate({ identifier: "ImageFailureCode" }),
);

export type ImageFailureCode = typeof ImageFailureCode.Type;

export const ScanFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SCAN_ON_PUSH"),
    Schema.Literal("CONTINUOUS_SCAN"),
    Schema.Literal("MANUAL"),
  ]).annotate({ identifier: "ScanFrequency" }),
);

export type ScanFrequency = typeof ScanFrequency.Type;

export const ScanningConfigurationFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("REPOSITORY_NOT_FOUND").annotate({
      identifier: "ScanningConfigurationFailureCode",
    }),
  );

export type ScanningConfigurationFailureCode =
  typeof ScanningConfigurationFailureCode.Type;

export const ImageTagMutabilityExclusionFilterType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("WILDCARD").annotate({
      identifier: "ImageTagMutabilityExclusionFilterType",
    }),
  );

export type ImageTagMutabilityExclusionFilterType =
  typeof ImageTagMutabilityExclusionFilterType.Type;

export const ImageTagMutabilityExclusionFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_8.annotate({
        identifier: "ImageTagMutabilityExclusionFilterValue",
      }),
    ),
  );

export type ImageTagMutabilityExclusionFilterValue =
  typeof ImageTagMutabilityExclusionFilterValue.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AES256"),
    Schema.Literal("KMS"),
    Schema.Literal("KMS_DSSE"),
  ]).annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const KmsKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "KmsKey",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type KmsKey = typeof KmsKey.Type;

export const KmsKeyForRepositoryCreationTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_9.annotate({
        identifier: "KmsKeyForRepositoryCreationTemplate",
      }),
    ),
  );

export type KmsKeyForRepositoryCreationTemplate =
  typeof KmsKeyForRepositoryCreationTemplate.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(25).annotate({
      expected: "a string with at most 25 code points",
    }),
    schemaPattern_10.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Region.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETE"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const ScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETE"),
    Schema.Literal("FAILED"),
    Schema.Literal("UNSUPPORTED_IMAGE"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("PENDING"),
    Schema.Literal("SCAN_ELIGIBILITY_EXPIRED"),
    Schema.Literal("FINDINGS_UNAVAILABLE"),
    Schema.Literal("LIMIT_EXCEEDED"),
    Schema.Literal("IMAGE_ARCHIVED"),
  ]).annotate({ identifier: "ScanStatus" }),
);

export type ScanStatus = typeof ScanStatus.Type;

export const FindingSeverityCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("INFORMATIONAL"),
        Schema.Literal("LOW"),
        Schema.Literal("MEDIUM"),
        Schema.Literal("HIGH"),
        Schema.Literal("CRITICAL"),
        Schema.Literal("UNDEFINED"),
      ]),
    ).annotate({
      identifier: "FindingSeverityCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FindingSeverityCounts = typeof FindingSeverityCounts.Type;

export const SigningProfileArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_11.annotate({ identifier: "SigningProfileArn" }),
  ),
);

export type SigningProfileArn = typeof SigningProfileArn.Type;

export const SigningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETE"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "SigningStatus" }),
);

export type SigningStatus = typeof SigningStatus.Type;

export const TagStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TAGGED"),
    Schema.Literal("UNTAGGED"),
    Schema.Literal("ANY"),
  ]).annotate({ identifier: "TagStatus" }),
);

export type TagStatus = typeof TagStatus.Type;

export const ImageStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("ACTIVATING"),
    Schema.Literal("ANY"),
  ]).annotate({ identifier: "ImageStatusFilter" }),
);

export type ImageStatusFilter = typeof ImageStatusFilter.Type;

export const Base64 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_12.annotate({ identifier: "Base64" })),
);

export type Base64 = typeof Base64.Type;

export const LifecyclePolicyStorageClass = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ARCHIVE"),
      Schema.Literal("STANDARD"),
    ]).annotate({ identifier: "LifecyclePolicyStorageClass" }),
);

export type LifecyclePolicyStorageClass =
  typeof LifecyclePolicyStorageClass.Type;

export const ArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ArtifactType",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ArtifactType = typeof ArtifactType.Type;

export const ArtifactStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("ACTIVATING"),
    Schema.Literal("ANY"),
  ]).annotate({ identifier: "ArtifactStatusFilter" }),
);

export type ArtifactStatusFilter = typeof ArtifactStatusFilter.Type;

export const Annotations = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Annotations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Annotations = typeof Annotations.Type;

export const ArtifactStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("ACTIVATING"),
  ]).annotate({ identifier: "ArtifactStatus" }),
);

export type ArtifactStatus = typeof ArtifactStatus.Type;

export const ScanningRepositoryFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_13.annotate({
        identifier: "ScanningRepositoryFilterValue",
      }),
    ),
);

export type ScanningRepositoryFilterValue =
  typeof ScanningRepositoryFilterValue.Type;

export const ScanningRepositoryFilterType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("WILDCARD").annotate({
      identifier: "ScanningRepositoryFilterType",
    }),
);

export type ScanningRepositoryFilterType =
  typeof ScanningRepositoryFilterType.Type;

export const FindingSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INFORMATIONAL"),
    Schema.Literal("LOW"),
    Schema.Literal("MEDIUM"),
    Schema.Literal("HIGH"),
    Schema.Literal("CRITICAL"),
    Schema.Literal("UNDEFINED"),
  ]).annotate({ identifier: "FindingSeverity" }),
);

export type FindingSeverity = typeof FindingSeverity.Type;

export const ImageActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EXPIRE"),
    Schema.Literal("TRANSITION"),
  ]).annotate({ identifier: "ImageActionType" }),
);

export type ImageActionType = typeof ImageActionType.Type;

export const LifecyclePolicyTargetStorageClass =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("ARCHIVE").annotate({
      identifier: "LifecyclePolicyTargetStorageClass",
    }),
  );

export type LifecyclePolicyTargetStorageClass =
  typeof LifecyclePolicyTargetStorageClass.Type;

export const SigningRepositoryFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_14.annotate({ identifier: "SigningRepositoryFilterValue" }),
    ),
);

export type SigningRepositoryFilterValue =
  typeof SigningRepositoryFilterValue.Type;

export const SigningRepositoryFilterType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("WILDCARD_MATCH").annotate({
      identifier: "SigningRepositoryFilterType",
    }),
);

export type SigningRepositoryFilterType =
  typeof SigningRepositoryFilterType.Type;

export const AttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "AttributeKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type AttributeKey = typeof AttributeKey.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "AttributeValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const CvssScore = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    baseScore: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    scoringVector: Schema.optionalKey(Schema.String),
    source: Schema.optionalKey(Schema.String),
    version: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CvssScore" }),
);

export type CvssScore = typeof CvssScore.Type;

export const VulnerablePackage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arch: Schema.optionalKey(Schema.String),
    epoch: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    filePath: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    packageManager: Schema.optionalKey(Schema.String),
    release: Schema.optionalKey(Schema.String),
    sourceLayerHash: Schema.optionalKey(Schema.String),
    version: Schema.optionalKey(Schema.String),
    fixedInVersion: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "VulnerablePackage" }),
);

export type VulnerablePackage = typeof VulnerablePackage.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    url: Schema.optionalKey(Schema.String),
    text: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const RepositoryFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_15.annotate({ identifier: "RepositoryFilterValue" }),
  ),
);

export type RepositoryFilterValue = typeof RepositoryFilterValue.Type;

export const RepositoryFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("PREFIX_MATCH").annotate({
    identifier: "RepositoryFilterType",
  }),
);

export type RepositoryFilterType = typeof RepositoryFilterType.Type;

export const CvssScoreAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    metric: Schema.optionalKey(Schema.String),
    reason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CvssScoreAdjustment" }),
);

export type CvssScoreAdjustment = typeof CvssScoreAdjustment.Type;

export const GetAuthorizationTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryIds: Schema.optionalKey(
        Schema.Array(RegistryId).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
    }),
);

export type GetAuthorizationTokenRequest =
  typeof GetAuthorizationTokenRequest.Type;

export const ListReplicationBackfillsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListReplicationBackfillsRequest =
  typeof ListReplicationBackfillsRequest.Type;

export const BatchGetRepositoryScanningConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      repositoryNames: Schema.Array(RepositoryName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
    }),
  );

export type BatchGetRepositoryScanningConfigurationRequest =
  typeof BatchGetRepositoryScanningConfigurationRequest.Type;

export const DeleteLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
    }),
);

export type DeleteLifecyclePolicyRequest =
  typeof DeleteLifecyclePolicyRequest.Type;

export const DeleteRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequest.Type;

export const DeleteRepositoryPolicyRequest = DeleteLifecyclePolicyRequest;

export type DeleteRepositoryPolicyRequest =
  typeof DeleteRepositoryPolicyRequest.Type;

export const DescribeRepositoriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryNames: Schema.optionalKey(
        Schema.Array(RepositoryName).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      layerDigests: Schema.Array(BatchedOperationLayerDigest).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }),
  );

export type BatchCheckLayerAvailabilityRequest =
  typeof BatchCheckLayerAvailabilityRequest.Type;

export const InitiateLayerUploadResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      uploadId: Schema.optionalKey(UploadId),
      partSize: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type InitiateLayerUploadResponse =
  typeof InitiateLayerUploadResponse.Type;

export const UploadLayerPartResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: Schema.optionalKey(RepositoryName),
    uploadId: Schema.optionalKey(UploadId),
    lastByteReceived: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UploadLayerPartResponse = typeof UploadLayerPartResponse.Type;

export const InvalidLayerPartException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: Schema.optionalKey(RepositoryName),
    uploadId: Schema.optionalKey(UploadId),
    lastValidByteReceived: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidLayerPartException = typeof InvalidLayerPartException.Type;

export const CompleteLayerUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    uploadId: UploadId,
    layerDigests: Schema.Array(LayerDigest).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type CompleteLayerUploadRequest = typeof CompleteLayerUploadRequest.Type;

export const CompleteLayerUploadResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      uploadId: Schema.optionalKey(UploadId),
      layerDigest: Schema.optionalKey(LayerDigest),
    }),
);

export type CompleteLayerUploadResponse =
  typeof CompleteLayerUploadResponse.Type;

export const GetDownloadUrlForLayerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      layerDigest: LayerDigest,
    }),
);

export type GetDownloadUrlForLayerRequest =
  typeof GetDownloadUrlForLayerRequest.Type;

export const GetDownloadUrlForLayerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      downloadUrl: Schema.optionalKey(Schema.String),
      layerDigest: Schema.optionalKey(LayerDigest),
    }),
);

export type GetDownloadUrlForLayerResponse =
  typeof GetDownloadUrlForLayerResponse.Type;

export const DeletePullThroughCacheRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ecrRepositoryPrefix: PullThroughCacheRuleRepositoryPrefix,
      registryId: Schema.optionalKey(RegistryId),
    }),
  );

export type DeletePullThroughCacheRuleRequest =
  typeof DeletePullThroughCacheRuleRequest.Type;

export const DescribePullThroughCacheRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      ecrRepositoryPrefixes: Schema.optionalKey(
        Schema.Array(PullThroughCacheRuleRepositoryPrefix).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      ecrRepositoryPrefix: PullThroughCacheRuleRepositoryPrefix,
      upstreamRegistryUrl: Schema.String,
      registryId: Schema.optionalKey(RegistryId),
      upstreamRegistry: Schema.optionalKey(UpstreamRegistry),
      credentialArn: Schema.optionalKey(CredentialArn),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type CreatePullThroughCacheRuleRequest =
  typeof CreatePullThroughCacheRuleRequest.Type;

export const CreatePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ecrRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
      upstreamRegistryUrl: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      registryId: Schema.optionalKey(RegistryId),
      upstreamRegistry: Schema.optionalKey(UpstreamRegistry),
      credentialArn: Schema.optionalKey(CredentialArn),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type CreatePullThroughCacheRuleResponse =
  typeof CreatePullThroughCacheRuleResponse.Type;

export const DeletePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ecrRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
      upstreamRegistryUrl: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      registryId: Schema.optionalKey(RegistryId),
      credentialArn: Schema.optionalKey(CredentialArn),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type DeletePullThroughCacheRuleResponse =
  typeof DeletePullThroughCacheRuleResponse.Type;

export const UpdatePullThroughCacheRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      ecrRepositoryPrefix: PullThroughCacheRuleRepositoryPrefix,
      credentialArn: Schema.optionalKey(CredentialArn),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
    }),
  );

export type UpdatePullThroughCacheRuleRequest =
  typeof UpdatePullThroughCacheRuleRequest.Type;

export const UpdatePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ecrRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
      registryId: Schema.optionalKey(RegistryId),
      updatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      credentialArn: Schema.optionalKey(CredentialArn),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
    }),
  );

export type UpdatePullThroughCacheRuleResponse =
  typeof UpdatePullThroughCacheRuleResponse.Type;

export const ValidatePullThroughCacheRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ecrRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
      registryId: Schema.optionalKey(RegistryId),
      upstreamRegistryUrl: Schema.optionalKey(Schema.String),
      credentialArn: Schema.optionalKey(CredentialArn),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
      upstreamRepositoryPrefix: Schema.optionalKey(
        PullThroughCacheRuleRepositoryPrefix,
      ),
      isValid: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
      failure: Schema.optionalKey(Schema.String),
    }),
  );

export type ValidatePullThroughCacheRuleResponse =
  typeof ValidatePullThroughCacheRuleResponse.Type;

export const PullThroughCacheRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ecrRepositoryPrefix: Schema.optionalKey(
      PullThroughCacheRuleRepositoryPrefix,
    ),
    upstreamRegistryUrl: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    registryId: Schema.optionalKey(RegistryId),
    credentialArn: Schema.optionalKey(CredentialArn),
    customRoleArn: Schema.optionalKey(CustomRoleArn),
    upstreamRepositoryPrefix: Schema.optionalKey(
      PullThroughCacheRuleRepositoryPrefix,
    ),
    upstreamRegistry: Schema.optionalKey(UpstreamRegistry),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "PullThroughCacheRule" }),
);

export type PullThroughCacheRule = typeof PullThroughCacheRule.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    tags: Schema.Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PutImageScanningConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageScanningConfiguration: ImageScanningConfiguration,
    }),
  );

export type PutImageScanningConfigurationRequest =
  typeof PutImageScanningConfigurationRequest.Type;

export const PutImageScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      imageScanningConfiguration: Schema.optionalKey(
        ImageScanningConfiguration,
      ),
    }),
  );

export type PutImageScanningConfigurationResponse =
  typeof PutImageScanningConfigurationResponse.Type;

export const DeleteRepositoryCreationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      prefix: Prefix,
    }),
  );

export type DeleteRepositoryCreationTemplateRequest =
  typeof DeleteRepositoryCreationTemplateRequest.Type;

export const DescribeRepositoryCreationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      prefixes: Schema.optionalKey(Schema.Array(Prefix)),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      policyText: Schema.optionalKey(RepositoryPolicyText),
    }),
);

export type DeleteRepositoryPolicyResponse =
  typeof DeleteRepositoryPolicyResponse.Type;

export const GetRepositoryPolicyResponse = DeleteRepositoryPolicyResponse;

export type GetRepositoryPolicyResponse =
  typeof GetRepositoryPolicyResponse.Type;

export const SetRepositoryPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    policyText: RepositoryPolicyText,
    force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type SetRepositoryPolicyRequest = typeof SetRepositoryPolicyRequest.Type;

export const SetRepositoryPolicyResponse = DeleteRepositoryPolicyResponse;

export type SetRepositoryPolicyResponse =
  typeof SetRepositoryPolicyResponse.Type;

export const DeleteLifecyclePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      lifecyclePolicyText: Schema.optionalKey(LifecyclePolicyText),
      lastEvaluatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DeleteLifecyclePolicyResponse =
  typeof DeleteLifecyclePolicyResponse.Type;

export const GetLifecyclePolicyResponse = DeleteLifecyclePolicyResponse;

export type GetLifecyclePolicyResponse = typeof GetLifecyclePolicyResponse.Type;

export const PutLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    lifecyclePolicyText: LifecyclePolicyText,
  }),
);

export type PutLifecyclePolicyRequest = typeof PutLifecyclePolicyRequest.Type;

export const PutLifecyclePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: Schema.optionalKey(RepositoryName),
    lifecyclePolicyText: Schema.optionalKey(LifecyclePolicyText),
  }),
);

export type PutLifecyclePolicyResponse = typeof PutLifecyclePolicyResponse.Type;

export const StartLifecyclePolicyPreviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      lifecyclePolicyText: Schema.optionalKey(LifecyclePolicyText),
    }),
  );

export type StartLifecyclePolicyPreviewRequest =
  typeof StartLifecyclePolicyPreviewRequest.Type;

export const DeleteRegistryPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      policyText: Schema.optionalKey(RegistryPolicyText),
    }),
);

export type DeleteRegistryPolicyResponse =
  typeof DeleteRegistryPolicyResponse.Type;

export const GetRegistryPolicyResponse = DeleteRegistryPolicyResponse;

export type GetRegistryPolicyResponse = typeof GetRegistryPolicyResponse.Type;

export const PutRegistryPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyText: RegistryPolicyText,
  }),
);

export type PutRegistryPolicyRequest = typeof PutRegistryPolicyRequest.Type;

export const PutRegistryPolicyResponse = DeleteRegistryPolicyResponse;

export type PutRegistryPolicyResponse = typeof PutRegistryPolicyResponse.Type;

export const DeregisterPullTimeUpdateExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      principalArn: PrincipalArn,
    }),
  );

export type DeregisterPullTimeUpdateExclusionRequest =
  typeof DeregisterPullTimeUpdateExclusionRequest.Type;

export const DeregisterPullTimeUpdateExclusionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      principalArn: Schema.optionalKey(PrincipalArn),
    }),
  );

export type DeregisterPullTimeUpdateExclusionResponse =
  typeof DeregisterPullTimeUpdateExclusionResponse.Type;

export const ListPullTimeUpdateExclusionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      pullTimeUpdateExclusions: Schema.optionalKey(
        Schema.Array(PrincipalArn).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      principalArn: Schema.optionalKey(PrincipalArn),
      createdAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type RegisterPullTimeUpdateExclusionResponse =
  typeof RegisterPullTimeUpdateExclusionResponse.Type;

export const StopReplicationBackfillRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      replicationBackfillId: ReplicationBackfillId,
    }),
);

export type StopReplicationBackfillRequest =
  typeof StopReplicationBackfillRequest.Type;

export const DescribeReplicationBackfillResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      replicationBackfillId: ReplicationBackfillId,
      resultStatusFilter: Schema.optionalKey(ReplicationBackfillResultStatus),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeReplicationBackfillResultsRequest =
  typeof DescribeReplicationBackfillResultsRequest.Type;

export const GetAccountSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: AccountSettingName,
  }),
);

export type GetAccountSettingRequest = typeof GetAccountSettingRequest.Type;

export const GetAccountSettingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(AccountSettingName),
    value: Schema.optionalKey(AccountSettingName),
  }),
);

export type GetAccountSettingResponse = typeof GetAccountSettingResponse.Type;

export const PutAccountSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: AccountSettingName,
    value: Schema.String,
  }),
);

export type PutAccountSettingRequest = typeof PutAccountSettingRequest.Type;

export const PutAccountSettingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(AccountSettingName),
    value: Schema.optionalKey(Schema.String),
  }),
);

export type PutAccountSettingResponse = typeof PutAccountSettingResponse.Type;

export const StartLifecyclePolicyPreviewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      lifecyclePolicyText: Schema.optionalKey(LifecyclePolicyText),
      status: Schema.optionalKey(LifecyclePolicyPreviewStatus),
    }),
  );

export type StartLifecyclePolicyPreviewResponse =
  typeof StartLifecyclePolicyPreviewResponse.Type;

export const PutImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageManifest: ImageManifest,
    imageManifestMediaType: Schema.optionalKey(Schema.String),
    imageTag: Schema.optionalKey(ImageTag),
    imageDigest: Schema.optionalKey(Schema.String),
  }),
);

export type PutImageRequest = typeof PutImageRequest.Type;

export const ImageIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    imageDigest: Schema.optionalKey(Schema.String),
    imageTag: Schema.optionalKey(ImageTag),
  }).annotate({ identifier: "ImageIdentifier" }),
);

export type ImageIdentifier = typeof ImageIdentifier.Type;

export const AwsEcrContainerImageDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      architecture: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      imageHash: Schema.optionalKey(Schema.String),
      imageTags: Schema.optionalKey(Schema.Array(ImageTag)),
      platform: Schema.optionalKey(Schema.String),
      pushedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      lastInUseAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      inUseCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      registry: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
    }).annotate({ identifier: "AwsEcrContainerImageDetails" }),
);

export type AwsEcrContainerImageDetails =
  typeof AwsEcrContainerImageDetails.Type;

export const UploadLayerPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    uploadId: UploadId,
    partFirstByte: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    partLastByte: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    layerPartBlob: LayerPartBlob,
  }),
);

export type UploadLayerPartRequest = typeof UploadLayerPartRequest.Type;

export const Layer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    layerDigest: Schema.optionalKey(LayerDigest),
    layerAvailability: Schema.optionalKey(LayerAvailability),
    layerSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    mediaType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Layer" }),
);

export type Layer = typeof Layer.Type;

export const LayerFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    layerDigest: Schema.optionalKey(BatchedOperationLayerDigest),
    failureCode: Schema.optionalKey(LayerFailureCode),
    failureReason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LayerFailure" }),
);

export type LayerFailure = typeof LayerFailure.Type;

export const RepositoryScanningConfigurationFailure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      repositoryName: Schema.optionalKey(RepositoryName),
      failureCode: Schema.optionalKey(ScanningConfigurationFailureCode),
      failureReason: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "RepositoryScanningConfigurationFailure" }),
  );

export type RepositoryScanningConfigurationFailure =
  typeof RepositoryScanningConfigurationFailure.Type;

export const ImageTagMutabilityExclusionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      filterType: ImageTagMutabilityExclusionFilterType,
      filter: ImageTagMutabilityExclusionFilterValue,
    }).annotate({ identifier: "ImageTagMutabilityExclusionFilter" }),
  );

export type ImageTagMutabilityExclusionFilter =
  typeof ImageTagMutabilityExclusionFilter.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    encryptionType: EncryptionType,
    kmsKey: Schema.optionalKey(KmsKey),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const EncryptionConfigurationForRepositoryCreationTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      encryptionType: EncryptionType,
      kmsKey: Schema.optionalKey(KmsKeyForRepositoryCreationTemplate),
    }).annotate({
      identifier: "EncryptionConfigurationForRepositoryCreationTemplate",
    }),
  );

export type EncryptionConfigurationForRepositoryCreationTemplate =
  typeof EncryptionConfigurationForRepositoryCreationTemplate.Type;

export const ReplicationDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    region: Region,
    registryId: RegistryId,
  }).annotate({ identifier: "ReplicationDestination" }),
);

export type ReplicationDestination = typeof ReplicationDestination.Type;

export const ImageReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    region: Schema.optionalKey(Region),
    registryId: Schema.optionalKey(RegistryId),
    status: Schema.optionalKey(ReplicationStatus),
    failureCode: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ImageReplicationStatus" }),
);

export type ImageReplicationStatus = typeof ImageReplicationStatus.Type;

export const ImageScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(ScanStatus),
    description: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ImageScanStatus" }),
);

export type ImageScanStatus = typeof ImageScanStatus.Type;

export const ImageScanFindingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    imageScanCompletedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    vulnerabilitySourceUpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    findingSeverityCounts: Schema.optionalKey(FindingSeverityCounts),
  }).annotate({ identifier: "ImageScanFindingsSummary" }),
);

export type ImageScanFindingsSummary = typeof ImageScanFindingsSummary.Type;

export const ImageSigningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    signingProfileArn: Schema.optionalKey(SigningProfileArn),
    failureCode: Schema.optionalKey(Schema.String),
    failureReason: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(SigningStatus),
  }).annotate({ identifier: "ImageSigningStatus" }),
);

export type ImageSigningStatus = typeof ImageSigningStatus.Type;

export const LifecyclePolicyPreviewFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tagStatus: Schema.optionalKey(TagStatus),
    }).annotate({ identifier: "LifecyclePolicyPreviewFilter" }),
);

export type LifecyclePolicyPreviewFilter =
  typeof LifecyclePolicyPreviewFilter.Type;

export const DescribeImagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tagStatus: Schema.optionalKey(TagStatus),
    imageStatus: Schema.optionalKey(ImageStatusFilter),
  }).annotate({ identifier: "DescribeImagesFilter" }),
);

export type DescribeImagesFilter = typeof DescribeImagesFilter.Type;

export const ListImagesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tagStatus: Schema.optionalKey(TagStatus),
    imageStatus: Schema.optionalKey(ImageStatusFilter),
  }).annotate({ identifier: "ListImagesFilter" }),
);

export type ListImagesFilter = typeof ListImagesFilter.Type;

export const AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorizationToken: Schema.optionalKey(Base64),
    expiresAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    proxyEndpoint: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AuthorizationData" }),
);

export type AuthorizationData = typeof AuthorizationData.Type;

export const ListImageReferrersFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    artifactTypes: Schema.optionalKey(
      Schema.Array(ArtifactType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    artifactStatus: Schema.optionalKey(ArtifactStatusFilter),
  }).annotate({ identifier: "ListImageReferrersFilter" }),
);

export type ListImageReferrersFilter = typeof ListImageReferrersFilter.Type;

export const ImageReferrer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    digest: Schema.String,
    mediaType: Schema.String,
    artifactType: Schema.optionalKey(ArtifactType),
    size: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    annotations: Schema.optionalKey(Annotations),
    artifactStatus: Schema.optionalKey(ArtifactStatus),
  }).annotate({ identifier: "ImageReferrer" }),
);

export type ImageReferrer = typeof ImageReferrer.Type;

export const ScanningRepositoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filter: ScanningRepositoryFilterValue,
    filterType: ScanningRepositoryFilterType,
  }).annotate({ identifier: "ScanningRepositoryFilter" }),
);

export type ScanningRepositoryFilter = typeof ScanningRepositoryFilter.Type;

export const LifecyclePolicyRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(ImageActionType),
    targetStorageClass: Schema.optionalKey(LifecyclePolicyTargetStorageClass),
  }).annotate({ identifier: "LifecyclePolicyRuleAction" }),
);

export type LifecyclePolicyRuleAction = typeof LifecyclePolicyRuleAction.Type;

export const TransitioningImageTotalCount = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      targetStorageClass: Schema.optionalKey(LifecyclePolicyTargetStorageClass),
      imageTotalCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "TransitioningImageTotalCount" }),
);

export type TransitioningImageTotalCount =
  typeof TransitioningImageTotalCount.Type;

export const SigningRepositoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filter: SigningRepositoryFilterValue,
    filterType: SigningRepositoryFilterType,
  }).annotate({ identifier: "SigningRepositoryFilter" }),
);

export type SigningRepositoryFilter = typeof SigningRepositoryFilter.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: AttributeKey,
    value: Schema.optionalKey(AttributeValue),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const PackageVulnerabilityDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      cvss: Schema.optionalKey(Schema.Array(CvssScore)),
      referenceUrls: Schema.optionalKey(Schema.Array(Schema.String)),
      relatedVulnerabilities: Schema.optionalKey(Schema.Array(Schema.String)),
      source: Schema.optionalKey(Schema.String),
      sourceUrl: Schema.optionalKey(Schema.String),
      vendorCreatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      vendorSeverity: Schema.optionalKey(Schema.String),
      vendorUpdatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      vulnerabilityId: Schema.optionalKey(Schema.String),
      vulnerablePackages: Schema.optionalKey(Schema.Array(VulnerablePackage)),
    }).annotate({ identifier: "PackageVulnerabilityDetails" }),
);

export type PackageVulnerabilityDetails =
  typeof PackageVulnerabilityDetails.Type;

export const Remediation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    recommendation: Schema.optionalKey(Recommendation),
  }).annotate({ identifier: "Remediation" }),
);

export type Remediation = typeof Remediation.Type;

export const RepositoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filter: RepositoryFilterValue,
    filterType: RepositoryFilterType,
  }).annotate({ identifier: "RepositoryFilter" }),
);

export type RepositoryFilter = typeof RepositoryFilter.Type;

export const CvssScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    adjustments: Schema.optionalKey(Schema.Array(CvssScoreAdjustment)),
    score: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    scoreSource: Schema.optionalKey(Schema.String),
    scoringVector: Schema.optionalKey(Schema.String),
    version: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CvssScoreDetails" }),
);

export type CvssScoreDetails = typeof CvssScoreDetails.Type;

export const DescribePullThroughCacheRulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      pullThroughCacheRules: Schema.optionalKey(
        Schema.Array(PullThroughCacheRule),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribePullThroughCacheRulesResponse =
  typeof DescribePullThroughCacheRulesResponse.Type;

export const BatchDeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageIds: Schema.Array(ImageIdentifier).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type BatchDeleteImageRequest = typeof BatchDeleteImageRequest.Type;

export const BatchGetImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageIds: Schema.Array(ImageIdentifier).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    acceptedMediaTypes: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type BatchGetImageRequest = typeof BatchGetImageRequest.Type;

export const DescribeImageReplicationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      repositoryName: RepositoryName,
      imageId: ImageIdentifier,
      registryId: Schema.optionalKey(RegistryId),
    }),
  );

export type DescribeImageReplicationStatusRequest =
  typeof DescribeImageReplicationStatusRequest.Type;

export const DescribeImageScanFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageId: ImageIdentifier,
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
  Schema.Struct({
    imageIds: Schema.optionalKey(
      Schema.Array(ImageIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListImagesResponse = typeof ListImagesResponse.Type;

export const StartImageScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageId: ImageIdentifier,
  }),
);

export type StartImageScanRequest = typeof StartImageScanRequest.Type;

export const UpdateImageStorageClassRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageId: ImageIdentifier,
      targetStorageClass: TargetStorageClass,
    }),
);

export type UpdateImageStorageClassRequest =
  typeof UpdateImageStorageClassRequest.Type;

export const UpdateImageStorageClassResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      imageId: Schema.optionalKey(ImageIdentifier),
      imageStatus: Schema.optionalKey(ImageStatus),
    }),
);

export type UpdateImageStorageClassResponse =
  typeof UpdateImageStorageClassResponse.Type;

export const ImageFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    imageId: Schema.optionalKey(ImageIdentifier),
    failureCode: Schema.optionalKey(ImageFailureCode),
    failureReason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ImageFailure" }),
);

export type ImageFailure = typeof ImageFailure.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: Schema.optionalKey(RepositoryName),
    imageId: Schema.optionalKey(ImageIdentifier),
    imageManifest: Schema.optionalKey(ImageManifest),
    imageManifestMediaType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const ReplicationBackfillResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    repositoryName: RepositoryName,
    imageId: ImageIdentifier,
    status: ReplicationBackfillResultStatus,
    failureCode: Schema.optionalKey(Schema.String),
    subImageFailureCodes: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "ReplicationBackfillResult" }),
);

export type ReplicationBackfillResult = typeof ReplicationBackfillResult.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    awsEcrContainerImage: Schema.optionalKey(AwsEcrContainerImageDetails),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const BatchCheckLayerAvailabilityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      layers: Schema.optionalKey(Schema.Array(Layer)),
      failures: Schema.optionalKey(Schema.Array(LayerFailure)),
    }),
  );

export type BatchCheckLayerAvailabilityResponse =
  typeof BatchCheckLayerAvailabilityResponse.Type;

export const PutImageTagMutabilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageTagMutability: ImageTagMutability,
      imageTagMutabilityExclusionFilters: Schema.optionalKey(
        Schema.Array(ImageTagMutabilityExclusionFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
    }),
);

export type PutImageTagMutabilityRequest =
  typeof PutImageTagMutabilityRequest.Type;

export const PutImageTagMutabilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      imageTagMutability: Schema.optionalKey(ImageTagMutability),
      imageTagMutabilityExclusionFilters: Schema.optionalKey(
        Schema.Array(ImageTagMutabilityExclusionFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
    }),
);

export type PutImageTagMutabilityResponse =
  typeof PutImageTagMutabilityResponse.Type;

export const CreateRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    tags: Schema.optionalKey(Schema.Array(Tag)),
    imageTagMutability: Schema.optionalKey(ImageTagMutability),
    imageTagMutabilityExclusionFilters: Schema.optionalKey(
      Schema.Array(ImageTagMutabilityExclusionFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    imageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
    encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  }),
);

export type CreateRepositoryRequest = typeof CreateRepositoryRequest.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    repositoryArn: Schema.optionalKey(Schema.String),
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: Schema.optionalKey(RepositoryName),
    repositoryUri: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    imageTagMutability: Schema.optionalKey(ImageTagMutability),
    imageTagMutabilityExclusionFilters: Schema.optionalKey(
      Schema.Array(ImageTagMutabilityExclusionFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    imageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
    encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  }).annotate({ identifier: "Repository" }),
);

export type Repository = typeof Repository.Type;

export const CreateRepositoryCreationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      prefix: Prefix,
      description: Schema.optionalKey(RepositoryTemplateDescription),
      encryptionConfiguration: Schema.optionalKey(
        EncryptionConfigurationForRepositoryCreationTemplate,
      ),
      resourceTags: Schema.optionalKey(Schema.Array(Tag)),
      imageTagMutability: Schema.optionalKey(ImageTagMutability),
      imageTagMutabilityExclusionFilters: Schema.optionalKey(
        Schema.Array(ImageTagMutabilityExclusionFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      repositoryPolicy: Schema.optionalKey(RepositoryPolicyText),
      lifecyclePolicy: Schema.optionalKey(
        LifecyclePolicyTextForRepositoryCreationTemplate,
      ),
      appliedFor: Schema.Array(RCTAppliedFor),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
    }),
  );

export type CreateRepositoryCreationTemplateRequest =
  typeof CreateRepositoryCreationTemplateRequest.Type;

export const UpdateRepositoryCreationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      prefix: Prefix,
      description: Schema.optionalKey(RepositoryTemplateDescription),
      encryptionConfiguration: Schema.optionalKey(
        EncryptionConfigurationForRepositoryCreationTemplate,
      ),
      resourceTags: Schema.optionalKey(Schema.Array(Tag)),
      imageTagMutability: Schema.optionalKey(ImageTagMutability),
      imageTagMutabilityExclusionFilters: Schema.optionalKey(
        Schema.Array(ImageTagMutabilityExclusionFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      repositoryPolicy: Schema.optionalKey(RepositoryPolicyText),
      lifecyclePolicy: Schema.optionalKey(
        LifecyclePolicyTextForRepositoryCreationTemplate,
      ),
      appliedFor: Schema.optionalKey(Schema.Array(RCTAppliedFor)),
      customRoleArn: Schema.optionalKey(CustomRoleArn),
    }),
  );

export type UpdateRepositoryCreationTemplateRequest =
  typeof UpdateRepositoryCreationTemplateRequest.Type;

export const RepositoryCreationTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    prefix: Schema.optionalKey(Prefix),
    description: Schema.optionalKey(RepositoryTemplateDescription),
    encryptionConfiguration: Schema.optionalKey(
      EncryptionConfigurationForRepositoryCreationTemplate,
    ),
    resourceTags: Schema.optionalKey(Schema.Array(Tag)),
    imageTagMutability: Schema.optionalKey(ImageTagMutability),
    imageTagMutabilityExclusionFilters: Schema.optionalKey(
      Schema.Array(ImageTagMutabilityExclusionFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    repositoryPolicy: Schema.optionalKey(RepositoryPolicyText),
    lifecyclePolicy: Schema.optionalKey(
      LifecyclePolicyTextForRepositoryCreationTemplate,
    ),
    appliedFor: Schema.optionalKey(Schema.Array(RCTAppliedFor)),
    customRoleArn: Schema.optionalKey(CustomRoleArn),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "RepositoryCreationTemplate" }),
);

export type RepositoryCreationTemplate = typeof RepositoryCreationTemplate.Type;

export const StartReplicationBackfillRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      destination: ReplicationDestination,
    }),
);

export type StartReplicationBackfillRequest =
  typeof StartReplicationBackfillRequest.Type;

export const StartReplicationBackfillResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      replicationBackfillId: Schema.optionalKey(ReplicationBackfillId),
      registryId: Schema.optionalKey(RegistryId),
      destination: Schema.optionalKey(ReplicationDestination),
      status: Schema.optionalKey(ReplicationBackfillStatus),
      startedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type StartReplicationBackfillResponse =
  typeof StartReplicationBackfillResponse.Type;

export const StopReplicationBackfillResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      replicationBackfillId: Schema.optionalKey(ReplicationBackfillId),
      destination: Schema.optionalKey(ReplicationDestination),
      status: Schema.optionalKey(ReplicationBackfillStatus),
      startedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type StopReplicationBackfillResponse =
  typeof StopReplicationBackfillResponse.Type;

export const ReplicationBackfillSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    replicationBackfillId: ReplicationBackfillId,
    destination: ReplicationDestination,
    status: ReplicationBackfillStatus,
    failureCode: Schema.optionalKey(Schema.String),
    progress: Schema.optionalKey(ReplicationBackfillProgress),
    startedAt: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    endedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ReplicationBackfillSummary" }),
);

export type ReplicationBackfillSummary = typeof ReplicationBackfillSummary.Type;

export const DescribeImageReplicationStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      repositoryName: Schema.optionalKey(RepositoryName),
      imageId: Schema.optionalKey(ImageIdentifier),
      replicationStatuses: Schema.optionalKey(
        Schema.Array(ImageReplicationStatus),
      ),
    }),
  );

export type DescribeImageReplicationStatusResponse =
  typeof DescribeImageReplicationStatusResponse.Type;

export const StartImageScanResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: Schema.optionalKey(RepositoryName),
    imageId: Schema.optionalKey(ImageIdentifier),
    imageScanStatus: Schema.optionalKey(ImageScanStatus),
  }),
);

export type StartImageScanResponse = typeof StartImageScanResponse.Type;

export const ImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: Schema.optionalKey(RepositoryName),
    imageDigest: Schema.optionalKey(Schema.String),
    imageTags: Schema.optionalKey(Schema.Array(ImageTag)),
    imageSizeInBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    imagePushedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    imageScanStatus: Schema.optionalKey(ImageScanStatus),
    imageScanFindingsSummary: Schema.optionalKey(ImageScanFindingsSummary),
    imageManifestMediaType: Schema.optionalKey(Schema.String),
    artifactMediaType: Schema.optionalKey(Schema.String),
    lastRecordedPullTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    subjectManifestDigest: Schema.optionalKey(Schema.String),
    imageStatus: Schema.optionalKey(ImageStatus),
    lastArchivedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastActivatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ImageDetail" }),
);

export type ImageDetail = typeof ImageDetail.Type;

export const DescribeImageSigningStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      repositoryName: Schema.optionalKey(RepositoryName),
      imageId: Schema.optionalKey(ImageIdentifier),
      registryId: Schema.optionalKey(RegistryId),
      signingStatuses: Schema.optionalKey(Schema.Array(ImageSigningStatus)),
    }),
  );

export type DescribeImageSigningStatusResponse =
  typeof DescribeImageSigningStatusResponse.Type;

export const GetLifecyclePolicyPreviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: RepositoryName,
      imageIds: Schema.optionalKey(
        Schema.Array(ImageIdentifier).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      filter: Schema.optionalKey(LifecyclePolicyPreviewFilter),
    }),
  );

export type GetLifecyclePolicyPreviewRequest =
  typeof GetLifecyclePolicyPreviewRequest.Type;

export const DescribeImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    imageIds: Schema.optionalKey(
      Schema.Array(ImageIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    filter: Schema.optionalKey(DescribeImagesFilter),
  }),
);

export type DescribeImagesRequest = typeof DescribeImagesRequest.Type;

export const ListImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    filter: Schema.optionalKey(ListImagesFilter),
  }),
);

export type ListImagesRequest = typeof ListImagesRequest.Type;

export const GetAuthorizationTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      authorizationData: Schema.optionalKey(Schema.Array(AuthorizationData)),
    }),
);

export type GetAuthorizationTokenResponse =
  typeof GetAuthorizationTokenResponse.Type;

export const ListImageReferrersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    repositoryName: RepositoryName,
    subjectId: SubjectIdentifier,
    filter: Schema.optionalKey(ListImageReferrersFilter),
    nextToken: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type ListImageReferrersRequest = typeof ListImageReferrersRequest.Type;

export const ListImageReferrersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    referrers: Schema.optionalKey(Schema.Array(ImageReferrer)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListImageReferrersResponse = typeof ListImageReferrersResponse.Type;

export const RepositoryScanningConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      repositoryArn: Schema.optionalKey(Schema.String),
      repositoryName: Schema.optionalKey(RepositoryName),
      scanOnPush: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      scanFrequency: Schema.optionalKey(ScanFrequency),
      appliedScanFilters: Schema.optionalKey(
        Schema.Array(ScanningRepositoryFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }).annotate({ identifier: "RepositoryScanningConfiguration" }),
);

export type RepositoryScanningConfiguration =
  typeof RepositoryScanningConfiguration.Type;

export const RegistryScanningRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scanFrequency: ScanFrequency,
    repositoryFilters: Schema.Array(ScanningRepositoryFilter).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }).annotate({ identifier: "RegistryScanningRule" }),
);

export type RegistryScanningRule = typeof RegistryScanningRule.Type;

export const LifecyclePolicyPreviewResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      imageTags: Schema.optionalKey(Schema.Array(ImageTag)),
      imageDigest: Schema.optionalKey(Schema.String),
      imagePushedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      action: Schema.optionalKey(LifecyclePolicyRuleAction),
      appliedRulePriority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      storageClass: Schema.optionalKey(LifecyclePolicyStorageClass),
    }).annotate({ identifier: "LifecyclePolicyPreviewResult" }),
);

export type LifecyclePolicyPreviewResult =
  typeof LifecyclePolicyPreviewResult.Type;

export const LifecyclePolicyPreviewSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expiringImageTotalCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      transitioningImageTotalCounts: Schema.optionalKey(
        Schema.Array(TransitioningImageTotalCount),
      ),
    }).annotate({ identifier: "LifecyclePolicyPreviewSummary" }),
);

export type LifecyclePolicyPreviewSummary =
  typeof LifecyclePolicyPreviewSummary.Type;

export const SigningRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    signingProfileArn: SigningProfileArn,
    repositoryFilters: Schema.optionalKey(
      Schema.Array(SigningRepositoryFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }).annotate({ identifier: "SigningRule" }),
);

export type SigningRule = typeof SigningRule.Type;

export const ImageScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    uri: Schema.optionalKey(Schema.String),
    severity: Schema.optionalKey(FindingSeverity),
    attributes: Schema.optionalKey(
      Schema.Array(Attribute).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "ImageScanFinding" }),
);

export type ImageScanFinding = typeof ImageScanFinding.Type;

export const ReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinations: Schema.Array(ReplicationDestination).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    repositoryFilters: Schema.optionalKey(
      Schema.Array(RepositoryFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ReplicationRule" }),
);

export type ReplicationRule = typeof ReplicationRule.Type;

export const ScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cvss: Schema.optionalKey(CvssScoreDetails),
  }).annotate({ identifier: "ScoreDetails" }),
);

export type ScoreDetails = typeof ScoreDetails.Type;

export const BatchDeleteImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    imageIds: Schema.optionalKey(
      Schema.Array(ImageIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    failures: Schema.optionalKey(Schema.Array(ImageFailure)),
  }),
);

export type BatchDeleteImageResponse = typeof BatchDeleteImageResponse.Type;

export const BatchGetImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    images: Schema.optionalKey(Schema.Array(Image)),
    failures: Schema.optionalKey(Schema.Array(ImageFailure)),
  }),
);

export type BatchGetImageResponse = typeof BatchGetImageResponse.Type;

export const PutImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    image: Schema.optionalKey(Image),
  }),
);

export type PutImageResponse = typeof PutImageResponse.Type;

export const DescribeReplicationBackfillResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      replicationBackfillId: Schema.optionalKey(ReplicationBackfillId),
      destination: Schema.optionalKey(ReplicationDestination),
      status: Schema.optionalKey(ReplicationBackfillStatus),
      failureCode: Schema.optionalKey(Schema.String),
      progress: Schema.optionalKey(ReplicationBackfillProgress),
      results: Schema.optionalKey(Schema.Array(ReplicationBackfillResult)),
      startedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      endedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeReplicationBackfillResultsResponse =
  typeof DescribeReplicationBackfillResultsResponse.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    details: Schema.optionalKey(ResourceDetails),
    id: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Tags),
    type: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const CreateRepositoryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    repository: Schema.optionalKey(Repository),
  }),
);

export type CreateRepositoryResponse = typeof CreateRepositoryResponse.Type;

export const DeleteRepositoryResponse = CreateRepositoryResponse;

export type DeleteRepositoryResponse = typeof DeleteRepositoryResponse.Type;

export const DescribeRepositoriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      repositories: Schema.optionalKey(Schema.Array(Repository)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeRepositoriesResponse =
  typeof DescribeRepositoriesResponse.Type;

export const CreateRepositoryCreationTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryCreationTemplate: Schema.optionalKey(
        RepositoryCreationTemplate,
      ),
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
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryCreationTemplates: Schema.optionalKey(
        Schema.Array(RepositoryCreationTemplate),
      ),
      nextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      backfills: Schema.optionalKey(Schema.Array(ReplicationBackfillSummary)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListReplicationBackfillsResponse =
  typeof ListReplicationBackfillsResponse.Type;

export const DescribeImagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    imageDetails: Schema.optionalKey(Schema.Array(ImageDetail)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeImagesResponse = typeof DescribeImagesResponse.Type;

export const BatchGetRepositoryScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      scanningConfigurations: Schema.optionalKey(
        Schema.Array(RepositoryScanningConfiguration),
      ),
      failures: Schema.optionalKey(
        Schema.Array(RepositoryScanningConfigurationFailure),
      ),
    }),
  );

export type BatchGetRepositoryScanningConfigurationResponse =
  typeof BatchGetRepositoryScanningConfigurationResponse.Type;

export const PutRegistryScanningConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      scanType: Schema.optionalKey(ScanType),
      rules: Schema.optionalKey(
        Schema.Array(RegistryScanningRule).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
    }),
  );

export type PutRegistryScanningConfigurationRequest =
  typeof PutRegistryScanningConfigurationRequest.Type;

export const RegistryScanningConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      scanType: Schema.optionalKey(ScanType),
      rules: Schema.optionalKey(
        Schema.Array(RegistryScanningRule).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
    }).annotate({ identifier: "RegistryScanningConfiguration" }),
);

export type RegistryScanningConfiguration =
  typeof RegistryScanningConfiguration.Type;

export const GetLifecyclePolicyPreviewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      lifecyclePolicyText: Schema.optionalKey(LifecyclePolicyText),
      status: Schema.optionalKey(LifecyclePolicyPreviewStatus),
      nextToken: Schema.optionalKey(Schema.String),
      previewResults: Schema.optionalKey(
        Schema.Array(LifecyclePolicyPreviewResult),
      ),
      summary: Schema.optionalKey(LifecyclePolicyPreviewSummary),
    }),
  );

export type GetLifecyclePolicyPreviewResponse =
  typeof GetLifecyclePolicyPreviewResponse.Type;

export const SigningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    rules: Schema.Array(SigningRule).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "SigningConfiguration" }),
);

export type SigningConfiguration = typeof SigningConfiguration.Type;

export const ReplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    rules: Schema.Array(ReplicationRule).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
  }).annotate({ identifier: "ReplicationConfiguration" }),
);

export type ReplicationConfiguration = typeof ReplicationConfiguration.Type;

export const EnhancedImageScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    awsAccountId: Schema.optionalKey(RegistryId),
    description: Schema.optionalKey(Schema.String),
    findingArn: Schema.optionalKey(Schema.String),
    firstObservedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastObservedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    packageVulnerabilityDetails: Schema.optionalKey(
      PackageVulnerabilityDetails,
    ),
    remediation: Schema.optionalKey(Remediation),
    resources: Schema.optionalKey(Schema.Array(Resource)),
    score: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    scoreDetails: Schema.optionalKey(ScoreDetails),
    severity: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
    updatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    fixAvailable: Schema.optionalKey(Schema.String),
    exploitAvailable: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "EnhancedImageScanFinding" }),
);

export type EnhancedImageScanFinding = typeof EnhancedImageScanFinding.Type;

export const GetRegistryScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      scanningConfiguration: Schema.optionalKey(RegistryScanningConfiguration),
    }),
  );

export type GetRegistryScanningConfigurationResponse =
  typeof GetRegistryScanningConfigurationResponse.Type;

export const PutRegistryScanningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryScanningConfiguration: Schema.optionalKey(
        RegistryScanningConfiguration,
      ),
    }),
  );

export type PutRegistryScanningConfigurationResponse =
  typeof PutRegistryScanningConfigurationResponse.Type;

export const DeleteSigningConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      signingConfiguration: Schema.optionalKey(SigningConfiguration),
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
    Schema.Struct({
      signingConfiguration: SigningConfiguration,
    }),
);

export type PutSigningConfigurationRequest =
  typeof PutSigningConfigurationRequest.Type;

export const PutSigningConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      signingConfiguration: Schema.optionalKey(SigningConfiguration),
    }),
);

export type PutSigningConfigurationResponse =
  typeof PutSigningConfigurationResponse.Type;

export const DescribeRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    registryId: Schema.optionalKey(RegistryId),
    replicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
  }),
);

export type DescribeRegistryResponse = typeof DescribeRegistryResponse.Type;

export const PutReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      replicationConfiguration: ReplicationConfiguration,
    }),
  );

export type PutReplicationConfigurationRequest =
  typeof PutReplicationConfigurationRequest.Type;

export const PutReplicationConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      replicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
    }),
  );

export type PutReplicationConfigurationResponse =
  typeof PutReplicationConfigurationResponse.Type;

export const ImageScanFindings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    imageScanCompletedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    vulnerabilitySourceUpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    findingSeverityCounts: Schema.optionalKey(FindingSeverityCounts),
    findings: Schema.optionalKey(Schema.Array(ImageScanFinding)),
    enhancedFindings: Schema.optionalKey(
      Schema.Array(EnhancedImageScanFinding),
    ),
  }).annotate({ identifier: "ImageScanFindings" }),
);

export type ImageScanFindings = typeof ImageScanFindings.Type;

export const DescribeImageScanFindingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      registryId: Schema.optionalKey(RegistryId),
      repositoryName: Schema.optionalKey(RepositoryName),
      imageId: Schema.optionalKey(ImageIdentifier),
      imageScanStatus: Schema.optionalKey(ImageScanStatus),
      imageScanFindings: Schema.optionalKey(ImageScanFindings),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeImageScanFindingsResponse =
  typeof DescribeImageScanFindingsResponse.Type;
