// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-zA-Z0-9-_]+)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^lambda:GetLayerVersion$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^\\d{12}|\\*|arn:(aws[a-zA-Z-]*):iam::\\d{12}:root$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(lambda:[*]|lambda:[a-zA-Z]+|[*])$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\$(LATEST(\\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:([a-zA-Z0-9-]+):lambda:([a-zA-Z0-9-]+):(\\d{12}):function:([a-zA-Z0-9_-]+):(\\$LATEST(?:\\.PUBLISHED)?|[0-9]+)\\/durable-execution\\/([a-zA-Z0-9_-]+)\\/([a-zA-Z0-9_-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9+/]+={0,2}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9-_]+)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(\\$LATEST(\\.PUBLISHED)?|[0-9]+)$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*$", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+)|(arn:[a-zA-Z0-9-]+:lambda:::awslayer:[a-zA-Z0-9-_]+))$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]{1,64})(:((?!\\d+$)[0-9a-zA-Z-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^((?!^\\d+$)^[0-9a-zA-Z-_]+$)$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(|[a-zA-Z0-9$_-]+)$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(runtime\\/|function:)[a-zA-Z0-9-_]+(:(\\$LATEST(\\.PUBLISHED)?|[a-zA-Z0-9-_])+)?$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(\\$LATEST\\.PUBLISHED|[0-9]+)$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:layer:[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}::runtime:.+)|(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[A-Za-z0-9_.-]{1,128}\\/version\\/[A-Za-z0-9_.-]{1,128}))$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\._:\\/=+\\-@ ]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^ALL|(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:(function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?|code-signing-config:csc-[a-z0-9]{17}|event-source-mapping:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(capacity-provider|network-connector):[a-zA-Z0-9-_]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-zA-Z0-9-_.]+)$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\*\\-]+$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^csc-[a-zA-Z0-9-_\\.]{17}$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ a-zA-Z0-9-\\/*:_+=.@-]*$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^ /\\.$\\x22]*$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(^(?!(system\\x2e)))(^[_a-zA-Z0-9])([^$]*)$", "u"),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z]+Exception$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:elasticfilesystem:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:access-point\\/fsap-[a-f0-9]{17}$|^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9-_.]+$", "u")),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^$|kafka:\\/\\/([^.]([a-zA-Z0-9\\-_.]{0,248}))|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
      "u",
    ),
  ),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
      "u",
    ),
  ),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u")),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])+$", "u")),
);

export const AddLayerVersionPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LayerName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern,
      ),
      VersionNumber: Schema.Number.check(Schema.isFinite()),
      StatementId: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        schemaPattern_2,
      ),
      Action: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(22),
        schemaPattern_3,
      ),
      Principal: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_4,
      ),
      OrganizationId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(34),
            schemaPattern_5,
          ),
        ),
      ),
      RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type AddLayerVersionPermissionRequest =
  typeof AddLayerVersionPermissionRequest.Type;

export const AddLayerVersionPermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Statement: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type AddLayerVersionPermissionResponseContent =
  typeof AddLayerVersionPermissionResponseContent.Type;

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

export const ResourceConflictException = InvalidParameterValueException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceException = ResourceNotFoundException;

export type ServiceException = typeof ServiceException.Type;

export const AddPermissionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Statement: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type AddPermissionResponseContent =
  typeof AddPermissionResponseContent.Type;

export const PublicPolicyException = ResourceNotFoundException;

export type PublicPolicyException = typeof PublicPolicyException.Type;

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
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_16,
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      schemaPattern_17,
    ),
  }),
);

export type DeleteAliasRequest = typeof DeleteAliasRequest.Type;

export const DeleteCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CapacityProviderName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_21,
      ),
    }),
);

export type DeleteCapacityProviderRequest =
  typeof DeleteCapacityProviderRequest.Type;

export const DeleteCodeSigningConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CodeSigningConfigArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(200),
        schemaPattern_29,
      ),
    }),
);

export type DeleteCodeSigningConfigRequest =
  typeof DeleteCodeSigningConfigRequest.Type;

export const DeleteEventSourceMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UUID: Schema.String.check(
        Schema.isMinCodePoints(36),
        Schema.isMaxCodePoints(36),
      ),
    }),
);

export type DeleteEventSourceMappingRequest =
  typeof DeleteEventSourceMappingRequest.Type;

export const ResourceInUseException = ResourceNotFoundException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const DeleteFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern_6,
    ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type DeleteFunctionRequest = typeof DeleteFunctionRequest.Type;

export const DeleteFunctionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StatusCode: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
  }),
);

export type DeleteFunctionResponse = typeof DeleteFunctionResponse.Type;

export const DeleteFunctionCodeSigningConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern_6,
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
        schemaPattern_16,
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
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_32,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_33,
          ),
        ),
      ),
    }),
);

export type DeleteFunctionUrlConfigRequest =
  typeof DeleteFunctionUrlConfigRequest.Type;

export const DeleteLayerVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LayerName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern,
    ),
    VersionNumber: Schema.Number.check(Schema.isFinite()),
  }),
);

export type DeleteLayerVersionRequest = typeof DeleteLayerVersionRequest.Type;

export const DeleteProvisionedConcurrencyConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_16,
      ),
      Qualifier: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_34,
      ),
    }),
  );

export type DeleteProvisionedConcurrencyConfigRequest =
  typeof DeleteProvisionedConcurrencyConfigRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(256),
        schemaPattern_35,
      ),
      RevisionId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(36),
            Schema.isMaxCodePoints(36),
            schemaPattern_36,
          ),
        ),
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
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
  Schema.Struct({
    DurableExecutionArn: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    IncludeExecutionData: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: true })),
    ),
  }),
);

export type GetDurableExecutionRequest = typeof GetDurableExecutionRequest.Type;

export const GetDurableExecutionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DurableExecutionArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      IncludeExecutionData: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ReverseOrder: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    }),
  );

export type GetDurableExecutionHistoryRequest =
  typeof GetDurableExecutionHistoryRequest.Type;

export const GetDurableExecutionStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DurableExecutionArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      CheckpointToken: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      CodeSigningConfigArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(200),
        schemaPattern_29,
      ),
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_16,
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
        schemaPattern_38,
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
        schemaPattern_38,
      ),
      Qualifier: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_39,
      ),
    }),
);

export type GetFunctionScalingConfigRequest =
  typeof GetFunctionScalingConfigRequest.Type;

export const GetFunctionUrlConfigRequest = DeleteFunctionUrlConfigRequest;

export type GetFunctionUrlConfigRequest =
  typeof GetFunctionUrlConfigRequest.Type;

export const GetLayerVersionRequest = DeleteLayerVersionRequest;

export type GetLayerVersionRequest = typeof GetLayerVersionRequest.Type;

export const GetLayerVersionByArnRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Arn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        schemaPattern_28,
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
    Schema.Struct({
      Policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  Schema.Struct({
    ResourceArn: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(256),
      schemaPattern_35,
    ),
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Policy: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(20480),
            schemaPattern_41,
          ),
        ),
      ),
      RevisionId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(36),
            Schema.isMaxCodePoints(36),
            schemaPattern_36,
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
          schemaPattern_20,
        ),
      ),
    ),
    DurableExecutionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_13,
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
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    EC2ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern_6,
    ),
    InvokeArgs: AwsUploadBody,
  }),
);

export type InvokeAsyncRequest = typeof InvokeAsyncRequest.Type;

export const InvokeAsyncResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
  }),
);

export type InvokeAsyncResponse = typeof InvokeAsyncResponse.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_16,
    ),
    FunctionVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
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

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListCodeSigningConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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

export type ListCodeSigningConfigsRequest =
  typeof ListCodeSigningConfigsRequest.Type;

export const ListEventSourceMappingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventSourceArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FunctionName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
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

export type ListEventSourceMappingsRequest =
  typeof ListEventSourceMappingsRequest.Type;

export const ListFunctionEventInvokeConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(50).annotate({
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
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_32,
      ),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(50).annotate({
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
    Schema.Struct({
      CapacityProviderName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_21,
      ),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(50).annotate({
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
    Schema.Struct({
      CodeSigningConfigArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(200),
        schemaPattern_29,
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

export type ListFunctionsByCodeSigningConfigRequest =
  typeof ListFunctionsByCodeSigningConfigRequest.Type;

export const ListFunctionsByCodeSigningConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      FunctionArns: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinCodePoints(0),
              Schema.isMaxCodePoints(10000),
              schemaPattern_19,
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
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_16,
      ),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(50).annotate({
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
  Schema.Struct({
    Resource: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(10000),
      schemaPattern_46,
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListVersionsByFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern_6,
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

export type ListVersionsByFunctionRequest =
  typeof ListVersionsByFunctionRequest.Type;

export const PutFunctionCodeSigningConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CodeSigningConfigArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(200),
        schemaPattern_29,
      ),
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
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
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_16,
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

export const PutProvisionedConcurrencyConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_16,
      ),
      Qualifier: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_34,
      ),
      ProvisionedConcurrentExecutions: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
  );

export type PutProvisionedConcurrencyConfigRequest =
  typeof PutProvisionedConcurrencyConfigRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(256),
      schemaPattern_35,
    ),
    Policy: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20480),
      schemaPattern_41,
    ),
    RevisionId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(36),
          Schema.isMaxCodePoints(36),
          schemaPattern_36,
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
    Schema.Struct({
      LayerName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern,
      ),
      VersionNumber: Schema.Number.check(Schema.isFinite()),
      StatementId: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        schemaPattern_2,
      ),
      RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type RemoveLayerVersionPermissionRequest =
  typeof RemoveLayerVersionPermissionRequest.Type;

export const RemovePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern_6,
    ),
    StatementId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      schemaPattern_47,
    ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type RemovePermissionRequest = typeof RemovePermissionRequest.Type;

export const CallbackTimeoutException = ResourceNotFoundException;

export type CallbackTimeoutException = typeof CallbackTimeoutException.Type;

export const SendDurableExecutionCallbackHeartbeatRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CallbackId: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    }),
  );

