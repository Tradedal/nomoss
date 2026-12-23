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
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9]+(?:[._-][a-z0-9]+)*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u")),
);

export const AssociationAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(Schema_String),
    }),
  );

export type AssociationAlreadyExistsException =
  typeof AssociationAlreadyExistsException.Type;

export const InvalidParameterException = AssociationAlreadyExistsException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const LimitExceededException = AssociationAlreadyExistsException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const RepositoryNotFoundException = AssociationAlreadyExistsException;

export type RepositoryNotFoundException =
  typeof RepositoryNotFoundException.Type;

export const UnsupportedCommandException = AssociationAlreadyExistsException;

export type UnsupportedCommandException =
  typeof UnsupportedCommandException.Type;

export const ServerException = AssociationAlreadyExistsException;

export type ServerException = typeof ServerException.Type;

export const RegistryNotFoundException = AssociationAlreadyExistsException;

export type RegistryNotFoundException = typeof RegistryNotFoundException.Type;

export const DeletionNotAllowedException = AssociationAlreadyExistsException;

export type DeletionNotAllowedException =
  typeof DeletionNotAllowedException.Type;

export const EmptyUploadException = AssociationAlreadyExistsException;

export type EmptyUploadException = typeof EmptyUploadException.Type;

export const InvalidLayerException = AssociationAlreadyExistsException;

export type InvalidLayerException = typeof InvalidLayerException.Type;

export const LayerAlreadyExistsException = AssociationAlreadyExistsException;

export type LayerAlreadyExistsException =
  typeof LayerAlreadyExistsException.Type;

export const LayerPartTooSmallException = AssociationAlreadyExistsException;

export type LayerPartTooSmallException = typeof LayerPartTooSmallException.Type;

export const UploadNotFoundException = AssociationAlreadyExistsException;

export type UploadNotFoundException = typeof UploadNotFoundException.Type;

export const InvalidTagParameterException = AssociationAlreadyExistsException;

export type InvalidTagParameterException =
  typeof InvalidTagParameterException.Type;

export const RepositoryAlreadyExistsException =
  AssociationAlreadyExistsException;

export type RepositoryAlreadyExistsException =
  typeof RepositoryAlreadyExistsException.Type;

export const TooManyTagsException = AssociationAlreadyExistsException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ValidationException = AssociationAlreadyExistsException;

export type ValidationException = typeof ValidationException.Type;

export const RepositoryNotEmptyException = AssociationAlreadyExistsException;

export type RepositoryNotEmptyException =
  typeof RepositoryNotEmptyException.Type;

export const RepositoryPolicyNotFoundException =
  AssociationAlreadyExistsException;

export type RepositoryPolicyNotFoundException =
  typeof RepositoryPolicyNotFoundException.Type;

export const EntitlementNotFoundException = AssociationAlreadyExistsException;

export type EntitlementNotFoundException =
  typeof EntitlementNotFoundException.Type;

export const ImageNotFoundException = AssociationAlreadyExistsException;

export type ImageNotFoundException = typeof ImageNotFoundException.Type;

export const DescribeEntitledRepositoriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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

export type DescribeEntitledRepositoriesRequest =
  typeof DescribeEntitledRepositoriesRequest.Type;

export const ScanNotFoundException = AssociationAlreadyExistsException;

export type ScanNotFoundException = typeof ScanNotFoundException.Type;

export const DescribeRegistriesRequest = DescribeEntitledRepositoriesRequest;

export type DescribeRegistriesRequest = typeof DescribeRegistriesRequest.Type;

export const AssociationNotFoundException = AssociationAlreadyExistsException;

export type AssociationNotFoundException =
  typeof AssociationNotFoundException.Type;

export const GetAuthorizationTokenRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type GetAuthorizationTokenRequest =
  typeof GetAuthorizationTokenRequest.Type;

export const PublisherReportNotFoundException =
  AssociationAlreadyExistsException;

export type PublisherReportNotFoundException =
  typeof PublisherReportNotFoundException.Type;

export const RepositoryCatalogDataNotFoundException =
  AssociationAlreadyExistsException;

export type RepositoryCatalogDataNotFoundException =
  typeof RepositoryCatalogDataNotFoundException.Type;

export const GetRegistryCatalogDataRequest = GetAuthorizationTokenRequest;

export type GetRegistryCatalogDataRequest =
  typeof GetRegistryCatalogDataRequest.Type;

export const ConflictException = AssociationAlreadyExistsException;

export type ConflictException = typeof ConflictException.Type;

export const ImageAlreadyExistsException = AssociationAlreadyExistsException;

export type ImageAlreadyExistsException =
  typeof ImageAlreadyExistsException.Type;

export const ImageDigestDoesNotMatchException =
  AssociationAlreadyExistsException;

export type ImageDigestDoesNotMatchException =
  typeof ImageDigestDoesNotMatchException.Type;

export const ImageTagAlreadyExistsException = AssociationAlreadyExistsException;

