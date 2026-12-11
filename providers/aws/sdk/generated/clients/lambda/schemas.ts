// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-zA-Z0-9-_]+)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(lambda:[*]|lambda:[a-zA-Z]+|[*])$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(\\$LATEST\\.PUBLISHED|[0-9]+)$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\._:\\/=+\\-@ ]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:([a-zA-Z0-9-]+):lambda:([a-zA-Z0-9-]+):(\\d{12}):function:([a-zA-Z0-9_-]+):(\\$LATEST(?:\\.PUBLISHED)?|[0-9]+)\\/durable-execution\\/([a-zA-Z0-9_-]+)\\/([a-zA-Z0-9_-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^ALL|(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-zA-Z0-9-_.]+)$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:elasticfilesystem:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:access-point\\/fsap-[a-f0-9]{17}$|^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9-_.]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
      "u",
    ),
  ),
);

export const AddPermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Statement: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type AddPermissionResponseContent =
  typeof AddPermissionResponseContent.Type;

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const PolicyLengthExceededException = InvalidParameterValueException;

export type PolicyLengthExceededException =
  typeof PolicyLengthExceededException.Type;

export const PreconditionFailedException = InvalidParameterValueException;

export type PreconditionFailedException =
  typeof PreconditionFailedException.Type;

export const PublicPolicyException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type PublicPolicyException = typeof PublicPolicyException.Type;

export const ResourceConflictException = InvalidParameterValueException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const ResourceNotFoundException = PublicPolicyException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceException = PublicPolicyException;

export type ServiceException = typeof ServiceException.Type;

export const CodeSigningConfigNotFoundException = PublicPolicyException;

export type CodeSigningConfigNotFoundException =
  typeof CodeSigningConfigNotFoundException.Type;

export const CodeStorageExceededException = InvalidParameterValueException;

export type CodeStorageExceededException =
  typeof CodeStorageExceededException.Type;

export const CodeVerificationFailedException = PublicPolicyException;

export type CodeVerificationFailedException =
  typeof CodeVerificationFailedException.Type;

export const FunctionVersionsPerCapacityProviderLimitExceededException =
  InvalidParameterValueException;

export type FunctionVersionsPerCapacityProviderLimitExceededException =
  typeof FunctionVersionsPerCapacityProviderLimitExceededException.Type;

export const InvalidCodeSignatureException = PublicPolicyException;

export type InvalidCodeSignatureException =
  typeof InvalidCodeSignatureException.Type;

export const DeleteFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern,
    ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type DeleteFunctionRequest = typeof DeleteFunctionRequest.Type;

export const DeleteFunctionCodeSigningConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteFunctionCodeSigningConfigRequest =
  typeof DeleteFunctionCodeSigningConfigRequest.Type;

export const DeleteFunctionConcurrencyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_10,
      ),
    }),
  );

export type DeleteFunctionConcurrencyRequest =
  typeof DeleteFunctionConcurrencyRequest.Type;

export const DeleteFunctionEventInvokeConfigRequest = DeleteFunctionRequest;

export type DeleteFunctionEventInvokeConfigRequest =
  typeof DeleteFunctionEventInvokeConfigRequest.Type;

export const GetFunctionCodeSigningConfigRequest =
  DeleteFunctionCodeSigningConfigRequest;

export type GetFunctionCodeSigningConfigRequest =
  typeof GetFunctionCodeSigningConfigRequest.Type;

export const GetFunctionCodeSigningConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CodeSigningConfigArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(200),
        schemaPattern_14,
      ),
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_10,
      ),
    }),
  );

export type GetFunctionCodeSigningConfigResponseContent =
  typeof GetFunctionCodeSigningConfigResponseContent.Type;

export const GetFunctionConcurrencyRequest = DeleteFunctionConcurrencyRequest;

export type GetFunctionConcurrencyRequest =
  typeof GetFunctionConcurrencyRequest.Type;

export const GetFunctionConcurrencyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReservedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
  );

export type GetFunctionConcurrencyResponseContent =
  typeof GetFunctionConcurrencyResponseContent.Type;

export const GetFunctionConfigurationRequest = DeleteFunctionRequest;

export type GetFunctionConfigurationRequest =
  typeof GetFunctionConfigurationRequest.Type;

export const GetFunctionEventInvokeConfigRequest = DeleteFunctionRequest;

export type GetFunctionEventInvokeConfigRequest =
  typeof GetFunctionEventInvokeConfigRequest.Type;

export const GetFunctionRecursionConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_19,
      ),
    }),
  );

export type GetFunctionRecursionConfigRequest =
  typeof GetFunctionRecursionConfigRequest.Type;

export const GetFunctionScalingConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_19,
      ),
      Qualifier: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_20,
      ),
    }),
);

export type GetFunctionScalingConfigRequest =
  typeof GetFunctionScalingConfigRequest.Type;

export const GetPolicyRequest = DeleteFunctionRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetPolicyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetPolicyResponseContent = typeof GetPolicyResponseContent.Type;

