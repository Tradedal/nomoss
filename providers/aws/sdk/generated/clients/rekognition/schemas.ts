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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.\\-:]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/version\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/dataset\\/(train|test)\\/[0-9]+$)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_. ()':,;?]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:streamprocessor\\/.+$)$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Fa-f]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.\\-:+=\\/]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{1,}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\{.*\\}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(^arn:aws:sns:.*:\\w{12}:.+$)$", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9])*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(0|[1-9]\\d{0,2})\\.(0|[1-9]\\d{0,2})\\.(0|[1-9]\\d{0,2})$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9\\.]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:([a-z\\d-]+):kinesisvideo:([a-z\\d-]+):\\d{12}:.+$)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:([a-z\\d-]+):kinesis:([a-z\\d-]+):\\d{12}:.+$)$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9\u00E0\u00E2\u00E8\u00E7\u00F1\u00F3'-_(). ]*$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    Code: Schema_optionalKey(Schema_String),
    Logref: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const IdempotentParameterMismatchException = AccessDeniedException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const InvalidParameterException = AccessDeniedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ProvisionedThroughputExceededException = AccessDeniedException;

export type ProvisionedThroughputExceededException =
  typeof ProvisionedThroughputExceededException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const InternalServerError = AccessDeniedException;

export type InternalServerError = typeof InternalServerError.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ImageTooLargeException = AccessDeniedException;

export type ImageTooLargeException = typeof ImageTooLargeException.Type;

export const InvalidImageFormatException = AccessDeniedException;

export type InvalidImageFormatException =
  typeof InvalidImageFormatException.Type;

export const InvalidS3ObjectException = AccessDeniedException;

export type InvalidS3ObjectException = typeof InvalidS3ObjectException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceInUseException = AccessDeniedException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const CreateCollectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CollectionArn: Schema_optionalKey(Schema_String),
    FaceModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type CreateCollectionResponse = typeof CreateCollectionResponse.Type;

export const ResourceAlreadyExistsException = AccessDeniedException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const DeleteCollectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type DeleteCollectionResponse = typeof DeleteCollectionResponse.Type;

export const InvalidPolicyRevisionIdException = AccessDeniedException;

export type InvalidPolicyRevisionIdException =
  typeof InvalidPolicyRevisionIdException.Type;

export const DescribeCollectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    FaceModelVersion: Schema_optionalKey(Schema_String),
    CollectionARN: Schema_optionalKey(Schema_String),
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UserCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type DescribeCollectionResponse = typeof DescribeCollectionResponse.Type;

export const InvalidPaginationTokenException = AccessDeniedException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const ResourceNotReadyException = AccessDeniedException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const HumanLoopQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceType: Schema_optionalKey(Schema_String),
      QuotaCode: Schema_optionalKey(Schema_String),
      ServiceCode: Schema_optionalKey(Schema_String),
      Message: Schema_optionalKey(Schema_String),
      Code: Schema_optionalKey(Schema_String),
      Logref: Schema_optionalKey(Schema_String),
    }),
);

export type HumanLoopQuotaExceededException =
  typeof HumanLoopQuotaExceededException.Type;

export const SessionNotFoundException = AccessDeniedException;

export type SessionNotFoundException = typeof SessionNotFoundException.Type;

export const MalformedPolicyDocumentException = AccessDeniedException;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const VideoTooLargeException = AccessDeniedException;

export type VideoTooLargeException = typeof VideoTooLargeException.Type;

export const InvalidManifestException = AccessDeniedException;

export type InvalidManifestException = typeof InvalidManifestException.Type;

export const StartStreamProcessorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionId: Schema_optionalKey(Schema_String),
    }),
);

export type StartStreamProcessorResponse =
  typeof StartStreamProcessorResponse.Type;

export const CollectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "CollectionId" }),
  ),
);

export type CollectionId = typeof CollectionId.Type;

export const UserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "UserId" }),
  ),
);

export type UserId = typeof UserId.Type;

export const FaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "FaceId" })),
);

export type FaceId = typeof FaceId.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const UserStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
  ]).annotate({ identifier: "UserStatus" }),
);

export type UserStatus = typeof UserStatus.Type;

export const QualityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("AUTO"),
    Schema_Literal("LOW"),
    Schema_Literal("MEDIUM"),
    Schema_Literal("HIGH"),
  ]).annotate({ identifier: "QualityFilter" }),
);

export type QualityFilter = typeof QualityFilter.Type;

export const OrientationCorrection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ROTATE_0"),
    Schema_Literal("ROTATE_90"),
    Schema_Literal("ROTATE_180"),
    Schema_Literal("ROTATE_270"),
  ]).annotate({ identifier: "OrientationCorrection" }),
);

export type OrientationCorrection = typeof OrientationCorrection.Type;

export const ProjectArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "ProjectArn" }),
  ),
);

export type ProjectArn = typeof ProjectArn.Type;

export const ProjectVersionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "ProjectVersionArn" }),
  ),
);

export type ProjectVersionArn = typeof ProjectVersionArn.Type;

export const VersionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "VersionName" }),
  ),
);

export type VersionName = typeof VersionName.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_8.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const DatasetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TRAIN"), Schema_Literal("TEST")]).annotate({
    identifier: "DatasetType",
  }),
);

export type DatasetType = typeof DatasetType.Type;

export const DatasetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "DatasetArn" }),
  ),
);

export type DatasetArn = typeof DatasetArn.Type;

export const LivenessSessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "LivenessSessionId" }),
  ),
);

export type LivenessSessionId = typeof LivenessSessionId.Type;

export const ProjectName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "ProjectName" }),
  ),
);

export type ProjectName = typeof ProjectName.Type;

export const CustomizationFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONTENT_MODERATION"),
    Schema_Literal("CUSTOM_LABELS"),
  ]).annotate({ identifier: "CustomizationFeature" }),
);

export type CustomizationFeature = typeof CustomizationFeature.Type;

export const ProjectAutoUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ProjectAutoUpdate" }),
);

export type ProjectAutoUpdate = typeof ProjectAutoUpdate.Type;

export const VersionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "VersionDescription" }),
  ),
);

export type VersionDescription = typeof VersionDescription.Type;

export const StreamProcessorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "StreamProcessorName" }),
  ),
);

export type StreamProcessorName = typeof StreamProcessorName.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "RoleArn" })),
);

export type RoleArn = typeof RoleArn.Type;

export const StreamProcessorDataSharingPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OptIn: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "StreamProcessorDataSharingPreference" }),
  );

export type StreamProcessorDataSharingPreference =
  typeof StreamProcessorDataSharingPreference.Type;

export const StreamProcessorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_12.annotate({ identifier: "StreamProcessorArn" }),
  ),
);

export type StreamProcessorArn = typeof StreamProcessorArn.Type;

export const ProjectStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "ProjectStatus" }),
);

export type ProjectStatus = typeof ProjectStatus.Type;

export const ProjectPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ProjectPolicyName" }),
  ),
);

export type ProjectPolicyName = typeof ProjectPolicyName.Type;

export const ProjectPolicyRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "ProjectPolicyRevisionId" }),
  ),
);

export type ProjectPolicyRevisionId = typeof ProjectPolicyRevisionId.Type;

export const ProjectVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRAINING_IN_PROGRESS"),
    Schema_Literal("TRAINING_COMPLETED"),
    Schema_Literal("TRAINING_FAILED"),
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
    Schema_Literal("DELETING"),
    Schema_Literal("COPYING_IN_PROGRESS"),
    Schema_Literal("COPYING_COMPLETED"),
    Schema_Literal("COPYING_FAILED"),
    Schema_Literal("DEPRECATED"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "ProjectVersionStatus" }),
);

export type ProjectVersionStatus = typeof ProjectVersionStatus.Type;

export const ExtendedPaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "ExtendedPaginationToken",
    }),
  ),
);

export type ExtendedPaginationToken = typeof ExtendedPaginationToken.Type;

export const StreamProcessorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STOPPED"),
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOPPING"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "StreamProcessorStatus" }),
);

export type StreamProcessorStatus = typeof StreamProcessorStatus.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT"),
    Schema_Literal("ALL"),
    Schema_Literal("AGE_RANGE"),
    Schema_Literal("BEARD"),
    Schema_Literal("EMOTIONS"),
    Schema_Literal("EYE_DIRECTION"),
    Schema_Literal("EYEGLASSES"),
    Schema_Literal("EYES_OPEN"),
    Schema_Literal("GENDER"),
    Schema_Literal("MOUTH_OPEN"),
    Schema_Literal("MUSTACHE"),
    Schema_Literal("FACE_OCCLUDED"),
    Schema_Literal("SMILE"),
    Schema_Literal("SUNGLASSES"),
  ]).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const DetectLabelsFeatureName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GENERAL_LABELS"),
    Schema_Literal("IMAGE_PROPERTIES"),
  ]).annotate({ identifier: "DetectLabelsFeatureName" }),
);

export type DetectLabelsFeatureName = typeof DetectLabelsFeatureName.Type;

export const ProjectVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "ProjectVersionId" }),
  ),
);

export type ProjectVersionId = typeof ProjectVersionId.Type;

export const ModerationLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Name: Schema_optionalKey(Schema_String),
    ParentName: Schema_optionalKey(Schema_String),
    TaxonomyLevel: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ModerationLabel" }),
);

export type ModerationLabel = typeof ModerationLabel.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof ContentType.Type;

export const ProtectiveEquipmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PersonsWithRequiredEquipment: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    PersonsWithoutRequiredEquipment: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    PersonsIndeterminate: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ProtectiveEquipmentSummary" }),
);

export type ProtectiveEquipmentSummary = typeof ProtectiveEquipmentSummary.Type;

export const RekognitionUniqueId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_14.annotate({ identifier: "RekognitionUniqueId" }),
  ),
);

export type RekognitionUniqueId = typeof RekognitionUniqueId.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const CelebrityRecognitionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ID"), Schema_Literal("TIMESTAMP")]).annotate({
    identifier: "CelebrityRecognitionSortBy",
  }),
);

export type CelebrityRecognitionSortBy = typeof CelebrityRecognitionSortBy.Type;

export const VideoJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "VideoJobStatus" }),
);

export type VideoJobStatus = typeof VideoJobStatus.Type;

export const JobTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_15.annotate({ identifier: "JobTag" }),
  ),
);

export type JobTag = typeof JobTag.Type;

export const ContentModerationSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("NAME"), Schema_Literal("TIMESTAMP")]).annotate({
    identifier: "ContentModerationSortBy",
  }),
);

export type ContentModerationSortBy = typeof ContentModerationSortBy.Type;

export const ContentModerationAggregateBy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("TIMESTAMPS"),
      Schema_Literal("SEGMENTS"),
    ]).annotate({ identifier: "ContentModerationAggregateBy" }),
);

export type ContentModerationAggregateBy =
  typeof ContentModerationAggregateBy.Type;

export const LivenessSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "LivenessSessionStatus" }),
);

export type LivenessSessionStatus = typeof LivenessSessionStatus.Type;

export const FaceSearchSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("INDEX"), Schema_Literal("TIMESTAMP")]).annotate(
    { identifier: "FaceSearchSortBy" },
  ),
);

export type FaceSearchSortBy = typeof FaceSearchSortBy.Type;

export const LabelDetectionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("NAME"), Schema_Literal("TIMESTAMP")]).annotate({
    identifier: "LabelDetectionSortBy",
  }),
);

export type LabelDetectionSortBy = typeof LabelDetectionSortBy.Type;

export const LabelDetectionAggregateBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TIMESTAMPS"),
    Schema_Literal("SEGMENTS"),
  ]).annotate({ identifier: "LabelDetectionAggregateBy" }),
);

export type LabelDetectionAggregateBy = typeof LabelDetectionAggregateBy.Type;

export const MediaAnalysisJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "MediaAnalysisJobId" }),
  ),
);

export type MediaAnalysisJobId = typeof MediaAnalysisJobId.Type;

export const MediaAnalysisJobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "MediaAnalysisJobName" }),
  ),
);

export type MediaAnalysisJobName = typeof MediaAnalysisJobName.Type;

export const MediaAnalysisJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("QUEUED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "MediaAnalysisJobStatus" }),
);

export type MediaAnalysisJobStatus = typeof MediaAnalysisJobStatus.Type;

export const PersonTrackingSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("INDEX"), Schema_Literal("TIMESTAMP")]).annotate(
    { identifier: "PersonTrackingSortBy" },
  ),
);

export type PersonTrackingSortBy = typeof PersonTrackingSortBy.Type;

export const AudioMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Codec: Schema_optionalKey(Schema_String),
    DurationMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SampleRate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    NumberOfChannels: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "AudioMetadata" }),
);

export type AudioMetadata = typeof AudioMetadata.Type;

export const ExternalImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "ExternalImageId" }),
  ),
);

export type ExternalImageId = typeof ExternalImageId.Type;

export const DatasetLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "DatasetLabel" }),
  ),
);

export type DatasetLabel = typeof DatasetLabel.Type;

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "QueryString" }),
  ),
);