export type ImageTagAlreadyExistsException =
  typeof ImageTagAlreadyExistsException.Type;

export const LayersNotFoundException = AssociationAlreadyExistsException;

export type LayersNotFoundException = typeof LayersNotFoundException.Type;

export const ReferencedImagesNotFoundException =
  AssociationAlreadyExistsException;

export type ReferencedImagesNotFoundException =
  typeof ReferencedImagesNotFoundException.Type;

export const RegistryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "RegistryId" })),
);

export type RegistryId = typeof RegistryId.Type;

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(205),
    schemaPattern_2.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof RepositoryName.Type;

export const RepositoryType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FREE"), Literal("PREMIUM")]).annotate({
    identifier: "RepositoryType",
  }),
);

export type RepositoryType = typeof RepositoryType.Type;

export const RegistryIdOrAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(50).annotate({ identifier: "RegistryIdOrAlias" }),
  ),
);

export type RegistryIdOrAlias = typeof RegistryIdOrAlias.Type;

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

export const MarketplaceProductId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "MarketplaceProductId" }),
  ),
);

export type MarketplaceProductId = typeof MarketplaceProductId.Type;

export const RepositoryPolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10240).annotate({ identifier: "RepositoryPolicyText" }),
  ),
);

export type RepositoryPolicyText = typeof RepositoryPolicyText.Type;

export const RegistryAliasName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(50),
    schemaPattern_6.annotate({ identifier: "RegistryAliasName" }),
  ),
);

export type RegistryAliasName = typeof RegistryAliasName.Type;

export const PublisherReportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "PublisherReportId" }),
  ),
);

export type PublisherReportId = typeof PublisherReportId.Type;

export const PublisherReportType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUMMARY"), Literal("TRENDS")]).annotate({
    identifier: "PublisherReportType",
  }),
);

export type PublisherReportType = typeof PublisherReportType.Type;

export const PublisherReportGranularity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("WEEKLY"), Literal("MONTHLY")]).annotate({
    identifier: "PublisherReportGranularity",
  }),
);

export type PublisherReportGranularity = typeof PublisherReportGranularity.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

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

export const RegistryDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "RegistryDisplayName" }),
  ),
);

export type RegistryDisplayName = typeof RegistryDisplayName.Type;

export const RegistryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "RegistryDescription" }),
  ),
);

export type RegistryDescription = typeof RegistryDescription.Type;

export const LogoImageBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512000).annotate({ identifier: "LogoImageBlob" }),
  ),
);

export type LogoImageBlob = typeof LogoImageBlob.Type;

export const ImageStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DEPRECATED")]).annotate({
    identifier: "ImageStatus",
  }),
);

export type ImageStatus = typeof ImageStatus.Type;

export const RepositoryState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DRAFT"), Literal("AVAILABLE"), Literal("HIDDEN")]).annotate({
    identifier: "RepositoryState",
  }),
);

export type RepositoryState = typeof RepositoryState.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LayerPartBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(20971520).annotate({ identifier: "LayerPartBlob" }),
  ),
);

export type LayerPartBlob = typeof LayerPartBlob.Type;

export const LayerAvailability = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AVAILABLE"), Literal("UNAVAILABLE")]).annotate({
    identifier: "LayerAvailability",
  }),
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
    Literal("ImageNotEligibleForDeletion"),
  ]).annotate({ identifier: "ImageFailureCode" }),
);

export type ImageFailureCode = typeof ImageFailureCode.Type;

export const RepositoryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "RepositoryDescription" }),
  ),
);

export type RepositoryDescription = typeof RepositoryDescription.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "Architecture" }),
  ),
);

export type Architecture = typeof Architecture.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "OperatingSystem" }),
  ),
);

export type OperatingSystem = typeof OperatingSystem.Type;

export const AboutText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(25600).annotate({ identifier: "AboutText" }),
  ),
);

export type AboutText = typeof AboutText.Type;

export const UsageText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(25600).annotate({ identifier: "UsageText" }),
  ),
);

export type UsageText = typeof UsageText.Type;

export const RepositoryCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BASE_IMAGES"),
    Literal("APPLICATION_RUNTIMES"),
    Literal("DATABASES"),
    Literal("AI_ML"),
    Literal("NETWORKING"),
    Literal("SECURITY"),
    Literal("MONITORING"),
    Literal("CI_CD_TOOLS"),
    Literal("KUBERNETES_EXTENSIONS"),
    Literal("WEB_SERVERS"),
    Literal("STREAMING"),
  ]).annotate({ identifier: "RepositoryCategory" }),
);

export type RepositoryCategory = typeof RepositoryCategory.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ResourceUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "ResourceUrl" }),
  ),
);

export type ResourceUrl = typeof ResourceUrl.Type;

export const RepositoryBadge = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FIPS"),
    Literal("STIG"),
    Literal("SIGNED"),
    Literal("SBOM"),
    Literal("CIS"),
  ]).annotate({ identifier: "RepositoryBadge" }),
);

