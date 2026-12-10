// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-z]+-)+\\d+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^!?[a-zA-Z0-9 :_@\\/\\+=\\.\\-!]*$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]+h$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9A-Za-z\\(\\)#\\?\\*\\-\\/, ]+$", "u"),
  ),
);

export const DecryptionFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type DecryptionFailure = typeof DecryptionFailure.Type;

export const InvalidNextTokenException = DecryptionFailure;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const InvalidParameterException = DecryptionFailure;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const InvalidRequestException = DecryptionFailure;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = DecryptionFailure;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InternalServiceError = DecryptionFailure;

export type InternalServiceError = typeof InternalServiceError.Type;

export const EncryptionFailure = DecryptionFailure;

export type EncryptionFailure = typeof EncryptionFailure.Type;

export const LimitExceededException = DecryptionFailure;

export type LimitExceededException = typeof LimitExceededException.Type;

export const MalformedPolicyDocumentException = DecryptionFailure;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const PreconditionNotMetException = DecryptionFailure;

export type PreconditionNotMetException =
  typeof PreconditionNotMetException.Type;

export const ResourceExistsException = DecryptionFailure;

export type ResourceExistsException = typeof ResourceExistsException.Type;

export const PublicPolicyException = DecryptionFailure;

export type PublicPolicyException = typeof PublicPolicyException.Type;

export const SecretIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "SecretIdType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type SecretIdType = typeof SecretIdType.Type;

export const NextTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "NextTokenType",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type NextTokenType = typeof NextTokenType.Type;

export const SecretARNType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "SecretARNType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type SecretARNType = typeof SecretARNType.Type;

export const SecretNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "SecretNameType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type SecretNameType = typeof SecretNameType.Type;

export const SecretVersionIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(32).annotate({
      expected: "a string with at least 32 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "SecretVersionIdType",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type SecretVersionIdType = typeof SecretVersionIdType.Type;

export const NameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "NameType",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type NameType = typeof NameType.Type;

export const ClientRequestTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(32).annotate({
      expected: "a string with at least 32 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ClientRequestTokenType",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ClientRequestTokenType = typeof ClientRequestTokenType.Type;

export const DescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "DescriptionType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type DescriptionType = typeof DescriptionType.Type;

export const KmsKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "KmsKeyIdType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type KmsKeyIdType = typeof KmsKeyIdType.Type;

export const SecretBinaryType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(65536).annotate({
      identifier: "SecretBinaryType",
      expected: "a string with at most 65536 code points",
    }),
  ),
);

export type SecretBinaryType = typeof SecretBinaryType.Type;

export const SecretStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(65536).annotate({
      identifier: "SecretStringType",
      expected: "a string with at most 65536 code points",
    }),
  ),
);

export type SecretStringType = typeof SecretStringType.Type;

export const MedeaTypeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "MedeaTypeType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type MedeaTypeType = typeof MedeaTypeType.Type;

export const RotationLambdaARNType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "RotationLambdaARNType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type RotationLambdaARNType = typeof RotationLambdaARNType.Type;

export const RoleARNType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "RoleARNType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type RoleARNType = typeof RoleARNType.Type;

export const OwningServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "OwningServiceType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type OwningServiceType = typeof OwningServiceType.Type;

export const RegionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "RegionType" }),
  ),
);

export type RegionType = typeof RegionType.Type;

export const ExcludeCharactersType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "ExcludeCharactersType",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type ExcludeCharactersType = typeof ExcludeCharactersType.Type;

export const RandomPasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "RandomPasswordType",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type RandomPasswordType = typeof RandomPasswordType.Type;

export const NonEmptyResourcePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(20480).annotate({
      identifier: "NonEmptyResourcePolicyType",
      expected: "a string with at most 20480 code points",
    }),
  ),
);

export type NonEmptyResourcePolicyType = typeof NonEmptyResourcePolicyType.Type;

export const SecretVersionStageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "SecretVersionStageType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type SecretVersionStageType = typeof SecretVersionStageType.Type;

export const SortOrderType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("asc"), Schema.Literal("desc")]).annotate({
    identifier: "SortOrderType",
  }),
);

export type SortOrderType = typeof SortOrderType.Type;

export const SortByType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("created-date"),
    Schema.Literal("last-accessed-date"),
    Schema.Literal("last-changed-date"),
    Schema.Literal("name"),
  ]).annotate({ identifier: "SortByType" }),
);

export type SortByType = typeof SortByType.Type;

export const RotationTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_2.annotate({ identifier: "RotationTokenType" }),
  ),
);

