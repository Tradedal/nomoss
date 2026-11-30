// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type LayerAvailability = "AVAILABLE" | "UNAVAILABLE" | "ARCHIVED";

export const LayerAvailability = Schema.Literals([
  "AVAILABLE",
  "UNAVAILABLE",
  "ARCHIVED",
]).annotate({ identifier: "LayerAvailability" });

export type Layer = {
  readonly layerDigest?: string;
  readonly layerAvailability?: LayerAvailability;
  readonly layerSize?: number;
  readonly mediaType?: string;
};

export const Layer = Schema.Struct({
  layerDigest: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$",
      }),
    ),
  ),
  layerAvailability: Schema.optionalKey(LayerAvailability),
  layerSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  mediaType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Layer" });

export type LayerFailureCode = "InvalidLayerDigest" | "MissingLayerDigest";

export const LayerFailureCode = Schema.Literals([
  "InvalidLayerDigest",
  "MissingLayerDigest",
]).annotate({ identifier: "LayerFailureCode" });

export type LayerFailure = {
  readonly layerDigest?: string;
  readonly failureCode?: LayerFailureCode;
  readonly failureReason?: string;
};

export const LayerFailure = Schema.Struct({
  layerDigest: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
  failureCode: Schema.optionalKey(LayerFailureCode),
  failureReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LayerFailure" });

export type ImageIdentifier = {
  readonly imageDigest?: string;
  readonly imageTag?: string;
};

export const ImageIdentifier = Schema.Struct({
  imageDigest: Schema.optionalKey(Schema.String),
  imageTag: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ImageIdentifier" });

export type ImageFailureCode =
  | "InvalidImageDigest"
  | "InvalidImageTag"
  | "ImageTagDoesNotMatchDigest"
  | "ImageNotFound"
  | "MissingDigestAndTag"
  | "ImageReferencedByManifestList"
  | "KmsError"
  | "UpstreamAccessDenied"
  | "UpstreamTooManyRequests"
  | "UpstreamUnavailable"
  | "ImageInaccessible";

export const ImageFailureCode = Schema.Literals([
  "InvalidImageDigest",
  "InvalidImageTag",
  "ImageTagDoesNotMatchDigest",
  "ImageNotFound",
  "MissingDigestAndTag",
  "ImageReferencedByManifestList",
  "KmsError",
  "UpstreamAccessDenied",
  "UpstreamTooManyRequests",
  "UpstreamUnavailable",
  "ImageInaccessible",
]).annotate({ identifier: "ImageFailureCode" });

export type ImageFailure = {
  readonly imageId?: ImageIdentifier;
  readonly failureCode?: ImageFailureCode;
  readonly failureReason?: string;
};

export const ImageFailure = Schema.Struct({
  imageId: Schema.optionalKey(ImageIdentifier),
  failureCode: Schema.optionalKey(ImageFailureCode),
  failureReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ImageFailure" });

export type Image = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly imageId?: ImageIdentifier;
  readonly imageManifest?: string;
  readonly imageManifestMediaType?: string;
};

export const Image = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageId: Schema.optionalKey(ImageIdentifier),
  imageManifest: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(4194304).annotate({
        expected: "a string with at most 4194304 code points",
      }),
    ),
  ),
  imageManifestMediaType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Image" });

export type ScanFrequency = "SCAN_ON_PUSH" | "CONTINUOUS_SCAN" | "MANUAL";

export const ScanFrequency = Schema.Literals([
  "SCAN_ON_PUSH",
  "CONTINUOUS_SCAN",
  "MANUAL",
]).annotate({ identifier: "ScanFrequency" });

export type ScanningRepositoryFilterType = "WILDCARD";

export const ScanningRepositoryFilterType = Schema.Literal("WILDCARD").annotate(
  { identifier: "ScanningRepositoryFilterType" },
);

export type ScanningRepositoryFilter = {
  readonly filter: string;
  readonly filterType: ScanningRepositoryFilterType;
};

export const ScanningRepositoryFilter = Schema.Struct({
  filter: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$",
      }),
    ),
  filterType: ScanningRepositoryFilterType,
}).annotate({ identifier: "ScanningRepositoryFilter" });

export type RepositoryScanningConfiguration = {
  readonly repositoryArn?: string;
  readonly repositoryName?: string;
  readonly scanOnPush?: boolean;
  readonly scanFrequency?: ScanFrequency;
  readonly appliedScanFilters?: globalThis.ReadonlyArray<ScanningRepositoryFilter>;
};

export const RepositoryScanningConfiguration = Schema.Struct({
  repositoryArn: Schema.optionalKey(Schema.String),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  scanOnPush: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  scanFrequency: Schema.optionalKey(ScanFrequency),
  appliedScanFilters: Schema.optionalKey(
    Schema.Array(ScanningRepositoryFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "RepositoryScanningConfiguration" });

export type ScanningConfigurationFailureCode = "REPOSITORY_NOT_FOUND";

export const ScanningConfigurationFailureCode = Schema.Literal(
  "REPOSITORY_NOT_FOUND",
).annotate({ identifier: "ScanningConfigurationFailureCode" });

export type RepositoryScanningConfigurationFailure = {
  readonly repositoryName?: string;
  readonly failureCode?: ScanningConfigurationFailureCode;
  readonly failureReason?: string;
};

export const RepositoryScanningConfigurationFailure = Schema.Struct({
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  failureCode: Schema.optionalKey(ScanningConfigurationFailureCode),
  failureReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RepositoryScanningConfigurationFailure" });

export type UpstreamRegistry =
  | "ecr"
  | "ecr-public"
  | "quay"
  | "k8s"
  | "docker-hub"
  | "github-container-registry"
  | "azure-container-registry"
  | "gitlab-container-registry"
  | "chainguard";

export const UpstreamRegistry = Schema.Literals([
  "ecr",
  "ecr-public",
  "quay",
  "k8s",
  "docker-hub",
  "github-container-registry",
  "azure-container-registry",
  "gitlab-container-registry",
  "chainguard",
]).annotate({ identifier: "UpstreamRegistry" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

export type ImageTagMutability =
  | "MUTABLE"
  | "IMMUTABLE"
  | "IMMUTABLE_WITH_EXCLUSION"
  | "MUTABLE_WITH_EXCLUSION";

export const ImageTagMutability = Schema.Literals([
  "MUTABLE",
  "IMMUTABLE",
  "IMMUTABLE_WITH_EXCLUSION",
  "MUTABLE_WITH_EXCLUSION",
]).annotate({ identifier: "ImageTagMutability" });

export type ImageTagMutabilityExclusionFilterType = "WILDCARD";

export const ImageTagMutabilityExclusionFilterType = Schema.Literal(
  "WILDCARD",
).annotate({ identifier: "ImageTagMutabilityExclusionFilterType" });

export type ImageTagMutabilityExclusionFilter = {
  readonly filterType: ImageTagMutabilityExclusionFilterType;
  readonly filter: string;
};

export const ImageTagMutabilityExclusionFilter = Schema.Struct({
  filterType: ImageTagMutabilityExclusionFilterType,
  filter: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-zA-Z._*-]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-zA-Z._*-]{1,128}$",
      }),
    ),
}).annotate({ identifier: "ImageTagMutabilityExclusionFilter" });

export type ImageScanningConfiguration = { readonly scanOnPush?: boolean };

export const ImageScanningConfiguration = Schema.Struct({
  scanOnPush: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "ImageScanningConfiguration" });

export type EncryptionType = "AES256" | "KMS" | "KMS_DSSE";

export const EncryptionType = Schema.Literals([
  "AES256",
  "KMS",
  "KMS_DSSE",
]).annotate({ identifier: "EncryptionType" });

export type EncryptionConfiguration = {
  readonly encryptionType: EncryptionType;
  readonly kmsKey?: string;
};

export const EncryptionConfiguration = Schema.Struct({
  encryptionType: EncryptionType,
  kmsKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
}).annotate({ identifier: "EncryptionConfiguration" });

export type Repository = {
  readonly repositoryArn?: string;
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly repositoryUri?: string;
  readonly createdAt?: number;
  readonly imageTagMutability?: ImageTagMutability;
  readonly imageTagMutabilityExclusionFilters?: globalThis.ReadonlyArray<ImageTagMutabilityExclusionFilter>;
  readonly imageScanningConfiguration?: ImageScanningConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const Repository = Schema.Struct({
  repositoryArn: Schema.optionalKey(Schema.String),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  repositoryUri: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  imageTagMutability: Schema.optionalKey(ImageTagMutability),
  imageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  imageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
}).annotate({ identifier: "Repository" });

export type EncryptionConfigurationForRepositoryCreationTemplate = {
  readonly encryptionType: EncryptionType;
  readonly kmsKey?: string;
};

export const EncryptionConfigurationForRepositoryCreationTemplate =
  Schema.Struct({
    encryptionType: EncryptionType,
    kmsKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|arn:aws[a-z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-z0-9-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|arn:aws[a-z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-z0-9-]+$",
          }),
        ),
    ),
  }).annotate({
    identifier: "EncryptionConfigurationForRepositoryCreationTemplate",
  });

export type RCTAppliedFor =
  | "REPLICATION"
  | "PULL_THROUGH_CACHE"
  | "CREATE_ON_PUSH";

export const RCTAppliedFor = Schema.Literals([
  "REPLICATION",
  "PULL_THROUGH_CACHE",
  "CREATE_ON_PUSH",
]).annotate({ identifier: "RCTAppliedFor" });