export type QueryString = typeof QueryString.Type;

export const DatasetEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100000),
    schemaPattern_18.annotate({ identifier: "DatasetEntry" }),
  ),
);

export type DatasetEntry = typeof DatasetEntry.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ProjectPolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_19.annotate({ identifier: "ProjectPolicyDocument" }),
  ),
);

export type ProjectPolicyDocument = typeof ProjectPolicyDocument.Type;

export const BoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Width: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Height: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Left: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Top: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BoundingBox" }),
);

export type BoundingBox = typeof BoundingBox.Type;

export const FaceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("DEFAULT"), Schema_Literal("ALL")]).annotate({
    identifier: "FaceAttributes",
  }),
);

export type FaceAttributes = typeof FaceAttributes.Type;

export const LabelDetectionFeatureName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("GENERAL_LABELS").annotate({
    identifier: "LabelDetectionFeatureName",
  }),
);

export type LabelDetectionFeatureName = typeof LabelDetectionFeatureName.Type;

export const SegmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TECHNICAL_CUE"),
    Schema_Literal("SHOT"),
  ]).annotate({ identifier: "SegmentType" }),
);

export type SegmentType = typeof SegmentType.Type;

export const StreamProcessingStopSelector = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
    }).annotate({ identifier: "StreamProcessingStopSelector" }),
);

export type StreamProcessingStopSelector =
  typeof StreamProcessingStopSelector.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const StreamProcessorParameterToDelete =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ConnectedHomeMinConfidence"),
      Schema_Literal("RegionsOfInterest"),
    ]).annotate({ identifier: "StreamProcessorParameterToDelete" }),
  );

export type StreamProcessorParameterToDelete =
  typeof StreamProcessorParameterToDelete.Type;

export const UnsuccessfulFaceAssociationReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("FACE_NOT_FOUND"),
      Schema_Literal("ASSOCIATED_TO_A_DIFFERENT_USER"),
      Schema_Literal("LOW_MATCH_CONFIDENCE"),
    ]).annotate({ identifier: "UnsuccessfulFaceAssociationReason" }),
  );

export type UnsuccessfulFaceAssociationReason =
  typeof UnsuccessfulFaceAssociationReason.Type;

export const ImageBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5242880).annotate({ identifier: "ImageBlob" }),
  ),
);

export type ImageBlob = typeof ImageBlob.Type;

export const Pose = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Roll: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(-180).annotate({
          expected: "a value greater than or equal to -180",
        }),
        Schema_isLessThanOrEqualTo(180).annotate({
          expected: "a value less than or equal to 180",
        }),
      ),
    ),
    Yaw: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(-180).annotate({
          expected: "a value greater than or equal to -180",
        }),
        Schema_isLessThanOrEqualTo(180).annotate({
          expected: "a value less than or equal to 180",
        }),
      ),
    ),
    Pitch: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(-180).annotate({
          expected: "a value greater than or equal to -180",
        }),
        Schema_isLessThanOrEqualTo(180).annotate({
          expected: "a value less than or equal to 180",
        }),
      ),
    ),
  }).annotate({ identifier: "Pose" }),
);

export type Pose = typeof Pose.Type;

export const ImageQuality = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Brightness: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Sharpness: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ImageQuality" }),
);

export type ImageQuality = typeof ImageQuality.Type;

export const Smile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Smile" }),
);

export type Smile = typeof Smile.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern_20.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3KeyPrefix" }),
  ),
);

export type S3KeyPrefix = typeof S3KeyPrefix.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_21.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const CustomizationFeatureContentModerationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfidenceThreshold: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "CustomizationFeatureContentModerationConfig" }),
  );

export type CustomizationFeatureContentModerationConfig =
  typeof CustomizationFeatureContentModerationConfig.Type;

export const ConnectedHomeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Labels: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(128),
    ),
    MinConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ConnectedHomeSettings" }),
);

export type ConnectedHomeSettings = typeof ConnectedHomeSettings.Type;

export const SNSTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_22.annotate({ identifier: "SNSTopicArn" })),
);

export type SNSTopicArn = typeof SNSTopicArn.Type;

export const Point = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    X: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Y: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Point" }),
);

export type Point = typeof Point.Type;

export const UnsuccessfulFaceDeletionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ASSOCIATED_TO_AN_EXISTING_USER"),
      Schema_Literal("FACE_NOT_FOUND"),
    ]).annotate({ identifier: "UnsuccessfulFaceDeletionReason" }),
);

export type UnsuccessfulFaceDeletionReason =
  typeof UnsuccessfulFaceDeletionReason.Type;

export const DatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_IN_PROGRESS"),
    Schema_Literal("CREATE_COMPLETE"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("UPDATE_IN_PROGRESS"),
    Schema_Literal("UPDATE_COMPLETE"),
    Schema_Literal("UPDATE_FAILED"),
    Schema_Literal("DELETE_IN_PROGRESS"),
  ]).annotate({ identifier: "DatasetStatus" }),
);

export type DatasetStatus = typeof DatasetStatus.Type;

export const DatasetStatusMessageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCESS"),
    Schema_Literal("SERVICE_ERROR"),
    Schema_Literal("CLIENT_ERROR"),
  ]).annotate({ identifier: "DatasetStatusMessageCode" }),
);

export type DatasetStatusMessageCode = typeof DatasetStatusMessageCode.Type;

export const DatasetStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabeledEntries: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalEntries: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalLabels: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ErrorEntries: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DatasetStats" }),
);

export type DatasetStats = typeof DatasetStats.Type;

export const AgeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Low: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    High: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "AgeRange" }),
);

export type AgeRange = typeof AgeRange.Type;

export const Eyeglasses = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Eyeglasses" }),
);

export type Eyeglasses = typeof Eyeglasses.Type;

export const Sunglasses = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Sunglasses" }),
);

export type Sunglasses = typeof Sunglasses.Type;

export const Beard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Beard" }),
);

export type Beard = typeof Beard.Type;

export const Mustache = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Mustache" }),
);

export type Mustache = typeof Mustache.Type;

export const EyeOpen = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "EyeOpen" }),
);

export type EyeOpen = typeof EyeOpen.Type;

export const MouthOpen = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "MouthOpen" }),
);

export type MouthOpen = typeof MouthOpen.Type;

export const FaceOccluded = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "FaceOccluded" }),
);

export type FaceOccluded = typeof FaceOccluded.Type;

export const EyeDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Yaw: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(-180).annotate({
          expected: "a value greater than or equal to -180",
        }),
        Schema_isLessThanOrEqualTo(180).annotate({
          expected: "a value less than or equal to 180",
        }),
      ),
    ),
    Pitch: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(-180).annotate({
          expected: "a value greater than or equal to -180",
        }),
        Schema_isLessThanOrEqualTo(180).annotate({
          expected: "a value less than or equal to 180",
        }),
      ),
    ),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "EyeDirection" }),
);

export type EyeDirection = typeof EyeDirection.Type;

export const DetectLabelsImagePropertiesSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxDominantColors: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }).annotate({ identifier: "DetectLabelsImagePropertiesSettings" }),
  );

export type DetectLabelsImagePropertiesSettings =
  typeof DetectLabelsImagePropertiesSettings.Type;

export const Parent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Parent" }),
);

export type Parent = typeof Parent.Type;

export const LabelAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LabelAlias" }),
);

export type LabelAlias = typeof LabelAlias.Type;

export const LabelCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LabelCategory" }),
);

export type LabelCategory = typeof LabelCategory.Type;

export const DetectLabelsImageQuality = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Brightness: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Sharpness: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Contrast: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DetectLabelsImageQuality" }),
);

export type DetectLabelsImageQuality = typeof DetectLabelsImageQuality.Type;

export const DominantColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Red: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Blue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Green: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    HexCode: Schema_optionalKey(Schema_String),
    CSSColor: Schema_optionalKey(Schema_String),
    SimplifiedColor: Schema_optionalKey(Schema_String),
    PixelPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "DominantColor" }),
);

export type DominantColor = typeof DominantColor.Type;

export const HumanLoopName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_23.annotate({ identifier: "HumanLoopName" }),
  ),
);

export type HumanLoopName = typeof HumanLoopName.Type;

export const FlowDefinitionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "FlowDefinitionArn" }),
  ),
);

export type FlowDefinitionArn = typeof FlowDefinitionArn.Type;

export const HumanLoopArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "HumanLoopArn" }),
  ),
);

export type HumanLoopArn = typeof HumanLoopArn.Type;

export const SynthesizedJsonHumanLoopActivationConditionsEvaluationResults =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10240).annotate({
        identifier:
          "SynthesizedJsonHumanLoopActivationConditionsEvaluationResults",
      }),
    ),
  );

export type SynthesizedJsonHumanLoopActivationConditionsEvaluationResults =
  typeof SynthesizedJsonHumanLoopActivationConditionsEvaluationResults.Type;

export const ProtectiveEquipmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FACE_COVER"),
    Schema_Literal("HAND_COVER"),
    Schema_Literal("HEAD_COVER"),
  ]).annotate({ identifier: "ProtectiveEquipmentType" }),
);

export type ProtectiveEquipmentType = typeof ProtectiveEquipmentType.Type;

export const DetectionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    MinBoundingBoxHeight: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    MinBoundingBoxWidth: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "DetectionFilter" }),
);

export type DetectionFilter = typeof DetectionFilter.Type;

export const TextTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("LINE"), Schema_Literal("WORD")]).annotate({
    identifier: "TextTypes",
  }),
);

export type TextTypes = typeof TextTypes.Type;

export const UnsuccessfulFaceDisassociationReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("FACE_NOT_FOUND"),
      Schema_Literal("ASSOCIATED_TO_A_DIFFERENT_USER"),
    ]).annotate({ identifier: "UnsuccessfulFaceDisassociationReason" }),
  );

export type UnsuccessfulFaceDisassociationReason =
  typeof UnsuccessfulFaceDisassociationReason.Type;

export const KnownGenderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Male"),
    Schema_Literal("Female"),
    Schema_Literal("Nonbinary"),
    Schema_Literal("Unlisted"),
  ]).annotate({ identifier: "KnownGenderType" }),
);

export type KnownGenderType = typeof KnownGenderType.Type;

export const VideoColorRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FULL"), Schema_Literal("LIMITED")]).annotate({
    identifier: "VideoColorRange",
  }),
);

export type VideoColorRange = typeof VideoColorRange.Type;

export const LivenessImageBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(204800).annotate({
      identifier: "LivenessImageBlob",
    }),
  ),
);

export type LivenessImageBlob = typeof LivenessImageBlob.Type;

export const ChallengeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FaceMovementAndLightChallenge"),
    Schema_Literal("FaceMovementChallenge"),
  ]).annotate({ identifier: "ChallengeType" }),
);

export type ChallengeType = typeof ChallengeType.Type;

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(11),
    schemaPattern_24.annotate({ identifier: "Version" }),
  ),
);

export type Version = typeof Version.Type;

export const FeedbackCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FACE_NOT_VISIBLE"),
    Schema_Literal("FACE_OBSTRUCTION_DETECTED"),
    Schema_Literal("LOW_VIDEO_QUALITY_DETECTED"),
    Schema_Literal("FACE_NOT_ALIGNED"),
    Schema_Literal("EYES_CLOSED_DETECTED"),
    Schema_Literal("LOW_LIGHTING_DETECTED"),
    Schema_Literal("HIGH_LIGHTING_DETECTED"),
  ]).annotate({ identifier: "FeedbackCode" }),
);

export type FeedbackCode = typeof FeedbackCode.Type;

export const FeedbackMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "FeedbackMessage" }),
  ),
);

export type FeedbackMessage = typeof FeedbackMessage.Type;

export const SDKTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "SDKTypeString" }),
  ),
);

export type SDKTypeString = typeof SDKTypeString.Type;

export const MediaAnalysisJobFailureCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INTERNAL_ERROR"),
      Schema_Literal("INVALID_S3_OBJECT"),
      Schema_Literal("INVALID_MANIFEST"),
      Schema_Literal("INVALID_OUTPUT_CONFIG"),
      Schema_Literal("INVALID_KMS_KEY"),
      Schema_Literal("ACCESS_DENIED"),
      Schema_Literal("RESOURCE_NOT_FOUND"),
      Schema_Literal("RESOURCE_NOT_READY"),
      Schema_Literal("THROTTLED"),
    ]).annotate({ identifier: "MediaAnalysisJobFailureCode" }),
);

export type MediaAnalysisJobFailureCode =
  typeof MediaAnalysisJobFailureCode.Type;

export const MediaAnalysisS3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(800),
    schemaPattern_25.annotate({ identifier: "MediaAnalysisS3KeyPrefix" }),
  ),
);

export type MediaAnalysisS3KeyPrefix = typeof MediaAnalysisS3KeyPrefix.Type;

export const MediaAnalysisModelVersions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Moderation: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MediaAnalysisModelVersions" }),
);

export type MediaAnalysisModelVersions = typeof MediaAnalysisModelVersions.Type;