export type SendDurableExecutionCallbackHeartbeatRequest =
  typeof SendDurableExecutionCallbackHeartbeatRequest.Type;

export const SendDurableExecutionCallbackSuccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CallbackId: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      Result: Schema.optionalKey(
        Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
  );

export type SendDurableExecutionCallbackSuccessRequest =
  typeof SendDurableExecutionCallbackSuccessRequest.Type;

export const StopDurableExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StopTimestamp: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite(),
      ),
    }),
  );

export type StopDurableExecutionResponseContent =
  typeof StopDurableExecutionResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(10000),
      schemaPattern_46,
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_48,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ThrottleReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ThrottleReason" }),
);

export type ThrottleReason = typeof ThrottleReason.Type;

export const FunctionUrlAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FunctionUrlAuthType" }),
);

export type FunctionUrlAuthType = typeof FunctionUrlAuthType.Type;

export const CapacityProviderVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetIds: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(1024),
        schemaPattern_51,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(16)),
    SecurityGroupIds: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(1024),
        schemaPattern_52,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  }).annotate({ identifier: "CapacityProviderVpcConfig" }),
);

export type CapacityProviderVpcConfig = typeof CapacityProviderVpcConfig.Type;

export const CapacityProviderPermissionsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityProviderOperatorRoleArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_27,
      ),
    }).annotate({ identifier: "CapacityProviderPermissionsConfig" }),
  );

export type CapacityProviderPermissionsConfig =
  typeof CapacityProviderPermissionsConfig.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(256),
      schemaPattern_48,
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_48,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const AllowedPublishers = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SigningProfileVersionArns: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_9,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  }).annotate({ identifier: "AllowedPublishers" }),
);

export type AllowedPublishers = typeof AllowedPublishers.Type;

export const ScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaximumConcurrency: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ScalingConfig" }),
);

export type ScalingConfig = typeof ScalingConfig.Type;

export const EventSourcePosition = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EventSourcePosition" }),
);

export type EventSourcePosition = typeof EventSourcePosition.Type;

export const FunctionResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FunctionResponseType" }),
);

export type FunctionResponseType = typeof FunctionResponseType.Type;

export const ProvisionedPollerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MinimumPollers: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    MaximumPollers: Schema.optionalKey(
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
    PollerGroupName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(128),
          schemaPattern_58,
        ),
      ),
    ),
  }).annotate({ identifier: "ProvisionedPollerConfig" }),
);

export type ProvisionedPollerConfig = typeof ProvisionedPollerConfig.Type;

export const FilterCriteriaError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(10),
          Schema.isMaxCodePoints(50),
          schemaPattern_59,
        ),
      ),
    ),
    Message: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(10),
          Schema.isMaxCodePoints(2048),
          schemaPattern_60,
        ),
      ),
    ),
  }).annotate({ identifier: "FilterCriteriaError" }),
);

export type FilterCriteriaError = typeof FilterCriteriaError.Type;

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
            schemaPattern_51,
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
            schemaPattern_52,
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
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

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
          schemaPattern_23,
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
            schemaPattern_51,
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
            schemaPattern_52,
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
          schemaPattern_28,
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
          schemaPattern_9,
        ),
      ),
    ),
    SigningJobArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_9,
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

export const Cors = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AllowCredentials: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    AllowHeaders: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(1024),
            schemaPattern_60,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
      ),
    ),
    AllowMethods: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(6),
            schemaPattern_60,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(6)),
      ),
    ),
    AllowOrigins: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(253),
            schemaPattern_60,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
      ),
    ),
    ExposeHeaders: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(1024),
            schemaPattern_60,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
      ),
    ),
    MaxAge: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Cors" }),
);

export type Cors = typeof Cors.Type;

export const InvokeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "InvokeMode" }),
);

export type InvokeMode = typeof InvokeMode.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TotalCodeSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    CodeSizeUnzipped: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    CodeSizeZipped: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    ConcurrentExecutions: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    UnreservedConcurrentExecutions: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountLimit" }),
);

export type AccountLimit = typeof AccountLimit.Type;

export const AccountUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TotalCodeSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
    FunctionCount: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
      ),
    ),
  }).annotate({ identifier: "AccountUsage" }),
);

export type AccountUsage = typeof AccountUsage.Type;

export const ErrorObject = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    ErrorType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    ErrorData: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
    StackTrace: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Schema.String.annotate({ format: "password" })),
      ),
    ),
  }).annotate({ identifier: "ErrorObject" }),
);

export type ErrorObject = typeof ErrorObject.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const TraceHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    XAmznTraceId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(8192),
        ),
      ),
    ),
  }).annotate({ identifier: "TraceHeader" }),
);

export type TraceHeader = typeof TraceHeader.Type;

export const TagsError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(21),
      schemaPattern_59,
    ),
    Message: Schema.String.check(
      Schema.isMinCodePoints(84),
      Schema.isMaxCodePoints(1000),
      schemaPattern_31,
    ),
  }).annotate({ identifier: "TagsError" }),
);

export type TagsError = typeof TagsError.Type;

export const Concurrency = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "Concurrency" }),
);

export type Concurrency = typeof Concurrency.Type;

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

export const ProvisionedConcurrencyStatusEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ identifier: "ProvisionedConcurrencyStatusEnum" }),
  );

export type ProvisionedConcurrencyStatusEnum =
  typeof ProvisionedConcurrencyStatusEnum.Type;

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

export const ResponseStreamingInvocationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "ResponseStreamingInvocationType" }),
);

export type ResponseStreamingInvocationType =
  typeof ResponseStreamingInvocationType.Type;

export const CapacityProviderState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CapacityProviderState" }),
);

export type CapacityProviderState = typeof CapacityProviderState.Type;

export const FunctionVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FunctionVersion" }),
);

export type FunctionVersion = typeof FunctionVersion.Type;

export const S3ObjectStorageMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "S3ObjectStorageMode" }),
);

export type S3ObjectStorageMode = typeof S3ObjectStorageMode.Type;

export const InvokeWithResponseStreamCompleteEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ErrorDetails: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LogResult: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "InvokeWithResponseStreamCompleteEvent" }),
  );

export type InvokeWithResponseStreamCompleteEvent =
  typeof InvokeWithResponseStreamCompleteEvent.Type;

export const InvokeResponseStreamUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Payload: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "InvokeResponseStreamUpdate" }),
);

export type InvokeResponseStreamUpdate = typeof InvokeResponseStreamUpdate.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const OperationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "OperationAction" }),
);

export type OperationAction = typeof OperationAction.Type;

export const ContextOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayChildren: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "ContextOptions" }),
);

export type ContextOptions = typeof ContextOptions.Type;

export const StepOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextAttemptDelaySeconds: Schema.optionalKey(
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
  }).annotate({ identifier: "StepOptions" }),
);

export type StepOptions = typeof StepOptions.Type;

export const WaitOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WaitSeconds: Schema.optionalKey(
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
  }).annotate({ identifier: "WaitOptions" }),
);

export type WaitOptions = typeof WaitOptions.Type;

export const CallbackOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TimeoutSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(99999999).annotate({
            expected: "a value less than or equal to 99999999",
          }),
        ),
      ),
    ),
    HeartbeatTimeoutSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(99999999).annotate({
            expected: "a value less than or equal to 99999999",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CallbackOptions" }),
);

export type CallbackOptions = typeof CallbackOptions.Type;

export const ChainedInvokeOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern_6,
    ),
    TenantId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          schemaPattern_43,
        ),
      ),
    ),
    XAmznTraceId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(8192),
        ),
      ),
    ),
  }).annotate({ identifier: "ChainedInvokeOptions" }),
);

export type ChainedInvokeOptions = typeof ChainedInvokeOptions.Type;

export const AdditionalVersionWeights = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_64,
      ),
    ).annotate({
      identifier: "AdditionalVersionWeights",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalVersionWeights = typeof AdditionalVersionWeights.Type;

export const CapacityProviderScalingMode = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "CapacityProviderScalingMode" }),
);

export type CapacityProviderScalingMode =
  typeof CapacityProviderScalingMode.Type;

export const PropagateTagsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PropagateTagsMode" }),
);

export type PropagateTagsMode = typeof PropagateTagsMode.Type;

export const CodeSigningPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CodeSigningPolicy" }),
);

export type CodeSigningPolicy = typeof CodeSigningPolicy.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Pattern: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(4096),
          schemaPattern_25,
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const EventSourceMappingMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EventSourceMappingMetric" }),
);

export type EventSourceMappingMetric = typeof EventSourceMappingMetric.Type;

export const EventSourceMappingSystemLogLevel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ identifier: "EventSourceMappingSystemLogLevel" }),
  );