export type RepositoryBadge = typeof RepositoryBadge.Type;

export const RepositoryArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IMAGE"), Literal("HELM")]).annotate({
    identifier: "RepositoryArtifactType",
  }),
);

export type RepositoryArtifactType = typeof RepositoryArtifactType.Type;

export const ScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FAILED"),
    Literal("UNSUPPORTED_IMAGE"),
    Literal("ACTIVE"),
    Literal("COMPLETE"),
    Literal("PENDING"),
    Literal("SCAN_ELIGIBILITY_EXPIRED"),
    Literal("FINDINGS_UNAVAILABLE"),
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

export const RegistryPremiumStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "RegistryPremiumStatus",
  }),
);

export type RegistryPremiumStatus = typeof RegistryPremiumStatus.Type;

export const Base64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "Base64" })),
);

export type Base64 = typeof Base64.Type;

export const FindingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "FindingId" }),
  ),
);

export type FindingId = typeof FindingId.Type;

export const FindingDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "FindingDescription" }),
  ),
);

export type FindingDescription = typeof FindingDescription.Type;

export const Title = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "Title" }),
  ),
);

export type Title = typeof Title.Type;

export const RegistryAliasStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("PENDING"), Literal("REJECTED")]).annotate({
    identifier: "RegistryAliasStatus",
  }),
);

export type RegistryAliasStatus = typeof RegistryAliasStatus.Type;

export const PublisherReportDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(10),
    schemaPattern_9.annotate({ identifier: "PublisherReportDate" }),
  ),
);

export type PublisherReportDate = typeof PublisherReportDate.Type;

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

export const RelatedVulnerability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "RelatedVulnerability" }),
  ),
);

export type RelatedVulnerability = typeof RelatedVulnerability.Type;

export const VulnerabilityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "VulnerabilityId" }),
  ),
);

export type VulnerabilityId = typeof VulnerabilityId.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(Schema_String),
    text: optionalKey(Schema_String),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const FilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "FilePath" }),
  ),
);

export type FilePath = typeof FilePath.Type;

export const VulnerablePackageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "VulnerablePackageName" }),
  ),
);

export type VulnerablePackageName = typeof VulnerablePackageName.Type;

export const Release = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "Release" }),
  ),
);

export type Release = typeof Release.Type;

export const SourceLayerHash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(71).annotate({ identifier: "SourceLayerHash" }),
  ),
);

export type SourceLayerHash = typeof SourceLayerHash.Type;

export const FixedInVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "FixedInVersion" }),
  ),
);

export type FixedInVersion = typeof FixedInVersion.Type;

export const CvssScoreAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metric: optionalKey(Schema_String),
    reason: optionalKey(Schema_String),
  }).annotate({ identifier: "CvssScoreAdjustment" }),
);

export type CvssScoreAdjustment = typeof CvssScoreAdjustment.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "Platform" }),
  ),
);

export type Platform = typeof Platform.Type;

export const DeletePremiumRepositoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
    }),
);

export type DeletePremiumRepositoryRequest =
  typeof DeletePremiumRepositoryRequest.Type;

export const DeletePremiumRepositoryPolicyRequest =
  DeletePremiumRepositoryRequest;

export type DeletePremiumRepositoryPolicyRequest =
  typeof DeletePremiumRepositoryPolicyRequest.Type;

export const DeleteRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    force: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteRepositoryRequest = typeof DeleteRepositoryRequest.Type;

export const DeleteRepositoryPolicyRequest = DeletePremiumRepositoryRequest;

export type DeleteRepositoryPolicyRequest =
  typeof DeleteRepositoryPolicyRequest.Type;

export const DescribePremiumRepositoriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryNames: optionalKey(
        Schema_Array(RepositoryName).check(isMinLength(1), isMaxLength(100)),
      ),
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

export type DescribePremiumRepositoriesRequest =
  typeof DescribePremiumRepositoriesRequest.Type;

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

export const GetPremiumRepositoryCatalogDataRequest =
  DeletePremiumRepositoryRequest;

export type GetPremiumRepositoryCatalogDataRequest =
  typeof GetPremiumRepositoryCatalogDataRequest.Type;

export const GetPremiumRepositoryPolicyRequest = DeletePremiumRepositoryRequest;

export type GetPremiumRepositoryPolicyRequest =
  typeof GetPremiumRepositoryPolicyRequest.Type;

export const GetRepositoryCatalogDataRequest = DeletePremiumRepositoryRequest;

export type GetRepositoryCatalogDataRequest =
  typeof GetRepositoryCatalogDataRequest.Type;

export const GetRepositoryPolicyRequest = DeletePremiumRepositoryRequest;

export type GetRepositoryPolicyRequest = typeof GetRepositoryPolicyRequest.Type;