export const ShotSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Index: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ShotSegment" }),
);

export type ShotSegment = typeof ShotSegment.Type;

export const Reason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EXCEEDS_MAX_FACES"),
    Schema_Literal("EXTREME_POSE"),
    Schema_Literal("LOW_BRIGHTNESS"),
    Schema_Literal("LOW_SHARPNESS"),
    Schema_Literal("LOW_CONFIDENCE"),
    Schema_Literal("SMALL_BOUNDING_BOX"),
    Schema_Literal("LOW_FACE_QUALITY"),
  ]).annotate({ identifier: "Reason" }),
);

export type Reason = typeof Reason.Type;

export const DatasetLabelStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntryCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BoundingBoxCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DatasetLabelStats" }),
);

export type DatasetLabelStats = typeof DatasetLabelStats.Type;

export const ImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "ImageId" })),
);

export type ImageId = typeof ImageId.Type;

export const IndexFacesModelVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_26.annotate({ identifier: "IndexFacesModelVersion" }),
  ),
);

export type IndexFacesModelVersion = typeof IndexFacesModelVersion.Type;

export const UnsearchedFaceReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FACE_NOT_LARGEST"),
    Schema_Literal("EXCEEDS_MAX_FACES"),
    Schema_Literal("EXTREME_POSE"),
    Schema_Literal("LOW_BRIGHTNESS"),
    Schema_Literal("LOW_SHARPNESS"),
    Schema_Literal("LOW_CONFIDENCE"),
    Schema_Literal("SMALL_BOUNDING_BOX"),
    Schema_Literal("LOW_FACE_QUALITY"),
  ]).annotate({ identifier: "UnsearchedFaceReason" }),
);

export type UnsearchedFaceReason = typeof UnsearchedFaceReason.Type;

export const StartShotDetectionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinSegmentConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "StartShotDetectionFilter" }),
);

export type StartShotDetectionFilter = typeof StartShotDetectionFilter.Type;

export const GroundTruthBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5242880).annotate({ identifier: "GroundTruthBlob" }),
  ),
);

export type GroundTruthBlob = typeof GroundTruthBlob.Type;

export const ConnectedHomeSettingsForUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Labels: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(128),
        ),
      ),
      MinConfidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "ConnectedHomeSettingsForUpdate" }),
);

export type ConnectedHomeSettingsForUpdate =
  typeof ConnectedHomeSettingsForUpdate.Type;

export const S3ObjectName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3ObjectName" }),
  ),
);

export type S3ObjectName = typeof S3ObjectName.Type;

export const S3ObjectVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3ObjectVersion" }),
  ),
);

export type S3ObjectVersion = typeof S3ObjectVersion.Type;

export const LandmarkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("eyeLeft"),
    Schema_Literal("eyeRight"),
    Schema_Literal("nose"),
    Schema_Literal("mouthLeft"),
    Schema_Literal("mouthRight"),
    Schema_Literal("leftEyeBrowLeft"),
    Schema_Literal("leftEyeBrowRight"),
    Schema_Literal("leftEyeBrowUp"),
    Schema_Literal("rightEyeBrowLeft"),
    Schema_Literal("rightEyeBrowRight"),
    Schema_Literal("rightEyeBrowUp"),
    Schema_Literal("leftEyeLeft"),
    Schema_Literal("leftEyeRight"),
    Schema_Literal("leftEyeUp"),
    Schema_Literal("leftEyeDown"),
    Schema_Literal("rightEyeLeft"),
    Schema_Literal("rightEyeRight"),
    Schema_Literal("rightEyeUp"),
    Schema_Literal("rightEyeDown"),
    Schema_Literal("noseLeft"),
    Schema_Literal("noseRight"),
    Schema_Literal("mouthUp"),
    Schema_Literal("mouthDown"),
    Schema_Literal("leftPupil"),
    Schema_Literal("rightPupil"),
    Schema_Literal("upperJawlineLeft"),
    Schema_Literal("midJawlineLeft"),
    Schema_Literal("chinBottom"),
    Schema_Literal("midJawlineRight"),
    Schema_Literal("upperJawlineRight"),
  ]).annotate({ identifier: "LandmarkType" }),
);

export type LandmarkType = typeof LandmarkType.Type;

export const EmotionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HAPPY"),
    Schema_Literal("SAD"),
    Schema_Literal("ANGRY"),
    Schema_Literal("CONFUSED"),
    Schema_Literal("DISGUSTED"),
    Schema_Literal("SURPRISED"),
    Schema_Literal("CALM"),
    Schema_Literal("UNKNOWN"),
    Schema_Literal("FEAR"),
  ]).annotate({ identifier: "EmotionName" }),
);

export type EmotionName = typeof EmotionName.Type;

export const LivenessS3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(950),
    schemaPattern_25.annotate({ identifier: "LivenessS3KeyPrefix" }),
  ),
);

export type LivenessS3KeyPrefix = typeof LivenessS3KeyPrefix.Type;

export const KinesisVideoArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_27.annotate({ identifier: "KinesisVideoArn" }),
  ),
);

export type KinesisVideoArn = typeof KinesisVideoArn.Type;

export const KinesisDataArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_28.annotate({ identifier: "KinesisDataArn" }),
  ),
);

export type KinesisDataArn = typeof KinesisDataArn.Type;

export const GenderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Male"), Schema_Literal("Female")]).annotate({
    identifier: "GenderType",
  }),
);

export type GenderType = typeof GenderType.Type;

export const GeneralLabelsFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50),
    schemaPattern_29.annotate({ identifier: "GeneralLabelsFilterValue" }),
  ),
);

export type GeneralLabelsFilterValue = typeof GeneralLabelsFilterValue.Type;

export const ContentClassifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FreeOfPersonallyIdentifiableInformation"),
    Schema_Literal("FreeOfAdultContent"),
  ]).annotate({ identifier: "ContentClassifier" }),
);

export type ContentClassifier = typeof ContentClassifier.Type;

export const BodyPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FACE"),
    Schema_Literal("HEAD"),
    Schema_Literal("LEFT_HAND"),
    Schema_Literal("RIGHT_HAND"),
  ]).annotate({ identifier: "BodyPart" }),
);

export type BodyPart = typeof BodyPart.Type;

export const TechnicalCueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ColorBars"),
    Schema_Literal("EndCredits"),
    Schema_Literal("BlackFrames"),
    Schema_Literal("OpeningCredits"),
    Schema_Literal("StudioLogo"),
    Schema_Literal("Slate"),
    Schema_Literal("Content"),
  ]).annotate({ identifier: "TechnicalCueType" }),
);

export type TechnicalCueType = typeof TechnicalCueType.Type;

export const BlackFrame = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxPixelThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    MinCoveragePercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "BlackFrame" }),
);

export type BlackFrame = typeof BlackFrame.Type;

export const KinesisVideoStreamFragmentNumber =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_30.annotate({
        identifier: "KinesisVideoStreamFragmentNumber",
      }),
    ),
  );

export type KinesisVideoStreamFragmentNumber =
  typeof KinesisVideoStreamFragmentNumber.Type;

export const CoversBodyPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Value: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "CoversBodyPart" }),
);

export type CoversBodyPart = typeof CoversBodyPart.Type;

export const DeleteCollectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
  }),
);

export type DeleteCollectionRequest = typeof DeleteCollectionRequest.Type;

export const DescribeCollectionRequest = DeleteCollectionRequest;

export type DescribeCollectionRequest = typeof DescribeCollectionRequest.Type;

export const FaceSearchSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: Schema_optionalKey(CollectionId),
    FaceMatchThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "FaceSearchSettings" }),
);

export type FaceSearchSettings = typeof FaceSearchSettings.Type;

export const SearchedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(UserId),
  }).annotate({ identifier: "SearchedUser" }),
);

export type SearchedUser = typeof SearchedUser.Type;

export const DeleteFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    FaceIds: Schema_Array(FaceId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4096),
    ),
  }),
);

export type DeleteFacesRequest = typeof DeleteFacesRequest.Type;

export const SearchFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    FaceId: FaceId,
    MaxFaces: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    FaceMatchThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type SearchFacesRequest = typeof SearchFacesRequest.Type;

export const SearchUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    UserId: Schema_optionalKey(UserId),
    FaceId: Schema_optionalKey(FaceId),
    UserMatchThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    MaxUsers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type SearchUsersRequest = typeof SearchUsersRequest.Type;

export const AssociatedFace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceId: Schema_optionalKey(FaceId),
  }).annotate({ identifier: "AssociatedFace" }),
);

export type AssociatedFace = typeof AssociatedFace.Type;

export const DisassociatedFace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceId: Schema_optionalKey(FaceId),
  }).annotate({ identifier: "DisassociatedFace" }),
);

export type DisassociatedFace = typeof DisassociatedFace.Type;

export const SearchedFace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceId: Schema_optionalKey(FaceId),
  }).annotate({ identifier: "SearchedFace" }),
);

export type SearchedFace = typeof SearchedFace.Type;

export const AssociateFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    UserId: UserId,
    FaceIds: Schema_Array(FaceId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    UserMatchThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
  }),
);

export type AssociateFacesRequest = typeof AssociateFacesRequest.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    UserId: UserId,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const DeleteUserRequest = CreateUserRequest;

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DisassociateFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    UserId: UserId,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    FaceIds: Schema_Array(FaceId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type DisassociateFacesRequest = typeof DisassociateFacesRequest.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(UserId),
    UserStatus: Schema_optionalKey(UserStatus),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const MatchedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: Schema_optionalKey(UserId),
    UserStatus: Schema_optionalKey(UserStatus),
  }).annotate({ identifier: "MatchedUser" }),
);

export type MatchedUser = typeof MatchedUser.Type;

export const CreateProjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: Schema_optionalKey(ProjectArn),
  }),
);

export type CreateProjectResponse = typeof CreateProjectResponse.Type;

export const DeleteProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: ProjectArn,
  }),
);

export type DeleteProjectRequest = typeof DeleteProjectRequest.Type;

export const CopyProjectVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectVersionArn: Schema_optionalKey(ProjectVersionArn),
  }),
);

export type CopyProjectVersionResponse = typeof CopyProjectVersionResponse.Type;

export const CreateProjectVersionResponse = CopyProjectVersionResponse;

export type CreateProjectVersionResponse =
  typeof CreateProjectVersionResponse.Type;

export const DeleteProjectVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProjectVersionArn: ProjectVersionArn,
    }),
);

export type DeleteProjectVersionRequest =
  typeof DeleteProjectVersionRequest.Type;

export const StartProjectVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectVersionArn: ProjectVersionArn,
    MinInferenceUnits: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    MaxInferenceUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type StartProjectVersionRequest = typeof StartProjectVersionRequest.Type;

export const StopProjectVersionRequest = DeleteProjectVersionRequest;

export type StopProjectVersionRequest = typeof StopProjectVersionRequest.Type;

export const CreateDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: Schema_optionalKey(DatasetArn),
  }),
);

export type CreateDatasetResponse = typeof CreateDatasetResponse.Type;

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: DatasetArn,
  }),
);

export type DeleteDatasetRequest = typeof DeleteDatasetRequest.Type;

export const DescribeDatasetRequest = DeleteDatasetRequest;

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const DistributeDataset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: DatasetArn,
  }).annotate({ identifier: "DistributeDataset" }),
);

export type DistributeDataset = typeof DistributeDataset.Type;

export const CreateFaceLivenessSessionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: LivenessSessionId,
    }),
  );

export type CreateFaceLivenessSessionResponse =
  typeof CreateFaceLivenessSessionResponse.Type;

export const GetFaceLivenessSessionResultsRequest =
  CreateFaceLivenessSessionResponse;

export type GetFaceLivenessSessionResultsRequest =
  typeof GetFaceLivenessSessionResultsRequest.Type;

export const DeleteStreamProcessorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: StreamProcessorName,
    }),
);

export type DeleteStreamProcessorRequest =
  typeof DeleteStreamProcessorRequest.Type;

export const DescribeStreamProcessorRequest = DeleteStreamProcessorRequest;

export type DescribeStreamProcessorRequest =
  typeof DescribeStreamProcessorRequest.Type;

export const StopStreamProcessorRequest = DeleteStreamProcessorRequest;

export type StopStreamProcessorRequest = typeof StopStreamProcessorRequest.Type;

export const CreateStreamProcessorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamProcessorArn: Schema_optionalKey(StreamProcessorArn),
    }),
);

export type CreateStreamProcessorResponse =
  typeof CreateStreamProcessorResponse.Type;

export const DeleteProjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(ProjectStatus),
  }),
);

export type DeleteProjectResponse = typeof DeleteProjectResponse.Type;

export const DeleteProjectPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: ProjectArn,
    PolicyName: ProjectPolicyName,
    PolicyRevisionId: Schema_optionalKey(ProjectPolicyRevisionId),
  }),
);

export type DeleteProjectPolicyRequest = typeof DeleteProjectPolicyRequest.Type;

export const PutProjectPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyRevisionId: Schema_optionalKey(ProjectPolicyRevisionId),
  }),
);