export type EventSourceMappingSystemLogLevel =
  typeof EventSourceMappingSystemLogLevel.Type;

export const OnSuccess = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Destination: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(350),
          schemaPattern_65,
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
          schemaPattern_65,
        ),
      ),
    ),
  }).annotate({ identifier: "OnFailure" }),
);

export type OnFailure = typeof OnFailure.Type;

export const SourceAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SourceAccessType" }),
);

export type SourceAccessType = typeof SourceAccessType.Type;

export const Endpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(300),
        schemaPattern_66,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
    }),
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Endpoints",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Endpoints = typeof Endpoints.Type;

export const KafkaEventSourceMappingConsumptionMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "KafkaEventSourceMappingConsumptionMode",
    }),
  );

export type KafkaEventSourceMappingConsumptionMode =
  typeof KafkaEventSourceMappingConsumptionMode.Type;

export const FullDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FullDocument" }),
);

export type FullDocument = typeof FullDocument.Type;

export const EnvironmentVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String.annotate({ format: "password" }))
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(
        Schema.String.check(schemaPattern_68.annotate({ format: "password" })),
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
        schemaPattern_44,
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

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const ContextStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ContextStartedDetails" }),
);

export type ContextStartedDetails = typeof ContextStartedDetails.Type;

export const WaitStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Duration: Schema.Number.check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ScheduledEndTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite(),
    ),
  }).annotate({ identifier: "WaitStartedDetails" }),
);

export type WaitStartedDetails = typeof WaitStartedDetails.Type;

export const WaitSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Duration: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WaitSucceededDetails" }),
);

export type WaitSucceededDetails = typeof WaitSucceededDetails.Type;

export const StepStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "StepStartedDetails" }),
);

export type StepStartedDetails = typeof StepStartedDetails.Type;

export const CallbackStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CallbackId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      schemaPattern_14,
    ),
    HeartbeatTimeout: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Timeout: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CallbackStartedDetails" }),
);

export type CallbackStartedDetails = typeof CallbackStartedDetails.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const ExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InputPayload: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
  }).annotate({ identifier: "ExecutionDetails" }),
);

export type ExecutionDetails = typeof ExecutionDetails.Type;

export const WaitDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ScheduledEndTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
    ),
  }).annotate({ identifier: "WaitDetails" }),
);

export type WaitDetails = typeof WaitDetails.Type;

export const ResolvedS3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3Bucket: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(63),
          schemaPattern_49,
        ),
      ),
    ),
    S3Key: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
        ),
      ),
    ),
    S3ObjectVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
        ),
      ),
    ),
  }).annotate({ identifier: "ResolvedS3Object" }),
);

export type ResolvedS3Object = typeof ResolvedS3Object.Type;

export const FunctionCodeLocationError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Message: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "FunctionCodeLocationError" }),
);

export type FunctionCodeLocationError = typeof FunctionCodeLocationError.Type;

export const CapacityProviderPredefinedMetricType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "CapacityProviderPredefinedMetricType",
    }),
  );

export type CapacityProviderPredefinedMetricType =
  typeof CapacityProviderPredefinedMetricType.Type;

export const SchemaRegistryEventRecordFormat = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "SchemaRegistryEventRecordFormat" }),
);

export type SchemaRegistryEventRecordFormat =
  typeof SchemaRegistryEventRecordFormat.Type;

export const DirectS3Read = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DirectS3Read" }),
);

export type DirectS3Read = typeof DirectS3Read.Type;

export const EventInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Payload: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
    Truncated: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "EventInput" }),
);

export type EventInput = typeof EventInput.Type;

export const EventResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Payload: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
    Truncated: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "EventResult" }),
);

export type EventResult = typeof EventResult.Type;

export const RetryDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CurrentAttempt: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    NextAttemptDelaySeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetryDetails" }),
);

export type RetryDetails = typeof RetryDetails.Type;

export const KafkaSchemaRegistryAuthType = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "KafkaSchemaRegistryAuthType" }),
);

export type KafkaSchemaRegistryAuthType =
  typeof KafkaSchemaRegistryAuthType.Type;

export const KafkaSchemaValidationAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "KafkaSchemaValidationAttribute" }),
);

export type KafkaSchemaValidationAttribute =
  typeof KafkaSchemaValidationAttribute.Type;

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

export const AddPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      schemaPattern_6,
    ),
    StatementId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      schemaPattern_2,
    ),
    Action: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(10000),
      schemaPattern_7,
    ),
    Principal: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    SourceArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_9,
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
          schemaPattern_10,
        ),
      ),
    ),
    EventSourceToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    Qualifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    PrincipalOrgID: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(12),
          Schema.isMaxCodePoints(34),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type AddPermissionRequest = typeof AddPermissionRequest.Type;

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
      schemaPattern_46,
    ),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PublishVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_16,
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

export const ListLayerVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CompatibleArchitecture: Schema.optionalKey(
      optionalRestJsonMember(Architecture),
    ),
    CompatibleRuntime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
    LayerName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern,
    ),
    Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxItems: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListLayerVersionsRequest = typeof ListLayerVersionsRequest.Type;

export const ListLayersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CompatibleArchitecture: Schema.optionalKey(
      optionalRestJsonMember(Architecture),
    ),
    CompatibleRuntime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
    Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxItems: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListLayersRequest = typeof ListLayersRequest.Type;

export const InstanceRequirements = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Architectures: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Architecture).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(1),
        ),
      ),
    ),
    AllowedInstanceTypes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(30),
            schemaPattern_53,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
      ),
    ),
    ExcludedInstanceTypes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(30),
            schemaPattern_53,
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
      ),
    ),
  }).annotate({ identifier: "InstanceRequirements" }),
);

export type InstanceRequirements = typeof InstanceRequirements.Type;

export const LayerVersionsListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LayerVersionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
          schemaPattern_28,
        ),
      ),
    ),
    Version: Schema.optionalKey(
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
    CreatedDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(100),
          schemaPattern_31,
        ),
      ),
    ),
    CompatibleArchitectures: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Architecture).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(2),
        ),
      ),
    ),
    CompatibleRuntimes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Runtime).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(15),
        ),
      ),
    ),
    LicenseInfo: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(512),
          schemaPattern_31,
        ),
      ),
    ),
  }).annotate({ identifier: "LayerVersionsListItem" }),
);

export type LayerVersionsListItem = typeof LayerVersionsListItem.Type;

export const PutFunctionScalingConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionState: Schema.optionalKey(optionalRestJsonMember(State)),
    }),
  );

export type PutFunctionScalingConfigResponseContent =
  typeof PutFunctionScalingConfigResponseContent.Type;

export const FunctionVersionsByCapacityProviderListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_30,
      ),
      State: State,
    }).annotate({ identifier: "FunctionVersionsByCapacityProviderListItem" }),
  );

export type FunctionVersionsByCapacityProviderListItem =
  typeof FunctionVersionsByCapacityProviderListItem.Type;

export const CreateFunctionUrlConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_32,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_33,
          ),
        ),
      ),
      AuthType: FunctionUrlAuthType,
      Cors: Schema.optionalKey(optionalRestJsonMember(Cors)),
      InvokeMode: Schema.optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
);

export type CreateFunctionUrlConfigRequest =
  typeof CreateFunctionUrlConfigRequest.Type;

export const CreateFunctionUrlConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionUrl: Schema.String.check(
        Schema.isMinCodePoints(40),
        Schema.isMaxCodePoints(100),
      ),
      FunctionArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_19,
      ),
      AuthType: FunctionUrlAuthType,
      Cors: Schema.optionalKey(optionalRestJsonMember(Cors)),
      CreationTime: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(100),
        schemaPattern_31,
      ),
      InvokeMode: Schema.optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
  );

export type CreateFunctionUrlConfigResponseContent =
  typeof CreateFunctionUrlConfigResponseContent.Type;

export const GetFunctionUrlConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionUrl: Schema.String.check(
        Schema.isMinCodePoints(40),
        Schema.isMaxCodePoints(100),
      ),
      FunctionArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_19,
      ),
      AuthType: FunctionUrlAuthType,
      Cors: Schema.optionalKey(optionalRestJsonMember(Cors)),
      CreationTime: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(100),
        schemaPattern_31,
      ),
      LastModifiedTime: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(100),
        schemaPattern_31,
      ),
      InvokeMode: Schema.optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
  );

export type GetFunctionUrlConfigResponseContent =
  typeof GetFunctionUrlConfigResponseContent.Type;

export const UpdateFunctionUrlConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_32,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_33,
          ),
        ),
      ),
      AuthType: Schema.optionalKey(optionalRestJsonMember(FunctionUrlAuthType)),
      Cors: Schema.optionalKey(optionalRestJsonMember(Cors)),
      InvokeMode: Schema.optionalKey(optionalRestJsonMember(InvokeMode)),
    }),
);

export type UpdateFunctionUrlConfigRequest =
  typeof UpdateFunctionUrlConfigRequest.Type;

export const UpdateFunctionUrlConfigResponseContent =
  GetFunctionUrlConfigResponseContent;

export type UpdateFunctionUrlConfigResponseContent =
  typeof UpdateFunctionUrlConfigResponseContent.Type;