export const GetRuntimeManagementConfigRequest = DeleteFunctionRequest;

export type GetRuntimeManagementConfigRequest =
  typeof GetRuntimeManagementConfigRequest.Type;

export const InvocationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StatusCode: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    FunctionError: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    LogResult: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Payload: Schema.optionalKey(
      Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ExecutedVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    DurableExecutionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_24,
        ),
      ),
    ),
  }),
);

export type InvocationResponse = typeof InvocationResponse.Type;

export const CodeArtifactUserDeletedException = InvalidParameterValueException;

export type CodeArtifactUserDeletedException =
  typeof CodeArtifactUserDeletedException.Type;

export const CodeArtifactUserFailedException = InvalidParameterValueException;

export type CodeArtifactUserFailedException =
  typeof CodeArtifactUserFailedException.Type;

export const CodeArtifactUserPendingException = InvalidParameterValueException;

export type CodeArtifactUserPendingException =
  typeof CodeArtifactUserPendingException.Type;

export const DurableExecutionAlreadyStartedException = PublicPolicyException;

export type DurableExecutionAlreadyStartedException =
  typeof DurableExecutionAlreadyStartedException.Type;

export const EC2AccessDeniedException = PublicPolicyException;

export type EC2AccessDeniedException = typeof EC2AccessDeniedException.Type;

export const EC2ThrottledException = PublicPolicyException;

export type EC2ThrottledException = typeof EC2ThrottledException.Type;

export const EC2UnexpectedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    EC2ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type EC2UnexpectedException = typeof EC2UnexpectedException.Type;

export const EFSIOException = PublicPolicyException;

export type EFSIOException = typeof EFSIOException.Type;

export const EFSMountConnectivityException = PublicPolicyException;

export type EFSMountConnectivityException =
  typeof EFSMountConnectivityException.Type;

export const EFSMountFailureException = PublicPolicyException;

export type EFSMountFailureException = typeof EFSMountFailureException.Type;

export const EFSMountTimeoutException = PublicPolicyException;

export type EFSMountTimeoutException = typeof EFSMountTimeoutException.Type;

export const ENILimitReachedException = PublicPolicyException;

export type ENILimitReachedException = typeof ENILimitReachedException.Type;

export const ENINotReadyException = PublicPolicyException;

export type ENINotReadyException = typeof ENINotReadyException.Type;

export const InvalidRequestContentException = InvalidParameterValueException;

export type InvalidRequestContentException =
  typeof InvalidRequestContentException.Type;

export const InvalidRuntimeException = PublicPolicyException;

export type InvalidRuntimeException = typeof InvalidRuntimeException.Type;

export const InvalidSecurityGroupIDException = PublicPolicyException;

export type InvalidSecurityGroupIDException =
  typeof InvalidSecurityGroupIDException.Type;

export const InvalidSubnetIDException = PublicPolicyException;

export type InvalidSubnetIDException = typeof InvalidSubnetIDException.Type;

export const InvalidZipFileException = PublicPolicyException;

export type InvalidZipFileException = typeof InvalidZipFileException.Type;

export const KMSAccessDeniedException = PublicPolicyException;

export type KMSAccessDeniedException = typeof KMSAccessDeniedException.Type;

export const KMSDisabledException = PublicPolicyException;

export type KMSDisabledException = typeof KMSDisabledException.Type;

export const KMSInvalidStateException = PublicPolicyException;

export type KMSInvalidStateException = typeof KMSInvalidStateException.Type;

export const KMSNotFoundException = PublicPolicyException;

export type KMSNotFoundException = typeof KMSNotFoundException.Type;

export const ModeNotSupportedException = InvalidParameterValueException;

export type ModeNotSupportedException = typeof ModeNotSupportedException.Type;

export const NoPublishedVersionException = PublicPolicyException;

export type NoPublishedVersionException =
  typeof NoPublishedVersionException.Type;

export const RecursiveInvocationException = PublicPolicyException;

export type RecursiveInvocationException =
  typeof RecursiveInvocationException.Type;

export const RequestTooLargeException = InvalidParameterValueException;

export type RequestTooLargeException = typeof RequestTooLargeException.Type;

export const ResourceNotReadyException = InvalidParameterValueException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const S3FilesMountConnectivityException = PublicPolicyException;

export type S3FilesMountConnectivityException =
  typeof S3FilesMountConnectivityException.Type;

export const S3FilesMountFailureException = PublicPolicyException;

export type S3FilesMountFailureException =
  typeof S3FilesMountFailureException.Type;

export const S3FilesMountTimeoutException = PublicPolicyException;

export type S3FilesMountTimeoutException =
  typeof S3FilesMountTimeoutException.Type;

export const SerializedRequestEntityTooLargeException =
  InvalidParameterValueException;

export type SerializedRequestEntityTooLargeException =
  typeof SerializedRequestEntityTooLargeException.Type;