export type PutProjectPolicyResponse = typeof PutProjectPolicyResponse.Type;

export const DeleteProjectVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(ProjectVersionStatus),
    }),
);

export type DeleteProjectVersionResponse =
  typeof DeleteProjectVersionResponse.Type;

export const StartProjectVersionResponse = DeleteProjectVersionResponse;

export type StartProjectVersionResponse =
  typeof StartProjectVersionResponse.Type;

export const StopProjectVersionResponse = DeleteProjectVersionResponse;

export type StopProjectVersionResponse = typeof StopProjectVersionResponse.Type;

export const DescribeProjectVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProjectArn: ProjectArn,
      VersionNames: Schema_optionalKey(
        Schema_Array(VersionName).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      NextToken: Schema_optionalKey(ExtendedPaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeProjectVersionsRequest =
  typeof DescribeProjectVersionsRequest.Type;

export const DescribeProjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(ExtendedPaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ProjectNames: Schema_optionalKey(
      Schema_Array(ProjectName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    Features: Schema_optionalKey(
      Schema_Array(CustomizationFeature).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
  }),
);

export type DescribeProjectsRequest = typeof DescribeProjectsRequest.Type;

export const ListDatasetLabelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: DatasetArn,
    NextToken: Schema_optionalKey(ExtendedPaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListDatasetLabelsRequest = typeof ListDatasetLabelsRequest.Type;

export const ListMediaAnalysisJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(ExtendedPaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListMediaAnalysisJobsRequest =
  typeof ListMediaAnalysisJobsRequest.Type;

export const ListProjectPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: ProjectArn,
    NextToken: Schema_optionalKey(ExtendedPaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
  }),
);

export type ListProjectPoliciesRequest = typeof ListProjectPoliciesRequest.Type;

export const StreamProcessor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(StreamProcessorName),
    Status: Schema_optionalKey(StreamProcessorStatus),
  }).annotate({ identifier: "StreamProcessor" }),
);

export type StreamProcessor = typeof StreamProcessor.Type;

export const MediaAnalysisDetectModerationLabelsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MinConfidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ProjectVersion: Schema_optionalKey(ProjectVersionId),
    }).annotate({ identifier: "MediaAnalysisDetectModerationLabelsConfig" }),
  );

export type MediaAnalysisDetectModerationLabelsConfig =
  typeof MediaAnalysisDetectModerationLabelsConfig.Type;

export const ContentModerationDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ModerationLabel: Schema_optionalKey(ModerationLabel),
    StartTimestampMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    EndTimestampMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    DurationMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ContentTypes: Schema_optionalKey(
      Schema_Array(ContentType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "ContentModerationDetection" }),
);

export type ContentModerationDetection = typeof ContentModerationDetection.Type;

export const GetCelebrityInfoRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: RekognitionUniqueId,
  }),
);

export type GetCelebrityInfoRequest = typeof GetCelebrityInfoRequest.Type;

export const StartCelebrityRecognitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
    }),
  );

export type StartCelebrityRecognitionResponse =
  typeof StartCelebrityRecognitionResponse.Type;

export const StartContentModerationResponse = StartCelebrityRecognitionResponse;

export type StartContentModerationResponse =
  typeof StartContentModerationResponse.Type;

export const StartFaceDetectionResponse = StartCelebrityRecognitionResponse;

export type StartFaceDetectionResponse = typeof StartFaceDetectionResponse.Type;

export const StartFaceSearchResponse = StartCelebrityRecognitionResponse;

export type StartFaceSearchResponse = typeof StartFaceSearchResponse.Type;

export const StartLabelDetectionResponse = StartCelebrityRecognitionResponse;

export type StartLabelDetectionResponse =
  typeof StartLabelDetectionResponse.Type;

export const StartPersonTrackingResponse = StartCelebrityRecognitionResponse;

export type StartPersonTrackingResponse =
  typeof StartPersonTrackingResponse.Type;

export const StartSegmentDetectionResponse = StartCelebrityRecognitionResponse;

export type StartSegmentDetectionResponse =
  typeof StartSegmentDetectionResponse.Type;

export const StartTextDetectionResponse = StartCelebrityRecognitionResponse;

export type StartTextDetectionResponse = typeof StartTextDetectionResponse.Type;

export const GetFaceDetectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: JobId,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type GetFaceDetectionRequest = typeof GetFaceDetectionRequest.Type;

export const GetSegmentDetectionRequest = GetFaceDetectionRequest;

export type GetSegmentDetectionRequest = typeof GetSegmentDetectionRequest.Type;

export const GetTextDetectionRequest = GetFaceDetectionRequest;

export type GetTextDetectionRequest = typeof GetTextDetectionRequest.Type;

export const ListCollectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
  }),
);

export type ListCollectionsRequest = typeof ListCollectionsRequest.Type;

export const ListCollectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionIds: Schema_optionalKey(Schema_Array(CollectionId)),
    NextToken: Schema_optionalKey(PaginationToken),
    FaceModelVersions: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type ListCollectionsResponse = typeof ListCollectionsResponse.Type;

export const ListFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    UserId: Schema_optionalKey(UserId),
    FaceIds: Schema_optionalKey(
      Schema_Array(FaceId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4096),
      ),
    ),
  }),
);

export type ListFacesRequest = typeof ListFacesRequest.Type;

export const ListStreamProcessorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type ListStreamProcessorsRequest =
  typeof ListStreamProcessorsRequest.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const GetCelebrityRecognitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: JobId,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      SortBy: Schema_optionalKey(CelebrityRecognitionSortBy),
    }),
);

export type GetCelebrityRecognitionRequest =
  typeof GetCelebrityRecognitionRequest.Type;

export const GetContentModerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: JobId,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      SortBy: Schema_optionalKey(ContentModerationSortBy),
      AggregateBy: Schema_optionalKey(ContentModerationAggregateBy),
    }),
);

export type GetContentModerationRequest =
  typeof GetContentModerationRequest.Type;

export const GetContentModerationRequestMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SortBy: Schema_optionalKey(ContentModerationSortBy),
      AggregateBy: Schema_optionalKey(ContentModerationAggregateBy),
    }).annotate({ identifier: "GetContentModerationRequestMetadata" }),
  );

export type GetContentModerationRequestMetadata =
  typeof GetContentModerationRequestMetadata.Type;

export const GetFaceSearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: JobId,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    SortBy: Schema_optionalKey(FaceSearchSortBy),
  }),
);

export type GetFaceSearchRequest = typeof GetFaceSearchRequest.Type;

export const GetLabelDetectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: JobId,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    SortBy: Schema_optionalKey(LabelDetectionSortBy),
    AggregateBy: Schema_optionalKey(LabelDetectionAggregateBy),
  }),
);

export type GetLabelDetectionRequest = typeof GetLabelDetectionRequest.Type;

export const GetLabelDetectionRequestMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SortBy: Schema_optionalKey(LabelDetectionSortBy),
      AggregateBy: Schema_optionalKey(LabelDetectionAggregateBy),
    }).annotate({ identifier: "GetLabelDetectionRequestMetadata" }),
  );

export type GetLabelDetectionRequestMetadata =
  typeof GetLabelDetectionRequestMetadata.Type;

export const GetMediaAnalysisJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: MediaAnalysisJobId,
  }),
);

export type GetMediaAnalysisJobRequest = typeof GetMediaAnalysisJobRequest.Type;

export const StartMediaAnalysisJobResponse = GetMediaAnalysisJobRequest;

export type StartMediaAnalysisJobResponse =
  typeof StartMediaAnalysisJobResponse.Type;

export const GetPersonTrackingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: JobId,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    SortBy: Schema_optionalKey(PersonTrackingSortBy),
  }),
);

export type GetPersonTrackingRequest = typeof GetPersonTrackingRequest.Type;

export const ListDatasetEntriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: DatasetArn,
    ContainsLabels: Schema_optionalKey(
      Schema_Array(DatasetLabel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    Labeled: Schema_optionalKey(Schema_Boolean),
    SourceRefContains: Schema_optionalKey(QueryString),
    HasErrors: Schema_optionalKey(Schema_Boolean),
    NextToken: Schema_optionalKey(ExtendedPaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListDatasetEntriesRequest = typeof ListDatasetEntriesRequest.Type;

export const ListDatasetEntriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetEntries: Schema_optionalKey(Schema_Array(DatasetEntry)),
    NextToken: Schema_optionalKey(ExtendedPaginationToken),
  }),
);

export type ListDatasetEntriesResponse = typeof ListDatasetEntriesResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutProjectPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: ProjectArn,
    PolicyName: ProjectPolicyName,
    PolicyRevisionId: Schema_optionalKey(ProjectPolicyRevisionId),
    PolicyDocument: ProjectPolicyDocument,
  }),
);

export type PutProjectPolicyRequest = typeof PutProjectPolicyRequest.Type;

export const ProjectPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: Schema_optionalKey(ProjectArn),
    PolicyName: Schema_optionalKey(ProjectPolicyName),
    PolicyRevisionId: Schema_optionalKey(ProjectPolicyRevisionId),
    PolicyDocument: Schema_optionalKey(ProjectPolicyDocument),
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ProjectPolicy" }),
);

export type ProjectPolicy = typeof ProjectPolicy.Type;

export const ComparedSourceImageFace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ComparedSourceImageFace" }),
);

export type ComparedSourceImageFace = typeof ComparedSourceImageFace.Type;

export const SegmentTypeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(SegmentType),
    ModelVersion: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SegmentTypeInfo" }),
);

export type SegmentTypeInfo = typeof SegmentTypeInfo.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UnsuccessfulFaceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FaceId: Schema_optionalKey(FaceId),
      UserId: Schema_optionalKey(UserId),
      Confidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Reasons: Schema_optionalKey(
        Schema_Array(UnsuccessfulFaceAssociationReason),
      ),
    }).annotate({ identifier: "UnsuccessfulFaceAssociation" }),
);

export type UnsuccessfulFaceAssociation =
  typeof UnsuccessfulFaceAssociation.Type;

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: Schema_optionalKey(S3Bucket),
    S3KeyPrefix: Schema_optionalKey(S3KeyPrefix),
  }).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = typeof OutputConfig.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_optionalKey(S3Bucket),
    KeyPrefix: Schema_optionalKey(S3KeyPrefix),
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const CustomizationFeatureConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentModeration: Schema_optionalKey(
      CustomizationFeatureContentModerationConfig,
    ),
  }).annotate({ identifier: "CustomizationFeatureConfig" }),
);

export type CustomizationFeatureConfig = typeof CustomizationFeatureConfig.Type;

export const StreamProcessorNotificationChannel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SNSTopicArn: SNSTopicArn,
    }).annotate({ identifier: "StreamProcessorNotificationChannel" }),
  );

export type StreamProcessorNotificationChannel =
  typeof StreamProcessorNotificationChannel.Type;

export const NotificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SNSTopicArn: SNSTopicArn,
    RoleArn: RoleArn,
  }).annotate({ identifier: "NotificationChannel" }),
);

export type NotificationChannel = typeof NotificationChannel.Type;

export const RegionOfInterest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Polygon: Schema_optionalKey(Schema_Array(Point)),
  }).annotate({ identifier: "RegionOfInterest" }),
);

export type RegionOfInterest = typeof RegionOfInterest.Type;

export const Geometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Polygon: Schema_optionalKey(Schema_Array(Point)),
  }).annotate({ identifier: "Geometry" }),
);

export type Geometry = typeof Geometry.Type;

export const UnsuccessfulFaceDeletion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceId: Schema_optionalKey(FaceId),
    UserId: Schema_optionalKey(UserId),
    Reasons: Schema_optionalKey(Schema_Array(UnsuccessfulFaceDeletionReason)),
  }).annotate({ identifier: "UnsuccessfulFaceDeletion" }),
);

export type UnsuccessfulFaceDeletion = typeof UnsuccessfulFaceDeletion.Type;

export const DatasetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DatasetType: Schema_optionalKey(DatasetType),
    DatasetArn: Schema_optionalKey(DatasetArn),
    Status: Schema_optionalKey(DatasetStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    StatusMessageCode: Schema_optionalKey(DatasetStatusMessageCode),
  }).annotate({ identifier: "DatasetMetadata" }),
);

export type DatasetMetadata = typeof DatasetMetadata.Type;

export const DatasetDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(DatasetStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    StatusMessageCode: Schema_optionalKey(DatasetStatusMessageCode),
    DatasetStats: Schema_optionalKey(DatasetStats),
  }).annotate({ identifier: "DatasetDescription" }),
);

export type DatasetDescription = typeof DatasetDescription.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    DominantColors: Schema_optionalKey(Schema_Array(DominantColor)),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const DetectLabelsImageForeground = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Quality: Schema_optionalKey(DetectLabelsImageQuality),
      DominantColors: Schema_optionalKey(Schema_Array(DominantColor)),
    }).annotate({ identifier: "DetectLabelsImageForeground" }),
);

export type DetectLabelsImageForeground =
  typeof DetectLabelsImageForeground.Type;