export type RotationTokenType = typeof RotationTokenType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKeyType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const FilterNameStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("description"),
    Schema.Literal("name"),
    Schema.Literal("tag-key"),
    Schema.Literal("tag-value"),
    Schema.Literal("primary-region"),
    Schema.Literal("owning-service"),
    Schema.Literal("all"),
  ]).annotate({ identifier: "FilterNameStringType" }),
);

export type FilterNameStringType = typeof FilterNameStringType.Type;

export const FilterValueStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_3.annotate({ identifier: "FilterValueStringType" }),
  ),
);

export type FilterValueStringType = typeof FilterValueStringType.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValueType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InSync"),
    Schema.Literal("Failed"),
    Schema.Literal("InProgress"),
  ]).annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const StatusMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "StatusMessageType",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type StatusMessageType = typeof StatusMessageType.Type;

export const DurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(3).annotate({
      expected: "a string with at most 3 code points",
    }),
    schemaPattern_4.annotate({ identifier: "DurationType" }),
  ),
);

export type DurationType = typeof DurationType.Type;

export const ScheduleExpressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ScheduleExpressionType" }),
  ),
);

export type ScheduleExpressionType = typeof ScheduleExpressionType.Type;

export const ExternalSecretRotationMetadataItemKeyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "ExternalSecretRotationMetadataItemKeyType",
        expected: "a string with at most 256 code points",
      }),
    ),
  );

export type ExternalSecretRotationMetadataItemKeyType =
  typeof ExternalSecretRotationMetadataItemKeyType.Type;

export const ExternalSecretRotationMetadataItemValueType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        identifier: "ExternalSecretRotationMetadataItemValueType",
        expected: "a string with at most 2048 code points",
      }),
    ),
  );

export type ExternalSecretRotationMetadataItemValueType =
  typeof ExternalSecretRotationMetadataItemValueType.Type;

export const CancelRotateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
  }),
);

export type CancelRotateSecretRequest = typeof CancelRotateSecretRequest.Type;

export const DeleteResourcePolicyRequest = CancelRotateSecretRequest;

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    RecoveryWindowInDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ForceDeleteWithoutRecovery: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteSecretRequest = typeof DeleteSecretRequest.Type;

export const DescribeSecretRequest = CancelRotateSecretRequest;

export type DescribeSecretRequest = typeof DescribeSecretRequest.Type;

export const GetResourcePolicyRequest = CancelRotateSecretRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const RestoreSecretRequest = CancelRotateSecretRequest;

export type RestoreSecretRequest = typeof RestoreSecretRequest.Type;

export const StopReplicationToReplicaRequest = CancelRotateSecretRequest;

export type StopReplicationToReplicaRequest =
  typeof StopReplicationToReplicaRequest.Type;

export const APIErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: Schema.optionalKey(SecretIdType),
    ErrorCode: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "APIErrorType" }),
);

export type APIErrorType = typeof APIErrorType.Type;

export const ListSecretVersionIdsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecretId: SecretIdType,
      MaxResults: Schema.optionalKey(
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
      NextToken: Schema.optionalKey(NextTokenType),
      IncludeDeprecated: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ListSecretVersionIdsRequest =
  typeof ListSecretVersionIdsRequest.Type;

export const StopReplicationToReplicaResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ARN: Schema.optionalKey(SecretARNType),
    }),
  );

export type StopReplicationToReplicaResponse =
  typeof StopReplicationToReplicaResponse.Type;

export const DeleteSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    DeletionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type DeleteSecretResponse = typeof DeleteSecretResponse.Type;

export const RestoreSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
  }),
);

export type RestoreSecretResponse = typeof RestoreSecretResponse.Type;

export const UpdateSecretVersionStageResponse = RestoreSecretResponse;

export type UpdateSecretVersionStageResponse =
  typeof UpdateSecretVersionStageResponse.Type;

export const CancelRotateSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    VersionId: Schema.optionalKey(SecretVersionIdType),
  }),
);

export type CancelRotateSecretResponse = typeof CancelRotateSecretResponse.Type;

export const RotateSecretResponse = CancelRotateSecretResponse;

export type RotateSecretResponse = typeof RotateSecretResponse.Type;

export const UpdateSecretResponse = CancelRotateSecretResponse;

export type UpdateSecretResponse = typeof UpdateSecretResponse.Type;

export const DeleteResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ARN: Schema.optionalKey(SecretARNType),
      Name: Schema.optionalKey(NameType),
    }),
);

export type DeleteResourcePolicyResponse =
  typeof DeleteResourcePolicyResponse.Type;