export const ServiceQuotaExceededException = PublicPolicyException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const SnapStartException = PublicPolicyException;

export type SnapStartException = typeof SnapStartException.Type;

export const SnapStartNotReadyException = PublicPolicyException;

export type SnapStartNotReadyException = typeof SnapStartNotReadyException.Type;

export const SnapStartRegenerationFailureException = PublicPolicyException;

export type SnapStartRegenerationFailureException =
  typeof SnapStartRegenerationFailureException.Type;

export const SnapStartTimeoutException = PublicPolicyException;

export type SnapStartTimeoutException = typeof SnapStartTimeoutException.Type;

export const SubnetIPAddressLimitReachedException = PublicPolicyException;

export type SubnetIPAddressLimitReachedException =
  typeof SubnetIPAddressLimitReachedException.Type;

export const UnsupportedMediaTypeException = InvalidParameterValueException;

export type UnsupportedMediaTypeException =
  typeof UnsupportedMediaTypeException.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(10000),
      schemaPattern_26,
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const PutFunctionCodeSigningConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CodeSigningConfigArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(200),
        schemaPattern_14,
      ),
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type PutFunctionCodeSigningConfigRequest =
  typeof PutFunctionCodeSigningConfigRequest.Type;

export const PutFunctionCodeSigningConfigResponseContent =
  GetFunctionCodeSigningConfigResponseContent;

export type PutFunctionCodeSigningConfigResponseContent =
  typeof PutFunctionCodeSigningConfigResponseContent.Type;

export const PutFunctionConcurrencyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_10,
      ),
      ReservedConcurrentExecutions: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
);

export type PutFunctionConcurrencyRequest =
  typeof PutFunctionConcurrencyRequest.Type;

export const PutFunctionConcurrencyResponseContent =
  GetFunctionConcurrencyResponseContent;

export type PutFunctionConcurrencyResponseContent =
  typeof PutFunctionConcurrencyResponseContent.Type;

export const RemovePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern,
    ),
    StatementId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      schemaPattern_27,
    ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type RemovePermissionRequest = typeof RemovePermissionRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(10000),
      schemaPattern_26,
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_28,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const FunctionUrlAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FunctionUrlAuthType" }),
);

export type FunctionUrlAuthType = typeof FunctionUrlAuthType.Type;

export const ThrottleReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ThrottleReason" }),
);

export type ThrottleReason = typeof ThrottleReason.Type;

export const Runtime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Runtime" }),
);

export type Runtime = typeof Runtime.Type;

export const FunctionVersionLatestPublished = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "FunctionVersionLatestPublished" }),
);

export type FunctionVersionLatestPublished =
  typeof FunctionVersionLatestPublished.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetIds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(1024),
            schemaPattern_30,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(16)),
      ),
    ),
    SecurityGroupIds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(1024),
            schemaPattern_31,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
      ),
    ),
    Ipv6AllowedForDualStack: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const PackageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PackageType" }),
);

export type PackageType = typeof PackageType.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(256),
      schemaPattern_28,
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_28,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ImageConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EntryPoint: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(1500),
        ),
      ),
    ),
    Command: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(1500),
        ),
      ),
    ),
    WorkingDirectory: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(1000),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageConfig" }),
);

export type ImageConfig = typeof ImageConfig.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Architecture" }),
);

export type Architecture = typeof Architecture.Type;

export const EphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Size: Schema.Number.check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(512).annotate({
        expected: "a value greater than or equal to 512",
      }),
      Schema.isLessThanOrEqualTo(32768).annotate({
        expected: "a value less than or equal to 32768",
      }),
    ),
  }).annotate({ identifier: "EphemeralStorage" }),
);

export type EphemeralStorage = typeof EphemeralStorage.Type;

export const DurableConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KMSKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_12,
        ),
      ),
    ),
    RetentionPeriodInDays: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
    ),
    ExecutionTimeout: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(31622400).annotate({
            expected: "a value less than or equal to 31622400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DurableConfig" }),
);

export type DurableConfig = typeof DurableConfig.Type;

export const VpcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetIds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(1024),
            schemaPattern_30,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(16)),
      ),
    ),
    SecurityGroupIds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(1024),
            schemaPattern_31,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
      ),
    ),
    VpcId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Ipv6AllowedForDualStack: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
  }).annotate({ identifier: "VpcConfigResponse" }),
);

export type VpcConfigResponse = typeof VpcConfigResponse.Type;

export const Layer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    CodeSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    SigningProfileVersionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_5,
        ),
      ),
    ),
    SigningJobArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "Layer" }),
);

export type Layer = typeof Layer.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const StateReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "StateReasonCode" }),
);

export type StateReasonCode = typeof StateReasonCode.Type;

export const LastUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LastUpdateStatus" }),
);

export type LastUpdateStatus = typeof LastUpdateStatus.Type;

export const LastUpdateStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LastUpdateStatusReasonCode" }),
);

export type LastUpdateStatusReasonCode = typeof LastUpdateStatusReasonCode.Type;