export const DetectLabelsImageBackground = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Quality: Schema_optionalKey(DetectLabelsImageQuality),
      DominantColors: Schema_optionalKey(Schema_Array(DominantColor)),
    }).annotate({ identifier: "DetectLabelsImageBackground" }),
);

export type DetectLabelsImageBackground =
  typeof DetectLabelsImageBackground.Type;

export const HumanLoopActivationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanLoopArn: Schema_optionalKey(HumanLoopArn),
    HumanLoopActivationReasons: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    ),
    HumanLoopActivationConditionsEvaluationResults: Schema_optionalKey(
      SynthesizedJsonHumanLoopActivationConditionsEvaluationResults,
    ),
  }).annotate({ identifier: "HumanLoopActivationOutput" }),
);

export type HumanLoopActivationOutput = typeof HumanLoopActivationOutput.Type;

export const ProtectiveEquipmentSummarizationAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MinConfidence: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      RequiredEquipmentTypes: Schema_Array(ProtectiveEquipmentType),
    }).annotate({ identifier: "ProtectiveEquipmentSummarizationAttributes" }),
  );

export type ProtectiveEquipmentSummarizationAttributes =
  typeof ProtectiveEquipmentSummarizationAttributes.Type;

export const UnsuccessfulFaceDisassociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FaceId: Schema_optionalKey(FaceId),
      UserId: Schema_optionalKey(UserId),
      Reasons: Schema_optionalKey(
        Schema_Array(UnsuccessfulFaceDisassociationReason),
      ),
    }).annotate({ identifier: "UnsuccessfulFaceDisassociation" }),
);

export type UnsuccessfulFaceDisassociation =
  typeof UnsuccessfulFaceDisassociation.Type;

export const KnownGender = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(KnownGenderType),
  }).annotate({ identifier: "KnownGender" }),
);

export type KnownGender = typeof KnownGender.Type;

export const VideoMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Codec: Schema_optionalKey(Schema_String),
    DurationMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Format: Schema_optionalKey(Schema_String),
    FrameRate: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    FrameHeight: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    FrameWidth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ColorRange: Schema_optionalKey(VideoColorRange),
  }).annotate({ identifier: "VideoMetadata" }),
);

export type VideoMetadata = typeof VideoMetadata.Type;

export const Challenge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ChallengeType,
    Version: Version,
  }).annotate({ identifier: "Challenge" }),
);

export type Challenge = typeof Challenge.Type;

export const Versions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Minimum: Schema_optionalKey(Version),
    Maximum: Schema_optionalKey(Version),
  }).annotate({ identifier: "Versions" }),
);

export type Versions = typeof Versions.Type;

export const FeedbackItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: FeedbackCode,
    Message: FeedbackMessage,
  }).annotate({ identifier: "FeedbackItem" }),
);

export type FeedbackItem = typeof FeedbackItem.Type;

export const SessionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SDKType: SDKTypeString,
  }).annotate({ identifier: "SessionMetadata" }),
);

export type SessionMetadata = typeof SessionMetadata.Type;

export const MediaAnalysisJobFailureDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Code: Schema_optionalKey(MediaAnalysisJobFailureCode),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "MediaAnalysisJobFailureDetails" }),
);

export type MediaAnalysisJobFailureDetails =
  typeof MediaAnalysisJobFailureDetails.Type;

export const MediaAnalysisOutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: S3Bucket,
    S3KeyPrefix: Schema_optionalKey(MediaAnalysisS3KeyPrefix),
  }).annotate({ identifier: "MediaAnalysisOutputConfig" }),
);

export type MediaAnalysisOutputConfig = typeof MediaAnalysisOutputConfig.Type;

export const DatasetLabelDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelName: Schema_optionalKey(DatasetLabel),
    LabelStats: Schema_optionalKey(DatasetLabelStats),
  }).annotate({ identifier: "DatasetLabelDescription" }),
);

export type DatasetLabelDescription = typeof DatasetLabelDescription.Type;

export const Face = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceId: Schema_optionalKey(FaceId),
    BoundingBox: Schema_optionalKey(BoundingBox),
    ImageId: Schema_optionalKey(ImageId),
    ExternalImageId: Schema_optionalKey(ExternalImageId),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    IndexFacesModelVersion: Schema_optionalKey(IndexFacesModelVersion),
    UserId: Schema_optionalKey(UserId),
  }).annotate({ identifier: "Face" }),
);

export type Face = typeof Face.Type;

export const DatasetChanges = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroundTruth: GroundTruthBlob,
  }).annotate({ identifier: "DatasetChanges" }),
);

export type DatasetChanges = typeof DatasetChanges.Type;

export const StreamProcessorSettingsForUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectedHomeForUpdate: Schema_optionalKey(
        ConnectedHomeSettingsForUpdate,
      ),
    }).annotate({ identifier: "StreamProcessorSettingsForUpdate" }),
  );

export type StreamProcessorSettingsForUpdate =
  typeof StreamProcessorSettingsForUpdate.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_optionalKey(S3Bucket),
    Name: Schema_optionalKey(S3ObjectName),
    Version: Schema_optionalKey(S3ObjectVersion),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const Landmark = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(LandmarkType),
    X: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Y: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Landmark" }),
);

export type Landmark = typeof Landmark.Type;

export const Emotion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(EmotionName),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Emotion" }),
);

export type Emotion = typeof Emotion.Type;

export const LivenessOutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: S3Bucket,
    S3KeyPrefix: Schema_optionalKey(LivenessS3KeyPrefix),
  }).annotate({ identifier: "LivenessOutputConfig" }),
);

export type LivenessOutputConfig = typeof LivenessOutputConfig.Type;

export const KinesisVideoStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(KinesisVideoArn),
  }).annotate({ identifier: "KinesisVideoStream" }),
);

export type KinesisVideoStream = typeof KinesisVideoStream.Type;

export const KinesisDataStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(KinesisDataArn),
  }).annotate({ identifier: "KinesisDataStream" }),
);

export type KinesisDataStream = typeof KinesisDataStream.Type;

export const Gender = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(GenderType),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Gender" }),
);

export type Gender = typeof Gender.Type;

export const GeneralLabelsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelInclusionFilters: Schema_optionalKey(
      Schema_Array(GeneralLabelsFilterValue).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    LabelExclusionFilters: Schema_optionalKey(
      Schema_Array(GeneralLabelsFilterValue).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    LabelCategoryInclusionFilters: Schema_optionalKey(
      Schema_Array(GeneralLabelsFilterValue).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    LabelCategoryExclusionFilters: Schema_optionalKey(
      Schema_Array(GeneralLabelsFilterValue).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "GeneralLabelsSettings" }),
);

export type GeneralLabelsSettings = typeof GeneralLabelsSettings.Type;

export const HumanLoopDataAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentClassifiers: Schema_optionalKey(
      Schema_Array(ContentClassifier).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(256),
      ),
    ),
  }).annotate({ identifier: "HumanLoopDataAttributes" }),
);

export type HumanLoopDataAttributes = typeof HumanLoopDataAttributes.Type;

export const TechnicalCueSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(TechnicalCueType),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "TechnicalCueSegment" }),
);

export type TechnicalCueSegment = typeof TechnicalCueSegment.Type;

export const StartTechnicalCueDetectionFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MinSegmentConfidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      BlackFrame: Schema_optionalKey(BlackFrame),
    }).annotate({ identifier: "StartTechnicalCueDetectionFilter" }),
  );

export type StartTechnicalCueDetectionFilter =
  typeof StartTechnicalCueDetectionFilter.Type;

export const KinesisVideoStreamStartSelector = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProducerTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      FragmentNumber: Schema_optionalKey(KinesisVideoStreamFragmentNumber),
    }).annotate({ identifier: "KinesisVideoStreamStartSelector" }),
);

export type KinesisVideoStreamStartSelector =
  typeof KinesisVideoStreamStartSelector.Type;

export const EquipmentDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Type: Schema_optionalKey(ProtectiveEquipmentType),
    CoversBodyPart: Schema_optionalKey(CoversBodyPart),
  }).annotate({ identifier: "EquipmentDetection" }),
);

export type EquipmentDetection = typeof EquipmentDetection.Type;

export const StreamProcessorSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceSearch: Schema_optionalKey(FaceSearchSettings),
    ConnectedHome: Schema_optionalKey(ConnectedHomeSettings),
  }).annotate({ identifier: "StreamProcessorSettings" }),
);

export type StreamProcessorSettings = typeof StreamProcessorSettings.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Users: Schema_optionalKey(
      Schema_Array(User).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const UserMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Similarity: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    User: Schema_optionalKey(MatchedUser),
  }).annotate({ identifier: "UserMatch" }),
);

export type UserMatch = typeof UserMatch.Type;

export const DistributeDatasetEntriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Datasets: Schema_Array(DistributeDataset).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    }),
);

export type DistributeDatasetEntriesRequest =
  typeof DistributeDatasetEntriesRequest.Type;

export const ListStreamProcessorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      StreamProcessors: Schema_optionalKey(Schema_Array(StreamProcessor)),
    }),
);

export type ListStreamProcessorsResponse =
  typeof ListStreamProcessorsResponse.Type;

export const MediaAnalysisOperationsConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectModerationLabels: Schema_optionalKey(
        MediaAnalysisDetectModerationLabelsConfig,
      ),
    }).annotate({ identifier: "MediaAnalysisOperationsConfig" }),
);

export type MediaAnalysisOperationsConfig =
  typeof MediaAnalysisOperationsConfig.Type;

export const ListProjectPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProjectPolicies: Schema_optionalKey(Schema_Array(ProjectPolicy)),
      NextToken: Schema_optionalKey(ExtendedPaginationToken),
    }),
);

export type ListProjectPoliciesResponse =
  typeof ListProjectPoliciesResponse.Type;

export const AssociateFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociatedFaces: Schema_optionalKey(
      Schema_Array(AssociatedFace).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    UnsuccessfulFaceAssociations: Schema_optionalKey(
      Schema_Array(UnsuccessfulFaceAssociation).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    UserStatus: Schema_optionalKey(UserStatus),
  }),
);

export type AssociateFacesResponse = typeof AssociateFacesResponse.Type;

export const CopyProjectVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceProjectArn: ProjectArn,
    SourceProjectVersionArn: ProjectVersionArn,
    DestinationProjectArn: ProjectArn,
    VersionName: VersionName,
    OutputConfig: OutputConfig,
    Tags: Schema_optionalKey(TagMap),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
  }),
);

export type CopyProjectVersionRequest = typeof CopyProjectVersionRequest.Type;

export const CreateCollectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    Tags: Schema_optionalKey(TagMap),
  }),
);

export type CreateCollectionRequest = typeof CreateCollectionRequest.Type;

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectName: ProjectName,
    Feature: Schema_optionalKey(CustomizationFeature),
    AutoUpdate: Schema_optionalKey(ProjectAutoUpdate),
    Tags: Schema_optionalKey(TagMap),
  }),
);

export type CreateProjectRequest = typeof CreateProjectRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DetectTextFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WordFilter: Schema_optionalKey(DetectionFilter),
    RegionsOfInterest: Schema_optionalKey(
      Schema_Array(RegionOfInterest).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "DetectTextFilters" }),
);

export type DetectTextFilters = typeof DetectTextFilters.Type;

export const StartTextDetectionFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WordFilter: Schema_optionalKey(DetectionFilter),
    RegionsOfInterest: Schema_optionalKey(
      Schema_Array(RegionOfInterest).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "StartTextDetectionFilters" }),
);

export type StartTextDetectionFilters = typeof StartTextDetectionFilters.Type;

export const CustomLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Geometry: Schema_optionalKey(Geometry),
  }).annotate({ identifier: "CustomLabel" }),
);

export type CustomLabel = typeof CustomLabel.Type;

export const TextDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectedText: Schema_optionalKey(Schema_String),
    Type: Schema_optionalKey(TextTypes),
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ParentId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Geometry: Schema_optionalKey(Geometry),
  }).annotate({ identifier: "TextDetection" }),
);

export type TextDetection = typeof TextDetection.Type;

export const DeleteFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeletedFaces: Schema_optionalKey(
      Schema_Array(FaceId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4096),
      ),
    ),
    UnsuccessfulFaceDeletions: Schema_optionalKey(
      Schema_Array(UnsuccessfulFaceDeletion).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(4096),
      ),
    ),
  }),
);

export type DeleteFacesResponse = typeof DeleteFacesResponse.Type;

export const ProjectDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: Schema_optionalKey(ProjectArn),
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(ProjectStatus),
    Datasets: Schema_optionalKey(Schema_Array(DatasetMetadata)),
    Feature: Schema_optionalKey(CustomizationFeature),
    AutoUpdate: Schema_optionalKey(ProjectAutoUpdate),
  }).annotate({ identifier: "ProjectDescription" }),
);

export type ProjectDescription = typeof ProjectDescription.Type;

export const DescribeDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetDescription: Schema_optionalKey(DatasetDescription),
  }),
);

