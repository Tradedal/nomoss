// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]{2,}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{10}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

export const AddProfilePermissionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      profileVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_2,
          ),
        ),
      ),
      action: Schema_String,
      principal: Schema_String,
      revisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      statementId: Schema_String,
    }),
);

export type AddProfilePermissionRequest =
  typeof AddProfilePermissionRequest.Type;

export const AddProfilePermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      revisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AddProfilePermissionResponseContent =
  typeof AddProfilePermissionResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServiceErrorException = AccessDeniedException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceLimitExceededException = AccessDeniedException;

export type ServiceLimitExceededException =
  typeof ServiceLimitExceededException.Type;

export const TooManyRequestsException = AccessDeniedException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CancelSigningProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type CancelSigningProfileRequest =
  typeof CancelSigningProfileRequest.Type;

export const DescribeSigningJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String,
  }),
);

export type DescribeSigningJobRequest = typeof DescribeSigningJobRequest.Type;

export const GetRevocationStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signatureTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    platformId: Schema_String,
    profileVersionArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    jobArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    certificateHashes: Schema_Array(Schema_String),
  }),
);

export type GetRevocationStatusRequest = typeof GetRevocationStatusRequest.Type;

export const GetRevocationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      revokedEntities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GetRevocationStatusResponseContent =
  typeof GetRevocationStatusResponseContent.Type;

export const GetSigningPlatformRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    platformId: Schema_String,
  }),
);

export type GetSigningPlatformRequest = typeof GetSigningPlatformRequest.Type;

export const GetSigningProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    profileOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type GetSigningProfileRequest = typeof GetSigningProfileRequest.Type;

export const ListProfilePermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListProfilePermissionsRequest =
  typeof ListProfilePermissionsRequest.Type;

export const ListSigningPlatformsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      category: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      partner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      target: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSigningPlatformsRequest =
  typeof ListSigningPlatformsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const NotFoundException = AccessDeniedException;

export type NotFoundException = typeof NotFoundException.Type;

export const PutSigningProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      profileVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_2,
          ),
        ),
      ),
      profileVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type PutSigningProfileResponseContent =
  typeof PutSigningProfileResponseContent.Type;

export const RemoveProfilePermissionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      revisionId: Schema_String,
      statementId: Schema_String,
    }),
);

export type RemoveProfilePermissionRequest =
  typeof RemoveProfilePermissionRequest.Type;

export const RemoveProfilePermissionResponseContent =
  AddProfilePermissionResponseContent;

export type RemoveProfilePermissionResponseContent =
  typeof RemoveProfilePermissionResponseContent.Type;

export const RevokeSignatureRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String,
    jobOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
    reason: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }),
);

export type RevokeSignatureRequest = typeof RevokeSignatureRequest.Type;

export const RevokeSigningProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      profileVersion: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(10),
        schemaPattern_2,
      ),
      reason: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      effectiveTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type RevokeSigningProfileRequest =
  typeof RevokeSigningProfileRequest.Type;

export const SignPayloadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    profileOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
    payload: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    payloadFormat: Schema_String,
  }),
);

export type SignPayloadRequest = typeof SignPayloadRequest.Type;

export const StartSigningJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type StartSigningJobResponseContent =
  typeof StartSigningJobResponseContent.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const SigningMaterial = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_String,
  }).annotate({ identifier: "SigningMaterial" }),
);

export type SigningMaterial = typeof SigningMaterial.Type;

export const SigningParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SigningParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SigningParameters = typeof SigningParameters.Type;

export const SigningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SigningStatus" }),
);

export type SigningStatus = typeof SigningStatus.Type;

export const SigningJobRevocationRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    revokedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    revokedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SigningJobRevocationRecord" }),
);

export type SigningJobRevocationRecord = typeof SigningJobRevocationRecord.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const SigningProfileRevocationRecord = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      revocationEffectiveFrom: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      revokedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      revokedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SigningProfileRevocationRecord" }),
);

export type SigningProfileRevocationRecord =
  typeof SigningProfileRevocationRecord.Type;

export const SigningProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SigningProfileStatus" }),
);

export type SigningProfileStatus = typeof SigningProfileStatus.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principal: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statementId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    profileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Metadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metadata = typeof Metadata.Type;