export type RepositoryCreationTemplate = {
  readonly prefix?: string;
  readonly description?: string;
  readonly encryptionConfiguration?: EncryptionConfigurationForRepositoryCreationTemplate;
  readonly resourceTags?: globalThis.ReadonlyArray<Tag>;
  readonly imageTagMutability?: ImageTagMutability;
  readonly imageTagMutabilityExclusionFilters?: globalThis.ReadonlyArray<ImageTagMutabilityExclusionFilter>;
  readonly repositoryPolicy?: string;
  readonly lifecyclePolicy?: string;
  readonly appliedFor?: globalThis.ReadonlyArray<RCTAppliedFor>;
  readonly customRoleArn?: string;
  readonly createdAt?: number;
  readonly updatedAt?: number;
};

export const RepositoryCreationTemplate = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  encryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationForRepositoryCreationTemplate,
  ),
  resourceTags: Schema.optionalKey(Schema.Array(Tag)),
  imageTagMutability: Schema.optionalKey(ImageTagMutability),
  imageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  repositoryPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
  lifecyclePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
  appliedFor: Schema.optionalKey(Schema.Array(RCTAppliedFor)),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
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
}).annotate({ identifier: "RepositoryCreationTemplate" });

export type SigningRepositoryFilterType = "WILDCARD_MATCH";

export const SigningRepositoryFilterType = Schema.Literal(
  "WILDCARD_MATCH",
).annotate({ identifier: "SigningRepositoryFilterType" });

export type SigningRepositoryFilter = {
  readonly filter: string;
  readonly filterType: SigningRepositoryFilterType;
};

export const SigningRepositoryFilter = Schema.Struct({
  filter: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?:[a-z0-9*]+(?:[._-][a-z0-9*]+)*\\/)*[a-z0-9*]+(?:[._-][a-z0-9*]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?:[a-z0-9*]+(?:[._-][a-z0-9*]+)*\\/)*[a-z0-9*]+(?:[._-][a-z0-9*]+)*$",
      }),
    ),
  filterType: SigningRepositoryFilterType,
}).annotate({ identifier: "SigningRepositoryFilter" });

export type SigningRule = {
  readonly signingProfileArn: string;
  readonly repositoryFilters?: globalThis.ReadonlyArray<SigningRepositoryFilter>;
};

export const SigningRule = Schema.Struct({
  signingProfileArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)*:signer:[a-z0-9-]+:[0-9]{12}:\\/signing-profiles\\/[a-zA-Z0-9_]{2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)*:signer:[a-z0-9-]+:[0-9]{12}:\\/signing-profiles\\/[a-zA-Z0-9_]{2,}$",
      }),
    ),
  repositoryFilters: Schema.optionalKey(
    Schema.Array(SigningRepositoryFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "SigningRule" });

export type SigningConfiguration = {
  readonly rules: globalThis.ReadonlyArray<SigningRule>;
};

export const SigningConfiguration = Schema.Struct({
  rules: Schema.Array(SigningRule)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "SigningConfiguration" });

export type ReplicationStatus = "IN_PROGRESS" | "COMPLETE" | "FAILED";

export const ReplicationStatus = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETE",
  "FAILED",
]).annotate({ identifier: "ReplicationStatus" });

export type ImageReplicationStatus = {
  readonly region?: string;
  readonly registryId?: string;
  readonly status?: ReplicationStatus;
  readonly failureCode?: string;
};

export const ImageReplicationStatus = Schema.Struct({
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(25).annotate({
          expected: "a string with at most 25 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9a-z-]{2,25}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9a-z-]{2,25}$",
        }),
      ),
  ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  status: Schema.optionalKey(ReplicationStatus),
  failureCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ImageReplicationStatus" });

export type ScanStatus =
  | "IN_PROGRESS"
  | "COMPLETE"
  | "FAILED"
  | "UNSUPPORTED_IMAGE"
  | "ACTIVE"
  | "PENDING"
  | "SCAN_ELIGIBILITY_EXPIRED"
  | "FINDINGS_UNAVAILABLE"
  | "LIMIT_EXCEEDED"
  | "IMAGE_ARCHIVED";

export const ScanStatus = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETE",
  "FAILED",
  "UNSUPPORTED_IMAGE",
  "ACTIVE",
  "PENDING",
  "SCAN_ELIGIBILITY_EXPIRED",
  "FINDINGS_UNAVAILABLE",
  "LIMIT_EXCEEDED",
  "IMAGE_ARCHIVED",
]).annotate({ identifier: "ScanStatus" });

export type ImageScanStatus = {
  readonly status?: ScanStatus;
  readonly description?: string;
};

export const ImageScanStatus = Schema.Struct({
  status: Schema.optionalKey(ScanStatus),
  description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ImageScanStatus" });

export type FindingSeverityCounts = { readonly [x: string]: number };

export const FindingSeverityCounts = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
).check(
  Schema.isPropertyNames(
    Schema.Literals([
      "INFORMATIONAL",
      "LOW",
      "MEDIUM",
      "HIGH",
      "CRITICAL",
      "UNDEFINED",
    ]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "FindingSeverityCounts",
  }),
);

export type FindingSeverity =
  | "INFORMATIONAL"
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL"
  | "UNDEFINED";

export const FindingSeverity = Schema.Literals([
  "INFORMATIONAL",
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
  "UNDEFINED",
]).annotate({ identifier: "FindingSeverity" });

export type Attribute = { readonly key: string; readonly value?: string };

export const Attribute = Schema.Struct({
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Attribute" });

export type ImageScanFinding = {
  readonly name?: string;
  readonly description?: string;
  readonly uri?: string;
  readonly severity?: FindingSeverity;
  readonly attributes?: globalThis.ReadonlyArray<Attribute>;
};

export const ImageScanFinding = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(FindingSeverity),
  attributes: Schema.optionalKey(
    Schema.Array(Attribute)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "ImageScanFinding" });

export type CvssScore = {
  readonly baseScore?: number;
  readonly scoringVector?: string;
  readonly source?: string;
  readonly version?: string;
};

export const CvssScore = Schema.Struct({
  baseScore: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  scoringVector: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CvssScore" });

export type VulnerablePackage = {
  readonly arch?: string;
  readonly epoch?: number;
  readonly filePath?: string;
  readonly name?: string;
  readonly packageManager?: string;
  readonly release?: string;
  readonly sourceLayerHash?: string;
  readonly version?: string;
  readonly fixedInVersion?: string;
};

export const VulnerablePackage = Schema.Struct({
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
}).annotate({ identifier: "VulnerablePackage" });

export type PackageVulnerabilityDetails = {
  readonly cvss?: globalThis.ReadonlyArray<CvssScore>;
  readonly referenceUrls?: globalThis.ReadonlyArray<string>;
  readonly relatedVulnerabilities?: globalThis.ReadonlyArray<string>;
  readonly source?: string;
  readonly sourceUrl?: string;
  readonly vendorCreatedAt?: number;
  readonly vendorSeverity?: string;
  readonly vendorUpdatedAt?: number;
  readonly vulnerabilityId?: string;
  readonly vulnerablePackages?: globalThis.ReadonlyArray<VulnerablePackage>;
};

export const PackageVulnerabilityDetails = Schema.Struct({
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
}).annotate({ identifier: "PackageVulnerabilityDetails" });

export type Recommendation = { readonly url?: string; readonly text?: string };

export const Recommendation = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Recommendation" });

export type Remediation = { readonly recommendation?: Recommendation };

export const Remediation = Schema.Struct({
  recommendation: Schema.optionalKey(Recommendation),
}).annotate({ identifier: "Remediation" });

export type AwsEcrContainerImageDetails = {
  readonly architecture?: string;
  readonly author?: string;
  readonly imageHash?: string;
  readonly imageTags?: globalThis.ReadonlyArray<string>;
  readonly platform?: string;
  readonly pushedAt?: number;
  readonly lastInUseAt?: number;
  readonly inUseCount?: number;
  readonly registry?: string;
  readonly repositoryName?: string;
};

export const AwsEcrContainerImageDetails = Schema.Struct({
  architecture: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String),
  imageHash: Schema.optionalKey(Schema.String),
  imageTags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      ),
    ),
  ),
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
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  registry: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
}).annotate({ identifier: "AwsEcrContainerImageDetails" });

export type ResourceDetails = {
  readonly awsEcrContainerImage?: AwsEcrContainerImageDetails;
};

export const ResourceDetails = Schema.Struct({
  awsEcrContainerImage: Schema.optionalKey(AwsEcrContainerImageDetails),
}).annotate({ identifier: "ResourceDetails" });

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

export type Resource = {
  readonly details?: ResourceDetails;
  readonly id?: string;
  readonly tags?: Tags;
  readonly type?: string;
};