export type DescribeDatasetResponse = typeof DescribeDatasetResponse.Type;

export const Label = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Instances: Schema_optionalKey(Schema_Array(Instance)),
    Parents: Schema_optionalKey(Schema_Array(Parent)),
    Aliases: Schema_optionalKey(Schema_Array(LabelAlias)),
    Categories: Schema_optionalKey(Schema_Array(LabelCategory)),
  }).annotate({ identifier: "Label" }),
);

export type Label = typeof Label.Type;

export const DetectLabelsImageProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Quality: Schema_optionalKey(DetectLabelsImageQuality),
      DominantColors: Schema_optionalKey(Schema_Array(DominantColor)),
      Foreground: Schema_optionalKey(DetectLabelsImageForeground),
      Background: Schema_optionalKey(DetectLabelsImageBackground),
    }).annotate({ identifier: "DetectLabelsImageProperties" }),
);

export type DetectLabelsImageProperties =
  typeof DetectLabelsImageProperties.Type;

export const DetectModerationLabelsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModerationLabels: Schema_optionalKey(Schema_Array(ModerationLabel)),
      ModerationModelVersion: Schema_optionalKey(Schema_String),
      HumanLoopActivationOutput: Schema_optionalKey(HumanLoopActivationOutput),
      ProjectVersion: Schema_optionalKey(ProjectVersionId),
      ContentTypes: Schema_optionalKey(
        Schema_Array(ContentType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }),
);

export type DetectModerationLabelsResponse =
  typeof DetectModerationLabelsResponse.Type;

export const DisassociateFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisassociatedFaces: Schema_optionalKey(
      Schema_Array(DisassociatedFace).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    UnsuccessfulFaceDisassociations: Schema_optionalKey(
      Schema_Array(UnsuccessfulFaceDisassociation).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    UserStatus: Schema_optionalKey(UserStatus),
  }),
);

export type DisassociateFacesResponse = typeof DisassociateFacesResponse.Type;

export const GetCelebrityInfoResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Urls: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(255),
      ),
    ),
    Name: Schema_optionalKey(Schema_String),
    KnownGender: Schema_optionalKey(KnownGender),
  }),
);

export type GetCelebrityInfoResponse = typeof GetCelebrityInfoResponse.Type;

export const ChallengePreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ChallengeType,
    Versions: Schema_optionalKey(Versions),
  }).annotate({ identifier: "ChallengePreference" }),
);

export type ChallengePreference = typeof ChallengePreference.Type;

export const ListDatasetLabelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetLabelDescriptions: Schema_optionalKey(
      Schema_Array(DatasetLabelDescription),
    ),
    NextToken: Schema_optionalKey(ExtendedPaginationToken),
  }),
);

export type ListDatasetLabelsResponse = typeof ListDatasetLabelsResponse.Type;

export const ListFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Faces: Schema_optionalKey(Schema_Array(Face)),
    NextToken: Schema_optionalKey(Schema_String),
    FaceModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type ListFacesResponse = typeof ListFacesResponse.Type;

export const FaceMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Similarity: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Face: Schema_optionalKey(Face),
  }).annotate({ identifier: "FaceMatch" }),
);

export type FaceMatch = typeof FaceMatch.Type;

export const UpdateDatasetEntriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetArn: DatasetArn,
      Changes: DatasetChanges,
    }),
);

export type UpdateDatasetEntriesRequest =
  typeof UpdateDatasetEntriesRequest.Type;

export const UpdateStreamProcessorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: StreamProcessorName,
      SettingsForUpdate: Schema_optionalKey(StreamProcessorSettingsForUpdate),
      RegionsOfInterestForUpdate: Schema_optionalKey(
        Schema_Array(RegionOfInterest).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      DataSharingPreferenceForUpdate: Schema_optionalKey(
        StreamProcessorDataSharingPreference,
      ),
      ParametersToDelete: Schema_optionalKey(
        Schema_Array(StreamProcessorParameterToDelete),
      ),
    }),
);

export type UpdateStreamProcessorRequest =
  typeof UpdateStreamProcessorRequest.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bytes: Schema_optionalKey(ImageBlob),
    S3Object: Schema_optionalKey(S3Object),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const Video = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Object: Schema_optionalKey(S3Object),
  }).annotate({ identifier: "Video" }),
);

export type Video = typeof Video.Type;

export const AuditImage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bytes: Schema_optionalKey(LivenessImageBlob),
    S3Object: Schema_optionalKey(S3Object),
    BoundingBox: Schema_optionalKey(BoundingBox),
  }).annotate({ identifier: "AuditImage" }),
);

export type AuditImage = typeof AuditImage.Type;

export const MediaAnalysisInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Object: S3Object,
  }).annotate({ identifier: "MediaAnalysisInput" }),
);

export type MediaAnalysisInput = typeof MediaAnalysisInput.Type;

export const MediaAnalysisResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Object: Schema_optionalKey(S3Object),
    ModelVersions: Schema_optionalKey(MediaAnalysisModelVersions),
  }).annotate({ identifier: "MediaAnalysisResults" }),
);

export type MediaAnalysisResults = typeof MediaAnalysisResults.Type;

export const MediaAnalysisManifestSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3Object: Schema_optionalKey(S3Object),
    }).annotate({ identifier: "MediaAnalysisManifestSummary" }),
);

export type MediaAnalysisManifestSummary =
  typeof MediaAnalysisManifestSummary.Type;

export const GroundTruthManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Object: Schema_optionalKey(S3Object),
  }).annotate({ identifier: "GroundTruthManifest" }),
);

export type GroundTruthManifest = typeof GroundTruthManifest.Type;

export const Summary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Object: Schema_optionalKey(S3Object),
  }).annotate({ identifier: "Summary" }),
);

export type Summary = typeof Summary.Type;

export const ComparedFace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Landmarks: Schema_optionalKey(Schema_Array(Landmark)),
    Pose: Schema_optionalKey(Pose),
    Quality: Schema_optionalKey(ImageQuality),
    Emotions: Schema_optionalKey(Schema_Array(Emotion)),
    Smile: Schema_optionalKey(Smile),
  }).annotate({ identifier: "ComparedFace" }),
);

export type ComparedFace = typeof ComparedFace.Type;

export const StreamProcessorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KinesisVideoStream: Schema_optionalKey(KinesisVideoStream),
  }).annotate({ identifier: "StreamProcessorInput" }),
);

export type StreamProcessorInput = typeof StreamProcessorInput.Type;

export const StreamProcessorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KinesisDataStream: Schema_optionalKey(KinesisDataStream),
    S3Destination: Schema_optionalKey(S3Destination),
  }).annotate({ identifier: "StreamProcessorOutput" }),
);

export type StreamProcessorOutput = typeof StreamProcessorOutput.Type;

export const FaceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    AgeRange: Schema_optionalKey(AgeRange),
    Smile: Schema_optionalKey(Smile),
    Eyeglasses: Schema_optionalKey(Eyeglasses),
    Sunglasses: Schema_optionalKey(Sunglasses),
    Gender: Schema_optionalKey(Gender),
    Beard: Schema_optionalKey(Beard),
    Mustache: Schema_optionalKey(Mustache),
    EyesOpen: Schema_optionalKey(EyeOpen),
    MouthOpen: Schema_optionalKey(MouthOpen),
    Emotions: Schema_optionalKey(Schema_Array(Emotion)),
    Landmarks: Schema_optionalKey(Schema_Array(Landmark)),
    Pose: Schema_optionalKey(Pose),
    Quality: Schema_optionalKey(ImageQuality),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    FaceOccluded: Schema_optionalKey(FaceOccluded),
    EyeDirection: Schema_optionalKey(EyeDirection),
  }).annotate({ identifier: "FaceDetail" }),
);

export type FaceDetail = typeof FaceDetail.Type;

export const DetectLabelsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeneralLabels: Schema_optionalKey(GeneralLabelsSettings),
    ImageProperties: Schema_optionalKey(DetectLabelsImagePropertiesSettings),
  }).annotate({ identifier: "DetectLabelsSettings" }),
);

export type DetectLabelsSettings = typeof DetectLabelsSettings.Type;

export const LabelDetectionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeneralLabels: Schema_optionalKey(GeneralLabelsSettings),
  }).annotate({ identifier: "LabelDetectionSettings" }),
);

export type LabelDetectionSettings = typeof LabelDetectionSettings.Type;

export const HumanLoopConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanLoopName: HumanLoopName,
    FlowDefinitionArn: FlowDefinitionArn,
    DataAttributes: Schema_optionalKey(HumanLoopDataAttributes),
  }).annotate({ identifier: "HumanLoopConfig" }),
);

export type HumanLoopConfig = typeof HumanLoopConfig.Type;

export const SegmentDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(SegmentType),
    StartTimestampMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    EndTimestampMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    DurationMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    StartTimecodeSMPTE: Schema_optionalKey(Schema_String),
    EndTimecodeSMPTE: Schema_optionalKey(Schema_String),
    DurationSMPTE: Schema_optionalKey(Schema_String),
    TechnicalCueSegment: Schema_optionalKey(TechnicalCueSegment),
    ShotSegment: Schema_optionalKey(ShotSegment),
    StartFrameNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    EndFrameNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    DurationFrames: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "SegmentDetection" }),
);

export type SegmentDetection = typeof SegmentDetection.Type;

export const StartSegmentDetectionFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TechnicalCueFilter: Schema_optionalKey(StartTechnicalCueDetectionFilter),
      ShotFilter: Schema_optionalKey(StartShotDetectionFilter),
    }).annotate({ identifier: "StartSegmentDetectionFilters" }),
);

export type StartSegmentDetectionFilters =
  typeof StartSegmentDetectionFilters.Type;

export const StreamProcessingStartSelector = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KVSStreamStartSelector: Schema_optionalKey(
        KinesisVideoStreamStartSelector,
      ),
    }).annotate({ identifier: "StreamProcessingStartSelector" }),
);

export type StreamProcessingStartSelector =
  typeof StreamProcessingStartSelector.Type;

export const ProtectiveEquipmentBodyPart = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(BodyPart),
      Confidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      EquipmentDetections: Schema_optionalKey(Schema_Array(EquipmentDetection)),
    }).annotate({ identifier: "ProtectiveEquipmentBodyPart" }),
);

export type ProtectiveEquipmentBodyPart =
  typeof ProtectiveEquipmentBodyPart.Type;

export const SearchUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserMatches: Schema_optionalKey(
      Schema_Array(UserMatch).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    FaceModelVersion: Schema_optionalKey(Schema_String),
    SearchedFace: Schema_optionalKey(SearchedFace),
    SearchedUser: Schema_optionalKey(SearchedUser),
  }),
);

export type SearchUsersResponse = typeof SearchUsersResponse.Type;

export const DetectCustomLabelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomLabels: Schema_optionalKey(Schema_Array(CustomLabel)),
  }),
);

export type DetectCustomLabelsResponse = typeof DetectCustomLabelsResponse.Type;

export const DetectTextResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextDetections: Schema_optionalKey(Schema_Array(TextDetection)),
    TextModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type DetectTextResponse = typeof DetectTextResponse.Type;

export const TextDetectionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TextDetection: Schema_optionalKey(TextDetection),
  }).annotate({ identifier: "TextDetectionResult" }),
);

export type TextDetectionResult = typeof TextDetectionResult.Type;

export const DescribeProjectsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectDescriptions: Schema_optionalKey(Schema_Array(ProjectDescription)),
    NextToken: Schema_optionalKey(ExtendedPaginationToken),
  }),
);

export type DescribeProjectsResponse = typeof DescribeProjectsResponse.Type;

export const LabelDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Label: Schema_optionalKey(Label),
    StartTimestampMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    EndTimestampMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    DurationMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "LabelDetection" }),
);

export type LabelDetection = typeof LabelDetection.Type;

export const DetectLabelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Labels: Schema_optionalKey(Schema_Array(Label)),
    OrientationCorrection: Schema_optionalKey(OrientationCorrection),
    LabelModelVersion: Schema_optionalKey(Schema_String),
    ImageProperties: Schema_optionalKey(DetectLabelsImageProperties),
  }),
);

export type DetectLabelsResponse = typeof DetectLabelsResponse.Type;

export const CreateFaceLivenessSessionRequestSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OutputConfig: Schema_optionalKey(LivenessOutputConfig),
      AuditImagesLimit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
      ChallengePreferences: Schema_optionalKey(
        Schema_Array(ChallengePreference),
      ),
    }).annotate({ identifier: "CreateFaceLivenessSessionRequestSettings" }),
  );

export type CreateFaceLivenessSessionRequestSettings =
  typeof CreateFaceLivenessSessionRequestSettings.Type;

export const SearchFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchedFaceId: Schema_optionalKey(FaceId),
    FaceMatches: Schema_optionalKey(Schema_Array(FaceMatch)),
    FaceModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type SearchFacesResponse = typeof SearchFacesResponse.Type;