export const AssociateRepositoriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      repositoryType: RepositoryType,
      associatedRepositoryName: RepositoryName,
      associatedRepositoryType: RepositoryType,
    }),
);

export type AssociateRepositoriesRequest =
  typeof AssociateRepositoriesRequest.Type;

export const AssociateRepositoriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      repositoryType: optionalKey(RepositoryType),
      associatedRepositoryName: optionalKey(RepositoryName),
      associatedRepositoryType: optionalKey(RepositoryType),
    }),
);

export type AssociateRepositoriesResponse =
  typeof AssociateRepositoriesResponse.Type;

export const DescribeImageTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    repositoryType: optionalKey(RepositoryType),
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

export type DescribeImageTagsRequest = typeof DescribeImageTagsRequest.Type;

export const DisassociateRepositoriesRequest = AssociateRepositoriesRequest;

export type DisassociateRepositoriesRequest =
  typeof DisassociateRepositoriesRequest.Type;

export const DisassociateRepositoriesResponse = AssociateRepositoriesResponse;

export type DisassociateRepositoriesResponse =
  typeof DisassociateRepositoriesResponse.Type;

export const AssociatedRepository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryName: optionalKey(RepositoryName),
    repositoryType: optionalKey(RepositoryType),
  }).annotate({ identifier: "AssociatedRepository" }),
);

export type AssociatedRepository = typeof AssociatedRepository.Type;

export const InitiateLayerUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    repositoryType: optionalKey(RepositoryType),
  }),
);

export type InitiateLayerUploadRequest = typeof InitiateLayerUploadRequest.Type;

export const BatchCheckLayerAvailabilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryIdOrAlias),
      repositoryName: RepositoryName,
      repositoryType: optionalKey(RepositoryType),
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
    repositoryType: optionalKey(RepositoryType),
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
    registryId: optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    repositoryType: optionalKey(RepositoryType),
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
      repositoryType: optionalKey(RepositoryType),
      uploadId: optionalKey(UploadId),
      layerDigest: optionalKey(LayerDigest),
    }),
);

export type CompleteLayerUploadResponse =
  typeof CompleteLayerUploadResponse.Type;

export const PutPremiumRepositoryProductsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      marketplaceProducts: Schema_Array(MarketplaceProductId).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }),
  );

export type PutPremiumRepositoryProductsRequest =
  typeof PutPremiumRepositoryProductsRequest.Type;

export const PutPremiumRepositoryProductsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      marketplaceProducts: optionalKey(
        Schema_Array(MarketplaceProductId).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    }),
  );

export type PutPremiumRepositoryProductsResponse =
  typeof PutPremiumRepositoryProductsResponse.Type;

export const DeletePremiumRepositoryPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      policyText: optionalKey(RepositoryPolicyText),
    }),
  );

export type DeletePremiumRepositoryPolicyResponse =
  typeof DeletePremiumRepositoryPolicyResponse.Type;

export const DeleteRepositoryPolicyResponse =
  DeletePremiumRepositoryPolicyResponse;

export type DeleteRepositoryPolicyResponse =
  typeof DeleteRepositoryPolicyResponse.Type;

export const GetPremiumRepositoryPolicyResponse =
  DeletePremiumRepositoryPolicyResponse;

export type GetPremiumRepositoryPolicyResponse =
  typeof GetPremiumRepositoryPolicyResponse.Type;

export const GetRepositoryPolicyResponse =
  DeletePremiumRepositoryPolicyResponse;

export type GetRepositoryPolicyResponse =
  typeof GetRepositoryPolicyResponse.Type;

export const SetPremiumRepositoryPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      policyText: RepositoryPolicyText,
      force: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type SetPremiumRepositoryPolicyRequest =
  typeof SetPremiumRepositoryPolicyRequest.Type;

export const SetPremiumRepositoryPolicyResponse =
  DeletePremiumRepositoryPolicyResponse;

export type SetPremiumRepositoryPolicyResponse =
  typeof SetPremiumRepositoryPolicyResponse.Type;

export const SetRepositoryPolicyRequest = SetPremiumRepositoryPolicyRequest;

export type SetRepositoryPolicyRequest = typeof SetRepositoryPolicyRequest.Type;

export const SetRepositoryPolicyResponse =
  DeletePremiumRepositoryPolicyResponse;

export type SetRepositoryPolicyResponse =
  typeof SetRepositoryPolicyResponse.Type;

export const DescribeEntitledImageTagsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositoryName: RepositoryName,
      registryAlias: RegistryAliasName,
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

export type DescribeEntitledImageTagsRequest =
  typeof DescribeEntitledImageTagsRequest.Type;

export const GetDownloadUrlForPublisherReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: PublisherReportId,
    }),
  );

export type GetDownloadUrlForPublisherReportRequest =
  typeof GetDownloadUrlForPublisherReportRequest.Type;

export const GetDownloadUrlForPublisherReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: PublisherReportId,
      downloadUrl: Schema_String,
    }),
  );