export const FunctionUrlConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionUrl: Schema.String.check(
      Schema.isMinCodePoints(40),
      Schema.isMaxCodePoints(100),
    ),
    FunctionArn: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(10000),
      schemaPattern_19,
    ),
    CreationTime: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(100),
      schemaPattern_31,
    ),
    LastModifiedTime: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(100),
      schemaPattern_31,
    ),
    Cors: Schema.optionalKey(optionalRestJsonMember(Cors)),
    AuthType: FunctionUrlAuthType,
    InvokeMode: Schema.optionalKey(optionalRestJsonMember(InvokeMode)),
  }).annotate({ identifier: "FunctionUrlConfig" }),
);

export type FunctionUrlConfig = typeof FunctionUrlConfig.Type;

export const GetAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountLimit: Schema.optionalKey(optionalRestJsonMember(AccountLimit)),
      AccountUsage: Schema.optionalKey(optionalRestJsonMember(AccountUsage)),
    }),
  );

export type GetAccountSettingsResponseContent =
  typeof GetAccountSettingsResponseContent.Type;

export const SendDurableExecutionCallbackFailureRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CallbackId: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
    }),
  );

export type SendDurableExecutionCallbackFailureRequest =
  typeof SendDurableExecutionCallbackFailureRequest.Type;

export const StopDurableExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DurableExecutionArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
    }),
);

export type StopDurableExecutionRequest =
  typeof StopDurableExecutionRequest.Type;

export const ContextDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayChildren: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    Result: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "ContextDetails" }),
);

export type ContextDetails = typeof ContextDetails.Type;

export const StepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attempt: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    NextAttemptTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
    ),
    Result: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "StepDetails" }),
);

export type StepDetails = typeof StepDetails.Type;

export const CallbackDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CallbackId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_14,
        ),
      ),
    ),
    Result: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "CallbackDetails" }),
);

export type CallbackDetails = typeof CallbackDetails.Type;

export const ChainedInvokeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Result: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
  }).annotate({ identifier: "ChainedInvokeDetails" }),
);

export type ChainedInvokeDetails = typeof ChainedInvokeDetails.Type;

export const EventError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Payload: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
    Truncated: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "EventError" }),
);

export type EventError = typeof EventError.Type;

export const ListDurableExecutionsByFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      DurableExecutionName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(64),
            schemaPattern_37,
          ),
        ),
      ),
      Statuses: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(ExecutionStatus).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(10),
          ),
        ),
      ),
      StartedAfter: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      StartedBefore: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      ReverseOrder: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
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
  Schema.Struct({
    DurableExecutionArn: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    DurableExecutionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      schemaPattern_37,
    ),
    FunctionArn: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(10000),
      schemaPattern_30,
    ),
    Status: ExecutionStatus,
    StartTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite(),
    ),
    EndTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
    ),
    KMSKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "Execution" }),
);

export type Execution = typeof Execution.Type;

export const GetDurableExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DurableExecutionArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      DurableExecutionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        schemaPattern_37,
      ),
      FunctionArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(10000),
        schemaPattern_30,
      ),
      InputPayload: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(6291456),
          ),
        ),
      ),
      Result: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(6291456),
          ),
        ),
      ),
      Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
      StartTimestamp: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite(),
      ),
      Status: ExecutionStatus,
      EndTimestamp: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      Version: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      TraceHeader: Schema.optionalKey(optionalRestJsonMember(TraceHeader)),
      ExecutionDataIncluded: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      DurableConfig: Schema.optionalKey(optionalRestJsonMember(DurableConfig)),
    }),
  );

export type GetDurableExecutionResponseContent =
  typeof GetDurableExecutionResponseContent.Type;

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
        schemaPattern_38,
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
            schemaPattern_19,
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
        schemaPattern_38,
      ),
      Qualifier: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        schemaPattern_39,
      ),
      FunctionScalingConfig: Schema.optionalKey(
        optionalRestJsonMember(FunctionScalingConfig),
      ),
    }),
);

export type PutFunctionScalingConfigRequest =
  typeof PutFunctionScalingConfigRequest.Type;

export const GetProvisionedConcurrencyConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RequestedProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AvailableProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      AllocatedProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: Schema.optionalKey(
        optionalRestJsonMember(ProvisionedConcurrencyStatusEnum),
      ),
      StatusReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(100),
            schemaPattern_31,
          ),
        ),
      ),
    }),
  );

export type GetProvisionedConcurrencyConfigResponseContent =
  typeof GetProvisionedConcurrencyConfigResponseContent.Type;

export const PutProvisionedConcurrencyConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RequestedProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AllocatedProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      AvailableProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: Schema.optionalKey(
        optionalRestJsonMember(ProvisionedConcurrencyStatusEnum),
      ),
      StatusReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(100),
            schemaPattern_31,
          ),
        ),
      ),
    }),
  );

export type PutProvisionedConcurrencyConfigResponseContent =
  typeof PutProvisionedConcurrencyConfigResponseContent.Type;

export const ProvisionedConcurrencyConfigListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_19,
          ),
        ),
      ),
      RequestedProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AvailableProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      AllocatedProvisionedConcurrentExecutions: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: Schema.optionalKey(
        optionalRestJsonMember(ProvisionedConcurrencyStatusEnum),
      ),
      StatusReason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(100),
            schemaPattern_31,
          ),
        ),
      ),
    }).annotate({ identifier: "ProvisionedConcurrencyConfigListItem" }),
  );

export type ProvisionedConcurrencyConfigListItem =
  typeof ProvisionedConcurrencyConfigListItem.Type;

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
            schemaPattern_30,
          ),
        ),
      ),
      RuntimeVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(26),
            Schema.isMaxCodePoints(2048),
            schemaPattern_42,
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
        schemaPattern_6,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      UpdateRuntimeOn: UpdateRuntimeOn,
      RuntimeVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(26),
            Schema.isMaxCodePoints(2048),
            schemaPattern_42,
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
        schemaPattern_19,
      ),
      RuntimeVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(26),
            Schema.isMaxCodePoints(2048),
            schemaPattern_42,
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
      schemaPattern_6,
    ),
    InvocationType: Schema.optionalKey(optionalRestJsonMember(InvocationType)),
    LogType: Schema.optionalKey(optionalRestJsonMember(LogType)),
    ClientContext: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    DurableExecutionName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
          schemaPattern_37,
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
          schemaPattern_12,
        ),
      ),
    ),
    TenantId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          schemaPattern_43,
        ),
      ),
    ),
  }),
);

export type InvocationRequest = typeof InvocationRequest.Type;

export const InvokeWithResponseStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern_6,
      ),
      LogType: Schema.optionalKey(optionalRestJsonMember(LogType)),
      ClientContext: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      Payload: Schema.optionalKey(
        Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
      TenantId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
            schemaPattern_43,
          ),
        ),
      ),
      InvocationType: Schema.optionalKey(
        optionalRestJsonMember(ResponseStreamingInvocationType),
      ),
    }),
);

export type InvokeWithResponseStreamRequest =
  typeof InvokeWithResponseStreamRequest.Type;

export const ListCapacityProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      State: Schema.optionalKey(optionalRestJsonMember(CapacityProviderState)),
      Marker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(50).annotate({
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
  Schema.Struct({
    MasterRegion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(50),
          schemaPattern_45,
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
      schemaPattern_16,
    ),
    ZipFile: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    S3Bucket: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(63),
          schemaPattern_49,
        ),
      ),
    ),
    S3Key: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
        ),
      ),
    ),
    S3ObjectVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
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
          schemaPattern_23,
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
          schemaPattern_49,
        ),
      ),
    ),
    S3Key: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
        ),
      ),
    ),
    S3ObjectVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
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
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "FunctionCode" }),
);

export type FunctionCode = typeof FunctionCode.Type;

export const LayerVersionContentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3Bucket: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(63),
          schemaPattern_49,
        ),
      ),
    ),
    S3Key: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
        ),
      ),
    ),
    S3ObjectVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_31,
        ),
      ),
    ),
    S3ObjectStorageMode: Schema.optionalKey(
      optionalRestJsonMember(S3ObjectStorageMode),
    ),
    ZipFile: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "LayerVersionContentInput" }),
);

export type LayerVersionContentInput = typeof LayerVersionContentInput.Type;

export const InvokeWithResponseStreamResponseEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Schema.Struct({
          PayloadChunk: InvokeResponseStreamUpdate,
        }).annotate({ title: "PayloadChunk" }),
        Schema.Struct({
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
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      schemaPattern_37,
    ),
    ParentId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          schemaPattern_50,
        ),
      ),
    ),
    Type: OperationType,
    SubType: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(32),
          schemaPattern_37,
        ),
      ),
    ),
    Action: OperationAction,
    Payload: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(6291456),
        ),
      ),
    ),
    Error: Schema.optionalKey(optionalRestJsonMember(ErrorObject)),
    ContextOptions: Schema.optionalKey(optionalRestJsonMember(ContextOptions)),
    StepOptions: Schema.optionalKey(optionalRestJsonMember(StepOptions)),
    WaitOptions: Schema.optionalKey(optionalRestJsonMember(WaitOptions)),
    CallbackOptions: Schema.optionalKey(
      optionalRestJsonMember(CallbackOptions),
    ),
    ChainedInvokeOptions: Schema.optionalKey(
      optionalRestJsonMember(ChainedInvokeOptions),
    ),
  }).annotate({ identifier: "OperationUpdate" }),
);