export const RecursiveLoop = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RecursiveLoop" }),
);

export type RecursiveLoop = typeof RecursiveLoop.Type;

export const FunctionScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MinExecutionEnvironments: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(15000).annotate({
            expected: "a value less than or equal to 15000",
          }),
        ),
      ),
    ),
    MaxExecutionEnvironments: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(15000).annotate({
            expected: "a value less than or equal to 15000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FunctionScalingConfig" }),
);

export type FunctionScalingConfig = typeof FunctionScalingConfig.Type;

export const UpdateRuntimeOn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "UpdateRuntimeOn" }),
);

export type UpdateRuntimeOn = typeof UpdateRuntimeOn.Type;

export const InvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "InvocationType" }),
);

export type InvocationType = typeof InvocationType.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const FunctionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FunctionVersion" }),
);

export type FunctionVersion = typeof FunctionVersion.Type;

export const S3ObjectStorageMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "S3ObjectStorageMode" }),
);

export type S3ObjectStorageMode = typeof S3ObjectStorageMode.Type;

export const EnvironmentVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String.annotate({ format: "password" }))
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(
        Schema.String.check(schemaPattern_35.annotate({ format: "password" })),
      ).annotate({
        identifier: "EnvironmentVariables",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EnvironmentVariables = typeof EnvironmentVariables.Type;

export const TracingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TracingMode" }),
);

export type TracingMode = typeof TracingMode.Type;

export const SnapStartApplyOn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SnapStartApplyOn" }),
);

export type SnapStartApplyOn = typeof SnapStartApplyOn.Type;

export const LogFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LogFormat" }),
);

export type LogFormat = typeof LogFormat.Type;

export const ApplicationLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ApplicationLogLevel" }),
);

export type ApplicationLogLevel = typeof ApplicationLogLevel.Type;

export const SystemLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SystemLogLevel" }),
);

export type SystemLogLevel = typeof SystemLogLevel.Type;

export const TenantIsolationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TenantIsolationMode" }),
);

export type TenantIsolationMode = typeof TenantIsolationMode.Type;

export const LambdaManagedInstancesCapacityProviderConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityProviderArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_36,
      ),
      PerExecutionEnvironmentMaxConcurrency: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1600).annotate({
              expected: "a value less than or equal to 1600",
            }),
          ),
        ),
      ),
      ExecutionEnvironmentMemoryGiBPerVCpu: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            Schema.isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "LambdaManagedInstancesCapacityProviderConfig" }),
  );

export type LambdaManagedInstancesCapacityProviderConfig =
  typeof LambdaManagedInstancesCapacityProviderConfig.Type;

export const EnvironmentError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "EnvironmentError" }),
);

export type EnvironmentError = typeof EnvironmentError.Type;

export const ImageConfigError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "ImageConfigError" }),
);

export type ImageConfigError = typeof ImageConfigError.Type;

export const SnapStartOptimizationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "SnapStartOptimizationStatus" }),
);

export type SnapStartOptimizationStatus =
  typeof SnapStartOptimizationStatus.Type;

export const RuntimeVersionError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RuntimeVersionError" }),
);

export type RuntimeVersionError = typeof RuntimeVersionError.Type;

export const OnSuccess = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Destination: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(350),
          schemaPattern_37,
        ),
      ),
    ),
  }).annotate({ identifier: "OnSuccess" }),
);

export type OnSuccess = typeof OnSuccess.Type;

export const OnFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Destination: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(350),
          schemaPattern_37,
        ),
      ),
    ),
  }).annotate({ identifier: "OnFailure" }),
);

export type OnFailure = typeof OnFailure.Type;

export const DirectS3Read = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DirectS3Read" }),
);

export type DirectS3Read = typeof DirectS3Read.Type;

export const AddPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern,
    ),
    StatementId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      schemaPattern_2,
    ),
    Action: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(10000),
      schemaPattern_3,
    ),
    Principal: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    SourceArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_5,
        ),
      ),
    ),
    FunctionUrlAuthType: Schema.optionalKey(
      optionalRestJsonMember(FunctionUrlAuthType),
    ),
    InvokedViaFunctionUrl: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    SourceAccount: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    EventSourceToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    PrincipalOrgID: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(12),
          Schema.isMaxCodePoints(34),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type AddPermissionRequest = typeof AddPermissionRequest.Type;

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    retryAfterSeconds: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Reason: Schema.optionalKey(optionalRestJsonMember(ThrottleReason)),
  }),
);

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const PublishVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_10,
    ),
    CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
        ),
      ),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    PublishTo: Schema.optionalKey(
      optionalRestJsonMember(FunctionVersionLatestPublished),
    ),
  }),
);

export type PublishVersionRequest = typeof PublishVersionRequest.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(10000),
      schemaPattern_26,
    ),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PutFunctionScalingConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionState: Schema.optionalKey(optionalRestJsonMember(State)),
    }),
  );