export type GetDownloadUrlForPublisherReportResponse =
  typeof GetDownloadUrlForPublisherReportResponse.Type;

export const ListPublisherReportsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportType: optionalKey(PublisherReportType),
      granularity: optionalKey(PublisherReportGranularity),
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

export type ListPublisherReportsRequest =
  typeof ListPublisherReportsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    repositoryType: optionalKey(RepositoryType),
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

export const PutRegistryCatalogDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      displayName: optionalKey(RegistryDisplayName),
      description: optionalKey(RegistryDescription),
      logoImageBlob: optionalKey(LogoImageBlob),
    }),
);

export type PutRegistryCatalogDataRequest =
  typeof PutRegistryCatalogDataRequest.Type;

export const EntitledImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryName: optionalKey(RepositoryName),
    imageDigest: optionalKey(Schema_String),
    imageTags: optionalKey(Schema_Array(ImageTag)),
    imageSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    imagePushedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageManifestMediaType: optionalKey(Schema_String),
    artifactMediaType: optionalKey(Schema_String),
    imageStatus: optionalKey(ImageStatus),
    scheduledDeletionAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EntitledImageDetail" }),
);

export type EntitledImageDetail = typeof EntitledImageDetail.Type;

export const ImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    repositoryType: optionalKey(RepositoryType),
    imageDigest: optionalKey(Schema_String),
    imageTags: optionalKey(Schema_Array(ImageTag)),
    imageSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    imagePushedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageManifestMediaType: optionalKey(Schema_String),
    artifactMediaType: optionalKey(Schema_String),
    subjectManifestDigest: optionalKey(Schema_String),
    imageStatus: optionalKey(ImageStatus),
    scheduledDeletionAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ImageDetail" }),
);

export type ImageDetail = typeof ImageDetail.Type;

export const ReferencedImageDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageDigest: optionalKey(Schema_String),
    imageSizeInBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    imagePushedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageManifestMediaType: optionalKey(Schema_String),
    artifactMediaType: optionalKey(Schema_String),
    imageStatus: optionalKey(ImageStatus),
    scheduledDeletionAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReferencedImageDetail" }),
);

export type ReferencedImageDetail = typeof ReferencedImageDetail.Type;

export const SetRepositoryStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    repositoryType: RepositoryType,
    state: RepositoryState,
  }),
);

export type SetRepositoryStateRequest = typeof SetRepositoryStateRequest.Type;

export const SetRepositoryStateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    repositoryType: optionalKey(RepositoryType),
    state: optionalKey(RepositoryState),
  }),
);

export type SetRepositoryStateResponse = typeof SetRepositoryStateResponse.Type;

export const EntitledRepository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryAlias: optionalKey(RegistryAliasName),
    repositoryName: optionalKey(RepositoryName),
    repositoryArn: optionalKey(Arn),
    repositoryUri: optionalKey(Schema_String),
    state: optionalKey(RepositoryState),
    entitledViaProductId: optionalKey(MarketplaceProductId),
    registryDisplayName: optionalKey(RegistryDisplayName),
  }).annotate({ identifier: "EntitledRepository" }),
);

export type EntitledRepository = typeof EntitledRepository.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UploadLayerPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    repositoryType: optionalKey(RepositoryType),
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

export const RepositoryCatalogDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(RepositoryDescription),
    architectures: optionalKey(
      Schema_Array(Architecture).check(isMinLength(0), isMaxLength(50)),
    ),
    operatingSystems: optionalKey(
      Schema_Array(OperatingSystem).check(isMinLength(0), isMaxLength(50)),
    ),
    logoImageBlob: optionalKey(LogoImageBlob),
    aboutText: optionalKey(AboutText),
    usageText: optionalKey(UsageText),
    categories: optionalKey(
      Schema_Array(RepositoryCategory).check(isMinLength(0), isMaxLength(3)),
    ),
  }).annotate({ identifier: "RepositoryCatalogDataInput" }),
);

export type RepositoryCatalogDataInput = typeof RepositoryCatalogDataInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKey),
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const RegistryCatalogData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: optionalKey(RegistryDisplayName),
    description: optionalKey(RegistryDescription),
    logoUrl: optionalKey(ResourceUrl),
  }).annotate({ identifier: "RegistryCatalogData" }),
);

export type RegistryCatalogData = typeof RegistryCatalogData.Type;

export const RepositoryCatalogData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(RepositoryDescription),
    architectures: optionalKey(
      Schema_Array(Architecture).check(isMinLength(0), isMaxLength(50)),
    ),
    operatingSystems: optionalKey(
      Schema_Array(OperatingSystem).check(isMinLength(0), isMaxLength(50)),
    ),
    logoUrl: optionalKey(ResourceUrl),
    aboutText: optionalKey(AboutText),
    usageText: optionalKey(UsageText),
    marketplaceCertified: optionalKey(Schema_Boolean),
    categories: optionalKey(
      Schema_Array(RepositoryCategory).check(isMinLength(0), isMaxLength(3)),
    ),
    badges: optionalKey(
      Schema_Array(RepositoryBadge).check(isMinLength(0), isMaxLength(5)),
    ),
    artifactTypes: optionalKey(
      Schema_Array(RepositoryArtifactType).check(
        isMinLength(0),
        isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "RepositoryCatalogData" }),
);

