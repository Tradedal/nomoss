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
  isPattern(new globalThis.RegExp("^[0-9A-Za-z\\-_]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z]+-)+\\d+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^!?[a-zA-Z0-9 :_@\\/\\+=\\.\\-!]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+h$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z\\(\\)#\\?\\*\\-\\/, ]+$", "u")),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const InvalidRequestException = InvalidParameterException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const LimitExceededException = InvalidParameterException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = InvalidParameterException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InternalServiceError = InvalidParameterException;

export type InternalServiceError = typeof InternalServiceError.Type;

export const DecryptionFailure = InvalidParameterException;

export type DecryptionFailure = typeof DecryptionFailure.Type;

export const InvalidNextTokenException = InvalidParameterException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const EncryptionFailure = InvalidParameterException;

export type EncryptionFailure = typeof EncryptionFailure.Type;

export const MalformedPolicyDocumentException = InvalidParameterException;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const PreconditionNotMetException = InvalidParameterException;

export type PreconditionNotMetException =
  typeof PreconditionNotMetException.Type;

export const ResourceExistsException = InvalidParameterException;

export type ResourceExistsException = typeof ResourceExistsException.Type;

export const PublicPolicyException = InvalidParameterException;

export type PublicPolicyException = typeof PublicPolicyException.Type;

export const SecretIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "SecretIdType" }),
  ),
);

export type SecretIdType = typeof SecretIdType.Type;

export const SecretARNType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "SecretARNType" }),
  ),
);

export type SecretARNType = typeof SecretARNType.Type;

export const ReplicaRestrictionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SameOrg"), Literal("NoRestriction")]).annotate({
    identifier: "ReplicaRestrictionType",
  }),
);

export type ReplicaRestrictionType = typeof ReplicaRestrictionType.Type;

export const RoleARNType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "RoleARNType" }),
  ),
);

export type RoleARNType = typeof RoleARNType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InSync"),
    Literal("Failed"),
    Literal("InProgress"),
    Literal("Pending"),
    Literal("Detached"),
  ]).annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const NextTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "NextTokenType" }),
  ),
);

export type NextTokenType = typeof NextTokenType.Type;

export const SecretNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "SecretNameType" }),
  ),
);

export type SecretNameType = typeof SecretNameType.Type;

export const SecretVersionIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(64).annotate({ identifier: "SecretVersionIdType" }),
  ),
);

export type SecretVersionIdType = typeof SecretVersionIdType.Type;

export const NameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "NameType" }),
  ),
);

export type NameType = typeof NameType.Type;

export const ClientRequestTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(64).annotate({ identifier: "ClientRequestTokenType" }),
  ),
);

export type ClientRequestTokenType = typeof ClientRequestTokenType.Type;

export const DescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "DescriptionType" }),
  ),
);

export type DescriptionType = typeof DescriptionType.Type;

export const KmsKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "KmsKeyIdType" }),
  ),
);

export type KmsKeyIdType = typeof KmsKeyIdType.Type;

export const SecretBinaryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65536).annotate({ identifier: "SecretBinaryType" }),
  ),
);

export type SecretBinaryType = typeof SecretBinaryType.Type;

export const SecretStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(65536).annotate({ identifier: "SecretStringType" }),
  ),
);

export type SecretStringType = typeof SecretStringType.Type;

export const MedeaTypeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "MedeaTypeType" }),
  ),
);

export type MedeaTypeType = typeof MedeaTypeType.Type;

export const ResourcePolicyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ResourcePolicyNameType" }),
  ),
);

export type ResourcePolicyNameType = typeof ResourcePolicyNameType.Type;

export const RotationLambdaARNType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "RotationLambdaARNType" }),
  ),
);

export type RotationLambdaARNType = typeof RotationLambdaARNType.Type;

export const OwningServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "OwningServiceType" }),
  ),
);

export type OwningServiceType = typeof OwningServiceType.Type;

export const RegionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "RegionType" }),
  ),
);

export type RegionType = typeof RegionType.Type;

export const ExcludeCharactersType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "ExcludeCharactersType" }),
  ),
);

export type ExcludeCharactersType = typeof ExcludeCharactersType.Type;

export const RandomPasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "RandomPasswordType" }),
  ),
);

export type RandomPasswordType = typeof RandomPasswordType.Type;