export type OperationUpdate = typeof OperationUpdate.Type;

export const AliasRoutingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AdditionalVersionWeights: Schema.optionalKey(
      optionalRestJsonMember(AdditionalVersionWeights),
    ),
  }).annotate({ identifier: "AliasRoutingConfiguration" }),
);

export type AliasRoutingConfiguration = typeof AliasRoutingConfiguration.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Mode: Schema.optionalKey(optionalRestJsonMember(PropagateTagsMode)),
    ExplicitTags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const CodeSigningPolicies = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UntrustedArtifactOnDeployment: Schema.optionalKey(
      optionalRestJsonMember(CodeSigningPolicy),
    ),
  }).annotate({ identifier: "CodeSigningPolicies" }),
);

export type CodeSigningPolicies = typeof CodeSigningPolicies.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Filter))),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const EventSourceMappingMetricsConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Metrics: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(EventSourceMappingMetric).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(3),
          ),
        ),
      ),
    }).annotate({ identifier: "EventSourceMappingMetricsConfig" }),
);

export type EventSourceMappingMetricsConfig =
  typeof EventSourceMappingMetricsConfig.Type;

export const EventSourceMappingLoggingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SystemLogLevel: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingSystemLogLevel),
      ),
    }).annotate({ identifier: "EventSourceMappingLoggingConfig" }),
);

export type EventSourceMappingLoggingConfig =
  typeof EventSourceMappingLoggingConfig.Type;

export const DestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OnSuccess: Schema.optionalKey(optionalRestJsonMember(OnSuccess)),
    OnFailure: Schema.optionalKey(optionalRestJsonMember(OnFailure)),
  }).annotate({ identifier: "DestinationConfig" }),
);

export type DestinationConfig = typeof DestinationConfig.Type;

export const SourceAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(optionalRestJsonMember(SourceAccessType)),
    URI: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(200),
          schemaPattern_55,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceAccessConfiguration" }),
);

export type SourceAccessConfiguration = typeof SourceAccessConfiguration.Type;

export const SelfManagedEventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Endpoints: Schema.optionalKey(optionalRestJsonMember(Endpoints)),
  }).annotate({ identifier: "SelfManagedEventSource" }),
);

export type SelfManagedEventSource = typeof SelfManagedEventSource.Type;

export const DocumentDBEventSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DatabaseName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(63),
            schemaPattern_56,
          ),
        ),
      ),
      CollectionName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(57),
            schemaPattern_57,
          ),
        ),
      ),
      FullDocument: Schema.optionalKey(optionalRestJsonMember(FullDocument)),
    }).annotate({ identifier: "DocumentDBEventSourceConfig" }),
);

export type DocumentDBEventSourceConfig =
  typeof DocumentDBEventSourceConfig.Type;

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
          schemaPattern_63,
        ),
      ),
    ),
  }).annotate({ identifier: "LoggingConfig" }),
);

export type LoggingConfig = typeof LoggingConfig.Type;

export const CapacityProviderLoggingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SystemLogLevel: Schema.optionalKey(
        optionalRestJsonMember(SystemLogLevel),
      ),
      LogGroup: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(512),
            schemaPattern_63,
          ),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderLoggingConfig" }),
);

export type CapacityProviderLoggingConfig =
  typeof CapacityProviderLoggingConfig.Type;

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
          schemaPattern_42,
        ),
      ),
    ),
    Error: Schema.optionalKey(optionalRestJsonMember(RuntimeVersionError)),
  }).annotate({ identifier: "RuntimeVersionConfig" }),
);

export type RuntimeVersionConfig = typeof RuntimeVersionConfig.Type;

export const LayerVersionContentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Location: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
        ),
      ),
    ),
    CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
          schemaPattern_9,
        ),
      ),
    ),
    SigningJobArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_9,
        ),
      ),
    ),
    ResolvedS3Object: Schema.optionalKey(
      optionalRestJsonMember(ResolvedS3Object),
    ),
  }).annotate({ identifier: "LayerVersionContentOutput" }),
);

export type LayerVersionContentOutput = typeof LayerVersionContentOutput.Type;

export const FunctionCodeLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RepositoryType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Location: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
        ),
      ),
    ),
    ImageUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResolvedImageUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResolvedS3Object: Schema.optionalKey(
      optionalRestJsonMember(ResolvedS3Object),
    ),
    SourceKMSKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_23,
        ),
      ),
    ),
    Error: Schema.optionalKey(
      optionalRestJsonMember(FunctionCodeLocationError),
    ),
  }).annotate({ identifier: "FunctionCodeLocation" }),
);

export type FunctionCodeLocation = typeof FunctionCodeLocation.Type;

export const TargetTrackingScalingPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PredefinedMetricType: CapacityProviderPredefinedMetricType,
      TargetValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "TargetTrackingScalingPolicy" }),
);

export type TargetTrackingScalingPolicy =
  typeof TargetTrackingScalingPolicy.Type;

export const S3FilesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DirectS3Read: Schema.optionalKey(optionalRestJsonMember(DirectS3Read)),
  }).annotate({ identifier: "S3FilesConfig" }),
);

export type S3FilesConfig = typeof S3FilesConfig.Type;

export const ExecutionStartedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Input: EventInput,
    ExecutionTimeout: Schema.Number.check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ExecutionStartedDetails" }),
);

export type ExecutionStartedDetails = typeof ExecutionStartedDetails.Type;

export const ChainedInvokeStartedDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern_6,
      ),
      TenantId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
            schemaPattern_43,
          ),
        ),
      ),
      Input: Schema.optionalKey(optionalRestJsonMember(EventInput)),
      ExecutedVersion: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      DurableExecutionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1024),
            schemaPattern_13,
          ),
        ),
      ),
    }).annotate({ identifier: "ChainedInvokeStartedDetails" }),
);

export type ChainedInvokeStartedDetails =
  typeof ChainedInvokeStartedDetails.Type;

export const ExecutionSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Result: EventResult,
  }).annotate({ identifier: "ExecutionSucceededDetails" }),
);

export type ExecutionSucceededDetails = typeof ExecutionSucceededDetails.Type;

export const ContextSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Result: EventResult,
  }).annotate({ identifier: "ContextSucceededDetails" }),
);

export type ContextSucceededDetails = typeof ContextSucceededDetails.Type;

export const ChainedInvokeSucceededDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Result: EventResult,
    }).annotate({ identifier: "ChainedInvokeSucceededDetails" }),
);

export type ChainedInvokeSucceededDetails =
  typeof ChainedInvokeSucceededDetails.Type;

export const CallbackSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Result: EventResult,
  }).annotate({ identifier: "CallbackSucceededDetails" }),
);

export type CallbackSucceededDetails = typeof CallbackSucceededDetails.Type;

export const StepSucceededDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Result: EventResult,
    RetryDetails: RetryDetails,
  }).annotate({ identifier: "StepSucceededDetails" }),
);

export type StepSucceededDetails = typeof StepSucceededDetails.Type;

export const KafkaSchemaRegistryAccessConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: Schema.optionalKey(
        optionalRestJsonMember(KafkaSchemaRegistryAuthType),
      ),
      URI: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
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
    Schema.Struct({
      Attribute: Schema.optionalKey(
        optionalRestJsonMember(KafkaSchemaValidationAttribute),
      ),
    }).annotate({ identifier: "KafkaSchemaValidationConfig" }),
);

export type KafkaSchemaValidationConfig =
  typeof KafkaSchemaValidationConfig.Type;

export const ListLayerVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      LayerVersions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(LayerVersionsListItem)),
      ),
    }),
  );

export type ListLayerVersionsResponseContent =
  typeof ListLayerVersionsResponseContent.Type;

export const LayersListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LayerName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(140),
          schemaPattern,
        ),
      ),
    ),
    LayerArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
          schemaPattern_40,
        ),
      ),
    ),
    LatestMatchingVersion: Schema.optionalKey(
      optionalRestJsonMember(LayerVersionsListItem),
    ),
  }).annotate({ identifier: "LayersListItem" }),
);

export type LayersListItem = typeof LayersListItem.Type;

export const ListFunctionVersionsByCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityProviderArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_44,
      ),
      FunctionVersions: Schema.Array(
        FunctionVersionsByCapacityProviderListItem,
      ).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListFunctionVersionsByCapacityProviderResponseContent =
  typeof ListFunctionVersionsByCapacityProviderResponseContent.Type;

export const ListFunctionUrlConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FunctionUrlConfigs: Schema.Array(FunctionUrlConfig),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListFunctionUrlConfigsResponseContent =
  typeof ListFunctionUrlConfigsResponseContent.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      schemaPattern_37,
    ),
    ParentId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          schemaPattern_50,
        ),
      ),
    ),
    Type: OperationType,
    SubType: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(32),
          schemaPattern_37,
        ),
      ),
    ),
    StartTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite(),
    ),
    EndTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
    ),
    Status: OperationStatus,
    ExecutionDetails: Schema.optionalKey(
      optionalRestJsonMember(ExecutionDetails),
    ),
    ContextDetails: Schema.optionalKey(optionalRestJsonMember(ContextDetails)),
    StepDetails: Schema.optionalKey(optionalRestJsonMember(StepDetails)),
    WaitDetails: Schema.optionalKey(optionalRestJsonMember(WaitDetails)),
    CallbackDetails: Schema.optionalKey(
      optionalRestJsonMember(CallbackDetails),
    ),
    ChainedInvokeDetails: Schema.optionalKey(
      optionalRestJsonMember(ChainedInvokeDetails),
    ),
  }).annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const ExecutionFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: EventError,
  }).annotate({ identifier: "ExecutionFailedDetails" }),
);