export type RepositoryCatalogData = typeof RepositoryCatalogData.Type;

export const ImageScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ScanStatus),
    description: optionalKey(Schema_String),
  }).annotate({ identifier: "ImageScanStatus" }),
);

export type ImageScanStatus = typeof ImageScanStatus.Type;

export const AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationToken: optionalKey(Base64),
    expiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AuthorizationData" }),
);

export type AuthorizationData = typeof AuthorizationData.Type;

export const RegistryAlias = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RegistryAliasName,
    status: RegistryAliasStatus,
    primaryRegistryAlias: Schema_Boolean.annotate({ default: false }),
    defaultRegistryAlias: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "RegistryAlias" }),
);

export type RegistryAlias = typeof RegistryAlias.Type;

export const PublisherReportPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startDate: PublisherReportDate,
    endDate: PublisherReportDate,
  }).annotate({ identifier: "PublisherReportPeriod" }),
);

export type PublisherReportPeriod = typeof PublisherReportPeriod.Type;

export const Remediation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendation: optionalKey(Recommendation),
  }).annotate({ identifier: "Remediation" }),
);

export type Remediation = typeof Remediation.Type;

export const VulnerablePackage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arch: optionalKey(Schema_String),
    epoch: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    filePath: optionalKey(FilePath),
    name: optionalKey(VulnerablePackageName),
    packageManager: optionalKey(Schema_String),
    release: optionalKey(Release),
    sourceLayerHash: optionalKey(SourceLayerHash),
    version: optionalKey(Schema_String),
    fixedInVersion: optionalKey(FixedInVersion),
  }).annotate({ identifier: "VulnerablePackage" }),
);

export type VulnerablePackage = typeof VulnerablePackage.Type;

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

export const ContainerImageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    architecture: optionalKey(Schema_String),
    author: optionalKey(Schema_String),
    imageHash: optionalKey(Schema_String),
    imageTags: optionalKey(Schema_Array(ImageTag)),
    platform: optionalKey(Platform),
    pushedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    registry: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
  }).annotate({ identifier: "ContainerImageDetails" }),
);

export type ContainerImageDetails = typeof ContainerImageDetails.Type;

export const PremiumRepository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryArn: optionalKey(Arn),
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    repositoryUri: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    marketplaceProducts: optionalKey(
      Schema_Array(MarketplaceProductId).check(isMinLength(1), isMaxLength(5)),
    ),
    associatedRepositories: optionalKey(
      Schema_Array(AssociatedRepository).check(isMinLength(0), isMaxLength(1)),
    ),
    state: optionalKey(RepositoryState),
  }).annotate({ identifier: "PremiumRepository" }),
);

export type PremiumRepository = typeof PremiumRepository.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryArn: optionalKey(Arn),
    registryId: optionalKey(RegistryId),
    repositoryName: optionalKey(RepositoryName),
    repositoryUri: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    associatedRepositories: optionalKey(
      Schema_Array(AssociatedRepository).check(isMinLength(0), isMaxLength(1)),
    ),
  }).annotate({ identifier: "Repository" }),
);

export type Repository = typeof Repository.Type;

export const BatchDeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryIdOrAlias),
    repositoryName: RepositoryName,
    repositoryType: optionalKey(RepositoryType),
    imageIds: Schema_Array(ImageIdentifier).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type BatchDeleteImageRequest = typeof BatchDeleteImageRequest.Type;

export const DescribeEntitledImagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repositoryName: RepositoryName,
      registryAlias: RegistryAliasName,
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
    }),
);

export type DescribeEntitledImagesRequest =
  typeof DescribeEntitledImagesRequest.Type;

export const DescribeImageScanFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      repositoryType: optionalKey(RepositoryType),
      imageId: ImageIdentifier,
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
    }),
  );

export type DescribeImageScanFindingsRequest =
  typeof DescribeImageScanFindingsRequest.Type;

export const DescribeImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    repositoryType: optionalKey(RepositoryType),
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
  }),
);

export type DescribeImagesRequest = typeof DescribeImagesRequest.Type;

export const SetImageStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: optionalKey(RegistryId),
    repositoryName: RepositoryName,
    repositoryType: RepositoryType,
    imageId: ImageIdentifier,
    status: ImageStatus,
    deprecationPeriodDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(90).annotate({
          expected: "a value greater than or equal to 90",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
  }),
);

export type SetImageStatusRequest = typeof SetImageStatusRequest.Type;