export const NonEmptyResourcePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20480).annotate({
      identifier: "NonEmptyResourcePolicyType",
    }),
  ),
);

export type NonEmptyResourcePolicyType = typeof NonEmptyResourcePolicyType.Type;

export const SecretVersionStageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "SecretVersionStageType" }),
  ),
);

export type SecretVersionStageType = typeof SecretVersionStageType.Type;

export const SortOrderType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("asc"), Literal("desc")]).annotate({
    identifier: "SortOrderType",
  }),
);

export type SortOrderType = typeof SortOrderType.Type;

export const SortByType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("created-date"),
    Literal("last-accessed-date"),
    Literal("last-changed-date"),
    Literal("name"),
  ]).annotate({ identifier: "SortByType" }),
);

export type SortByType = typeof SortByType.Type;

export const RotationTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(36),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "RotationTokenType" }),
  ),
);

export type RotationTokenType = typeof RotationTokenType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKeyType" }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const FilterNameStringType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("description"),
    Literal("name"),
    Literal("tag-key"),
    Literal("tag-value"),
    Literal("primary-region"),
    Literal("owning-service"),
    Literal("all"),
  ]).annotate({ identifier: "FilterNameStringType" }),
);

export type FilterNameStringType = typeof FilterNameStringType.Type;

export const FilterValueStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "FilterValueStringType" }),
  ),
);

export type FilterValueStringType = typeof FilterValueStringType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValueType" }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const StatusMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "StatusMessageType" }),
  ),
);

export type StatusMessageType = typeof StatusMessageType.Type;

export const DurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(3),
    schemaPattern_5.annotate({ identifier: "DurationType" }),
  ),
);

export type DurationType = typeof DurationType.Type;

export const ScheduleExpressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ScheduleExpressionType" }),
  ),
);

export type ScheduleExpressionType = typeof ScheduleExpressionType.Type;

export const ExternalSecretRotationMetadataItemKeyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "ExternalSecretRotationMetadataItemKeyType",
      }),
    ),
  );

export type ExternalSecretRotationMetadataItemKeyType =
  typeof ExternalSecretRotationMetadataItemKeyType.Type;

export const ExternalSecretRotationMetadataItemValueType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "ExternalSecretRotationMetadataItemValueType",
      }),
    ),
  );

export type ExternalSecretRotationMetadataItemValueType =
  typeof ExternalSecretRotationMetadataItemValueType.Type;

export const CancelRotateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
  }),
);

export type CancelRotateSecretRequest = typeof CancelRotateSecretRequest.Type;

export const DeleteSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    RecoveryWindowInDays: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    ForceDeleteWithoutRecovery: optionalKey(Schema_Boolean),
  }),
);

export type DeleteSecretRequest = typeof DeleteSecretRequest.Type;

export const DescribeSecretRequest = CancelRotateSecretRequest;

export type DescribeSecretRequest = typeof DescribeSecretRequest.Type;

export const RestoreSecretRequest = CancelRotateSecretRequest;

export type RestoreSecretRequest = typeof RestoreSecretRequest.Type;

export const StopReplicationToReplicaRequest = CancelRotateSecretRequest;

export type StopReplicationToReplicaRequest =
  typeof StopReplicationToReplicaRequest.Type;

export const APIErrorType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: optionalKey(SecretIdType),
    ErrorCode: optionalKey(Schema_String),
    Message: optionalKey(Schema_String),
  }).annotate({ identifier: "APIErrorType" }),
);

export type APIErrorType = typeof APIErrorType.Type;

export const DisassociateCrossAccountReplicaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecretId: SecretIdType,
      CrossAccountReplicaARN: SecretARNType,
    }),
  );

export type DisassociateCrossAccountReplicaRequest =
  typeof DisassociateCrossAccountReplicaRequest.Type;

export const DisassociateCrossAccountReplicaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ARN: optionalKey(SecretARNType),
      CrossAccountReplicaARN: optionalKey(SecretARNType),
    }),
  );

export type DisassociateCrossAccountReplicaResponse =
  typeof DisassociateCrossAccountReplicaResponse.Type;

export const StopReplicationToReplicaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ARN: optionalKey(SecretARNType),
    }),
  );

export type StopReplicationToReplicaResponse =
  typeof StopReplicationToReplicaResponse.Type;

export const AssociateCrossAccountReplicaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecretId: SecretIdType,
      CrossAccountReplicaARN: SecretARNType,
      ReplicaRestriction: optionalKey(ReplicaRestrictionType),
      ReplicationRoleARN: optionalKey(RoleARNType),
    }),
  );

export type AssociateCrossAccountReplicaRequest =
  typeof AssociateCrossAccountReplicaRequest.Type;

export const AssociateCrossAccountReplicaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ARN: optionalKey(SecretARNType),
      CrossAccountReplicaARN: optionalKey(SecretARNType),
      ReplicationStatus: optionalKey(StatusType),
    }),
  );

export type AssociateCrossAccountReplicaResponse =
  typeof AssociateCrossAccountReplicaResponse.Type;

export const ListResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretId: SecretIdType,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(NextTokenType),
    }),
);

export type ListResourcePoliciesRequest =
  typeof ListResourcePoliciesRequest.Type;

export const ListSecretVersionIdsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretId: SecretIdType,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(NextTokenType),
      IncludeDeprecated: optionalKey(Schema_Boolean),
    }),
);

export type ListSecretVersionIdsRequest =
  typeof ListSecretVersionIdsRequest.Type;

export const DeleteSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    DeletionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DeleteSecretResponse = typeof DeleteSecretResponse.Type;

export const RestoreSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
  }),
);

export type RestoreSecretResponse = typeof RestoreSecretResponse.Type;

export const UpdateSecretVersionStageResponse = RestoreSecretResponse;

export type UpdateSecretVersionStageResponse =
  typeof UpdateSecretVersionStageResponse.Type;

export const CancelRotateSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    VersionId: optionalKey(SecretVersionIdType),
  }),
);

export type CancelRotateSecretResponse = typeof CancelRotateSecretResponse.Type;

export const RotateSecretResponse = CancelRotateSecretResponse;

export type RotateSecretResponse = typeof RotateSecretResponse.Type;

export const UpdateSecretResponse = CancelRotateSecretResponse;

export type UpdateSecretResponse = typeof UpdateSecretResponse.Type;

export const ValidationErrorsEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CheckName: optionalKey(NameType),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ValidationErrorsEntry" }),
);

export type ValidationErrorsEntry = typeof ValidationErrorsEntry.Type;

export const UpdateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    ClientRequestToken: optionalKey(ClientRequestTokenType),
    Description: optionalKey(DescriptionType),
    KmsKeyId: optionalKey(KmsKeyIdType),
    SecretBinary: optionalKey(SecretBinaryType),
    SecretString: optionalKey(SecretStringType),
    Type: optionalKey(MedeaTypeType),
  }),
);

export type UpdateSecretRequest = typeof UpdateSecretRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretId: SecretIdType,
      PolicyName: optionalKey(ResourcePolicyNameType),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ARN: optionalKey(SecretARNType),
      Name: optionalKey(NameType),
      PolicyName: optionalKey(ResourcePolicyNameType),
    }),
);

export type DeleteResourcePolicyResponse =
  typeof DeleteResourcePolicyResponse.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = DeleteResourcePolicyResponse;

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const ResourcePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: optionalKey(ResourcePolicyNameType),
  }).annotate({ identifier: "ResourcePolicySummary" }),
);

export type ResourcePolicySummary = typeof ResourcePolicySummary.Type;

export const RemoveRegionsFromReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecretId: SecretIdType,
      RemoveReplicaRegions: Schema_Array(RegionType).check(isMinLength(1)),
    }),
  );

export type RemoveRegionsFromReplicationRequest =
  typeof RemoveRegionsFromReplicationRequest.Type;

export const ReplicaRegionType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(RegionType),
    KmsKeyId: optionalKey(KmsKeyIdType),
  }).annotate({ identifier: "ReplicaRegionType" }),
);

export type ReplicaRegionType = typeof ReplicaRegionType.Type;

export const GetRandomPasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PasswordLength: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    ExcludeCharacters: optionalKey(ExcludeCharactersType),
    ExcludeNumbers: optionalKey(Schema_Boolean),
    ExcludePunctuation: optionalKey(Schema_Boolean),
    ExcludeUppercase: optionalKey(Schema_Boolean),
    ExcludeLowercase: optionalKey(Schema_Boolean),
    IncludeSpace: optionalKey(Schema_Boolean),
    RequireEachIncludedType: optionalKey(Schema_Boolean),
  }),
);