export const S3Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String,
    key: Schema_String,
    version: Schema_String,
  }).annotate({ identifier: "S3Source" }),
);

export type S3Source = typeof S3Source.Type;

export const ImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageFormat" }),
);

export type ImageFormat = typeof ImageFormat.Type;

export const S3SignedObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3SignedObject" }),
);

export type S3SignedObject = typeof S3SignedObject.Type;

export const ValidityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidityType" }),
);

export type ValidityType = typeof ValidityType.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const EncryptionAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionAlgorithm" }),
);

export type EncryptionAlgorithm = typeof EncryptionAlgorithm.Type;

export const HashAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HashAlgorithm" }),
);

export type HashAlgorithm = typeof HashAlgorithm.Type;

export const ListSigningJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(SigningStatus)),
    platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    requestedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isRevoked: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    signatureExpiresBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    signatureExpiresAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    jobInvoker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ListSigningJobsRequest = typeof ListSigningJobsRequest.Type;

export const ListSigningProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    includeCanceled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statuses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SigningProfileStatus)),
    ),
  }),
);

export type ListSigningProfilesRequest = typeof ListSigningProfilesRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListProfilePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      revisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policySizeBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProfilePermissionsResponseContent =
  typeof ListProfilePermissionsResponseContent.Type;

export const SignPayloadResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    signature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SignPayloadResponseContent = typeof SignPayloadResponseContent.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(optionalRestJsonMember(S3Source)),
  }).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const SigningImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    supportedFormats: Schema_Array(ImageFormat),
    defaultFormat: ImageFormat,
  }).annotate({ identifier: "SigningImageFormat" }),
);

export type SigningImageFormat = typeof SigningImageFormat.Type;

export const SignedObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(optionalRestJsonMember(S3SignedObject)),
  }).annotate({ identifier: "SignedObject" }),
);

export type SignedObject = typeof SignedObject.Type;

export const SignatureValidityPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ValidityType)),
  }).annotate({ identifier: "SignatureValidityPeriod" }),
);

export type SignatureValidityPeriod = typeof SignatureValidityPeriod.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(optionalRestJsonMember(S3Destination)),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const EncryptionAlgorithmOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedValues: Schema_Array(EncryptionAlgorithm),
    defaultValue: EncryptionAlgorithm,
  }).annotate({ identifier: "EncryptionAlgorithmOptions" }),
);

export type EncryptionAlgorithmOptions = typeof EncryptionAlgorithmOptions.Type;

export const SigningConfigurationOverrides = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      encryptionAlgorithm: Schema_optionalKey(
        optionalRestJsonMember(EncryptionAlgorithm),
      ),
      hashAlgorithm: Schema_optionalKey(optionalRestJsonMember(HashAlgorithm)),
    }).annotate({ identifier: "SigningConfigurationOverrides" }),
);

export type SigningConfigurationOverrides =
  typeof SigningConfigurationOverrides.Type;

export const HashAlgorithmOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedValues: Schema_Array(HashAlgorithm),
    defaultValue: HashAlgorithm,
  }).annotate({ identifier: "HashAlgorithmOptions" }),
);

export type HashAlgorithmOptions = typeof HashAlgorithmOptions.Type;

export const SigningJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
    signedObject: Schema_optionalKey(optionalRestJsonMember(SignedObject)),
    signingMaterial: Schema_optionalKey(
      optionalRestJsonMember(SigningMaterial),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SigningStatus)),
    isRevoked: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    profileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    profileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_2,
        ),
      ),
    ),
    platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    platformDisplayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    signatureExpiresAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    jobOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
    jobInvoker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "SigningJob" }),
);

export type SigningJob = typeof SigningJob.Type;

export const SigningProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    profileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_2,
        ),
      ),
    ),
    profileVersionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    signingMaterial: Schema_optionalKey(
      optionalRestJsonMember(SigningMaterial),
    ),
    signatureValidityPeriod: Schema_optionalKey(
      optionalRestJsonMember(SignatureValidityPeriod),
    ),
    platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    platformDisplayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    signingParameters: Schema_optionalKey(
      optionalRestJsonMember(SigningParameters),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SigningProfileStatus)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "SigningProfile" }),
);

export type SigningProfile = typeof SigningProfile.Type;

export const StartSigningJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Source,
    destination: Destination,
    profileName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientRequestToken: Schema_String,
    profileOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartSigningJobRequest = typeof StartSigningJobRequest.Type;