export const PutResourcePolicyResponse = DeleteResourcePolicyResponse;

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const ValidationErrorsEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CheckName: Schema.optionalKey(NameType),
    ErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ValidationErrorsEntry" }),
);

export type ValidationErrorsEntry = typeof ValidationErrorsEntry.Type;

export const UpdateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    ClientRequestToken: Schema.optionalKey(ClientRequestTokenType),
    Description: Schema.optionalKey(DescriptionType),
    KmsKeyId: Schema.optionalKey(KmsKeyIdType),
    SecretBinary: Schema.optionalKey(SecretBinaryType),
    SecretString: Schema.optionalKey(SecretStringType),
    Type: Schema.optionalKey(MedeaTypeType),
  }),
);

export type UpdateSecretRequest = typeof UpdateSecretRequest.Type;

export const RemoveRegionsFromReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SecretId: SecretIdType,
      RemoveReplicaRegions: Schema.Array(RegionType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    }),
  );

export type RemoveRegionsFromReplicationRequest =
  typeof RemoveRegionsFromReplicationRequest.Type;

export const ReplicaRegionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: Schema.optionalKey(RegionType),
    KmsKeyId: Schema.optionalKey(KmsKeyIdType),
  }).annotate({ identifier: "ReplicaRegionType" }),
);

export type ReplicaRegionType = typeof ReplicaRegionType.Type;

export const GetRandomPasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PasswordLength: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(4096).annotate({
          expected: "a value less than or equal to 4096",
        }),
      ),
    ),
    ExcludeCharacters: Schema.optionalKey(ExcludeCharactersType),
    ExcludeNumbers: Schema.optionalKey(Schema.Boolean),
    ExcludePunctuation: Schema.optionalKey(Schema.Boolean),
    ExcludeUppercase: Schema.optionalKey(Schema.Boolean),
    ExcludeLowercase: Schema.optionalKey(Schema.Boolean),
    IncludeSpace: Schema.optionalKey(Schema.Boolean),
    RequireEachIncludedType: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetRandomPasswordRequest = typeof GetRandomPasswordRequest.Type;

export const GetRandomPasswordResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RandomPassword: Schema.optionalKey(RandomPasswordType),
  }),
);

export type GetRandomPasswordResponse = typeof GetRandomPasswordResponse.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(NameType),
    ResourcePolicy: Schema.optionalKey(NonEmptyResourcePolicyType),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    ResourcePolicy: NonEmptyResourcePolicyType,
    BlockPublicPolicy: Schema.optionalKey(Schema.Boolean),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const ValidateResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecretId: Schema.optionalKey(SecretIdType),
      ResourcePolicy: NonEmptyResourcePolicyType,
    }),
);

export type ValidateResourcePolicyRequest =
  typeof ValidateResourcePolicyRequest.Type;

export const GetSecretValueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    VersionId: Schema.optionalKey(SecretVersionIdType),
    VersionStage: Schema.optionalKey(SecretVersionStageType),
  }),
);

export type GetSecretValueRequest = typeof GetSecretValueRequest.Type;

export const GetSecretValueResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    VersionId: Schema.optionalKey(SecretVersionIdType),
    SecretBinary: Schema.optionalKey(SecretBinaryType),
    SecretString: Schema.optionalKey(SecretStringType),
    VersionStages: Schema.optionalKey(
      Schema.Array(SecretVersionStageType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type GetSecretValueResponse = typeof GetSecretValueResponse.Type;

export const PutSecretValueResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    VersionId: Schema.optionalKey(SecretVersionIdType),
    VersionStages: Schema.optionalKey(
      Schema.Array(SecretVersionStageType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }),
);

export type PutSecretValueResponse = typeof PutSecretValueResponse.Type;

export const UpdateSecretVersionStageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecretId: SecretIdType,
      VersionStage: SecretVersionStageType,
      RemoveFromVersionId: Schema.optionalKey(SecretVersionIdType),
      MoveToVersionId: Schema.optionalKey(SecretVersionIdType),
    }),
);

export type UpdateSecretVersionStageRequest =
  typeof UpdateSecretVersionStageRequest.Type;

export const SecretValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    VersionId: Schema.optionalKey(SecretVersionIdType),
    SecretBinary: Schema.optionalKey(SecretBinaryType),
    SecretString: Schema.optionalKey(SecretStringType),
    VersionStages: Schema.optionalKey(
      Schema.Array(SecretVersionStageType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "SecretValueEntry" }),
);

export type SecretValueEntry = typeof SecretValueEntry.Type;