export type PutFunctionScalingConfigResponseContent =
  typeof PutFunctionScalingConfigResponseContent.Type;

export const GetFunctionRecursionConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RecursiveLoop: Schema.optionalKey(optionalRestJsonMember(RecursiveLoop)),
    }),
  );

export type GetFunctionRecursionConfigResponseContent =
  typeof GetFunctionRecursionConfigResponseContent.Type;

export const PutFunctionRecursionConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_19,
      ),
      RecursiveLoop: RecursiveLoop,
    }),
  );

export type PutFunctionRecursionConfigRequest =
  typeof PutFunctionRecursionConfigRequest.Type;

export const PutFunctionRecursionConfigResponseContent =
  GetFunctionRecursionConfigResponseContent;

export type PutFunctionRecursionConfigResponseContent =
  typeof PutFunctionRecursionConfigResponseContent.Type;

export const GetFunctionScalingConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_18,
          ),
        ),
      ),
      AppliedFunctionScalingConfig: Schema.optionalKey(
        optionalRestJsonMember(FunctionScalingConfig),
      ),
      RequestedFunctionScalingConfig: Schema.optionalKey(
        optionalRestJsonMember(FunctionScalingConfig),
      ),
    }),
  );

export type GetFunctionScalingConfigResponseContent =
  typeof GetFunctionScalingConfigResponseContent.Type;

export const PutFunctionScalingConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_19,
      ),
      Qualifier: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_20,
      ),
      FunctionScalingConfig: Schema.optionalKey(
        optionalRestJsonMember(FunctionScalingConfig),
      ),
    }),
);

export type PutFunctionScalingConfigRequest =
  typeof PutFunctionScalingConfigRequest.Type;

export const GetRuntimeManagementConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UpdateRuntimeOn: Schema.optionalKey(
        optionalRestJsonMember(UpdateRuntimeOn),
      ),
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_15,
          ),
        ),
      ),
      RuntimeVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(26),
            Schema.isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
    }),
  );

export type GetRuntimeManagementConfigResponseContent =
  typeof GetRuntimeManagementConfigResponseContent.Type;

export const PutRuntimeManagementConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      UpdateRuntimeOn: UpdateRuntimeOn,
      RuntimeVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(26),
            Schema.isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
    }),
  );

export type PutRuntimeManagementConfigRequest =
  typeof PutRuntimeManagementConfigRequest.Type;

export const PutRuntimeManagementConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UpdateRuntimeOn: UpdateRuntimeOn,
      FunctionArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_18,
      ),
      RuntimeVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(26),
            Schema.isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
    }),
  );

export type PutRuntimeManagementConfigResponseContent =
  typeof PutRuntimeManagementConfigResponseContent.Type;

export const InvocationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern,
    ),
    InvocationType: Schema.optionalKey(optionalRestJsonMember(InvocationType)),
    LogType: Schema.optionalKey(optionalRestJsonMember(LogType)),
    ClientContext: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    DurableExecutionName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
          schemaPattern_22,
        ),
      ),
    ),
    Payload: Schema.optionalKey(
      Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    TenantId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          schemaPattern_23,
        ),
      ),
    ),
  }),
);

export type InvocationRequest = typeof InvocationRequest.Type;

export const ListFunctionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MasterRegion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(50),
          schemaPattern_25,
        ),
      ),
    ),
    FunctionVersion: Schema.optionalKey(
      optionalRestJsonMember(FunctionVersion),
    ),
    Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxItems: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }),
);

export type ListFunctionsRequest = typeof ListFunctionsRequest.Type;

export const UpdateFunctionCodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_10,
    ),
    ZipFile: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    S3Bucket: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(63),
          schemaPattern_29,
        ),
      ),
    ),
    S3Key: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
    S3ObjectVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
    S3ObjectStorageMode: Schema.optionalKey(
      optionalRestJsonMember(S3ObjectStorageMode),
    ),
    ImageUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Architectures: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Architecture).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(1),
        ),
      ),
    ),
    Publish: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    PublishTo: Schema.optionalKey(
      optionalRestJsonMember(FunctionVersionLatestPublished),
    ),
    DryRun: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceKMSKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type UpdateFunctionCodeRequest = typeof UpdateFunctionCodeRequest.Type;

export const FunctionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ZipFile: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    S3Bucket: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(63),
          schemaPattern_29,
        ),
      ),
    ),
    S3Key: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
    S3ObjectVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
    S3ObjectStorageMode: Schema.optionalKey(
      optionalRestJsonMember(S3ObjectStorageMode),
    ),
    ImageUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    SourceKMSKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "FunctionCode" }),
);

export type FunctionCode = typeof FunctionCode.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Variables: Schema.optionalKey(optionalRestJsonMember(EnvironmentVariables)),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const TracingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Mode: Schema.optionalKey(optionalRestJsonMember(TracingMode)),
  }).annotate({ identifier: "TracingConfig" }),
);