export const SearchFacesByImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchedFaceBoundingBox: Schema_optionalKey(BoundingBox),
    SearchedFaceConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    FaceMatches: Schema_optionalKey(Schema_Array(FaceMatch)),
    FaceModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type SearchFacesByImageResponse = typeof SearchFacesByImageResponse.Type;

export const CompareFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceImage: Image,
    TargetImage: Image,
    SimilarityThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    QualityFilter: Schema_optionalKey(QualityFilter),
  }),
);

export type CompareFacesRequest = typeof CompareFacesRequest.Type;

export const DetectCustomLabelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectVersionArn: ProjectVersionArn,
    Image: Image,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MinConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DetectCustomLabelsRequest = typeof DetectCustomLabelsRequest.Type;

export const DetectFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Image: Image,
    Attributes: Schema_optionalKey(Schema_Array(Attribute)),
  }),
);

export type DetectFacesRequest = typeof DetectFacesRequest.Type;

export const DetectProtectiveEquipmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Image: Image,
      SummarizationAttributes: Schema_optionalKey(
        ProtectiveEquipmentSummarizationAttributes,
      ),
    }),
  );

export type DetectProtectiveEquipmentRequest =
  typeof DetectProtectiveEquipmentRequest.Type;

export const DetectTextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Image: Image,
    Filters: Schema_optionalKey(DetectTextFilters),
  }),
);

export type DetectTextRequest = typeof DetectTextRequest.Type;

export const IndexFacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    Image: Image,
    ExternalImageId: Schema_optionalKey(ExternalImageId),
    DetectionAttributes: Schema_optionalKey(Schema_Array(Attribute)),
    MaxFaces: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    QualityFilter: Schema_optionalKey(QualityFilter),
  }),
);

export type IndexFacesRequest = typeof IndexFacesRequest.Type;

export const RecognizeCelebritiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Image: Image,
    }),
);

export type RecognizeCelebritiesRequest =
  typeof RecognizeCelebritiesRequest.Type;

export const SearchFacesByImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    Image: Image,
    MaxFaces: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    FaceMatchThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    QualityFilter: Schema_optionalKey(QualityFilter),
  }),
);

export type SearchFacesByImageRequest = typeof SearchFacesByImageRequest.Type;

export const SearchUsersByImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectionId: CollectionId,
    Image: Image,
    UserMatchThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    MaxUsers: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    QualityFilter: Schema_optionalKey(QualityFilter),
  }),
);

export type SearchUsersByImageRequest = typeof SearchUsersByImageRequest.Type;

export const GetContentModerationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobStatus: Schema_optionalKey(VideoJobStatus),
      StatusMessage: Schema_optionalKey(Schema_String),
      VideoMetadata: Schema_optionalKey(VideoMetadata),
      ModerationLabels: Schema_optionalKey(
        Schema_Array(ContentModerationDetection),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      ModerationModelVersion: Schema_optionalKey(Schema_String),
      JobId: Schema_optionalKey(JobId),
      Video: Schema_optionalKey(Video),
      JobTag: Schema_optionalKey(JobTag),
      GetRequestMetadata: Schema_optionalKey(
        GetContentModerationRequestMetadata,
      ),
    }),
);

export type GetContentModerationResponse =
  typeof GetContentModerationResponse.Type;

export const StartCelebrityRecognitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Video: Video,
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      NotificationChannel: Schema_optionalKey(NotificationChannel),
      JobTag: Schema_optionalKey(JobTag),
    }),
  );

export type StartCelebrityRecognitionRequest =
  typeof StartCelebrityRecognitionRequest.Type;

export const StartContentModerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Video: Video,
      MinConfidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      NotificationChannel: Schema_optionalKey(NotificationChannel),
      JobTag: Schema_optionalKey(JobTag),
    }),
);

export type StartContentModerationRequest =
  typeof StartContentModerationRequest.Type;

export const StartFaceDetectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Video: Video,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    NotificationChannel: Schema_optionalKey(NotificationChannel),
    FaceAttributes: Schema_optionalKey(FaceAttributes),
    JobTag: Schema_optionalKey(JobTag),
  }),
);

export type StartFaceDetectionRequest = typeof StartFaceDetectionRequest.Type;

export const StartFaceSearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Video: Video,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    FaceMatchThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    CollectionId: CollectionId,
    NotificationChannel: Schema_optionalKey(NotificationChannel),
    JobTag: Schema_optionalKey(JobTag),
  }),
);

export type StartFaceSearchRequest = typeof StartFaceSearchRequest.Type;

export const StartPersonTrackingRequest = StartCelebrityRecognitionRequest;

export type StartPersonTrackingRequest = typeof StartPersonTrackingRequest.Type;

export const StartTextDetectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Video: Video,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    NotificationChannel: Schema_optionalKey(NotificationChannel),
    JobTag: Schema_optionalKey(JobTag),
    Filters: Schema_optionalKey(StartTextDetectionFilters),
  }),
);

export type StartTextDetectionRequest = typeof StartTextDetectionRequest.Type;

export const GetFaceLivenessSessionResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: LivenessSessionId,
      Status: LivenessSessionStatus,
      Confidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ReferenceImage: Schema_optionalKey(AuditImage),
      AuditImages: Schema_optionalKey(Schema_Array(AuditImage)),
      Challenge: Schema_optionalKey(Challenge),
      Feedback: Schema_optionalKey(
        Schema_Array(FeedbackItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      Metadata: Schema_optionalKey(SessionMetadata),
    }),
  );

export type GetFaceLivenessSessionResultsResponse =
  typeof GetFaceLivenessSessionResultsResponse.Type;

export const StartMediaAnalysisJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      JobName: Schema_optionalKey(MediaAnalysisJobName),
      OperationsConfig: MediaAnalysisOperationsConfig,
      Input: MediaAnalysisInput,
      OutputConfig: MediaAnalysisOutputConfig,
      KmsKeyId: Schema_optionalKey(KmsKeyId),
    }),
);

export type StartMediaAnalysisJobRequest =
  typeof StartMediaAnalysisJobRequest.Type;

export const GetMediaAnalysisJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: MediaAnalysisJobId,
      JobName: Schema_optionalKey(MediaAnalysisJobName),
      OperationsConfig: MediaAnalysisOperationsConfig,
      Status: MediaAnalysisJobStatus,
      FailureDetails: Schema_optionalKey(MediaAnalysisJobFailureDetails),
      CreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CompletionTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Input: MediaAnalysisInput,
      OutputConfig: MediaAnalysisOutputConfig,
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      Results: Schema_optionalKey(MediaAnalysisResults),
      ManifestSummary: Schema_optionalKey(MediaAnalysisManifestSummary),
    }),
);

export type GetMediaAnalysisJobResponse =
  typeof GetMediaAnalysisJobResponse.Type;

export const MediaAnalysisJobDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: MediaAnalysisJobId,
      JobName: Schema_optionalKey(MediaAnalysisJobName),
      OperationsConfig: MediaAnalysisOperationsConfig,
      Status: MediaAnalysisJobStatus,
      FailureDetails: Schema_optionalKey(MediaAnalysisJobFailureDetails),
      CreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CompletionTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Input: MediaAnalysisInput,
      OutputConfig: MediaAnalysisOutputConfig,
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      Results: Schema_optionalKey(MediaAnalysisResults),
      ManifestSummary: Schema_optionalKey(MediaAnalysisManifestSummary),
    }).annotate({ identifier: "MediaAnalysisJobDescription" }),
);

export type MediaAnalysisJobDescription =
  typeof MediaAnalysisJobDescription.Type;

export const DatasetSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroundTruthManifest: Schema_optionalKey(GroundTruthManifest),
    DatasetArn: Schema_optionalKey(DatasetArn),
  }).annotate({ identifier: "DatasetSource" }),
);

export type DatasetSource = typeof DatasetSource.Type;

export const Asset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroundTruthManifest: Schema_optionalKey(GroundTruthManifest),
  }).annotate({ identifier: "Asset" }),
);

export type Asset = typeof Asset.Type;

export const EvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    F1Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Summary: Schema_optionalKey(Summary),
  }).annotate({ identifier: "EvaluationResult" }),
);

export type EvaluationResult = typeof EvaluationResult.Type;

export const CompareFacesMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Similarity: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Face: Schema_optionalKey(ComparedFace),
  }).annotate({ identifier: "CompareFacesMatch" }),
);

export type CompareFacesMatch = typeof CompareFacesMatch.Type;

export const Celebrity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Urls: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(255),
      ),
    ),
    Name: Schema_optionalKey(Schema_String),
    Id: Schema_optionalKey(RekognitionUniqueId),
    Face: Schema_optionalKey(ComparedFace),
    MatchConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    KnownGender: Schema_optionalKey(KnownGender),
  }).annotate({ identifier: "Celebrity" }),
);

export type Celebrity = typeof Celebrity.Type;

export const CreateStreamProcessorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Input: StreamProcessorInput,
      Output: StreamProcessorOutput,
      Name: StreamProcessorName,
      Settings: StreamProcessorSettings,
      RoleArn: RoleArn,
      Tags: Schema_optionalKey(TagMap),
      NotificationChannel: Schema_optionalKey(
        StreamProcessorNotificationChannel,
      ),
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      RegionsOfInterest: Schema_optionalKey(
        Schema_Array(RegionOfInterest).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      DataSharingPreference: Schema_optionalKey(
        StreamProcessorDataSharingPreference,
      ),
    }),
);

export type CreateStreamProcessorRequest =
  typeof CreateStreamProcessorRequest.Type;

export const DescribeStreamProcessorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(StreamProcessorName),
      StreamProcessorArn: Schema_optionalKey(StreamProcessorArn),
      Status: Schema_optionalKey(StreamProcessorStatus),
      StatusMessage: Schema_optionalKey(Schema_String),
      CreationTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastUpdateTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Input: Schema_optionalKey(StreamProcessorInput),
      Output: Schema_optionalKey(StreamProcessorOutput),
      RoleArn: Schema_optionalKey(RoleArn),
      Settings: Schema_optionalKey(StreamProcessorSettings),
      NotificationChannel: Schema_optionalKey(
        StreamProcessorNotificationChannel,
      ),
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      RegionsOfInterest: Schema_optionalKey(
        Schema_Array(RegionOfInterest).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      DataSharingPreference: Schema_optionalKey(
        StreamProcessorDataSharingPreference,
      ),
    }),
);

export type DescribeStreamProcessorResponse =
  typeof DescribeStreamProcessorResponse.Type;

export const DetectFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceDetails: Schema_optionalKey(Schema_Array(FaceDetail)),
    OrientationCorrection: Schema_optionalKey(OrientationCorrection),
  }),
);

export type DetectFacesResponse = typeof DetectFacesResponse.Type;

export const FaceDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Face: Schema_optionalKey(FaceDetail),
  }).annotate({ identifier: "FaceDetection" }),
);

export type FaceDetection = typeof FaceDetection.Type;

export const FaceRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Face: Schema_optionalKey(Face),
    FaceDetail: Schema_optionalKey(FaceDetail),
  }).annotate({ identifier: "FaceRecord" }),
);

export type FaceRecord = typeof FaceRecord.Type;

export const UnindexedFace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Reasons: Schema_optionalKey(Schema_Array(Reason)),
    FaceDetail: Schema_optionalKey(FaceDetail),
  }).annotate({ identifier: "UnindexedFace" }),
);

export type UnindexedFace = typeof UnindexedFace.Type;

export const SearchedFaceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceDetail: Schema_optionalKey(FaceDetail),
  }).annotate({ identifier: "SearchedFaceDetails" }),
);

export type SearchedFaceDetails = typeof SearchedFaceDetails.Type;

export const UnsearchedFace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceDetails: Schema_optionalKey(FaceDetail),
    Reasons: Schema_optionalKey(Schema_Array(UnsearchedFaceReason)),
  }).annotate({ identifier: "UnsearchedFace" }),
);

export type UnsearchedFace = typeof UnsearchedFace.Type;

export const CelebrityDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Urls: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(255),
      ),
    ),
    Name: Schema_optionalKey(Schema_String),
    Id: Schema_optionalKey(RekognitionUniqueId),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    BoundingBox: Schema_optionalKey(BoundingBox),
    Face: Schema_optionalKey(FaceDetail),
    KnownGender: Schema_optionalKey(KnownGender),
  }).annotate({ identifier: "CelebrityDetail" }),
);

export type CelebrityDetail = typeof CelebrityDetail.Type;

export const PersonDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Index: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    BoundingBox: Schema_optionalKey(BoundingBox),
    Face: Schema_optionalKey(FaceDetail),
  }).annotate({ identifier: "PersonDetail" }),
);

export type PersonDetail = typeof PersonDetail.Type;

export const DetectLabelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Image: Image,
    MaxLabels: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MinConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Features: Schema_optionalKey(
      Schema_Array(DetectLabelsFeatureName).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    Settings: Schema_optionalKey(DetectLabelsSettings),
  }),
);

export type DetectLabelsRequest = typeof DetectLabelsRequest.Type;