export type GetRandomPasswordRequest = typeof GetRandomPasswordRequest.Type;

export const GetRandomPasswordResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RandomPassword: optionalKey(RandomPasswordType),
  }),
);

export type GetRandomPasswordResponse = typeof GetRandomPasswordResponse.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(NameType),
    ResourcePolicy: optionalKey(NonEmptyResourcePolicyType),
    PolicyName: optionalKey(ResourcePolicyNameType),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    ResourcePolicy: NonEmptyResourcePolicyType,
    PolicyName: optionalKey(ResourcePolicyNameType),
    BlockPublicPolicy: optionalKey(Schema_Boolean),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const ValidateResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretId: optionalKey(SecretIdType),
      ResourcePolicy: NonEmptyResourcePolicyType,
    }),
);

export type ValidateResourcePolicyRequest =
  typeof ValidateResourcePolicyRequest.Type;

export const GetSecretValueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    VersionId: optionalKey(SecretVersionIdType),
    VersionStage: optionalKey(SecretVersionStageType),
  }),
);

export type GetSecretValueRequest = typeof GetSecretValueRequest.Type;

export const GetSecretValueResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    VersionId: optionalKey(SecretVersionIdType),
    SecretBinary: optionalKey(SecretBinaryType),
    SecretString: optionalKey(SecretStringType),
    VersionStages: optionalKey(
      Schema_Array(SecretVersionStageType).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetSecretValueResponse = typeof GetSecretValueResponse.Type;

export const PutSecretValueResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    VersionId: optionalKey(SecretVersionIdType),
    VersionStages: optionalKey(
      Schema_Array(SecretVersionStageType).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
  }),
);

export type PutSecretValueResponse = typeof PutSecretValueResponse.Type;

export const UpdateSecretVersionStageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretId: SecretIdType,
      VersionStage: SecretVersionStageType,
      RemoveFromVersionId: optionalKey(SecretVersionIdType),
      MoveToVersionId: optionalKey(SecretVersionIdType),
    }),
);

export type UpdateSecretVersionStageRequest =
  typeof UpdateSecretVersionStageRequest.Type;

export const SecretValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    VersionId: optionalKey(SecretVersionIdType),
    SecretBinary: optionalKey(SecretBinaryType),
    SecretString: optionalKey(SecretStringType),
    VersionStages: optionalKey(
      Schema_Array(SecretVersionStageType).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SecretValueEntry" }),
);

export type SecretValueEntry = typeof SecretValueEntry.Type;

export const SecretVersionsToStagesMapType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Array(SecretVersionStageType).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ).check(
      isPropertyNames(
        Schema_String.check(isMinCodePoints(32), isMaxCodePoints(64)),
      ).annotate({
        identifier: "SecretVersionsToStagesMapType",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SecretVersionsToStagesMapType =
  typeof SecretVersionsToStagesMapType.Type;

export const SecretVersionsListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VersionId: optionalKey(SecretVersionIdType),
    VersionStages: optionalKey(
      Schema_Array(SecretVersionStageType).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
    LastAccessedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    KmsKeyIds: optionalKey(Schema_Array(KmsKeyIdType)),
  }).annotate({ identifier: "SecretVersionsListEntry" }),
);

export type SecretVersionsListEntry = typeof SecretVersionsListEntry.Type;

export const PutSecretValueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    ClientRequestToken: optionalKey(ClientRequestTokenType),
    SecretBinary: optionalKey(SecretBinaryType),
    SecretString: optionalKey(SecretStringType),
    VersionStages: optionalKey(
      Schema_Array(SecretVersionStageType).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
    RotationToken: optionalKey(RotationTokenType),
  }),
);

export type PutSecretValueRequest = typeof PutSecretValueRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    TagKeys: Schema_Array(TagKeyType),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(FilterNameStringType),
    Values: optionalKey(
      Schema_Array(FilterValueStringType).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKeyType),
    Value: optionalKey(TagValueType),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ReplicationStatusType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(RegionType),
    KmsKeyId: optionalKey(KmsKeyIdType),
    Status: optionalKey(StatusType),
    StatusMessage: optionalKey(StatusMessageType),
    LastAccessedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReplicationStatusType" }),
);

export type ReplicationStatusType = typeof ReplicationStatusType.Type;