export type TracingConfig = typeof TracingConfig.Type;

export const TracingConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Mode: Schema.optionalKey(optionalRestJsonMember(TracingMode)),
  }).annotate({ identifier: "TracingConfigResponse" }),
);

export type TracingConfigResponse = typeof TracingConfigResponse.Type;

export const SnapStart = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplyOn: Schema.optionalKey(optionalRestJsonMember(SnapStartApplyOn)),
  }).annotate({ identifier: "SnapStart" }),
);

export type SnapStart = typeof SnapStart.Type;

export const LoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LogFormat: Schema.optionalKey(optionalRestJsonMember(LogFormat)),
    ApplicationLogLevel: Schema.optionalKey(
      optionalRestJsonMember(ApplicationLogLevel),
    ),
    SystemLogLevel: Schema.optionalKey(optionalRestJsonMember(SystemLogLevel)),
    LogGroup: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(512),
          schemaPattern_34,
        ),
      ),
    ),
  }).annotate({ identifier: "LoggingConfig" }),
);

export type LoggingConfig = typeof LoggingConfig.Type;

export const TenancyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TenantIsolationMode: TenantIsolationMode,
  }).annotate({ identifier: "TenancyConfig" }),
);

export type TenancyConfig = typeof TenancyConfig.Type;

export const CapacityProviderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LambdaManagedInstancesCapacityProviderConfig:
      LambdaManagedInstancesCapacityProviderConfig,
  }).annotate({ identifier: "CapacityProviderConfig" }),
);

export type CapacityProviderConfig = typeof CapacityProviderConfig.Type;

export const EnvironmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Variables: Schema.optionalKey(optionalRestJsonMember(EnvironmentVariables)),
    Error: Schema.optionalKey(optionalRestJsonMember(EnvironmentError)),
  }).annotate({ identifier: "EnvironmentResponse" }),
);

export type EnvironmentResponse = typeof EnvironmentResponse.Type;

export const ImageConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImageConfig: Schema.optionalKey(optionalRestJsonMember(ImageConfig)),
    Error: Schema.optionalKey(optionalRestJsonMember(ImageConfigError)),
  }).annotate({ identifier: "ImageConfigResponse" }),
);

export type ImageConfigResponse = typeof ImageConfigResponse.Type;

export const SnapStartResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApplyOn: Schema.optionalKey(optionalRestJsonMember(SnapStartApplyOn)),
    OptimizationStatus: Schema.optionalKey(
      optionalRestJsonMember(SnapStartOptimizationStatus),
    ),
  }).annotate({ identifier: "SnapStartResponse" }),
);

export type SnapStartResponse = typeof SnapStartResponse.Type;

export const RuntimeVersionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuntimeVersionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(26),
          Schema.isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    Error: Schema.optionalKey(optionalRestJsonMember(RuntimeVersionError)),
  }).annotate({ identifier: "RuntimeVersionConfig" }),
);

export type RuntimeVersionConfig = typeof RuntimeVersionConfig.Type;

export const DestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OnSuccess: Schema.optionalKey(optionalRestJsonMember(OnSuccess)),
    OnFailure: Schema.optionalKey(optionalRestJsonMember(OnFailure)),
  }).annotate({ identifier: "DestinationConfig" }),
);

export type DestinationConfig = typeof DestinationConfig.Type;

export const S3FilesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DirectS3Read: Schema.optionalKey(optionalRestJsonMember(DirectS3Read)),
  }).annotate({ identifier: "S3FilesConfig" }),
);

export type S3FilesConfig = typeof S3FilesConfig.Type;

export const GetFunctionEventInvokeConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_18,
          ),
        ),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      MaximumEventAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema.isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      DestinationConfig: Schema.optionalKey(
        optionalRestJsonMember(DestinationConfig),
      ),
    }),
  );

export type GetFunctionEventInvokeConfigResponseContent =
  typeof GetFunctionEventInvokeConfigResponseContent.Type;

export const PutFunctionEventInvokeConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      MaximumEventAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema.isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      DestinationConfig: Schema.optionalKey(
        optionalRestJsonMember(DestinationConfig),
      ),
    }),
  );

export type PutFunctionEventInvokeConfigRequest =
  typeof PutFunctionEventInvokeConfigRequest.Type;

export const PutFunctionEventInvokeConfigResponseContent =
  GetFunctionEventInvokeConfigResponseContent;

export type PutFunctionEventInvokeConfigResponseContent =
  typeof PutFunctionEventInvokeConfigResponseContent.Type;

export const FileSystemConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(256),
      schemaPattern_32,
    ),
    LocalMountPath: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(160),
      schemaPattern_33,
    ),
    S3FilesConfig: Schema.optionalKey(optionalRestJsonMember(S3FilesConfig)),
  }).annotate({ identifier: "FileSystemConfig" }),
);

export type FileSystemConfig = typeof FileSystemConfig.Type;