export const SetImageStatusResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryName: optionalKey(RepositoryName),
    repositoryType: optionalKey(RepositoryType),
    imageId: optionalKey(ImageIdentifier),
    status: optionalKey(ImageStatus),
    scheduledDeletionAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type SetImageStatusResponse = typeof SetImageStatusResponse.Type;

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
    registryId: optionalKey(RegistryIdOrAlias),
    repositoryName: optionalKey(RepositoryName),
    repositoryType: optionalKey(RepositoryType),
    imageId: optionalKey(ImageIdentifier),
    imageManifest: optionalKey(ImageManifest),
    imageManifestMediaType: optionalKey(Schema_String),
    subjectManifestDigest: optionalKey(Schema_String),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const DescribeEntitledImagesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repositoryName: optionalKey(RepositoryName),
      registryAlias: optionalKey(RegistryAliasName),
      imageDetails: Schema_Array(EntitledImageDetail).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type DescribeEntitledImagesResponse =
  typeof DescribeEntitledImagesResponse.Type;

export const DescribeImagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageDetails: optionalKey(Schema_Array(ImageDetail)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type DescribeImagesResponse = typeof DescribeImagesResponse.Type;

export const EntitledImageTagDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageTag: optionalKey(ImageTag),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageDetail: optionalKey(ReferencedImageDetail),
  }).annotate({ identifier: "EntitledImageTagDetail" }),
);

export type EntitledImageTagDetail = typeof EntitledImageTagDetail.Type;

export const ImageTagDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageTag: optionalKey(ImageTag),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    imageDetail: optionalKey(ReferencedImageDetail),
  }).annotate({ identifier: "ImageTagDetail" }),
);

export type ImageTagDetail = typeof ImageTagDetail.Type;

export const DescribeEntitledRepositoriesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositories: Schema_Array(EntitledRepository).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeEntitledRepositoriesResponse =
  typeof DescribeEntitledRepositoriesResponse.Type;

export const BatchCheckLayerAvailabilityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      layers: optionalKey(Schema_Array(Layer)),
      failures: optionalKey(Schema_Array(LayerFailure)),
    }),
  );

export type BatchCheckLayerAvailabilityResponse =
  typeof BatchCheckLayerAvailabilityResponse.Type;

export const PutPremiumRepositoryCatalogDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: RepositoryName,
      catalogData: RepositoryCatalogDataInput,
    }),
  );

export type PutPremiumRepositoryCatalogDataRequest =
  typeof PutPremiumRepositoryCatalogDataRequest.Type;

export const PutRepositoryCatalogDataRequest =
  PutPremiumRepositoryCatalogDataRequest;

export type PutRepositoryCatalogDataRequest =
  typeof PutRepositoryCatalogDataRequest.Type;

export const CreatePremiumRepositoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repositoryName: RepositoryName,
      catalogData: optionalKey(RepositoryCatalogDataInput),
      marketplaceProducts: Schema_Array(MarketplaceProductId).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreatePremiumRepositoryRequest =
  typeof CreatePremiumRepositoryRequest.Type;

export const CreateRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryName: RepositoryName,
    catalogData: optionalKey(RepositoryCatalogDataInput),
    tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateRepositoryRequest = typeof CreateRepositoryRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
    tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetRegistryCatalogDataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryCatalogData: RegistryCatalogData,
    }),
);

export type GetRegistryCatalogDataResponse =
  typeof GetRegistryCatalogDataResponse.Type;

export const PutRegistryCatalogDataResponse = GetRegistryCatalogDataResponse;

export type PutRegistryCatalogDataResponse =
  typeof PutRegistryCatalogDataResponse.Type;

export const GetPremiumRepositoryCatalogDataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      catalogData: optionalKey(RepositoryCatalogData),
    }),
  );

export type GetPremiumRepositoryCatalogDataResponse =
  typeof GetPremiumRepositoryCatalogDataResponse.Type;

export const GetRepositoryCatalogDataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalogData: optionalKey(RepositoryCatalogData),
    }),
  );

export type GetRepositoryCatalogDataResponse =
  typeof GetRepositoryCatalogDataResponse.Type;

export const PutPremiumRepositoryCatalogDataResponse =
  GetPremiumRepositoryCatalogDataResponse;

export type PutPremiumRepositoryCatalogDataResponse =
  typeof PutPremiumRepositoryCatalogDataResponse.Type;

export const PutRepositoryCatalogDataResponse =
  GetRepositoryCatalogDataResponse;

export type PutRepositoryCatalogDataResponse =
  typeof PutRepositoryCatalogDataResponse.Type;

export const GetAuthorizationTokenResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      authorizationData: optionalKey(AuthorizationData),
    }),
);

export type GetAuthorizationTokenResponse =
  typeof GetAuthorizationTokenResponse.Type;