export const SigningPlatformOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SigningConfigurationOverrides),
    ),
    signingImageFormat: Schema_optionalKey(optionalRestJsonMember(ImageFormat)),
  }).annotate({ identifier: "SigningPlatformOverrides" }),
);

export type SigningPlatformOverrides = typeof SigningPlatformOverrides.Type;

export const SigningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionAlgorithmOptions: EncryptionAlgorithmOptions,
    hashAlgorithmOptions: HashAlgorithmOptions,
  }).annotate({ identifier: "SigningConfiguration" }),
);

export type SigningConfiguration = typeof SigningConfiguration.Type;

export const ListSigningJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SigningJob)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSigningJobsResponseContent =
  typeof ListSigningJobsResponseContent.Type;

export const ListSigningProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profiles: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SigningProfile)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSigningProfilesResponseContent =
  typeof ListSigningProfilesResponseContent.Type;

export const DescribeSigningJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      source: Schema_optionalKey(optionalRestJsonMember(Source)),
      signingMaterial: Schema_optionalKey(
        optionalRestJsonMember(SigningMaterial),
      ),
      platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      platformDisplayName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      profileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      profileVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_2,
          ),
        ),
      ),
      overrides: Schema_optionalKey(
        optionalRestJsonMember(SigningPlatformOverrides),
      ),
      signingParameters: Schema_optionalKey(
        optionalRestJsonMember(SigningParameters),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      signatureExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      requestedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(SigningStatus)),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      revocationRecord: Schema_optionalKey(
        optionalRestJsonMember(SigningJobRevocationRecord),
      ),
      signedObject: Schema_optionalKey(optionalRestJsonMember(SignedObject)),
      jobOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      jobInvoker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type DescribeSigningJobResponseContent =
  typeof DescribeSigningJobResponseContent.Type;

export const GetSigningProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      profileVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_2,
          ),
        ),
      ),
      profileVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      revocationRecord: Schema_optionalKey(
        optionalRestJsonMember(SigningProfileRevocationRecord),
      ),
      signingMaterial: Schema_optionalKey(
        optionalRestJsonMember(SigningMaterial),
      ),
      platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      platformDisplayName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      signatureValidityPeriod: Schema_optionalKey(
        optionalRestJsonMember(SignatureValidityPeriod),
      ),
      overrides: Schema_optionalKey(
        optionalRestJsonMember(SigningPlatformOverrides),
      ),
      signingParameters: Schema_optionalKey(
        optionalRestJsonMember(SigningParameters),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(SigningProfileStatus)),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetSigningProfileResponseContent =
  typeof GetSigningProfileResponseContent.Type;

export const PutSigningProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    signingMaterial: Schema_optionalKey(
      optionalRestJsonMember(SigningMaterial),
    ),
    signatureValidityPeriod: Schema_optionalKey(
      optionalRestJsonMember(SignatureValidityPeriod),
    ),
    platformId: Schema_String,
    overrides: Schema_optionalKey(
      optionalRestJsonMember(SigningPlatformOverrides),
    ),
    signingParameters: Schema_optionalKey(
      optionalRestJsonMember(SigningParameters),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type PutSigningProfileRequest = typeof PutSigningProfileRequest.Type;

export const GetSigningPlatformResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      partner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      target: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      category: Schema_optionalKey(optionalRestJsonMember(Category)),
      signingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SigningConfiguration),
      ),
      signingImageFormat: Schema_optionalKey(
        optionalRestJsonMember(SigningImageFormat),
      ),
      maxSizeInMB: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      revocationSupported: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type GetSigningPlatformResponseContent =
  typeof GetSigningPlatformResponseContent.Type;

export const SigningPlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    platformId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    partner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    target: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    category: Schema_optionalKey(optionalRestJsonMember(Category)),
    signingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SigningConfiguration),
    ),
    signingImageFormat: Schema_optionalKey(
      optionalRestJsonMember(SigningImageFormat),
    ),
    maxSizeInMB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    revocationSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SigningPlatform" }),
);

export type SigningPlatform = typeof SigningPlatform.Type;

export const ListSigningPlatformsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      platforms: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SigningPlatform)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSigningPlatformsResponseContent =
  typeof ListSigningPlatformsResponseContent.Type;