export const CrossAccountPrimaryType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimarySecretARN: optionalKey(SecretARNType),
    ReplicationStatus: optionalKey(StatusType),
    StatusMessage: optionalKey(StatusMessageType),
  }).annotate({ identifier: "CrossAccountPrimaryType" }),
);

export type CrossAccountPrimaryType = typeof CrossAccountPrimaryType.Type;

export const CrossAccountReplicaEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplicaSecretARN: optionalKey(SecretARNType),
    ReplicationRoleARN: optionalKey(RoleARNType),
    ReplicationStatus: optionalKey(StatusType),
    StatusMessage: optionalKey(StatusMessageType),
  }).annotate({ identifier: "CrossAccountReplicaEntry" }),
);

export type CrossAccountReplicaEntry = typeof CrossAccountReplicaEntry.Type;

export const RotationRulesType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutomaticallyAfterDays: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Duration: optionalKey(DurationType),
    ScheduleExpression: optionalKey(ScheduleExpressionType),
  }).annotate({ identifier: "RotationRulesType" }),
);

export type RotationRulesType = typeof RotationRulesType.Type;

export const ExternalSecretRotationMetadataItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: optionalKey(ExternalSecretRotationMetadataItemKeyType),
      Value: optionalKey(ExternalSecretRotationMetadataItemValueType),
    }).annotate({ identifier: "ExternalSecretRotationMetadataItem" }),
  );

export type ExternalSecretRotationMetadataItem =
  typeof ExternalSecretRotationMetadataItem.Type;

export const ValidateResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyValidationPassed: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ValidationErrors: optionalKey(Schema_Array(ValidationErrorsEntry)),
    }),
);

export type ValidateResourcePolicyResponse =
  typeof ValidateResourcePolicyResponse.Type;

export const ListResourcePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourcePolicies: Schema_Array(ResourcePolicySummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(NextTokenType),
    }),
);

export type ListResourcePoliciesResponse =
  typeof ListResourcePoliciesResponse.Type;

export const ReplicateSecretToRegionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretId: SecretIdType,
      AddReplicaRegions: Schema_Array(ReplicaRegionType).check(isMinLength(1)),
      ForceOverwriteReplicaSecret: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type ReplicateSecretToRegionsRequest =
  typeof ReplicateSecretToRegionsRequest.Type;

export const BatchGetSecretValueResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SecretValues: optionalKey(Schema_Array(SecretValueEntry)),
      NextToken: optionalKey(NextTokenType),
      Errors: optionalKey(Schema_Array(APIErrorType)),
    }),
);

export type BatchGetSecretValueResponse =
  typeof BatchGetSecretValueResponse.Type;

export const ListSecretVersionIdsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Versions: optionalKey(Schema_Array(SecretVersionsListEntry)),
      NextToken: optionalKey(NextTokenType),
      ARN: optionalKey(SecretARNType),
      Name: optionalKey(SecretNameType),
    }),
);

export type ListSecretVersionIdsResponse =
  typeof ListSecretVersionIdsResponse.Type;

export const BatchGetSecretValueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretIdList: optionalKey(
      Schema_Array(SecretIdType).check(isMinLength(1), isMaxLength(20)),
    ),
    Filters: optionalKey(
      Schema_Array(Filter).check(isMinLength(0), isMaxLength(10)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    NextToken: optionalKey(NextTokenType),
  }),
);

export type BatchGetSecretValueRequest = typeof BatchGetSecretValueRequest.Type;

export const ListSecretsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludePlannedDeletion: optionalKey(Schema_Boolean),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(NextTokenType),
    Filters: optionalKey(
      Schema_Array(Filter).check(isMinLength(0), isMaxLength(10)),
    ),
    SortOrder: optionalKey(SortOrderType),
    SortBy: optionalKey(SortByType),
  }),
);

export type ListSecretsRequest = typeof ListSecretsRequest.Type;

export const CreateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameType,
    ClientRequestToken: optionalKey(ClientRequestTokenType),
    Description: optionalKey(DescriptionType),
    KmsKeyId: optionalKey(KmsKeyIdType),
    SecretBinary: optionalKey(SecretBinaryType),
    SecretString: optionalKey(SecretStringType),
    Tags: optionalKey(Schema_Array(Tag)),
    AddReplicaRegions: optionalKey(
      Schema_Array(ReplicaRegionType).check(isMinLength(1)),
    ),
    ForceOverwriteReplicaSecret: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Type: optionalKey(MedeaTypeType),
    CrossAccountPrimaryARN: optionalKey(SecretARNType),
  }),
);