export const SecretVersionsToStagesMapType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Array(SecretVersionStageType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ).check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinCodePoints(32).annotate({
            expected: "a string with at least 32 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ).annotate({
        identifier: "SecretVersionsToStagesMapType",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SecretVersionsToStagesMapType =
  typeof SecretVersionsToStagesMapType.Type;

export const SecretVersionsListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VersionId: Schema.optionalKey(SecretVersionIdType),
    VersionStages: Schema.optionalKey(
      Schema.Array(SecretVersionStageType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    LastAccessedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    KmsKeyIds: Schema.optionalKey(Schema.Array(KmsKeyIdType)),
  }).annotate({ identifier: "SecretVersionsListEntry" }),
);

export type SecretVersionsListEntry = typeof SecretVersionsListEntry.Type;

export const PutSecretValueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    ClientRequestToken: Schema.optionalKey(ClientRequestTokenType),
    SecretBinary: Schema.optionalKey(SecretBinaryType),
    SecretString: Schema.optionalKey(SecretStringType),
    VersionStages: Schema.optionalKey(
      Schema.Array(SecretVersionStageType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    RotationToken: Schema.optionalKey(RotationTokenType),
  }),
);

export type PutSecretValueRequest = typeof PutSecretValueRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    TagKeys: Schema.Array(TagKeyType),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(FilterNameStringType),
    Values: Schema.optionalKey(
      Schema.Array(FilterValueStringType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(TagKeyType),
    Value: Schema.optionalKey(TagValueType),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ReplicationStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: Schema.optionalKey(RegionType),
    KmsKeyId: Schema.optionalKey(KmsKeyIdType),
    Status: Schema.optionalKey(StatusType),
    StatusMessage: Schema.optionalKey(StatusMessageType),
    LastAccessedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ReplicationStatusType" }),
);

export type ReplicationStatusType = typeof ReplicationStatusType.Type;

export const RotationRulesType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutomaticallyAfterDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Duration: Schema.optionalKey(DurationType),
    ScheduleExpression: Schema.optionalKey(ScheduleExpressionType),
  }).annotate({ identifier: "RotationRulesType" }),
);

export type RotationRulesType = typeof RotationRulesType.Type;

export const ExternalSecretRotationMetadataItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Key: Schema.optionalKey(ExternalSecretRotationMetadataItemKeyType),
      Value: Schema.optionalKey(ExternalSecretRotationMetadataItemValueType),
    }).annotate({ identifier: "ExternalSecretRotationMetadataItem" }),
  );

export type ExternalSecretRotationMetadataItem =
  typeof ExternalSecretRotationMetadataItem.Type;

export const ValidateResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyValidationPassed: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      ValidationErrors: Schema.optionalKey(Schema.Array(ValidationErrorsEntry)),
    }),
);

export type ValidateResourcePolicyResponse =
  typeof ValidateResourcePolicyResponse.Type;

export const ReplicateSecretToRegionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecretId: SecretIdType,
      AddReplicaRegions: Schema.Array(ReplicaRegionType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      ForceOverwriteReplicaSecret: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type ReplicateSecretToRegionsRequest =
  typeof ReplicateSecretToRegionsRequest.Type;

export const BatchGetSecretValueResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SecretValues: Schema.optionalKey(Schema.Array(SecretValueEntry)),
      NextToken: Schema.optionalKey(NextTokenType),
      Errors: Schema.optionalKey(Schema.Array(APIErrorType)),
    }),
);

export type BatchGetSecretValueResponse =
  typeof BatchGetSecretValueResponse.Type;

export const ListSecretVersionIdsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Versions: Schema.optionalKey(Schema.Array(SecretVersionsListEntry)),
      NextToken: Schema.optionalKey(NextTokenType),
      ARN: Schema.optionalKey(SecretARNType),
      Name: Schema.optionalKey(SecretNameType),
    }),
);

export type ListSecretVersionIdsResponse =
  typeof ListSecretVersionIdsResponse.Type;

export const BatchGetSecretValueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretIdList: Schema.optionalKey(
      Schema.Array(SecretIdType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      Schema.Array(Filter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextTokenType),
  }),
);

export type BatchGetSecretValueRequest = typeof BatchGetSecretValueRequest.Type;

export const ListSecretsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IncludePlannedDeletion: Schema.optionalKey(Schema.Boolean),
    MaxResults: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(NextTokenType),
    Filters: Schema.optionalKey(
      Schema.Array(Filter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    SortOrder: Schema.optionalKey(SortOrderType),
    SortBy: Schema.optionalKey(SortByType),
  }),
);

export type ListSecretsRequest = typeof ListSecretsRequest.Type;