export type ExecutionFailedDetails = typeof ExecutionFailedDetails.Type;

export const ExecutionTimedOutDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: Schema.optionalKey(optionalRestJsonMember(EventError)),
  }).annotate({ identifier: "ExecutionTimedOutDetails" }),
);

export type ExecutionTimedOutDetails = typeof ExecutionTimedOutDetails.Type;

export const ExecutionStoppedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: EventError,
  }).annotate({ identifier: "ExecutionStoppedDetails" }),
);

export type ExecutionStoppedDetails = typeof ExecutionStoppedDetails.Type;

export const ContextFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: EventError,
  }).annotate({ identifier: "ContextFailedDetails" }),
);

export type ContextFailedDetails = typeof ContextFailedDetails.Type;

export const WaitCancelledDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: Schema.optionalKey(optionalRestJsonMember(EventError)),
  }).annotate({ identifier: "WaitCancelledDetails" }),
);

export type WaitCancelledDetails = typeof WaitCancelledDetails.Type;

export const StepFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: EventError,
    RetryDetails: RetryDetails,
  }).annotate({ identifier: "StepFailedDetails" }),
);

export type StepFailedDetails = typeof StepFailedDetails.Type;

export const ChainedInvokeFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: EventError,
  }).annotate({ identifier: "ChainedInvokeFailedDetails" }),
);

export type ChainedInvokeFailedDetails = typeof ChainedInvokeFailedDetails.Type;

export const ChainedInvokeTimedOutDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Error: EventError,
    }).annotate({ identifier: "ChainedInvokeTimedOutDetails" }),
);

export type ChainedInvokeTimedOutDetails =
  typeof ChainedInvokeTimedOutDetails.Type;

export const ChainedInvokeStoppedDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Error: EventError,
    }).annotate({ identifier: "ChainedInvokeStoppedDetails" }),
);

export type ChainedInvokeStoppedDetails =
  typeof ChainedInvokeStoppedDetails.Type;

export const CallbackFailedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: EventError,
  }).annotate({ identifier: "CallbackFailedDetails" }),
);

export type CallbackFailedDetails = typeof CallbackFailedDetails.Type;

export const CallbackTimedOutDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: EventError,
  }).annotate({ identifier: "CallbackTimedOutDetails" }),
);

export type CallbackTimedOutDetails = typeof CallbackTimedOutDetails.Type;

export const InvocationCompletedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite(),
    ),
    EndTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite(),
    ),
    RequestId: Schema.String,
    Error: Schema.optionalKey(optionalRestJsonMember(EventError)),
  }).annotate({ identifier: "InvocationCompletedDetails" }),
);

export type InvocationCompletedDetails = typeof InvocationCompletedDetails.Type;

export const ListDurableExecutionsByFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DurableExecutions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Execution)),
      ),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListDurableExecutionsByFunctionResponseContent =
  typeof ListDurableExecutionsByFunctionResponseContent.Type;

export const ListProvisionedConcurrencyConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ProvisionedConcurrencyConfigs: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(ProvisionedConcurrencyConfigListItem),
        ),
      ),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListProvisionedConcurrencyConfigsResponseContent =
  typeof ListProvisionedConcurrencyConfigsResponseContent.Type;

export const PublishLayerVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LayerName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern,
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
        ),
      ),
    ),
    Content: LayerVersionContentInput,
    CompatibleArchitectures: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Architecture).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(2),
        ),
      ),
    ),
    CompatibleRuntimes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Runtime).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(15),
        ),
      ),
    ),
    LicenseInfo: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(512),
          schemaPattern_31,
        ),
      ),
    ),
  }),
);

export type PublishLayerVersionRequest = typeof PublishLayerVersionRequest.Type;

export const InvokeWithResponseStreamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StatusCode: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
      ExecutedVersion: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1024),
            schemaPattern_20,
          ),
        ),
      ),
      EventStream: Schema.optionalKey(
        optionalRestJsonMember(InvokeWithResponseStreamResponseEvent),
      ),
      ResponseStreamContentType: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type InvokeWithResponseStreamResponse =
  typeof InvokeWithResponseStreamResponse.Type;

export const CheckpointDurableExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DurableExecutionArn: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      CheckpointToken: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        schemaPattern_14,
      ),
      Updates: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(OperationUpdate)),
      ),
      ClientToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(64),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type CheckpointDurableExecutionRequest =
  typeof CheckpointDurableExecutionRequest.Type;

export const CreateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_16,
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      schemaPattern_17,
    ),
    FunctionVersion: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      schemaPattern_18,
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
        ),
      ),
    ),
    RoutingConfig: Schema.optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
  }),
);

export type CreateAliasRequest = typeof CreateAliasRequest.Type;

export const CreateAliasResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AliasArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_19,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    FunctionVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_20,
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
    RoutingConfig: Schema.optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateAliasResponseContent = typeof CreateAliasResponseContent.Type;

export const GetAliasResponseContent = CreateAliasResponseContent;

export type GetAliasResponseContent = typeof GetAliasResponseContent.Type;

export const UpdateAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_16,
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      schemaPattern_17,
    ),
    FunctionVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_18,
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
    RoutingConfig: Schema.optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateAliasRequest = typeof UpdateAliasRequest.Type;

export const UpdateAliasResponseContent = CreateAliasResponseContent;

export type UpdateAliasResponseContent = typeof UpdateAliasResponseContent.Type;

export const AliasConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AliasArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_19,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    FunctionVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_20,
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
    RoutingConfig: Schema.optionalKey(
      optionalRestJsonMember(AliasRoutingConfiguration),
    ),
    RevisionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AliasConfiguration" }),
);

export type AliasConfiguration = typeof AliasConfiguration.Type;

export const CreateCodeSigningConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Description: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(256),
          ),
        ),
      ),
      AllowedPublishers: AllowedPublishers,
      CodeSigningPolicies: Schema.optionalKey(
        optionalRestJsonMember(CodeSigningPolicies),
      ),
      Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateCodeSigningConfigRequest =
  typeof CreateCodeSigningConfigRequest.Type;

export const UpdateCodeSigningConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CodeSigningConfigArn: Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(200),
        schemaPattern_29,
      ),
      Description: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(256),
          ),
        ),
      ),
      AllowedPublishers: Schema.optionalKey(
        optionalRestJsonMember(AllowedPublishers),
      ),
      CodeSigningPolicies: Schema.optionalKey(
        optionalRestJsonMember(CodeSigningPolicies),
      ),
    }),
);

export type UpdateCodeSigningConfigRequest =
  typeof UpdateCodeSigningConfigRequest.Type;

export const CodeSigningConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CodeSigningConfigId: Schema.String.check(schemaPattern_54),
    CodeSigningConfigArn: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(200),
      schemaPattern_29,
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(256),
        ),
      ),
    ),
    AllowedPublishers: AllowedPublishers,
    CodeSigningPolicies: CodeSigningPolicies,
    LastModified: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(100),
      schemaPattern_31,
    ),
  }).annotate({ identifier: "CodeSigningConfig" }),
);

export type CodeSigningConfig = typeof CodeSigningConfig.Type;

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
            schemaPattern_19,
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
        schemaPattern_6,
      ),
      Qualifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            schemaPattern_12,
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

export const UpdateFunctionEventInvokeConfigRequest =
  PutFunctionEventInvokeConfigRequest;

export type UpdateFunctionEventInvokeConfigRequest =
  typeof UpdateFunctionEventInvokeConfigRequest.Type;

export const UpdateFunctionEventInvokeConfigResponseContent =
  GetFunctionEventInvokeConfigResponseContent;

export type UpdateFunctionEventInvokeConfigResponseContent =
  typeof UpdateFunctionEventInvokeConfigResponseContent.Type;

export const FunctionEventInvokeConfig = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_19,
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
  }).annotate({ identifier: "FunctionEventInvokeConfig" }),
);

export type FunctionEventInvokeConfig = typeof FunctionEventInvokeConfig.Type;

export const CapacityProviderTelemetryConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LoggingConfig: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderLoggingConfig),
      ),
    }).annotate({ identifier: "CapacityProviderTelemetryConfig" }),
);

export type CapacityProviderTelemetryConfig =
  typeof CapacityProviderTelemetryConfig.Type;

export const GetLayerVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Content: Schema.optionalKey(
        optionalRestJsonMember(LayerVersionContentOutput),
      ),
      LayerArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
            schemaPattern_40,
          ),
        ),
      ),
      LayerVersionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
            schemaPattern_28,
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
      CreatedDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(100),
            schemaPattern_31,
          ),
        ),
      ),
      Version: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(Schema.isFinite()),
        ),
      ),
      CompatibleArchitectures: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(Architecture).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(2),
          ),
        ),
      ),
      CompatibleRuntimes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(Runtime).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(15),
          ),
        ),
      ),
      LicenseInfo: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(512),
            schemaPattern_31,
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
    Schema.Struct({
      MaxVCpuCount: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            Schema.isLessThanOrEqualTo(15000).annotate({
              expected: "a value less than or equal to 15000",
            }),
          ),
        ),
      ),
      ScalingMode: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderScalingMode),
      ),
      ScalingPolicies: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(TargetTrackingScalingPolicy).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderScalingConfig" }),
);

