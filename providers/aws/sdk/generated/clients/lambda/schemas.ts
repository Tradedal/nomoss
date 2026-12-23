// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]{1,140}|[a-zA-Z0-9-_]{1,140})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z0-9-_]+)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^lambda:GetLayerVersion$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\d{12}|\\*|arn:(aws[a-zA-Z-]*):iam::\\d{12}:root$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(lambda:[*]|lambda:[a-zA-Z]+|[*])$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([a-zA-Z0-9-]+):lambda:([a-zA-Z0-9-]+):(\\d{12}):function:([a-zA-Z0-9_-]+):(\\$LATEST(?:\\.PUBLISHED)?|[0-9]+)\\/durable-execution\\/([a-zA-Z0-9_-]+)\\/([a-zA-Z0-9_-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/]+={0,2}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9-_]+)$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\$LATEST(\\.PUBLISHED)?|[0-9]+)$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]{1,64})(:((?!\\d+$)[0-9a-zA-Z-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((?!^\\d+$)^[0-9a-zA-Z-_]+$)$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(|[a-zA-Z0-9$_-]+)$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_])+)?|runtime\\/[a-zA-Z0-9-_./]+)$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\$LATEST\\.PUBLISHED|[0-9]+)$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\._:\\/=+\\-@ ]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^ALL|(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}$",
      "u",
    ),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|layer:([a-zA-Z0-9-_]+)|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z0-9-_.]+)$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^csc-[a-zA-Z0-9-_\\.]{17}$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ a-zA-Z0-9-\\/*:_+=.@-]*$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^ /\\.$\\x22]*$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(^(?!(system\\x2e)))(^[_a-zA-Z0-9])([^$]*)$", "u"),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]+Exception$", "u")),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:elasticfilesystem:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:access-point\\/fsap-[a-f0-9]{17}$|^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9-_.]+$", "u")),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:lambda:[a-z0-9-]+:\\d{12}:runtime\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
      "u",
    ),
  ),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
      "u",
    ),
  ),
);

const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u")),
);

const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])+$", "u")),
);

export const AddLayerVersionPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LayerName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      VersionNumber: Schema_Number.check(Schema_isFinite()),
      StatementId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
      Action: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(22),
        schemaPattern_3,
      ),
      Principal: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_4,
      ),
      OrganizationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(34),
            schemaPattern_5,
          ),
        ),
      ),
      RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AddLayerVersionPermissionRequest =
  typeof AddLayerVersionPermissionRequest.Type;

export const AddLayerVersionPermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Statement: optionalKey(optionalRestJsonMember(Schema_String)),
      RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AddLayerVersionPermissionResponseContent =
  typeof AddLayerVersionPermissionResponseContent.Type;

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(Schema_String)),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ResourceConflictException = InvalidParameterValueException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceException = ResourceNotFoundException;

export type ServiceException = typeof ServiceException.Type;

export const AddPermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Statement: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type AddPermissionResponseContent =
  typeof AddPermissionResponseContent.Type;

export const PublicPolicyException = ResourceNotFoundException;

export type PublicPolicyException = typeof PublicPolicyException.Type;

export const CancelDurableExecutionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      JobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
    }),
  );

export type CancelDurableExecutionJobRequest =
  typeof CancelDurableExecutionJobRequest.Type;

export const KMSAccessDeniedException = ResourceNotFoundException;

export type KMSAccessDeniedException = typeof KMSAccessDeniedException.Type;

export const KMSDisabledException = ResourceNotFoundException;

export type KMSDisabledException = typeof KMSDisabledException.Type;

export const KMSInvalidStateException = ResourceNotFoundException;

export type KMSInvalidStateException = typeof KMSInvalidStateException.Type;

export const KMSNotFoundException = ResourceNotFoundException;

export type KMSNotFoundException = typeof KMSNotFoundException.Type;

export const AliasLimitExceededException = InvalidParameterValueException;

export type AliasLimitExceededException =
  typeof AliasLimitExceededException.Type;

export const CapacityProviderLimitExceededException =
  InvalidParameterValueException;

export type CapacityProviderLimitExceededException =
  typeof CapacityProviderLimitExceededException.Type;

export const CodeSigningConfigNotFoundException = ResourceNotFoundException;

export type CodeSigningConfigNotFoundException =
  typeof CodeSigningConfigNotFoundException.Type;

export const CodeStorageExceededException = InvalidParameterValueException;

export type CodeStorageExceededException =
  typeof CodeStorageExceededException.Type;

export const CodeVerificationFailedException = ResourceNotFoundException;

export type CodeVerificationFailedException =
  typeof CodeVerificationFailedException.Type;

export const FunctionVersionsPerCapacityProviderLimitExceededException =
  InvalidParameterValueException;

export type FunctionVersionsPerCapacityProviderLimitExceededException =
  typeof FunctionVersionsPerCapacityProviderLimitExceededException.Type;

export const InvalidCodeSignatureException = ResourceNotFoundException;

export type InvalidCodeSignatureException =
  typeof InvalidCodeSignatureException.Type;

export const DeleteAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_17,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_18,
    ),
  }),
);

export type DeleteAliasRequest = typeof DeleteAliasRequest.Type;

export const DeleteCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CapacityProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_22,
      ),
    }),
);

export type DeleteCapacityProviderRequest =
  typeof DeleteCapacityProviderRequest.Type;

export const DeleteCodeSigningConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CodeSigningConfigArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
    }),
);

export type DeleteCodeSigningConfigRequest =
  typeof DeleteCodeSigningConfigRequest.Type;

export const DeleteDurableExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    }),
);

export type DeleteDurableExecutionRequest =
  typeof DeleteDurableExecutionRequest.Type;

export const DeleteDurableExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeletionRequestTimestamp: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
  );

export type DeleteDurableExecutionResponseContent =
  typeof DeleteDurableExecutionResponseContent.Type;

export const DeleteEventSourceMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UUID: Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
    }),
);

export type DeleteEventSourceMappingRequest =
  typeof DeleteEventSourceMappingRequest.Type;

export const ResourceInUseException = ResourceNotFoundException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const DeleteFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    Qualifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type DeleteFunctionRequest = typeof DeleteFunctionRequest.Type;

export const DeleteFunctionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusCode: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DeleteFunctionResponse = typeof DeleteFunctionResponse.Type;

export const DeleteFunctionCodeSigningConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
    }),
  );

export type DeleteFunctionCodeSigningConfigRequest =
  typeof DeleteFunctionCodeSigningConfigRequest.Type;

export const DeleteFunctionConcurrencyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_17,
      ),
    }),
  );

export type DeleteFunctionConcurrencyRequest =
  typeof DeleteFunctionConcurrencyRequest.Type;

export const DeleteFunctionEventInvokeConfigRequest = DeleteFunctionRequest;

export type DeleteFunctionEventInvokeConfigRequest =
  typeof DeleteFunctionEventInvokeConfigRequest.Type;

export const DeleteFunctionUrlConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_33,
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_34,
          ),
        ),
      ),
    }),
);

export type DeleteFunctionUrlConfigRequest =
  typeof DeleteFunctionUrlConfigRequest.Type;

export const DeleteLayerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type DeleteLayerRequest = typeof DeleteLayerRequest.Type;

export const DeleteLayerVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    VersionNumber: Schema_Number.check(Schema_isFinite()),
  }),
);

export type DeleteLayerVersionRequest = typeof DeleteLayerVersionRequest.Type;

export const DeleteProvisionedConcurrencyConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_17,
      ),
      Qualifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_37,
      ),
    }),
  );

export type DeleteProvisionedConcurrencyConfigRequest =
  typeof DeleteProvisionedConcurrencyConfigRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_38,
      ),
      RevisionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_39,
          ),
        ),
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequest.Type;

export const GetAliasRequest = DeleteAliasRequest;

export type GetAliasRequest = typeof GetAliasRequest.Type;

export const GetCapacityProviderRequest = DeleteCapacityProviderRequest;

export type GetCapacityProviderRequest = typeof GetCapacityProviderRequest.Type;

export const GetCodeSigningConfigRequest = DeleteCodeSigningConfigRequest;

export type GetCodeSigningConfigRequest =
  typeof GetCodeSigningConfigRequest.Type;

export const GetDurableExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DurableExecutionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_14,
    ),
    IncludeExecutionData: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }),
);

export type GetDurableExecutionRequest = typeof GetDurableExecutionRequest.Type;

export const GetDurableExecutionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      IncludeExecutionData: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      ReverseOrder: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type GetDurableExecutionHistoryRequest =
  typeof GetDurableExecutionHistoryRequest.Type;

export const GetDurableExecutionJobRequest = CancelDurableExecutionJobRequest;

export type GetDurableExecutionJobRequest =
  typeof GetDurableExecutionJobRequest.Type;

export const GetDurableExecutionStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      CheckpointToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_15,
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type GetDurableExecutionStateRequest =
  typeof GetDurableExecutionStateRequest.Type;

export const GetEventSourceMappingRequest = DeleteEventSourceMappingRequest;

export type GetEventSourceMappingRequest =
  typeof GetEventSourceMappingRequest.Type;

export const GetFunctionRequest = DeleteFunctionRequest;

export type GetFunctionRequest = typeof GetFunctionRequest.Type;

export const GetFunctionCodeSigningConfigRequest =
  DeleteFunctionCodeSigningConfigRequest;

export type GetFunctionCodeSigningConfigRequest =
  typeof GetFunctionCodeSigningConfigRequest.Type;

export const GetFunctionCodeSigningConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CodeSigningConfigArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_17,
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
    Struct({
      ReservedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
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
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_40,
      ),
    }),
  );

export type GetFunctionRecursionConfigRequest =
  typeof GetFunctionRecursionConfigRequest.Type;

export const GetFunctionScalingConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_40,
      ),
      Qualifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_41,
      ),
    }),
);

export type GetFunctionScalingConfigRequest =
  typeof GetFunctionScalingConfigRequest.Type;

export const GetFunctionUrlConfigRequest = DeleteFunctionUrlConfigRequest;

export type GetFunctionUrlConfigRequest =
  typeof GetFunctionUrlConfigRequest.Type;

export const GetLayerRequest = DeleteLayerRequest;

export type GetLayerRequest = typeof GetLayerRequest.Type;

export const GetLayerVersionRequest = DeleteLayerVersionRequest;

export type GetLayerVersionRequest = typeof GetLayerVersionRequest.Type;

export const GetLayerVersionByArnRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_29,
      ),
    }),
);

export type GetLayerVersionByArnRequest =
  typeof GetLayerVersionByArnRequest.Type;

export const GetLayerVersionPolicyRequest = DeleteLayerVersionRequest;

export type GetLayerVersionPolicyRequest =
  typeof GetLayerVersionPolicyRequest.Type;

export const GetLayerVersionPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Policy: optionalKey(optionalRestJsonMember(Schema_String)),
      RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetLayerVersionPolicyResponseContent =
  typeof GetLayerVersionPolicyResponseContent.Type;

export const GetPolicyRequest = DeleteFunctionRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetPolicyResponseContent = GetLayerVersionPolicyResponseContent;

export type GetPolicyResponseContent = typeof GetPolicyResponseContent.Type;

export const GetProvisionedConcurrencyConfigRequest =
  DeleteProvisionedConcurrencyConfigRequest;

export type GetProvisionedConcurrencyConfigRequest =
  typeof GetProvisionedConcurrencyConfigRequest.Type;

export const ProvisionedConcurrencyConfigNotFoundException =
  InvalidParameterValueException;

export type ProvisionedConcurrencyConfigNotFoundException =
  typeof ProvisionedConcurrencyConfigNotFoundException.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_38,
    ),
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Policy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(20480),
            schemaPattern_42,
          ),
        ),
      ),
      RevisionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_39,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const GetRuntimeManagementConfigRequest = DeleteFunctionRequest;

export type GetRuntimeManagementConfigRequest =
  typeof GetRuntimeManagementConfigRequest.Type;

export const InvocationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusCode: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FunctionError: optionalKey(optionalRestJsonMember(Schema_String)),
    LogResult: optionalKey(optionalRestJsonMember(Schema_String)),
    Payload: optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ExecutedVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_21,
        ),
      ),
    ),
    DurableExecutionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_14,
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

export const DurableExecutionAlreadyStartedException =
  ResourceNotFoundException;

export type DurableExecutionAlreadyStartedException =
  typeof DurableExecutionAlreadyStartedException.Type;

export const EC2AccessDeniedException = ResourceNotFoundException;

export type EC2AccessDeniedException = typeof EC2AccessDeniedException.Type;

export const EC2ThrottledException = ResourceNotFoundException;

export type EC2ThrottledException = typeof EC2ThrottledException.Type;

export const EC2UnexpectedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    EC2ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type EC2UnexpectedException = typeof EC2UnexpectedException.Type;

export const EFSIOException = ResourceNotFoundException;

export type EFSIOException = typeof EFSIOException.Type;

export const EFSMountConnectivityException = ResourceNotFoundException;

export type EFSMountConnectivityException =
  typeof EFSMountConnectivityException.Type;

export const EFSMountFailureException = ResourceNotFoundException;

export type EFSMountFailureException = typeof EFSMountFailureException.Type;

export const EFSMountTimeoutException = ResourceNotFoundException;

export type EFSMountTimeoutException = typeof EFSMountTimeoutException.Type;

export const ENILimitReachedException = ResourceNotFoundException;

export type ENILimitReachedException = typeof ENILimitReachedException.Type;

export const ENINotReadyException = ResourceNotFoundException;

export type ENINotReadyException = typeof ENINotReadyException.Type;

export const InvalidRequestContentException = InvalidParameterValueException;

export type InvalidRequestContentException =
  typeof InvalidRequestContentException.Type;

export const InvalidRuntimeException = ResourceNotFoundException;

export type InvalidRuntimeException = typeof InvalidRuntimeException.Type;

export const InvalidSecurityGroupIDException = ResourceNotFoundException;

export type InvalidSecurityGroupIDException =
  typeof InvalidSecurityGroupIDException.Type;

export const InvalidSubnetIDException = ResourceNotFoundException;

export type InvalidSubnetIDException = typeof InvalidSubnetIDException.Type;

export const InvalidZipFileException = ResourceNotFoundException;

export type InvalidZipFileException = typeof InvalidZipFileException.Type;

export const ModeNotSupportedException = InvalidParameterValueException;

export type ModeNotSupportedException = typeof ModeNotSupportedException.Type;

export const NoPublishedVersionException = ResourceNotFoundException;

export type NoPublishedVersionException =
  typeof NoPublishedVersionException.Type;

export const RecursiveInvocationException = ResourceNotFoundException;

export type RecursiveInvocationException =
  typeof RecursiveInvocationException.Type;

export const RequestTooLargeException = InvalidParameterValueException;

export type RequestTooLargeException = typeof RequestTooLargeException.Type;

export const ResourceNotReadyException = InvalidParameterValueException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const RuntimeAliasDeletedException = InvalidParameterValueException;

export type RuntimeAliasDeletedException =
  typeof RuntimeAliasDeletedException.Type;

export const RuntimeVersionDeletedException = InvalidParameterValueException;

export type RuntimeVersionDeletedException =
  typeof RuntimeVersionDeletedException.Type;

export const S3FilesMountConnectivityException = ResourceNotFoundException;

export type S3FilesMountConnectivityException =
  typeof S3FilesMountConnectivityException.Type;

export const S3FilesMountFailureException = ResourceNotFoundException;

export type S3FilesMountFailureException =
  typeof S3FilesMountFailureException.Type;

export const S3FilesMountTimeoutException = ResourceNotFoundException;

export type S3FilesMountTimeoutException =
  typeof S3FilesMountTimeoutException.Type;

export const SerializedRequestEntityTooLargeException =
  InvalidParameterValueException;

export type SerializedRequestEntityTooLargeException =
  typeof SerializedRequestEntityTooLargeException.Type;

export const ServiceQuotaExceededException = ResourceNotFoundException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const SnapStartException = ResourceNotFoundException;

export type SnapStartException = typeof SnapStartException.Type;

export const SnapStartNotReadyException = ResourceNotFoundException;

export type SnapStartNotReadyException = typeof SnapStartNotReadyException.Type;

export const SnapStartRegenerationFailureException = ResourceNotFoundException;

export type SnapStartRegenerationFailureException =
  typeof SnapStartRegenerationFailureException.Type;

export const SnapStartTimeoutException = ResourceNotFoundException;

export type SnapStartTimeoutException = typeof SnapStartTimeoutException.Type;

export const SubnetIPAddressLimitReachedException = ResourceNotFoundException;

export type SubnetIPAddressLimitReachedException =
  typeof SubnetIPAddressLimitReachedException.Type;

export const UnsupportedMediaTypeException = InvalidParameterValueException;

export type UnsupportedMediaTypeException =
  typeof UnsupportedMediaTypeException.Type;

export const InvokeAsyncRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    InvokeArgs: AwsUploadBody,
  }),
);

export type InvokeAsyncRequest = typeof InvokeAsyncRequest.Type;

export const InvokeAsyncResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type InvokeAsyncResponse = typeof InvokeAsyncResponse.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_17,
    ),
    FunctionVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_19,
        ),
      ),
    ),
    Marker: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }),
);

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListCodeSigningConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }),
);

export type ListCodeSigningConfigsRequest =
  typeof ListCodeSigningConfigsRequest.Type;

export const ListEventSourceMappingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventSourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FunctionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }),
);

export type ListEventSourceMappingsRequest =
  typeof ListEventSourceMappingsRequest.Type;

export const ListFunctionEventInvokeConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListFunctionEventInvokeConfigsRequest =
  typeof ListFunctionEventInvokeConfigsRequest.Type;

export const ListFunctionUrlConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_33,
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListFunctionUrlConfigsRequest =
  typeof ListFunctionUrlConfigsRequest.Type;

export const ListFunctionVersionsByCapacityProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_22,
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListFunctionVersionsByCapacityProviderRequest =
  typeof ListFunctionVersionsByCapacityProviderRequest.Type;

export const ListFunctionsByCodeSigningConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CodeSigningConfigArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListFunctionsByCodeSigningConfigRequest =
  typeof ListFunctionsByCodeSigningConfigRequest.Type;

export const ListFunctionsByCodeSigningConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
      FunctionArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(10000),
              schemaPattern_20,
            ),
          ),
        ),
      ),
    }),
  );

export type ListFunctionsByCodeSigningConfigResponseContent =
  typeof ListFunctionsByCodeSigningConfigResponseContent.Type;

export const ListProvisionedConcurrencyConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_17,
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListProvisionedConcurrencyConfigsRequest =
  typeof ListProvisionedConcurrencyConfigsRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
      schemaPattern_47,
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListVersionsByFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }),
);

export type ListVersionsByFunctionRequest =
  typeof ListVersionsByFunctionRequest.Type;

export const PauseDurableExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_16,
          ),
        ),
      ),
      Reason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      ExecutionTimeoutPaused: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
    }),
);

export type PauseDurableExecutionRequest =
  typeof PauseDurableExecutionRequest.Type;

export const PutFunctionCodeSigningConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CodeSigningConfigArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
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
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_17,
      ),
      ReservedConcurrentExecutions: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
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

export const PutProvisionedConcurrencyConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_17,
      ),
      Qualifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_37,
      ),
      ProvisionedConcurrentExecutions: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type PutProvisionedConcurrencyConfigRequest =
  typeof PutProvisionedConcurrencyConfigRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_38,
    ),
    Policy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20480),
      schemaPattern_42,
    ),
    RevisionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_39,
        ),
      ),
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponseContent =
  GetResourcePolicyResponseContent;

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const RemoveLayerVersionPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LayerName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      VersionNumber: Schema_Number.check(Schema_isFinite()),
      StatementId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
      RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveLayerVersionPermissionRequest =
  typeof RemoveLayerVersionPermissionRequest.Type;

export const RemovePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    StatementId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_48,
    ),
    Qualifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type RemovePermissionRequest = typeof RemovePermissionRequest.Type;

export const ResumeDurableExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_16,
          ),
        ),
      ),
      Reason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type ResumeDurableExecutionRequest =
  typeof ResumeDurableExecutionRequest.Type;

export const CallbackTimeoutException = ResourceNotFoundException;

export type CallbackTimeoutException = typeof CallbackTimeoutException.Type;

export const SendDurableExecutionCallbackHeartbeatRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CallbackId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_15,
      ),
    }),
  );

export type SendDurableExecutionCallbackHeartbeatRequest =
  typeof SendDurableExecutionCallbackHeartbeatRequest.Type;

export const SendDurableExecutionCallbackSuccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CallbackId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_15,
      ),
      Result: optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
  );

export type SendDurableExecutionCallbackSuccessRequest =
  typeof SendDurableExecutionCallbackSuccessRequest.Type;

export const StopDurableExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StopTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type StopDurableExecutionResponseContent =
  typeof StopDurableExecutionResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
      schemaPattern_47,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_49,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateLayerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type UpdateLayerRequest = typeof UpdateLayerRequest.Type;

export const ThrottleReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThrottleReason" }),
);

export type ThrottleReason = typeof ThrottleReason.Type;

export const FunctionUrlAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FunctionUrlAuthType" }),
);

export type FunctionUrlAuthType = typeof FunctionUrlAuthType.Type;

export const DurableExecutionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DurableExecutionJobStatus" }),
);

export type DurableExecutionJobStatus = typeof DurableExecutionJobStatus.Type;

export const DurableExecutionJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DurableExecutionJobType" }),
);

export type DurableExecutionJobType = typeof DurableExecutionJobType.Type;

export const CapacityProviderVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetIds: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_52,
      ),
    ).check(isMinLength(1), isMaxLength(16)),
    SecurityGroupIds: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_53,
      ),
    ).check(isMinLength(0), isMaxLength(5)),
  }).annotate({ identifier: "CapacityProviderVpcConfig" }),
);

export type CapacityProviderVpcConfig = typeof CapacityProviderVpcConfig.Type;

export const CapacityProviderPermissionsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityProviderOperatorRoleArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_28,
      ),
    }).annotate({ identifier: "CapacityProviderPermissionsConfig" }),
  );

export type CapacityProviderPermissionsConfig =
  typeof CapacityProviderPermissionsConfig.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_49,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_49,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const AllowedPublishers = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SigningProfileVersionArns: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_9,
      ),
    ).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "AllowedPublishers" }),
);

export type AllowedPublishers = typeof AllowedPublishers.Type;

export const ScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaximumConcurrency: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ScalingConfig" }),
);

export type ScalingConfig = typeof ScalingConfig.Type;

export const EventSourcePosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventSourcePosition" }),
);

export type EventSourcePosition = typeof EventSourcePosition.Type;

export const FunctionResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FunctionResponseType" }),
);

export type FunctionResponseType = typeof FunctionResponseType.Type;

export const ProvisionedPollerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumPollers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    MaximumPollers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    PollerGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_59,
        ),
      ),
    ),
  }).annotate({ identifier: "ProvisionedPollerConfig" }),
);

export type ProvisionedPollerConfig = typeof ProvisionedPollerConfig.Type;

export const FilterCriteriaError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(50),
          schemaPattern_60,
        ),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
      ),
    ),
  }).annotate({ identifier: "FilterCriteriaError" }),
);

export type FilterCriteriaError = typeof FilterCriteriaError.Type;

export const Runtime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Runtime" }),
);

export type Runtime = typeof Runtime.Type;

export const FunctionVersionLatestPublished = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "FunctionVersionLatestPublished" }),
);

export type FunctionVersionLatestPublished =
  typeof FunctionVersionLatestPublished.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_52,
          ),
        ).check(isMinLength(0), isMaxLength(16)),
      ),
    ),
    SecurityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_53,
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    Ipv6AllowedForDualStack: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const PackageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageType" }),
);

export type PackageType = typeof PackageType.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const ImageConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntryPoint: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1500)),
      ),
    ),
    Command: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1500)),
      ),
    ),
    WorkingDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
  }).annotate({ identifier: "ImageConfig" }),
);

export type ImageConfig = typeof ImageConfig.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Architecture" }),
);

export type Architecture = typeof Architecture.Type;

export const EphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Size: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(512).annotate({
        expected: "a value greater than or equal to 512",
      }),
      isLessThanOrEqualTo(32768).annotate({
        expected: "a value less than or equal to 32768",
      }),
    ),
  }).annotate({ identifier: "EphemeralStorage" }),
);

export type EphemeralStorage = typeof EphemeralStorage.Type;

export const DurableConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KMSKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
    RetentionPeriodInDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
    ),
    ExecutionTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(31622400).annotate({
            expected: "a value less than or equal to 31622400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DurableConfig" }),
);

export type DurableConfig = typeof DurableConfig.Type;

export const FunctionRuntimeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeArn: Schema_String.check(
      isMinCodePoints(48),
      isMaxCodePoints(2048),
      schemaPattern_65,
    ),
    RuntimeAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "FunctionRuntimeConfig" }),
);

export type FunctionRuntimeConfig = typeof FunctionRuntimeConfig.Type;

export const VpcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_52,
          ),
        ).check(isMinLength(0), isMaxLength(16)),
      ),
    ),
    SecurityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_53,
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    VpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    Ipv6AllowedForDualStack: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "VpcConfigResponse" }),
);

export type VpcConfigResponse = typeof VpcConfigResponse.Type;

export const Layer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
    CodeSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    SigningProfileVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
    SigningJobArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "Layer" }),
);

export type Layer = typeof Layer.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const StateReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StateReasonCode" }),
);

export type StateReasonCode = typeof StateReasonCode.Type;

export const LastUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastUpdateStatus" }),
);

export type LastUpdateStatus = typeof LastUpdateStatus.Type;

export const LastUpdateStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastUpdateStatusReasonCode" }),
);

export type LastUpdateStatusReasonCode = typeof LastUpdateStatusReasonCode.Type;

export const Cors = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowCredentials: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AllowHeaders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_61,
          ),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    AllowMethods: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(6),
            schemaPattern_61,
          ),
        ).check(isMinLength(0), isMaxLength(6)),
      ),
    ),
    AllowOrigins: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_61,
          ),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    ExposeHeaders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_61,
          ),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    MaxAge: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Cors" }),
);

export type Cors = typeof Cors.Type;

export const InvokeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvokeMode" }),
);

export type InvokeMode = typeof InvokeMode.Type;

export const LayerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LayerState" }),
);

export type LayerState = typeof LayerState.Type;

export const LayerStateReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LayerStateReasonCode" }),
);

export type LayerStateReasonCode = typeof LayerStateReasonCode.Type;

export const LayerLastUpdateStatusReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "LayerLastUpdateStatusReasonCode" }),
);

export type LayerLastUpdateStatusReasonCode =
  typeof LayerLastUpdateStatusReasonCode.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalCodeSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CodeSizeUnzipped: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CodeSizeZipped: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    ConcurrentExecutions: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    UnreservedConcurrentExecutions: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountLimit" }),
);

export type AccountLimit = typeof AccountLimit.Type;

export const AccountUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalCodeSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    FunctionCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AccountUsage" }),
);

export type AccountUsage = typeof AccountUsage.Type;

export const ErrorObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorMessage: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ErrorType: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ErrorData: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    StackTrace: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.annotate({ format: "password" })),
      ),
    ),
  }).annotate({ identifier: "ErrorObject" }),
);

export type ErrorObject = typeof ErrorObject.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const TraceHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    XAmznTraceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(8192)),
      ),
    ),
  }).annotate({ identifier: "TraceHeader" }),
);

export type TraceHeader = typeof TraceHeader.Type;

export const PauseDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PauseRequestTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    ExecutionTimeoutPaused: Schema_Boolean,
  }).annotate({ identifier: "PauseDetails" }),
);

export type PauseDetails = typeof PauseDetails.Type;

export const TagsError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(21),
      schemaPattern_60,
    ),
    Message: Schema_String.check(
      isMinCodePoints(84),
      isMaxCodePoints(1000),
      schemaPattern_32,
    ),
  }).annotate({ identifier: "TagsError" }),
);

export type TagsError = typeof TagsError.Type;

export const Concurrency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReservedConcurrentExecutions: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Concurrency" }),
);

export type Concurrency = typeof Concurrency.Type;

export const RecursiveLoop = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecursiveLoop" }),
);

export type RecursiveLoop = typeof RecursiveLoop.Type;

export const FunctionScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinExecutionEnvironments: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(15000).annotate({
            expected: "a value less than or equal to 15000",
          }),
        ),
      ),
    ),
    MaxExecutionEnvironments: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(15000).annotate({
            expected: "a value less than or equal to 15000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FunctionScalingConfig" }),
);

export type FunctionScalingConfig = typeof FunctionScalingConfig.Type;

export const ProvisionedConcurrencyStatusEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ProvisionedConcurrencyStatusEnum" }),
  );

export type ProvisionedConcurrencyStatusEnum =
  typeof ProvisionedConcurrencyStatusEnum.Type;

export const UpdateRuntimeOn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateRuntimeOn" }),
);

export type UpdateRuntimeOn = typeof UpdateRuntimeOn.Type;

export const InvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvocationType" }),
);

export type InvocationType = typeof InvocationType.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const ResponseStreamingInvocationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ResponseStreamingInvocationType" }),
);

export type ResponseStreamingInvocationType =
  typeof ResponseStreamingInvocationType.Type;

export const CapacityProviderState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityProviderState" }),
);

export type CapacityProviderState = typeof CapacityProviderState.Type;

export const FunctionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FunctionVersion" }),
);

export type FunctionVersion = typeof FunctionVersion.Type;

export const LayerStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LayerStateFilter" }),
);

export type LayerStateFilter = typeof LayerStateFilter.Type;

export const StopDurableExecutionsByFunctionStatusFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "StopDurableExecutionsByFunctionStatusFilter",
    }),
  );

export type StopDurableExecutionsByFunctionStatusFilter =
  typeof StopDurableExecutionsByFunctionStatusFilter.Type;

export const S3ObjectStorageMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3ObjectStorageMode" }),
);

export type S3ObjectStorageMode = typeof S3ObjectStorageMode.Type;

export const InvokeWithResponseStreamCompleteEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
      ErrorDetails: optionalKey(optionalRestJsonMember(Schema_String)),
      LogResult: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InvokeWithResponseStreamCompleteEvent" }),
  );

export type InvokeWithResponseStreamCompleteEvent =
  typeof InvokeWithResponseStreamCompleteEvent.Type;

export const InvokeResponseStreamUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Payload: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InvokeResponseStreamUpdate" }),
);

export type InvokeResponseStreamUpdate = typeof InvokeResponseStreamUpdate.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const OperationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationAction" }),
);

export type OperationAction = typeof OperationAction.Type;

export const ContextOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplayChildren: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ContextOptions" }),
);

export type ContextOptions = typeof ContextOptions.Type;

export const StepOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextAttemptDelaySeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(31622400).annotate({
            expected: "a value less than or equal to 31622400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StepOptions" }),
);

export type StepOptions = typeof StepOptions.Type;

export const WaitOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WaitSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(31622400).annotate({
            expected: "a value less than or equal to 31622400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WaitOptions" }),
);

export type WaitOptions = typeof WaitOptions.Type;

export const CallbackOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(99999999).annotate({
            expected: "a value less than or equal to 99999999",
          }),
        ),
      ),
    ),
    HeartbeatTimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(99999999).annotate({
            expected: "a value less than or equal to 99999999",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CallbackOptions" }),
);

export type CallbackOptions = typeof CallbackOptions.Type;

export const ChainedInvokeOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    TenantId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_44,
        ),
      ),
    ),
    ClientContext: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3583)),
      ),
    ),
    XAmznTraceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(8192)),
      ),
    ),
  }).annotate({ identifier: "ChainedInvokeOptions" }),
);

export type ChainedInvokeOptions = typeof ChainedInvokeOptions.Type;

export const AdditionalVersionWeights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_66,
      ),
    ).annotate({
      identifier: "AdditionalVersionWeights",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalVersionWeights = typeof AdditionalVersionWeights.Type;

export const CapacityProviderScalingMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CapacityProviderScalingMode" }),
);

export type CapacityProviderScalingMode =
  typeof CapacityProviderScalingMode.Type;

export const PropagateTagsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropagateTagsMode" }),
);

export type PropagateTagsMode = typeof PropagateTagsMode.Type;

export const CodeSigningPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeSigningPolicy" }),
);

export type CodeSigningPolicy = typeof CodeSigningPolicy.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pattern: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const EventSourceMappingMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventSourceMappingMetric" }),
);

export type EventSourceMappingMetric = typeof EventSourceMappingMetric.Type;

export const EventSourceMappingSystemLogLevel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "EventSourceMappingSystemLogLevel" }),
  );

export type EventSourceMappingSystemLogLevel =
  typeof EventSourceMappingSystemLogLevel.Type;

export const OnSuccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(350),
          schemaPattern_67,
        ),
      ),
    ),
  }).annotate({ identifier: "OnSuccess" }),
);

export type OnSuccess = typeof OnSuccess.Type;

export const OnFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(350),
          schemaPattern_67,
        ),
      ),
    ),
  }).annotate({ identifier: "OnFailure" }),
);

export type OnFailure = typeof OnFailure.Type;

export const SourceAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceAccessType" }),
);

export type SourceAccessType = typeof SourceAccessType.Type;

export const Endpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(300),
        schemaPattern_68,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(2).annotate({ expected: "a value with at most 2 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "Endpoints",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Endpoints = typeof Endpoints.Type;

export const KafkaEventSourceMappingConsumptionMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "KafkaEventSourceMappingConsumptionMode",
    }),
  );

export type KafkaEventSourceMappingConsumptionMode =
  typeof KafkaEventSourceMappingConsumptionMode.Type;

export const FullDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FullDocument" }),
);

export type FullDocument = typeof FullDocument.Type;

export const EnvironmentVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.annotate({ format: "password" }))
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(schemaPattern_70.annotate({ format: "password" })),
      ).annotate({
        identifier: "EnvironmentVariables",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EnvironmentVariables = typeof EnvironmentVariables.Type;

export const TracingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TracingMode" }),
);

export type TracingMode = typeof TracingMode.Type;

export const SnapStartApplyOn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SnapStartApplyOn" }),
);

export type SnapStartApplyOn = typeof SnapStartApplyOn.Type;

export const LogFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogFormat" }),
);

export type LogFormat = typeof LogFormat.Type;

export const ApplicationLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationLogLevel" }),
);

export type ApplicationLogLevel = typeof ApplicationLogLevel.Type;

export const SystemLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SystemLogLevel" }),
);

export type SystemLogLevel = typeof SystemLogLevel.Type;

export const TenantIsolationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TenantIsolationMode" }),
);

export type TenantIsolationMode = typeof TenantIsolationMode.Type;

export const LambdaManagedInstancesCapacityProviderConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityProviderArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_45,
      ),
      PerExecutionEnvironmentMaxConcurrency: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1600).annotate({
              expected: "a value less than or equal to 1600",
            }),
          ),
        ),
      ),
      ExecutionEnvironmentMemoryGiBPerVCpu: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "LambdaManagedInstancesCapacityProviderConfig" }),
  );

export type LambdaManagedInstancesCapacityProviderConfig =
  typeof LambdaManagedInstancesCapacityProviderConfig.Type;

export const AcceleratorMemoryGB = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal(3),
    Literal(6),
    Literal(12),
    Literal(16),
    Literal(24),
    Literal(48),
  ]).annotate({ identifier: "AcceleratorMemoryGB" }),
);

export type AcceleratorMemoryGB = typeof AcceleratorMemoryGB.Type;

export const EnvironmentError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "EnvironmentError" }),
);

export type EnvironmentError = typeof EnvironmentError.Type;

export const ImageConfigError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "ImageConfigError" }),
);

export type ImageConfigError = typeof ImageConfigError.Type;

export const SnapStartOptimizationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SnapStartOptimizationStatus" }),
);

export type SnapStartOptimizationStatus =
  typeof SnapStartOptimizationStatus.Type;

export const RuntimeVersionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RuntimeVersionError" }),
);

export type RuntimeVersionError = typeof RuntimeVersionError.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const ContextStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ContextStartedDetails" }),
);

export type ContextStartedDetails = typeof ContextStartedDetails.Type;

export const WaitStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Duration: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ScheduledEndTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "WaitStartedDetails" }),
);

export type WaitStartedDetails = typeof WaitStartedDetails.Type;

export const WaitSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WaitSucceededDetails" }),
);

export type WaitSucceededDetails = typeof WaitSucceededDetails.Type;

export const StepStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "StepStartedDetails" }),
);

export type StepStartedDetails = typeof StepStartedDetails.Type;

export const CallbackStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CallbackId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_15,
    ),
    HeartbeatTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Timeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CallbackStartedDetails" }),
);

export type CallbackStartedDetails = typeof CallbackStartedDetails.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const ExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputPayload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
  }).annotate({ identifier: "ExecutionDetails" }),
);

export type ExecutionDetails = typeof ExecutionDetails.Type;

export const WaitDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScheduledEndTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "WaitDetails" }),
);

export type WaitDetails = typeof WaitDetails.Type;

export const ResolvedS3Object = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Bucket: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_50,
        ),
      ),
    ),
    S3Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
    S3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
  }).annotate({ identifier: "ResolvedS3Object" }),
);

export type ResolvedS3Object = typeof ResolvedS3Object.Type;

export const FunctionCodeLocationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "FunctionCodeLocationError" }),
);

export type FunctionCodeLocationError = typeof FunctionCodeLocationError.Type;

export const CapacityProviderPredefinedMetricType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CapacityProviderPredefinedMetricType",
    }),
  );

export type CapacityProviderPredefinedMetricType =
  typeof CapacityProviderPredefinedMetricType.Type;

export const SchemaRegistryEventRecordFormat = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SchemaRegistryEventRecordFormat" }),
);

export type SchemaRegistryEventRecordFormat =
  typeof SchemaRegistryEventRecordFormat.Type;

export const DirectS3Read = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DirectS3Read" }),
);

export type DirectS3Read = typeof DirectS3Read.Type;

export const EventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Payload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
    Truncated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EventInput" }),
);

export type EventInput = typeof EventInput.Type;

export const EventResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Payload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
    Truncated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EventResult" }),
);

export type EventResult = typeof EventResult.Type;

export const RetryDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CurrentAttempt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    NextAttemptDelaySeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetryDetails" }),
);

export type RetryDetails = typeof RetryDetails.Type;

export const EventPauseReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Payload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    Truncated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EventPauseReason" }),
);

export type EventPauseReason = typeof EventPauseReason.Type;

export const EventResumeReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Payload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    Truncated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EventResumeReason" }),
);

export type EventResumeReason = typeof EventResumeReason.Type;

export const KafkaSchemaRegistryAuthType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "KafkaSchemaRegistryAuthType" }),
);

export type KafkaSchemaRegistryAuthType =
  typeof KafkaSchemaRegistryAuthType.Type;

export const KafkaSchemaValidationAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "KafkaSchemaValidationAttribute" }),
);

export type KafkaSchemaValidationAttribute =
  typeof KafkaSchemaValidationAttribute.Type;

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    retryAfterSeconds: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: optionalKey(optionalRestJsonMember(ThrottleReason)),
  }),
);

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const AddPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    StatementId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_2,
    ),
    Action: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000),
      schemaPattern_7,
    ),
    Principal: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    SourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
    FunctionUrlAuthType: optionalKey(
      optionalRestJsonMember(FunctionUrlAuthType),
    ),
    InvokedViaFunctionUrl: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SourceAccount: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(12),
          schemaPattern_10,
        ),
      ),
    ),
    EventSourceToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    Qualifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    PrincipalOrgID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type AddPermissionRequest = typeof AddPermissionRequest.Type;

export const CancelDurableExecutionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
      JobStatus: DurableExecutionJobStatus,
      JobType: DurableExecutionJobType,
    }),
  );

export type CancelDurableExecutionJobResponseContent =
  typeof CancelDurableExecutionJobResponseContent.Type;

export const ListDurableExecutionJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      JobStatuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DurableExecutionJobStatus).check(
            isMinLength(1),
            isMaxLength(6),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      JobType: optionalKey(optionalRestJsonMember(DurableExecutionJobType)),
      DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListDurableExecutionJobsRequest =
  typeof ListDurableExecutionJobsRequest.Type;

export const StopDurableExecutionsByFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
      JobStatus: DurableExecutionJobStatus,
      JobType: DurableExecutionJobType,
      StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type StopDurableExecutionsByFunctionResponseContent =
  typeof StopDurableExecutionsByFunctionResponseContent.Type;

export const DurableExecutionJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    JobStatus: DurableExecutionJobStatus,
    JobType: DurableExecutionJobType,
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Qualifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    DryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DurableExecutionJob" }),
);

export type DurableExecutionJob = typeof DurableExecutionJob.Type;

export const CreateLayerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateLayerRequest = typeof CreateLayerRequest.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
      schemaPattern_47,
    ),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PublishVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_17,
    ),
    CodeSha256: optionalKey(optionalRestJsonMember(Schema_String)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    PublishTo: optionalKey(
      optionalRestJsonMember(FunctionVersionLatestPublished),
    ),
  }),
);

export type PublishVersionRequest = typeof PublishVersionRequest.Type;

export const ListLayerVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompatibleArchitecture: optionalKey(optionalRestJsonMember(Architecture)),
    CompatibleRuntime: optionalKey(optionalRestJsonMember(Runtime)),
    LayerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    Marker: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListLayerVersionsRequest = typeof ListLayerVersionsRequest.Type;

export const InstanceRequirements = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    AllowedInstanceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(30),
            schemaPattern_54,
          ),
        ).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    ExcludedInstanceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(30),
            schemaPattern_54,
          ),
        ).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
  }).annotate({ identifier: "InstanceRequirements" }),
);

export type InstanceRequirements = typeof InstanceRequirements.Type;

export const LayerVersionsListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
    Version: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    CreatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(100),
          schemaPattern_32,
        ),
      ),
    ),
    CompatibleArchitectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
    CompatibleRuntimes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Runtime).check(isMinLength(0), isMaxLength(15)),
      ),
    ),
    LicenseInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_32,
        ),
      ),
    ),
  }).annotate({ identifier: "LayerVersionsListItem" }),
);

export type LayerVersionsListItem = typeof LayerVersionsListItem.Type;

export const PutFunctionScalingConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionState: optionalKey(optionalRestJsonMember(State)),
    }),
  );

export type PutFunctionScalingConfigResponseContent =
  typeof PutFunctionScalingConfigResponseContent.Type;

export const FunctionVersionsByCapacityProviderListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_31,
      ),
      State: State,
    }).annotate({ identifier: "FunctionVersionsByCapacityProviderListItem" }),
  );

export type FunctionVersionsByCapacityProviderListItem =
  typeof FunctionVersionsByCapacityProviderListItem.Type;

export const CreateFunctionUrlConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_33,
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_34,
          ),
        ),
      ),
      AuthType: FunctionUrlAuthType,
      Cors: optionalKey(optionalRestJsonMember(Cors)),
      InvokeMode: optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
);

export type CreateFunctionUrlConfigRequest =
  typeof CreateFunctionUrlConfigRequest.Type;

export const CreateFunctionUrlConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionUrl: Schema_String.check(
        isMinCodePoints(40),
        isMaxCodePoints(100),
      ),
      FunctionArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_20,
      ),
      AuthType: FunctionUrlAuthType,
      Cors: optionalKey(optionalRestJsonMember(Cors)),
      CreationTime: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(100),
        schemaPattern_32,
      ),
      InvokeMode: optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
  );

export type CreateFunctionUrlConfigResponseContent =
  typeof CreateFunctionUrlConfigResponseContent.Type;

export const GetFunctionUrlConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionUrl: Schema_String.check(
        isMinCodePoints(40),
        isMaxCodePoints(100),
      ),
      FunctionArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_20,
      ),
      AuthType: FunctionUrlAuthType,
      Cors: optionalKey(optionalRestJsonMember(Cors)),
      CreationTime: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(100),
        schemaPattern_32,
      ),
      LastModifiedTime: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(100),
        schemaPattern_32,
      ),
      InvokeMode: optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
  );

export type GetFunctionUrlConfigResponseContent =
  typeof GetFunctionUrlConfigResponseContent.Type;

export const UpdateFunctionUrlConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_33,
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_34,
          ),
        ),
      ),
      AuthType: optionalKey(optionalRestJsonMember(FunctionUrlAuthType)),
      Cors: optionalKey(optionalRestJsonMember(Cors)),
      InvokeMode: optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
);

export type UpdateFunctionUrlConfigRequest =
  typeof UpdateFunctionUrlConfigRequest.Type;

export const UpdateFunctionUrlConfigResponseContent =
  GetFunctionUrlConfigResponseContent;

export type UpdateFunctionUrlConfigResponseContent =
  typeof UpdateFunctionUrlConfigResponseContent.Type;

export const FunctionUrlConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionUrl: Schema_String.check(isMinCodePoints(40), isMaxCodePoints(100)),
    FunctionArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000),
      schemaPattern_20,
    ),
    CreationTime: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(100),
      schemaPattern_32,
    ),
    LastModifiedTime: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(100),
      schemaPattern_32,
    ),
    Cors: optionalKey(optionalRestJsonMember(Cors)),
    AuthType: FunctionUrlAuthType,
    InvokeMode: optionalKey(optionalRestJsonMember(InvokeMode)),
  }).annotate({ identifier: "FunctionUrlConfig" }),
);

export type FunctionUrlConfig = typeof FunctionUrlConfig.Type;

export const DeleteLayerResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(140),
          schemaPattern_35,
        ),
      ),
    ),
    LayerArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_36,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(LayerState)),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(100),
          schemaPattern_32,
        ),
      ),
    ),
  }),
);

export type DeleteLayerResponseContent = typeof DeleteLayerResponseContent.Type;

export const CreateLayerResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(140),
          schemaPattern_35,
        ),
      ),
    ),
    LayerArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_36,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(LayerState)),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(100),
          schemaPattern_32,
        ),
      ),
    ),
    StateReason: optionalKey(optionalRestJsonMember(Schema_String)),
    StateReasonCode: optionalKey(optionalRestJsonMember(LayerStateReasonCode)),
    LastUpdateStatus: optionalKey(optionalRestJsonMember(LastUpdateStatus)),
    LastUpdateStatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdateStatusReasonCode: optionalKey(
      optionalRestJsonMember(LayerLastUpdateStatusReasonCode),
    ),
  }),
);

export type CreateLayerResponseContent = typeof CreateLayerResponseContent.Type;

export const GetLayerResponseContent = CreateLayerResponseContent;

export type GetLayerResponseContent = typeof GetLayerResponseContent.Type;

export const UpdateLayerResponseContent = CreateLayerResponseContent;

export type UpdateLayerResponseContent = typeof UpdateLayerResponseContent.Type;

export const GetAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountLimit: optionalKey(optionalRestJsonMember(AccountLimit)),
      AccountUsage: optionalKey(optionalRestJsonMember(AccountUsage)),
    }),
  );

export type GetAccountSettingsResponseContent =
  typeof GetAccountSettingsResponseContent.Type;

export const SendDurableExecutionCallbackFailureRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CallbackId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_15,
      ),
      Error: optionalKey(optionalRestJsonMember(ErrorObject)),
    }),
  );

export type SendDurableExecutionCallbackFailureRequest =
  typeof SendDurableExecutionCallbackFailureRequest.Type;

export const StopDurableExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      Error: optionalKey(optionalRestJsonMember(ErrorObject)),
    }),
);

export type StopDurableExecutionRequest =
  typeof StopDurableExecutionRequest.Type;

export const ContextDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplayChildren: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Result: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "ContextDetails" }),
);

export type ContextDetails = typeof ContextDetails.Type;

export const StepDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attempt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    NextAttemptTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Result: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "StepDetails" }),
);

export type StepDetails = typeof StepDetails.Type;

export const CallbackDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CallbackId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
    Result: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "CallbackDetails" }),
);

export type CallbackDetails = typeof CallbackDetails.Type;

export const ChainedInvokeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Result: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "ChainedInvokeDetails" }),
);

export type ChainedInvokeDetails = typeof ChainedInvokeDetails.Type;

export const EventError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Payload: optionalKey(optionalRestJsonMember(ErrorObject)),
    Truncated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EventError" }),
);

export type EventError = typeof EventError.Type;

export const ListDurableExecutionsByFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      DurableExecutionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_13,
          ),
        ),
      ),
      Statuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExecutionStatus).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      StartedAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StartedBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ReverseOrder: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListDurableExecutionsByFunctionRequest =
  typeof ListDurableExecutionsByFunctionRequest.Type;

export const Execution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DurableExecutionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_14,
    ),
    DurableExecutionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    FunctionArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000),
      schemaPattern_31,
    ),
    Status: ExecutionStatus,
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    KMSKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "Execution" }),
);

export type Execution = typeof Execution.Type;

export const GetDurableExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      DurableExecutionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
      FunctionArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_31,
      ),
      InputPayload: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(6291456),
          ),
        ),
      ),
      Result: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(6291456),
          ),
        ),
      ),
      Error: optionalKey(optionalRestJsonMember(ErrorObject)),
      StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: ExecutionStatus,
      EndTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
      TraceHeader: optionalKey(optionalRestJsonMember(TraceHeader)),
      ExecutionDataIncluded: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      DurableConfig: optionalKey(optionalRestJsonMember(DurableConfig)),
      PauseDetails: optionalKey(optionalRestJsonMember(PauseDetails)),
      ExpectedExecutionTimeoutTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetDurableExecutionResponseContent =
  typeof GetDurableExecutionResponseContent.Type;

export const GetFunctionRecursionConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecursiveLoop: optionalKey(optionalRestJsonMember(RecursiveLoop)),
    }),
  );

export type GetFunctionRecursionConfigResponseContent =
  typeof GetFunctionRecursionConfigResponseContent.Type;

export const PutFunctionRecursionConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_40,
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
    Struct({
      FunctionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_20,
          ),
        ),
      ),
      AppliedFunctionScalingConfig: optionalKey(
        optionalRestJsonMember(FunctionScalingConfig),
      ),
      RequestedFunctionScalingConfig: optionalKey(
        optionalRestJsonMember(FunctionScalingConfig),
      ),
    }),
  );

export type GetFunctionScalingConfigResponseContent =
  typeof GetFunctionScalingConfigResponseContent.Type;

export const PutFunctionScalingConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_40,
      ),
      Qualifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_41,
      ),
      FunctionScalingConfig: optionalKey(
        optionalRestJsonMember(FunctionScalingConfig),
      ),
    }),
);

export type PutFunctionScalingConfigRequest =
  typeof PutFunctionScalingConfigRequest.Type;

export const GetProvisionedConcurrencyConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RequestedProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AvailableProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      AllocatedProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(ProvisionedConcurrencyStatusEnum),
      ),
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(100),
            schemaPattern_32,
          ),
        ),
      ),
    }),
  );

export type GetProvisionedConcurrencyConfigResponseContent =
  typeof GetProvisionedConcurrencyConfigResponseContent.Type;

export const PutProvisionedConcurrencyConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RequestedProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AllocatedProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      AvailableProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(ProvisionedConcurrencyStatusEnum),
      ),
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(100),
            schemaPattern_32,
          ),
        ),
      ),
    }),
  );

export type PutProvisionedConcurrencyConfigResponseContent =
  typeof PutProvisionedConcurrencyConfigResponseContent.Type;

export const ProvisionedConcurrencyConfigListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_20,
          ),
        ),
      ),
      RequestedProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AvailableProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      AllocatedProvisionedConcurrentExecutions: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(ProvisionedConcurrencyStatusEnum),
      ),
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(100),
            schemaPattern_32,
          ),
        ),
      ),
    }).annotate({ identifier: "ProvisionedConcurrencyConfigListItem" }),
  );

export type ProvisionedConcurrencyConfigListItem =
  typeof ProvisionedConcurrencyConfigListItem.Type;

export const GetRuntimeManagementConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateRuntimeOn: optionalKey(optionalRestJsonMember(UpdateRuntimeOn)),
      FunctionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_31,
          ),
        ),
      ),
      RuntimeVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(26),
            isMaxCodePoints(2048),
            schemaPattern_43,
          ),
        ),
      ),
    }),
  );

export type GetRuntimeManagementConfigResponseContent =
  typeof GetRuntimeManagementConfigResponseContent.Type;

export const PutRuntimeManagementConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      UpdateRuntimeOn: UpdateRuntimeOn,
      RuntimeVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(26),
            isMaxCodePoints(2048),
            schemaPattern_43,
          ),
        ),
      ),
    }),
  );

export type PutRuntimeManagementConfigRequest =
  typeof PutRuntimeManagementConfigRequest.Type;

export const PutRuntimeManagementConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateRuntimeOn: UpdateRuntimeOn,
      FunctionArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000),
        schemaPattern_20,
      ),
      RuntimeVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(26),
            isMaxCodePoints(2048),
            schemaPattern_43,
          ),
        ),
      ),
    }),
  );

export type PutRuntimeManagementConfigResponseContent =
  typeof PutRuntimeManagementConfigResponseContent.Type;

export const InvocationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    InvocationType: optionalKey(optionalRestJsonMember(InvocationType)),
    LogType: optionalKey(optionalRestJsonMember(LogType)),
    ClientContext: optionalKey(optionalRestJsonMember(Schema_String)),
    DurableExecutionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    Payload: optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    Qualifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    TenantId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_44,
        ),
      ),
    ),
  }),
);

export type InvocationRequest = typeof InvocationRequest.Type;

export const InvokeWithResponseStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      LogType: optionalKey(optionalRestJsonMember(LogType)),
      ClientContext: optionalKey(optionalRestJsonMember(Schema_String)),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      Payload: optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
      TenantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_44,
          ),
        ),
      ),
      InvocationType: optionalKey(
        optionalRestJsonMember(ResponseStreamingInvocationType),
      ),
    }),
);

export type InvokeWithResponseStreamRequest =
  typeof InvokeWithResponseStreamRequest.Type;

export const ListCapacityProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      State: optionalKey(optionalRestJsonMember(CapacityProviderState)),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListCapacityProvidersRequest =
  typeof ListCapacityProvidersRequest.Type;

export const ListFunctionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MasterRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_46,
        ),
      ),
    ),
    FunctionVersion: optionalKey(optionalRestJsonMember(FunctionVersion)),
    Marker: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }),
);

export type ListFunctionsRequest = typeof ListFunctionsRequest.Type;

export const ListLayersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompatibleArchitecture: optionalKey(optionalRestJsonMember(Architecture)),
    CompatibleRuntime: optionalKey(optionalRestJsonMember(Runtime)),
    Marker: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    States: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LayerStateFilter).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
  }),
);

export type ListLayersRequest = typeof ListLayersRequest.Type;

export const StopDurableExecutionsByFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      ExecutionStatuses: Schema_Array(
        StopDurableExecutionsByFunctionStatusFilter,
      ).check(
        isMinLength(1),
        isMaxLength(2),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      StartedBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StopReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      DryRun: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type StopDurableExecutionsByFunctionRequest =
  typeof StopDurableExecutionsByFunctionRequest.Type;

export const StopDurableExecutionsByFunctionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      ExecutionStatuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StopDurableExecutionsByFunctionStatusFilter).check(
            isMinLength(1),
            isMaxLength(2),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      StartedBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DryRun: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ApproximateExecutionsToStopCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      StoppedExecutionCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      StopReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }).annotate({ identifier: "StopDurableExecutionsByFunctionDetails" }),
  );

export type StopDurableExecutionsByFunctionDetails =
  typeof StopDurableExecutionsByFunctionDetails.Type;

export const UpdateFunctionCodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_17,
    ),
    ZipFile: optionalKey(optionalRestJsonMember(Schema_String)),
    S3Bucket: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_50,
        ),
      ),
    ),
    S3Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
    S3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
    S3ObjectStorageMode: optionalKey(
      optionalRestJsonMember(S3ObjectStorageMode),
    ),
    ImageUri: optionalKey(optionalRestJsonMember(Schema_String)),
    Architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    Publish: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    PublishTo: optionalKey(
      optionalRestJsonMember(FunctionVersionLatestPublished),
    ),
    DryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceKMSKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
  }),
);

export type UpdateFunctionCodeRequest = typeof UpdateFunctionCodeRequest.Type;

export const FunctionCode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ZipFile: optionalKey(optionalRestJsonMember(Schema_String)),
    S3Bucket: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_50,
        ),
      ),
    ),
    S3Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
    S3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
    S3ObjectStorageMode: optionalKey(
      optionalRestJsonMember(S3ObjectStorageMode),
    ),
    ImageUri: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceKMSKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "FunctionCode" }),
);

export type FunctionCode = typeof FunctionCode.Type;

export const LayerVersionContentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Bucket: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_50,
        ),
      ),
    ),
    S3Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
    S3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_32,
        ),
      ),
    ),
    S3ObjectStorageMode: optionalKey(
      optionalRestJsonMember(S3ObjectStorageMode),
    ),
    ZipFile: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LayerVersionContentInput" }),
);

export type LayerVersionContentInput = typeof LayerVersionContentInput.Type;

export const InvokeWithResponseStreamResponseEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          PayloadChunk: InvokeResponseStreamUpdate,
        }).annotate({ title: "PayloadChunk" }),
        Struct({
          InvokeComplete: InvokeWithResponseStreamCompleteEvent,
        }).annotate({ title: "InvokeComplete" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InvokeWithResponseStreamResponseEvent" }),
  );

export type InvokeWithResponseStreamResponseEvent =
  typeof InvokeWithResponseStreamResponseEvent.Type;

export const OperationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    ParentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_51,
        ),
      ),
    ),
    Type: OperationType,
    SubType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_13,
        ),
      ),
    ),
    Action: OperationAction,
    Payload: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(ErrorObject)),
    ContextOptions: optionalKey(optionalRestJsonMember(ContextOptions)),
    StepOptions: optionalKey(optionalRestJsonMember(StepOptions)),
    WaitOptions: optionalKey(optionalRestJsonMember(WaitOptions)),
    CallbackOptions: optionalKey(optionalRestJsonMember(CallbackOptions)),
    ChainedInvokeOptions: optionalKey(
      optionalRestJsonMember(ChainedInvokeOptions),
    ),
  }).annotate({ identifier: "OperationUpdate" }),
);

export type OperationUpdate = typeof OperationUpdate.Type;

export const AliasRoutingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdditionalVersionWeights: optionalKey(
      optionalRestJsonMember(AdditionalVersionWeights),
    ),
  }).annotate({ identifier: "AliasRoutingConfiguration" }),
);

export type AliasRoutingConfiguration = typeof AliasRoutingConfiguration.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: optionalKey(optionalRestJsonMember(PropagateTagsMode)),
    ExplicitTags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const CodeSigningPolicies = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UntrustedArtifactOnDeployment: optionalKey(
      optionalRestJsonMember(CodeSigningPolicy),
    ),
  }).annotate({ identifier: "CodeSigningPolicies" }),
);

export type CodeSigningPolicies = typeof CodeSigningPolicies.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const EventSourceMappingMetricsConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Metrics: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventSourceMappingMetric).check(
            isMinLength(0),
            isMaxLength(3),
          ),
        ),
      ),
    }).annotate({ identifier: "EventSourceMappingMetricsConfig" }),
);

export type EventSourceMappingMetricsConfig =
  typeof EventSourceMappingMetricsConfig.Type;

export const EventSourceMappingLoggingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SystemLogLevel: optionalKey(
        optionalRestJsonMember(EventSourceMappingSystemLogLevel),
      ),
    }).annotate({ identifier: "EventSourceMappingLoggingConfig" }),
);

export type EventSourceMappingLoggingConfig =
  typeof EventSourceMappingLoggingConfig.Type;

export const DestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OnSuccess: optionalKey(optionalRestJsonMember(OnSuccess)),
    OnFailure: optionalKey(optionalRestJsonMember(OnFailure)),
  }).annotate({ identifier: "DestinationConfig" }),
);

export type DestinationConfig = typeof DestinationConfig.Type;

export const SourceAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(SourceAccessType)),
    URI: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_56,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceAccessConfiguration" }),
);

export type SourceAccessConfiguration = typeof SourceAccessConfiguration.Type;

export const SelfManagedEventSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Endpoints: optionalKey(optionalRestJsonMember(Endpoints)),
  }).annotate({ identifier: "SelfManagedEventSource" }),
);

export type SelfManagedEventSource = typeof SelfManagedEventSource.Type;

export const DocumentDBEventSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatabaseName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_57,
          ),
        ),
      ),
      CollectionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(57),
            schemaPattern_58,
          ),
        ),
      ),
      FullDocument: optionalKey(optionalRestJsonMember(FullDocument)),
    }).annotate({ identifier: "DocumentDBEventSourceConfig" }),
);

export type DocumentDBEventSourceConfig =
  typeof DocumentDBEventSourceConfig.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Variables: optionalKey(optionalRestJsonMember(EnvironmentVariables)),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const TracingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: optionalKey(optionalRestJsonMember(TracingMode)),
  }).annotate({ identifier: "TracingConfig" }),
);

export type TracingConfig = typeof TracingConfig.Type;

export const TracingConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: optionalKey(optionalRestJsonMember(TracingMode)),
  }).annotate({ identifier: "TracingConfigResponse" }),
);

export type TracingConfigResponse = typeof TracingConfigResponse.Type;

export const SnapStart = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplyOn: optionalKey(optionalRestJsonMember(SnapStartApplyOn)),
  }).annotate({ identifier: "SnapStart" }),
);

export type SnapStart = typeof SnapStart.Type;

export const LoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogFormat: optionalKey(optionalRestJsonMember(LogFormat)),
    ApplicationLogLevel: optionalKey(
      optionalRestJsonMember(ApplicationLogLevel),
    ),
    SystemLogLevel: optionalKey(optionalRestJsonMember(SystemLogLevel)),
    LogGroup: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_64,
        ),
      ),
    ),
  }).annotate({ identifier: "LoggingConfig" }),
);

export type LoggingConfig = typeof LoggingConfig.Type;

export const CapacityProviderLoggingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SystemLogLevel: optionalKey(optionalRestJsonMember(SystemLogLevel)),
      LogGroup: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_64,
          ),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderLoggingConfig" }),
);

export type CapacityProviderLoggingConfig =
  typeof CapacityProviderLoggingConfig.Type;

export const TenancyConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantIsolationMode: TenantIsolationMode,
  }).annotate({ identifier: "TenancyConfig" }),
);

export type TenancyConfig = typeof TenancyConfig.Type;

export const CapacityProviderConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LambdaManagedInstancesCapacityProviderConfig:
      LambdaManagedInstancesCapacityProviderConfig,
  }).annotate({ identifier: "CapacityProviderConfig" }),
);

export type CapacityProviderConfig = typeof CapacityProviderConfig.Type;

export const AcceleratorConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorMemorySize: AcceleratorMemoryGB,
  }).annotate({ identifier: "AcceleratorConfig" }),
);

export type AcceleratorConfig = typeof AcceleratorConfig.Type;

export const EnvironmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Variables: optionalKey(optionalRestJsonMember(EnvironmentVariables)),
    Error: optionalKey(optionalRestJsonMember(EnvironmentError)),
  }).annotate({ identifier: "EnvironmentResponse" }),
);

export type EnvironmentResponse = typeof EnvironmentResponse.Type;

export const ImageConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageConfig: optionalKey(optionalRestJsonMember(ImageConfig)),
    Error: optionalKey(optionalRestJsonMember(ImageConfigError)),
  }).annotate({ identifier: "ImageConfigResponse" }),
);

export type ImageConfigResponse = typeof ImageConfigResponse.Type;

export const SnapStartResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplyOn: optionalKey(optionalRestJsonMember(SnapStartApplyOn)),
    OptimizationStatus: optionalKey(
      optionalRestJsonMember(SnapStartOptimizationStatus),
    ),
  }).annotate({ identifier: "SnapStartResponse" }),
);

export type SnapStartResponse = typeof SnapStartResponse.Type;

export const RuntimeVersionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(26),
          isMaxCodePoints(2048),
          schemaPattern_43,
        ),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(RuntimeVersionError)),
  }).annotate({ identifier: "RuntimeVersionConfig" }),
);

export type RuntimeVersionConfig = typeof RuntimeVersionConfig.Type;

export const LayerVersionContentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(10000)),
      ),
    ),
    CodeSha256: optionalKey(optionalRestJsonMember(Schema_String)),
    CodeSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    SigningProfileVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
    SigningJobArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
    ResolvedS3Object: optionalKey(optionalRestJsonMember(ResolvedS3Object)),
  }).annotate({ identifier: "LayerVersionContentOutput" }),
);

export type LayerVersionContentOutput = typeof LayerVersionContentOutput.Type;

export const FunctionCodeLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RepositoryType: optionalKey(optionalRestJsonMember(Schema_String)),
    Location: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(10000)),
      ),
    ),
    ImageUri: optionalKey(optionalRestJsonMember(Schema_String)),
    ResolvedImageUri: optionalKey(optionalRestJsonMember(Schema_String)),
    ResolvedS3Object: optionalKey(optionalRestJsonMember(ResolvedS3Object)),
    SourceKMSKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(FunctionCodeLocationError)),
  }).annotate({ identifier: "FunctionCodeLocation" }),
);

export type FunctionCodeLocation = typeof FunctionCodeLocation.Type;

export const TargetTrackingScalingPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PredefinedMetricType: CapacityProviderPredefinedMetricType,
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "TargetTrackingScalingPolicy" }),
);

export type TargetTrackingScalingPolicy =
  typeof TargetTrackingScalingPolicy.Type;

export const S3FilesConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectS3Read: optionalKey(optionalRestJsonMember(DirectS3Read)),
  }).annotate({ identifier: "S3FilesConfig" }),
);

export type S3FilesConfig = typeof S3FilesConfig.Type;

export const ExecutionStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Input: EventInput,
    ExecutionTimeout: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ExecutionStartedDetails" }),
);

export type ExecutionStartedDetails = typeof ExecutionStartedDetails.Type;

export const ChainedInvokeStartedDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      TenantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_44,
          ),
        ),
      ),
      Input: optionalKey(optionalRestJsonMember(EventInput)),
      ExecutedVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
      DurableExecutionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_14,
          ),
        ),
      ),
    }).annotate({ identifier: "ChainedInvokeStartedDetails" }),
);

export type ChainedInvokeStartedDetails =
  typeof ChainedInvokeStartedDetails.Type;

export const ExecutionSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Result: EventResult,
  }).annotate({ identifier: "ExecutionSucceededDetails" }),
);

export type ExecutionSucceededDetails = typeof ExecutionSucceededDetails.Type;

export const ContextSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Result: EventResult,
  }).annotate({ identifier: "ContextSucceededDetails" }),
);

export type ContextSucceededDetails = typeof ContextSucceededDetails.Type;

export const ChainedInvokeSucceededDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Result: EventResult,
    }).annotate({ identifier: "ChainedInvokeSucceededDetails" }),
);

export type ChainedInvokeSucceededDetails =
  typeof ChainedInvokeSucceededDetails.Type;

export const CallbackSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Result: EventResult,
  }).annotate({ identifier: "CallbackSucceededDetails" }),
);

export type CallbackSucceededDetails = typeof CallbackSucceededDetails.Type;

export const StepSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Result: EventResult,
    RetryDetails: RetryDetails,
  }).annotate({ identifier: "StepSucceededDetails" }),
);

export type StepSucceededDetails = typeof StepSucceededDetails.Type;

export const ExecutionPausedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PauseRequestTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Reason: optionalKey(optionalRestJsonMember(EventPauseReason)),
    ExecutionTimeoutPaused: Schema_Boolean,
  }).annotate({ identifier: "ExecutionPausedDetails" }),
);

export type ExecutionPausedDetails = typeof ExecutionPausedDetails.Type;

export const ExecutionResumedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResumeRequestTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Reason: optionalKey(optionalRestJsonMember(EventResumeReason)),
  }).annotate({ identifier: "ExecutionResumedDetails" }),
);

export type ExecutionResumedDetails = typeof ExecutionResumedDetails.Type;

export const KafkaSchemaRegistryAccessConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(KafkaSchemaRegistryAuthType)),
      URI: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "KafkaSchemaRegistryAccessConfig" }),
);

export type KafkaSchemaRegistryAccessConfig =
  typeof KafkaSchemaRegistryAccessConfig.Type;

export const KafkaSchemaValidationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attribute: optionalKey(
        optionalRestJsonMember(KafkaSchemaValidationAttribute),
      ),
    }).annotate({ identifier: "KafkaSchemaValidationConfig" }),
);

export type KafkaSchemaValidationConfig =
  typeof KafkaSchemaValidationConfig.Type;

export const ListDurableExecutionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Jobs: Schema_Array(DurableExecutionJob),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDurableExecutionJobsResponseContent =
  typeof ListDurableExecutionJobsResponseContent.Type;

export const ListLayerVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
      LayerVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(LayerVersionsListItem)),
      ),
    }),
  );

export type ListLayerVersionsResponseContent =
  typeof ListLayerVersionsResponseContent.Type;

export const LayersListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(140),
          schemaPattern_35,
        ),
      ),
    ),
    LayerArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_36,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(LayerState)),
    LatestMatchingVersion: optionalKey(
      optionalRestJsonMember(LayerVersionsListItem),
    ),
  }).annotate({ identifier: "LayersListItem" }),
);

export type LayersListItem = typeof LayersListItem.Type;

export const ListFunctionVersionsByCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityProviderArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_45,
      ),
      FunctionVersions: Schema_Array(
        FunctionVersionsByCapacityProviderListItem,
      ).check(isMinLength(0), isMaxLength(50)),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFunctionVersionsByCapacityProviderResponseContent =
  typeof ListFunctionVersionsByCapacityProviderResponseContent.Type;

export const ListFunctionUrlConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionUrlConfigs: Schema_Array(FunctionUrlConfig),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFunctionUrlConfigsResponseContent =
  typeof ListFunctionUrlConfigsResponseContent.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    ParentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_51,
        ),
      ),
    ),
    Type: OperationType,
    SubType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_13,
        ),
      ),
    ),
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: OperationStatus,
    ExecutionDetails: optionalKey(optionalRestJsonMember(ExecutionDetails)),
    ContextDetails: optionalKey(optionalRestJsonMember(ContextDetails)),
    StepDetails: optionalKey(optionalRestJsonMember(StepDetails)),
    WaitDetails: optionalKey(optionalRestJsonMember(WaitDetails)),
    CallbackDetails: optionalKey(optionalRestJsonMember(CallbackDetails)),
    ChainedInvokeDetails: optionalKey(
      optionalRestJsonMember(ChainedInvokeDetails),
    ),
  }).annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const ExecutionFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: EventError,
  }).annotate({ identifier: "ExecutionFailedDetails" }),
);

export type ExecutionFailedDetails = typeof ExecutionFailedDetails.Type;

export const ExecutionTimedOutDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: optionalKey(optionalRestJsonMember(EventError)),
  }).annotate({ identifier: "ExecutionTimedOutDetails" }),
);

export type ExecutionTimedOutDetails = typeof ExecutionTimedOutDetails.Type;

export const ExecutionStoppedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: EventError,
  }).annotate({ identifier: "ExecutionStoppedDetails" }),
);

export type ExecutionStoppedDetails = typeof ExecutionStoppedDetails.Type;

export const ContextFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: EventError,
  }).annotate({ identifier: "ContextFailedDetails" }),
);

export type ContextFailedDetails = typeof ContextFailedDetails.Type;

export const WaitCancelledDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: optionalKey(optionalRestJsonMember(EventError)),
  }).annotate({ identifier: "WaitCancelledDetails" }),
);

export type WaitCancelledDetails = typeof WaitCancelledDetails.Type;

export const StepFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: EventError,
    RetryDetails: RetryDetails,
  }).annotate({ identifier: "StepFailedDetails" }),
);

export type StepFailedDetails = typeof StepFailedDetails.Type;

export const ChainedInvokeFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: EventError,
  }).annotate({ identifier: "ChainedInvokeFailedDetails" }),
);

export type ChainedInvokeFailedDetails = typeof ChainedInvokeFailedDetails.Type;

export const ChainedInvokeTimedOutDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Error: EventError,
    }).annotate({ identifier: "ChainedInvokeTimedOutDetails" }),
);

export type ChainedInvokeTimedOutDetails =
  typeof ChainedInvokeTimedOutDetails.Type;

export const ChainedInvokeStoppedDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Error: EventError,
    }).annotate({ identifier: "ChainedInvokeStoppedDetails" }),
);

export type ChainedInvokeStoppedDetails =
  typeof ChainedInvokeStoppedDetails.Type;

export const CallbackFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: EventError,
  }).annotate({ identifier: "CallbackFailedDetails" }),
);

export type CallbackFailedDetails = typeof CallbackFailedDetails.Type;

export const CallbackTimedOutDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: EventError,
  }).annotate({ identifier: "CallbackTimedOutDetails" }),
);

export type CallbackTimedOutDetails = typeof CallbackTimedOutDetails.Type;

export const InvocationCompletedDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RequestId: Schema_String,
    Error: optionalKey(optionalRestJsonMember(EventError)),
  }).annotate({ identifier: "InvocationCompletedDetails" }),
);

export type InvocationCompletedDetails = typeof InvocationCompletedDetails.Type;

export const ListDurableExecutionsByFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DurableExecutions: optionalKey(
        optionalRestJsonMember(Schema_Array(Execution)),
      ),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDurableExecutionsByFunctionResponseContent =
  typeof ListDurableExecutionsByFunctionResponseContent.Type;

export const ListProvisionedConcurrencyConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProvisionedConcurrencyConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProvisionedConcurrencyConfigListItem),
        ),
      ),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProvisionedConcurrencyConfigsResponseContent =
  typeof ListProvisionedConcurrencyConfigsResponseContent.Type;

export const GetDurableExecutionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
      JobStatus: DurableExecutionJobStatus,
      JobType: DurableExecutionJobType,
      StartTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FailureReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      StopDurableExecutionsByFunctionDetails: optionalKey(
        optionalRestJsonMember(StopDurableExecutionsByFunctionDetails),
      ),
    }),
  );

export type GetDurableExecutionJobResponseContent =
  typeof GetDurableExecutionJobResponseContent.Type;

export const PublishLayerVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LayerName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    Content: LayerVersionContentInput,
    CompatibleArchitectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
    CompatibleRuntimes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Runtime).check(isMinLength(0), isMaxLength(15)),
      ),
    ),
    LicenseInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_32,
        ),
      ),
    ),
  }),
);

export type PublishLayerVersionRequest = typeof PublishLayerVersionRequest.Type;

export const InvokeWithResponseStreamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StatusCode: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ExecutedVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_21,
          ),
        ),
      ),
      EventStream: optionalKey(
        optionalRestJsonMember(InvokeWithResponseStreamResponseEvent),
      ),
      ResponseStreamContentType: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type InvokeWithResponseStreamResponse =
  typeof InvokeWithResponseStreamResponse.Type;

export const CheckpointDurableExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DurableExecutionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      CheckpointToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_15,
      ),
      Updates: optionalKey(
        optionalRestJsonMember(Schema_Array(OperationUpdate)),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type CheckpointDurableExecutionRequest =
  typeof CheckpointDurableExecutionRequest.Type;

export const CreateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_17,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_18,
    ),
    FunctionVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_19,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    RoutingConfig: optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
  }),
);

export type CreateAliasRequest = typeof CreateAliasRequest.Type;

export const CreateAliasResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_20,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_18,
        ),
      ),
    ),
    FunctionVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_21,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    RoutingConfig: optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateAliasResponseContent = typeof CreateAliasResponseContent.Type;

export const GetAliasResponseContent = CreateAliasResponseContent;

export type GetAliasResponseContent = typeof GetAliasResponseContent.Type;

export const UpdateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_17,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_18,
    ),
    FunctionVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_19,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    RoutingConfig: optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateAliasRequest = typeof UpdateAliasRequest.Type;

export const UpdateAliasResponseContent = CreateAliasResponseContent;

export type UpdateAliasResponseContent = typeof UpdateAliasResponseContent.Type;

export const AliasConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_20,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_18,
        ),
      ),
    ),
    FunctionVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_21,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    RoutingConfig: optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AliasConfiguration" }),
);

export type AliasConfiguration = typeof AliasConfiguration.Type;

export const CreateCodeSigningConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      AllowedPublishers: AllowedPublishers,
      CodeSigningPolicies: optionalKey(
        optionalRestJsonMember(CodeSigningPolicies),
      ),
      Tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateCodeSigningConfigRequest =
  typeof CreateCodeSigningConfigRequest.Type;

export const UpdateCodeSigningConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CodeSigningConfigArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      AllowedPublishers: optionalKey(optionalRestJsonMember(AllowedPublishers)),
      CodeSigningPolicies: optionalKey(
        optionalRestJsonMember(CodeSigningPolicies),
      ),
    }),
);

export type UpdateCodeSigningConfigRequest =
  typeof UpdateCodeSigningConfigRequest.Type;

export const CodeSigningConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeSigningConfigId: Schema_String.check(schemaPattern_55),
    CodeSigningConfigArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(200),
      schemaPattern_30,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    AllowedPublishers: AllowedPublishers,
    CodeSigningPolicies: CodeSigningPolicies,
    LastModified: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(100),
      schemaPattern_32,
    ),
  }).annotate({ identifier: "CodeSigningConfig" }),
);

export type CodeSigningConfig = typeof CodeSigningConfig.Type;

export const GetFunctionEventInvokeConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FunctionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_20,
          ),
        ),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      MaximumEventAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      DestinationConfig: optionalKey(optionalRestJsonMember(DestinationConfig)),
    }),
  );

export type GetFunctionEventInvokeConfigResponseContent =
  typeof GetFunctionEventInvokeConfigResponseContent.Type;

export const PutFunctionEventInvokeConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Qualifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      MaximumEventAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(21600).annotate({
              expected: "a value less than or equal to 21600",
            }),
          ),
        ),
      ),
      DestinationConfig: optionalKey(optionalRestJsonMember(DestinationConfig)),
    }),
  );

export type PutFunctionEventInvokeConfigRequest =
  typeof PutFunctionEventInvokeConfigRequest.Type;

export const PutFunctionEventInvokeConfigResponseContent =
  GetFunctionEventInvokeConfigResponseContent;

export type PutFunctionEventInvokeConfigResponseContent =
  typeof PutFunctionEventInvokeConfigResponseContent.Type;

export const UpdateFunctionEventInvokeConfigRequest =
  PutFunctionEventInvokeConfigRequest;

export type UpdateFunctionEventInvokeConfigRequest =
  typeof UpdateFunctionEventInvokeConfigRequest.Type;

export const UpdateFunctionEventInvokeConfigResponseContent =
  GetFunctionEventInvokeConfigResponseContent;

export type UpdateFunctionEventInvokeConfigResponseContent =
  typeof UpdateFunctionEventInvokeConfigResponseContent.Type;

export const FunctionEventInvokeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    FunctionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_20,
        ),
      ),
    ),
    MaximumRetryAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    MaximumEventAgeInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(21600).annotate({
            expected: "a value less than or equal to 21600",
          }),
        ),
      ),
    ),
    DestinationConfig: optionalKey(optionalRestJsonMember(DestinationConfig)),
  }).annotate({ identifier: "FunctionEventInvokeConfig" }),
);

export type FunctionEventInvokeConfig = typeof FunctionEventInvokeConfig.Type;

export const CapacityProviderTelemetryConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LoggingConfig: optionalKey(
        optionalRestJsonMember(CapacityProviderLoggingConfig),
      ),
    }).annotate({ identifier: "CapacityProviderTelemetryConfig" }),
);

export type CapacityProviderTelemetryConfig =
  typeof CapacityProviderTelemetryConfig.Type;

export const GetLayerVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Content: optionalKey(optionalRestJsonMember(LayerVersionContentOutput)),
      LayerArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      LayerVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_29,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      CreatedDate: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(100),
            schemaPattern_32,
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      CompatibleArchitectures: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Architecture).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      CompatibleRuntimes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Runtime).check(isMinLength(0), isMaxLength(15)),
        ),
      ),
      LicenseInfo: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_32,
          ),
        ),
      ),
    }),
);

export type GetLayerVersionResponseContent =
  typeof GetLayerVersionResponseContent.Type;

export const GetLayerVersionByArnResponseContent =
  GetLayerVersionResponseContent;

export type GetLayerVersionByArnResponseContent =
  typeof GetLayerVersionByArnResponseContent.Type;

export const PublishLayerVersionResponseContent =
  GetLayerVersionResponseContent;

export type PublishLayerVersionResponseContent =
  typeof PublishLayerVersionResponseContent.Type;

export const CapacityProviderScalingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxVCpuCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(15000).annotate({
              expected: "a value less than or equal to 15000",
            }),
          ),
        ),
      ),
      ScalingMode: optionalKey(
        optionalRestJsonMember(CapacityProviderScalingMode),
      ),
      ScalingPolicies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TargetTrackingScalingPolicy).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderScalingConfig" }),
);

export type CapacityProviderScalingConfig =
  typeof CapacityProviderScalingConfig.Type;

export const FileSystemConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_62,
    ),
    LocalMountPath: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(160),
      schemaPattern_63,
    ),
    S3FilesConfig: optionalKey(optionalRestJsonMember(S3FilesConfig)),
  }).annotate({ identifier: "FileSystemConfig" }),
);

export type FileSystemConfig = typeof FileSystemConfig.Type;

export const KafkaSchemaRegistryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaRegistryURI: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10000),
          schemaPattern_69,
        ),
      ),
    ),
    EventRecordFormat: optionalKey(
      optionalRestJsonMember(SchemaRegistryEventRecordFormat),
    ),
    AccessConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(KafkaSchemaRegistryAccessConfig)),
    ),
    SchemaValidationConfigs: optionalKey(
      optionalRestJsonMember(Schema_Array(KafkaSchemaValidationConfig)),
    ),
  }).annotate({ identifier: "KafkaSchemaRegistryConfig" }),
);

export type KafkaSchemaRegistryConfig = typeof KafkaSchemaRegistryConfig.Type;

export const ListLayersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    Layers: optionalKey(optionalRestJsonMember(Schema_Array(LayersListItem))),
  }),
);

export type ListLayersResponseContent = typeof ListLayersResponseContent.Type;

export const GetDurableExecutionStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Operations: Schema_Array(Operation),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDurableExecutionStateResponseContent =
  typeof GetDurableExecutionStateResponseContent.Type;

export const CheckpointUpdatedExecutionState = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Operations: optionalKey(optionalRestJsonMember(Schema_Array(Operation))),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CheckpointUpdatedExecutionState" }),
);

export type CheckpointUpdatedExecutionState =
  typeof CheckpointUpdatedExecutionState.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventType: optionalKey(optionalRestJsonMember(EventType)),
    SubType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_13,
        ),
      ),
    ),
    EventId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_51,
        ),
      ),
    ),
    EventTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ParentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    ExecutionStartedDetails: optionalKey(
      optionalRestJsonMember(ExecutionStartedDetails),
    ),
    ExecutionSucceededDetails: optionalKey(
      optionalRestJsonMember(ExecutionSucceededDetails),
    ),
    ExecutionFailedDetails: optionalKey(
      optionalRestJsonMember(ExecutionFailedDetails),
    ),
    ExecutionTimedOutDetails: optionalKey(
      optionalRestJsonMember(ExecutionTimedOutDetails),
    ),
    ExecutionStoppedDetails: optionalKey(
      optionalRestJsonMember(ExecutionStoppedDetails),
    ),
    ContextStartedDetails: optionalKey(
      optionalRestJsonMember(ContextStartedDetails),
    ),
    ContextSucceededDetails: optionalKey(
      optionalRestJsonMember(ContextSucceededDetails),
    ),
    ContextFailedDetails: optionalKey(
      optionalRestJsonMember(ContextFailedDetails),
    ),
    WaitStartedDetails: optionalKey(optionalRestJsonMember(WaitStartedDetails)),
    WaitSucceededDetails: optionalKey(
      optionalRestJsonMember(WaitSucceededDetails),
    ),
    WaitCancelledDetails: optionalKey(
      optionalRestJsonMember(WaitCancelledDetails),
    ),
    StepStartedDetails: optionalKey(optionalRestJsonMember(StepStartedDetails)),
    StepSucceededDetails: optionalKey(
      optionalRestJsonMember(StepSucceededDetails),
    ),
    StepFailedDetails: optionalKey(optionalRestJsonMember(StepFailedDetails)),
    ChainedInvokeStartedDetails: optionalKey(
      optionalRestJsonMember(ChainedInvokeStartedDetails),
    ),
    ChainedInvokeSucceededDetails: optionalKey(
      optionalRestJsonMember(ChainedInvokeSucceededDetails),
    ),
    ChainedInvokeFailedDetails: optionalKey(
      optionalRestJsonMember(ChainedInvokeFailedDetails),
    ),
    ChainedInvokeTimedOutDetails: optionalKey(
      optionalRestJsonMember(ChainedInvokeTimedOutDetails),
    ),
    ChainedInvokeStoppedDetails: optionalKey(
      optionalRestJsonMember(ChainedInvokeStoppedDetails),
    ),
    CallbackStartedDetails: optionalKey(
      optionalRestJsonMember(CallbackStartedDetails),
    ),
    CallbackSucceededDetails: optionalKey(
      optionalRestJsonMember(CallbackSucceededDetails),
    ),
    CallbackFailedDetails: optionalKey(
      optionalRestJsonMember(CallbackFailedDetails),
    ),
    CallbackTimedOutDetails: optionalKey(
      optionalRestJsonMember(CallbackTimedOutDetails),
    ),
    InvocationCompletedDetails: optionalKey(
      optionalRestJsonMember(InvocationCompletedDetails),
    ),
    ExecutionPausedDetails: optionalKey(
      optionalRestJsonMember(ExecutionPausedDetails),
    ),
    ExecutionResumedDetails: optionalKey(
      optionalRestJsonMember(ExecutionResumedDetails),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const ListAliasesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    Aliases: optionalKey(
      optionalRestJsonMember(Schema_Array(AliasConfiguration)),
    ),
  }),
);

export type ListAliasesResponseContent = typeof ListAliasesResponseContent.Type;

export const CreateCodeSigningConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CodeSigningConfig: CodeSigningConfig,
    }),
  );

export type CreateCodeSigningConfigResponseContent =
  typeof CreateCodeSigningConfigResponseContent.Type;

export const GetCodeSigningConfigResponseContent =
  CreateCodeSigningConfigResponseContent;

export type GetCodeSigningConfigResponseContent =
  typeof GetCodeSigningConfigResponseContent.Type;

export const ListCodeSigningConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
      CodeSigningConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(CodeSigningConfig)),
      ),
    }),
  );

export type ListCodeSigningConfigsResponseContent =
  typeof ListCodeSigningConfigsResponseContent.Type;

export const UpdateCodeSigningConfigResponseContent =
  CreateCodeSigningConfigResponseContent;

export type UpdateCodeSigningConfigResponseContent =
  typeof UpdateCodeSigningConfigResponseContent.Type;

export const ListFunctionEventInvokeConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FunctionEventInvokeConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(FunctionEventInvokeConfig)),
      ),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFunctionEventInvokeConfigsResponseContent =
  typeof ListFunctionEventInvokeConfigsResponseContent.Type;

export const CreateCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CapacityProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_22,
      ),
      VpcConfig: CapacityProviderVpcConfig,
      PermissionsConfig: CapacityProviderPermissionsConfig,
      InstanceRequirements: optionalKey(
        optionalRestJsonMember(InstanceRequirements),
      ),
      CapacityProviderScalingConfig: optionalKey(
        optionalRestJsonMember(CapacityProviderScalingConfig),
      ),
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_23,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Tags)),
      PropagateTags: optionalKey(optionalRestJsonMember(PropagateTags)),
      TelemetryConfig: optionalKey(
        optionalRestJsonMember(CapacityProviderTelemetryConfig),
      ),
    }),
);

export type CreateCapacityProviderRequest =
  typeof CreateCapacityProviderRequest.Type;

export const UpdateCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CapacityProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_22,
      ),
      CapacityProviderScalingConfig: optionalKey(
        optionalRestJsonMember(CapacityProviderScalingConfig),
      ),
      PropagateTags: optionalKey(optionalRestJsonMember(PropagateTags)),
      TelemetryConfig: optionalKey(
        optionalRestJsonMember(CapacityProviderTelemetryConfig),
      ),
    }),
);

export type UpdateCapacityProviderRequest =
  typeof UpdateCapacityProviderRequest.Type;

export const CapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapacityProviderArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_45,
    ),
    State: CapacityProviderState,
    VpcConfig: CapacityProviderVpcConfig,
    PermissionsConfig: CapacityProviderPermissionsConfig,
    InstanceRequirements: optionalKey(
      optionalRestJsonMember(InstanceRequirements),
    ),
    CapacityProviderScalingConfig: optionalKey(
      optionalRestJsonMember(CapacityProviderScalingConfig),
    ),
    KmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(100),
          schemaPattern_32,
        ),
      ),
    ),
    PropagateTags: optionalKey(optionalRestJsonMember(PropagateTags)),
    TelemetryConfig: optionalKey(
      optionalRestJsonMember(CapacityProviderTelemetryConfig),
    ),
  }).annotate({ identifier: "CapacityProvider" }),
);

export type CapacityProvider = typeof CapacityProvider.Type;

export const CreateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_17,
    ),
    Runtime: optionalKey(optionalRestJsonMember(Runtime)),
    Role: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000),
      schemaPattern_28,
    ),
    Handler: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Code: FunctionCode,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    Timeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5400).annotate({
            expected: "a value less than or equal to 5400",
          }),
        ),
      ),
    ),
    MemorySize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          isLessThanOrEqualTo(32768).annotate({
            expected: "a value less than or equal to 32768",
          }),
        ),
      ),
    ),
    Publish: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    PublishTo: optionalKey(
      optionalRestJsonMember(FunctionVersionLatestPublished),
    ),
    VpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
    PackageType: optionalKey(optionalRestJsonMember(PackageType)),
    DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
    Environment: optionalKey(optionalRestJsonMember(Environment)),
    KMSKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
    TracingConfig: optionalKey(optionalRestJsonMember(TracingConfig)),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
    Layers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_29,
          ),
        ),
      ),
    ),
    FileSystemConfigs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FileSystemConfig).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    CodeSigningConfigArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_30,
        ),
      ),
    ),
    ImageConfig: optionalKey(optionalRestJsonMember(ImageConfig)),
    Architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    EphemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
    SnapStart: optionalKey(optionalRestJsonMember(SnapStart)),
    LoggingConfig: optionalKey(optionalRestJsonMember(LoggingConfig)),
    TenancyConfig: optionalKey(optionalRestJsonMember(TenancyConfig)),
    CapacityProviderConfig: optionalKey(
      optionalRestJsonMember(CapacityProviderConfig),
    ),
    DurableConfig: optionalKey(optionalRestJsonMember(DurableConfig)),
    RuntimeConfig: optionalKey(optionalRestJsonMember(FunctionRuntimeConfig)),
    AcceleratorConfig: optionalKey(optionalRestJsonMember(AcceleratorConfig)),
  }),
);

export type CreateFunctionRequest = typeof CreateFunctionRequest.Type;

export const CreateFunctionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FunctionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      FunctionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_31,
          ),
        ),
      ),
      Runtime: optionalKey(optionalRestJsonMember(Runtime)),
      Role: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_28,
          ),
        ),
      ),
      Handler: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      CodeSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      Timeout: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(5400).annotate({
              expected: "a value less than or equal to 5400",
            }),
          ),
        ),
      ),
      MemorySize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(128).annotate({
              expected: "a value greater than or equal to 128",
            }),
            isLessThanOrEqualTo(32768).annotate({
              expected: "a value less than or equal to 32768",
            }),
          ),
        ),
      ),
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(100),
            schemaPattern_32,
          ),
        ),
      ),
      CodeSha256: optionalKey(optionalRestJsonMember(Schema_String)),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_21,
          ),
        ),
      ),
      VpcConfig: optionalKey(optionalRestJsonMember(VpcConfigResponse)),
      DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
      Environment: optionalKey(optionalRestJsonMember(EnvironmentResponse)),
      KMSKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_24,
          ),
        ),
      ),
      TracingConfig: optionalKey(optionalRestJsonMember(TracingConfigResponse)),
      MasterArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_20,
          ),
        ),
      ),
      RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
      Layers: optionalKey(optionalRestJsonMember(Schema_Array(Layer))),
      State: optionalKey(optionalRestJsonMember(State)),
      StateReason: optionalKey(optionalRestJsonMember(Schema_String)),
      StateReasonCode: optionalKey(optionalRestJsonMember(StateReasonCode)),
      LastUpdateStatus: optionalKey(optionalRestJsonMember(LastUpdateStatus)),
      LastUpdateStatusReason: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LastUpdateStatusReasonCode: optionalKey(
        optionalRestJsonMember(LastUpdateStatusReasonCode),
      ),
      FileSystemConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FileSystemConfig).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      SigningProfileVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      SigningJobArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      PackageType: optionalKey(optionalRestJsonMember(PackageType)),
      ImageConfigResponse: optionalKey(
        optionalRestJsonMember(ImageConfigResponse),
      ),
      Architectures: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Architecture).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      EphemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
      SnapStart: optionalKey(optionalRestJsonMember(SnapStartResponse)),
      RuntimeVersionConfig: optionalKey(
        optionalRestJsonMember(RuntimeVersionConfig),
      ),
      LoggingConfig: optionalKey(optionalRestJsonMember(LoggingConfig)),
      TenancyConfig: optionalKey(optionalRestJsonMember(TenancyConfig)),
      CapacityProviderConfig: optionalKey(
        optionalRestJsonMember(CapacityProviderConfig),
      ),
      ConfigSha256: optionalKey(optionalRestJsonMember(Schema_String)),
      DurableConfig: optionalKey(optionalRestJsonMember(DurableConfig)),
      RuntimeConfig: optionalKey(optionalRestJsonMember(FunctionRuntimeConfig)),
      AcceleratorConfig: optionalKey(optionalRestJsonMember(AcceleratorConfig)),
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
    Struct({
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_17,
      ),
      Role: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_28,
          ),
        ),
      ),
      Handler: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      Timeout: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(5400).annotate({
              expected: "a value less than or equal to 5400",
            }),
          ),
        ),
      ),
      MemorySize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(128).annotate({
              expected: "a value greater than or equal to 128",
            }),
            isLessThanOrEqualTo(32768).annotate({
              expected: "a value less than or equal to 32768",
            }),
          ),
        ),
      ),
      VpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
      Environment: optionalKey(optionalRestJsonMember(Environment)),
      Runtime: optionalKey(optionalRestJsonMember(Runtime)),
      DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
      KMSKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_24,
          ),
        ),
      ),
      TracingConfig: optionalKey(optionalRestJsonMember(TracingConfig)),
      RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
      Layers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_29,
            ),
          ),
        ),
      ),
      FileSystemConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FileSystemConfig).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      ImageConfig: optionalKey(optionalRestJsonMember(ImageConfig)),
      EphemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
      SnapStart: optionalKey(optionalRestJsonMember(SnapStart)),
      LoggingConfig: optionalKey(optionalRestJsonMember(LoggingConfig)),
      CapacityProviderConfig: optionalKey(
        optionalRestJsonMember(CapacityProviderConfig),
      ),
      DurableConfig: optionalKey(optionalRestJsonMember(DurableConfig)),
      RuntimeConfig: optionalKey(optionalRestJsonMember(FunctionRuntimeConfig)),
      AcceleratorConfig: optionalKey(optionalRestJsonMember(AcceleratorConfig)),
    }),
  );

export type UpdateFunctionConfigurationRequest =
  typeof UpdateFunctionConfigurationRequest.Type;

export const UpdateFunctionConfigurationResponseContent =
  CreateFunctionResponseContent;

export type UpdateFunctionConfigurationResponseContent =
  typeof UpdateFunctionConfigurationResponseContent.Type;

export const FunctionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    FunctionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_31,
        ),
      ),
    ),
    Runtime: optionalKey(optionalRestJsonMember(Runtime)),
    Role: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_28,
        ),
      ),
    ),
    Handler: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    CodeSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    Timeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5400).annotate({
            expected: "a value less than or equal to 5400",
          }),
        ),
      ),
    ),
    MemorySize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(128).annotate({
            expected: "a value greater than or equal to 128",
          }),
          isLessThanOrEqualTo(32768).annotate({
            expected: "a value less than or equal to 32768",
          }),
        ),
      ),
    ),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(100),
          schemaPattern_32,
        ),
      ),
    ),
    CodeSha256: optionalKey(optionalRestJsonMember(Schema_String)),
    Version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_21,
        ),
      ),
    ),
    VpcConfig: optionalKey(optionalRestJsonMember(VpcConfigResponse)),
    DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
    Environment: optionalKey(optionalRestJsonMember(EnvironmentResponse)),
    KMSKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
    TracingConfig: optionalKey(optionalRestJsonMember(TracingConfigResponse)),
    MasterArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_20,
        ),
      ),
    ),
    RevisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    Layers: optionalKey(optionalRestJsonMember(Schema_Array(Layer))),
    State: optionalKey(optionalRestJsonMember(State)),
    StateReason: optionalKey(optionalRestJsonMember(Schema_String)),
    StateReasonCode: optionalKey(optionalRestJsonMember(StateReasonCode)),
    LastUpdateStatus: optionalKey(optionalRestJsonMember(LastUpdateStatus)),
    LastUpdateStatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdateStatusReasonCode: optionalKey(
      optionalRestJsonMember(LastUpdateStatusReasonCode),
    ),
    FileSystemConfigs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FileSystemConfig).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    SigningProfileVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
    SigningJobArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
    PackageType: optionalKey(optionalRestJsonMember(PackageType)),
    ImageConfigResponse: optionalKey(
      optionalRestJsonMember(ImageConfigResponse),
    ),
    Architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    EphemeralStorage: optionalKey(optionalRestJsonMember(EphemeralStorage)),
    SnapStart: optionalKey(optionalRestJsonMember(SnapStartResponse)),
    RuntimeVersionConfig: optionalKey(
      optionalRestJsonMember(RuntimeVersionConfig),
    ),
    LoggingConfig: optionalKey(optionalRestJsonMember(LoggingConfig)),
    TenancyConfig: optionalKey(optionalRestJsonMember(TenancyConfig)),
    CapacityProviderConfig: optionalKey(
      optionalRestJsonMember(CapacityProviderConfig),
    ),
    ConfigSha256: optionalKey(optionalRestJsonMember(Schema_String)),
    DurableConfig: optionalKey(optionalRestJsonMember(DurableConfig)),
    RuntimeConfig: optionalKey(optionalRestJsonMember(FunctionRuntimeConfig)),
    AcceleratorConfig: optionalKey(optionalRestJsonMember(AcceleratorConfig)),
  }).annotate({ identifier: "FunctionConfiguration" }),
);

export type FunctionConfiguration = typeof FunctionConfiguration.Type;

export const AmazonManagedKafkaEventSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConsumerGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_56,
          ),
        ),
      ),
      SchemaRegistryConfig: optionalKey(
        optionalRestJsonMember(KafkaSchemaRegistryConfig),
      ),
    }).annotate({ identifier: "AmazonManagedKafkaEventSourceConfig" }),
  );

export type AmazonManagedKafkaEventSourceConfig =
  typeof AmazonManagedKafkaEventSourceConfig.Type;

export const SelfManagedKafkaEventSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConsumerGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_56,
          ),
        ),
      ),
      SchemaRegistryConfig: optionalKey(
        optionalRestJsonMember(KafkaSchemaRegistryConfig),
      ),
      ConsumptionMode: optionalKey(
        optionalRestJsonMember(KafkaEventSourceMappingConsumptionMode),
      ),
    }).annotate({ identifier: "SelfManagedKafkaEventSourceConfig" }),
  );

export type SelfManagedKafkaEventSourceConfig =
  typeof SelfManagedKafkaEventSourceConfig.Type;

export const CheckpointDurableExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CheckpointToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_15,
          ),
        ),
      ),
      NewExecutionState: CheckpointUpdatedExecutionState,
    }),
  );

export type CheckpointDurableExecutionResponseContent =
  typeof CheckpointDurableExecutionResponseContent.Type;

export const GetDurableExecutionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Events: Schema_Array(Event),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDurableExecutionHistoryResponseContent =
  typeof GetDurableExecutionHistoryResponseContent.Type;

export const CreateCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityProvider: CapacityProvider,
    }),
  );

export type CreateCapacityProviderResponseContent =
  typeof CreateCapacityProviderResponseContent.Type;

export const DeleteCapacityProviderResponseContent =
  CreateCapacityProviderResponseContent;

export type DeleteCapacityProviderResponseContent =
  typeof DeleteCapacityProviderResponseContent.Type;

export const GetCapacityProviderResponseContent =
  CreateCapacityProviderResponseContent;

export type GetCapacityProviderResponseContent =
  typeof GetCapacityProviderResponseContent.Type;

export const ListCapacityProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityProviders: Schema_Array(CapacityProvider).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCapacityProvidersResponseContent =
  typeof ListCapacityProvidersResponseContent.Type;

export const UpdateCapacityProviderResponseContent =
  CreateCapacityProviderResponseContent;

export type UpdateCapacityProviderResponseContent =
  typeof UpdateCapacityProviderResponseContent.Type;

export const GetFunctionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Configuration: optionalKey(optionalRestJsonMember(FunctionConfiguration)),
    Code: optionalKey(optionalRestJsonMember(FunctionCodeLocation)),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
    TagsError: optionalKey(optionalRestJsonMember(TagsError)),
    Concurrency: optionalKey(optionalRestJsonMember(Concurrency)),
  }),
);

export type GetFunctionResponseContent = typeof GetFunctionResponseContent.Type;

export const ListFunctionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
      Functions: optionalKey(
        optionalRestJsonMember(Schema_Array(FunctionConfiguration)),
      ),
    }),
);

export type ListFunctionsResponseContent =
  typeof ListFunctionsResponseContent.Type;

export const ListVersionsByFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
      Versions: optionalKey(
        optionalRestJsonMember(Schema_Array(FunctionConfiguration)),
      ),
    }),
  );

export type ListVersionsByFunctionResponseContent =
  typeof ListVersionsByFunctionResponseContent.Type;

export const CreateEventSourceMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventSourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FunctionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      FilterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
      KMSKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_24,
          ),
        ),
      ),
      MetricsConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: optionalKey(optionalRestJsonMember(ScalingConfig)),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      StartingPosition: optionalKey(
        optionalRestJsonMember(EventSourcePosition),
      ),
      StartingPositionTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DestinationConfig: optionalKey(optionalRestJsonMember(DestinationConfig)),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Tags)),
      TumblingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      Topics: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(249),
              schemaPattern_25,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      Queues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(1000),
              schemaPattern_26,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      SourceAccessConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceAccessConfiguration).check(
            isMinLength(0),
            isMaxLength(23),
          ),
        ),
      ),
      SelfManagedEventSource: optionalKey(
        optionalRestJsonMember(SelfManagedEventSource),
      ),
      FunctionResponseTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FunctionResponseType).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      ProvisionedPollerConfig: optionalKey(
        optionalRestJsonMember(ProvisionedPollerConfig),
      ),
    }),
);

export type CreateEventSourceMappingRequest =
  typeof CreateEventSourceMappingRequest.Type;

export const CreateEventSourceMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UUID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
        ),
      ),
      StartingPosition: optionalKey(
        optionalRestJsonMember(EventSourcePosition),
      ),
      StartingPositionTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      EventSourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FilterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
      FilterCriteriaError: optionalKey(
        optionalRestJsonMember(FilterCriteriaError),
      ),
      KMSKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_24,
          ),
        ),
      ),
      MetricsConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: optionalKey(optionalRestJsonMember(ScalingConfig)),
      FunctionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_20,
          ),
        ),
      ),
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastProcessingResult: optionalKey(optionalRestJsonMember(Schema_String)),
      State: optionalKey(optionalRestJsonMember(Schema_String)),
      StateTransitionReason: optionalKey(optionalRestJsonMember(Schema_String)),
      DestinationConfig: optionalKey(optionalRestJsonMember(DestinationConfig)),
      Topics: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(249),
              schemaPattern_25,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      Queues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(1000),
              schemaPattern_26,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      SourceAccessConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceAccessConfiguration).check(
            isMinLength(0),
            isMaxLength(23),
          ),
        ),
      ),
      SelfManagedEventSource: optionalKey(
        optionalRestJsonMember(SelfManagedEventSource),
      ),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      TumblingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      FunctionResponseTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FunctionResponseType).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      EventSourceMappingArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(85),
            isMaxCodePoints(120),
            schemaPattern_27,
          ),
        ),
      ),
      ProvisionedPollerConfig: optionalKey(
        optionalRestJsonMember(ProvisionedPollerConfig),
      ),
    }),
  );

export type CreateEventSourceMappingResponseContent =
  typeof CreateEventSourceMappingResponseContent.Type;

export const DeleteEventSourceMappingResponseContent =
  CreateEventSourceMappingResponseContent;

export type DeleteEventSourceMappingResponseContent =
  typeof DeleteEventSourceMappingResponseContent.Type;

export const GetEventSourceMappingResponseContent =
  CreateEventSourceMappingResponseContent;

export type GetEventSourceMappingResponseContent =
  typeof GetEventSourceMappingResponseContent.Type;

export const UpdateEventSourceMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UUID: Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
      FunctionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      FilterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
      KMSKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_24,
          ),
        ),
      ),
      MetricsConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: optionalKey(optionalRestJsonMember(ScalingConfig)),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      DestinationConfig: optionalKey(optionalRestJsonMember(DestinationConfig)),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      TumblingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      SourceAccessConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceAccessConfiguration).check(
            isMinLength(0),
            isMaxLength(23),
          ),
        ),
      ),
      FunctionResponseTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FunctionResponseType).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      ProvisionedPollerConfig: optionalKey(
        optionalRestJsonMember(ProvisionedPollerConfig),
      ),
    }),
);

export type UpdateEventSourceMappingRequest =
  typeof UpdateEventSourceMappingRequest.Type;

export const UpdateEventSourceMappingResponseContent =
  CreateEventSourceMappingResponseContent;

export type UpdateEventSourceMappingResponseContent =
  typeof UpdateEventSourceMappingResponseContent.Type;

export const EventSourceMappingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UUID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
        ),
      ),
      StartingPosition: optionalKey(
        optionalRestJsonMember(EventSourcePosition),
      ),
      StartingPositionTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      EventSourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FilterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
      FilterCriteriaError: optionalKey(
        optionalRestJsonMember(FilterCriteriaError),
      ),
      KMSKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_24,
          ),
        ),
      ),
      MetricsConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: optionalKey(optionalRestJsonMember(ScalingConfig)),
      FunctionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_20,
          ),
        ),
      ),
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastProcessingResult: optionalKey(optionalRestJsonMember(Schema_String)),
      State: optionalKey(optionalRestJsonMember(Schema_String)),
      StateTransitionReason: optionalKey(optionalRestJsonMember(Schema_String)),
      DestinationConfig: optionalKey(optionalRestJsonMember(DestinationConfig)),
      Topics: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(249),
              schemaPattern_25,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      Queues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(1000),
              schemaPattern_26,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      SourceAccessConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceAccessConfiguration).check(
            isMinLength(0),
            isMaxLength(23),
          ),
        ),
      ),
      SelfManagedEventSource: optionalKey(
        optionalRestJsonMember(SelfManagedEventSource),
      ),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      TumblingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      FunctionResponseTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FunctionResponseType).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      EventSourceMappingArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(85),
            isMaxCodePoints(120),
            schemaPattern_27,
          ),
        ),
      ),
      ProvisionedPollerConfig: optionalKey(
        optionalRestJsonMember(ProvisionedPollerConfig),
      ),
    }).annotate({ identifier: "EventSourceMappingConfiguration" }),
);

export type EventSourceMappingConfiguration =
  typeof EventSourceMappingConfiguration.Type;

export const ListEventSourceMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
      EventSourceMappings: optionalKey(
        optionalRestJsonMember(Schema_Array(EventSourceMappingConfiguration)),
      ),
    }),
  );

export type ListEventSourceMappingsResponseContent =
  typeof ListEventSourceMappingsResponseContent.Type;