export type CreateSecretRequest = typeof CreateSecretRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    VersionId: optionalKey(SecretVersionIdType),
    ReplicationStatus: optionalKey(Schema_Array(ReplicationStatusType)),
  }),
);

export type CreateSecretResponse = typeof CreateSecretResponse.Type;

export const RemoveRegionsFromReplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ARN: optionalKey(SecretARNType),
      ReplicationStatus: optionalKey(Schema_Array(ReplicationStatusType)),
    }),
  );

export type RemoveRegionsFromReplicationResponse =
  typeof RemoveRegionsFromReplicationResponse.Type;

export const ReplicateSecretToRegionsResponse =
  RemoveRegionsFromReplicationResponse;

export type ReplicateSecretToRegionsResponse =
  typeof ReplicateSecretToRegionsResponse.Type;

export const DescribeSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    Type: optionalKey(MedeaTypeType),
    Description: optionalKey(DescriptionType),
    KmsKeyId: optionalKey(KmsKeyIdType),
    RotationEnabled: optionalKey(Schema_Boolean),
    RotationLambdaARN: optionalKey(RotationLambdaARNType),
    RotationRules: optionalKey(RotationRulesType),
    ExternalSecretRotationMetadata: optionalKey(
      Schema_Array(ExternalSecretRotationMetadataItem),
    ),
    ExternalSecretRotationRoleArn: optionalKey(RoleARNType),
    LastRotatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastChangedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAccessedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeletedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NextRotationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Tags: optionalKey(Schema_Array(Tag)),
    VersionIdsToStages: optionalKey(SecretVersionsToStagesMapType),
    OwningService: optionalKey(OwningServiceType),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PrimaryRegion: optionalKey(RegionType),
    ReplicationStatus: optionalKey(Schema_Array(ReplicationStatusType)),
    CrossAccountPrimary: optionalKey(CrossAccountPrimaryType),
    CrossAccountReplicas: optionalKey(
      Schema_Array(CrossAccountReplicaEntry).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
  }),
);

export type DescribeSecretResponse = typeof DescribeSecretResponse.Type;

export const RotateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretId: SecretIdType,
    ClientRequestToken: optionalKey(ClientRequestTokenType),
    RotationLambdaARN: optionalKey(RotationLambdaARNType),
    RotationRules: optionalKey(RotationRulesType),
    ExternalSecretRotationMetadata: optionalKey(
      Schema_Array(ExternalSecretRotationMetadataItem),
    ),
    ExternalSecretRotationRoleArn: optionalKey(RoleARNType),
    RotateImmediately: optionalKey(Schema_Boolean),
  }),
);

export type RotateSecretRequest = typeof RotateSecretRequest.Type;

export const SecretListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: optionalKey(SecretARNType),
    Name: optionalKey(SecretNameType),
    Type: optionalKey(MedeaTypeType),
    Description: optionalKey(DescriptionType),
    KmsKeyId: optionalKey(KmsKeyIdType),
    RotationEnabled: optionalKey(Schema_Boolean),
    RotationLambdaARN: optionalKey(RotationLambdaARNType),
    RotationRules: optionalKey(RotationRulesType),
    ExternalSecretRotationMetadata: optionalKey(
      Schema_Array(ExternalSecretRotationMetadataItem),
    ),
    ExternalSecretRotationRoleArn: optionalKey(RoleARNType),
    LastRotatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastChangedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAccessedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeletedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NextRotationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Tags: optionalKey(Schema_Array(Tag)),
    SecretVersionsToStages: optionalKey(SecretVersionsToStagesMapType),
    OwningService: optionalKey(OwningServiceType),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PrimaryRegion: optionalKey(RegionType),
  }).annotate({ identifier: "SecretListEntry" }),
);

export type SecretListEntry = typeof SecretListEntry.Type;

export const ListSecretsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecretList: optionalKey(Schema_Array(SecretListEntry)),
    NextToken: optionalKey(NextTokenType),
  }),
);

export type ListSecretsResponse = typeof ListSecretsResponse.Type;