export const StartLabelDetectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Video: Video,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    MinConfidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NotificationChannel: Schema_optionalKey(NotificationChannel),
    JobTag: Schema_optionalKey(JobTag),
    Features: Schema_optionalKey(
      Schema_Array(LabelDetectionFeatureName).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    Settings: Schema_optionalKey(LabelDetectionSettings),
  }),
);

export type StartLabelDetectionRequest = typeof StartLabelDetectionRequest.Type;

export const DetectModerationLabelsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Image: Image,
      MinConfidence: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      HumanLoopConfig: Schema_optionalKey(HumanLoopConfig),
      ProjectVersion: Schema_optionalKey(ProjectVersionId),
    }),
);

export type DetectModerationLabelsRequest =
  typeof DetectModerationLabelsRequest.Type;

export const GetSegmentDetectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobStatus: Schema_optionalKey(VideoJobStatus),
      StatusMessage: Schema_optionalKey(Schema_String),
      VideoMetadata: Schema_optionalKey(Schema_Array(VideoMetadata)),
      AudioMetadata: Schema_optionalKey(Schema_Array(AudioMetadata)),
      NextToken: Schema_optionalKey(PaginationToken),
      Segments: Schema_optionalKey(Schema_Array(SegmentDetection)),
      SelectedSegmentTypes: Schema_optionalKey(Schema_Array(SegmentTypeInfo)),
      JobId: Schema_optionalKey(JobId),
      Video: Schema_optionalKey(Video),
      JobTag: Schema_optionalKey(JobTag),
    }),
);

export type GetSegmentDetectionResponse =
  typeof GetSegmentDetectionResponse.Type;

export const StartSegmentDetectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Video: Video,
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      NotificationChannel: Schema_optionalKey(NotificationChannel),
      JobTag: Schema_optionalKey(JobTag),
      Filters: Schema_optionalKey(StartSegmentDetectionFilters),
      SegmentTypes: Schema_Array(SegmentType).check(Schema_isMinLength(1)),
    }),
);

export type StartSegmentDetectionRequest =
  typeof StartSegmentDetectionRequest.Type;

export const StartStreamProcessorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: StreamProcessorName,
      StartSelector: Schema_optionalKey(StreamProcessingStartSelector),
      StopSelector: Schema_optionalKey(StreamProcessingStopSelector),
    }),
);

export type StartStreamProcessorRequest =
  typeof StartStreamProcessorRequest.Type;

export const ProtectiveEquipmentPerson = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BodyParts: Schema_optionalKey(Schema_Array(ProtectiveEquipmentBodyPart)),
    BoundingBox: Schema_optionalKey(BoundingBox),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ProtectiveEquipmentPerson" }),
);

export type ProtectiveEquipmentPerson = typeof ProtectiveEquipmentPerson.Type;

export const GetTextDetectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatus: Schema_optionalKey(VideoJobStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    VideoMetadata: Schema_optionalKey(VideoMetadata),
    TextDetections: Schema_optionalKey(Schema_Array(TextDetectionResult)),
    NextToken: Schema_optionalKey(PaginationToken),
    TextModelVersion: Schema_optionalKey(Schema_String),
    JobId: Schema_optionalKey(JobId),
    Video: Schema_optionalKey(Video),
    JobTag: Schema_optionalKey(JobTag),
  }),
);

export type GetTextDetectionResponse = typeof GetTextDetectionResponse.Type;

export const GetLabelDetectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatus: Schema_optionalKey(VideoJobStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    VideoMetadata: Schema_optionalKey(VideoMetadata),
    NextToken: Schema_optionalKey(PaginationToken),
    Labels: Schema_optionalKey(Schema_Array(LabelDetection)),
    LabelModelVersion: Schema_optionalKey(Schema_String),
    JobId: Schema_optionalKey(JobId),
    Video: Schema_optionalKey(Video),
    JobTag: Schema_optionalKey(JobTag),
    GetRequestMetadata: Schema_optionalKey(GetLabelDetectionRequestMetadata),
  }),
);

export type GetLabelDetectionResponse = typeof GetLabelDetectionResponse.Type;

export const CreateFaceLivenessSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      Settings: Schema_optionalKey(CreateFaceLivenessSessionRequestSettings),
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    }),
  );

export type CreateFaceLivenessSessionRequest =
  typeof CreateFaceLivenessSessionRequest.Type;

export const ListMediaAnalysisJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(ExtendedPaginationToken),
      MediaAnalysisJobs: Schema_Array(MediaAnalysisJobDescription),
    }),
);

export type ListMediaAnalysisJobsResponse =
  typeof ListMediaAnalysisJobsResponse.Type;

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetSource: Schema_optionalKey(DatasetSource),
    DatasetType: DatasetType,
    ProjectArn: ProjectArn,
    Tags: Schema_optionalKey(TagMap),
  }),
);

export type CreateDatasetRequest = typeof CreateDatasetRequest.Type;

export const TrainingData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Assets: Schema_optionalKey(Schema_Array(Asset)),
  }).annotate({ identifier: "TrainingData" }),
);

export type TrainingData = typeof TrainingData.Type;

export const TestingData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Assets: Schema_optionalKey(Schema_Array(Asset)),
    AutoCreate: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "TestingData" }),
);

export type TestingData = typeof TestingData.Type;

export const ValidationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Assets: Schema_optionalKey(Schema_Array(Asset)),
  }).annotate({ identifier: "ValidationData" }),
);

export type ValidationData = typeof ValidationData.Type;

export const CompareFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceImageFace: Schema_optionalKey(ComparedSourceImageFace),
    FaceMatches: Schema_optionalKey(Schema_Array(CompareFacesMatch)),
    UnmatchedFaces: Schema_optionalKey(Schema_Array(ComparedFace)),
    SourceImageOrientationCorrection: Schema_optionalKey(OrientationCorrection),
    TargetImageOrientationCorrection: Schema_optionalKey(OrientationCorrection),
  }),
);

export type CompareFacesResponse = typeof CompareFacesResponse.Type;

export const RecognizeCelebritiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CelebrityFaces: Schema_optionalKey(Schema_Array(Celebrity)),
      UnrecognizedFaces: Schema_optionalKey(Schema_Array(ComparedFace)),
      OrientationCorrection: Schema_optionalKey(OrientationCorrection),
    }),
);

export type RecognizeCelebritiesResponse =
  typeof RecognizeCelebritiesResponse.Type;

export const GetFaceDetectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatus: Schema_optionalKey(VideoJobStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    VideoMetadata: Schema_optionalKey(VideoMetadata),
    NextToken: Schema_optionalKey(PaginationToken),
    Faces: Schema_optionalKey(Schema_Array(FaceDetection)),
    JobId: Schema_optionalKey(JobId),
    Video: Schema_optionalKey(Video),
    JobTag: Schema_optionalKey(JobTag),
  }),
);

export type GetFaceDetectionResponse = typeof GetFaceDetectionResponse.Type;

export const IndexFacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaceRecords: Schema_optionalKey(Schema_Array(FaceRecord)),
    OrientationCorrection: Schema_optionalKey(OrientationCorrection),
    FaceModelVersion: Schema_optionalKey(Schema_String),
    UnindexedFaces: Schema_optionalKey(Schema_Array(UnindexedFace)),
  }),
);

export type IndexFacesResponse = typeof IndexFacesResponse.Type;

export const SearchUsersByImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserMatches: Schema_optionalKey(
      Schema_Array(UserMatch).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    FaceModelVersion: Schema_optionalKey(Schema_String),
    SearchedFace: Schema_optionalKey(SearchedFaceDetails),
    UnsearchedFaces: Schema_optionalKey(Schema_Array(UnsearchedFace)),
  }),
);

export type SearchUsersByImageResponse = typeof SearchUsersByImageResponse.Type;

export const CelebrityRecognition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Celebrity: Schema_optionalKey(CelebrityDetail),
  }).annotate({ identifier: "CelebrityRecognition" }),
);

export type CelebrityRecognition = typeof CelebrityRecognition.Type;

export const PersonMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Person: Schema_optionalKey(PersonDetail),
    FaceMatches: Schema_optionalKey(Schema_Array(FaceMatch)),
  }).annotate({ identifier: "PersonMatch" }),
);

export type PersonMatch = typeof PersonMatch.Type;

export const PersonDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Person: Schema_optionalKey(PersonDetail),
  }).annotate({ identifier: "PersonDetection" }),
);

export type PersonDetection = typeof PersonDetection.Type;

export const DetectProtectiveEquipmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProtectiveEquipmentModelVersion: Schema_optionalKey(Schema_String),
      Persons: Schema_optionalKey(Schema_Array(ProtectiveEquipmentPerson)),
      Summary: Schema_optionalKey(ProtectiveEquipmentSummary),
    }),
  );

export type DetectProtectiveEquipmentResponse =
  typeof DetectProtectiveEquipmentResponse.Type;

export const CreateProjectVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProjectArn: ProjectArn,
      VersionName: VersionName,
      OutputConfig: OutputConfig,
      TrainingData: Schema_optionalKey(TrainingData),
      TestingData: Schema_optionalKey(TestingData),
      Tags: Schema_optionalKey(TagMap),
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      VersionDescription: Schema_optionalKey(VersionDescription),
      FeatureConfig: Schema_optionalKey(CustomizationFeatureConfig),
    }),
);

export type CreateProjectVersionRequest =
  typeof CreateProjectVersionRequest.Type;

export const TrainingDataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Input: Schema_optionalKey(TrainingData),
    Output: Schema_optionalKey(TrainingData),
    Validation: Schema_optionalKey(ValidationData),
  }).annotate({ identifier: "TrainingDataResult" }),
);

export type TrainingDataResult = typeof TrainingDataResult.Type;

export const TestingDataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Input: Schema_optionalKey(TestingData),
    Output: Schema_optionalKey(TestingData),
    Validation: Schema_optionalKey(ValidationData),
  }).annotate({ identifier: "TestingDataResult" }),
);

export type TestingDataResult = typeof TestingDataResult.Type;

export const GetCelebrityRecognitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobStatus: Schema_optionalKey(VideoJobStatus),
      StatusMessage: Schema_optionalKey(Schema_String),
      VideoMetadata: Schema_optionalKey(VideoMetadata),
      NextToken: Schema_optionalKey(PaginationToken),
      Celebrities: Schema_optionalKey(Schema_Array(CelebrityRecognition)),
      JobId: Schema_optionalKey(JobId),
      Video: Schema_optionalKey(Video),
      JobTag: Schema_optionalKey(JobTag),
    }),
);

export type GetCelebrityRecognitionResponse =
  typeof GetCelebrityRecognitionResponse.Type;

export const GetFaceSearchResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatus: Schema_optionalKey(VideoJobStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(PaginationToken),
    VideoMetadata: Schema_optionalKey(VideoMetadata),
    Persons: Schema_optionalKey(Schema_Array(PersonMatch)),
    JobId: Schema_optionalKey(JobId),
    Video: Schema_optionalKey(Video),
    JobTag: Schema_optionalKey(JobTag),
  }),
);

export type GetFaceSearchResponse = typeof GetFaceSearchResponse.Type;

export const GetPersonTrackingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatus: Schema_optionalKey(VideoJobStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    VideoMetadata: Schema_optionalKey(VideoMetadata),
    NextToken: Schema_optionalKey(PaginationToken),
    Persons: Schema_optionalKey(Schema_Array(PersonDetection)),
    JobId: Schema_optionalKey(JobId),
    Video: Schema_optionalKey(Video),
    JobTag: Schema_optionalKey(JobTag),
  }),
);

export type GetPersonTrackingResponse = typeof GetPersonTrackingResponse.Type;

export const ProjectVersionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectVersionArn: Schema_optionalKey(ProjectVersionArn),
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MinInferenceUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Status: Schema_optionalKey(ProjectVersionStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    BillableTrainingTimeInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TrainingEndTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OutputConfig: Schema_optionalKey(OutputConfig),
    TrainingDataResult: Schema_optionalKey(TrainingDataResult),
    TestingDataResult: Schema_optionalKey(TestingDataResult),
    EvaluationResult: Schema_optionalKey(EvaluationResult),
    ManifestSummary: Schema_optionalKey(GroundTruthManifest),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    MaxInferenceUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    SourceProjectVersionArn: Schema_optionalKey(ProjectVersionArn),
    VersionDescription: Schema_optionalKey(VersionDescription),
    Feature: Schema_optionalKey(CustomizationFeature),
    BaseModelVersion: Schema_optionalKey(Schema_String),
    FeatureConfig: Schema_optionalKey(CustomizationFeatureConfig),
  }).annotate({ identifier: "ProjectVersionDescription" }),
);

export type ProjectVersionDescription = typeof ProjectVersionDescription.Type;

export const DescribeProjectVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProjectVersionDescriptions: Schema_optionalKey(
        Schema_Array(ProjectVersionDescription),
      ),
      NextToken: Schema_optionalKey(ExtendedPaginationToken),
    }),
);

export type DescribeProjectVersionsResponse =
  typeof DescribeProjectVersionsResponse.Type;