export const Registry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: RegistryId,
    registryArn: Arn,
    registryUri: Schema_String,
    verified: Schema_Boolean,
    aliases: Schema_Array(RegistryAlias),
    premiumStatus: optionalKey(RegistryPremiumStatus),
    premiumRegistryUri: optionalKey(Schema_String),
  }).annotate({ identifier: "Registry" }),
);

export type Registry = typeof Registry.Type;

export const PublisherReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportId: PublisherReportId,
    reportType: PublisherReportType,
    granularity: PublisherReportGranularity,
    period: PublisherReportPeriod,
    sizeInBytes: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "PublisherReport" }),
);

export type PublisherReport = typeof PublisherReport.Type;

export const PackageVulnerabilityDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cvss: optionalKey(Schema_Array(CvssScore)),
      referenceUrls: optionalKey(Schema_Array(Schema_String)),
      relatedVulnerabilities: optionalKey(Schema_Array(RelatedVulnerability)),
      source: optionalKey(Schema_String),
      sourceUrl: optionalKey(Schema_String),
      vendorCreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      vendorSeverity: optionalKey(Schema_String),
      vendorUpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      vulnerabilityId: optionalKey(VulnerabilityId),
      vulnerablePackages: optionalKey(Schema_Array(VulnerablePackage)),
    }).annotate({ identifier: "PackageVulnerabilityDetails" }),
);

export type PackageVulnerabilityDetails =
  typeof PackageVulnerabilityDetails.Type;

export const ScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cvss: optionalKey(CvssScoreDetails),
  }).annotate({ identifier: "ScoreDetails" }),
);

export type ScoreDetails = typeof ScoreDetails.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerImage: optionalKey(ContainerImageDetails),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const CreatePremiumRepositoryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      premiumRepository: optionalKey(PremiumRepository),
      catalogData: optionalKey(RepositoryCatalogData),
    }),
);

export type CreatePremiumRepositoryResponse =
  typeof CreatePremiumRepositoryResponse.Type;

export const DeletePremiumRepositoryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      premiumRepository: optionalKey(PremiumRepository),
    }),
);

export type DeletePremiumRepositoryResponse =
  typeof DeletePremiumRepositoryResponse.Type;

export const DescribePremiumRepositoriesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositories: Schema_Array(PremiumRepository).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribePremiumRepositoriesResponse =
  typeof DescribePremiumRepositoriesResponse.Type;

export const CreateRepositoryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repository: optionalKey(Repository),
    catalogData: optionalKey(RepositoryCatalogData),
  }),
);

export type CreateRepositoryResponse = typeof CreateRepositoryResponse.Type;

export const DeleteRepositoryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repository: optionalKey(Repository),
  }),
);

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

export const BatchDeleteImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageIds: optionalKey(
      Schema_Array(ImageIdentifier).check(isMinLength(1), isMaxLength(100)),
    ),
    failures: optionalKey(Schema_Array(ImageFailure)),
  }),
);

export type BatchDeleteImageResponse = typeof BatchDeleteImageResponse.Type;

export const PutImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(Image),
  }),
);

export type PutImageResponse = typeof PutImageResponse.Type;

export const DescribeEntitledImageTagsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repositoryName: optionalKey(RepositoryName),
      registryAlias: optionalKey(RegistryAliasName),
      imageTagDetails: Schema_Array(EntitledImageTagDetail).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeEntitledImageTagsResponse =
  typeof DescribeEntitledImageTagsResponse.Type;

export const DescribeImageTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageTagDetails: optionalKey(Schema_Array(ImageTagDetail)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type DescribeImageTagsResponse = typeof DescribeImageTagsResponse.Type;

export const DescribeRegistriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registries: Schema_Array(Registry),
    nextToken: optionalKey(Schema_String),
  }),
);

export type DescribeRegistriesResponse = typeof DescribeRegistriesResponse.Type;

export const ListPublisherReportsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reports: Schema_Array(PublisherReport),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListPublisherReportsResponse =
  typeof ListPublisherReportsResponse.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    details: optionalKey(ResourceDetails),
    type: optionalKey(Schema_String),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const ImageScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsAccountId: optionalKey(RegistryId),
    findingId: optionalKey(FindingId),
    description: optionalKey(FindingDescription),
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
    title: optionalKey(Title),
    type: optionalKey(Schema_String),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    fixAvailable: optionalKey(Schema_String),
    exploitAvailable: optionalKey(Schema_String),
  }).annotate({ identifier: "ImageScanFinding" }),
);

export type ImageScanFinding = typeof ImageScanFinding.Type;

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
  }).annotate({ identifier: "ImageScanFindings" }),
);

export type ImageScanFindings = typeof ImageScanFindings.Type;

export const DescribeImageScanFindingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: optionalKey(RegistryId),
      repositoryName: optionalKey(RepositoryName),
      imageId: optionalKey(ImageIdentifier),
      imageScanStatus: ImageScanStatus,
      imageScanFindings: optionalKey(ImageScanFindings),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeImageScanFindingsResponse =
  typeof DescribeImageScanFindingsResponse.Type;