export const CreateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_10,
    ),
    Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
    Role: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(10000),
      schemaPattern_11,
    ),
    Handler: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    Code: FunctionCode,
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
        ),
      ),
    ),
    Timeout: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(5400).annotate({
            expected: "a value less than or equal to 5400",
          }),
        ),
      ),
    ),
    MemorySize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          Schema.isLessThanOrEqualTo(32768).annotate({
            expected: "a value less than or equal to 32768",
          }),
        ),
      ),
    ),
    Publish: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    PublishTo: Schema.optionalKey(
      optionalRestJsonMember(FunctionVersionLatestPublished),
    ),
    VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfig)),
    PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
    DeadLetterConfig: Schema.optionalKey(
      optionalRestJsonMember(DeadLetterConfig),
    ),
    Environment: Schema.optionalKey(optionalRestJsonMember(Environment)),
    KMSKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_12,
        ),
      ),
    ),
    TracingConfig: Schema.optionalKey(optionalRestJsonMember(TracingConfig)),
    Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    Layers: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
    ),
    FileSystemConfigs: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(FileSystemConfig).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(1),
        ),
      ),
    ),
    CodeSigningConfigArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(200),
          schemaPattern_14,
        ),
      ),
    ),
    ImageConfig: Schema.optionalKey(optionalRestJsonMember(ImageConfig)),
    Architectures: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Architecture).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(1),
        ),
      ),
    ),
    EphemeralStorage: Schema.optionalKey(
      optionalRestJsonMember(EphemeralStorage),
    ),
    SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStart)),
    LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
    TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
    CapacityProviderConfig: Schema.optionalKey(
      optionalRestJsonMember(CapacityProviderConfig),
    ),
    DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
  }),
);

export type CreateFunctionRequest = typeof CreateFunctionRequest.Type;

export const CreateFunctionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_15,
          ),
        ),
      ),
      Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
      Role: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_11,
          ),
        ),
      ),
      Handler: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      CodeSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
      Description: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(256),
          ),
        ),
      ),
      Timeout: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(5400).annotate({
              expected: "a value less than or equal to 5400",
            }),
          ),
        ),
      ),
      MemorySize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(128).annotate({
              expected: "a value greater than or equal to 128",
            }),
            Schema.isLessThanOrEqualTo(32768).annotate({
              expected: "a value less than or equal to 32768",
            }),
          ),
        ),
      ),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(100),
            schemaPattern_16,
          ),
        ),
      ),
      CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Version: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1024),
            schemaPattern_17,
          ),
        ),
      ),
      VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfigResponse)),
      DeadLetterConfig: Schema.optionalKey(
        optionalRestJsonMember(DeadLetterConfig),
      ),
      Environment: Schema.optionalKey(
        optionalRestJsonMember(EnvironmentResponse),
      ),
      KMSKeyArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_12,
          ),
        ),
      ),
      TracingConfig: Schema.optionalKey(
        optionalRestJsonMember(TracingConfigResponse),
      ),
      MasterArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_18,
          ),
        ),
      ),
      RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Layers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Layer))),
      State: Schema.optionalKey(optionalRestJsonMember(State)),
      StateReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      StateReasonCode: Schema.optionalKey(
        optionalRestJsonMember(StateReasonCode),
      ),
      LastUpdateStatus: Schema.optionalKey(
        optionalRestJsonMember(LastUpdateStatus),
      ),
      LastUpdateStatusReason: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      LastUpdateStatusReasonCode: Schema.optionalKey(
        optionalRestJsonMember(LastUpdateStatusReasonCode),
      ),
      FileSystemConfigs: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(FileSystemConfig).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(1),
          ),
        ),
      ),
      SigningProfileVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_5,
          ),
        ),
      ),
      SigningJobArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_5,
          ),
        ),
      ),
      PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
      ImageConfigResponse: Schema.optionalKey(
        optionalRestJsonMember(ImageConfigResponse),
      ),
      Architectures: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(Architecture).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1),
          ),
        ),
      ),
      EphemeralStorage: Schema.optionalKey(
        optionalRestJsonMember(EphemeralStorage),
      ),
      SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStartResponse)),
      RuntimeVersionConfig: Schema.optionalKey(
        optionalRestJsonMember(RuntimeVersionConfig),
      ),
      LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
      TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
      CapacityProviderConfig: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderConfig),
      ),
      ConfigSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
    }),
);

export type CreateFunctionResponseContent =
  typeof CreateFunctionResponseContent.Type;

export const GetFunctionConfigurationResponseContent =
  CreateFunctionResponseContent;

export type GetFunctionConfigurationResponseContent =
  typeof GetFunctionConfigurationResponseContent.Type;

export const PublishVersionResponseContent = CreateFunctionResponseContent;

export type PublishVersionResponseContent =
  typeof PublishVersionResponseContent.Type;

export const UpdateFunctionCodeResponseContent = CreateFunctionResponseContent;

export type UpdateFunctionCodeResponseContent =
  typeof UpdateFunctionCodeResponseContent.Type;