export const Resource = Schema.Struct({
  details: Schema.optionalKey(ResourceDetails),
  id: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Tags),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Resource" });

export type CvssScoreAdjustment = {
  readonly metric?: string;
  readonly reason?: string;
};

export const CvssScoreAdjustment = Schema.Struct({
  metric: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CvssScoreAdjustment" });

export type CvssScoreDetails = {
  readonly adjustments?: globalThis.ReadonlyArray<CvssScoreAdjustment>;
  readonly score?: number;
  readonly scoreSource?: string;
  readonly scoringVector?: string;
  readonly version?: string;
};

export const CvssScoreDetails = Schema.Struct({
  adjustments: Schema.optionalKey(Schema.Array(CvssScoreAdjustment)),
  score: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  scoreSource: Schema.optionalKey(Schema.String),
  scoringVector: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CvssScoreDetails" });

export type ScoreDetails = { readonly cvss?: CvssScoreDetails };

export const ScoreDetails = Schema.Struct({
  cvss: Schema.optionalKey(CvssScoreDetails),
}).annotate({ identifier: "ScoreDetails" });

export type EnhancedImageScanFinding = {
  readonly awsAccountId?: string;
  readonly description?: string;
  readonly findingArn?: string;
  readonly firstObservedAt?: number;
  readonly lastObservedAt?: number;
  readonly packageVulnerabilityDetails?: PackageVulnerabilityDetails;
  readonly remediation?: Remediation;
  readonly resources?: globalThis.ReadonlyArray<Resource>;
  readonly score?: number;
  readonly scoreDetails?: ScoreDetails;
  readonly severity?: string;
  readonly status?: string;
  readonly title?: string;
  readonly type?: string;
  readonly updatedAt?: number;
  readonly fixAvailable?: string;
  readonly exploitAvailable?: string;
};

export const EnhancedImageScanFinding = Schema.Struct({
  awsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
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
  packageVulnerabilityDetails: Schema.optionalKey(PackageVulnerabilityDetails),
  remediation: Schema.optionalKey(Remediation),
  resources: Schema.optionalKey(Schema.Array(Resource)),
  score: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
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
}).annotate({ identifier: "EnhancedImageScanFinding" });

export type ImageScanFindings = {
  readonly imageScanCompletedAt?: number;
  readonly vulnerabilitySourceUpdatedAt?: number;
  readonly findingSeverityCounts?: FindingSeverityCounts;
  readonly findings?: globalThis.ReadonlyArray<ImageScanFinding>;
  readonly enhancedFindings?: globalThis.ReadonlyArray<EnhancedImageScanFinding>;
};

export const ImageScanFindings = Schema.Struct({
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
  enhancedFindings: Schema.optionalKey(Schema.Array(EnhancedImageScanFinding)),
}).annotate({ identifier: "ImageScanFindings" });

export type SigningStatus = "IN_PROGRESS" | "COMPLETE" | "FAILED";

export const SigningStatus = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETE",
  "FAILED",
]).annotate({ identifier: "SigningStatus" });

export type ImageSigningStatus = {
  readonly signingProfileArn?: string;
  readonly failureCode?: string;
  readonly failureReason?: string;
  readonly status?: SigningStatus;
};

export const ImageSigningStatus = Schema.Struct({
  signingProfileArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]+)*:signer:[a-z0-9-]+:[0-9]{12}:\\/signing-profiles\\/[a-zA-Z0-9_]{2,}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]+)*:signer:[a-z0-9-]+:[0-9]{12}:\\/signing-profiles\\/[a-zA-Z0-9_]{2,}$",
        }),
      ),
  ),
  failureCode: Schema.optionalKey(Schema.String),
  failureReason: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(SigningStatus),
}).annotate({ identifier: "ImageSigningStatus" });

export type TagStatus = "TAGGED" | "UNTAGGED" | "ANY";

export const TagStatus = Schema.Literals([
  "TAGGED",
  "UNTAGGED",
  "ANY",
]).annotate({ identifier: "TagStatus" });

export type ImageStatusFilter = "ACTIVE" | "ARCHIVED" | "ACTIVATING" | "ANY";

export const ImageStatusFilter = Schema.Literals([
  "ACTIVE",
  "ARCHIVED",
  "ACTIVATING",
  "ANY",
]).annotate({ identifier: "ImageStatusFilter" });

export type DescribeImagesFilter = {
  readonly tagStatus?: TagStatus;
  readonly imageStatus?: ImageStatusFilter;
};

export const DescribeImagesFilter = Schema.Struct({
  tagStatus: Schema.optionalKey(TagStatus),
  imageStatus: Schema.optionalKey(ImageStatusFilter),
}).annotate({ identifier: "DescribeImagesFilter" });

export type ImageScanFindingsSummary = {
  readonly imageScanCompletedAt?: number;
  readonly vulnerabilitySourceUpdatedAt?: number;
  readonly findingSeverityCounts?: FindingSeverityCounts;
};

export const ImageScanFindingsSummary = Schema.Struct({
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
}).annotate({ identifier: "ImageScanFindingsSummary" });

export type ImageStatus = "ACTIVE" | "ARCHIVED" | "ACTIVATING";

export const ImageStatus = Schema.Literals([
  "ACTIVE",
  "ARCHIVED",
  "ACTIVATING",
]).annotate({ identifier: "ImageStatus" });

export type ImageDetail = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly imageDigest?: string;
  readonly imageTags?: globalThis.ReadonlyArray<string>;
  readonly imageSizeInBytes?: number;
  readonly imagePushedAt?: number;
  readonly imageScanStatus?: ImageScanStatus;
  readonly imageScanFindingsSummary?: ImageScanFindingsSummary;
  readonly imageManifestMediaType?: string;
  readonly artifactMediaType?: string;
  readonly lastRecordedPullTime?: number;
  readonly subjectManifestDigest?: string;
  readonly imageStatus?: ImageStatus;
  readonly lastArchivedAt?: number;
  readonly lastActivatedAt?: number;
};

export const ImageDetail = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageDigest: Schema.optionalKey(Schema.String),
  imageTags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      ),
    ),
  ),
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
}).annotate({ identifier: "ImageDetail" });

export type PullThroughCacheRule = {
  readonly ecrRepositoryPrefix?: string;
  readonly upstreamRegistryUrl?: string;
  readonly createdAt?: number;
  readonly registryId?: string;
  readonly credentialArn?: string;
  readonly customRoleArn?: string;
  readonly upstreamRepositoryPrefix?: string;
  readonly upstreamRegistry?: UpstreamRegistry;
  readonly updatedAt?: number;
};

export const PullThroughCacheRule = Schema.Struct({
  ecrRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  upstreamRegistryUrl: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  credentialArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(612).annotate({
          expected: "a string with at most 612 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
        }),
      ),
  ),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  upstreamRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  upstreamRegistry: Schema.optionalKey(UpstreamRegistry),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "PullThroughCacheRule" });

export type ReplicationDestination = {
  readonly region: string;
  readonly registryId: string;
};

export const ReplicationDestination = Schema.Struct({
  region: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9a-z-]{2,25}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9a-z-]{2,25}$",
      }),
    ),
  registryId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^[0-9]{12}$",
    }),
  ),
}).annotate({ identifier: "ReplicationDestination" });

export type RepositoryFilterType = "PREFIX_MATCH";

export const RepositoryFilterType = Schema.Literal("PREFIX_MATCH").annotate({
  identifier: "RepositoryFilterType",
});

export type RepositoryFilter = {
  readonly filter: string;
  readonly filterType: RepositoryFilterType;
};

export const RepositoryFilter = Schema.Struct({
  filter: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$",
      }),
    ),
  filterType: RepositoryFilterType,
}).annotate({ identifier: "RepositoryFilter" });

export type ReplicationRule = {
  readonly destinations: globalThis.ReadonlyArray<ReplicationDestination>;
  readonly repositoryFilters?: globalThis.ReadonlyArray<RepositoryFilter>;
};

export const ReplicationRule = Schema.Struct({
  destinations: Schema.Array(ReplicationDestination)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  repositoryFilters: Schema.optionalKey(
    Schema.Array(RepositoryFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "ReplicationRule" });

export type ReplicationConfiguration = {
  readonly rules: globalThis.ReadonlyArray<ReplicationRule>;
};

export const ReplicationConfiguration = Schema.Struct({
  rules: Schema.Array(ReplicationRule)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
}).annotate({ identifier: "ReplicationConfiguration" });

export type ReplicationBackfillResultStatus = "COMPLETE" | "FAILED";

export const ReplicationBackfillResultStatus = Schema.Literals([
  "COMPLETE",
  "FAILED",
]).annotate({ identifier: "ReplicationBackfillResultStatus" });

export type ReplicationBackfillStatus =
  | "PREPARING"
  | "IN_PROGRESS"
  | "COMPLETE"
  | "FAILED"
  | "STOPPING"
  | "STOPPED";

export const ReplicationBackfillStatus = Schema.Literals([
  "PREPARING",
  "IN_PROGRESS",
  "COMPLETE",
  "FAILED",
  "STOPPING",
  "STOPPED",
]).annotate({ identifier: "ReplicationBackfillStatus" });

export type ReplicationBackfillProgress = {
  readonly totalReplicationCount: number;
  readonly completedReplicationCount: number;
  readonly failedReplicationCount: number;
  readonly failureCodes: globalThis.ReadonlyArray<string>;
};

export const ReplicationBackfillProgress = Schema.Struct({
  totalReplicationCount: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  completedReplicationCount: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  failedReplicationCount: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  failureCodes: Schema.Array(Schema.String),
}).annotate({ identifier: "ReplicationBackfillProgress" });

export type ReplicationBackfillResult = {
  readonly repositoryName: string;
  readonly imageId: ImageIdentifier;
  readonly status: ReplicationBackfillResultStatus;
  readonly failureCode?: string;
  readonly subImageFailureCodes?: globalThis.ReadonlyArray<string>;
};

export const ReplicationBackfillResult = Schema.Struct({
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageId: ImageIdentifier,
  status: ReplicationBackfillResultStatus,
  failureCode: Schema.optionalKey(Schema.String),
  subImageFailureCodes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ReplicationBackfillResult" });

export type AuthorizationData = {
  readonly authorizationToken?: string;
  readonly expiresAt?: number;
  readonly proxyEndpoint?: string;
};

export const AuthorizationData = Schema.Struct({
  authorizationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")).annotate({
        expected: "a string matching the RegExp ^\\S+$",
      }),
    ),
  ),
  expiresAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  proxyEndpoint: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AuthorizationData" });

export type LifecyclePolicyPreviewFilter = { readonly tagStatus?: TagStatus };

export const LifecyclePolicyPreviewFilter = Schema.Struct({
  tagStatus: Schema.optionalKey(TagStatus),
}).annotate({ identifier: "LifecyclePolicyPreviewFilter" });

export type LifecyclePolicyPreviewStatus =
  | "IN_PROGRESS"
  | "COMPLETE"
  | "EXPIRED"
  | "FAILED";

export const LifecyclePolicyPreviewStatus = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETE",
  "EXPIRED",
  "FAILED",
]).annotate({ identifier: "LifecyclePolicyPreviewStatus" });