export type CapacityProviderScalingConfig =
  typeof CapacityProviderScalingConfig.Type;

export const FileSystemConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(256),
      schemaPattern_61,
    ),
    LocalMountPath: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(160),
      schemaPattern_62,
    ),
    S3FilesConfig: Schema.optionalKey(optionalRestJsonMember(S3FilesConfig)),
  }).annotate({ identifier: "FileSystemConfig" }),
);

export type FileSystemConfig = typeof FileSystemConfig.Type;

export const KafkaSchemaRegistryConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SchemaRegistryURI: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(10000),
          schemaPattern_67,
        ),
      ),
    ),
    EventRecordFormat: Schema.optionalKey(
      optionalRestJsonMember(SchemaRegistryEventRecordFormat),
    ),
    AccessConfigs: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(KafkaSchemaRegistryAccessConfig)),
    ),
    SchemaValidationConfigs: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(KafkaSchemaValidationConfig)),
    ),
  }).annotate({ identifier: "KafkaSchemaRegistryConfig" }),
);

export type KafkaSchemaRegistryConfig = typeof KafkaSchemaRegistryConfig.Type;

export const ListLayersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Layers: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(LayersListItem)),
    ),
  }),
);

export type ListLayersResponseContent = typeof ListLayersResponseContent.Type;

export const GetDurableExecutionStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Operations: Schema.Array(Operation),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetDurableExecutionStateResponseContent =
  typeof GetDurableExecutionStateResponseContent.Type;

export const CheckpointUpdatedExecutionState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Operations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Operation)),
      ),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "CheckpointUpdatedExecutionState" }),
);

export type CheckpointUpdatedExecutionState =
  typeof CheckpointUpdatedExecutionState.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventType: Schema.optionalKey(optionalRestJsonMember(EventType)),
    SubType: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(32),
          schemaPattern_37,
        ),
      ),
    ),
    EventId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 1 }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Id: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          schemaPattern_50,
        ),
      ),
    ),
    EventTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
      ),
    ),
    ParentId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    ExecutionStartedDetails: Schema.optionalKey(
      optionalRestJsonMember(ExecutionStartedDetails),
    ),
    ExecutionSucceededDetails: Schema.optionalKey(
      optionalRestJsonMember(ExecutionSucceededDetails),
    ),
    ExecutionFailedDetails: Schema.optionalKey(
      optionalRestJsonMember(ExecutionFailedDetails),
    ),
    ExecutionTimedOutDetails: Schema.optionalKey(
      optionalRestJsonMember(ExecutionTimedOutDetails),
    ),
    ExecutionStoppedDetails: Schema.optionalKey(
      optionalRestJsonMember(ExecutionStoppedDetails),
    ),
    ContextStartedDetails: Schema.optionalKey(
      optionalRestJsonMember(ContextStartedDetails),
    ),
    ContextSucceededDetails: Schema.optionalKey(
      optionalRestJsonMember(ContextSucceededDetails),
    ),
    ContextFailedDetails: Schema.optionalKey(
      optionalRestJsonMember(ContextFailedDetails),
    ),
    WaitStartedDetails: Schema.optionalKey(
      optionalRestJsonMember(WaitStartedDetails),
    ),
    WaitSucceededDetails: Schema.optionalKey(
      optionalRestJsonMember(WaitSucceededDetails),
    ),
    WaitCancelledDetails: Schema.optionalKey(
      optionalRestJsonMember(WaitCancelledDetails),
    ),
    StepStartedDetails: Schema.optionalKey(
      optionalRestJsonMember(StepStartedDetails),
    ),
    StepSucceededDetails: Schema.optionalKey(
      optionalRestJsonMember(StepSucceededDetails),
    ),
    StepFailedDetails: Schema.optionalKey(
      optionalRestJsonMember(StepFailedDetails),
    ),
    ChainedInvokeStartedDetails: Schema.optionalKey(
      optionalRestJsonMember(ChainedInvokeStartedDetails),
    ),
    ChainedInvokeSucceededDetails: Schema.optionalKey(
      optionalRestJsonMember(ChainedInvokeSucceededDetails),
    ),
    ChainedInvokeFailedDetails: Schema.optionalKey(
      optionalRestJsonMember(ChainedInvokeFailedDetails),
    ),
    ChainedInvokeTimedOutDetails: Schema.optionalKey(
      optionalRestJsonMember(ChainedInvokeTimedOutDetails),
    ),
    ChainedInvokeStoppedDetails: Schema.optionalKey(
      optionalRestJsonMember(ChainedInvokeStoppedDetails),
    ),
    CallbackStartedDetails: Schema.optionalKey(
      optionalRestJsonMember(CallbackStartedDetails),
    ),
    CallbackSucceededDetails: Schema.optionalKey(
      optionalRestJsonMember(CallbackSucceededDetails),
    ),
    CallbackFailedDetails: Schema.optionalKey(
      optionalRestJsonMember(CallbackFailedDetails),
    ),
    CallbackTimedOutDetails: Schema.optionalKey(
      optionalRestJsonMember(CallbackTimedOutDetails),
    ),
    InvocationCompletedDetails: Schema.optionalKey(
      optionalRestJsonMember(InvocationCompletedDetails),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const ListAliasesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Aliases: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(AliasConfiguration)),
    ),
  }),
);

export type ListAliasesResponseContent = typeof ListAliasesResponseContent.Type;

export const CreateCodeSigningConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CodeSigningConfigs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(CodeSigningConfig)),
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
    Schema.Struct({
      FunctionEventInvokeConfigs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(FunctionEventInvokeConfig)),
      ),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListFunctionEventInvokeConfigsResponseContent =
  typeof ListFunctionEventInvokeConfigsResponseContent.Type;

export const CreateCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CapacityProviderName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_21,
      ),
      VpcConfig: CapacityProviderVpcConfig,
      PermissionsConfig: CapacityProviderPermissionsConfig,
      InstanceRequirements: Schema.optionalKey(
        optionalRestJsonMember(InstanceRequirements),
      ),
      CapacityProviderScalingConfig: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderScalingConfig),
      ),
      KmsKeyArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_22,
          ),
        ),
      ),
      Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
      PropagateTags: Schema.optionalKey(optionalRestJsonMember(PropagateTags)),
      TelemetryConfig: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderTelemetryConfig),
      ),
    }),
);

export type CreateCapacityProviderRequest =
  typeof CreateCapacityProviderRequest.Type;

export const UpdateCapacityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CapacityProviderName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(140),
        schemaPattern_21,
      ),
      CapacityProviderScalingConfig: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderScalingConfig),
      ),
      PropagateTags: Schema.optionalKey(optionalRestJsonMember(PropagateTags)),
      TelemetryConfig: Schema.optionalKey(
        optionalRestJsonMember(CapacityProviderTelemetryConfig),
      ),
    }),
);

export type UpdateCapacityProviderRequest =
  typeof UpdateCapacityProviderRequest.Type;

export const CapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CapacityProviderArn: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_44,
    ),
    State: CapacityProviderState,
    VpcConfig: CapacityProviderVpcConfig,
    PermissionsConfig: CapacityProviderPermissionsConfig,
    InstanceRequirements: Schema.optionalKey(
      optionalRestJsonMember(InstanceRequirements),
    ),
    CapacityProviderScalingConfig: Schema.optionalKey(
      optionalRestJsonMember(CapacityProviderScalingConfig),
    ),
    KmsKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_23,
        ),
      ),
    ),
    LastModified: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(100),
          schemaPattern_31,
        ),
      ),
    ),
    PropagateTags: Schema.optionalKey(optionalRestJsonMember(PropagateTags)),
    TelemetryConfig: Schema.optionalKey(
      optionalRestJsonMember(CapacityProviderTelemetryConfig),
    ),
  }).annotate({ identifier: "CapacityProvider" }),
);

export type CapacityProvider = typeof CapacityProvider.Type;

export const CreateFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      schemaPattern_16,
    ),
    Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
    Role: Schema.String.check(
      Schema.isMinCodePoints(0),
      Schema.isMaxCodePoints(10000),
      schemaPattern_27,
    ),
    Handler: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(128),
          schemaPattern_8,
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
          schemaPattern_23,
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
            schemaPattern_28,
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
          schemaPattern_29,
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
            schemaPattern_6,
          ),
        ),
      ),
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_30,
          ),
        ),
      ),
      Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
      Role: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_27,
          ),
        ),
      ),
      Handler: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(128),
            schemaPattern_8,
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
            schemaPattern_31,
          ),
        ),
      ),
      CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Version: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1024),
            schemaPattern_20,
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
            schemaPattern_23,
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
            schemaPattern_19,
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
            schemaPattern_9,
          ),
        ),
      ),
      SigningJobArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_9,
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
        schemaPattern_16,
      ),
      Role: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_27,
          ),
        ),
      ),
      Handler: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(128),
            schemaPattern_8,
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
            schemaPattern_23,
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
              schemaPattern_28,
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
          schemaPattern_6,
        ),
      ),
    ),
    FunctionArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_30,
        ),
      ),
    ),
    Runtime: Schema.optionalKey(optionalRestJsonMember(Runtime)),
    Role: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_27,
        ),
      ),
    ),
    Handler: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(128),
          schemaPattern_8,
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
          schemaPattern_31,
        ),
      ),
    ),
    CodeSha256: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Version: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
          schemaPattern_20,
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
          schemaPattern_23,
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
          schemaPattern_19,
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
          schemaPattern_9,
        ),
      ),
    ),
    SigningJobArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(10000),
          schemaPattern_9,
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

export const AmazonManagedKafkaEventSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConsumerGroupId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(200),
            schemaPattern_55,
          ),
        ),
      ),
      SchemaRegistryConfig: Schema.optionalKey(
        optionalRestJsonMember(KafkaSchemaRegistryConfig),
      ),
    }).annotate({ identifier: "AmazonManagedKafkaEventSourceConfig" }),
  );

export type AmazonManagedKafkaEventSourceConfig =
  typeof AmazonManagedKafkaEventSourceConfig.Type;

export const SelfManagedKafkaEventSourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConsumerGroupId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(200),
            schemaPattern_55,
          ),
        ),
      ),
      SchemaRegistryConfig: Schema.optionalKey(
        optionalRestJsonMember(KafkaSchemaRegistryConfig),
      ),
      ConsumptionMode: Schema.optionalKey(
        optionalRestJsonMember(KafkaEventSourceMappingConsumptionMode),
      ),
    }).annotate({ identifier: "SelfManagedKafkaEventSourceConfig" }),
  );

export type SelfManagedKafkaEventSourceConfig =
  typeof SelfManagedKafkaEventSourceConfig.Type;

export const CheckpointDurableExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CheckpointToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
            schemaPattern_14,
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
    Schema.Struct({
      Events: Schema.Array(Event),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetDurableExecutionHistoryResponseContent =
  typeof GetDurableExecutionHistoryResponseContent.Type;

export const CreateCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      CapacityProviders: Schema.Array(CapacityProvider).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(50),
      ),
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListCapacityProvidersResponseContent =
  typeof ListCapacityProvidersResponseContent.Type;

export const UpdateCapacityProviderResponseContent =
  CreateCapacityProviderResponseContent;

export type UpdateCapacityProviderResponseContent =
  typeof UpdateCapacityProviderResponseContent.Type;

export const GetFunctionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Configuration: Schema.optionalKey(
      optionalRestJsonMember(FunctionConfiguration),
    ),
    Code: Schema.optionalKey(optionalRestJsonMember(FunctionCodeLocation)),
    Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    TagsError: Schema.optionalKey(optionalRestJsonMember(TagsError)),
    Concurrency: Schema.optionalKey(optionalRestJsonMember(Concurrency)),
  }),
);

export type GetFunctionResponseContent = typeof GetFunctionResponseContent.Type;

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

export const ListVersionsByFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Versions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(FunctionConfiguration)),
      ),
    }),
  );

export type ListVersionsByFunctionResponseContent =
  typeof ListVersionsByFunctionResponseContent.Type;

export const CreateEventSourceMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventSourceArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FunctionName: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      BatchSize: Schema.optionalKey(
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
      FilterCriteria: Schema.optionalKey(
        optionalRestJsonMember(FilterCriteria),
      ),
      KMSKeyArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_23,
          ),
        ),
      ),
      MetricsConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: Schema.optionalKey(optionalRestJsonMember(ScalingConfig)),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      StartingPosition: Schema.optionalKey(
        optionalRestJsonMember(EventSourcePosition),
      ),
      StartingPositionTimestamp: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      DestinationConfig: Schema.optionalKey(
        optionalRestJsonMember(DestinationConfig),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      Tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
      TumblingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      Topics: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(249),
              schemaPattern_24,
            ),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
        ),
      ),
      Queues: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1000),
              schemaPattern_25,
            ),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
        ),
      ),
      SourceAccessConfigurations: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(SourceAccessConfiguration).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(23),
          ),
        ),
      ),
      SelfManagedEventSource: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedEventSource),
      ),
      FunctionResponseTypes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(FunctionResponseType).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      ProvisionedPollerConfig: Schema.optionalKey(
        optionalRestJsonMember(ProvisionedPollerConfig),
      ),
    }),
);

export type CreateEventSourceMappingRequest =
  typeof CreateEventSourceMappingRequest.Type;

export const CreateEventSourceMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UUID: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(36),
            Schema.isMaxCodePoints(36),
          ),
        ),
      ),
      StartingPosition: Schema.optionalKey(
        optionalRestJsonMember(EventSourcePosition),
      ),
      StartingPositionTimestamp: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      BatchSize: Schema.optionalKey(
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
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      EventSourceArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FilterCriteria: Schema.optionalKey(
        optionalRestJsonMember(FilterCriteria),
      ),
      FilterCriteriaError: Schema.optionalKey(
        optionalRestJsonMember(FilterCriteriaError),
      ),
      KMSKeyArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_23,
          ),
        ),
      ),
      MetricsConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: Schema.optionalKey(optionalRestJsonMember(ScalingConfig)),
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_19,
          ),
        ),
      ),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      LastProcessingResult: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      State: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      StateTransitionReason: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      DestinationConfig: Schema.optionalKey(
        optionalRestJsonMember(DestinationConfig),
      ),
      Topics: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(249),
              schemaPattern_24,
            ),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
        ),
      ),
      Queues: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1000),
              schemaPattern_25,
            ),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
        ),
      ),
      SourceAccessConfigurations: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(SourceAccessConfiguration).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(23),
          ),
        ),
      ),
      SelfManagedEventSource: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedEventSource),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      TumblingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      FunctionResponseTypes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(FunctionResponseType).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      EventSourceMappingArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(85),
            Schema.isMaxCodePoints(120),
            schemaPattern_26,
          ),
        ),
      ),
      ProvisionedPollerConfig: Schema.optionalKey(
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
    Schema.Struct({
      UUID: Schema.String.check(
        Schema.isMinCodePoints(36),
        Schema.isMaxCodePoints(36),
      ),
      FunctionName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      Enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      BatchSize: Schema.optionalKey(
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
      FilterCriteria: Schema.optionalKey(
        optionalRestJsonMember(FilterCriteria),
      ),
      KMSKeyArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_23,
          ),
        ),
      ),
      MetricsConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: Schema.optionalKey(optionalRestJsonMember(ScalingConfig)),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      DestinationConfig: Schema.optionalKey(
        optionalRestJsonMember(DestinationConfig),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      TumblingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      SourceAccessConfigurations: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(SourceAccessConfiguration).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(23),
          ),
        ),
      ),
      FunctionResponseTypes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(FunctionResponseType).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      ProvisionedPollerConfig: Schema.optionalKey(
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
    Schema.Struct({
      UUID: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(36),
            Schema.isMaxCodePoints(36),
          ),
        ),
      ),
      StartingPosition: Schema.optionalKey(
        optionalRestJsonMember(EventSourcePosition),
      ),
      StartingPositionTimestamp: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      BatchSize: Schema.optionalKey(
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
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      EventSourceArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_9,
          ),
        ),
      ),
      FilterCriteria: Schema.optionalKey(
        optionalRestJsonMember(FilterCriteria),
      ),
      FilterCriteriaError: Schema.optionalKey(
        optionalRestJsonMember(FilterCriteriaError),
      ),
      KMSKeyArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_23,
          ),
        ),
      ),
      MetricsConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingMetricsConfig),
      ),
      LoggingConfig: Schema.optionalKey(
        optionalRestJsonMember(EventSourceMappingLoggingConfig),
      ),
      ScalingConfig: Schema.optionalKey(optionalRestJsonMember(ScalingConfig)),
      FunctionArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(10000),
            schemaPattern_19,
          ),
        ),
      ),
      LastModified: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      ),
      LastProcessingResult: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      State: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      StateTransitionReason: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      DestinationConfig: Schema.optionalKey(
        optionalRestJsonMember(DestinationConfig),
      ),
      Topics: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(249),
              schemaPattern_24,
            ),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
        ),
      ),
      Queues: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1000),
              schemaPattern_25,
            ),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
        ),
      ),
      SourceAccessConfigurations: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(SourceAccessConfiguration).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(23),
          ),
        ),
      ),
      SelfManagedEventSource: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedEventSource),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      BisectBatchOnFunctionError: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      TumblingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      FunctionResponseTypes: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(FunctionResponseType).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(1),
          ),
        ),
      ),
      AmazonManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(AmazonManagedKafkaEventSourceConfig),
      ),
      SelfManagedKafkaEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaEventSourceConfig),
      ),
      DocumentDBEventSourceConfig: Schema.optionalKey(
        optionalRestJsonMember(DocumentDBEventSourceConfig),
      ),
      EventSourceMappingArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(85),
            Schema.isMaxCodePoints(120),
            schemaPattern_26,
          ),
        ),
      ),
      ProvisionedPollerConfig: Schema.optionalKey(
        optionalRestJsonMember(ProvisionedPollerConfig),
      ),
    }).annotate({ identifier: "EventSourceMappingConfiguration" }),
);

export type EventSourceMappingConfiguration =
  typeof EventSourceMappingConfiguration.Type;

export const ListEventSourceMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      EventSourceMappings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(EventSourceMappingConfiguration)),
      ),
    }),
  );

export type ListEventSourceMappingsResponseContent =
  typeof ListEventSourceMappingsResponseContent.Type;