export const UpdateFunctionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_10,
      ),
      Role: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_11,
          ),
        ),
      ),
      Handler: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      Description: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(256),
          ),
        ),
      ),
      Timeout: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(5400).annotate({
              expected: "a value less than or equal to 5400",
            }),
          ),
        ),
      ),
      MemorySize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(128).annotate({
              expected: "a value greater than or equal to 128",
            }),
            Schema.isLessThanOrEqualTo(32768).annotate({
              expected: "a value less than or equal to 32768",
            }),
          ),
        ),
      ),
      VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfig)),
      Environment: Schema.optionalKey(optionalRestJsonMember(Environment)),
      Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
      DeadLetterConfig: Schema.optionalKey(
        optionalRestJsonMember(DeadLetterConfig),
      ),
      KMSKeyArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_12,
          ),
        ),
      ),
      TracingConfig: Schema.optionalKey(optionalRestJsonMember(TracingConfig)),
      RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Layers: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(2048),
              schemaPattern_13,
            ),
          ),
        ),
      ),
      FileSystemConfigs: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(FileSystemConfig).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(1),
          ),
        ),
      ),
      ImageConfig: Schema.optionalKey(optionalRestJsonMember(ImageConfig)),
      EphemeralStorage: Schema.optionalKey(
        optionalRestJsonMember(EphemeralStorage),
      ),
      SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStart)),
      LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
      CapacityProviderConfig: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderConfig),
      ),
      DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
    }),
  );

export type UpdateFunctionConfigurationRequest =
  typeof UpdateFunctionConfigurationRequest.Type;

export const UpdateFunctionConfigurationResponseContent =
  CreateFunctionResponseContent;

export type UpdateFunctionConfigurationResponseContent =
  typeof UpdateFunctionConfigurationResponseContent.Type;

export const FunctionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    FunctionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_15,
        ),
      ),
    ),
    Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
    Role: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_11,
        ),
      ),
    ),
    Handler: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    CodeSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
        ),
      ),
    ),
    Timeout: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(5400).annotate({
            expected: "a value less than or equal to 5400",
          }),
        ),
      ),
    ),
    MemorySize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          Schema.isLessThanOrEqualTo(32768).annotate({
            expected: "a value less than or equal to 32768",
          }),
        ),
      ),
    ),
    LastModified: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ),
    ),
    CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Version: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    VpcConfig: Schema.optionalKey(optionalRestJsonMember(VpcConfigResponse)),
    DeadLetterConfig: Schema.optionalKey(
      optionalRestJsonMember(DeadLetterConfig),
    ),
    Environment: Schema.optionalKey(
      optionalRestJsonMember(EnvironmentResponse),
    ),
    KMSKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_12,
        ),
      ),
    ),
    TracingConfig: Schema.optionalKey(
      optionalRestJsonMember(TracingConfigResponse),
    ),
    MasterArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_18,
        ),
      ),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Layers: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Layer))),
    State: Schema.optionalKey(optionalRestJsonMember(State)),
    StateReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    StateReasonCode: Schema.optionalKey(
      optionalRestJsonMember(StateReasonCode),
    ),
    LastUpdateStatus: Schema.optionalKey(
      optionalRestJsonMember(LastUpdateStatus),
    ),
    LastUpdateStatusReason: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    LastUpdateStatusReasonCode: Schema.optionalKey(
      optionalRestJsonMember(LastUpdateStatusReasonCode),
    ),
    FileSystemConfigs: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(FileSystemConfig).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(1),
        ),
      ),
    ),
    SigningProfileVersionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_5,
        ),
      ),
    ),
    SigningJobArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_5,
        ),
      ),
    ),
    PackageType: Schema.optionalKey(optionalRestJsonMember(PackageType)),
    ImageConfigResponse: Schema.optionalKey(
      optionalRestJsonMember(ImageConfigResponse),
    ),
    Architectures: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Architecture).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(1),
        ),
      ),
    ),
    EphemeralStorage: Schema.optionalKey(
      optionalRestJsonMember(EphemeralStorage),
    ),
    SnapStart: Schema.optionalKey(optionalRestJsonMember(SnapStartResponse)),
    RuntimeVersionConfig: Schema.optionalKey(
      optionalRestJsonMember(RuntimeVersionConfig),
    ),
    LoggingConfig: Schema.optionalKey(optionalRestJsonMember(LoggingConfig)),
    TenancyConfig: Schema.optionalKey(optionalRestJsonMember(TenancyConfig)),
    CapacityProviderConfig: Schema.optionalKey(
      optionalRestJsonMember(CapacityProviderConfig),
    ),
    ConfigSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
  }).annotate({ identifier: "FunctionConfiguration" }),
);

export type FunctionConfiguration = typeof FunctionConfiguration.Type;

export const ListFunctionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Functions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(FunctionConfiguration)),
      ),
    }),
);

export type ListFunctionsResponseContent =
  typeof ListFunctionsResponseContent.Type;