export type ImageActionType = "EXPIRE" | "TRANSITION";

export const ImageActionType = Schema.Literals([
  "EXPIRE",
  "TRANSITION",
]).annotate({ identifier: "ImageActionType" });

export type LifecyclePolicyTargetStorageClass = "ARCHIVE";

export const LifecyclePolicyTargetStorageClass = Schema.Literal(
  "ARCHIVE",
).annotate({ identifier: "LifecyclePolicyTargetStorageClass" });

export type LifecyclePolicyRuleAction = {
  readonly type?: ImageActionType;
  readonly targetStorageClass?: LifecyclePolicyTargetStorageClass;
};

export const LifecyclePolicyRuleAction = Schema.Struct({
  type: Schema.optionalKey(ImageActionType),
  targetStorageClass: Schema.optionalKey(LifecyclePolicyTargetStorageClass),
}).annotate({ identifier: "LifecyclePolicyRuleAction" });

export type LifecyclePolicyStorageClass = "ARCHIVE" | "STANDARD";

export const LifecyclePolicyStorageClass = Schema.Literals([
  "ARCHIVE",
  "STANDARD",
]).annotate({ identifier: "LifecyclePolicyStorageClass" });

export type LifecyclePolicyPreviewResult = {
  readonly imageTags?: globalThis.ReadonlyArray<string>;
  readonly imageDigest?: string;
  readonly imagePushedAt?: number;
  readonly action?: LifecyclePolicyRuleAction;
  readonly appliedRulePriority?: number;
  readonly storageClass?: LifecyclePolicyStorageClass;
};

export const LifecyclePolicyPreviewResult = Schema.Struct({
  imageTags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      ),
    ),
  ),
  imageDigest: Schema.optionalKey(Schema.String),
  imagePushedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  action: Schema.optionalKey(LifecyclePolicyRuleAction),
  appliedRulePriority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  storageClass: Schema.optionalKey(LifecyclePolicyStorageClass),
}).annotate({ identifier: "LifecyclePolicyPreviewResult" });

export type TransitioningImageTotalCount = {
  readonly targetStorageClass?: LifecyclePolicyTargetStorageClass;
  readonly imageTotalCount?: number;
};

export const TransitioningImageTotalCount = Schema.Struct({
  targetStorageClass: Schema.optionalKey(LifecyclePolicyTargetStorageClass),
  imageTotalCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "TransitioningImageTotalCount" });

export type LifecyclePolicyPreviewSummary = {
  readonly expiringImageTotalCount?: number;
  readonly transitioningImageTotalCounts?: globalThis.ReadonlyArray<TransitioningImageTotalCount>;
};

export const LifecyclePolicyPreviewSummary = Schema.Struct({
  expiringImageTotalCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  transitioningImageTotalCounts: Schema.optionalKey(
    Schema.Array(TransitioningImageTotalCount),
  ),
}).annotate({ identifier: "LifecyclePolicyPreviewSummary" });

export type ScanType = "BASIC" | "ENHANCED";

export const ScanType = Schema.Literals(["BASIC", "ENHANCED"]).annotate({
  identifier: "ScanType",
});

export type RegistryScanningRule = {
  readonly scanFrequency: ScanFrequency;
  readonly repositoryFilters: globalThis.ReadonlyArray<ScanningRepositoryFilter>;
};

export const RegistryScanningRule = Schema.Struct({
  scanFrequency: ScanFrequency,
  repositoryFilters: Schema.Array(ScanningRepositoryFilter)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
}).annotate({ identifier: "RegistryScanningRule" });

export type RegistryScanningConfiguration = {
  readonly scanType?: ScanType;
  readonly rules?: globalThis.ReadonlyArray<RegistryScanningRule>;
};

export const RegistryScanningConfiguration = Schema.Struct({
  scanType: Schema.optionalKey(ScanType),
  rules: Schema.optionalKey(
    Schema.Array(RegistryScanningRule)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
}).annotate({ identifier: "RegistryScanningConfiguration" });

export type SubjectIdentifier = { readonly imageDigest: string };

export const SubjectIdentifier = Schema.Struct({
  imageDigest: Schema.String,
}).annotate({ identifier: "SubjectIdentifier" });

export type ArtifactStatusFilter = "ACTIVE" | "ARCHIVED" | "ACTIVATING" | "ANY";

export const ArtifactStatusFilter = Schema.Literals([
  "ACTIVE",
  "ARCHIVED",
  "ACTIVATING",
  "ANY",
]).annotate({ identifier: "ArtifactStatusFilter" });

export type ListImageReferrersFilter = {
  readonly artifactTypes?: globalThis.ReadonlyArray<string>;
  readonly artifactStatus?: ArtifactStatusFilter;
};

export const ListImageReferrersFilter = Schema.Struct({
  artifactTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  artifactStatus: Schema.optionalKey(ArtifactStatusFilter),
}).annotate({ identifier: "ListImageReferrersFilter" });

export type Annotations = { readonly [x: string]: string };

export const Annotations = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Annotations",
  }),
);

export type ArtifactStatus = "ACTIVE" | "ARCHIVED" | "ACTIVATING";

export const ArtifactStatus = Schema.Literals([
  "ACTIVE",
  "ARCHIVED",
  "ACTIVATING",
]).annotate({ identifier: "ArtifactStatus" });

export type ImageReferrer = {
  readonly digest: string;
  readonly mediaType: string;
  readonly artifactType?: string;
  readonly size: number;
  readonly annotations?: Annotations;
  readonly artifactStatus?: ArtifactStatus;
};

export const ImageReferrer = Schema.Struct({
  digest: Schema.String,
  mediaType: Schema.String,
  artifactType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  size: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  annotations: Schema.optionalKey(Annotations),
  artifactStatus: Schema.optionalKey(ArtifactStatus),
}).annotate({ identifier: "ImageReferrer" });

export type ListImagesFilter = {
  readonly tagStatus?: TagStatus;
  readonly imageStatus?: ImageStatusFilter;
};

export const ListImagesFilter = Schema.Struct({
  tagStatus: Schema.optionalKey(TagStatus),
  imageStatus: Schema.optionalKey(ImageStatusFilter),
}).annotate({ identifier: "ListImagesFilter" });

export type ReplicationBackfillSummary = {
  readonly replicationBackfillId: string;
  readonly destination: ReplicationDestination;
  readonly status: ReplicationBackfillStatus;
  readonly failureCode?: string;
  readonly progress?: ReplicationBackfillProgress;
  readonly startedAt: number;
  readonly endedAt?: number;
};

export const ReplicationBackfillSummary = Schema.Struct({
  replicationBackfillId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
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
}).annotate({ identifier: "ReplicationBackfillSummary" });

export type TargetStorageClass = "STANDARD" | "ARCHIVE";

export const TargetStorageClass = Schema.Literals([
  "STANDARD",
  "ARCHIVE",
]).annotate({ identifier: "TargetStorageClass" });

export type BatchCheckLayerAvailabilityRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly layerDigests: globalThis.ReadonlyArray<string>;
};

export const BatchCheckLayerAvailabilityRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  layerDigests: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type BatchCheckLayerAvailabilityResponse = {
  readonly layers?: globalThis.ReadonlyArray<Layer>;
  readonly failures?: globalThis.ReadonlyArray<LayerFailure>;
};

export const BatchCheckLayerAvailabilityResponse = Schema.Struct({
  layers: Schema.optionalKey(Schema.Array(Layer)),
  failures: Schema.optionalKey(Schema.Array(LayerFailure)),
});

export type InvalidParameterException = { readonly message?: string };

export const InvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RepositoryNotFoundException = { readonly message?: string };

export const RepositoryNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServerException = { readonly message?: string };

export const ServerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchDeleteImageRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageIds: globalThis.ReadonlyArray<ImageIdentifier>;
};

export const BatchDeleteImageRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageIds: Schema.Array(ImageIdentifier)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type BatchDeleteImageResponse = {
  readonly imageIds?: globalThis.ReadonlyArray<ImageIdentifier>;
  readonly failures?: globalThis.ReadonlyArray<ImageFailure>;
};

export const BatchDeleteImageResponse = Schema.Struct({
  imageIds: Schema.optionalKey(
    Schema.Array(ImageIdentifier)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  failures: Schema.optionalKey(Schema.Array(ImageFailure)),
});

export type BatchGetImageRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageIds: globalThis.ReadonlyArray<ImageIdentifier>;
  readonly acceptedMediaTypes?: globalThis.ReadonlyArray<string>;
};