export const CreateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: NameType,
    ClientRequestToken: Schema.optionalKey(ClientRequestTokenType),
    Description: Schema.optionalKey(DescriptionType),
    KmsKeyId: Schema.optionalKey(KmsKeyIdType),
    SecretBinary: Schema.optionalKey(SecretBinaryType),
    SecretString: Schema.optionalKey(SecretStringType),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    AddReplicaRegions: Schema.optionalKey(
      Schema.Array(ReplicaRegionType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ForceOverwriteReplicaSecret: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Type: Schema.optionalKey(MedeaTypeType),
  }),
);

export type CreateSecretRequest = typeof CreateSecretRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    VersionId: Schema.optionalKey(SecretVersionIdType),
    ReplicationStatus: Schema.optionalKey(Schema.Array(ReplicationStatusType)),
  }),
);

export type CreateSecretResponse = typeof CreateSecretResponse.Type;

export const RemoveRegionsFromReplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ARN: Schema.optionalKey(SecretARNType),
      ReplicationStatus: Schema.optionalKey(
        Schema.Array(ReplicationStatusType),
      ),
    }),
  );

export type RemoveRegionsFromReplicationResponse =
  typeof RemoveRegionsFromReplicationResponse.Type;

export const ReplicateSecretToRegionsResponse =
  RemoveRegionsFromReplicationResponse;

export type ReplicateSecretToRegionsResponse =
  typeof ReplicateSecretToRegionsResponse.Type;

export const DescribeSecretResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    Type: Schema.optionalKey(MedeaTypeType),
    Description: Schema.optionalKey(DescriptionType),
    KmsKeyId: Schema.optionalKey(KmsKeyIdType),
    RotationEnabled: Schema.optionalKey(Schema.Boolean),
    RotationLambdaARN: Schema.optionalKey(RotationLambdaARNType),
    RotationRules: Schema.optionalKey(RotationRulesType),
    ExternalSecretRotationMetadata: Schema.optionalKey(
      Schema.Array(ExternalSecretRotationMetadataItem),
    ),
    ExternalSecretRotationRoleArn: Schema.optionalKey(RoleARNType),
    LastRotatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastChangedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastAccessedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DeletedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NextRotationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    VersionIdsToStages: Schema.optionalKey(SecretVersionsToStagesMapType),
    OwningService: Schema.optionalKey(OwningServiceType),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PrimaryRegion: Schema.optionalKey(RegionType),
    ReplicationStatus: Schema.optionalKey(Schema.Array(ReplicationStatusType)),
  }),
);

export type DescribeSecretResponse = typeof DescribeSecretResponse.Type;

export const RotateSecretRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretId: SecretIdType,
    ClientRequestToken: Schema.optionalKey(ClientRequestTokenType),
    RotationLambdaARN: Schema.optionalKey(RotationLambdaARNType),
    RotationRules: Schema.optionalKey(RotationRulesType),
    ExternalSecretRotationMetadata: Schema.optionalKey(
      Schema.Array(ExternalSecretRotationMetadataItem),
    ),
    ExternalSecretRotationRoleArn: Schema.optionalKey(RoleARNType),
    RotateImmediately: Schema.optionalKey(Schema.Boolean),
  }),
);

export type RotateSecretRequest = typeof RotateSecretRequest.Type;

export const SecretListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: Schema.optionalKey(SecretARNType),
    Name: Schema.optionalKey(SecretNameType),
    Type: Schema.optionalKey(MedeaTypeType),
    Description: Schema.optionalKey(DescriptionType),
    KmsKeyId: Schema.optionalKey(KmsKeyIdType),
    RotationEnabled: Schema.optionalKey(Schema.Boolean),
    RotationLambdaARN: Schema.optionalKey(RotationLambdaARNType),
    RotationRules: Schema.optionalKey(RotationRulesType),
    ExternalSecretRotationMetadata: Schema.optionalKey(
      Schema.Array(ExternalSecretRotationMetadataItem),
    ),
    ExternalSecretRotationRoleArn: Schema.optionalKey(RoleARNType),
    LastRotatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastChangedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastAccessedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DeletedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NextRotationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    SecretVersionsToStages: Schema.optionalKey(SecretVersionsToStagesMapType),
    OwningService: Schema.optionalKey(OwningServiceType),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PrimaryRegion: Schema.optionalKey(RegionType),
  }).annotate({ identifier: "SecretListEntry" }),
);

export type SecretListEntry = typeof SecretListEntry.Type;

export const ListSecretsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretList: Schema.optionalKey(Schema.Array(SecretListEntry)),
    NextToken: Schema.optionalKey(NextTokenType),
  }),
);

export type ListSecretsResponse = typeof ListSecretsResponse.Type;