export const BatchGetImageRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageIds: Schema.Array(ImageIdentifier)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  acceptedMediaTypes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type BatchGetImageResponse = {
  readonly images?: globalThis.ReadonlyArray<Image>;
  readonly failures?: globalThis.ReadonlyArray<ImageFailure>;
};

export const BatchGetImageResponse = Schema.Struct({
  images: Schema.optionalKey(Schema.Array(Image)),
  failures: Schema.optionalKey(Schema.Array(ImageFailure)),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnableToGetUpstreamImageException = { readonly message?: string };

export const UnableToGetUpstreamImageException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetRepositoryScanningConfigurationRequest = {
  readonly repositoryNames: globalThis.ReadonlyArray<string>;
};

export const BatchGetRepositoryScanningConfigurationRequest = Schema.Struct({
  repositoryNames: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
});

export type BatchGetRepositoryScanningConfigurationResponse = {
  readonly scanningConfigurations?: globalThis.ReadonlyArray<RepositoryScanningConfiguration>;
  readonly failures?: globalThis.ReadonlyArray<RepositoryScanningConfigurationFailure>;
};

export const BatchGetRepositoryScanningConfigurationResponse = Schema.Struct({
  scanningConfigurations: Schema.optionalKey(
    Schema.Array(RepositoryScanningConfiguration),
  ),
  failures: Schema.optionalKey(
    Schema.Array(RepositoryScanningConfigurationFailure),
  ),
});

export type ValidationException = { readonly message?: string };

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CompleteLayerUploadRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly uploadId: string;
  readonly layerDigests: globalThis.ReadonlyArray<string>;
};

export const CompleteLayerUploadRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  uploadId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  layerDigests: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type CompleteLayerUploadResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly uploadId?: string;
  readonly layerDigest?: string;
};

export const CompleteLayerUploadResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  uploadId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  layerDigest: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$",
      }),
    ),
  ),
});

export type EmptyUploadException = { readonly message?: string };

export const EmptyUploadException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidLayerException = { readonly message?: string };

export const InvalidLayerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsException = {
  readonly message?: string;
  readonly kmsError?: string;
};

export const KmsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  kmsError: Schema.optionalKey(Schema.String),
});

export type LayerAlreadyExistsException = { readonly message?: string };

export const LayerAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LayerPartTooSmallException = { readonly message?: string };

export const LayerPartTooSmallException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UploadNotFoundException = { readonly message?: string };

export const UploadNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreatePullThroughCacheRuleRequest = {
  readonly ecrRepositoryPrefix: string;
  readonly upstreamRegistryUrl: string;
  readonly registryId?: string;
  readonly upstreamRegistry?: UpstreamRegistry;
  readonly credentialArn?: string;
  readonly customRoleArn?: string;
  readonly upstreamRepositoryPrefix?: string;
};

export const CreatePullThroughCacheRuleRequest = Schema.Struct({
  ecrRepositoryPrefix: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      }),
    ),
  upstreamRegistryUrl: Schema.String,
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  upstreamRegistry: Schema.optionalKey(UpstreamRegistry),
  credentialArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(612).annotate({
          expected: "a string with at most 612 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
        }),
      ),
  ),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  upstreamRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
});

export type CreatePullThroughCacheRuleResponse = {
  readonly ecrRepositoryPrefix?: string;
  readonly upstreamRegistryUrl?: string;
  readonly createdAt?: number;
  readonly registryId?: string;
  readonly upstreamRegistry?: UpstreamRegistry;
  readonly credentialArn?: string;
  readonly customRoleArn?: string;
  readonly upstreamRepositoryPrefix?: string;
};

export const CreatePullThroughCacheRuleResponse = Schema.Struct({
  ecrRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  upstreamRegistryUrl: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  upstreamRegistry: Schema.optionalKey(UpstreamRegistry),
  credentialArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(612).annotate({
          expected: "a string with at most 612 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
        }),
      ),
  ),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  upstreamRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
});

export type PullThroughCacheRuleAlreadyExistsException = {
  readonly message?: string;
};

export const PullThroughCacheRuleAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SecretNotFoundException = { readonly message?: string };

export const SecretNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnableToAccessSecretException = { readonly message?: string };

export const UnableToAccessSecretException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnableToDecryptSecretValueException = { readonly message?: string };

export const UnableToDecryptSecretValueException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedUpstreamRegistryException = {
  readonly message?: string;
};

export const UnsupportedUpstreamRegistryException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateRepositoryRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly imageTagMutability?: ImageTagMutability;
  readonly imageTagMutabilityExclusionFilters?: globalThis.ReadonlyArray<ImageTagMutabilityExclusionFilter>;
  readonly imageScanningConfiguration?: ImageScanningConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const CreateRepositoryRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  tags: Schema.optionalKey(Schema.Array(Tag)),
  imageTagMutability: Schema.optionalKey(ImageTagMutability),
  imageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  imageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type CreateRepositoryResponse = { readonly repository?: Repository };

export const CreateRepositoryResponse = Schema.Struct({
  repository: Schema.optionalKey(Repository),
});

export type InvalidTagParameterException = { readonly message?: string };

export const InvalidTagParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RepositoryAlreadyExistsException = { readonly message?: string };

export const RepositoryAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyTagsException = { readonly message?: string };

export const TooManyTagsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateRepositoryCreationTemplateRequest = {
  readonly prefix: string;
  readonly description?: string;
  readonly encryptionConfiguration?: EncryptionConfigurationForRepositoryCreationTemplate;
  readonly resourceTags?: globalThis.ReadonlyArray<Tag>;
  readonly imageTagMutability?: ImageTagMutability;
  readonly imageTagMutabilityExclusionFilters?: globalThis.ReadonlyArray<ImageTagMutabilityExclusionFilter>;
  readonly repositoryPolicy?: string;
  readonly lifecyclePolicy?: string;
  readonly appliedFor: globalThis.ReadonlyArray<RCTAppliedFor>;
  readonly customRoleArn?: string;
};

export const CreateRepositoryCreationTemplateRequest = Schema.Struct({
  prefix: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      }),
    ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  encryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationForRepositoryCreationTemplate,
  ),
  resourceTags: Schema.optionalKey(Schema.Array(Tag)),
  imageTagMutability: Schema.optionalKey(ImageTagMutability),
  imageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  repositoryPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
  lifecyclePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
  appliedFor: Schema.Array(RCTAppliedFor),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type CreateRepositoryCreationTemplateResponse = {
  readonly registryId?: string;
  readonly repositoryCreationTemplate?: RepositoryCreationTemplate;
};

export const CreateRepositoryCreationTemplateResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryCreationTemplate: Schema.optionalKey(RepositoryCreationTemplate),
});

export type TemplateAlreadyExistsException = { readonly message?: string };

export const TemplateAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteLifecyclePolicyRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
};

export const DeleteLifecyclePolicyRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
});

export type DeleteLifecyclePolicyResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly lifecyclePolicyText?: string;
  readonly lastEvaluatedAt?: number;
};

export const DeleteLifecyclePolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  lifecyclePolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(100).annotate({
        expected: "a string with at least 100 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
  lastEvaluatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type LifecyclePolicyNotFoundException = { readonly message?: string };

export const LifecyclePolicyNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeletePullThroughCacheRuleRequest = {
  readonly ecrRepositoryPrefix: string;
  readonly registryId?: string;
};

export const DeletePullThroughCacheRuleRequest = Schema.Struct({
  ecrRepositoryPrefix: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      }),
    ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
});

export type DeletePullThroughCacheRuleResponse = {
  readonly ecrRepositoryPrefix?: string;
  readonly upstreamRegistryUrl?: string;
  readonly createdAt?: number;
  readonly registryId?: string;
  readonly credentialArn?: string;
  readonly customRoleArn?: string;
  readonly upstreamRepositoryPrefix?: string;
};

export const DeletePullThroughCacheRuleResponse = Schema.Struct({
  ecrRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  upstreamRegistryUrl: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  credentialArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(612).annotate({
          expected: "a string with at most 612 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
        }),
      ),
  ),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  upstreamRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
});

export type PullThroughCacheRuleNotFoundException = {
  readonly message?: string;
};

export const PullThroughCacheRuleNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteRegistryPolicyRequest = { readonly [x: string]: never };

export const DeleteRegistryPolicyRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DeleteRegistryPolicyResponse = {
  readonly registryId?: string;
  readonly policyText?: string;
};

export const DeleteRegistryPolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  policyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
});

export type RegistryPolicyNotFoundException = { readonly message?: string };

export const RegistryPolicyNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteRepositoryRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly force?: boolean;
};

export const DeleteRepositoryRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type DeleteRepositoryResponse = { readonly repository?: Repository };

export const DeleteRepositoryResponse = Schema.Struct({
  repository: Schema.optionalKey(Repository),
});

export type RepositoryNotEmptyException = { readonly message?: string };

export const RepositoryNotEmptyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteRepositoryCreationTemplateRequest = {
  readonly prefix: string;
};

export const DeleteRepositoryCreationTemplateRequest = Schema.Struct({
  prefix: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      }),
    ),
});

export type DeleteRepositoryCreationTemplateResponse = {
  readonly registryId?: string;
  readonly repositoryCreationTemplate?: RepositoryCreationTemplate;
};

export const DeleteRepositoryCreationTemplateResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryCreationTemplate: Schema.optionalKey(RepositoryCreationTemplate),
});

export type TemplateNotFoundException = { readonly message?: string };

export const TemplateNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteRepositoryPolicyRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
};

export const DeleteRepositoryPolicyRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
});

export type DeleteRepositoryPolicyResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly policyText?: string;
};

export const DeleteRepositoryPolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  policyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
});

export type RepositoryPolicyNotFoundException = { readonly message?: string };

export const RepositoryPolicyNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteSigningConfigurationRequest = { readonly [x: string]: never };

export const DeleteSigningConfigurationRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DeleteSigningConfigurationResponse = {
  readonly registryId?: string;
  readonly signingConfiguration?: SigningConfiguration;
};

export const DeleteSigningConfigurationResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  signingConfiguration: Schema.optionalKey(SigningConfiguration),
});

export type SigningConfigurationNotFoundException = {
  readonly message?: string;
};

export const SigningConfigurationNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeregisterPullTimeUpdateExclusionRequest = {
  readonly principalArn: string;
};

export const DeregisterPullTimeUpdateExclusionRequest = Schema.Struct({
  principalArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type DeregisterPullTimeUpdateExclusionResponse = {
  readonly principalArn?: string;
};

export const DeregisterPullTimeUpdateExclusionResponse = Schema.Struct({
  principalArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
});

export type ExclusionNotFoundException = { readonly message?: string };

export const ExclusionNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeImageReplicationStatusRequest = {
  readonly repositoryName: string;
  readonly imageId: ImageIdentifier;
  readonly registryId?: string;
};

export const DescribeImageReplicationStatusRequest = Schema.Struct({
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageId: ImageIdentifier,
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
});

export type DescribeImageReplicationStatusResponse = {
  readonly repositoryName?: string;
  readonly imageId?: ImageIdentifier;
  readonly replicationStatuses?: globalThis.ReadonlyArray<ImageReplicationStatus>;
};

export const DescribeImageReplicationStatusResponse = Schema.Struct({
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageId: Schema.optionalKey(ImageIdentifier),
  replicationStatuses: Schema.optionalKey(Schema.Array(ImageReplicationStatus)),
});

export type ImageNotFoundException = { readonly message?: string };

export const ImageNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeImageScanFindingsRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageId: ImageIdentifier;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const DescribeImageScanFindingsRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageId: ImageIdentifier,
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type DescribeImageScanFindingsResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly imageId?: ImageIdentifier;
  readonly imageScanStatus?: ImageScanStatus;
  readonly imageScanFindings?: ImageScanFindings;
  readonly nextToken?: string;
};

export const DescribeImageScanFindingsResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageId: Schema.optionalKey(ImageIdentifier),
  imageScanStatus: Schema.optionalKey(ImageScanStatus),
  imageScanFindings: Schema.optionalKey(ImageScanFindings),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ScanNotFoundException = { readonly message?: string };

export const ScanNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeImageSigningStatusRequest = {
  readonly repositoryName: string;
  readonly imageId: ImageIdentifier;
  readonly registryId?: string;
};

export const DescribeImageSigningStatusRequest = Schema.Struct({
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageId: ImageIdentifier,
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
});

export type DescribeImageSigningStatusResponse = {
  readonly repositoryName?: string;
  readonly imageId?: ImageIdentifier;
  readonly registryId?: string;
  readonly signingStatuses?: globalThis.ReadonlyArray<ImageSigningStatus>;
};

export const DescribeImageSigningStatusResponse = Schema.Struct({
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageId: Schema.optionalKey(ImageIdentifier),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  signingStatuses: Schema.optionalKey(Schema.Array(ImageSigningStatus)),
});

export type DescribeImagesRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageIds?: globalThis.ReadonlyArray<ImageIdentifier>;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly filter?: DescribeImagesFilter;
};

export const DescribeImagesRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageIds: Schema.optionalKey(
    Schema.Array(ImageIdentifier)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  filter: Schema.optionalKey(DescribeImagesFilter),
});

export type DescribeImagesResponse = {
  readonly imageDetails?: globalThis.ReadonlyArray<ImageDetail>;
  readonly nextToken?: string;
};

export const DescribeImagesResponse = Schema.Struct({
  imageDetails: Schema.optionalKey(Schema.Array(ImageDetail)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribePullThroughCacheRulesRequest = {
  readonly registryId?: string;
  readonly ecrRepositoryPrefixes?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const DescribePullThroughCacheRulesRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  ecrRepositoryPrefixes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type DescribePullThroughCacheRulesResponse = {
  readonly pullThroughCacheRules?: globalThis.ReadonlyArray<PullThroughCacheRule>;
  readonly nextToken?: string;
};

export const DescribePullThroughCacheRulesResponse = Schema.Struct({
  pullThroughCacheRules: Schema.optionalKey(Schema.Array(PullThroughCacheRule)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRegistryRequest = { readonly [x: string]: never };

export const DescribeRegistryRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeRegistryResponse = {
  readonly registryId?: string;
  readonly replicationConfiguration?: ReplicationConfiguration;
};

export const DescribeRegistryResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  replicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
});

export type DescribeReplicationBackfillResultsRequest = {
  readonly registryId?: string;
  readonly replicationBackfillId: string;
  readonly resultStatusFilter?: ReplicationBackfillResultStatus;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeReplicationBackfillResultsRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  replicationBackfillId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  resultStatusFilter: Schema.optionalKey(ReplicationBackfillResultStatus),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeReplicationBackfillResultsResponse = {
  readonly registryId?: string;
  readonly replicationBackfillId?: string;
  readonly destination?: ReplicationDestination;
  readonly status?: ReplicationBackfillStatus;
  readonly failureCode?: string;
  readonly progress?: ReplicationBackfillProgress;
  readonly results?: globalThis.ReadonlyArray<ReplicationBackfillResult>;
  readonly startedAt?: number;
  readonly endedAt?: number;
  readonly nextToken?: string;
};

export const DescribeReplicationBackfillResultsResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  replicationBackfillId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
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
});

export type ReplicationBackfillNotFoundException = {
  readonly message?: string;
};

export const ReplicationBackfillNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeRepositoriesRequest = {
  readonly registryId?: string;
  readonly repositoryNames?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const DescribeRepositoriesRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type DescribeRepositoriesResponse = {
  readonly repositories?: globalThis.ReadonlyArray<Repository>;
  readonly nextToken?: string;
};

export const DescribeRepositoriesResponse = Schema.Struct({
  repositories: Schema.optionalKey(Schema.Array(Repository)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRepositoryCreationTemplatesRequest = {
  readonly prefixes?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const DescribeRepositoryCreationTemplatesRequest = Schema.Struct({
  prefixes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          }),
        ),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type DescribeRepositoryCreationTemplatesResponse = {
  readonly registryId?: string;
  readonly repositoryCreationTemplates?: globalThis.ReadonlyArray<RepositoryCreationTemplate>;
  readonly nextToken?: string;
};

export const DescribeRepositoryCreationTemplatesResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryCreationTemplates: Schema.optionalKey(
    Schema.Array(RepositoryCreationTemplate),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type GetAccountSettingRequest = { readonly name: string };

export const GetAccountSettingRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetAccountSettingResponse = {
  readonly name?: string;
  readonly value?: string;
};

export const GetAccountSettingResponse = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type GetAuthorizationTokenRequest = {
  readonly registryIds?: globalThis.ReadonlyArray<string>;
};

export const GetAuthorizationTokenRequest = Schema.Struct({
  registryIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type GetAuthorizationTokenResponse = {
  readonly authorizationData?: globalThis.ReadonlyArray<AuthorizationData>;
};

export const GetAuthorizationTokenResponse = Schema.Struct({
  authorizationData: Schema.optionalKey(Schema.Array(AuthorizationData)),
});

export type GetDownloadUrlForLayerRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly layerDigest: string;
};

export const GetDownloadUrlForLayerRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  layerDigest: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$",
    }),
  ),
});

export type GetDownloadUrlForLayerResponse = {
  readonly downloadUrl?: string;
  readonly layerDigest?: string;
};

export const GetDownloadUrlForLayerResponse = Schema.Struct({
  downloadUrl: Schema.optionalKey(Schema.String),
  layerDigest: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9-_+.]+:[a-fA-F0-9]+$",
      }),
    ),
  ),
});

export type LayerInaccessibleException = { readonly message?: string };

export const LayerInaccessibleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LayersNotFoundException = { readonly message?: string };

export const LayersNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnableToGetUpstreamLayerException = { readonly message?: string };

export const UnableToGetUpstreamLayerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetLifecyclePolicyRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
};

export const GetLifecyclePolicyRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
});

export type GetLifecyclePolicyResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly lifecyclePolicyText?: string;
  readonly lastEvaluatedAt?: number;
};

export const GetLifecyclePolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  lifecyclePolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(100).annotate({
        expected: "a string with at least 100 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
  lastEvaluatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetLifecyclePolicyPreviewRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageIds?: globalThis.ReadonlyArray<ImageIdentifier>;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly filter?: LifecyclePolicyPreviewFilter;
};

export const GetLifecyclePolicyPreviewRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageIds: Schema.optionalKey(
    Schema.Array(ImageIdentifier)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  filter: Schema.optionalKey(LifecyclePolicyPreviewFilter),
});

export type GetLifecyclePolicyPreviewResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly lifecyclePolicyText?: string;
  readonly status?: LifecyclePolicyPreviewStatus;
  readonly nextToken?: string;
  readonly previewResults?: globalThis.ReadonlyArray<LifecyclePolicyPreviewResult>;
  readonly summary?: LifecyclePolicyPreviewSummary;
};

export const GetLifecyclePolicyPreviewResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  lifecyclePolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(100).annotate({
        expected: "a string with at least 100 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
  status: Schema.optionalKey(LifecyclePolicyPreviewStatus),
  nextToken: Schema.optionalKey(Schema.String),
  previewResults: Schema.optionalKey(
    Schema.Array(LifecyclePolicyPreviewResult),
  ),
  summary: Schema.optionalKey(LifecyclePolicyPreviewSummary),
});

export type LifecyclePolicyPreviewNotFoundException = {
  readonly message?: string;
};

export const LifecyclePolicyPreviewNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetRegistryPolicyRequest = { readonly [x: string]: never };

export const GetRegistryPolicyRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetRegistryPolicyResponse = {
  readonly registryId?: string;
  readonly policyText?: string;
};

export const GetRegistryPolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  policyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
});

export type GetRegistryScanningConfigurationRequest = {
  readonly [x: string]: never;
};

export const GetRegistryScanningConfigurationRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetRegistryScanningConfigurationResponse = {
  readonly registryId?: string;
  readonly scanningConfiguration?: RegistryScanningConfiguration;
};

export const GetRegistryScanningConfigurationResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  scanningConfiguration: Schema.optionalKey(RegistryScanningConfiguration),
});

export type GetRepositoryPolicyRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
};

export const GetRepositoryPolicyRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
});

export type GetRepositoryPolicyResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly policyText?: string;
};

export const GetRepositoryPolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  policyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
});

export type GetSigningConfigurationRequest = { readonly [x: string]: never };

export const GetSigningConfigurationRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetSigningConfigurationResponse = {
  readonly registryId?: string;
  readonly signingConfiguration?: SigningConfiguration;
};

export const GetSigningConfigurationResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  signingConfiguration: Schema.optionalKey(SigningConfiguration),
});

export type InitiateLayerUploadRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
};

export const InitiateLayerUploadRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
});

export type InitiateLayerUploadResponse = {
  readonly uploadId?: string;
  readonly partSize?: number;
};

export const InitiateLayerUploadResponse = Schema.Struct({
  uploadId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  partSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type ListImageReferrersRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly subjectId: SubjectIdentifier;
  readonly filter?: ListImageReferrersFilter;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListImageReferrersRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  subjectId: SubjectIdentifier,
  filter: Schema.optionalKey(ListImageReferrersFilter),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListImageReferrersResponse = {
  readonly referrers?: globalThis.ReadonlyArray<ImageReferrer>;
  readonly nextToken?: string;
};

export const ListImageReferrersResponse = Schema.Struct({
  referrers: Schema.optionalKey(Schema.Array(ImageReferrer)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type UnableToListUpstreamImageReferrersException = {
  readonly message?: string;
};

export const UnableToListUpstreamImageReferrersException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListImagesRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
  readonly filter?: ListImagesFilter;
};

export const ListImagesRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  nextToken: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  filter: Schema.optionalKey(ListImagesFilter),
});

export type ListImagesResponse = {
  readonly imageIds?: globalThis.ReadonlyArray<ImageIdentifier>;
  readonly nextToken?: string;
};

export const ListImagesResponse = Schema.Struct({
  imageIds: Schema.optionalKey(
    Schema.Array(ImageIdentifier)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListPullTimeUpdateExclusionsRequest = {
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListPullTimeUpdateExclusionsRequest = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListPullTimeUpdateExclusionsResponse = {
  readonly pullTimeUpdateExclusions?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListPullTimeUpdateExclusionsResponse = Schema.Struct({
  pullTimeUpdateExclusions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListReplicationBackfillsRequest = {
  readonly registryId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListReplicationBackfillsRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListReplicationBackfillsResponse = {
  readonly registryId?: string;
  readonly backfills?: globalThis.ReadonlyArray<ReplicationBackfillSummary>;
  readonly nextToken?: string;
};

export const ListReplicationBackfillsResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  backfills: Schema.optionalKey(Schema.Array(ReplicationBackfillSummary)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceRequest = { readonly resourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
});

export type ListTagsForResourceResponse = {
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = Schema.Struct({
  tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type PutAccountSettingRequest = {
  readonly name: string;
  readonly value: string;
};

export const PutAccountSettingRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  value: Schema.String,
});

export type PutAccountSettingResponse = {
  readonly name?: string;
  readonly value?: string;
};

export const PutAccountSettingResponse = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  value: Schema.optionalKey(Schema.String),
});

export type PutImageRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageManifest: string;
  readonly imageManifestMediaType?: string;
  readonly imageTag?: string;
  readonly imageDigest?: string;
};

export const PutImageRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageManifest: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(4194304).annotate({
      expected: "a string with at most 4194304 code points",
    }),
  ),
  imageManifestMediaType: Schema.optionalKey(Schema.String),
  imageTag: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  imageDigest: Schema.optionalKey(Schema.String),
});

export type PutImageResponse = { readonly image?: Image };

export const PutImageResponse = Schema.Struct({
  image: Schema.optionalKey(Image),
});

export type ImageAlreadyExistsException = { readonly message?: string };

export const ImageAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ImageDigestDoesNotMatchException = { readonly message?: string };

export const ImageDigestDoesNotMatchException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ImageTagAlreadyExistsException = { readonly message?: string };

export const ImageTagAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ReferencedImagesNotFoundException = { readonly message?: string };

export const ReferencedImagesNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutImageScanningConfigurationRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageScanningConfiguration: ImageScanningConfiguration;
};

export const PutImageScanningConfigurationRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageScanningConfiguration: ImageScanningConfiguration,
});

export type PutImageScanningConfigurationResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly imageScanningConfiguration?: ImageScanningConfiguration;
};

export const PutImageScanningConfigurationResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageScanningConfiguration: Schema.optionalKey(ImageScanningConfiguration),
});

export type PutImageTagMutabilityRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageTagMutability: ImageTagMutability;
  readonly imageTagMutabilityExclusionFilters?: globalThis.ReadonlyArray<ImageTagMutabilityExclusionFilter>;
};

export const PutImageTagMutabilityRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageTagMutability: ImageTagMutability,
  imageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
});

export type PutImageTagMutabilityResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly imageTagMutability?: ImageTagMutability;
  readonly imageTagMutabilityExclusionFilters?: globalThis.ReadonlyArray<ImageTagMutabilityExclusionFilter>;
};

export const PutImageTagMutabilityResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageTagMutability: Schema.optionalKey(ImageTagMutability),
  imageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
});

export type PutLifecyclePolicyRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly lifecyclePolicyText: string;
};

export const PutLifecyclePolicyRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  lifecyclePolicyText: Schema.String.check(
    Schema.isMinCodePoints(100).annotate({
      expected: "a string with at least 100 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(30720).annotate({
      expected: "a string with at most 30720 code points",
    }),
  ),
});

export type PutLifecyclePolicyResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly lifecyclePolicyText?: string;
};

export const PutLifecyclePolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  lifecyclePolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(100).annotate({
        expected: "a string with at least 100 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
});

export type PutRegistryPolicyRequest = { readonly policyText: string };

export const PutRegistryPolicyRequest = Schema.Struct({
  policyText: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10240).annotate({
      expected: "a string with at most 10240 code points",
    }),
  ),
});

export type PutRegistryPolicyResponse = {
  readonly registryId?: string;
  readonly policyText?: string;
};

export const PutRegistryPolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  policyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
});

export type PutRegistryScanningConfigurationRequest = {
  readonly scanType?: ScanType;
  readonly rules?: globalThis.ReadonlyArray<RegistryScanningRule>;
};

export const PutRegistryScanningConfigurationRequest = Schema.Struct({
  scanType: Schema.optionalKey(ScanType),
  rules: Schema.optionalKey(
    Schema.Array(RegistryScanningRule)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
});

export type PutRegistryScanningConfigurationResponse = {
  readonly registryScanningConfiguration?: RegistryScanningConfiguration;
};

export const PutRegistryScanningConfigurationResponse = Schema.Struct({
  registryScanningConfiguration: Schema.optionalKey(
    RegistryScanningConfiguration,
  ),
});

export type BlockedByOrganizationPolicyException = {
  readonly message?: string;
};

export const BlockedByOrganizationPolicyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutReplicationConfigurationRequest = {
  readonly replicationConfiguration: ReplicationConfiguration;
};

export const PutReplicationConfigurationRequest = Schema.Struct({
  replicationConfiguration: ReplicationConfiguration,
});

export type PutReplicationConfigurationResponse = {
  readonly replicationConfiguration?: ReplicationConfiguration;
};

export const PutReplicationConfigurationResponse = Schema.Struct({
  replicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
});

export type PutSigningConfigurationRequest = {
  readonly signingConfiguration: SigningConfiguration;
};

export const PutSigningConfigurationRequest = Schema.Struct({
  signingConfiguration: SigningConfiguration,
});

export type PutSigningConfigurationResponse = {
  readonly signingConfiguration?: SigningConfiguration;
};

export const PutSigningConfigurationResponse = Schema.Struct({
  signingConfiguration: Schema.optionalKey(SigningConfiguration),
});

export type RegisterPullTimeUpdateExclusionRequest = {
  readonly principalArn: string;
};

export const RegisterPullTimeUpdateExclusionRequest = Schema.Struct({
  principalArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      }),
    ),
});

export type RegisterPullTimeUpdateExclusionResponse = {
  readonly principalArn?: string;
  readonly createdAt?: number;
};

export const RegisterPullTimeUpdateExclusionResponse = Schema.Struct({
  principalArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
        }),
      ),
  ),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ExclusionAlreadyExistsException = { readonly message?: string };

export const ExclusionAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SetRepositoryPolicyRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly policyText: string;
  readonly force?: boolean;
};

export const SetRepositoryPolicyRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  policyText: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10240).annotate({
      expected: "a string with at most 10240 code points",
    }),
  ),
  force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type SetRepositoryPolicyResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly policyText?: string;
};

export const SetRepositoryPolicyResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  policyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
});

export type StartImageScanRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageId: ImageIdentifier;
};

export const StartImageScanRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageId: ImageIdentifier,
});

export type StartImageScanResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly imageId?: ImageIdentifier;
  readonly imageScanStatus?: ImageScanStatus;
};

export const StartImageScanResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageId: Schema.optionalKey(ImageIdentifier),
  imageScanStatus: Schema.optionalKey(ImageScanStatus),
});

export type ImageArchivedException = { readonly message?: string };

export const ImageArchivedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedImageTypeException = { readonly message?: string };

export const UnsupportedImageTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartLifecyclePolicyPreviewRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly lifecyclePolicyText?: string;
};

export const StartLifecyclePolicyPreviewRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  lifecyclePolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(100).annotate({
        expected: "a string with at least 100 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
});

export type StartLifecyclePolicyPreviewResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly lifecyclePolicyText?: string;
  readonly status?: LifecyclePolicyPreviewStatus;
};

export const StartLifecyclePolicyPreviewResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  lifecyclePolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(100).annotate({
        expected: "a string with at least 100 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
  status: Schema.optionalKey(LifecyclePolicyPreviewStatus),
});

export type LifecyclePolicyPreviewInProgressException = {
  readonly message?: string;
};

export const LifecyclePolicyPreviewInProgressException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartReplicationBackfillRequest = {
  readonly registryId?: string;
  readonly destination: ReplicationDestination;
};

export const StartReplicationBackfillRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  destination: ReplicationDestination,
});

export type StartReplicationBackfillResponse = {
  readonly replicationBackfillId?: string;
  readonly registryId?: string;
  readonly destination?: ReplicationDestination;
  readonly status?: ReplicationBackfillStatus;
  readonly startedAt?: number;
};

export const StartReplicationBackfillResponse = Schema.Struct({
  replicationBackfillId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  destination: Schema.optionalKey(ReplicationDestination),
  status: Schema.optionalKey(ReplicationBackfillStatus),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ReplicationBackfillInProgressException = {
  readonly message?: string;
};

export const ReplicationBackfillInProgressException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StopReplicationBackfillRequest = {
  readonly registryId?: string;
  readonly replicationBackfillId: string;
};

export const StopReplicationBackfillRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  replicationBackfillId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
});

export type StopReplicationBackfillResponse = {
  readonly registryId?: string;
  readonly replicationBackfillId?: string;
  readonly destination?: ReplicationDestination;
  readonly status?: ReplicationBackfillStatus;
  readonly startedAt?: number;
};

export const StopReplicationBackfillResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  replicationBackfillId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  destination: Schema.optionalKey(ReplicationDestination),
  status: Schema.optionalKey(ReplicationBackfillStatus),
  startedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type ReplicationBackfillInvalidStatusException = {
  readonly message?: string;
};

export const ReplicationBackfillInvalidStatusException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tags: Schema.Array(Tag),
});

export type UntagResourceRequest = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tagKeys: Schema.Array(Schema.String),
});

export type UpdateImageStorageClassRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly imageId: ImageIdentifier;
  readonly targetStorageClass: TargetStorageClass;
};

export const UpdateImageStorageClassRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  imageId: ImageIdentifier,
  targetStorageClass: TargetStorageClass,
});

export type UpdateImageStorageClassResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly imageId?: ImageIdentifier;
  readonly imageStatus?: ImageStatus;
};

export const UpdateImageStorageClassResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  imageId: Schema.optionalKey(ImageIdentifier),
  imageStatus: Schema.optionalKey(ImageStatus),
});

export type ImageStorageClassUpdateNotSupportedException = {
  readonly message?: string;
};

export const ImageStorageClassUpdateNotSupportedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdatePullThroughCacheRuleRequest = {
  readonly registryId?: string;
  readonly ecrRepositoryPrefix: string;
  readonly credentialArn?: string;
  readonly customRoleArn?: string;
};

export const UpdatePullThroughCacheRuleRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  ecrRepositoryPrefix: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      }),
    ),
  credentialArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(612).annotate({
          expected: "a string with at most 612 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
        }),
      ),
  ),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type UpdatePullThroughCacheRuleResponse = {
  readonly ecrRepositoryPrefix?: string;
  readonly registryId?: string;
  readonly updatedAt?: number;
  readonly credentialArn?: string;
  readonly customRoleArn?: string;
  readonly upstreamRepositoryPrefix?: string;
};

export const UpdatePullThroughCacheRuleResponse = Schema.Struct({
  ecrRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  credentialArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(612).annotate({
          expected: "a string with at most 612 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
        }),
      ),
  ),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  upstreamRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
});

export type UpdateRepositoryCreationTemplateRequest = {
  readonly prefix: string;
  readonly description?: string;
  readonly encryptionConfiguration?: EncryptionConfigurationForRepositoryCreationTemplate;
  readonly resourceTags?: globalThis.ReadonlyArray<Tag>;
  readonly imageTagMutability?: ImageTagMutability;
  readonly imageTagMutabilityExclusionFilters?: globalThis.ReadonlyArray<ImageTagMutabilityExclusionFilter>;
  readonly repositoryPolicy?: string;
  readonly lifecyclePolicy?: string;
  readonly appliedFor?: globalThis.ReadonlyArray<RCTAppliedFor>;
  readonly customRoleArn?: string;
};

export const UpdateRepositoryCreationTemplateRequest = Schema.Struct({
  prefix: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      }),
    ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  encryptionConfiguration: Schema.optionalKey(
    EncryptionConfigurationForRepositoryCreationTemplate,
  ),
  resourceTags: Schema.optionalKey(Schema.Array(Tag)),
  imageTagMutability: Schema.optionalKey(ImageTagMutability),
  imageTagMutabilityExclusionFilters: Schema.optionalKey(
    Schema.Array(ImageTagMutabilityExclusionFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  repositoryPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    ),
  ),
  lifecyclePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30720).annotate({
        expected: "a string with at most 30720 code points",
      }),
    ),
  ),
  appliedFor: Schema.optionalKey(Schema.Array(RCTAppliedFor)),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type UpdateRepositoryCreationTemplateResponse = {
  readonly registryId?: string;
  readonly repositoryCreationTemplate?: RepositoryCreationTemplate;
};

export const UpdateRepositoryCreationTemplateResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryCreationTemplate: Schema.optionalKey(RepositoryCreationTemplate),
});

export type UploadLayerPartRequest = {
  readonly registryId?: string;
  readonly repositoryName: string;
  readonly uploadId: string;
  readonly partFirstByte: number;
  readonly partLastByte: number;
  readonly layerPartBlob: string;
};

export const UploadLayerPartRequest = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
      }),
    ),
  uploadId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    }),
  ),
  partFirstByte: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  partLastByte: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  layerPartBlob: Schema.String.annotate({ contentEncoding: "byte" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(20971520).annotate({
        expected: "a string with at most 20971520 code points",
      }),
    ),
});

export type UploadLayerPartResponse = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly uploadId?: string;
  readonly lastByteReceived?: number;
};

export const UploadLayerPartResponse = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  uploadId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  lastByteReceived: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type InvalidLayerPartException = {
  readonly registryId?: string;
  readonly repositoryName?: string;
  readonly uploadId?: string;
  readonly lastValidByteReceived?: number;
  readonly message?: string;
};

export const InvalidLayerPartException = Schema.Struct({
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  repositoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*$",
        }),
      ),
  ),
  uploadId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  lastValidByteReceived: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  message: Schema.optionalKey(Schema.String),
});

export type ValidatePullThroughCacheRuleRequest = {
  readonly ecrRepositoryPrefix: string;
  readonly registryId?: string;
};

export const ValidatePullThroughCacheRuleRequest = Schema.Struct({
  ecrRepositoryPrefix: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
      }),
    ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
});

export type ValidatePullThroughCacheRuleResponse = {
  readonly ecrRepositoryPrefix?: string;
  readonly registryId?: string;
  readonly upstreamRegistryUrl?: string;
  readonly credentialArn?: string;
  readonly customRoleArn?: string;
  readonly upstreamRepositoryPrefix?: string;
  readonly isValid?: boolean;
  readonly failure?: string;
};

export const ValidatePullThroughCacheRuleResponse = Schema.Struct({
  ecrRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  registryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  upstreamRegistryUrl: Schema.optionalKey(Schema.String),
  credentialArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(50).annotate({
        expected: "a string with at least 50 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(612).annotate({
          expected: "a string with at most 612 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-\\w+)*:secretsmanager:[a-zA-Z0-9-:]+:secret:ecr-pullthroughcache\\/[a-zA-Z0-9\\/_+=.@-]+$",
        }),
      ),
  ),
  customRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  upstreamRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*(\\/[a-z0-9]+((\\.|_|__|-+)[a-z0-9]+)*)*\\/?|ROOT)$",
        }),
      ),
  ),
  isValid: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  failure: Schema.optionalKey(Schema.String),
});
