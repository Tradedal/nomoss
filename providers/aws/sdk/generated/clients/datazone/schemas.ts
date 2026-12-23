// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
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
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/]{10}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w -]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9_\\-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\.)[\\w\\.]*\\w$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\.]*", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:iam::\\d{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)*\\/[a-zA-Z0-9+=,.@_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{0,36}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z]{4,10}-\\d$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(amazon.datazone.)?(?![0-9_])\\w+$|^_\\w*[a-zA-Z0-9]\\w*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  ]+)",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/._-]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):iam::\\d{12}:(role|role\\/service-role)\\/[\\w+=,.@-]*$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|^[a-zA-Z_0-9+=,.@-]+$|^arn:aws:iam::\\d{12}:.+$)",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{14}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:iam::(aws|\\d{12}):policy\\/[\\w+=,.@-]*$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:iam::\\d{12}:(role|user)(\\/[\\w+=,.@-]*)*\\/[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w \\.:/=+@-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?![0-9_])\\w+$|^_\\w*[a-zA-Z0-9]\\w*$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:iam::\\d{12}:(role|role\\/service-role)\\/[\\w+=,.@-]*$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w][\\w\\.\\-_]*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "cron\\((\\b[0-5]?[0-9]\\b) (\\b2[0-3]\\b|\\b[0-1]?[0-9]\\b) ([-?*,/\\dLW]){1,83} ([-*,/\\d]|[a-zA-Z]{3}){1,23} ([-?#*,/\\dL]|[a-zA-Z]{3}){1,13} ([^\\)]+)\\)",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w \\.:/=+@-]*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(ml|sc)\\.[a-z][0-9]+[a-z]*\\.[a-z0-9]+$", "u"),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/.+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov):lambda:(?:[a-z]{2}(?:-gov)?-[a-z]+-\\d{1,}):(\\d{12}):function:[a-zA-Z0-9-_]+(?::[a-zA-Z0-9-_]+)?(?:\\$[\\w-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(cn|us-gov|iso(-[bef])?))?:(elasticmapreduce|emr-serverless|emr-containers):.*",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_$]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:[a-z0-9\\-]+:[a-z0-9\\-]*:[0-9]*:.*",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[a-z0-9]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-z0-9]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[a-z0-9]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:(codeconnections|codestar-connections):[a-z0-9\\-]+:\\d{12}:connection\\/[a-f0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9._\\-]+(\\/[a-zA-Z0-9._\\-]+)+$", "u"),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._\\-/]+$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:iam::\\d{12}:(role|role\\/service-role)\\/[\\w+=,.@-]{1,128}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]", "u"),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:secretsmanager:[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]:\\d{12}:secret:.*$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0020-\\uD7FF\\uE000-\\uFFFF\\t]*$", "u"),
  ),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0020-\\uD7FF\\uE000-\\uFFFF\\r\\n\\t]*$", "u"),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^cron\\((\\b[0-5]?[0-9]\\b) ([*]|\\b2[0-3]\\b|\\b[0-1]?[0-9]\\b) ([-?*,/\\dLW]){1,83} ([-*,/\\d]|[a-zA-Z]{3}){1,23} ([-?#*,/\\dL]|[a-zA-Z]{3}){1,13} ([^\\)]+)\\)$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(cn|us-gov|iso(-[bef])?))?:secretsmanager:.*$",
      "u",
    ),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:sagemaker:[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]:\\d{12}:[\\w+=,.@-]{1,128}\\/[\\w+=,.@-]{1,256}$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^$|arn:aws[a-z0-9-]*:kms:.*$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^cron\\((\\b[0-5]?[0-9]\\b) (\\b2[0-3]\\b|\\b[0-1]?[0-9]\\b) ([-?*,/\\dLW]){1,83} ([-*,/\\d]|[a-zA-Z]{3}){1,23} ([-?#*,/\\dL]|[a-zA-Z]{3}){1,13} ([^\\)]+)\\)$",
      "u",
    ),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(https?):\\/\\/[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z].[a-z0-9\\-]*$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]*$", "u")),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_=]+)\\.([a-zA-Z0-9_=]+)\\.([a-zA-Z0-9_\\-\\+\\/=]*)$",
      "u",
    ),
  ),
);

export const AcceptPredictionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      assetId: Schema_String.check(schemaPattern_2),
      revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type AcceptPredictionsResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const AddPolicyGrantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      grantId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
);

export type AddPolicyGrantResponseContent = {
  readonly grantId?: typeof Schema_String.Type;
};

export const AssociateEnvironmentRoleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      environmentRoleArn: Schema_String,
    }),
);

export type AssociateEnvironmentRoleInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly environmentRoleArn: typeof Schema_String.Type;
};

export const CancelMetadataGenerationRunInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
    }),
  );

export type CancelMetadataGenerationRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const CancelSubscriptionInput = CancelMetadataGenerationRunInput;

export type CancelSubscriptionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const CreateDesignationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    policy: Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
    deletionProtection: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }),
);

export type CreateDesignationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
};

export const CreateDomainUnitInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    parentDomainUnitIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateDomainUnitInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parentDomainUnitIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateFormTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_14,
      ),
      revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      owningProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      originDomainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      originProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
);

export type CreateFormTypeResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly originDomainId?: typeof Schema_String.Type;
  readonly originProjectId?: typeof Schema_String.Type;
};

export const CreateGroupProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    groupIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    rolePrincipalArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateGroupProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly groupIdentifier?: typeof Schema_String.Type;
  readonly rolePrincipalArn?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteAccountPoolInput = CancelMetadataGenerationRunInput;

export type DeleteAccountPoolInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteAssetInput = CancelMetadataGenerationRunInput;

export type DeleteAssetInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteAssetFilterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    assetIdentifier: Schema_String.check(schemaPattern_2),
    identifier: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteAssetFilterInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly assetIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteAssetTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(513),
      schemaPattern_7,
    ),
  }),
);

export type DeleteAssetTypeInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteConnectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(isMaxCodePoints(128)),
  }),
);

export type DeleteConnectionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteConnectionResponseContent = {
  readonly status?: typeof Schema_String.Type;
};

export const DeleteDataExportConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteDataExportConfigurationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
};

export const DeleteDataProductInput = CancelMetadataGenerationRunInput;

export type DeleteDataProductInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteDataSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    retainPermissionsOnRevokeFailure: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type DeleteDataSourceInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly retainPermissionsOnRevokeFailure?: typeof Schema_Boolean.Type;
};

export const DeleteDesignationInput = CancelMetadataGenerationRunInput;

export type DeleteDesignationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    skipDeletionCheck: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cascadeDelete: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteDomainInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly skipDeletionCheck?: typeof Schema_Boolean.Type;
  readonly cascadeDelete?: typeof Schema_Boolean.Type;
};

export const DeleteDomainUnitInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
  }),
);

export type DeleteDomainUnitInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteEnvironmentInput = CancelMetadataGenerationRunInput;

export type DeleteEnvironmentInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteEnvironmentActionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      identifier: Schema_String,
    }),
);

export type DeleteEnvironmentActionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteEnvironmentBlueprintInput = CancelMetadataGenerationRunInput;

export type DeleteEnvironmentBlueprintInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteEnvironmentBlueprintConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentBlueprintIdentifier: Schema_String.check(schemaPattern_2),
    }),
  );

export type DeleteEnvironmentBlueprintConfigurationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentBlueprintIdentifier: typeof Schema_String.Type;
};

export const DeleteEnvironmentProfileInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_11),
    }),
);

export type DeleteEnvironmentProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteFormTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    formTypeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(385),
      schemaPattern_7,
    ),
  }),
);

export type DeleteFormTypeInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly formTypeIdentifier: typeof Schema_String.Type;
};

export const DeleteGlossaryInput = CancelMetadataGenerationRunInput;

export type DeleteGlossaryInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteGlossaryTermInput = CancelMetadataGenerationRunInput;

export type DeleteGlossaryTermInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteLineageEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_21),
  }),
);

export type DeleteLineageEventInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteListingInput = CancelMetadataGenerationRunInput;

export type DeleteListingInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteNotebookInput = CancelMetadataGenerationRunInput;

export type DeleteNotebookInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    skipDeletionCheck: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteProjectInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly skipDeletionCheck?: typeof Schema_Boolean.Type;
};

export const DeleteProjectProfileInput = CancelMetadataGenerationRunInput;

export type DeleteProjectProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteRuleInput = CancelMetadataGenerationRunInput;

export type DeleteRuleInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteSubscriptionGrantInput = CancelMetadataGenerationRunInput;

export type DeleteSubscriptionGrantInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteSubscriptionRequestInput = CancelMetadataGenerationRunInput;

export type DeleteSubscriptionRequestInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteSubscriptionTargetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      identifier: Schema_String.check(schemaPattern_2),
    }),
);

export type DeleteSubscriptionTargetInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const DisassociateEnvironmentRoleInput = AssociateEnvironmentRoleInput;

export type DisassociateEnvironmentRoleInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly environmentRoleArn: typeof Schema_String.Type;
};

export const GetAccountPoolInput = CancelMetadataGenerationRunInput;

export type GetAccountPoolInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetAssetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type GetAssetInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
};

export const GetAssetFilterInput = DeleteAssetFilterInput;

export type GetAssetFilterInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly assetIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetAssetTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(513),
      schemaPattern_7,
    ),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type GetAssetTypeInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
};

export const GetConnectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(isMaxCodePoints(128)),
    withSecret: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetConnectionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly withSecret?: typeof Schema_Boolean.Type;
};

export const GetDataExportConfigurationInput =
  DeleteDataExportConfigurationInput;

export type GetDataExportConfigurationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
};

export const GetDataProductInput = GetAssetInput;

export type GetDataProductInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
};

export const GetDataSourceInput = CancelMetadataGenerationRunInput;

export type GetDataSourceInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetDataSourceRunInput = CancelMetadataGenerationRunInput;

export type GetDataSourceRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetDesignationInput = CancelMetadataGenerationRunInput;

export type GetDesignationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern),
  }),
);

export type GetDomainInput = {
  readonly identifier: typeof Schema_String.Type;
};

export const GetDomainUnitInput = DeleteDomainUnitInput;

export type GetDomainUnitInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetEnvironmentInput = CancelMetadataGenerationRunInput;

export type GetEnvironmentInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetEnvironmentActionInput = DeleteEnvironmentActionInput;

export type GetEnvironmentActionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetEnvironmentBlueprintInput = CancelMetadataGenerationRunInput;

export type GetEnvironmentBlueprintInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetEnvironmentBlueprintConfigurationInput =
  DeleteEnvironmentBlueprintConfigurationInput;

export type GetEnvironmentBlueprintConfigurationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentBlueprintIdentifier: typeof Schema_String.Type;
};

export const GetEnvironmentCredentialsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
    }),
);

export type GetEnvironmentCredentialsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
};

export const GetEnvironmentCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accessKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
      secretAccessKey: optionalKey(optionalRestJsonMember(Schema_String)),
      sessionToken: optionalKey(optionalRestJsonMember(Schema_String)),
      expiration: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ format: "password" }),
  );

export type GetEnvironmentCredentialsResponseContent = {
  readonly accessKeyId?: typeof Schema_String.Type;
  readonly secretAccessKey?: typeof Schema_String.Type;
  readonly sessionToken?: typeof Schema_String.Type;
  readonly expiration?: typeof Schema_String.Type;
};

export const GetEnvironmentProfileInput = DeleteEnvironmentProfileInput;

export type GetEnvironmentProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetFormTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    formTypeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(385),
      schemaPattern_7,
    ),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type GetFormTypeInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly formTypeIdentifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
};

export const GetGlossaryInput = CancelMetadataGenerationRunInput;

export type GetGlossaryInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetGlossaryTermInput = CancelMetadataGenerationRunInput;

export type GetGlossaryTermInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetGroupProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    groupIdentifier: Schema_String.check(schemaPattern_15),
  }),
);

export type GetGroupProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly groupIdentifier: typeof Schema_String.Type;
};

export const GetIamPortalLoginUrlInput = DeleteDataExportConfigurationInput;

export type GetIamPortalLoginUrlInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
};

export const GetIamPortalLoginUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authCodeUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      userProfileId: Schema_String,
    }),
  );

export type GetIamPortalLoginUrlResponseContent = {
  readonly authCodeUrl?: typeof Schema_String.Type;
  readonly userProfileId: typeof Schema_String.Type;
};

export const GetJobRunInput = CancelMetadataGenerationRunInput;

export type GetJobRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetLineageEventInput = DeleteLineageEventInput;

export type GetLineageEventInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetLineageNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(2086)),
    eventTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetLineageNodeInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly eventTimestamp?: typeof Schema_Number.Type;
};

export const GetListingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    listingRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "latest" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
  }),
);

export type GetListingInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly listingRevision?: typeof Schema_String.Type;
};

export const GetNotebookInput = CancelMetadataGenerationRunInput;

export type GetNotebookInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetNotebookExportInput = CancelMetadataGenerationRunInput;

export type GetNotebookExportInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetNotebookRunInput = CancelMetadataGenerationRunInput;

export type GetNotebookRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetProjectInput = CancelMetadataGenerationRunInput;

export type GetProjectInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetProjectProfileInput = CancelMetadataGenerationRunInput;

export type GetProjectProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetRuleInput = GetAssetInput;

export type GetRuleInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
};

export const GetSubscriptionInput = CancelMetadataGenerationRunInput;

export type GetSubscriptionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetSubscriptionGrantInput = CancelMetadataGenerationRunInput;

export type GetSubscriptionGrantInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetSubscriptionRequestDetailsInput =
  CancelMetadataGenerationRunInput;

export type GetSubscriptionRequestDetailsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const GetSubscriptionTargetInput = DeleteSubscriptionTargetInput;

export type GetSubscriptionTargetInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
};

export const ListAccountsInAccountPoolInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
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

export type ListAccountsInAccountPoolInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAssetRevisionsInput = ListAccountsInAccountPoolInput;

export type ListAssetRevisionsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDataProductRevisionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListDataProductRevisionsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDesignationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListDesignationsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDomainUnitsForParentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      parentDomainUnitIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListDomainUnitsForParentInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly parentDomainUnitIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEnvironmentActionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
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

export type ListEnvironmentActionsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListEnvironmentBlueprintConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListEnvironmentBlueprintConfigurationsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEnvironmentBlueprintsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      managed: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type ListEnvironmentBlueprintsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly managed?: typeof Schema_Boolean.Type;
};

export const ListEnvironmentProfilesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      awsAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      awsAccountRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      environmentBlueprintIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      projectIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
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

export type ListEnvironmentProfilesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly environmentBlueprintIdentifier?: typeof Schema_String.Type;
  readonly projectIdentifier?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListProjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    userIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    groupIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    projectCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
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

export type ListProjectsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly userIdentifier?: typeof Schema_String.Type;
  readonly groupIdentifier?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly projectCategory?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const PostLineageEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    event: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type PostLineageEventInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly event: typeof Schema_Uint8Array.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const PostLineageEventResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type PostLineageEventResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly domainId?: typeof Schema_String.Type;
};

export const RejectPredictionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      assetId: Schema_String.check(schemaPattern_2),
      assetRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type RejectPredictionsResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly assetRevision: typeof Schema_String.Type;
};

export const RejectSubscriptionRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      decisionComment: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type RejectSubscriptionRequestInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
};

export const RevokeSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    retainPermissions: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type RevokeSubscriptionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly retainPermissions?: typeof Schema_Boolean.Type;
};

export const StartDataSourceRunInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    dataSourceIdentifier: Schema_String.check(schemaPattern_2),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type StartDataSourceRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly dataSourceIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StopNotebookRunInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StopNotebookRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_25,
      ),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAssetOwnerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    targetProjectIdentifier: Schema_String.check(schemaPattern_2),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateAssetOwnerInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly targetProjectIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateDesignationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    policy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
      ),
    ),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateDesignationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly policy?: typeof Schema_String.Type;
  readonly deletionProtection?: typeof Schema_Boolean.Type;
};

export const UpdateDomainUnitInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateDomainUnitInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const UpdateRootDomainUnitOwnerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      currentOwner: Schema_String.check(schemaPattern_20),
      newOwner: Schema_String,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateRootDomainUnitOwnerInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly currentOwner: typeof Schema_String.Type;
  readonly newOwner: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateSubscriptionRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      requestReason: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
    }),
);

export type UpdateSubscriptionRequestInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly requestReason: typeof Schema_String.Type;
};

export const AcceptChoice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    predictionTarget: Schema_String,
    predictionChoice: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    editedValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(5000),
        ),
      ),
    ),
  }).annotate({ identifier: "AcceptChoice" }),
);

export type AcceptChoice = {
  readonly predictionTarget: typeof Schema_String.Type;
  readonly predictionChoice?: typeof Schema_Number.Type;
  readonly editedValue?: typeof Schema_String.Type;
};

export const AcceptedAssetScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetId: Schema_String.check(schemaPattern_2),
    filterIds: Schema_Array(Schema_String.check(schemaPattern_2)),
  }).annotate({ identifier: "AcceptedAssetScope" }),
);

export type AcceptedAssetScope = {
  readonly assetId: typeof Schema_String.Type;
  readonly filterIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const SubscriptionRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionRequestStatus" }),
);

export type SubscriptionRequestStatus = typeof Schema_String.Type;

export const FormOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    formName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_26,
    ),
    typeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_14,
        ),
      ),
    ),
    typeRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    content: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FormOutput" }),
);

export type FormOutput = {
  readonly formName: typeof Schema_String.Type;
  readonly typeName?: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly content?: typeof Schema_String.Type;
};

export const SubscribedLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_12),
    region: Schema_String.check(schemaPattern_13),
  }).annotate({ identifier: "SubscribedLocation" }),
);

export type SubscribedLocation = {
  readonly accountId: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
};

export const DataZoneEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataZoneEntityType" }),
);

export type DataZoneEntityType = typeof Schema_String.Type;

export const TargetEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetEntityType" }),
);

export type TargetEntityType = typeof Schema_String.Type;

export const ManagedPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManagedPolicyType" }),
);

export type ManagedPolicyType = typeof Schema_String.Type;

export const GovernedEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GovernedEntityType" }),
);

export type GovernedEntityType = typeof Schema_String.Type;

export const AttributeEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeEntityType" }),
);

export type AttributeEntityType = typeof Schema_String.Type;

export const AttributeError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "AttributeError" }),
);

export type AttributeError = {
  readonly attributeIdentifier: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const BatchPutAttributeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "BatchPutAttributeOutput" }),
);

export type BatchPutAttributeOutput = {
  readonly attributeIdentifier: typeof Schema_String.Type;
};

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionStatus" }),
);

export type SubscriptionStatus = typeof Schema_String.Type;

export const ResolutionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolutionStrategy" }),
);

export type ResolutionStrategy = typeof Schema_String.Type;

export const FormInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    formName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_26,
    ),
    typeIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(385),
          schemaPattern_7,
        ),
      ),
    ),
    typeRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_27,
        ),
      ),
    ),
    content: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(300000))),
    ),
  }).annotate({ identifier: "FormInput", format: "password" }),
);

export type FormInput = {
  readonly formName: typeof Schema_String.Type;
  readonly typeIdentifier?: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly content?: typeof Schema_String.Type;
};

export const TimeSeriesDataPointSummaryFormOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      formName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      typeIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(385),
        schemaPattern_7,
      ),
      typeRevision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      contentSummary: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(20000))),
      ),
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }).annotate({ identifier: "TimeSeriesDataPointSummaryFormOutput" }),
  );

export type TimeSeriesDataPointSummaryFormOutput = {
  readonly formName: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_Number.Type;
  readonly contentSummary?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
};

export const FilterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterStatus" }),
);

export type FilterStatus = typeof Schema_String.Type;

export const AwsLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
    awsAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    awsRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    iamConnectionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(128))),
    ),
  }).annotate({ identifier: "AwsLocation" }),
);

export type AwsLocation = {
  readonly accessRole?: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsRegion?: typeof Schema_String.Type;
  readonly iamConnectionId?: typeof Schema_String.Type;
};

export const ConnectionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionScope" }),
);

export type ConnectionScope = typeof Schema_String.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof Schema_String.Type;

export const DataProductStatus: Codec<DataProductStatus> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DataProductStatus" }),
  );

export type DataProductStatus = typeof Schema_String.Type;

export const RecommendationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enableBusinessNameGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "RecommendationConfiguration" }),
);

export type RecommendationConfiguration = {
  readonly enableBusinessNameGeneration?: typeof Schema_Boolean.Type;
};

export const EnableSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnableSetting" }),
);

export type EnableSetting = typeof Schema_String.Type;

export const DataSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceStatus" }),
);

export type DataSourceStatus = typeof Schema_String.Type;

export const DataSourceRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceRunStatus" }),
);

export type DataSourceRunStatus = typeof Schema_String.Type;

export const DesignationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DesignationType" }),
);

export type DesignationType = typeof Schema_String.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMaxCodePoints(256), schemaPattern_32),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_25,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DomainVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainVersion" }),
);

export type DomainVersion = typeof Schema_String.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof Schema_String.Type;

export const EnvironmentParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EnvironmentParameter" }),
);

export type EnvironmentParameter = {
  readonly name?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    provider: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_String,
    type: Schema_String,
  }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly provider?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
};

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof Schema_String.Type;

export const CustomParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyName: Schema_String.check(schemaPattern_33),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    fieldType: Schema_String,
    defaultValue: optionalKey(optionalRestJsonMember(Schema_String)),
    isEditable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isOptional: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isUpdateSupported: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CustomParameter" }),
);

export type CustomParameter = {
  readonly keyName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly fieldType: typeof Schema_String.Type;
  readonly defaultValue?: typeof Schema_String.Type;
  readonly isEditable?: typeof Schema_Boolean.Type;
  readonly isOptional?: typeof Schema_Boolean.Type;
  readonly isUpdateSupported?: typeof Schema_Boolean.Type;
};

export const DeploymentProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTimeoutMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(225).annotate({
            expected: "a value less than or equal to 225",
          }),
        ),
      ),
    ),
    endTimeoutMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(225).annotate({
            expected: "a value less than or equal to 225",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DeploymentProperties" }),
);

export type DeploymentProperties = {
  readonly startTimeoutMinutes?: typeof Schema_Number.Type;
  readonly endTimeoutMinutes?: typeof Schema_Number.Type;
};

export const BlueprintCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlueprintCategory" }),
);

export type BlueprintCategory = typeof Schema_String.Type;

export const Model = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        smithy: Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
      }).annotate({ title: "smithy" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Model", format: "password" }),
);

export type Model = {
  readonly smithy: typeof Schema_String.Type;
};

export const FormTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FormTypeStatus" }),
);

export type FormTypeStatus = typeof Schema_String.Type;

export const GlossaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GlossaryStatus" }),
);

export type GlossaryStatus = typeof Schema_String.Type;

export const GlossaryUsageRestriction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GlossaryUsageRestriction" }),
);

export type GlossaryUsageRestriction = typeof Schema_String.Type;

export const GlossaryTermStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GlossaryTermStatus" }),
);

export type GlossaryTermStatus = typeof Schema_String.Type;

export const TermRelations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isA: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    classifies: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "TermRelations" }),
);

export type TermRelations = {
  readonly isA?: ReadonlyArray<typeof Schema_String.Type>;
  readonly classifies?: ReadonlyArray<typeof Schema_String.Type>;
};

export const GroupProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupProfileStatus" }),
);

export type GroupProfileStatus = typeof Schema_String.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof Schema_String.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeAction" }),
);

export type ChangeAction = typeof Schema_String.Type;

export const ListingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListingStatus" }),
);

export type ListingStatus = typeof Schema_String.Type;

export const NotebookType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotebookType" }),
);

export type NotebookType = typeof Schema_String.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(isMaxCodePoints(1024)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(Schema_String.check(isMaxCodePoints(128))).annotate({
      identifier: "Metadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMaxCodePoints(1024)))
    .annotate({ format: "password" })
    .check(
      isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      isPropertyNames(Schema_String.check(isMaxCodePoints(128))).annotate({
        identifier: "Parameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Parameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CellInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CellInformation" }),
);

export type CellInformation = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const NotebookStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotebookStatus" }),
);

export type NotebookStatus = typeof Schema_String.Type;

export const NotebookError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.check(isMaxCodePoints(256)),
  }).annotate({ identifier: "NotebookError" }),
);

export type NotebookError = {
  readonly message: typeof Schema_String.Type;
};

export const GitMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(40),
      schemaPattern_27,
    ),
    repository: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(512),
    ),
    branch: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    commitHash: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_34,
    ),
    fileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    committedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    commitMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "GitMetadata" }),
);

export type GitMetadata = {
  readonly connectionId: typeof Schema_String.Type;
  readonly repository: typeof Schema_String.Type;
  readonly branch: typeof Schema_String.Type;
  readonly commitHash: typeof Schema_String.Type;
  readonly fileName?: typeof Schema_String.Type;
  readonly committedAt?: typeof Schema_Number.Type;
  readonly commitMessage?: typeof Schema_String.Type;
};

export const ProjectStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProjectStatus" }),
);

export type ProjectStatus = typeof Schema_String.Type;

export const ProjectDeletionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProjectDeletionError" }),
);

export type ProjectDeletionError = {
  readonly code?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        userIdentifier: Schema_String,
      }).annotate({ title: "userIdentifier" }),
      Struct({
        groupIdentifier: Schema_String,
      }).annotate({ title: "groupIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Member" }),
);

export type Member =
  | {
      readonly userIdentifier: typeof Schema_String.Type;
    }
  | {
      readonly groupIdentifier: typeof Schema_String.Type;
    };

export const UserDesignation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserDesignation" }),
);

export type UserDesignation = typeof Schema_String.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const ResourceTagParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_25,
    ),
    value: Schema_String.check(isMaxCodePoints(256), schemaPattern_32),
    isValueEditable: Schema_Boolean,
  }).annotate({ identifier: "ResourceTagParameter" }),
);

export type ResourceTagParameter = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
  readonly isValueEditable: typeof Schema_Boolean.Type;
};

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleAction" }),
);

export type RuleAction = typeof Schema_String.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof Schema_String.Type;

export const RuleTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleTargetType" }),
);

export type RuleTargetType = typeof Schema_String.Type;

export const AssetTargetNameMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetId: Schema_String.check(schemaPattern_2),
    targetName: Schema_String,
  }).annotate({ identifier: "AssetTargetNameMap" }),
);

export type AssetTargetNameMap = {
  readonly assetId: typeof Schema_String.Type;
  readonly targetName: typeof Schema_String.Type;
};

export const SubscriptionGrantOverallStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SubscriptionGrantOverallStatus" }),
);

export type SubscriptionGrantOverallStatus = typeof Schema_String.Type;

export const SubscribedListingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_2),
  }).annotate({ identifier: "SubscribedListingInput" }),
);

export type SubscribedListingInput = {
  readonly identifier: typeof Schema_String.Type;
};

export const SubscriptionTargetForm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    formName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_26,
    ),
    content: Schema_String,
  }).annotate({ identifier: "SubscriptionTargetForm" }),
);

export type SubscriptionTargetForm = {
  readonly formName: typeof Schema_String.Type;
  readonly content: typeof Schema_String.Type;
};

export const SubscriptionGrantCreationMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SubscriptionGrantCreationMode" }),
);

export type SubscriptionGrantCreationMode = typeof Schema_String.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserType" }),
);

export type UserType = typeof Schema_String.Type;

export const UserProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserProfileType" }),
);

export type UserProfileType = typeof Schema_String.Type;

export const UserProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserProfileStatus" }),
);

export type UserProfileStatus = typeof Schema_String.Type;

export const LineageEventProcessingStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LineageEventProcessingStatus" }),
);

export type LineageEventProcessingStatus = typeof Schema_String.Type;

export const TimeSeriesEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeSeriesEntityType" }),
);

export type TimeSeriesEntityType = typeof Schema_String.Type;

export const ConnectionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
    secretAccessKey: optionalKey(optionalRestJsonMember(Schema_String)),
    sessionToken: optionalKey(optionalRestJsonMember(Schema_String)),
    expiration: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ConnectionCredentials", format: "password" }),
);

export type ConnectionCredentials = {
  readonly accessKeyId?: typeof Schema_String.Type;
  readonly secretAccessKey?: typeof Schema_String.Type;
  readonly sessionToken?: typeof Schema_String.Type;
  readonly expiration?: typeof Schema_String.Type;
};

export const ConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationStatus" }),
);

export type ConfigurationStatus = typeof Schema_String.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    sseAlgorithm: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly sseAlgorithm?: typeof Schema_String.Type;
};

export const DataSourceRunType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceRunType" }),
);

export type DataSourceRunType = typeof Schema_String.Type;

export const RunStatisticsForAssets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    added: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    updated: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    unchanged: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    skipped: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RunStatisticsForAssets" }),
);

export type RunStatisticsForAssets = {
  readonly added?: typeof Schema_Number.Type;
  readonly updated?: typeof Schema_Number.Type;
  readonly unchanged?: typeof Schema_Number.Type;
  readonly skipped?: typeof Schema_Number.Type;
  readonly failed?: typeof Schema_Number.Type;
};

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailureReason" }),
);

export type FailureReason = {
  readonly id?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const DeleteProgress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    successfullyDeletedProjectCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DeleteProgress" }),
);

export type DeleteProgress = {
  readonly successfullyDeletedProjectCount?: typeof Schema_Number.Type;
};

export const Import = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_14,
    ),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "Import" }),
);

export type Import = {
  readonly name: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
};

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof Schema_String.Type;

export const JobRunMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobRunMode" }),
);

export type JobRunMode = typeof Schema_String.Type;

export const JobRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobRunStatus" }),
);

export type JobRunStatus = typeof Schema_String.Type;

export const JobRunError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }).annotate({ identifier: "JobRunError" }),
);

export type JobRunError = {
  readonly message: typeof Schema_String.Type;
};

export const LineageNodeReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    eventTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LineageNodeReference" }),
);

export type LineageNodeReference = {
  readonly id?: typeof Schema_String.Type;
  readonly eventTimestamp?: typeof Schema_Number.Type;
};

export const MetadataGenerationRunType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetadataGenerationRunType" }),
);

export type MetadataGenerationRunType = typeof Schema_String.Type;

export const MetadataGenerationRunStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MetadataGenerationRunStatus" }),
);

export type MetadataGenerationRunStatus = typeof Schema_String.Type;

export const FileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileFormat" }),
);

export type FileFormat = typeof Schema_String.Type;

export const NotebookExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotebookExportStatus" }),
);

export type NotebookExportStatus = typeof Schema_String.Type;

export const NotebookExportError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.check(isMaxCodePoints(256)),
  }).annotate({ identifier: "NotebookExportError" }),
);

export type NotebookExportError = {
  readonly message: typeof Schema_String.Type;
};

export const NotebookRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotebookRunStatus" }),
);

export type NotebookRunStatus = typeof Schema_String.Type;

export const ComputeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_35)),
    ),
    environmentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ComputeConfig" }),
);

export type ComputeConfig = {
  readonly instanceType?: typeof Schema_String.Type;
  readonly environmentVersion?: typeof Schema_String.Type;
};

export const TimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runTimeoutInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TimeoutConfig" }),
);

export type TimeoutConfig = {
  readonly runTimeoutInMinutes?: typeof Schema_Number.Type;
};

export const StorageConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_36,
        ),
      ),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "StorageConfig" }),
);

export type StorageConfig = {
  readonly projectS3Path?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const NotebookRunError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.check(isMaxCodePoints(1024)),
  }).annotate({ identifier: "NotebookRunError" }),
);

export type NotebookRunError = {
  readonly message: typeof Schema_String.Type;
};

export const TimeSeriesDataPointFormOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      formName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      typeIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(385),
        schemaPattern_7,
      ),
      typeRevision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      content: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500000))),
      ),
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }).annotate({ identifier: "TimeSeriesDataPointFormOutput" }),
);

export type TimeSeriesDataPointFormOutput = {
  readonly formName: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_Number.Type;
  readonly content?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
};

export const SortFieldAccountPool = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortFieldAccountPool" }),
);

export type SortFieldAccountPool = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof Schema_String.Type;

export const AccountInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsAccountId: Schema_String.check(schemaPattern_12),
    supportedRegions: Schema_Array(Schema_String.check(schemaPattern_13)).check(
      isMinLength(1),
      isMaxLength(3),
    ),
    awsAccountName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountInfo" }),
);

export type AccountInfo = {
  readonly awsAccountId: typeof Schema_String.Type;
  readonly supportedRegions: ReadonlyArray<typeof Schema_String.Type>;
  readonly awsAccountName?: typeof Schema_String.Type;
};

export const AssetRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssetRevision" }),
);

export type AssetRevision = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const SortFieldConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortFieldConnection" }),
);

export type SortFieldConnection = typeof Schema_String.Type;

export const DataProductRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataProductRevision" }),
);

export type DataProductRevision = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
};

export const DataAssetActivityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataAssetActivityStatus" }),
);

export type DataAssetActivityStatus = typeof Schema_String.Type;

export const DomainUnitSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "DomainUnitSummary" }),
);

export type DomainUnitSummary = {
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const EnvironmentProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_11),
    domainId: Schema_String.check(schemaPattern),
    awsAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    awsAccountRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    createdBy: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    environmentBlueprintId: Schema_String.check(schemaPattern_2),
    projectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "EnvironmentProfileSummary" }),
);

export type EnvironmentProfileSummary = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly projectId?: typeof Schema_String.Type;
};

export const EdgeDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EdgeDirection" }),
);

export type EdgeDirection = typeof Schema_String.Type;

export const LineageNodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String.check(schemaPattern_2),
    typeName: Schema_String,
    typeRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    sourceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    eventTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LineageNodeSummary" }),
);

export type LineageNodeSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly sourceIdentifier?: typeof Schema_String.Type;
  readonly eventTimestamp?: typeof Schema_Number.Type;
};

export const SortKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortKey" }),
);

export type SortKey = typeof Schema_String.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationType" }),
);

export type NotificationType = typeof Schema_String.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof Schema_String.Type;

export const SortFieldProject = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortFieldProject" }),
);

export type SortFieldProject = typeof Schema_String.Type;

export const TimeSeriesDataPointFormInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      formName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      typeIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(385),
        schemaPattern_7,
      ),
      typeRevision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      content: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500000))),
      ),
    }).annotate({ identifier: "TimeSeriesDataPointFormInput" }),
);

export type TimeSeriesDataPointFormInput = {
  readonly formName: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_Number.Type;
  readonly content?: typeof Schema_String.Type;
};

export const GlobalParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "GlobalParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GlobalParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AdditionalAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    formNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_26,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "AdditionalAttributes" }),
);

export type AdditionalAttributes = {
  readonly formNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RejectChoice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    predictionTarget: Schema_String,
    predictionChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "RejectChoice" }),
);

export type RejectChoice = {
  readonly predictionTarget: typeof Schema_String.Type;
  readonly predictionChoices?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const InventorySearchScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InventorySearchScope" }),
);

export type InventorySearchScope = typeof Schema_String.Type;

export const SearchInItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "SearchInItem" }),
);

export type SearchInItem = {
  readonly attribute: typeof Schema_String.Type;
};

export const SearchOutputAdditionalAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SearchOutputAdditionalAttribute" }),
);

export type SearchOutputAdditionalAttribute = typeof Schema_String.Type;

export const GroupSearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupSearchType" }),
);

export type GroupSearchType = typeof Schema_String.Type;

export const AggregationListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    displayValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "AggregationListItem" }),
);

export type AggregationListItem = {
  readonly attribute: typeof Schema_String.Type;
  readonly displayValue?: typeof Schema_String.Type;
};

export const TypesSearchScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TypesSearchScope" }),
);

export type TypesSearchScope = typeof Schema_String.Type;

export const UserSearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserSearchType" }),
);

export type UserSearchType = typeof Schema_String.Type;

export const ProjectProfileAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProjectProfileAction" }),
);

export type ProjectProfileAction = typeof Schema_String.Type;

export const SubscriptionGrantStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionGrantStatus" }),
);

export type SubscriptionGrantStatus = typeof Schema_String.Type;

export const FailureCause = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailureCause" }),
);

export type FailureCause = {
  readonly message?: typeof Schema_String.Type;
};

export const AcceptRuleBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AcceptRuleBehavior" }),
);

export type AcceptRuleBehavior = typeof Schema_String.Type;

export const SubscribedProject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "SubscribedProject" }),
);

export type SubscribedProject = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const SubscribedGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "SubscribedGroup" }),
);

export type SubscribedGroup = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const SubscribedIamPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principalArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "SubscribedIamPrincipal" }),
);

export type SubscribedIamPrincipal = {
  readonly principalArn?: typeof Schema_String.Type;
};

export const OwnerUserProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userIdentifier: Schema_String.check(schemaPattern_20),
  }).annotate({ identifier: "OwnerUserProperties" }),
);

export type OwnerUserProperties = {
  readonly userIdentifier: typeof Schema_String.Type;
};

export const OwnerGroupProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupIdentifier: Schema_String.check(schemaPattern_15),
  }).annotate({ identifier: "OwnerGroupProperties" }),
);

export type OwnerGroupProperties = {
  readonly groupIdentifier: typeof Schema_String.Type;
};

export const GroupPolicyGrantPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        groupIdentifier: Schema_String.check(schemaPattern_15),
      }).annotate({ title: "groupIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GroupPolicyGrantPrincipal" }),
);

export type GroupPolicyGrantPrincipal = {
  readonly groupIdentifier: typeof Schema_String.Type;
};

export const CreateDomainUnitPolicyGrantDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "CreateDomainUnitPolicyGrantDetail" }),
  );

export type CreateDomainUnitPolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const OverrideDomainUnitOwnersPolicyGrantDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "OverrideDomainUnitOwnersPolicyGrantDetail" }),
  );

export type OverrideDomainUnitOwnersPolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const AddToProjectMemberPoolPolicyGrantDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AddToProjectMemberPoolPolicyGrantDetail" }),
  );

export type AddToProjectMemberPoolPolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const OverrideProjectOwnersPolicyGrantDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "OverrideProjectOwnersPolicyGrantDetail" }),
  );

export type OverrideProjectOwnersPolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const CreateGlossaryPolicyGrantDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "CreateGlossaryPolicyGrantDetail" }),
);

export type CreateGlossaryPolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const CreateFormTypePolicyGrantDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "CreateFormTypePolicyGrantDetail" }),
);

export type CreateFormTypePolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const CreateAssetTypePolicyGrantDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "CreateAssetTypePolicyGrantDetail" }),
  );

export type CreateAssetTypePolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const CreateProjectPolicyGrantDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "CreateProjectPolicyGrantDetail" }),
);

export type CreateProjectPolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const CreateEnvironmentProfilePolicyGrantDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }).annotate({ identifier: "CreateEnvironmentProfilePolicyGrantDetail" }),
  );

export type CreateEnvironmentProfilePolicyGrantDetail = {
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const CreateProjectFromProjectProfilePolicyGrantDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      includeChildDomainUnits: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      projectProfiles: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({
      identifier: "CreateProjectFromProjectProfilePolicyGrantDetail",
    }),
  );

export type CreateProjectFromProjectProfilePolicyGrantDetail = {
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
  readonly projectProfiles?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UseAssetTypePolicyGrantDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }).annotate({ identifier: "UseAssetTypePolicyGrantDetail" }),
);

export type UseAssetTypePolicyGrantDetail = {
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const CustomAccountPoolHandler = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lambdaFunctionArn: Schema_String.check(schemaPattern_37),
    lambdaExecutionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
  }).annotate({ identifier: "CustomAccountPoolHandler" }),
);

export type CustomAccountPoolHandler = {
  readonly lambdaFunctionArn: typeof Schema_String.Type;
  readonly lambdaExecutionRoleArn?: typeof Schema_String.Type;
};

export const BusinessNameGenerationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "BusinessNameGenerationConfiguration" }),
  );

export type BusinessNameGenerationConfiguration = {
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const ColumnFilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includedColumnNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ColumnFilterConfiguration" }),
);

export type ColumnFilterConfiguration = {
  readonly includedColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const FormEntryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    typeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(385),
      schemaPattern_7,
    ),
    typeRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    required: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FormEntryInput" }),
);

export type FormEntryInput = {
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
  readonly required?: typeof Schema_Boolean.Type;
};

export const FormEntryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    typeName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_14,
    ),
    typeRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    required: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FormEntryOutput" }),
);

export type FormEntryOutput = {
  readonly typeName: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
  readonly required?: typeof Schema_Boolean.Type;
};

export const PropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "PropertyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AthenaPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
    ),
  }).annotate({ identifier: "AthenaPropertiesInput" }),
);

export type AthenaPropertiesInput = {
  readonly workgroupName?: typeof Schema_String.Type;
};

export const HyperPodPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(isMaxCodePoints(256)),
  }).annotate({ identifier: "HyperPodPropertiesInput" }),
);

export type HyperPodPropertiesInput = {
  readonly clusterName: typeof Schema_String.Type;
};

export const IamPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    glueLineageSyncEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    roleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "IamPropertiesInput" }),
);

export type IamPropertiesInput = {
  readonly glueLineageSyncEnabled?: typeof Schema_Boolean.Type;
  readonly roleArn?: typeof Schema_String.Type;
};

export const SparkEmrPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    computeArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_38),
      ),
    ),
    instanceProfileArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    javaVirtualEnv: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    logUri: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    pythonVirtualEnv: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    runtimeRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
    trustedCertificatesS3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    managedEndpointArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
  }).annotate({ identifier: "SparkEmrPropertiesInput" }),
);

export type SparkEmrPropertiesInput = {
  readonly computeArn?: typeof Schema_String.Type;
  readonly instanceProfileArn?: typeof Schema_String.Type;
  readonly javaVirtualEnv?: typeof Schema_String.Type;
  readonly logUri?: typeof Schema_String.Type;
  readonly pythonVirtualEnv?: typeof Schema_String.Type;
  readonly runtimeRole?: typeof Schema_String.Type;
  readonly trustedCertificatesS3Uri?: typeof Schema_String.Type;
  readonly managedEndpointArn?: typeof Schema_String.Type;
};

export const S3PropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(isMaxCodePoints(2048), schemaPattern_36),
    s3AccessGrantLocationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(64), schemaPattern_39),
      ),
    ),
    registerS3AccessGrantLocation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "S3PropertiesInput" }),
);

export type S3PropertiesInput = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly s3AccessGrantLocationId?: typeof Schema_String.Type;
  readonly registerS3AccessGrantLocation?: typeof Schema_Boolean.Type;
};

export const AmazonQPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isEnabled: Schema_Boolean,
    profileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_41),
      ),
    ),
    authMode: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(128))),
    ),
  }).annotate({ identifier: "AmazonQPropertiesInput" }),
);

export type AmazonQPropertiesInput = {
  readonly isEnabled: typeof Schema_Boolean.Type;
  readonly profileArn?: typeof Schema_String.Type;
  readonly authMode?: typeof Schema_String.Type;
};

export const MlflowPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trackingServerArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MlflowPropertiesInput" }),
);

export type MlflowPropertiesInput = {
  readonly trackingServerArn?: typeof Schema_String.Type;
};

export const WorkflowsMwaaPropertiesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      mwaaEnvironmentName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "WorkflowsMwaaPropertiesInput" }),
);

export type WorkflowsMwaaPropertiesInput = {
  readonly mwaaEnvironmentName?: typeof Schema_String.Type;
};

export const WorkflowsServerlessPropertiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "WorkflowsServerlessPropertiesInput" }),
  );

export type WorkflowsServerlessPropertiesInput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const LakehousePropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    glueLineageSyncEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LakehousePropertiesInput" }),
);

export type LakehousePropertiesInput = {
  readonly glueLineageSyncEnabled?: typeof Schema_Boolean.Type;
};

export const VpcPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcId: Schema_String.check(isMaxCodePoints(32), schemaPattern_42),
    subnetIds: Schema_Array(
      Schema_String.check(isMaxCodePoints(32), schemaPattern_43),
    ).check(isMinLength(1), isMaxLength(16)),
    securityGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(32), schemaPattern_44),
      ),
    ),
  }).annotate({ identifier: "VpcPropertiesInput" }),
);

export type VpcPropertiesInput = {
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupId?: typeof Schema_String.Type;
};

export const GitPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codeConnectionArn: Schema_String.check(
      isMaxCodePoints(256),
      schemaPattern_45,
    ),
    repositoryId: Schema_String.check(isMaxCodePoints(256), schemaPattern_46),
    defaultBranch: Schema_String.check(isMaxCodePoints(256), schemaPattern_47),
  }).annotate({ identifier: "GitPropertiesInput" }),
);

export type GitPropertiesInput = {
  readonly codeConnectionArn: typeof Schema_String.Type;
  readonly repositoryId: typeof Schema_String.Type;
  readonly defaultBranch: typeof Schema_String.Type;
};

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Schema_String.Type;

export const AthenaPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
    ),
  }).annotate({ identifier: "AthenaPropertiesOutput" }),
);

export type AthenaPropertiesOutput = {
  readonly workgroupName?: typeof Schema_String.Type;
};

export const IamPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
    glueLineageSyncEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "IamPropertiesOutput" }),
);

export type IamPropertiesOutput = {
  readonly environmentId?: typeof Schema_String.Type;
  readonly glueLineageSyncEnabled?: typeof Schema_Boolean.Type;
};

export const AmazonQPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isEnabled: Schema_Boolean,
    profileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_41),
      ),
    ),
    authMode: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(128))),
    ),
  }).annotate({ identifier: "AmazonQPropertiesOutput" }),
);

export type AmazonQPropertiesOutput = {
  readonly isEnabled: typeof Schema_Boolean.Type;
  readonly profileArn?: typeof Schema_String.Type;
  readonly authMode?: typeof Schema_String.Type;
};

export const MlflowPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trackingServerArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MlflowPropertiesOutput" }),
);

export type MlflowPropertiesOutput = {
  readonly trackingServerArn?: typeof Schema_String.Type;
};

export const WorkflowsMwaaPropertiesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      mwaaEnvironmentName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "WorkflowsMwaaPropertiesOutput" }),
);

export type WorkflowsMwaaPropertiesOutput = {
  readonly mwaaEnvironmentName?: typeof Schema_String.Type;
};

export const WorkflowsServerlessPropertiesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "WorkflowsServerlessPropertiesOutput" }),
  );

export type WorkflowsServerlessPropertiesOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const LakehousePropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    glueLineageSyncEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LakehousePropertiesOutput" }),
);

export type LakehousePropertiesOutput = {
  readonly glueLineageSyncEnabled?: typeof Schema_Boolean.Type;
};

export const DataProductItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataProductItemType" }),
);

export type DataProductItemType = typeof Schema_String.Type;

export const Timezone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Timezone" }),
);

export type Timezone = typeof Schema_String.Type;

export const DataSourceErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceErrorType" }),
);

export type DataSourceErrorType = typeof Schema_String.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof Schema_String.Type;

export const UserAssignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserAssignment" }),
);

export type UserAssignment = typeof Schema_String.Type;

export const DomainUnitUserProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainUnitUserProperties" }),
);

export type DomainUnitUserProperties = {
  readonly userId?: typeof Schema_String.Type;
};

export const DomainUnitGroupProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainUnitGroupProperties" }),
);

export type DomainUnitGroupProperties = {
  readonly groupId?: typeof Schema_String.Type;
};

export const ConfigurableActionTypeAuthorization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ConfigurableActionTypeAuthorization",
    }),
  );

export type ConfigurableActionTypeAuthorization = typeof Schema_String.Type;

export const ConfigurableActionParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      key: optionalKey(optionalRestJsonMember(Schema_String)),
      value: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ConfigurableActionParameter" }),
);

export type ConfigurableActionParameter = {
  readonly key?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const DeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentType" }),
);

export type DeploymentType = typeof Schema_String.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof Schema_String.Type;

export const EnvironmentError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_String,
  }).annotate({ identifier: "EnvironmentError" }),
);

export type EnvironmentError = {
  readonly code?: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const CloudFormationProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateUrl: Schema_String,
  }).annotate({ identifier: "CloudFormationProperties" }),
);

export type CloudFormationProperties = {
  readonly templateUrl: typeof Schema_String.Type;
};

export const AwsConsoleLinkParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AwsConsoleLinkParameters" }),
);

export type AwsConsoleLinkParameters = {
  readonly uri?: typeof Schema_String.Type;
};

export const PackageConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    packageManager: suspend(
      (): Codec<PackageManager> => PackageManager,
    ).annotate({ default: "UV" }),
    packageSpecification: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(10240))),
    ),
  }).annotate({ identifier: "PackageConfig" }),
);

export type PackageConfig = {
  readonly packageManager: PackageManager;
  readonly packageSpecification?: typeof Schema_String.Type;
};

export const EnvironmentResolvedAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsAccountId: Schema_String.check(schemaPattern_12),
    regionName: Schema_String.check(schemaPattern_13),
    sourceAccountPoolId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "EnvironmentResolvedAccount" }),
);

export type EnvironmentResolvedAccount = {
  readonly awsAccountId: typeof Schema_String.Type;
  readonly regionName: typeof Schema_String.Type;
  readonly sourceAccountPoolId?: typeof Schema_String.Type;
};

export const ResourceTagSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceTagSource" }),
);

export type ResourceTagSource = typeof Schema_String.Type;

export const OverallDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OverallDeploymentStatus" }),
);

export type OverallDeploymentStatus = typeof Schema_String.Type;

export const DeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentMode" }),
);

export type DeploymentMode = typeof Schema_String.Type;

export const AwsAccount = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        awsAccountId: Schema_String.check(schemaPattern_12),
      }).annotate({ title: "awsAccountId" }),
      Struct({
        awsAccountIdPath: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      }).annotate({ title: "awsAccountIdPath" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AwsAccount" }),
);

export type AwsAccount =
  | {
      readonly awsAccountId: typeof Schema_String.Type;
    }
  | {
      readonly awsAccountIdPath: typeof Schema_String.Type;
    };

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        regionName: Schema_String.check(
          isMinCodePoints(4),
          isMaxCodePoints(16),
          schemaPattern_23,
        ),
      }).annotate({ title: "regionName" }),
      Struct({
        regionNamePath: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      }).annotate({ title: "regionNamePath" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Region" }),
);

export type Region =
  | {
      readonly regionName: typeof Schema_String.Type;
    }
  | {
      readonly regionNamePath: typeof Schema_String.Type;
    };

export const DomainUnitTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainUnitId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    includeChildDomainUnits: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "DomainUnitTarget" }),
);

export type DomainUnitTarget = {
  readonly domainUnitId: typeof Schema_String.Type;
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const GlossaryTermEnforcementDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requiredGlossaryTermIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            isMinLength(1),
            isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "GlossaryTermEnforcementDetail" }),
);

export type GlossaryTermEnforcementDetail = {
  readonly requiredGlossaryTermIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListingRevisionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_2),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "ListingRevisionInput" }),
);

export type ListingRevisionInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
};

export const SubscribedProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "SubscribedProjectInput" }),
);

export type SubscribedProjectInput = {
  readonly identifier?: typeof Schema_String.Type;
};

export const SubscribedUserInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
  }).annotate({ identifier: "SubscribedUserInput" }),
);

export type SubscribedUserInput = {
  readonly identifier?: typeof Schema_String.Type;
};

export const SubscribedGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
  }).annotate({ identifier: "SubscribedGroupInput" }),
);

export type SubscribedGroupInput = {
  readonly identifier?: typeof Schema_String.Type;
};

export const SubscribedIamPrincipalInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_24,
          ),
        ),
      ),
    }).annotate({ identifier: "SubscribedIamPrincipalInput" }),
);

export type SubscribedIamPrincipalInput = {
  readonly identifier?: typeof Schema_String.Type;
};

export const ListingRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "ListingRevision" }),
);

export type ListingRevision = {
  readonly id: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
};

export const AssetScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetId: Schema_String.check(schemaPattern_2),
    filterIds: Schema_Array(Schema_String.check(schemaPattern_2)),
    status: Schema_String,
    scopeName: optionalKey(optionalRestJsonMember(Schema_String)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssetScope" }),
);

export type AssetScope = {
  readonly assetId: typeof Schema_String.Type;
  readonly filterIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: typeof Schema_String.Type;
  readonly scopeName?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const IamUserProfileDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: optionalKey(optionalRestJsonMember(Schema_String)),
    sessionName: optionalKey(optionalRestJsonMember(Schema_String)),
    groupProfileId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IamUserProfileDetails" }),
);

export type IamUserProfileDetails = {
  readonly arn?: typeof Schema_String.Type;
  readonly principalId?: typeof Schema_String.Type;
  readonly sessionName?: typeof Schema_String.Type;
  readonly groupProfileId?: typeof Schema_String.Type;
};

export const SsoUserProfileDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    username: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    firstName: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    lastName: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "SsoUserProfileDetails" }),
);

export type SsoUserProfileDetails = {
  readonly username?: typeof Schema_String.Type;
  readonly firstName?: typeof Schema_String.Type;
  readonly lastName?: typeof Schema_String.Type;
};

export const AssetOwnershipTransferStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AssetOwnershipTransferStatus" }),
);

export type AssetOwnershipTransferStatus = typeof Schema_String.Type;

export const LineageImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LineageImportStatus" }),
);

export type LineageImportStatus = typeof Schema_String.Type;

export const RegionalParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "RegionalParameter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionalParameter = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ResourceConfigurationParameterMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ResourceConfigurationParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ResourceConfigurationParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const LakeFormationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locationRegistrationRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    locationRegistrationExcludeS3Locations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_36,
          ),
        ).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "LakeFormationConfiguration" }),
);

export type LakeFormationConfiguration = {
  readonly locationRegistrationRole?: typeof Schema_String.Type;
  readonly locationRegistrationExcludeS3Locations?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const MetadataGenerationTargetType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MetadataGenerationTargetType" }),
);

export type MetadataGenerationTargetType = typeof Schema_String.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(6),
          isMaxCodePoints(1024),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = {
  readonly uri?: typeof Schema_String.Type;
};

export const NetworkAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkAccessType" }),
);

export type NetworkAccessType = typeof Schema_String.Type;

export const NotifyOnState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotifyOnState" }),
);

export type NotifyOnState = typeof Schema_String.Type;

export const TriggerSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerSourceType" }),
);

export type TriggerSourceType = typeof Schema_String.Type;

export const OwnerUserPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OwnerUserPropertiesOutput" }),
);

export type OwnerUserPropertiesOutput = {
  readonly userId?: typeof Schema_String.Type;
};

export const OwnerGroupPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OwnerGroupPropertiesOutput" }),
);

export type OwnerGroupPropertiesOutput = {
  readonly groupId?: typeof Schema_String.Type;
};

export const MetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MetadataFormSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    formName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_26,
        ),
      ),
    ),
    typeName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_14,
    ),
    typeRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "MetadataFormSummary" }),
);

export type MetadataFormSummary = {
  readonly formName?: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
};

export const RejectRuleBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RejectRuleBehavior" }),
);

export type RejectRuleBehavior = typeof Schema_String.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(isMaxCodePoints(128)),
      ),
    ),
    intValue: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    operator: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<FilterOperator> => FilterOperator).annotate({
          default: "EQ",
        }),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly attribute: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
  readonly intValue?: typeof Schema_Number.Type;
  readonly operator?: FilterOperator;
};

export const AggregationOutputItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    displayValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AggregationOutputItem" }),
);

export type AggregationOutputItem = {
  readonly value?: typeof Schema_String.Type;
  readonly count?: typeof Schema_Number.Type;
  readonly displayValue?: typeof Schema_String.Type;
};

export const AthenaPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
    ),
  }).annotate({ identifier: "AthenaPropertiesPatch" }),
);

export type AthenaPropertiesPatch = {
  readonly workgroupName?: typeof Schema_String.Type;
};

export const IamPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    glueLineageSyncEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "IamPropertiesPatch" }),
);

export type IamPropertiesPatch = {
  readonly glueLineageSyncEnabled?: typeof Schema_Boolean.Type;
};

export const SparkEmrPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    computeArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_38),
      ),
    ),
    instanceProfileArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    javaVirtualEnv: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    logUri: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    pythonVirtualEnv: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    runtimeRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
    trustedCertificatesS3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    managedEndpointArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
  }).annotate({ identifier: "SparkEmrPropertiesPatch" }),
);

export type SparkEmrPropertiesPatch = {
  readonly computeArn?: typeof Schema_String.Type;
  readonly instanceProfileArn?: typeof Schema_String.Type;
  readonly javaVirtualEnv?: typeof Schema_String.Type;
  readonly logUri?: typeof Schema_String.Type;
  readonly pythonVirtualEnv?: typeof Schema_String.Type;
  readonly runtimeRole?: typeof Schema_String.Type;
  readonly trustedCertificatesS3Uri?: typeof Schema_String.Type;
  readonly managedEndpointArn?: typeof Schema_String.Type;
};

export const S3PropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(isMaxCodePoints(2048), schemaPattern_36),
    s3AccessGrantLocationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(64), schemaPattern_39),
      ),
    ),
    registerS3AccessGrantLocation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "S3PropertiesPatch" }),
);

export type S3PropertiesPatch = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly s3AccessGrantLocationId?: typeof Schema_String.Type;
  readonly registerS3AccessGrantLocation?: typeof Schema_Boolean.Type;
};

export const AmazonQPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isEnabled: Schema_Boolean,
    profileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_41),
      ),
    ),
    authMode: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(128))),
    ),
  }).annotate({ identifier: "AmazonQPropertiesPatch" }),
);

export type AmazonQPropertiesPatch = {
  readonly isEnabled: typeof Schema_Boolean.Type;
  readonly profileArn?: typeof Schema_String.Type;
  readonly authMode?: typeof Schema_String.Type;
};

export const MlflowPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trackingServerArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MlflowPropertiesPatch" }),
);

export type MlflowPropertiesPatch = {
  readonly trackingServerArn?: typeof Schema_String.Type;
};

export const LakehousePropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    glueLineageSyncEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LakehousePropertiesPatch" }),
);

export type LakehousePropertiesPatch = {
  readonly glueLineageSyncEnabled?: typeof Schema_Boolean.Type;
};

export const VpcPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(32), schemaPattern_42),
      ),
    ),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMaxCodePoints(32), schemaPattern_43),
        ).check(isMinLength(1), isMaxLength(16)),
      ),
    ),
    securityGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(32), schemaPattern_44),
      ),
    ),
  }).annotate({ identifier: "VpcPropertiesPatch" }),
);

export type VpcPropertiesPatch = {
  readonly vpcId?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupId?: typeof Schema_String.Type;
};

export const GitPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codeConnectionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_45),
      ),
    ),
    defaultBranch: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_47),
      ),
    ),
  }).annotate({ identifier: "GitPropertiesPatch" }),
);

export type GitPropertiesPatch = {
  readonly codeConnectionArn?: typeof Schema_String.Type;
  readonly defaultBranch?: typeof Schema_String.Type;
};

export const S3Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3Permission" }),
);

export type S3Permission = typeof Schema_String.Type;

export const AllUsersGrantFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllUsersGrantFilter" }),
);

export type AllUsersGrantFilter = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ProjectDesignation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProjectDesignation" }),
);

export type ProjectDesignation = typeof Schema_String.Type;

export const DomainUnitDesignation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainUnitDesignation" }),
);

export type DomainUnitDesignation = typeof Schema_String.Type;

export const RedshiftStorageProperties = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        clusterName: Schema_String.check(isMaxCodePoints(256)),
      }).annotate({ title: "clusterName" }),
      Struct({
        workgroupName: Schema_String.check(isMaxCodePoints(256)),
      }).annotate({ title: "workgroupName" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RedshiftStorageProperties" }),
);

export type RedshiftStorageProperties =
  | {
      readonly clusterName: typeof Schema_String.Type;
    }
  | {
      readonly workgroupName: typeof Schema_String.Type;
    };

export const SparkGlueArgs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connection: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SparkGlueArgs" }),
);

export type SparkGlueArgs = {
  readonly connection?: typeof Schema_String.Type;
};

export const IdentityMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usernameAttribute: Schema_String,
    prefix: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IdentityMapping" }),
);

export type IdentityMapping = {
  readonly usernameAttribute: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
};

export const ConnectionProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ConnectionProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectionProperties = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const PhysicalConnectionRequirements = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      subnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(32), schemaPattern_43),
        ),
      ),
      subnetIdList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMaxCodePoints(32), schemaPattern_43),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      securityGroupIdList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      availabilityZone: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }).annotate({ identifier: "PhysicalConnectionRequirements" }),
);

export type PhysicalConnectionRequirements = {
  readonly subnetId?: typeof Schema_String.Type;
  readonly subnetIdList?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIdList?: ReadonlyArray<typeof Schema_String.Type>;
  readonly availabilityZone?: typeof Schema_String.Type;
};

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof Schema_String.Type;

export const ComputeEnvironments = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputeEnvironments" }),
);

export type ComputeEnvironments = typeof Schema_String.Type;

export const HyperPodOrchestrator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HyperPodOrchestrator" }),
);

export type HyperPodOrchestrator = typeof Schema_String.Type;

export const UsernamePassword = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    password: Schema_String.annotate({ format: "password" }).check(
      isMaxCodePoints(64),
    ),
    username: Schema_String.check(isMaxCodePoints(64)),
  }).annotate({ identifier: "UsernamePassword", format: "password" }),
);

export type UsernamePassword = {
  readonly password: typeof Schema_String.Type;
  readonly username: typeof Schema_String.Type;
};

export const GovernanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GovernanceType" }),
);

export type GovernanceType = typeof Schema_String.Type;

export const ManagedEndpointCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
    ),
    token: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ManagedEndpointCredentials", format: "password" }),
);

export type ManagedEndpointCredentials = {
  readonly id?: typeof Schema_String.Type;
  readonly token?: typeof Schema_String.Type;
};

export const RedshiftCredentialConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      secretManagerArn: Schema_String.check(
        isMaxCodePoints(256),
        schemaPattern_51,
      ),
    }).annotate({ identifier: "RedshiftCredentialConfiguration" }),
);

export type RedshiftCredentialConfiguration = {
  readonly secretManagerArn: typeof Schema_String.Type;
};

export const TrackingAssets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String.check(schemaPattern_56)).check(
      isMinLength(0),
      isMaxLength(500),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(1).annotate({ expected: "a value with at most 1 entry" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "TrackingAssets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TrackingAssets = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const PackageManager: Codec<PackageManager> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PackageManager" }),
  );

export type PackageManager = typeof Schema_String.Type;

export const EnvironmentConfigurationParameter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
      ),
      value: optionalKey(optionalRestJsonMember(Schema_String)),
      isEditable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "EnvironmentConfigurationParameter" }),
  );

export type EnvironmentConfigurationParameter = {
  readonly name?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
  readonly isEditable?: typeof Schema_Boolean.Type;
};

export const RuleScopeSelectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleScopeSelectionMode" }),
);

export type RuleScopeSelectionMode = typeof Schema_String.Type;

export const MetadataFormReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    typeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(385),
      schemaPattern_7,
    ),
    typeRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "MetadataFormReference" }),
);

export type MetadataFormReference = {
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
};

export const LineageSqlQueryRunDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    queryEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalQueriesProcessed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numQueriesFailed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorMessages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "LineageSqlQueryRunDetails" }),
);

export type LineageSqlQueryRunDetails = {
  readonly queryStartTime?: typeof Schema_Number.Type;
  readonly queryEndTime?: typeof Schema_Number.Type;
  readonly totalQueriesProcessed?: typeof Schema_Number.Type;
  readonly numQueriesFailed?: typeof Schema_Number.Type;
  readonly errorMessages?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DetailedGlossaryTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    shortDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "DetailedGlossaryTerm" }),
);

export type DetailedGlossaryTerm = {
  readonly name?: typeof Schema_String.Type;
  readonly shortDescription?: typeof Schema_String.Type;
};

export const NotificationRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationRole" }),
);

export type NotificationRole = typeof Schema_String.Type;

export const UserDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: Schema_String,
  }).annotate({ identifier: "UserDetails" }),
);

export type UserDetails = {
  readonly userId: typeof Schema_String.Type;
};

export const GroupDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupId: Schema_String,
  }).annotate({ identifier: "GroupDetails" }),
);

export type GroupDetails = {
  readonly groupId: typeof Schema_String.Type;
};

export const RelationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelationType" }),
);

export type RelationType = typeof Schema_String.Type;

export const RelationDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelationDirection" }),
);

export type RelationDirection = typeof Schema_String.Type;

export const GraphEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GraphEntityType" }),
);

export type GraphEntityType = typeof Schema_String.Type;

export const FilterOperator: Codec<FilterOperator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "FilterOperator" }),
  );

export type FilterOperator = typeof Schema_String.Type;

export const S3File = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "S3File" }),
);

export type S3File = {
  readonly key: typeof Schema_String.Type;
};

export const AssetInDataProductListingItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      entityId: optionalKey(optionalRestJsonMember(Schema_String)),
      entityRevision: optionalKey(optionalRestJsonMember(Schema_String)),
      entityType: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AssetInDataProductListingItem" }),
);

export type AssetInDataProductListingItem = {
  readonly entityId?: typeof Schema_String.Type;
  readonly entityRevision?: typeof Schema_String.Type;
  readonly entityType?: typeof Schema_String.Type;
};

export const DomainUnitFilterForProject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainUnit: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    includeChildDomainUnits: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DomainUnitFilterForProject" }),
);

export type DomainUnitFilterForProject = {
  readonly domainUnit: typeof Schema_String.Type;
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const AllDomainUnitsGrantFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllDomainUnitsGrantFilter" }),
);

export type AllDomainUnitsGrantFilter = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const GlueConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GlueConnectionType" }),
);

export type GlueConnectionType = typeof Schema_String.Type;

export const LineageSyncSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    schedule: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_59)),
    ),
  }).annotate({ identifier: "LineageSyncSchedule" }),
);

export type LineageSyncSchedule = {
  readonly schedule?: typeof Schema_String.Type;
};

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof Schema_String.Type;

export const RedshiftClusterStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_61,
    ),
  }).annotate({ identifier: "RedshiftClusterStorage" }),
);

export type RedshiftClusterStorage = {
  readonly clusterName: typeof Schema_String.Type;
};

export const RedshiftServerlessStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workgroupName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(64),
      schemaPattern_62,
    ),
  }).annotate({ identifier: "RedshiftServerlessStorage" }),
);

export type RedshiftServerlessStorage = {
  readonly workgroupName: typeof Schema_String.Type;
};

export const SelfGrantStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelfGrantStatus" }),
);

export type SelfGrantStatus = typeof Schema_String.Type;

export const OpenLineageRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OpenLineageRunState" }),
);

export type OpenLineageRunState = typeof Schema_String.Type;

export const NameIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NameIdentifier" }),
);

export type NameIdentifier = {
  readonly name?: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
};

export const NotificationResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationResourceType" }),
);

export type NotificationResourceType = typeof Schema_String.Type;

export const EqualToExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "EqualToExpression" }),
);

export type EqualToExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const NotEqualToExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "NotEqualToExpression" }),
);

export type NotEqualToExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const GreaterThanExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "GreaterThanExpression" }),
);

export type GreaterThanExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const LessThanExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "LessThanExpression" }),
);

export type LessThanExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const GreaterThanOrEqualToExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      columnName: Schema_String,
      value: Schema_String,
    }).annotate({ identifier: "GreaterThanOrEqualToExpression" }),
);

export type GreaterThanOrEqualToExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const LessThanOrEqualToExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      columnName: Schema_String,
      value: Schema_String,
    }).annotate({ identifier: "LessThanOrEqualToExpression" }),
);

export type LessThanOrEqualToExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const IsNullExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
  }).annotate({ identifier: "IsNullExpression" }),
);

export type IsNullExpression = {
  readonly columnName: typeof Schema_String.Type;
};

export const IsNotNullExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
  }).annotate({ identifier: "IsNotNullExpression" }),
);

export type IsNotNullExpression = {
  readonly columnName: typeof Schema_String.Type;
};

export const InExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    values: Schema_Array(Schema_String),
  }).annotate({ identifier: "InExpression" }),
);

export type InExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const NotInExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    values: Schema_Array(Schema_String),
  }).annotate({ identifier: "NotInExpression" }),
);

export type NotInExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const LikeExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "LikeExpression" }),
);

export type LikeExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const NotLikeExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnName: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "NotLikeExpression" }),
);

export type NotLikeExpression = {
  readonly columnName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const BasicAuthenticationCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(512), schemaPattern_63),
        ),
      ),
      password: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(512), schemaPattern_64),
        ),
      ),
    }).annotate({
      identifier: "BasicAuthenticationCredentials",
      format: "password",
    }),
);

export type BasicAuthenticationCredentials = {
  readonly userName?: typeof Schema_String.Type;
  readonly password?: typeof Schema_String.Type;
};

export const CredentialMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "CredentialMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CredentialMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const OAuth2GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OAuth2GrantType" }),
);

export type OAuth2GrantType = typeof Schema_String.Type;

export const OAuth2ClientApplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userManagedClientApplicationClientId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_63),
      ),
    ),
    aWSManagedClientApplicationReference: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_63),
      ),
    ),
  }).annotate({ identifier: "OAuth2ClientApplication" }),
);

export type OAuth2ClientApplication = {
  readonly userManagedClientApplicationClientId?: typeof Schema_String.Type;
  readonly aWSManagedClientApplicationReference?: typeof Schema_String.Type;
};

export const TokenUrlParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TokenUrlParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TokenUrlParametersMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AuthorizationCodeProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      authorizationCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      redirectUri: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
      ),
    }).annotate({ identifier: "AuthorizationCodeProperties" }),
);

export type AuthorizationCodeProperties = {
  readonly authorizationCode?: typeof Schema_String.Type;
  readonly redirectUri?: typeof Schema_String.Type;
};

export const GlueOAuth2Credentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userManagedClientApplicationClientSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(512), schemaPattern_65),
      ),
    ),
    accessToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(4096), schemaPattern_65),
      ),
    ),
    refreshToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(4096), schemaPattern_65),
      ),
    ),
    jwtToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(8000), schemaPattern_66),
      ),
    ),
  }).annotate({ identifier: "GlueOAuth2Credentials", format: "password" }),
);

export type GlueOAuth2Credentials = {
  readonly userManagedClientApplicationClientSecret?: typeof Schema_String.Type;
  readonly accessToken?: typeof Schema_String.Type;
  readonly refreshToken?: typeof Schema_String.Type;
  readonly jwtToken?: typeof Schema_String.Type;
};

export const FilterExpressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterExpressionType" }),
);

export type FilterExpressionType = typeof Schema_String.Type;

export const MatchOffset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MatchOffset" }),
);

export type MatchOffset = {
  readonly startOffset?: typeof Schema_Number.Type;
  readonly endOffset?: typeof Schema_Number.Type;
};

export const BatchGetAttributeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    forms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "BatchGetAttributeOutput" }),
);

export type BatchGetAttributeOutput = {
  readonly attributeIdentifier: typeof Schema_String.Type;
  readonly forms?: ReadonlyArray<FormOutput>;
};

export const LineageNodeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String.check(schemaPattern_2),
    typeName: Schema_String,
    typeRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    sourceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    eventTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    formsOutput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    upstreamLineageNodeIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)),
      ),
    ),
    downstreamLineageNodeIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)),
      ),
    ),
  }).annotate({ identifier: "LineageNodeItem" }),
);

export type LineageNodeItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly sourceIdentifier?: typeof Schema_String.Type;
  readonly eventTimestamp?: typeof Schema_Number.Type;
  readonly formsOutput?: ReadonlyArray<FormOutput>;
  readonly upstreamLineageNodeIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly downstreamLineageNodeIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListEntityOwnersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    entityType: DataZoneEntityType,
    entityIdentifier: Schema_String,
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListEntityOwnersInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: DataZoneEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicyGrantsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    entityType: TargetEntityType,
    entityIdentifier: Schema_String,
    policyType: ManagedPolicyType,
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListPolicyGrantsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: TargetEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly policyType: ManagedPolicyType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AssociateGovernedTermsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityIdentifier: Schema_String.check(schemaPattern_2),
      entityType: GovernedEntityType,
      governedGlossaryTerms: Schema_Array(
        Schema_String.check(schemaPattern_2),
      ).check(isMinLength(1), isMaxLength(5)),
    }),
);

export type AssociateGovernedTermsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityType: GovernedEntityType;
  readonly governedGlossaryTerms: ReadonlyArray<typeof Schema_String.Type>;
};

export const DisassociateGovernedTermsInput = AssociateGovernedTermsInput;

export type DisassociateGovernedTermsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityType: GovernedEntityType;
  readonly governedGlossaryTerms: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchGetAttributesMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityType: AttributeEntityType,
      entityIdentifier: Schema_String.check(schemaPattern_2),
      entityRevision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      attributeIdentifiers: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).check(isMinLength(1), isMaxLength(5)),
    }),
);

export type BatchGetAttributesMetadataInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: AttributeEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityRevision?: typeof Schema_String.Type;
  readonly attributeIdentifiers: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchPutAttributesMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      errors: optionalKey(optionalRestJsonMember(Schema_Array(AttributeError))),
      attributes: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchPutAttributeOutput)),
      ),
    }),
  );

export type BatchPutAttributesMetadataResponseContent = {
  readonly errors?: ReadonlyArray<AttributeError>;
  readonly attributes?: ReadonlyArray<BatchPutAttributeOutput>;
};

export const AccountPoolSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    resolutionStrategy: optionalKey(optionalRestJsonMember(ResolutionStrategy)),
    domainUnitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccountPoolSummary" }),
);

export type AccountPoolSummary = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly resolutionStrategy?: ResolutionStrategy;
  readonly domainUnitId?: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const AttributeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    forms: Schema_Array(FormInput)
      .annotate({ format: "password" })
      .check(isMinLength(0), isMaxLength(10)),
  }).annotate({ identifier: "AttributeInput" }),
);

export type AttributeInput = {
  readonly attributeIdentifier: typeof Schema_String.Type;
  readonly forms: ReadonlyArray<FormInput>;
};

export const ListTimeSeriesDataPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TimeSeriesDataPointSummaryFormOutput),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListTimeSeriesDataPointsResponseContent = {
  readonly items?: ReadonlyArray<TimeSeriesDataPointSummaryFormOutput>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssetFiltersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    assetIdentifier: Schema_String.check(schemaPattern_2),
    status: optionalKey(optionalRestJsonMember(FilterStatus)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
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

export type ListAssetFiltersInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly assetIdentifier: typeof Schema_String.Type;
  readonly status?: FilterStatus;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const AssetFilterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    domainId: Schema_String.check(schemaPattern),
    assetId: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(FilterStatus)),
    effectiveColumnNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    effectiveRowFilter: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssetFilterSummary" }),
);

export type AssetFilterSummary = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: FilterStatus;
  readonly effectiveColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly effectiveRowFilter?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const ListDataSourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    projectIdentifier: Schema_String,
    environmentIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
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

export type ListDataSourcesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier?: typeof Schema_String.Type;
  readonly connectionIdentifier?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly status?: DataSourceStatus;
  readonly name?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDataSourceRunsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    dataSourceIdentifier: Schema_String.check(schemaPattern_2),
    status: optionalKey(optionalRestJsonMember(DataSourceRunStatus)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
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

export type ListDataSourceRunsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly dataSourceIdentifier: typeof Schema_String.Type;
  readonly status?: DataSourceRunStatus;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const CreateDesignationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      designationType: DesignationType,
      policy: Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
      deletionProtection: Schema_Boolean,
      createdBy: Schema_String,
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateDesignationResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly designationType: DesignationType;
  readonly policy: typeof Schema_String.Type;
  readonly deletionProtection: typeof Schema_Boolean.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const GetDesignationResponseContent = CreateDesignationResponseContent;

export type GetDesignationResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly designationType: DesignationType;
  readonly policy: typeof Schema_String.Type;
  readonly deletionProtection: typeof Schema_Boolean.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const UpdateDesignationResponseContent =
  CreateDesignationResponseContent;

export type UpdateDesignationResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly designationType: DesignationType;
  readonly policy: typeof Schema_String.Type;
  readonly deletionProtection: typeof Schema_Boolean.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const DesignationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    designationType: optionalKey(optionalRestJsonMember(DesignationType)),
    deletionProtection: Schema_Boolean,
    createdBy: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DesignationSummary" }),
);

export type DesignationSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly designationType?: DesignationType;
  readonly deletionProtection: typeof Schema_Boolean.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const DeleteDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: DomainStatus,
    }),
);

export type DeleteDomainResponseContent = {
  readonly status: DomainStatus;
};

export const ListDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(DomainStatus)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListDomainsInput = {
  readonly status?: DomainStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    arn: Schema_String,
    managedAccountId: Schema_String,
    status: DomainStatus,
    portalUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    domainVersion: optionalKey(optionalRestJsonMember(DomainVersion)),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly managedAccountId: typeof Schema_String.Type;
  readonly status: DomainStatus;
  readonly portalUrl?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly lastUpdatedAt?: typeof Schema_Number.Type;
  readonly domainVersion?: DomainVersion;
};

export const CreateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectIdentifier: Schema_String.check(schemaPattern_2),
    domainIdentifier: Schema_String.check(schemaPattern),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_String,
    environmentProfileIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    userParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(EnvironmentParameter)),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    environmentAccountIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    environmentAccountRegion: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    environmentBlueprintIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    deploymentOrder: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    environmentConfigurationId: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    environmentConfigurationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateEnvironmentInput = {
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly environmentProfileIdentifier?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentParameter>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly environmentAccountIdentifier?: typeof Schema_String.Type;
  readonly environmentAccountRegion?: typeof Schema_String.Type;
  readonly environmentBlueprintIdentifier?: typeof Schema_String.Type;
  readonly deploymentOrder?: typeof Schema_Number.Type;
  readonly environmentConfigurationId?: typeof Schema_String.Type;
  readonly environmentConfigurationName?: typeof Schema_String.Type;
};

export const CreateEnvironmentProfileInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      environmentBlueprintIdentifier: Schema_String.check(schemaPattern_2),
      projectIdentifier: Schema_String.check(schemaPattern_2),
      userParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentParameter)),
      ),
      awsAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      awsAccountRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }),
);

export type CreateEnvironmentProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentBlueprintIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentParameter>;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
};

export const UpdateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    blueprintVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    userParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(EnvironmentParameter)),
    ),
    environmentConfigurationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateEnvironmentInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly blueprintVersion?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentParameter>;
  readonly environmentConfigurationName?: typeof Schema_String.Type;
};

export const UpdateEnvironmentProfileInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_11),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      userParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentParameter)),
      ),
      awsAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      awsAccountRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }),
);

export type UpdateEnvironmentProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentParameter>;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
};

export const ListEnvironmentsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    awsAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    status: optionalKey(optionalRestJsonMember(EnvironmentStatus)),
    awsAccountRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    projectIdentifier: Schema_String.check(schemaPattern_2),
    environmentProfileIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    environmentBlueprintIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    provider: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListEnvironmentsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly status?: EnvironmentStatus;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly environmentProfileIdentifier?: typeof Schema_String.Type;
  readonly environmentBlueprintIdentifier?: typeof Schema_String.Type;
  readonly provider?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const EnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectId: Schema_String.check(schemaPattern_2),
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    domainId: Schema_String.check(schemaPattern),
    createdBy: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    environmentProfileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_11),
      ),
    ),
    awsAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    awsAccountRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    provider: Schema_String,
    status: optionalKey(optionalRestJsonMember(EnvironmentStatus)),
    environmentConfigurationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
    environmentConfigurationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "EnvironmentSummary" }),
);

export type EnvironmentSummary = {
  readonly projectId: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentProfileId?: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly status?: EnvironmentStatus;
  readonly environmentConfigurationId?: typeof Schema_String.Type;
  readonly environmentConfigurationName?: typeof Schema_String.Type;
};

export const CreateEnvironmentProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_11),
      domainId: Schema_String.check(schemaPattern),
      awsAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      awsAccountRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      createdBy: Schema_String,
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      environmentBlueprintId: Schema_String.check(schemaPattern_2),
      projectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      userParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomParameter)),
      ),
    }),
  );

export type CreateEnvironmentProfileResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly projectId?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
};

export const GetEnvironmentProfileResponseContent =
  CreateEnvironmentProfileResponseContent;

export type GetEnvironmentProfileResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly projectId?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
};

export const UpdateEnvironmentProfileResponseContent =
  CreateEnvironmentProfileResponseContent;

export type UpdateEnvironmentProfileResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly projectId?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
};

export const CreateFormTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_14,
    ),
    model: Model,
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    status: optionalKey(optionalRestJsonMember(FormTypeStatus)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type CreateFormTypeInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly model: Model;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly status?: FormTypeStatus;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateGlossaryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(GlossaryStatus)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateGlossaryInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: GlossaryStatus;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateGlossaryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(GlossaryStatus)),
    usageRestrictions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GlossaryUsageRestriction).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateGlossaryInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: GlossaryStatus;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateGlossaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      owningProjectId: Schema_String.check(schemaPattern_2),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(4096),
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(GlossaryStatus)),
      usageRestrictions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GlossaryUsageRestriction).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type CreateGlossaryResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: GlossaryStatus;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
};

export const GetGlossaryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    owningProjectId: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    status: GlossaryStatus,
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    usageRestrictions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GlossaryUsageRestriction).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
  }),
);

export type GetGlossaryResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: GlossaryStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
};

export const UpdateGlossaryResponseContent = CreateGlossaryResponseContent;

export type UpdateGlossaryResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: GlossaryStatus;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
};

export const CreateGlossaryTermInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    glossaryIdentifier: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    status: optionalKey(optionalRestJsonMember(GlossaryTermStatus)),
    shortDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
        ),
      ),
    ),
    longDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    termRelations: optionalKey(optionalRestJsonMember(TermRelations)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateGlossaryTermInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly glossaryIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status?: GlossaryTermStatus;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly longDescription?: typeof Schema_String.Type;
  readonly termRelations?: TermRelations;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateGlossaryTermResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      domainId: Schema_String.check(schemaPattern),
      glossaryId: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      status: GlossaryTermStatus,
      shortDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
          ),
        ),
      ),
      longDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(4096),
          ),
        ),
      ),
      termRelations: optionalKey(optionalRestJsonMember(TermRelations)),
      usageRestrictions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GlossaryUsageRestriction).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
    }),
  );

export type CreateGlossaryTermResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly glossaryId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: GlossaryTermStatus;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly longDescription?: typeof Schema_String.Type;
  readonly termRelations?: TermRelations;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
};

export const GetGlossaryTermResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      glossaryId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      shortDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(1024),
          ),
        ),
      ),
      longDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(4096),
          ),
        ),
      ),
      termRelations: optionalKey(optionalRestJsonMember(TermRelations)),
      status: GlossaryTermStatus,
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      usageRestrictions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GlossaryUsageRestriction).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type GetGlossaryTermResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly glossaryId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly longDescription?: typeof Schema_String.Type;
  readonly termRelations?: TermRelations;
  readonly status: GlossaryTermStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
};

export const UpdateGlossaryTermInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    glossaryIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    shortDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
        ),
      ),
    ),
    longDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    termRelations: optionalKey(optionalRestJsonMember(TermRelations)),
    status: optionalKey(optionalRestJsonMember(GlossaryTermStatus)),
  }),
);

export type UpdateGlossaryTermInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly glossaryIdentifier?: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly longDescription?: typeof Schema_String.Type;
  readonly termRelations?: TermRelations;
  readonly status?: GlossaryTermStatus;
};

export const UpdateGlossaryTermResponseContent =
  CreateGlossaryTermResponseContent;

export type UpdateGlossaryTermResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly glossaryId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: GlossaryTermStatus;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly longDescription?: typeof Schema_String.Type;
  readonly termRelations?: TermRelations;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
};

export const CreateGroupProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      status: optionalKey(optionalRestJsonMember(GroupProfileStatus)),
      groupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_17,
          ),
        ),
      ),
      rolePrincipalArn: optionalKey(optionalRestJsonMember(Schema_String)),
      rolePrincipalId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateGroupProfileResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly status?: GroupProfileStatus;
  readonly groupName?: typeof Schema_String.Type;
  readonly rolePrincipalArn?: typeof Schema_String.Type;
  readonly rolePrincipalId?: typeof Schema_String.Type;
};

export const GetGroupProfileResponseContent = CreateGroupProfileResponseContent;

export type GetGroupProfileResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly status?: GroupProfileStatus;
  readonly groupName?: typeof Schema_String.Type;
  readonly rolePrincipalArn?: typeof Schema_String.Type;
  readonly rolePrincipalId?: typeof Schema_String.Type;
};

export const UpdateGroupProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    groupIdentifier: Schema_String.check(schemaPattern_15),
    status: GroupProfileStatus,
  }),
);

export type UpdateGroupProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly groupIdentifier: typeof Schema_String.Type;
  readonly status: GroupProfileStatus;
};

export const UpdateGroupProfileResponseContent =
  CreateGroupProfileResponseContent;

export type UpdateGroupProfileResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly status?: GroupProfileStatus;
  readonly groupName?: typeof Schema_String.Type;
  readonly rolePrincipalArn?: typeof Schema_String.Type;
  readonly rolePrincipalId?: typeof Schema_String.Type;
};

export const GroupProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    status: optionalKey(optionalRestJsonMember(GroupProfileStatus)),
    groupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    rolePrincipalArn: optionalKey(optionalRestJsonMember(Schema_String)),
    rolePrincipalId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GroupProfileSummary" }),
);

export type GroupProfileSummary = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly status?: GroupProfileStatus;
  readonly groupName?: typeof Schema_String.Type;
  readonly rolePrincipalArn?: typeof Schema_String.Type;
  readonly rolePrincipalId?: typeof Schema_String.Type;
};

export const CreateListingChangeSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityIdentifier: Schema_String.check(schemaPattern_2),
      entityType: EntityType,
      entityRevision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      action: ChangeAction,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreateListingChangeSetInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityType: EntityType;
  readonly entityRevision?: typeof Schema_String.Type;
  readonly action: ChangeAction;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateListingChangeSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      listingId: Schema_String.check(schemaPattern_2),
      listingRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      status: ListingStatus,
    }),
  );

export type CreateListingChangeSetResponseContent = {
  readonly listingId: typeof Schema_String.Type;
  readonly listingRevision: typeof Schema_String.Type;
  readonly status: ListingStatus;
};

export const AssetListingDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    listingId: Schema_String.check(schemaPattern_2),
    listingStatus: ListingStatus,
  }).annotate({ identifier: "AssetListingDetails" }),
);

export type AssetListingDetails = {
  readonly listingId: typeof Schema_String.Type;
  readonly listingStatus: ListingStatus;
};

export const CreateNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(NotebookType)),
    metadata: optionalKey(optionalRestJsonMember(Metadata)),
    parameters: optionalKey(optionalRestJsonMember(Parameters)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateNotebookInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type?: NotebookType;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly clientToken?: typeof Schema_String.Type;
};

export const NotebookSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    owningProjectId: Schema_String.check(schemaPattern_2),
    domainId: Schema_String.check(schemaPattern),
    status: NotebookStatus,
    type: optionalKey(optionalRestJsonMember(NotebookType)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NotebookSummary" }),
);

export type NotebookSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: NotebookStatus;
  readonly type?: NotebookType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const ProjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    projectStatus: optionalKey(optionalRestJsonMember(ProjectStatus)),
    failureReasons: optionalKey(
      optionalRestJsonMember(Schema_Array(ProjectDeletionError)),
    ),
    createdBy: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    domainUnitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    projectCategory: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProjectSummary" }),
);

export type ProjectSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly projectStatus?: ProjectStatus;
  readonly failureReasons?: ReadonlyArray<ProjectDeletionError>;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
  readonly projectCategory?: typeof Schema_String.Type;
};

export const DeleteProjectMembershipInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      projectIdentifier: Schema_String.check(schemaPattern_2),
      member: Member,
    }),
);

export type DeleteProjectMembershipInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly member: Member;
};

export const CreateProjectMembershipInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      projectIdentifier: Schema_String.check(schemaPattern_2),
      member: Member,
      designation: UserDesignation,
      userCreatedDesignationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
);

export type CreateProjectMembershipInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly member: Member;
  readonly designation: UserDesignation;
  readonly userCreatedDesignationId?: typeof Schema_String.Type;
};

export const ProjectMembershipAssignment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      member: Member,
      designation: UserDesignation,
      userCreatedDesignationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }).annotate({ identifier: "ProjectMembershipAssignment" }),
);

export type ProjectMembershipAssignment = {
  readonly member: Member;
  readonly designation: UserDesignation;
  readonly userCreatedDesignationId?: typeof Schema_String.Type;
};

export const ProjectProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    createdBy: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    domainUnitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "ProjectProfileSummary" }),
);

export type ProjectProfileSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const ListRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    targetType: RuleTargetType,
    targetIdentifier: Schema_String,
    ruleType: optionalKey(optionalRestJsonMember(RuleType)),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
    projectIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)),
      ),
    ),
    assetTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(513),
            schemaPattern_7,
          ),
        ),
      ),
    ),
    dataProduct: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    includeCascaded: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(25).annotate({
            expected: "a value greater than or equal to 25",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListRulesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly targetType: RuleTargetType;
  readonly targetIdentifier: typeof Schema_String.Type;
  readonly ruleType?: RuleType;
  readonly action?: RuleAction;
  readonly projectIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly assetTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly dataProduct?: typeof Schema_Boolean.Type;
  readonly includeCascaded?: typeof Schema_Boolean.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateSubscriptionTargetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      type: Schema_String,
      subscriptionTargetConfig: Schema_Array(SubscriptionTargetForm),
      authorizedPrincipals: Schema_Array(
        Schema_String.check(schemaPattern_18),
      ).check(isMinLength(1), isMaxLength(20)),
      manageAccessRole: Schema_String.check(schemaPattern_19),
      applicableAssetTypes: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
      provider: optionalKey(optionalRestJsonMember(Schema_String)),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      subscriptionGrantCreationMode: optionalKey(
        optionalRestJsonMember(SubscriptionGrantCreationMode),
      ),
    }),
);

export type CreateSubscriptionTargetInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly subscriptionTargetConfig: ReadonlyArray<SubscriptionTargetForm>;
  readonly authorizedPrincipals: ReadonlyArray<typeof Schema_String.Type>;
  readonly manageAccessRole: typeof Schema_String.Type;
  readonly applicableAssetTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly provider?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
};

export const CreateSubscriptionTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      authorizedPrincipals: Schema_Array(
        Schema_String.check(schemaPattern_18),
      ).check(isMinLength(1), isMaxLength(20)),
      domainId: Schema_String.check(schemaPattern),
      projectId: Schema_String.check(schemaPattern_2),
      environmentId: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      type: Schema_String,
      createdBy: Schema_String,
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      manageAccessRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      applicableAssetTypes: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
      subscriptionTargetConfig: Schema_Array(SubscriptionTargetForm),
      provider: Schema_String,
      subscriptionGrantCreationMode: optionalKey(
        optionalRestJsonMember(SubscriptionGrantCreationMode),
      ),
    }),
  );

export type CreateSubscriptionTargetResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly authorizedPrincipals: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly manageAccessRole?: typeof Schema_String.Type;
  readonly applicableAssetTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly subscriptionTargetConfig: ReadonlyArray<SubscriptionTargetForm>;
  readonly provider: typeof Schema_String.Type;
  readonly subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
};

export const GetSubscriptionTargetResponseContent =
  CreateSubscriptionTargetResponseContent;

export type GetSubscriptionTargetResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly authorizedPrincipals: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly manageAccessRole?: typeof Schema_String.Type;
  readonly applicableAssetTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly subscriptionTargetConfig: ReadonlyArray<SubscriptionTargetForm>;
  readonly provider: typeof Schema_String.Type;
  readonly subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
};

export const UpdateSubscriptionTargetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      identifier: Schema_String.check(schemaPattern_2),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256),
          ),
        ),
      ),
      authorizedPrincipals: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_18)).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        ),
      ),
      applicableAssetTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_8,
            ),
          ),
        ),
      ),
      subscriptionTargetConfig: optionalKey(
        optionalRestJsonMember(Schema_Array(SubscriptionTargetForm)),
      ),
      manageAccessRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      provider: optionalKey(optionalRestJsonMember(Schema_String)),
      subscriptionGrantCreationMode: optionalKey(
        optionalRestJsonMember(SubscriptionGrantCreationMode),
      ),
    }),
);

export type UpdateSubscriptionTargetInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly authorizedPrincipals?: ReadonlyArray<typeof Schema_String.Type>;
  readonly applicableAssetTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly subscriptionTargetConfig?: ReadonlyArray<SubscriptionTargetForm>;
  readonly manageAccessRole?: typeof Schema_String.Type;
  readonly provider?: typeof Schema_String.Type;
  readonly subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
};

export const UpdateSubscriptionTargetResponseContent =
  CreateSubscriptionTargetResponseContent;

export type UpdateSubscriptionTargetResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly authorizedPrincipals: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly manageAccessRole?: typeof Schema_String.Type;
  readonly applicableAssetTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly subscriptionTargetConfig: ReadonlyArray<SubscriptionTargetForm>;
  readonly provider: typeof Schema_String.Type;
  readonly subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
};

export const SubscriptionTargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    authorizedPrincipals: Schema_Array(
      Schema_String.check(schemaPattern_18),
    ).check(isMinLength(1), isMaxLength(20)),
    domainId: Schema_String.check(schemaPattern),
    projectId: Schema_String.check(schemaPattern_2),
    environmentId: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    type: Schema_String,
    createdBy: Schema_String,
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    manageAccessRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    applicableAssetTypes: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
    ),
    subscriptionTargetConfig: Schema_Array(SubscriptionTargetForm),
    provider: Schema_String,
    subscriptionGrantCreationMode: optionalKey(
      optionalRestJsonMember(SubscriptionGrantCreationMode),
    ),
  }).annotate({ identifier: "SubscriptionTargetSummary" }),
);

export type SubscriptionTargetSummary = {
  readonly id: typeof Schema_String.Type;
  readonly authorizedPrincipals: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly manageAccessRole?: typeof Schema_String.Type;
  readonly applicableAssetTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly subscriptionTargetConfig: ReadonlyArray<SubscriptionTargetForm>;
  readonly provider: typeof Schema_String.Type;
  readonly subscriptionGrantCreationMode?: SubscriptionGrantCreationMode;
};

export const CreateUserProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    userIdentifier: Schema_String.check(schemaPattern_20),
    userType: optionalKey(optionalRestJsonMember(UserType)),
    sessionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(64)),
      ),
    ),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateUserProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly userIdentifier: typeof Schema_String.Type;
  readonly userType?: UserType;
  readonly sessionName?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetUserProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    userIdentifier: Schema_String.check(schemaPattern_20),
    type: optionalKey(optionalRestJsonMember(UserProfileType)),
    sessionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type GetUserProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly userIdentifier: typeof Schema_String.Type;
  readonly type?: UserProfileType;
  readonly sessionName?: typeof Schema_String.Type;
};

export const UpdateUserProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    userIdentifier: Schema_String.check(schemaPattern_20),
    type: optionalKey(optionalRestJsonMember(UserProfileType)),
    status: UserProfileStatus,
    sessionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type UpdateUserProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly userIdentifier: typeof Schema_String.Type;
  readonly type?: UserProfileType;
  readonly status: UserProfileStatus;
  readonly sessionName?: typeof Schema_String.Type;
};

export const DeleteLineageEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      processingStatus: optionalKey(
        optionalRestJsonMember(LineageEventProcessingStatus),
      ),
    }),
  );

export type DeleteLineageEventResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly domainId?: typeof Schema_String.Type;
  readonly processingStatus?: LineageEventProcessingStatus;
};

export const GetLineageEventOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    event: optionalKey(Schema_Uint8Array.annotate({ expected: "Uint8Array" })),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    processingStatus: optionalKey(
      optionalRestJsonMember(LineageEventProcessingStatus),
    ),
    eventTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetLineageEventOutput = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly event?: typeof Schema_Uint8Array.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly processingStatus?: LineageEventProcessingStatus;
  readonly eventTime?: typeof Schema_Number.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const LineageInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: optionalKey(optionalRestJsonMember(Schema_String)),
    eventStatus: optionalKey(
      optionalRestJsonMember(LineageEventProcessingStatus),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LineageInfo" }),
);

export type LineageInfo = {
  readonly eventId?: typeof Schema_String.Type;
  readonly eventStatus?: LineageEventProcessingStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const DeleteTimeSeriesDataPointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityIdentifier: Schema_String.check(schemaPattern_2),
      entityType: TimeSeriesEntityType,
      formName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type DeleteTimeSeriesDataPointsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityType: TimeSeriesEntityType;
  readonly formName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetTimeSeriesDataPointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityIdentifier: Schema_String.check(schemaPattern_2),
      entityType: TimeSeriesEntityType,
      identifier: Schema_String.check(schemaPattern_2),
      formName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    }),
);

export type GetTimeSeriesDataPointInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityType: TimeSeriesEntityType;
  readonly identifier: typeof Schema_String.Type;
  readonly formName: typeof Schema_String.Type;
};

export const ListTimeSeriesDataPointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityIdentifier: Schema_String.check(schemaPattern_2),
      entityType: TimeSeriesEntityType,
      formName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      startedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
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

export type ListTimeSeriesDataPointsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityType: TimeSeriesEntityType;
  readonly formName: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly endedAt?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const GetDataExportConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      isExportEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      status: optionalKey(optionalRestJsonMember(ConfigurationStatus)),
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      s3TableBucketArn: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetDataExportConfigurationResponseContent = {
  readonly isExportEnabled?: typeof Schema_Boolean.Type;
  readonly status?: ConfigurationStatus;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly s3TableBucketArn?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const PutDataExportConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      enableExport: Schema_Boolean,
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type PutDataExportConfigurationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly enableExport: typeof Schema_Boolean.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetFormTypeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_14,
    ),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    model: Model,
    owningProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    originDomainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    originProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    status: optionalKey(optionalRestJsonMember(FormTypeStatus)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    imports: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Import).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }),
);

export type GetFormTypeResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly model: Model;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly originDomainId?: typeof Schema_String.Type;
  readonly originProjectId?: typeof Schema_String.Type;
  readonly status?: FormTypeStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly imports?: ReadonlyArray<Import>;
};

export const FormTypeData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_14,
    ),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    model: optionalKey(optionalRestJsonMember(Model)),
    status: optionalKey(optionalRestJsonMember(FormTypeStatus)),
    owningProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    originDomainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    originProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    imports: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Import).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "FormTypeData" }),
);

export type FormTypeData = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly model?: Model;
  readonly status?: FormTypeStatus;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly originDomainId?: typeof Schema_String.Type;
  readonly originProjectId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly imports?: ReadonlyArray<Import>;
};

export const JobRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    jobId: optionalKey(optionalRestJsonMember(Schema_String)),
    jobType: optionalKey(optionalRestJsonMember(JobType)),
    runId: optionalKey(optionalRestJsonMember(Schema_String)),
    runMode: optionalKey(optionalRestJsonMember(JobRunMode)),
    status: optionalKey(optionalRestJsonMember(JobRunStatus)),
    error: optionalKey(optionalRestJsonMember(JobRunError)),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobRunSummary" }),
);

export type JobRunSummary = {
  readonly domainId?: typeof Schema_String.Type;
  readonly jobId?: typeof Schema_String.Type;
  readonly jobType?: JobType;
  readonly runId?: typeof Schema_String.Type;
  readonly runMode?: JobRunMode;
  readonly status?: JobRunStatus;
  readonly error?: JobRunError;
  readonly createdBy?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
};

export const GetLineageNodeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_String.check(schemaPattern_2),
      typeName: Schema_String,
      typeRevision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      sourceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      eventTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      formsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      upstreamNodes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LineageNodeReference).check(isMaxLength(100)),
        ),
      ),
      downstreamNodes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LineageNodeReference).check(isMaxLength(100)),
        ),
      ),
    }),
);

export type GetLineageNodeResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly typeName: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly sourceIdentifier?: typeof Schema_String.Type;
  readonly eventTimestamp?: typeof Schema_Number.Type;
  readonly formsOutput?: ReadonlyArray<FormOutput>;
  readonly upstreamNodes?: ReadonlyArray<LineageNodeReference>;
  readonly downstreamNodes?: ReadonlyArray<LineageNodeReference>;
};

export const GetMetadataGenerationRunInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      type: optionalKey(optionalRestJsonMember(MetadataGenerationRunType)),
    }),
);

export type GetMetadataGenerationRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly type?: MetadataGenerationRunType;
};

export const ListMetadataGenerationRunsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      status: optionalKey(optionalRestJsonMember(MetadataGenerationRunStatus)),
      type: optionalKey(optionalRestJsonMember(MetadataGenerationRunType)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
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
      targetIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
);

export type ListMetadataGenerationRunsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly status?: MetadataGenerationRunStatus;
  readonly type?: MetadataGenerationRunType;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly targetIdentifier?: typeof Schema_String.Type;
};

export const StartMetadataGenerationRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_2),
      status: optionalKey(optionalRestJsonMember(MetadataGenerationRunStatus)),
      type: optionalKey(optionalRestJsonMember(MetadataGenerationRunType)),
      types: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetadataGenerationRunType).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      owningProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
  );

export type StartMetadataGenerationRunResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly status?: MetadataGenerationRunStatus;
  readonly type?: MetadataGenerationRunType;
  readonly types?: ReadonlyArray<MetadataGenerationRunType>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly owningProjectId?: typeof Schema_String.Type;
};

export const MetadataGenerationRunTypeStat = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: MetadataGenerationRunType,
      status: MetadataGenerationRunStatus,
      errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MetadataGenerationRunTypeStat" }),
);

export type MetadataGenerationRunTypeStat = {
  readonly type: MetadataGenerationRunType;
  readonly status: MetadataGenerationRunStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const StartNotebookExportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    notebookIdentifier: Schema_String.check(schemaPattern_2),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    fileFormat: FileFormat,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartNotebookExportInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly notebookIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly fileFormat: FileFormat;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StartNotebookExportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      domainId: Schema_String.check(schemaPattern),
      owningProjectId: Schema_String.check(schemaPattern_2),
      notebookId: Schema_String.check(schemaPattern_2),
      fileFormat: FileFormat,
      status: NotebookExportStatus,
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type StartNotebookExportResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly notebookId: typeof Schema_String.Type;
  readonly fileFormat: FileFormat;
  readonly status: NotebookExportStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
};

export const StopNotebookRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      domainId: Schema_String.check(schemaPattern),
      owningProjectId: Schema_String.check(schemaPattern_2),
      status: NotebookRunStatus,
    }),
);

export type StopNotebookRunResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly status: NotebookRunStatus;
};

export const GetTimeSeriesDataPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      entityId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      entityType: optionalKey(optionalRestJsonMember(TimeSeriesEntityType)),
      formName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      form: optionalKey(optionalRestJsonMember(TimeSeriesDataPointFormOutput)),
    }),
  );

export type GetTimeSeriesDataPointResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly entityId?: typeof Schema_String.Type;
  readonly entityType?: TimeSeriesEntityType;
  readonly formName?: typeof Schema_String.Type;
  readonly form?: TimeSeriesDataPointFormOutput;
};

export const PostTimeSeriesDataPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      entityId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      entityType: optionalKey(optionalRestJsonMember(TimeSeriesEntityType)),
      forms: optionalKey(
        optionalRestJsonMember(Schema_Array(TimeSeriesDataPointFormOutput)),
      ),
    }),
  );

export type PostTimeSeriesDataPointsResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly entityId?: typeof Schema_String.Type;
  readonly entityType?: TimeSeriesEntityType;
  readonly forms?: ReadonlyArray<TimeSeriesDataPointFormOutput>;
};

export const ListAccountPoolsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortFieldAccountPool)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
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

export type ListAccountPoolsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly sortBy?: SortFieldAccountPool;
  readonly sortOrder?: SortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListJobRunsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    jobIdentifier: Schema_String.check(schemaPattern_2),
    status: optionalKey(optionalRestJsonMember(JobRunStatus)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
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

export type ListJobRunsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly jobIdentifier: typeof Schema_String.Type;
  readonly status?: JobRunStatus;
  readonly sortOrder?: SortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListLineageEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    maxResults: optionalKey(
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
    timestampAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    timestampBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    processingStatus: optionalKey(
      optionalRestJsonMember(LineageEventProcessingStatus),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListLineageEventsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly timestampAfter?: typeof Schema_Number.Type;
  readonly timestampBefore?: typeof Schema_Number.Type;
  readonly processingStatus?: LineageEventProcessingStatus;
  readonly sortOrder?: SortOrder;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListNotebookRunsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    notebookIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    status: optionalKey(optionalRestJsonMember(NotebookRunStatus)),
    scheduleIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    maxResults: optionalKey(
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
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListNotebookRunsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly notebookIdentifier?: typeof Schema_String.Type;
  readonly status?: NotebookRunStatus;
  readonly scheduleIdentifier?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly sortOrder?: SortOrder;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    order: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "SearchSort" }),
);

export type SearchSort = {
  readonly attribute: typeof Schema_String.Type;
  readonly order?: SortOrder;
};

export const ListAccountsInAccountPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AccountInfo).check(isMinLength(1), isMaxLength(25)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListAccountsInAccountPoolResponseContent = {
  readonly items?: ReadonlyArray<AccountInfo>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssetRevisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(AssetRevision))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListAssetRevisionsResponseContent = {
  readonly items?: ReadonlyArray<AssetRevision>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListConnectionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortFieldConnection)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
    ),
    environmentIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    projectIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    type: optionalKey(optionalRestJsonMember(ConnectionType)),
    scope: optionalKey(optionalRestJsonMember(ConnectionScope)),
  }),
);

export type ListConnectionsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortBy?: SortFieldConnection;
  readonly sortOrder?: SortOrder;
  readonly name?: typeof Schema_String.Type;
  readonly environmentIdentifier?: typeof Schema_String.Type;
  readonly projectIdentifier?: typeof Schema_String.Type;
  readonly type?: ConnectionType;
  readonly scope?: ConnectionScope;
};

export const ListDataProductRevisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(DataProductRevision),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListDataProductRevisionsResponseContent = {
  readonly items: ReadonlyArray<DataProductRevision>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDataSourceRunActivitiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      status: optionalKey(optionalRestJsonMember(DataAssetActivityStatus)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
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

export type ListDataSourceRunActivitiesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly status?: DataAssetActivityStatus;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDomainUnitsForParentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(DomainUnitSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListDomainUnitsForParentResponseContent = {
  readonly items: ReadonlyArray<DomainUnitSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEnvironmentProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(EnvironmentProfileSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListEnvironmentProfilesResponseContent = {
  readonly items: ReadonlyArray<EnvironmentProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListLineageNodeHistoryInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(2086)),
      direction: optionalKey(optionalRestJsonMember(EdgeDirection)),
      eventTimestampGTE: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      eventTimestampLTE: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }),
);

export type ListLineageNodeHistoryInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly direction?: EdgeDirection;
  readonly eventTimestampGTE?: typeof Schema_Number.Type;
  readonly eventTimestampLTE?: typeof Schema_Number.Type;
  readonly sortOrder?: SortOrder;
};

export const ListLineageNodeHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nodes: optionalKey(
        optionalRestJsonMember(Schema_Array(LineageNodeSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListLineageNodeHistoryResponseContent = {
  readonly nodes?: ReadonlyArray<LineageNodeSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListNotebooksInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    maxResults: optionalKey(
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
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(SortKey)),
    status: optionalKey(optionalRestJsonMember(NotebookStatus)),
    type: optionalKey(optionalRestJsonMember(NotebookType)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListNotebooksInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: SortKey;
  readonly status?: NotebookStatus;
  readonly type?: NotebookType;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSubscriptionGrantsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      subscriptionTargetId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      subscribedListingId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      subscriptionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      owningProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      owningIamPrincipalArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_24,
          ),
        ),
      ),
      owningUserId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      owningGroupId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      requesterId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      sortBy: optionalKey(optionalRestJsonMember(SortKey)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListSubscriptionGrantsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly subscriptionTargetId?: typeof Schema_String.Type;
  readonly subscribedListingId?: typeof Schema_String.Type;
  readonly subscriptionId?: typeof Schema_String.Type;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly owningIamPrincipalArn?: typeof Schema_String.Type;
  readonly owningUserId?: typeof Schema_String.Type;
  readonly owningGroupId?: typeof Schema_String.Type;
  readonly requesterId?: typeof Schema_String.Type;
  readonly sortBy?: SortKey;
  readonly sortOrder?: SortOrder;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSubscriptionRequestsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      status: optionalKey(optionalRestJsonMember(SubscriptionRequestStatus)),
      subscribedListingId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      owningProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      owningIamPrincipalArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_24,
          ),
        ),
      ),
      approverProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      owningUserId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      owningGroupId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      requesterId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      sortBy: optionalKey(optionalRestJsonMember(SortKey)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListSubscriptionRequestsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly status?: SubscriptionRequestStatus;
  readonly subscribedListingId?: typeof Schema_String.Type;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly owningIamPrincipalArn?: typeof Schema_String.Type;
  readonly approverProjectId?: typeof Schema_String.Type;
  readonly owningUserId?: typeof Schema_String.Type;
  readonly owningGroupId?: typeof Schema_String.Type;
  readonly requesterId?: typeof Schema_String.Type;
  readonly sortBy?: SortKey;
  readonly sortOrder?: SortOrder;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSubscriptionTargetsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      sortBy: optionalKey(optionalRestJsonMember(SortKey)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListSubscriptionTargetsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly sortBy?: SortKey;
  readonly sortOrder?: SortOrder;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    subscriptionRequestIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    status: optionalKey(optionalRestJsonMember(SubscriptionStatus)),
    subscribedListingId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    owningProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    owningIamPrincipalArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_24,
        ),
      ),
    ),
    owningUserId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    owningGroupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    approverProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    requesterId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortKey)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListSubscriptionsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly subscriptionRequestIdentifier?: typeof Schema_String.Type;
  readonly status?: SubscriptionStatus;
  readonly subscribedListingId?: typeof Schema_String.Type;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly owningIamPrincipalArn?: typeof Schema_String.Type;
  readonly owningUserId?: typeof Schema_String.Type;
  readonly owningGroupId?: typeof Schema_String.Type;
  readonly approverProjectId?: typeof Schema_String.Type;
  readonly requesterId?: typeof Schema_String.Type;
  readonly sortBy?: SortKey;
  readonly sortOrder?: SortOrder;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListNotificationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    type: NotificationType,
    afterTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    beforeTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    subjects: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    taskStatus: optionalKey(optionalRestJsonMember(TaskStatus)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListNotificationsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly type: NotificationType;
  readonly afterTimestamp?: typeof Schema_Number.Type;
  readonly beforeTimestamp?: typeof Schema_Number.Type;
  readonly subjects?: ReadonlyArray<typeof Schema_String.Type>;
  readonly taskStatus?: TaskStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProjectMembershipsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      projectIdentifier: Schema_String.check(schemaPattern_2),
      sortBy: optionalKey(optionalRestJsonMember(SortFieldProject)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      maxResults: optionalKey(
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

export type ListProjectMembershipsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly sortBy?: SortFieldProject;
  readonly sortOrder?: SortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListProjectProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    sortBy: optionalKey(optionalRestJsonMember(SortFieldProject)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    maxResults: optionalKey(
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

export type ListProjectProfilesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly sortBy?: SortFieldProject;
  readonly sortOrder?: SortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const PostTimeSeriesDataPointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityIdentifier: Schema_String.check(schemaPattern_2),
      entityType: TimeSeriesEntityType,
      forms: Schema_Array(TimeSeriesDataPointFormInput),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type PostTimeSeriesDataPointsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly entityType: TimeSeriesEntityType;
  readonly forms: ReadonlyArray<TimeSeriesDataPointFormInput>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const SearchGroupProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    groupType: GroupSearchType,
    searchText: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type SearchGroupProfilesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly groupType: GroupSearchType;
  readonly searchText?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchUserProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    userType: UserSearchType,
    searchText: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type SearchUserProfilesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly userType: UserSearchType;
  readonly searchText?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateSubscriptionGrantStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      assetIdentifier: Schema_String.check(schemaPattern_2),
      status: SubscriptionGrantStatus,
      failureCause: optionalKey(optionalRestJsonMember(FailureCause)),
      targetName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateSubscriptionGrantStatusInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly assetIdentifier: typeof Schema_String.Type;
  readonly status: SubscriptionGrantStatus;
  readonly failureCause?: FailureCause;
  readonly targetName?: typeof Schema_String.Type;
};

export const AcceptRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rule: optionalKey(optionalRestJsonMember(AcceptRuleBehavior)),
    threshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AcceptRule" }),
);

export type AcceptRule = {
  readonly rule?: AcceptRuleBehavior;
  readonly threshold?: typeof Schema_Number.Type;
};

export const OwnerProperties = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        user: OwnerUserProperties,
      }).annotate({ title: "user" }),
      Struct({
        group: OwnerGroupProperties,
      }).annotate({ title: "group" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OwnerProperties" }),
);

export type OwnerProperties =
  | {
      readonly user: OwnerUserProperties;
    }
  | {
      readonly group: OwnerGroupProperties;
    };

export const PolicyGrantDetail = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        createDomainUnit: CreateDomainUnitPolicyGrantDetail,
      }).annotate({ title: "createDomainUnit" }),
      Struct({
        overrideDomainUnitOwners: OverrideDomainUnitOwnersPolicyGrantDetail,
      }).annotate({ title: "overrideDomainUnitOwners" }),
      Struct({
        addToProjectMemberPool: AddToProjectMemberPoolPolicyGrantDetail,
      }).annotate({ title: "addToProjectMemberPool" }),
      Struct({
        overrideProjectOwners: OverrideProjectOwnersPolicyGrantDetail,
      }).annotate({ title: "overrideProjectOwners" }),
      Struct({
        createGlossary: CreateGlossaryPolicyGrantDetail,
      }).annotate({ title: "createGlossary" }),
      Struct({
        createFormType: CreateFormTypePolicyGrantDetail,
      }).annotate({ title: "createFormType" }),
      Struct({
        createAssetType: CreateAssetTypePolicyGrantDetail,
      }).annotate({ title: "createAssetType" }),
      Struct({
        createProject: CreateProjectPolicyGrantDetail,
      }).annotate({ title: "createProject" }),
      Struct({
        createEnvironmentProfile: CreateEnvironmentProfilePolicyGrantDetail,
      }).annotate({ title: "createEnvironmentProfile" }),
      Struct({
        delegateCreateEnvironmentProfile: Unit,
      }).annotate({ title: "delegateCreateEnvironmentProfile" }),
      Struct({
        createEnvironment: Unit,
      }).annotate({ title: "createEnvironment" }),
      Struct({
        createEnvironmentFromBlueprint: Unit,
      }).annotate({ title: "createEnvironmentFromBlueprint" }),
      Struct({
        createProjectFromProjectProfile:
          CreateProjectFromProjectProfilePolicyGrantDetail,
      }).annotate({ title: "createProjectFromProjectProfile" }),
      Struct({
        useAssetType: UseAssetTypePolicyGrantDetail,
      }).annotate({ title: "useAssetType" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyGrantDetail" }),
);

export type PolicyGrantDetail =
  | {
      readonly createDomainUnit: CreateDomainUnitPolicyGrantDetail;
    }
  | {
      readonly overrideDomainUnitOwners: OverrideDomainUnitOwnersPolicyGrantDetail;
    }
  | {
      readonly addToProjectMemberPool: AddToProjectMemberPoolPolicyGrantDetail;
    }
  | {
      readonly overrideProjectOwners: OverrideProjectOwnersPolicyGrantDetail;
    }
  | {
      readonly createGlossary: CreateGlossaryPolicyGrantDetail;
    }
  | {
      readonly createFormType: CreateFormTypePolicyGrantDetail;
    }
  | {
      readonly createAssetType: CreateAssetTypePolicyGrantDetail;
    }
  | {
      readonly createProject: CreateProjectPolicyGrantDetail;
    }
  | {
      readonly createEnvironmentProfile: CreateEnvironmentProfilePolicyGrantDetail;
    }
  | {
      readonly delegateCreateEnvironmentProfile: Unit;
    }
  | {
      readonly createEnvironment: Unit;
    }
  | {
      readonly createEnvironmentFromBlueprint: Unit;
    }
  | {
      readonly createProjectFromProjectProfile: CreateProjectFromProjectProfilePolicyGrantDetail;
    }
  | {
      readonly useAssetType: UseAssetTypePolicyGrantDetail;
    };

export const AccountSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        accounts: Schema_Array(AccountInfo).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      }).annotate({ title: "accounts" }),
      Struct({
        customAccountPoolHandler: CustomAccountPoolHandler,
      }).annotate({ title: "customAccountPoolHandler" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AccountSource" }),
);

export type AccountSource =
  | {
      readonly accounts: ReadonlyArray<AccountInfo>;
    }
  | {
      readonly customAccountPoolHandler: CustomAccountPoolHandler;
    };

export const PredictionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    businessNameGeneration: optionalKey(
      optionalRestJsonMember(BusinessNameGenerationConfiguration),
    ),
  }).annotate({ identifier: "PredictionConfiguration" }),
);

export type PredictionConfiguration = {
  readonly businessNameGeneration?: BusinessNameGenerationConfiguration;
};

export const FormsInputMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FormEntryInput).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_26,
      ),
    ).annotate({
      identifier: "FormsInputMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FormsInputMap = Readonly<
  Record<typeof Schema_String.Type, FormEntryInput>
>;

export const FormsOutputMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FormEntryOutput).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_26,
      ),
    ).annotate({
      identifier: "FormsOutputMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FormsOutputMap = Readonly<
  Record<typeof Schema_String.Type, FormEntryOutput>
>;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    classification: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(64), schemaPattern_29),
      ),
    ),
    properties: optionalKey(optionalRestJsonMember(PropertyMap)),
  }).annotate({ identifier: "Configuration" }),
);

export type Configuration = {
  readonly classification?: typeof Schema_String.Type;
  readonly properties?: PropertyMap;
};

export const DataProductItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    itemType: DataProductItemType,
    identifier: Schema_String.check(schemaPattern_2),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "DataProductItem" }),
);

export type DataProductItem = {
  readonly itemType: DataProductItemType;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timezone: optionalKey(optionalRestJsonMember(Timezone)),
    schedule: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_30,
        ),
      ),
    ),
  }).annotate({ identifier: "ScheduleConfiguration", format: "password" }),
);

export type ScheduleConfiguration = {
  readonly timezone?: Timezone;
  readonly schedule?: typeof Schema_String.Type;
};

export const LineageSyncInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timezone: optionalKey(optionalRestJsonMember(Timezone)),
    enabled: Schema_Boolean,
    schedule: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_54,
        ),
      ),
    ),
  }).annotate({ identifier: "LineageSyncInput" }),
);

export type LineageSyncInput = {
  readonly timezone?: Timezone;
  readonly enabled: typeof Schema_Boolean.Type;
  readonly schedule?: typeof Schema_String.Type;
};

export const LineageSyncOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lineageJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    timezone: optionalKey(optionalRestJsonMember(Timezone)),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    schedule: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_54,
        ),
      ),
    ),
  }).annotate({ identifier: "LineageSyncOutput" }),
);

export type LineageSyncOutput = {
  readonly lineageJobId?: typeof Schema_String.Type;
  readonly timezone?: Timezone;
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly schedule?: typeof Schema_String.Type;
};

export const DataSourceErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorType: DataSourceErrorType,
    errorDetail: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataSourceErrorMessage" }),
);

export type DataSourceErrorMessage = {
  readonly errorType: DataSourceErrorType;
  readonly errorDetail?: typeof Schema_String.Type;
};

export const SingleSignOn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(AuthType)),
    userAssignment: optionalKey(optionalRestJsonMember(UserAssignment)),
    idcInstanceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
  }).annotate({ identifier: "SingleSignOn" }),
);

export type SingleSignOn = {
  readonly type?: AuthType;
  readonly userAssignment?: UserAssignment;
  readonly idcInstanceArn?: typeof Schema_String.Type;
};

export const DomainUnitOwnerProperties = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        user: DomainUnitUserProperties,
      }).annotate({ title: "user" }),
      Struct({
        group: DomainUnitGroupProperties,
      }).annotate({ title: "group" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DomainUnitOwnerProperties" }),
);

export type DomainUnitOwnerProperties =
  | {
      readonly user: DomainUnitUserProperties;
    }
  | {
      readonly group: DomainUnitGroupProperties;
    };

export const ConfigurableEnvironmentAction = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: Schema_String,
      auth: optionalKey(
        optionalRestJsonMember(ConfigurableActionTypeAuthorization),
      ),
      parameters: Schema_Array(ConfigurableActionParameter),
    }).annotate({ identifier: "ConfigurableEnvironmentAction" }),
);

export type ConfigurableEnvironmentAction = {
  readonly type: typeof Schema_String.Type;
  readonly auth?: ConfigurableActionTypeAuthorization;
  readonly parameters: ReadonlyArray<ConfigurableActionParameter>;
};

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(optionalRestJsonMember(Schema_String)),
    deploymentType: optionalKey(optionalRestJsonMember(DeploymentType)),
    deploymentStatus: optionalKey(optionalRestJsonMember(DeploymentStatus)),
    failureReason: optionalKey(optionalRestJsonMember(EnvironmentError)),
    messages: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    isDeploymentComplete: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = {
  readonly deploymentId?: typeof Schema_String.Type;
  readonly deploymentType?: DeploymentType;
  readonly deploymentStatus?: DeploymentStatus;
  readonly failureReason?: EnvironmentError;
  readonly messages?: ReadonlyArray<typeof Schema_String.Type>;
  readonly isDeploymentComplete?: typeof Schema_Boolean.Type;
};

export const EnvironmentFailureReasons = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(EnvironmentError)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EnvironmentFailureReasons",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentFailureReasons = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<EnvironmentError>>
>;

export const ProvisioningProperties = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cloudFormation: CloudFormationProperties,
      }).annotate({ title: "cloudFormation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProvisioningProperties" }),
);

export type ProvisioningProperties = {
  readonly cloudFormation: CloudFormationProperties;
};

export const ActionParameters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        awsConsoleLink: AwsConsoleLinkParameters,
      }).annotate({ title: "awsConsoleLink" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ActionParameters" }),
);

export type ActionParameters = {
  readonly awsConsoleLink: AwsConsoleLinkParameters;
};

export const EnvironmentConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    packageConfig: optionalKey(optionalRestJsonMember(PackageConfig)),
  }).annotate({ identifier: "EnvironmentConfig" }),
);

export type EnvironmentConfig = {
  readonly imageVersion?: typeof Schema_String.Type;
  readonly packageConfig?: PackageConfig;
};

export const EnvironmentConfigurationUserParameter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      environmentBlueprintId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      environmentResolvedAccount: optionalKey(
        optionalRestJsonMember(EnvironmentResolvedAccount),
      ),
      environmentConfigurationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      environmentParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentParameter)),
      ),
    }).annotate({ identifier: "EnvironmentConfigurationUserParameter" }),
  );

export type EnvironmentConfigurationUserParameter = {
  readonly environmentId?: typeof Schema_String.Type;
  readonly environmentBlueprintId?: typeof Schema_String.Type;
  readonly environmentResolvedAccount?: EnvironmentResolvedAccount;
  readonly environmentConfigurationName?: typeof Schema_String.Type;
  readonly environmentParameters?: ReadonlyArray<EnvironmentParameter>;
};

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_25,
    ),
    value: Schema_String.check(isMaxCodePoints(256), schemaPattern_32),
    source: ResourceTagSource,
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
  readonly source: ResourceTagSource;
};

export const RuleTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        domainUnitTarget: DomainUnitTarget,
      }).annotate({ title: "domainUnitTarget" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleTarget" }),
);

export type RuleTarget = {
  readonly domainUnitTarget: DomainUnitTarget;
};

export const GrantedEntityInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        listing: ListingRevisionInput,
      }).annotate({ title: "listing" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GrantedEntityInput" }),
);

export type GrantedEntityInput = {
  readonly listing: ListingRevisionInput;
};

export const SubscribedPrincipalInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        project: SubscribedProjectInput,
      }).annotate({ title: "project" }),
      Struct({
        user: SubscribedUserInput,
      }).annotate({ title: "user" }),
      Struct({
        group: SubscribedGroupInput,
      }).annotate({ title: "group" }),
      Struct({
        iam: SubscribedIamPrincipalInput,
      }).annotate({ title: "iam" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SubscribedPrincipalInput" }),
);

export type SubscribedPrincipalInput =
  | {
      readonly project: SubscribedProjectInput;
    }
  | {
      readonly user: SubscribedUserInput;
    }
  | {
      readonly group: SubscribedGroupInput;
    }
  | {
      readonly iam: SubscribedIamPrincipalInput;
    };

export const GrantedEntity = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        listing: ListingRevision,
      }).annotate({ title: "listing" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GrantedEntity" }),
);

export type GrantedEntity = {
  readonly listing: ListingRevision;
};

export const UserProfileDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        iam: IamUserProfileDetails,
      }).annotate({ title: "iam" }),
      Struct({
        sso: SsoUserProfileDetails,
      }).annotate({ title: "sso" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UserProfileDetails" }),
);

export type UserProfileDetails =
  | {
      readonly iam: IamUserProfileDetails;
    }
  | {
      readonly sso: SsoUserProfileDetails;
    };

export const AssetOwnershipTransfer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: AssetOwnershipTransferStatus,
    sourceProjectId: Schema_String.check(schemaPattern_2),
    targetProjectId: Schema_String.check(schemaPattern_2),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssetOwnershipTransfer" }),
);

export type AssetOwnershipTransfer = {
  readonly status: AssetOwnershipTransferStatus;
  readonly sourceProjectId: typeof Schema_String.Type;
  readonly targetProjectId: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const DataSourceRunLineageSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      importStatus: optionalKey(optionalRestJsonMember(LineageImportStatus)),
    }).annotate({ identifier: "DataSourceRunLineageSummary" }),
);

export type DataSourceRunLineageSummary = {
  readonly importStatus?: LineageImportStatus;
};

export const RegionalParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RegionalParameter).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_23,
      ),
    ).annotate({
      identifier: "RegionalParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionalParameterMap = Readonly<
  Record<typeof Schema_String.Type, RegionalParameter>
>;

export const ResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String,
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    region: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_23,
    ),
    parameters: ResourceConfigurationParameterMap,
  }).annotate({ identifier: "ResourceConfiguration" }),
);

export type ResourceConfiguration = {
  readonly identifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly parameters: ResourceConfigurationParameterMap;
};

export const PutResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    region: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_23,
    ),
    parameters: ResourceConfigurationParameterMap,
  }).annotate({ identifier: "PutResourceConfiguration" }),
);

export type PutResourceConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly parameters: ResourceConfigurationParameterMap;
};

export const ProvisioningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        lakeFormationConfiguration: LakeFormationConfiguration,
      }).annotate({ title: "lakeFormationConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProvisioningConfiguration" }),
);

export type ProvisioningConfiguration = {
  readonly lakeFormationConfiguration: LakeFormationConfiguration;
};

export const MetadataGenerationRunTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: MetadataGenerationTargetType,
      identifier: Schema_String,
      revision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }).annotate({ identifier: "MetadataGenerationRunTarget" }),
);

export type MetadataGenerationRunTarget = {
  readonly type: MetadataGenerationTargetType;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
};

export const OutputLocation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: S3Destination,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutputLocation" }),
);

export type OutputLocation = {
  readonly s3: S3Destination;
};

export const NetworkConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkAccessType: NetworkAccessType,
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(10)),
      ),
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String).check(isMaxLength(5))),
    ),
  }).annotate({ identifier: "NetworkConfig" }),
);

export type NetworkConfig = {
  readonly networkAccessType: NetworkAccessType;
  readonly vpcId?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const NotificationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    notifyOn: Schema_Array(NotifyOnState).check(
      isMinLength(0),
      isMaxLength(7),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "NotificationConfig" }),
);

export type NotificationConfig = {
  readonly notifyOn: ReadonlyArray<NotifyOnState>;
};

export const TriggerSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(TriggerSourceType)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TriggerSource" }),
);

export type TriggerSource = {
  readonly type?: TriggerSourceType;
  readonly name?: typeof Schema_String.Type;
};

export const OwnerPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        user: OwnerUserPropertiesOutput,
      }).annotate({ title: "user" }),
      Struct({
        group: OwnerGroupPropertiesOutput,
      }).annotate({ title: "group" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OwnerPropertiesOutput" }),
);

export type OwnerPropertiesOutput =
  | {
      readonly user: OwnerUserPropertiesOutput;
    }
  | {
      readonly group: OwnerGroupPropertiesOutput;
    };

export const RejectRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rule: optionalKey(optionalRestJsonMember(RejectRuleBehavior)),
    threshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RejectRule" }),
);

export type RejectRule = {
  readonly rule?: RejectRuleBehavior;
  readonly threshold?: typeof Schema_Number.Type;
};

export const FilterClause: Codec<FilterClause> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          filter: Filter,
        }).annotate({ title: "filter" }),
        Struct({
          and: Schema_Array(
            suspend((): Codec<FilterClause> => FilterClause),
          ).check(isMinLength(1), isMaxLength(100)),
        }).annotate({ title: "and" }),
        Struct({
          or: Schema_Array(
            suspend((): Codec<FilterClause> => FilterClause),
          ).check(isMinLength(1), isMaxLength(100)),
        }).annotate({ title: "or" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "FilterClause" }),
  );

export type FilterClause =
  | {
      readonly filter: Filter;
    }
  | {
      readonly and: ReadonlyArray<FilterClause>;
    }
  | {
      readonly or: ReadonlyArray<FilterClause>;
    };

export const AggregationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    displayValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    items: optionalKey(
      optionalRestJsonMember(Schema_Array(AggregationOutputItem)),
    ),
  }).annotate({ identifier: "AggregationOutput" }),
);

export type AggregationOutput = {
  readonly attribute?: typeof Schema_String.Type;
  readonly displayValue?: typeof Schema_String.Type;
  readonly items?: ReadonlyArray<AggregationOutputItem>;
};

export const Permissions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: Schema_Array(S3Permission),
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Permissions" }),
);

export type Permissions = {
  readonly s3: ReadonlyArray<S3Permission>;
};

export const UserPolicyGrantPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        userIdentifier: Schema_String.check(schemaPattern_20),
      }).annotate({ title: "userIdentifier" }),
      Struct({
        allUsersGrantFilter: AllUsersGrantFilter,
      }).annotate({ title: "allUsersGrantFilter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UserPolicyGrantPrincipal" }),
);

export type UserPolicyGrantPrincipal =
  | {
      readonly userIdentifier: typeof Schema_String.Type;
    }
  | {
      readonly allUsersGrantFilter: AllUsersGrantFilter;
    };

export const SparkGluePropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    additionalArgs: optionalKey(optionalRestJsonMember(SparkGlueArgs)),
    glueConnectionName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    glueConnectionNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(64))).check(
          isMinLength(1),
          isMaxLength(16),
        ),
      ),
    ),
    glueVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    idleTimeout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    javaVirtualEnv: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    numberOfWorkers: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pythonVirtualEnv: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    workerType: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "SparkGluePropertiesInput" }),
);

export type SparkGluePropertiesInput = {
  readonly additionalArgs?: SparkGlueArgs;
  readonly glueConnectionName?: typeof Schema_String.Type;
  readonly glueConnectionNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly glueVersion?: typeof Schema_String.Type;
  readonly idleTimeout?: typeof Schema_Number.Type;
  readonly javaVirtualEnv?: typeof Schema_String.Type;
  readonly numberOfWorkers?: typeof Schema_Number.Type;
  readonly pythonVirtualEnv?: typeof Schema_String.Type;
  readonly workerType?: typeof Schema_String.Type;
};

export const SparkGluePropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    additionalArgs: optionalKey(optionalRestJsonMember(SparkGlueArgs)),
    glueConnectionName: optionalKey(optionalRestJsonMember(Schema_String)),
    glueConnectionNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(64))).check(
          isMinLength(1),
          isMaxLength(16),
        ),
      ),
    ),
    glueVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    idleTimeout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    javaVirtualEnv: optionalKey(optionalRestJsonMember(Schema_String)),
    numberOfWorkers: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pythonVirtualEnv: optionalKey(optionalRestJsonMember(Schema_String)),
    workerType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SparkGluePropertiesOutput" }),
);

export type SparkGluePropertiesOutput = {
  readonly additionalArgs?: SparkGlueArgs;
  readonly glueConnectionName?: typeof Schema_String.Type;
  readonly glueConnectionNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly glueVersion?: typeof Schema_String.Type;
  readonly idleTimeout?: typeof Schema_Number.Type;
  readonly javaVirtualEnv?: typeof Schema_String.Type;
  readonly numberOfWorkers?: typeof Schema_Number.Type;
  readonly pythonVirtualEnv?: typeof Schema_String.Type;
  readonly workerType?: typeof Schema_String.Type;
};

export const GluePropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ConnectionStatus)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GluePropertiesOutput" }),
);

export type GluePropertiesOutput = {
  readonly status?: ConnectionStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const S3PropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(isMaxCodePoints(2048), schemaPattern_36),
    s3AccessGrantLocationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(64), schemaPattern_39),
      ),
    ),
    registerS3AccessGrantLocation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    status: optionalKey(optionalRestJsonMember(ConnectionStatus)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3PropertiesOutput" }),
);

export type S3PropertiesOutput = {
  readonly s3Uri: typeof Schema_String.Type;
  readonly s3AccessGrantLocationId?: typeof Schema_String.Type;
  readonly registerS3AccessGrantLocation?: typeof Schema_Boolean.Type;
  readonly status?: ConnectionStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const VpcPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcId: Schema_String.check(isMaxCodePoints(32), schemaPattern_42),
    subnetIds: Schema_Array(
      Schema_String.check(isMaxCodePoints(32), schemaPattern_43),
    ).check(isMinLength(1), isMaxLength(16)),
    status: ConnectionStatus,
    securityGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(32), schemaPattern_44),
      ),
    ),
    glueConnectionNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(64))).check(
          isMinLength(1),
          isMaxLength(16),
        ),
      ),
    ),
  }).annotate({ identifier: "VpcPropertiesOutput" }),
);

export type VpcPropertiesOutput = {
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: ConnectionStatus;
  readonly securityGroupId?: typeof Schema_String.Type;
  readonly glueConnectionNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const GitPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codeConnectionArn: Schema_String.check(
      isMaxCodePoints(256),
      schemaPattern_45,
    ),
    repositoryId: Schema_String.check(isMaxCodePoints(256), schemaPattern_46),
    defaultBranch: Schema_String.check(isMaxCodePoints(256), schemaPattern_47),
    status: optionalKey(optionalRestJsonMember(ConnectionStatus)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GitPropertiesOutput" }),
);

export type GitPropertiesOutput = {
  readonly codeConnectionArn: typeof Schema_String.Type;
  readonly repositoryId: typeof Schema_String.Type;
  readonly defaultBranch: typeof Schema_String.Type;
  readonly status?: ConnectionStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const HyperPodPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    orchestrator: optionalKey(optionalRestJsonMember(HyperPodOrchestrator)),
  }).annotate({ identifier: "HyperPodPropertiesOutput" }),
);

export type HyperPodPropertiesOutput = {
  readonly clusterName: typeof Schema_String.Type;
  readonly clusterArn?: typeof Schema_String.Type;
  readonly orchestrator?: HyperPodOrchestrator;
};

export const RedshiftCredentials = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        secretArn: Schema_String.check(schemaPattern_51),
      }).annotate({ title: "secretArn" }),
      Struct({
        usernamePassword: UsernamePassword,
      }).annotate({ title: "usernamePassword" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RedshiftCredentials", format: "password" }),
);

export type RedshiftCredentials =
  | {
      readonly secretArn: typeof Schema_String.Type;
    }
  | {
      readonly usernamePassword: UsernamePassword;
    };

export const SparkEmrPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    computeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    credentials: optionalKey(optionalRestJsonMember(UsernamePassword)),
    credentialsExpiration: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    governanceType: optionalKey(optionalRestJsonMember(GovernanceType)),
    instanceProfileArn: optionalKey(optionalRestJsonMember(Schema_String)),
    javaVirtualEnv: optionalKey(optionalRestJsonMember(Schema_String)),
    livyEndpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    logUri: optionalKey(optionalRestJsonMember(Schema_String)),
    pythonVirtualEnv: optionalKey(optionalRestJsonMember(Schema_String)),
    runtimeRole: optionalKey(optionalRestJsonMember(Schema_String)),
    trustedCertificatesS3Uri: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    certificateData: optionalKey(optionalRestJsonMember(Schema_String)),
    managedEndpointArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    managedEndpointCredentials: optionalKey(
      optionalRestJsonMember(ManagedEndpointCredentials),
    ),
  }).annotate({ identifier: "SparkEmrPropertiesOutput" }),
);

export type SparkEmrPropertiesOutput = {
  readonly computeArn?: typeof Schema_String.Type;
  readonly credentials?: UsernamePassword;
  readonly credentialsExpiration?: typeof Schema_String.Type;
  readonly governanceType?: GovernanceType;
  readonly instanceProfileArn?: typeof Schema_String.Type;
  readonly javaVirtualEnv?: typeof Schema_String.Type;
  readonly livyEndpoint?: typeof Schema_String.Type;
  readonly logUri?: typeof Schema_String.Type;
  readonly pythonVirtualEnv?: typeof Schema_String.Type;
  readonly runtimeRole?: typeof Schema_String.Type;
  readonly trustedCertificatesS3Uri?: typeof Schema_String.Type;
  readonly certificateData?: typeof Schema_String.Type;
  readonly managedEndpointArn?: typeof Schema_String.Type;
  readonly managedEndpointCredentials?: ManagedEndpointCredentials;
};

export const SageMakerRunConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      trackingAssets: TrackingAssets,
    }).annotate({ identifier: "SageMakerRunConfigurationInput" }),
);

export type SageMakerRunConfigurationInput = {
  readonly trackingAssets: TrackingAssets;
};

export const SageMakerRunConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_12,
          ),
        ),
      ),
      region: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(4),
            isMaxCodePoints(16),
            schemaPattern_49,
          ),
        ),
      ),
      trackingAssets: TrackingAssets,
    }).annotate({ identifier: "SageMakerRunConfigurationOutput" }),
);

export type SageMakerRunConfigurationOutput = {
  readonly accountId?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
  readonly trackingAssets: TrackingAssets;
};

export const EnvironmentConfigurationParametersDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ssmPath: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      parameterOverrides: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentConfigurationParameter)),
      ),
      resolvedParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentConfigurationParameter)),
      ),
    }).annotate({ identifier: "EnvironmentConfigurationParametersDetails" }),
  );

export type EnvironmentConfigurationParametersDetails = {
  readonly ssmPath?: typeof Schema_String.Type;
  readonly parameterOverrides?: ReadonlyArray<EnvironmentConfigurationParameter>;
  readonly resolvedParameters?: ReadonlyArray<EnvironmentConfigurationParameter>;
};

export const AssetTypesForRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    selectionMode: RuleScopeSelectionMode,
    specificAssetTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(513),
            schemaPattern_7,
          ),
        ).check(isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "AssetTypesForRule" }),
);

export type AssetTypesForRule = {
  readonly selectionMode: RuleScopeSelectionMode;
  readonly specificAssetTypes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ProjectsForRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    selectionMode: RuleScopeSelectionMode,
    specificProjects: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ProjectsForRule" }),
);

export type ProjectsForRule = {
  readonly selectionMode: RuleScopeSelectionMode;
  readonly specificProjects?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MetadataFormEnforcementDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requiredMetadataForms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetadataFormReference).check(
            isMinLength(1),
            isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "MetadataFormEnforcementDetail" }),
);

export type MetadataFormEnforcementDetail = {
  readonly requiredMetadataForms?: ReadonlyArray<MetadataFormReference>;
};

export const LineageRunDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sqlQueryRunDetails: optionalKey(
      optionalRestJsonMember(LineageSqlQueryRunDetails),
    ),
  }).annotate({ identifier: "LineageRunDetails" }),
);

export type LineageRunDetails = {
  readonly sqlQueryRunDetails?: LineageSqlQueryRunDetails;
};

export const AssetListing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    assetRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    assetType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    forms: optionalKey(optionalRestJsonMember(Schema_String)),
    latestTimeSeriesDataPointForms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeSeriesDataPointSummaryFormOutput),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
    governedGlossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DetailedGlossaryTerm).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
    owningProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "AssetListing" }),
);

export type AssetListing = {
  readonly assetId?: typeof Schema_String.Type;
  readonly assetRevision?: typeof Schema_String.Type;
  readonly assetType?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly forms?: typeof Schema_String.Type;
  readonly latestTimeSeriesDataPointForms?: ReadonlyArray<TimeSeriesDataPointSummaryFormOutput>;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly governedGlossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly owningProjectId?: typeof Schema_String.Type;
};

export const ListingSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    listingId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    listingRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
  }).annotate({ identifier: "ListingSummary" }),
);

export type ListingSummary = {
  readonly listingId?: typeof Schema_String.Type;
  readonly listingRevision?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
};

export const ListingSummaryItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    listingId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    listingRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
  }).annotate({ identifier: "ListingSummaryItem" }),
);

export type ListingSummaryItem = {
  readonly listingId?: typeof Schema_String.Type;
  readonly listingRevision?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
};

export const MemberDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        user: UserDetails,
      }).annotate({ title: "user" }),
      Struct({
        group: GroupDetails,
      }).annotate({ title: "group" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MemberDetails" }),
);

export type MemberDetails =
  | {
      readonly user: UserDetails;
    }
  | {
      readonly group: GroupDetails;
    };

export const RelationPattern = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relationType: RelationType,
    relationDirection: RelationDirection,
    maxPathLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RelationPattern" }),
);

export type RelationPattern = {
  readonly relationType: RelationType;
  readonly relationDirection: RelationDirection;
  readonly maxPathLength?: typeof Schema_Number.Type;
};

export const S3FilesLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_50,
    ),
    fileList: Schema_Array(S3File).check(isMinLength(1), isMaxLength(100)),
  }).annotate({ identifier: "S3FilesLocation" }),
);

export type S3FilesLocation = {
  readonly bucket: typeof Schema_String.Type;
  readonly fileList: ReadonlyArray<S3File>;
};

export const SubscribedProductListing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entityId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    entityRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    assetListings: optionalKey(
      optionalRestJsonMember(Schema_Array(AssetInDataProductListingItem)),
    ),
  }).annotate({ identifier: "SubscribedProductListing" }),
);

export type SubscribedProductListing = {
  readonly entityId?: typeof Schema_String.Type;
  readonly entityRevision?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly assetListings?: ReadonlyArray<AssetInDataProductListingItem>;
};

export const ProjectGrantFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        domainUnitFilter: DomainUnitFilterForProject,
      }).annotate({ title: "domainUnitFilter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProjectGrantFilter" }),
);

export type ProjectGrantFilter = {
  readonly domainUnitFilter: DomainUnitFilterForProject;
};

export const DomainUnitGrantFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        allDomainUnitsGrantFilter: AllDomainUnitsGrantFilter,
      }).annotate({ title: "allDomainUnitsGrantFilter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DomainUnitGrantFilter" }),
);

export type DomainUnitGrantFilter = {
  readonly allDomainUnitsGrantFilter: AllDomainUnitsGrantFilter;
};

export const RedshiftLineageSyncConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      schedule: optionalKey(optionalRestJsonMember(LineageSyncSchedule)),
    }).annotate({ identifier: "RedshiftLineageSyncConfigurationInput" }),
  );

export type RedshiftLineageSyncConfigurationInput = {
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly schedule?: LineageSyncSchedule;
};

export const RedshiftLineageSyncConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lineageJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      schedule: optionalKey(optionalRestJsonMember(LineageSyncSchedule)),
    }).annotate({ identifier: "RedshiftLineageSyncConfigurationOutput" }),
  );

export type RedshiftLineageSyncConfigurationOutput = {
  readonly lineageJobId?: typeof Schema_String.Type;
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly schedule?: LineageSyncSchedule;
};

export const RedshiftStorage = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        redshiftClusterSource: RedshiftClusterStorage,
      }).annotate({ title: "redshiftClusterSource" }),
      Struct({
        redshiftServerlessSource: RedshiftServerlessStorage,
      }).annotate({ title: "redshiftServerlessSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RedshiftStorage" }),
);

export type RedshiftStorage =
  | {
      readonly redshiftClusterSource: RedshiftClusterStorage;
    }
  | {
      readonly redshiftServerlessSource: RedshiftServerlessStorage;
    };

export const SelfGrantStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    databaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    schemaName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    status: SelfGrantStatus,
    failureCause: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SelfGrantStatusDetail" }),
);

export type SelfGrantStatusDetail = {
  readonly databaseName: typeof Schema_String.Type;
  readonly schemaName?: typeof Schema_String.Type;
  readonly status: SelfGrantStatus;
  readonly failureCause?: typeof Schema_String.Type;
};

export const OpenLineageRunEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventType: optionalKey(optionalRestJsonMember(OpenLineageRunState)),
    runId: optionalKey(optionalRestJsonMember(Schema_String)),
    job: optionalKey(optionalRestJsonMember(NameIdentifier)),
    inputs: optionalKey(optionalRestJsonMember(Schema_Array(NameIdentifier))),
    outputs: optionalKey(optionalRestJsonMember(Schema_Array(NameIdentifier))),
  }).annotate({ identifier: "OpenLineageRunEventSummary" }),
);

export type OpenLineageRunEventSummary = {
  readonly eventType?: OpenLineageRunState;
  readonly runId?: typeof Schema_String.Type;
  readonly job?: NameIdentifier;
  readonly inputs?: ReadonlyArray<NameIdentifier>;
  readonly outputs?: ReadonlyArray<NameIdentifier>;
};

export const NotificationResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: NotificationResourceType,
    id: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NotificationResource" }),
);

export type NotificationResource = {
  readonly type: NotificationResourceType;
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const RowFilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        equalTo: EqualToExpression,
      }).annotate({ title: "equalTo" }),
      Struct({
        notEqualTo: NotEqualToExpression,
      }).annotate({ title: "notEqualTo" }),
      Struct({
        greaterThan: GreaterThanExpression,
      }).annotate({ title: "greaterThan" }),
      Struct({
        lessThan: LessThanExpression,
      }).annotate({ title: "lessThan" }),
      Struct({
        greaterThanOrEqualTo: GreaterThanOrEqualToExpression,
      }).annotate({ title: "greaterThanOrEqualTo" }),
      Struct({
        lessThanOrEqualTo: LessThanOrEqualToExpression,
      }).annotate({ title: "lessThanOrEqualTo" }),
      Struct({
        isNull: IsNullExpression,
      }).annotate({ title: "isNull" }),
      Struct({
        isNotNull: IsNotNullExpression,
      }).annotate({ title: "isNotNull" }),
      Struct({
        in: InExpression,
      }).annotate({ title: "in" }),
      Struct({
        notIn: NotInExpression,
      }).annotate({ title: "notIn" }),
      Struct({
        like: LikeExpression,
      }).annotate({ title: "like" }),
      Struct({
        notLike: NotLikeExpression,
      }).annotate({ title: "notLike" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RowFilterExpression" }),
);

export type RowFilterExpression =
  | {
      readonly equalTo: EqualToExpression;
    }
  | {
      readonly notEqualTo: NotEqualToExpression;
    }
  | {
      readonly greaterThan: GreaterThanExpression;
    }
  | {
      readonly lessThan: LessThanExpression;
    }
  | {
      readonly greaterThanOrEqualTo: GreaterThanOrEqualToExpression;
    }
  | {
      readonly lessThanOrEqualTo: LessThanOrEqualToExpression;
    }
  | {
      readonly isNull: IsNullExpression;
    }
  | {
      readonly isNotNull: IsNotNullExpression;
    }
  | {
      readonly in: InExpression;
    }
  | {
      readonly notIn: NotInExpression;
    }
  | {
      readonly like: LikeExpression;
    }
  | {
      readonly notLike: NotLikeExpression;
    };

export const OAuth2PropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    oAuth2GrantType: optionalKey(optionalRestJsonMember(OAuth2GrantType)),
    oAuth2ClientApplication: optionalKey(
      optionalRestJsonMember(OAuth2ClientApplication),
    ),
    tokenUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_60),
      ),
    ),
    tokenUrlParametersMap: optionalKey(
      optionalRestJsonMember(TokenUrlParametersMap),
    ),
  }).annotate({ identifier: "OAuth2PropertiesPatch" }),
);

export type OAuth2PropertiesPatch = {
  readonly oAuth2GrantType?: OAuth2GrantType;
  readonly oAuth2ClientApplication?: OAuth2ClientApplication;
  readonly tokenUrl?: typeof Schema_String.Type;
  readonly tokenUrlParametersMap?: TokenUrlParametersMap;
};

export const OAuth2Properties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    oAuth2GrantType: optionalKey(optionalRestJsonMember(OAuth2GrantType)),
    oAuth2ClientApplication: optionalKey(
      optionalRestJsonMember(OAuth2ClientApplication),
    ),
    tokenUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_60),
      ),
    ),
    tokenUrlParametersMap: optionalKey(
      optionalRestJsonMember(TokenUrlParametersMap),
    ),
    authorizationCodeProperties: optionalKey(
      optionalRestJsonMember(AuthorizationCodeProperties),
    ),
    oAuth2Credentials: optionalKey(
      optionalRestJsonMember(GlueOAuth2Credentials),
    ),
  }).annotate({ identifier: "OAuth2Properties" }),
);

export type OAuth2Properties = {
  readonly oAuth2GrantType?: OAuth2GrantType;
  readonly oAuth2ClientApplication?: OAuth2ClientApplication;
  readonly tokenUrl?: typeof Schema_String.Type;
  readonly tokenUrlParametersMap?: TokenUrlParametersMap;
  readonly authorizationCodeProperties?: AuthorizationCodeProperties;
  readonly oAuth2Credentials?: GlueOAuth2Credentials;
};

export const FilterExpression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: FilterExpressionType,
    expression: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "FilterExpression" }),
);

export type FilterExpression = {
  readonly type: FilterExpressionType;
  readonly expression: typeof Schema_String.Type;
};

export const TextMatchItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    text: optionalKey(optionalRestJsonMember(Schema_String)),
    matchOffsets: optionalKey(
      optionalRestJsonMember(Schema_Array(MatchOffset)),
    ),
  }).annotate({ identifier: "TextMatchItem" }),
);

export type TextMatchItem = {
  readonly attribute?: typeof Schema_String.Type;
  readonly text?: typeof Schema_String.Type;
  readonly matchOffsets?: ReadonlyArray<MatchOffset>;
};

export const BatchGetAttributesMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      attributes: optionalKey(
        optionalRestJsonMember(Schema_Array(BatchGetAttributeOutput)),
      ),
      errors: Schema_Array(AttributeError),
    }),
  );

export type BatchGetAttributesMetadataResponseContent = {
  readonly attributes?: ReadonlyArray<BatchGetAttributeOutput>;
  readonly errors: ReadonlyArray<AttributeError>;
};

export const ResultItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        lineageNode: LineageNodeItem,
      }).annotate({ title: "lineageNode" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResultItem" }),
);

export type ResultItem = {
  readonly lineageNode: LineageNodeItem;
};

export const ListAccountPoolsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(AccountPoolSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListAccountPoolsResponseContent = {
  readonly items?: ReadonlyArray<AccountPoolSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchPutAttributesMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      entityType: AttributeEntityType,
      entityIdentifier: Schema_String.check(schemaPattern_2),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      attributes: Schema_Array(AttributeInput).check(isMaxLength(5)),
    }),
);

export type BatchPutAttributesMetadataInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: AttributeEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly attributes: ReadonlyArray<AttributeInput>;
};

export const ListAssetFiltersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(AssetFilterSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListAssetFiltersResponseContent = {
  readonly items: ReadonlyArray<AssetFilterSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDesignationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(DesignationSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListDesignationsResponseContent = {
  readonly items?: ReadonlyArray<DesignationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDomainsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(DomainSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListDomainsResponseContent = {
  readonly items: ReadonlyArray<DomainSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(EnvironmentSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListEnvironmentsResponseContent = {
  readonly items: ReadonlyArray<EnvironmentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchGroupProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(GroupProfileSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type SearchGroupProfilesResponseContent = {
  readonly items?: ReadonlyArray<GroupProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListNotebooksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(NotebookSummary))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListNotebooksResponseContent = {
  readonly items?: ReadonlyArray<NotebookSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(ProjectSummary))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListProjectsResponseContent = {
  readonly items?: ReadonlyArray<ProjectSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProjectProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ProjectProfileSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListProjectProfilesResponseContent = {
  readonly items?: ReadonlyArray<ProjectProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSubscriptionTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(SubscriptionTargetSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListSubscriptionTargetsResponseContent = {
  readonly items: ReadonlyArray<SubscriptionTargetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListJobRunsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(JobRunSummary))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListJobRunsResponseContent = {
  readonly items?: ReadonlyArray<JobRunSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AcceptPredictionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    acceptRule: optionalKey(optionalRestJsonMember(AcceptRule)),
    acceptChoices: optionalKey(
      optionalRestJsonMember(Schema_Array(AcceptChoice)),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type AcceptPredictionsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
  readonly acceptRule?: AcceptRule;
  readonly acceptChoices?: ReadonlyArray<AcceptChoice>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const AddEntityOwnerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    entityType: DataZoneEntityType,
    entityIdentifier: Schema_String,
    owner: OwnerProperties,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type AddEntityOwnerInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: DataZoneEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly owner: OwnerProperties;
  readonly clientToken?: typeof Schema_String.Type;
};

export const RemoveEntityOwnerInput = AddEntityOwnerInput;

export type RemoveEntityOwnerInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: DataZoneEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly owner: OwnerProperties;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateAccountPoolInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    resolutionStrategy: ResolutionStrategy,
    accountSource: AccountSource,
  }),
);

export type CreateAccountPoolInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resolutionStrategy: ResolutionStrategy;
  readonly accountSource: AccountSource;
};

export const CreateAccountPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      resolutionStrategy: optionalKey(
        optionalRestJsonMember(ResolutionStrategy),
      ),
      accountSource: AccountSource,
      createdBy: Schema_String,
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      domainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateAccountPoolResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resolutionStrategy?: ResolutionStrategy;
  readonly accountSource: AccountSource;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const GetAccountPoolResponseContent = CreateAccountPoolResponseContent;

export type GetAccountPoolResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resolutionStrategy?: ResolutionStrategy;
  readonly accountSource: AccountSource;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const UpdateAccountPoolInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    resolutionStrategy: optionalKey(optionalRestJsonMember(ResolutionStrategy)),
    accountSource: optionalKey(optionalRestJsonMember(AccountSource)),
  }),
);

export type UpdateAccountPoolInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resolutionStrategy?: ResolutionStrategy;
  readonly accountSource?: AccountSource;
};

export const UpdateAccountPoolResponseContent =
  CreateAccountPoolResponseContent;

export type UpdateAccountPoolResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resolutionStrategy?: ResolutionStrategy;
  readonly accountSource: AccountSource;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const CreateAssetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    domainIdentifier: Schema_String.check(schemaPattern),
    externalIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
      ),
    ),
    typeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(513),
      schemaPattern_7,
    ),
    typeRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    formsInput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormInput)
          .annotate({ format: "password" })
          .check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    predictionConfiguration: optionalKey(
      optionalRestJsonMember(PredictionConfiguration),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateAssetInput = {
  readonly name: typeof Schema_String.Type;
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly externalIdentifier?: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly formsInput?: ReadonlyArray<FormInput>;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly predictionConfiguration?: PredictionConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    typeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(513),
      schemaPattern_7,
    ),
    typeRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    externalIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
      ),
    ),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    firstRevisionCreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    firstRevisionCreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    governedGlossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
    owningProjectId: Schema_String.check(schemaPattern_2),
    domainId: Schema_String.check(schemaPattern),
    listing: optionalKey(optionalRestJsonMember(AssetListingDetails)),
    formsOutput: Schema_Array(FormOutput).check(
      isMinLength(0),
      isMaxLength(10),
    ),
    readOnlyFormsOutput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    latestTimeSeriesDataPointFormsOutput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeSeriesDataPointSummaryFormOutput),
      ),
    ),
    predictionConfiguration: optionalKey(
      optionalRestJsonMember(PredictionConfiguration),
    ),
  }),
);

export type CreateAssetResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
  readonly externalIdentifier?: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly governedGlossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly listing?: AssetListingDetails;
  readonly formsOutput: ReadonlyArray<FormOutput>;
  readonly readOnlyFormsOutput?: ReadonlyArray<FormOutput>;
  readonly latestTimeSeriesDataPointFormsOutput?: ReadonlyArray<TimeSeriesDataPointSummaryFormOutput>;
  readonly predictionConfiguration?: PredictionConfiguration;
};

export const CreateAssetRevisionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    typeRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    formsInput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormInput)
          .annotate({ format: "password" })
          .check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    predictionConfiguration: optionalKey(
      optionalRestJsonMember(PredictionConfiguration),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateAssetRevisionInput = {
  readonly name: typeof Schema_String.Type;
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly typeRevision?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly formsInput?: ReadonlyArray<FormInput>;
  readonly predictionConfiguration?: PredictionConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateAssetRevisionResponseContent = CreateAssetResponseContent;

export type CreateAssetRevisionResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
  readonly externalIdentifier?: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly governedGlossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly listing?: AssetListingDetails;
  readonly formsOutput: ReadonlyArray<FormOutput>;
  readonly readOnlyFormsOutput?: ReadonlyArray<FormOutput>;
  readonly latestTimeSeriesDataPointFormsOutput?: ReadonlyArray<TimeSeriesDataPointSummaryFormOutput>;
  readonly predictionConfiguration?: PredictionConfiguration;
};

export const CreateAssetTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_8,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    formsInput: FormsInputMap,
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
  }),
);

export type CreateAssetTypeInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly formsInput: FormsInputMap;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
};

export const CreateAssetTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
      revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      formsOutput: FormsOutputMap,
      owningProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      originDomainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      originProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateAssetTypeResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly formsOutput: FormsOutputMap;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly originDomainId?: typeof Schema_String.Type;
  readonly originProjectId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const GetAssetTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
      revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      formsOutput: FormsOutputMap,
      owningProjectId: Schema_String.check(schemaPattern_2),
      originDomainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      originProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetAssetTypeResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly formsOutput: FormsOutputMap;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly originDomainId?: typeof Schema_String.Type;
  readonly originProjectId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const AssetTypeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_8,
    ),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    formsOutput: FormsOutputMap,
    owningProjectId: Schema_String.check(schemaPattern_2),
    originDomainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    originProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssetTypeItem" }),
);

export type AssetTypeItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly formsOutput: FormsOutputMap;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly originDomainId?: typeof Schema_String.Type;
  readonly originProjectId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
};

export const LineageNodeTypeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    formsOutput: FormsOutputMap,
  }).annotate({ identifier: "LineageNodeTypeItem" }),
);

export type LineageNodeTypeItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly formsOutput: FormsOutputMap;
};

export const CreateDataProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    formsInput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormInput)
          .annotate({ format: "password" })
          .check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    items: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataProductItem).check(isMinLength(1)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateDataProductInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly formsInput?: ReadonlyArray<FormInput>;
  readonly items?: ReadonlyArray<DataProductItem>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateDataProductResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_2),
      revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      owningProjectId: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      status: suspend(
        (): Codec<DataProductStatus> => DataProductStatus,
      ).annotate({ default: "CREATED" }),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      glossaryTerms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        ),
      ),
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataProductItem).check(isMinLength(1)),
        ),
      ),
      formsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      firstRevisionCreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      firstRevisionCreatedBy: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateDataProductResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: DataProductStatus;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly items?: ReadonlyArray<DataProductItem>;
  readonly formsOutput?: ReadonlyArray<FormOutput>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
};

export const CreateDataProductRevisionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      glossaryTerms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        ),
      ),
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataProductItem).check(isMinLength(1)),
        ),
      ),
      formsInput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormInput)
            .annotate({ format: "password" })
            .check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreateDataProductRevisionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly items?: ReadonlyArray<DataProductItem>;
  readonly formsInput?: ReadonlyArray<FormInput>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateDataProductRevisionResponseContent =
  CreateDataProductResponseContent;

export type CreateDataProductRevisionResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: DataProductStatus;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly items?: ReadonlyArray<DataProductItem>;
  readonly formsOutput?: ReadonlyArray<FormOutput>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
};

export const GetDataProductResponseContent = CreateDataProductResponseContent;

export type GetDataProductResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: DataProductStatus;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly items?: ReadonlyArray<DataProductItem>;
  readonly formsOutput?: ReadonlyArray<FormOutput>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
};

export const SnowflakePropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snowflakeRole: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_40,
    ),
    identityMapping: IdentityMapping,
    lineageSync: LineageSyncOutput,
    status: ConnectionStatus,
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SnowflakePropertiesOutput" }),
);

export type SnowflakePropertiesOutput = {
  readonly snowflakeRole: typeof Schema_String.Type;
  readonly identityMapping: IdentityMapping;
  readonly lineageSync: LineageSyncOutput;
  readonly status: ConnectionStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const StartDataSourceRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      projectId: Schema_String.check(schemaPattern_2),
      status: DataSourceRunStatus,
      type: DataSourceRunType,
      dataSourceConfigurationSnapshot: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      runStatisticsForAssets: optionalKey(
        optionalRestJsonMember(RunStatisticsForAssets),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      startedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      stoppedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartDataSourceRunResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly status: DataSourceRunStatus;
  readonly type: DataSourceRunType;
  readonly dataSourceConfigurationSnapshot?: typeof Schema_String.Type;
  readonly runStatisticsForAssets?: RunStatisticsForAssets;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly stoppedAt?: typeof Schema_String.Type;
};

export const DataSourceRunActivity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    database: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    dataSourceRunId: Schema_String.check(schemaPattern_2),
    technicalName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    dataAssetStatus: DataAssetActivityStatus,
    projectId: Schema_String.check(schemaPattern_2),
    dataAssetId: optionalKey(optionalRestJsonMember(Schema_String)),
    technicalDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
    lineageSummary: optionalKey(optionalRestJsonMember(LineageInfo)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DataSourceRunActivity" }),
);

export type DataSourceRunActivity = {
  readonly database: typeof Schema_String.Type;
  readonly dataSourceRunId: typeof Schema_String.Type;
  readonly technicalName: typeof Schema_String.Type;
  readonly dataAssetStatus: DataAssetActivityStatus;
  readonly projectId: typeof Schema_String.Type;
  readonly dataAssetId?: typeof Schema_String.Type;
  readonly technicalDescription?: typeof Schema_String.Type;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly lineageSummary?: LineageInfo;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DataSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
    dataSourceId: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    type: Schema_String,
    status: DataSourceStatus,
    enableSetting: optionalKey(optionalRestJsonMember(EnableSetting)),
    schedule: optionalKey(optionalRestJsonMember(ScheduleConfiguration)),
    lastRunStatus: optionalKey(optionalRestJsonMember(DataSourceRunStatus)),
    lastRunAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastRunErrorMessage: optionalKey(
      optionalRestJsonMember(DataSourceErrorMessage),
    ),
    lastRunAssetCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "DataSourceSummary" }),
);

export type DataSourceSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly connectionId?: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly status: DataSourceStatus;
  readonly enableSetting?: EnableSetting;
  readonly schedule?: ScheduleConfiguration;
  readonly lastRunStatus?: DataSourceRunStatus;
  readonly lastRunAt?: typeof Schema_String.Type;
  readonly lastRunErrorMessage?: DataSourceErrorMessage;
  readonly lastRunAssetCount?: typeof Schema_Number.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const CreateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    singleSignOn: optionalKey(optionalRestJsonMember(SingleSignOn)),
    domainExecutionRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    domainVersion: optionalKey(optionalRestJsonMember(DomainVersion)),
    serviceRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateDomainInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly singleSignOn?: SingleSignOn;
  readonly domainExecutionRole?: typeof Schema_String.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly domainVersion?: DomainVersion;
  readonly serviceRole?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
      rootDomainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      singleSignOn: optionalKey(optionalRestJsonMember(SingleSignOn)),
      domainExecutionRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      kmsKeyIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_10,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(DomainStatus)),
      portalUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      domainVersion: optionalKey(optionalRestJsonMember(DomainVersion)),
      serviceRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
);

export type CreateDomainResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly rootDomainUnitId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly singleSignOn?: SingleSignOn;
  readonly domainExecutionRole?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly status?: DomainStatus;
  readonly portalUrl?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly domainVersion?: DomainVersion;
  readonly serviceRole?: typeof Schema_String.Type;
};

export const GetDomainResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern),
    rootDomainUnitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    singleSignOn: optionalKey(optionalRestJsonMember(SingleSignOn)),
    domainExecutionRole: Schema_String.check(schemaPattern_9),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    status: DomainStatus,
    portalUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    domainVersion: optionalKey(optionalRestJsonMember(DomainVersion)),
    serviceRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    failureReasons: optionalKey(
      optionalRestJsonMember(Schema_Array(FailureReason)),
    ),
    deleteProgress: optionalKey(optionalRestJsonMember(DeleteProgress)),
  }),
);

export type GetDomainResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly rootDomainUnitId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly singleSignOn?: SingleSignOn;
  readonly domainExecutionRole: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly kmsKeyIdentifier?: typeof Schema_String.Type;
  readonly status: DomainStatus;
  readonly portalUrl?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly lastUpdatedAt?: typeof Schema_Number.Type;
  readonly tags?: Tags;
  readonly domainVersion?: DomainVersion;
  readonly serviceRole?: typeof Schema_String.Type;
  readonly failureReasons?: ReadonlyArray<FailureReason>;
  readonly deleteProgress?: DeleteProgress;
};

export const UpdateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    singleSignOn: optionalKey(optionalRestJsonMember(SingleSignOn)),
    domainExecutionRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    serviceRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateDomainInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly singleSignOn?: SingleSignOn;
  readonly domainExecutionRole?: typeof Schema_String.Type;
  readonly serviceRole?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern),
      rootDomainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      singleSignOn: optionalKey(optionalRestJsonMember(SingleSignOn)),
      domainExecutionRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      serviceRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdateDomainResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly rootDomainUnitId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly singleSignOn?: SingleSignOn;
  readonly domainExecutionRole?: typeof Schema_String.Type;
  readonly serviceRole?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_Number.Type;
};

export const CreateDomainUnitResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      domainId: Schema_String.check(schemaPattern),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
      parentDomainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      owners: Schema_Array(DomainUnitOwnerProperties).check(isMaxLength(20)),
      ancestorDomainUnitIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDomainUnitResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parentDomainUnitId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly owners: ReadonlyArray<DomainUnitOwnerProperties>;
  readonly ancestorDomainUnitIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
};

export const GetDomainUnitResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      domainId: Schema_String.check(schemaPattern),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
      parentDomainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      owners: Schema_Array(DomainUnitOwnerProperties).check(isMaxLength(20)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDomainUnitResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parentDomainUnitId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly owners: ReadonlyArray<DomainUnitOwnerProperties>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly lastUpdatedAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly lastUpdatedBy?: typeof Schema_String.Type;
};

export const UpdateDomainUnitResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      domainId: Schema_String.check(schemaPattern),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
      owners: Schema_Array(DomainUnitOwnerProperties).check(isMaxLength(20)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      parentDomainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateDomainUnitResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owners: ReadonlyArray<DomainUnitOwnerProperties>;
  readonly description?: typeof Schema_String.Type;
  readonly parentDomainUnitId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly lastUpdatedAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly lastUpdatedBy?: typeof Schema_String.Type;
};

export const EnvironmentDeploymentDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      overallDeploymentStatus: optionalKey(
        optionalRestJsonMember(OverallDeploymentStatus),
      ),
      environmentFailureReasons: optionalKey(
        optionalRestJsonMember(EnvironmentFailureReasons),
      ),
    }).annotate({ identifier: "EnvironmentDeploymentDetails" }),
);

export type EnvironmentDeploymentDetails = {
  readonly overallDeploymentStatus?: OverallDeploymentStatus;
  readonly environmentFailureReasons?: EnvironmentFailureReasons;
};

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      projectId: Schema_String.check(schemaPattern_2),
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      domainId: Schema_String.check(schemaPattern),
      createdBy: Schema_String,
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      environmentProfileId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(schemaPattern_11),
        ),
      ),
      awsAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      awsAccountRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      provider: Schema_String,
      provisionedResources: optionalKey(
        optionalRestJsonMember(Schema_Array(Resource)),
      ),
      status: optionalKey(optionalRestJsonMember(EnvironmentStatus)),
      environmentActions: optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurableEnvironmentAction)),
      ),
      glossaryTerms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        ),
      ),
      userParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomParameter)),
      ),
      lastDeployment: optionalKey(optionalRestJsonMember(Deployment)),
      provisioningProperties: optionalKey(
        optionalRestJsonMember(ProvisioningProperties),
      ),
      deploymentProperties: optionalKey(
        optionalRestJsonMember(DeploymentProperties),
      ),
      environmentBlueprintId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      environmentConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
        ),
      ),
      environmentConfigurationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateEnvironmentResponseContent = {
  readonly projectId: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentProfileId?: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly provisionedResources?: ReadonlyArray<Resource>;
  readonly status?: EnvironmentStatus;
  readonly environmentActions?: ReadonlyArray<ConfigurableEnvironmentAction>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly lastDeployment?: Deployment;
  readonly provisioningProperties?: ProvisioningProperties;
  readonly deploymentProperties?: DeploymentProperties;
  readonly environmentBlueprintId?: typeof Schema_String.Type;
  readonly environmentConfigurationId?: typeof Schema_String.Type;
  readonly environmentConfigurationName?: typeof Schema_String.Type;
};

export const CreateEnvironmentBlueprintInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      provisioningProperties: ProvisioningProperties,
      userParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomParameter)),
      ),
      blueprintCategory: optionalKey(optionalRestJsonMember(BlueprintCategory)),
    }),
);

export type CreateEnvironmentBlueprintInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly provisioningProperties: ProvisioningProperties;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly blueprintCategory?: BlueprintCategory;
};

export const CreateEnvironmentBlueprintResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      provider: Schema_String,
      provisioningProperties: ProvisioningProperties,
      deploymentProperties: optionalKey(
        optionalRestJsonMember(DeploymentProperties),
      ),
      userParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomParameter)),
      ),
      glossaryTerms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        ),
      ),
      blueprintCategory: optionalKey(optionalRestJsonMember(BlueprintCategory)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateEnvironmentBlueprintResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly provisioningProperties: ProvisioningProperties;
  readonly deploymentProperties?: DeploymentProperties;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly blueprintCategory?: BlueprintCategory;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetEnvironmentResponseContent = CreateEnvironmentResponseContent;

export type GetEnvironmentResponseContent = {
  readonly projectId: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentProfileId?: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly provisionedResources?: ReadonlyArray<Resource>;
  readonly status?: EnvironmentStatus;
  readonly environmentActions?: ReadonlyArray<ConfigurableEnvironmentAction>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly lastDeployment?: Deployment;
  readonly provisioningProperties?: ProvisioningProperties;
  readonly deploymentProperties?: DeploymentProperties;
  readonly environmentBlueprintId?: typeof Schema_String.Type;
  readonly environmentConfigurationId?: typeof Schema_String.Type;
  readonly environmentConfigurationName?: typeof Schema_String.Type;
};

export const GetEnvironmentBlueprintResponseContent =
  CreateEnvironmentBlueprintResponseContent;

export type GetEnvironmentBlueprintResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly provisioningProperties: ProvisioningProperties;
  readonly deploymentProperties?: DeploymentProperties;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly blueprintCategory?: BlueprintCategory;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateEnvironmentResponseContent =
  CreateEnvironmentResponseContent;

export type UpdateEnvironmentResponseContent = {
  readonly projectId: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly environmentProfileId?: typeof Schema_String.Type;
  readonly awsAccountId?: typeof Schema_String.Type;
  readonly awsAccountRegion?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly provisionedResources?: ReadonlyArray<Resource>;
  readonly status?: EnvironmentStatus;
  readonly environmentActions?: ReadonlyArray<ConfigurableEnvironmentAction>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly lastDeployment?: Deployment;
  readonly provisioningProperties?: ProvisioningProperties;
  readonly deploymentProperties?: DeploymentProperties;
  readonly environmentBlueprintId?: typeof Schema_String.Type;
  readonly environmentConfigurationId?: typeof Schema_String.Type;
  readonly environmentConfigurationName?: typeof Schema_String.Type;
};

export const UpdateEnvironmentBlueprintInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      provisioningProperties: optionalKey(
        optionalRestJsonMember(ProvisioningProperties),
      ),
      userParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomParameter)),
      ),
      blueprintCategory: optionalKey(optionalRestJsonMember(BlueprintCategory)),
    }),
);

export type UpdateEnvironmentBlueprintInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly provisioningProperties?: ProvisioningProperties;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly blueprintCategory?: BlueprintCategory;
};

export const UpdateEnvironmentBlueprintResponseContent =
  CreateEnvironmentBlueprintResponseContent;

export type UpdateEnvironmentBlueprintResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly provisioningProperties: ProvisioningProperties;
  readonly deploymentProperties?: DeploymentProperties;
  readonly userParameters?: ReadonlyArray<CustomParameter>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly blueprintCategory?: BlueprintCategory;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const EnvironmentBlueprintSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      provider: Schema_String,
      provisioningProperties: ProvisioningProperties,
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      blueprintCategory: optionalKey(optionalRestJsonMember(BlueprintCategory)),
    }).annotate({ identifier: "EnvironmentBlueprintSummary" }),
);

export type EnvironmentBlueprintSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly provisioningProperties: ProvisioningProperties;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly blueprintCategory?: BlueprintCategory;
};

export const CreateEnvironmentActionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      name: Schema_String,
      parameters: ActionParameters,
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateEnvironmentActionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parameters: ActionParameters;
  readonly description?: typeof Schema_String.Type;
};

export const CreateEnvironmentActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      environmentId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String,
      parameters: ActionParameters,
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateEnvironmentActionResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parameters: ActionParameters;
  readonly description?: typeof Schema_String.Type;
};

export const GetEnvironmentActionResponseContent =
  CreateEnvironmentActionResponseContent;

export type GetEnvironmentActionResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parameters: ActionParameters;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateEnvironmentActionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      identifier: Schema_String,
      parameters: optionalKey(optionalRestJsonMember(ActionParameters)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateEnvironmentActionInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly parameters?: ActionParameters;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateEnvironmentActionResponseContent =
  CreateEnvironmentActionResponseContent;

export type UpdateEnvironmentActionResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parameters: ActionParameters;
  readonly description?: typeof Schema_String.Type;
};

export const EnvironmentActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    environmentId: Schema_String.check(schemaPattern_2),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String,
    parameters: ActionParameters,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EnvironmentActionSummary" }),
);

export type EnvironmentActionSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly parameters: ActionParameters;
  readonly description?: typeof Schema_String.Type;
};

export const CreateNotebookResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      owningProjectId: Schema_String.check(schemaPattern_2),
      domainId: Schema_String.check(schemaPattern),
      cellOrder: Schema_Array(CellInformation).check(
        isMinLength(0),
        isMaxLength(200),
      ),
      status: NotebookStatus,
      type: optionalKey(optionalRestJsonMember(NotebookType)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      lockedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      lockedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lockExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      computeId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
      ),
      metadata: optionalKey(optionalRestJsonMember(Metadata)),
      parameters: optionalKey(optionalRestJsonMember(Parameters)),
      environmentConfiguration: optionalKey(
        optionalRestJsonMember(EnvironmentConfig),
      ),
      error: optionalKey(optionalRestJsonMember(NotebookError)),
      gitMetadata: optionalKey(optionalRestJsonMember(GitMetadata)),
    }),
);

export type CreateNotebookResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly cellOrder: ReadonlyArray<CellInformation>;
  readonly status: NotebookStatus;
  readonly type?: NotebookType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly lockedBy?: typeof Schema_String.Type;
  readonly lockedAt?: typeof Schema_Number.Type;
  readonly lockExpiresAt?: typeof Schema_Number.Type;
  readonly computeId?: typeof Schema_String.Type;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly environmentConfiguration?: EnvironmentConfig;
  readonly error?: NotebookError;
  readonly gitMetadata?: GitMetadata;
};

export const GetNotebookResponseContent = CreateNotebookResponseContent;

export type GetNotebookResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly cellOrder: ReadonlyArray<CellInformation>;
  readonly status: NotebookStatus;
  readonly type?: NotebookType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly lockedBy?: typeof Schema_String.Type;
  readonly lockedAt?: typeof Schema_Number.Type;
  readonly lockExpiresAt?: typeof Schema_Number.Type;
  readonly computeId?: typeof Schema_String.Type;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly environmentConfiguration?: EnvironmentConfig;
  readonly error?: NotebookError;
  readonly gitMetadata?: GitMetadata;
};

export const UpdateNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(NotebookStatus)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    cellOrder: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CellInformation).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(NotebookType)),
    metadata: optionalKey(optionalRestJsonMember(Metadata)),
    parameters: optionalKey(optionalRestJsonMember(Parameters)),
    environmentConfiguration: optionalKey(
      optionalRestJsonMember(EnvironmentConfig),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateNotebookInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: NotebookStatus;
  readonly name?: typeof Schema_String.Type;
  readonly cellOrder?: ReadonlyArray<CellInformation>;
  readonly type?: NotebookType;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly environmentConfiguration?: EnvironmentConfig;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateNotebookResponseContent = CreateNotebookResponseContent;

export type UpdateNotebookResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly cellOrder: ReadonlyArray<CellInformation>;
  readonly status: NotebookStatus;
  readonly type?: NotebookType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly lockedBy?: typeof Schema_String.Type;
  readonly lockedAt?: typeof Schema_Number.Type;
  readonly lockExpiresAt?: typeof Schema_Number.Type;
  readonly computeId?: typeof Schema_String.Type;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly environmentConfiguration?: EnvironmentConfig;
  readonly error?: NotebookError;
  readonly gitMetadata?: GitMetadata;
};

export const CreateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    resourceTags: optionalKey(optionalRestJsonMember(Tags)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    domainUnitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    projectProfileId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    userParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EnvironmentConfigurationUserParameter),
      ),
    ),
    projectCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    projectExecutionRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    membershipAssignments: optionalKey(
      optionalRestJsonMember(Schema_Array(ProjectMembershipAssignment)),
    ),
  }),
);

export type CreateProjectInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resourceTags?: Tags;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainUnitId?: typeof Schema_String.Type;
  readonly projectProfileId?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentConfigurationUserParameter>;
  readonly projectCategory?: typeof Schema_String.Type;
  readonly projectExecutionRole?: typeof Schema_String.Type;
  readonly membershipAssignments?: ReadonlyArray<ProjectMembershipAssignment>;
};

export const CreateSubscriptionGrantInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentIdentifier: Schema_String.check(schemaPattern_2),
      subscriptionTargetIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      grantedEntity: GrantedEntityInput,
      assetTargetNames: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetTargetNameMap)),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      subscribedPrincipal: optionalKey(
        optionalRestJsonMember(SubscribedPrincipalInput),
      ),
      subscribedLocation: optionalKey(
        optionalRestJsonMember(SubscribedLocation),
      ),
    }),
);

export type CreateSubscriptionGrantInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier: typeof Schema_String.Type;
  readonly subscriptionTargetIdentifier?: typeof Schema_String.Type;
  readonly grantedEntity: GrantedEntityInput;
  readonly assetTargetNames?: ReadonlyArray<AssetTargetNameMap>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly subscribedPrincipal?: SubscribedPrincipalInput;
  readonly subscribedLocation?: SubscribedLocation;
};

export const CreateUserProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      type: optionalKey(optionalRestJsonMember(UserProfileType)),
      status: optionalKey(optionalRestJsonMember(UserProfileStatus)),
      details: optionalKey(optionalRestJsonMember(UserProfileDetails)),
    }),
  );

export type CreateUserProfileResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly type?: UserProfileType;
  readonly status?: UserProfileStatus;
  readonly details?: UserProfileDetails;
};

export const GetUserProfileResponseContent = CreateUserProfileResponseContent;

export type GetUserProfileResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly type?: UserProfileType;
  readonly status?: UserProfileStatus;
  readonly details?: UserProfileDetails;
};

export const UpdateUserProfileResponseContent =
  CreateUserProfileResponseContent;

export type UpdateUserProfileResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly type?: UserProfileType;
  readonly status?: UserProfileStatus;
  readonly details?: UserProfileDetails;
};

export const UserProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    type: optionalKey(optionalRestJsonMember(UserProfileType)),
    status: optionalKey(optionalRestJsonMember(UserProfileStatus)),
    details: optionalKey(optionalRestJsonMember(UserProfileDetails)),
  }).annotate({ identifier: "UserProfileSummary" }),
);

export type UserProfileSummary = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly type?: UserProfileType;
  readonly status?: UserProfileStatus;
  readonly details?: UserProfileDetails;
};

export const SubscribedUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    details: optionalKey(optionalRestJsonMember(UserProfileDetails)),
  }).annotate({ identifier: "SubscribedUser" }),
);

export type SubscribedUser = {
  readonly id?: typeof Schema_String.Type;
  readonly details?: UserProfileDetails;
};

export const GetAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    typeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(513),
      schemaPattern_7,
    ),
    typeRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    externalIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
      ),
    ),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    firstRevisionCreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    firstRevisionCreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    governedGlossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
    owningProjectId: Schema_String.check(schemaPattern_2),
    domainId: Schema_String.check(schemaPattern),
    listing: optionalKey(optionalRestJsonMember(AssetListingDetails)),
    formsOutput: Schema_Array(FormOutput).check(
      isMinLength(0),
      isMaxLength(10),
    ),
    readOnlyFormsOutput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    latestTimeSeriesDataPointFormsOutput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeSeriesDataPointSummaryFormOutput),
      ),
    ),
    ownershipTransfer: optionalKey(
      optionalRestJsonMember(AssetOwnershipTransfer),
    ),
  }),
);

export type GetAssetResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
  readonly externalIdentifier?: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly governedGlossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly listing?: AssetListingDetails;
  readonly formsOutput: ReadonlyArray<FormOutput>;
  readonly readOnlyFormsOutput?: ReadonlyArray<FormOutput>;
  readonly latestTimeSeriesDataPointFormsOutput?: ReadonlyArray<TimeSeriesDataPointSummaryFormOutput>;
  readonly ownershipTransfer?: AssetOwnershipTransfer;
};

export const UpdateAssetOwnerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ownershipTransfer: AssetOwnershipTransfer,
    }),
);

export type UpdateAssetOwnerResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly ownershipTransfer: AssetOwnershipTransfer;
};

export const GetDataSourceRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      dataSourceId: Schema_String.check(schemaPattern_2),
      id: Schema_String.check(schemaPattern_2),
      projectId: Schema_String.check(schemaPattern_2),
      status: DataSourceRunStatus,
      type: DataSourceRunType,
      dataSourceConfigurationSnapshot: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      runStatisticsForAssets: optionalKey(
        optionalRestJsonMember(RunStatisticsForAssets),
      ),
      lineageSummary: optionalKey(
        optionalRestJsonMember(DataSourceRunLineageSummary),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      startedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      stoppedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetDataSourceRunResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly status: DataSourceRunStatus;
  readonly type: DataSourceRunType;
  readonly dataSourceConfigurationSnapshot?: typeof Schema_String.Type;
  readonly runStatisticsForAssets?: RunStatisticsForAssets;
  readonly lineageSummary?: DataSourceRunLineageSummary;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly stoppedAt?: typeof Schema_String.Type;
};

export const DataSourceRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    dataSourceId: Schema_String.check(schemaPattern_2),
    type: DataSourceRunType,
    status: DataSourceRunStatus,
    projectId: Schema_String.check(schemaPattern_2),
    runStatisticsForAssets: optionalKey(
      optionalRestJsonMember(RunStatisticsForAssets),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    startedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lineageSummary: optionalKey(
      optionalRestJsonMember(DataSourceRunLineageSummary),
    ),
  }).annotate({ identifier: "DataSourceRunSummary" }),
);

export type DataSourceRunSummary = {
  readonly id: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly type: DataSourceRunType;
  readonly status: DataSourceRunStatus;
  readonly projectId: typeof Schema_String.Type;
  readonly runStatisticsForAssets?: RunStatisticsForAssets;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_String.Type;
  readonly stoppedAt?: typeof Schema_String.Type;
  readonly lineageSummary?: DataSourceRunLineageSummary;
};

export const GetEnvironmentBlueprintConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      environmentBlueprintId: Schema_String.check(schemaPattern_2),
      provisioningRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      environmentRolePermissionBoundary: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_22)),
      ),
      manageAccessRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      enabledRegions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(4),
              isMaxCodePoints(16),
              schemaPattern_23,
            ),
          ).check(isMinLength(0)),
        ),
      ),
      regionalParameters: optionalKey(
        optionalRestJsonMember(RegionalParameterMap),
      ),
      allowUserProvidedConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      resourceConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceConfiguration).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      provisioningConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(ProvisioningConfiguration)),
      ),
    }),
  );

export type GetEnvironmentBlueprintConfigurationResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly provisioningRoleArn?: typeof Schema_String.Type;
  readonly environmentRolePermissionBoundary?: typeof Schema_String.Type;
  readonly manageAccessRoleArn?: typeof Schema_String.Type;
  readonly enabledRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly regionalParameters?: RegionalParameterMap;
  readonly allowUserProvidedConfigurations?: typeof Schema_Boolean.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly resourceConfigurations?: ReadonlyArray<ResourceConfiguration>;
  readonly provisioningConfigurations?: ReadonlyArray<ProvisioningConfiguration>;
};

export const PutEnvironmentBlueprintConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      environmentBlueprintIdentifier: Schema_String.check(schemaPattern_2),
      provisioningRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      manageAccessRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      environmentRolePermissionBoundary: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_22)),
      ),
      enabledRegions: Schema_Array(
        Schema_String.check(
          isMinCodePoints(4),
          isMaxCodePoints(16),
          schemaPattern_23,
        ),
      ).check(isMinLength(0)),
      regionalParameters: optionalKey(
        optionalRestJsonMember(RegionalParameterMap),
      ),
      resourceConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PutResourceConfiguration).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      allowUserProvidedConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      globalParameters: optionalKey(optionalRestJsonMember(GlobalParameterMap)),
      provisioningConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(ProvisioningConfiguration)),
      ),
    }),
  );

export type PutEnvironmentBlueprintConfigurationInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentBlueprintIdentifier: typeof Schema_String.Type;
  readonly provisioningRoleArn?: typeof Schema_String.Type;
  readonly manageAccessRoleArn?: typeof Schema_String.Type;
  readonly environmentRolePermissionBoundary?: typeof Schema_String.Type;
  readonly enabledRegions: ReadonlyArray<typeof Schema_String.Type>;
  readonly regionalParameters?: RegionalParameterMap;
  readonly resourceConfigurations?: ReadonlyArray<PutResourceConfiguration>;
  readonly allowUserProvidedConfigurations?: typeof Schema_Boolean.Type;
  readonly globalParameters?: GlobalParameterMap;
  readonly provisioningConfigurations?: ReadonlyArray<ProvisioningConfiguration>;
};

export const PutEnvironmentBlueprintConfigurationResponseContent =
  GetEnvironmentBlueprintConfigurationResponseContent;

export type PutEnvironmentBlueprintConfigurationResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly provisioningRoleArn?: typeof Schema_String.Type;
  readonly environmentRolePermissionBoundary?: typeof Schema_String.Type;
  readonly manageAccessRoleArn?: typeof Schema_String.Type;
  readonly enabledRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly regionalParameters?: RegionalParameterMap;
  readonly allowUserProvidedConfigurations?: typeof Schema_Boolean.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly resourceConfigurations?: ReadonlyArray<ResourceConfiguration>;
  readonly provisioningConfigurations?: ReadonlyArray<ProvisioningConfiguration>;
};

export const EnvironmentBlueprintConfigurationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      environmentBlueprintId: Schema_String.check(schemaPattern_2),
      provisioningRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      environmentRolePermissionBoundary: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_22)),
      ),
      manageAccessRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      enabledRegions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(4),
              isMaxCodePoints(16),
              schemaPattern_23,
            ),
          ).check(isMinLength(0)),
        ),
      ),
      regionalParameters: optionalKey(
        optionalRestJsonMember(RegionalParameterMap),
      ),
      allowUserProvidedConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      resourceConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceConfiguration).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      provisioningConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(ProvisioningConfiguration)),
      ),
    }).annotate({ identifier: "EnvironmentBlueprintConfigurationItem" }),
  );

export type EnvironmentBlueprintConfigurationItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly provisioningRoleArn?: typeof Schema_String.Type;
  readonly environmentRolePermissionBoundary?: typeof Schema_String.Type;
  readonly manageAccessRoleArn?: typeof Schema_String.Type;
  readonly enabledRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly regionalParameters?: RegionalParameterMap;
  readonly allowUserProvidedConfigurations?: typeof Schema_Boolean.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly resourceConfigurations?: ReadonlyArray<ResourceConfiguration>;
  readonly provisioningConfigurations?: ReadonlyArray<ProvisioningConfiguration>;
};

export const GetMetadataGenerationRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_2),
      target: optionalKey(optionalRestJsonMember(MetadataGenerationRunTarget)),
      status: optionalKey(optionalRestJsonMember(MetadataGenerationRunStatus)),
      type: optionalKey(optionalRestJsonMember(MetadataGenerationRunType)),
      types: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetadataGenerationRunType).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      owningProjectId: Schema_String.check(schemaPattern_2),
      typeStats: optionalKey(
        optionalRestJsonMember(Schema_Array(MetadataGenerationRunTypeStat)),
      ),
    }),
  );

export type GetMetadataGenerationRunResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly target?: MetadataGenerationRunTarget;
  readonly status?: MetadataGenerationRunStatus;
  readonly type?: MetadataGenerationRunType;
  readonly types?: ReadonlyArray<MetadataGenerationRunType>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly typeStats?: ReadonlyArray<MetadataGenerationRunTypeStat>;
};

export const StartMetadataGenerationRunInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      type: optionalKey(optionalRestJsonMember(MetadataGenerationRunType)),
      types: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetadataGenerationRunType).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
      target: MetadataGenerationRunTarget,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    }),
);

export type StartMetadataGenerationRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly type?: MetadataGenerationRunType;
  readonly types?: ReadonlyArray<MetadataGenerationRunType>;
  readonly target: MetadataGenerationRunTarget;
  readonly clientToken?: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
};

export const MetadataGenerationRunItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    target: optionalKey(optionalRestJsonMember(MetadataGenerationRunTarget)),
    status: optionalKey(optionalRestJsonMember(MetadataGenerationRunStatus)),
    type: optionalKey(optionalRestJsonMember(MetadataGenerationRunType)),
    types: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetadataGenerationRunType).check(
          isMinLength(1),
          isMaxLength(2),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    owningProjectId: Schema_String.check(schemaPattern_2),
  }).annotate({ identifier: "MetadataGenerationRunItem" }),
);

export type MetadataGenerationRunItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly target?: MetadataGenerationRunTarget;
  readonly status?: MetadataGenerationRunStatus;
  readonly type?: MetadataGenerationRunType;
  readonly types?: ReadonlyArray<MetadataGenerationRunType>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
};

export const GetNotebookExportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      domainId: Schema_String.check(schemaPattern),
      owningProjectId: Schema_String.check(schemaPattern_2),
      notebookId: Schema_String.check(schemaPattern_2),
      fileFormat: FileFormat,
      status: NotebookExportStatus,
      outputLocation: optionalKey(optionalRestJsonMember(OutputLocation)),
      error: optionalKey(optionalRestJsonMember(NotebookExportError)),
      completedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetNotebookExportResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly notebookId: typeof Schema_String.Type;
  readonly fileFormat: FileFormat;
  readonly status: NotebookExportStatus;
  readonly outputLocation?: OutputLocation;
  readonly error?: NotebookExportError;
  readonly completedAt?: typeof Schema_Number.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
};

export const GetNotebookRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      domainId: Schema_String.check(schemaPattern),
      owningProjectId: Schema_String.check(schemaPattern_2),
      notebookId: Schema_String.check(schemaPattern_2),
      scheduleId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      status: NotebookRunStatus,
      cellOrder: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CellInformation).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      metadata: optionalKey(optionalRestJsonMember(Metadata)),
      parameters: optionalKey(optionalRestJsonMember(Parameters)),
      computeConfiguration: optionalKey(optionalRestJsonMember(ComputeConfig)),
      networkConfiguration: optionalKey(optionalRestJsonMember(NetworkConfig)),
      timeoutConfiguration: optionalKey(optionalRestJsonMember(TimeoutConfig)),
      environmentConfiguration: optionalKey(
        optionalRestJsonMember(EnvironmentConfig),
      ),
      storageConfiguration: optionalKey(optionalRestJsonMember(StorageConfig)),
      notificationConfiguration: optionalKey(
        optionalRestJsonMember(NotificationConfig),
      ),
      triggerSource: optionalKey(optionalRestJsonMember(TriggerSource)),
      error: optionalKey(optionalRestJsonMember(NotebookRunError)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      startedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      completedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetNotebookRunResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly notebookId: typeof Schema_String.Type;
  readonly scheduleId?: typeof Schema_String.Type;
  readonly status: NotebookRunStatus;
  readonly cellOrder?: ReadonlyArray<CellInformation>;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly computeConfiguration?: ComputeConfig;
  readonly networkConfiguration?: NetworkConfig;
  readonly timeoutConfiguration?: TimeoutConfig;
  readonly environmentConfiguration?: EnvironmentConfig;
  readonly storageConfiguration?: StorageConfig;
  readonly notificationConfiguration?: NotificationConfig;
  readonly triggerSource?: TriggerSource;
  readonly error?: NotebookRunError;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
};

export const StartNotebookRunInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    notebookIdentifier: Schema_String.check(schemaPattern_2),
    scheduleIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    computeConfiguration: optionalKey(optionalRestJsonMember(ComputeConfig)),
    networkConfiguration: optionalKey(optionalRestJsonMember(NetworkConfig)),
    timeoutConfiguration: optionalKey(optionalRestJsonMember(TimeoutConfig)),
    notificationConfiguration: optionalKey(
      optionalRestJsonMember(NotificationConfig),
    ),
    triggerSource: optionalKey(optionalRestJsonMember(TriggerSource)),
    metadata: optionalKey(optionalRestJsonMember(Metadata)),
    parameters: optionalKey(optionalRestJsonMember(Parameters)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartNotebookRunInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly notebookIdentifier: typeof Schema_String.Type;
  readonly scheduleIdentifier?: typeof Schema_String.Type;
  readonly computeConfiguration?: ComputeConfig;
  readonly networkConfiguration?: NetworkConfig;
  readonly timeoutConfiguration?: TimeoutConfig;
  readonly notificationConfiguration?: NotificationConfig;
  readonly triggerSource?: TriggerSource;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StartNotebookRunResponseContent = GetNotebookRunResponseContent;

export type StartNotebookRunResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly notebookId: typeof Schema_String.Type;
  readonly scheduleId?: typeof Schema_String.Type;
  readonly status: NotebookRunStatus;
  readonly cellOrder?: ReadonlyArray<CellInformation>;
  readonly metadata?: Metadata;
  readonly parameters?: Parameters;
  readonly computeConfiguration?: ComputeConfig;
  readonly networkConfiguration?: NetworkConfig;
  readonly timeoutConfiguration?: TimeoutConfig;
  readonly environmentConfiguration?: EnvironmentConfig;
  readonly storageConfiguration?: StorageConfig;
  readonly notificationConfiguration?: NotificationConfig;
  readonly triggerSource?: TriggerSource;
  readonly error?: NotebookRunError;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
};

export const NotebookRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    domainId: Schema_String.check(schemaPattern),
    owningProjectId: Schema_String.check(schemaPattern_2),
    notebookId: Schema_String.check(schemaPattern_2),
    scheduleId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    status: NotebookRunStatus,
    triggerSource: optionalKey(optionalRestJsonMember(TriggerSource)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    completedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NotebookRunSummary" }),
);

export type NotebookRunSummary = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly notebookId: typeof Schema_String.Type;
  readonly scheduleId?: typeof Schema_String.Type;
  readonly status: NotebookRunStatus;
  readonly triggerSource?: TriggerSource;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly completedAt?: typeof Schema_Number.Type;
};

export const ListEntityOwnersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      owners: Schema_Array(OwnerPropertiesOutput),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListEntityOwnersResponseContent = {
  readonly owners: ReadonlyArray<OwnerPropertiesOutput>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RejectPredictionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    rejectRule: optionalKey(optionalRestJsonMember(RejectRule)),
    rejectChoices: optionalKey(
      optionalRestJsonMember(Schema_Array(RejectChoice)),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type RejectPredictionsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
  readonly rejectRule?: RejectRule;
  readonly rejectChoices?: ReadonlyArray<RejectChoice>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const SearchInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    owningProjectIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    searchScope: InventorySearchScope,
    searchText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    searchIn: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchInItem).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    filters: optionalKey(optionalRestJsonMember(FilterClause)),
    sort: optionalKey(optionalRestJsonMember(SearchSort)),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchOutputAdditionalAttribute).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }),
);

export type SearchInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly searchScope: InventorySearchScope;
  readonly searchText?: typeof Schema_String.Type;
  readonly searchIn?: ReadonlyArray<SearchInItem>;
  readonly filters?: FilterClause;
  readonly sort?: SearchSort;
  readonly additionalAttributes?: ReadonlyArray<SearchOutputAdditionalAttribute>;
};

export const SearchListingsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    searchText: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
    ),
    searchIn: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchInItem).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    filters: optionalKey(optionalRestJsonMember(FilterClause)),
    aggregations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AggregationListItem).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    sort: optionalKey(optionalRestJsonMember(SearchSort)),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchOutputAdditionalAttribute).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }),
);

export type SearchListingsInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly searchText?: typeof Schema_String.Type;
  readonly searchIn?: ReadonlyArray<SearchInItem>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: FilterClause;
  readonly aggregations?: ReadonlyArray<AggregationListItem>;
  readonly sort?: SearchSort;
  readonly additionalAttributes?: ReadonlyArray<SearchOutputAdditionalAttribute>;
};

export const SearchTypesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    searchScope: TypesSearchScope,
    searchText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    searchIn: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchInItem).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    filters: optionalKey(optionalRestJsonMember(FilterClause)),
    sort: optionalKey(optionalRestJsonMember(SearchSort)),
    managed: Schema_Boolean,
  }),
);

export type SearchTypesInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly searchScope: TypesSearchScope;
  readonly searchText?: typeof Schema_String.Type;
  readonly searchIn?: ReadonlyArray<SearchInItem>;
  readonly filters?: FilterClause;
  readonly sort?: SearchSort;
  readonly managed: typeof Schema_Boolean.Type;
};

export const EntityPattern = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entityType: GraphEntityType,
    identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(2086)),
    filters: optionalKey(optionalRestJsonMember(FilterClause)),
  }).annotate({ identifier: "EntityPattern" }),
);

export type EntityPattern = {
  readonly entityType: GraphEntityType;
  readonly identifier: typeof Schema_String.Type;
  readonly filters?: FilterClause;
};

export const AssetPermission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetId: Schema_String.check(schemaPattern_2),
    permissions: Permissions,
  }).annotate({ identifier: "AssetPermission" }),
);

export type AssetPermission = {
  readonly assetId: typeof Schema_String.Type;
  readonly permissions: Permissions;
};

export const SubscribedAsset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetId: Schema_String.check(schemaPattern_2),
    assetRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    status: SubscriptionGrantStatus,
    targetName: optionalKey(optionalRestJsonMember(Schema_String)),
    failureCause: optionalKey(optionalRestJsonMember(FailureCause)),
    grantedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    failureTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    assetScope: optionalKey(optionalRestJsonMember(AssetScope)),
    permissions: optionalKey(optionalRestJsonMember(Permissions)),
  }).annotate({ identifier: "SubscribedAsset" }),
);

export type SubscribedAsset = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetRevision: typeof Schema_String.Type;
  readonly status: SubscriptionGrantStatus;
  readonly targetName?: typeof Schema_String.Type;
  readonly failureCause?: FailureCause;
  readonly grantedTimestamp?: typeof Schema_Number.Type;
  readonly failureTimestamp?: typeof Schema_Number.Type;
  readonly assetScope?: AssetScope;
  readonly permissions?: Permissions;
};

export const SubscribedAssetListing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entityId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    entityRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    entityType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    forms: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
    assetScope: optionalKey(optionalRestJsonMember(AssetScope)),
    permissions: optionalKey(optionalRestJsonMember(Permissions)),
  }).annotate({ identifier: "SubscribedAssetListing" }),
);

export type SubscribedAssetListing = {
  readonly entityId?: typeof Schema_String.Type;
  readonly entityRevision?: typeof Schema_String.Type;
  readonly entityType?: typeof Schema_String.Type;
  readonly forms?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly assetScope?: AssetScope;
  readonly permissions?: Permissions;
};

export const EnvironmentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
    environmentBlueprintId: Schema_String.check(schemaPattern_2),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    deploymentMode: optionalKey(optionalRestJsonMember(DeploymentMode)),
    configurationParameters: optionalKey(
      optionalRestJsonMember(EnvironmentConfigurationParametersDetails),
    ),
    awsAccount: optionalKey(optionalRestJsonMember(AwsAccount)),
    accountPools: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    awsRegion: optionalKey(optionalRestJsonMember(Region)),
    deploymentOrder: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(16).annotate({
            expected: "a value less than or equal to 16",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "EnvironmentConfiguration" }),
);

export type EnvironmentConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly environmentBlueprintId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly deploymentMode?: DeploymentMode;
  readonly configurationParameters?: EnvironmentConfigurationParametersDetails;
  readonly awsAccount?: AwsAccount;
  readonly accountPools?: ReadonlyArray<typeof Schema_String.Type>;
  readonly awsRegion?: Region;
  readonly deploymentOrder?: typeof Schema_Number.Type;
};

export const RuleScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetType: optionalKey(optionalRestJsonMember(AssetTypesForRule)),
    dataProduct: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    project: optionalKey(optionalRestJsonMember(ProjectsForRule)),
  }).annotate({ identifier: "RuleScope" }),
);

export type RuleScope = {
  readonly assetType?: AssetTypesForRule;
  readonly dataProduct?: typeof Schema_Boolean.Type;
  readonly project?: ProjectsForRule;
};

export const RuleDetail = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        metadataFormEnforcementDetail: MetadataFormEnforcementDetail,
      }).annotate({ title: "metadataFormEnforcementDetail" }),
      Struct({
        glossaryTermEnforcementDetail: GlossaryTermEnforcementDetail,
      }).annotate({ title: "glossaryTermEnforcementDetail" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleDetail" }),
);

export type RuleDetail =
  | {
      readonly metadataFormEnforcementDetail: MetadataFormEnforcementDetail;
    }
  | {
      readonly glossaryTermEnforcementDetail: GlossaryTermEnforcementDetail;
    };

export const JobRunDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        lineageRunDetails: LineageRunDetails,
      }).annotate({ title: "lineageRunDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobRunDetails" }),
);

export type JobRunDetails = {
  readonly lineageRunDetails: LineageRunDetails;
};

export const DataProductListing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataProductId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    dataProductRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    forms: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
    owningProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    items: optionalKey(optionalRestJsonMember(Schema_Array(ListingSummary))),
  }).annotate({ identifier: "DataProductListing" }),
);

export type DataProductListing = {
  readonly dataProductId?: typeof Schema_String.Type;
  readonly dataProductRevision?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly forms?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly items?: ReadonlyArray<ListingSummary>;
};

export const ProjectMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memberDetails: MemberDetails,
    designation: UserDesignation,
    userCreatedDesignationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "ProjectMember" }),
);

export type ProjectMember = {
  readonly memberDetails: MemberDetails;
  readonly designation: UserDesignation;
  readonly userCreatedDesignationId?: typeof Schema_String.Type;
};

export const SourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_36,
        ),
      }).annotate({ title: "s3" }),
      Struct({
        s3Files: S3FilesLocation,
      }).annotate({ title: "s3Files" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceLocation" }),
);

export type SourceLocation =
  | {
      readonly s3: typeof Schema_String.Type;
    }
  | {
      readonly s3Files: S3FilesLocation;
    };

export const ProjectPolicyGrantPrincipal = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectDesignation: ProjectDesignation,
      userCreatedDesignationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      projectIdentifier: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      projectGrantFilter: optionalKey(
        optionalRestJsonMember(ProjectGrantFilter),
      ),
    }).annotate({ identifier: "ProjectPolicyGrantPrincipal" }),
);

export type ProjectPolicyGrantPrincipal = {
  readonly projectDesignation: ProjectDesignation;
  readonly userCreatedDesignationId?: typeof Schema_String.Type;
  readonly projectIdentifier?: typeof Schema_String.Type;
  readonly projectGrantFilter?: ProjectGrantFilter;
};

export const DomainUnitPolicyGrantPrincipal = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainUnitDesignation: DomainUnitDesignation,
      domainUnitIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      domainUnitGrantFilter: optionalKey(
        optionalRestJsonMember(DomainUnitGrantFilter),
      ),
    }).annotate({ identifier: "DomainUnitPolicyGrantPrincipal" }),
);

export type DomainUnitPolicyGrantPrincipal = {
  readonly domainUnitDesignation: DomainUnitDesignation;
  readonly domainUnitIdentifier?: typeof Schema_String.Type;
  readonly domainUnitGrantFilter?: DomainUnitGrantFilter;
};

export const RedshiftPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storage: optionalKey(optionalRestJsonMember(RedshiftStorageProperties)),
    databaseName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    host: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    credentials: optionalKey(optionalRestJsonMember(RedshiftCredentials)),
    lineageSync: optionalKey(
      optionalRestJsonMember(RedshiftLineageSyncConfigurationInput),
    ),
  }).annotate({ identifier: "RedshiftPropertiesInput" }),
);

export type RedshiftPropertiesInput = {
  readonly storage?: RedshiftStorageProperties;
  readonly databaseName?: typeof Schema_String.Type;
  readonly host?: typeof Schema_String.Type;
  readonly port?: typeof Schema_Number.Type;
  readonly credentials?: RedshiftCredentials;
  readonly lineageSync?: RedshiftLineageSyncConfigurationInput;
};

export const RedshiftPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storage: optionalKey(optionalRestJsonMember(RedshiftStorageProperties)),
    databaseName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    host: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    credentials: optionalKey(optionalRestJsonMember(RedshiftCredentials)),
    lineageSync: optionalKey(
      optionalRestJsonMember(RedshiftLineageSyncConfigurationInput),
    ),
  }).annotate({ identifier: "RedshiftPropertiesPatch" }),
);

export type RedshiftPropertiesPatch = {
  readonly storage?: RedshiftStorageProperties;
  readonly databaseName?: typeof Schema_String.Type;
  readonly host?: typeof Schema_String.Type;
  readonly port?: typeof Schema_Number.Type;
  readonly credentials?: RedshiftCredentials;
  readonly lineageSync?: RedshiftLineageSyncConfigurationInput;
};

export const RedshiftPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storage: optionalKey(optionalRestJsonMember(RedshiftStorageProperties)),
    credentials: optionalKey(optionalRestJsonMember(RedshiftCredentials)),
    isProvisionedSecret: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    jdbcIamUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    jdbcUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    redshiftTempDir: optionalKey(optionalRestJsonMember(Schema_String)),
    lineageSync: optionalKey(
      optionalRestJsonMember(RedshiftLineageSyncConfigurationOutput),
    ),
    status: optionalKey(optionalRestJsonMember(ConnectionStatus)),
    databaseName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RedshiftPropertiesOutput" }),
);

export type RedshiftPropertiesOutput = {
  readonly storage?: RedshiftStorageProperties;
  readonly credentials?: RedshiftCredentials;
  readonly isProvisionedSecret?: typeof Schema_Boolean.Type;
  readonly jdbcIamUrl?: typeof Schema_String.Type;
  readonly jdbcUrl?: typeof Schema_String.Type;
  readonly redshiftTempDir?: typeof Schema_String.Type;
  readonly lineageSync?: RedshiftLineageSyncConfigurationOutput;
  readonly status?: ConnectionStatus;
  readonly databaseName?: typeof Schema_String.Type;
};

export const GlueSelfGrantStatusOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    selfGrantStatusDetails: Schema_Array(SelfGrantStatusDetail),
  }).annotate({ identifier: "GlueSelfGrantStatusOutput" }),
);

export type GlueSelfGrantStatusOutput = {
  readonly selfGrantStatusDetails: ReadonlyArray<SelfGrantStatusDetail>;
};

export const RedshiftSelfGrantStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      selfGrantStatusDetails: Schema_Array(SelfGrantStatusDetail),
    }).annotate({ identifier: "RedshiftSelfGrantStatusOutput" }),
);

export type RedshiftSelfGrantStatusOutput = {
  readonly selfGrantStatusDetails: ReadonlyArray<SelfGrantStatusDetail>;
};

export const EventSummary = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        openLineageRunEventSummary: OpenLineageRunEventSummary,
      }).annotate({ title: "openLineageRunEventSummary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EventSummary" }),
);

export type EventSummary = {
  readonly openLineageRunEventSummary: OpenLineageRunEventSummary;
};

export const Topic = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subject: Schema_String,
    resource: NotificationResource,
    role: NotificationRole,
  }).annotate({ identifier: "Topic" }),
);

export type Topic = {
  readonly subject: typeof Schema_String.Type;
  readonly resource: NotificationResource;
  readonly role: NotificationRole;
};

export const RowFilter: Codec<RowFilter> = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          expression: RowFilterExpression,
        }).annotate({ title: "expression" }),
        Struct({
          and: Schema_Array(suspend((): Codec<RowFilter> => RowFilter)),
        }).annotate({ title: "and" }),
        Struct({
          or: Schema_Array(suspend((): Codec<RowFilter> => RowFilter)),
        }).annotate({ title: "or" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RowFilter" }),
);

export type RowFilter =
  | {
      readonly expression: RowFilterExpression;
    }
  | {
      readonly and: ReadonlyArray<RowFilter>;
    }
  | {
      readonly or: ReadonlyArray<RowFilter>;
    };

export const AuthenticationConfigurationPatch =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      secretArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_55)),
      ),
      basicAuthenticationCredentials: optionalKey(
        optionalRestJsonMember(BasicAuthenticationCredentials),
      ),
      oAuth2Properties: optionalKey(
        optionalRestJsonMember(OAuth2PropertiesPatch),
      ),
    }).annotate({ identifier: "AuthenticationConfigurationPatch" }),
  );

export type AuthenticationConfigurationPatch = {
  readonly secretArn?: typeof Schema_String.Type;
  readonly basicAuthenticationCredentials?: BasicAuthenticationCredentials;
  readonly oAuth2Properties?: OAuth2PropertiesPatch;
};

export const AuthenticationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      authenticationType: optionalKey(
        optionalRestJsonMember(AuthenticationType),
      ),
      secretArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_55)),
      ),
      oAuth2Properties: optionalKey(optionalRestJsonMember(OAuth2Properties)),
    }).annotate({ identifier: "AuthenticationConfiguration" }),
);

export type AuthenticationConfiguration = {
  readonly authenticationType?: AuthenticationType;
  readonly secretArn?: typeof Schema_String.Type;
  readonly oAuth2Properties?: OAuth2Properties;
};

export const AuthenticationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authenticationType: optionalKey(
        optionalRestJsonMember(AuthenticationType),
      ),
      oAuth2Properties: optionalKey(optionalRestJsonMember(OAuth2Properties)),
      secretArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_55)),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_58)),
      ),
      basicAuthenticationCredentials: optionalKey(
        optionalRestJsonMember(BasicAuthenticationCredentials),
      ),
      customAuthenticationCredentials: optionalKey(
        optionalRestJsonMember(CredentialMap),
      ),
    }).annotate({ identifier: "AuthenticationConfigurationInput" }),
  );

export type AuthenticationConfigurationInput = {
  readonly authenticationType?: AuthenticationType;
  readonly oAuth2Properties?: OAuth2Properties;
  readonly secretArn?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly basicAuthenticationCredentials?: BasicAuthenticationCredentials;
  readonly customAuthenticationCredentials?: CredentialMap;
};

export const RelationalFilterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      databaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      schemaName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      filterExpressions: optionalKey(
        optionalRestJsonMember(Schema_Array(FilterExpression)),
      ),
    }).annotate({ identifier: "RelationalFilterConfiguration" }),
);

export type RelationalFilterConfiguration = {
  readonly databaseName: typeof Schema_String.Type;
  readonly schemaName?: typeof Schema_String.Type;
  readonly filterExpressions?: ReadonlyArray<FilterExpression>;
};

export const MatchRationaleItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        textMatches: Schema_Array(TextMatchItem),
      }).annotate({ title: "textMatches" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MatchRationaleItem" }),
);

export type MatchRationaleItem = {
  readonly textMatches: ReadonlyArray<TextMatchItem>;
};

export const QueryGraphResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(ResultItem))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type QueryGraphResponseContent = {
  readonly items?: ReadonlyArray<ResultItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchTypesResultItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        assetTypeItem: AssetTypeItem,
      }).annotate({ title: "assetTypeItem" }),
      Struct({
        formTypeItem: FormTypeData,
      }).annotate({ title: "formTypeItem" }),
      Struct({
        lineageNodeTypeItem: LineageNodeTypeItem,
      }).annotate({ title: "lineageNodeTypeItem" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SearchTypesResultItem" }),
);

export type SearchTypesResultItem =
  | {
      readonly assetTypeItem: AssetTypeItem;
    }
  | {
      readonly formTypeItem: FormTypeData;
    }
  | {
      readonly lineageNodeTypeItem: LineageNodeTypeItem;
    };

export const ListDataSourceRunActivitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(DataSourceRunActivity),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListDataSourceRunActivitiesResponseContent = {
  readonly items: ReadonlyArray<DataSourceRunActivity>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDataSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(DataSourceSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListDataSourcesResponseContent = {
  readonly items: ReadonlyArray<DataSourceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      projectStatus: optionalKey(optionalRestJsonMember(ProjectStatus)),
      failureReasons: optionalKey(
        optionalRestJsonMember(Schema_Array(ProjectDeletionError)),
      ),
      createdBy: Schema_String,
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      resourceTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceTag).check(isMaxLength(25)),
        ),
      ),
      glossaryTerms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            isMinLength(1),
            isMaxLength(20),
          ),
        ),
      ),
      domainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      projectProfileId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      userParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EnvironmentConfigurationUserParameter),
        ),
      ),
      environmentDeploymentDetails: optionalKey(
        optionalRestJsonMember(EnvironmentDeploymentDetails),
      ),
      projectCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateProjectResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly projectStatus?: ProjectStatus;
  readonly failureReasons?: ReadonlyArray<ProjectDeletionError>;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly resourceTags?: ReadonlyArray<ResourceTag>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainUnitId?: typeof Schema_String.Type;
  readonly projectProfileId?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentConfigurationUserParameter>;
  readonly environmentDeploymentDetails?: EnvironmentDeploymentDetails;
  readonly projectCategory?: typeof Schema_String.Type;
};

export const GetProjectResponseContent = CreateProjectResponseContent;

export type GetProjectResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly projectStatus?: ProjectStatus;
  readonly failureReasons?: ReadonlyArray<ProjectDeletionError>;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly resourceTags?: ReadonlyArray<ResourceTag>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainUnitId?: typeof Schema_String.Type;
  readonly projectProfileId?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentConfigurationUserParameter>;
  readonly environmentDeploymentDetails?: EnvironmentDeploymentDetails;
  readonly projectCategory?: typeof Schema_String.Type;
};

export const UpdateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    resourceTags: optionalKey(optionalRestJsonMember(Tags)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    domainUnitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    environmentDeploymentDetails: optionalKey(
      optionalRestJsonMember(EnvironmentDeploymentDetails),
    ),
    userParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EnvironmentConfigurationUserParameter),
      ),
    ),
    projectProfileVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    projectProfileAction: optionalKey(
      optionalRestJsonMember(ProjectProfileAction),
    ),
  }),
);

export type UpdateProjectInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resourceTags?: Tags;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainUnitId?: typeof Schema_String.Type;
  readonly environmentDeploymentDetails?: EnvironmentDeploymentDetails;
  readonly userParameters?: ReadonlyArray<EnvironmentConfigurationUserParameter>;
  readonly projectProfileVersion?: typeof Schema_String.Type;
  readonly projectProfileAction?: ProjectProfileAction;
};

export const UpdateProjectResponseContent = CreateProjectResponseContent;

export type UpdateProjectResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly projectStatus?: ProjectStatus;
  readonly failureReasons?: ReadonlyArray<ProjectDeletionError>;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly resourceTags?: ReadonlyArray<ResourceTag>;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly domainUnitId?: typeof Schema_String.Type;
  readonly projectProfileId?: typeof Schema_String.Type;
  readonly userParameters?: ReadonlyArray<EnvironmentConfigurationUserParameter>;
  readonly environmentDeploymentDetails?: EnvironmentDeploymentDetails;
  readonly projectCategory?: typeof Schema_String.Type;
};

export const ListEnvironmentBlueprintsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(EnvironmentBlueprintSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListEnvironmentBlueprintsResponseContent = {
  readonly items: ReadonlyArray<EnvironmentBlueprintSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEnvironmentActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentActionSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListEnvironmentActionsResponseContent = {
  readonly items?: ReadonlyArray<EnvironmentActionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchUserProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(UserProfileSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type SearchUserProfilesResponseContent = {
  readonly items?: ReadonlyArray<UserProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SubscribedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        project: SubscribedProject,
      }).annotate({ title: "project" }),
      Struct({
        user: SubscribedUser,
      }).annotate({ title: "user" }),
      Struct({
        group: SubscribedGroup,
      }).annotate({ title: "group" }),
      Struct({
        iam: SubscribedIamPrincipal,
      }).annotate({ title: "iam" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SubscribedPrincipal" }),
);

export type SubscribedPrincipal =
  | {
      readonly project: SubscribedProject;
    }
  | {
      readonly user: SubscribedUser;
    }
  | {
      readonly group: SubscribedGroup;
    }
  | {
      readonly iam: SubscribedIamPrincipal;
    };

export const ListDataSourceRunsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(DataSourceRunSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListDataSourceRunsResponseContent = {
  readonly items: ReadonlyArray<DataSourceRunSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEnvironmentBlueprintConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EnvironmentBlueprintConfigurationItem),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListEnvironmentBlueprintConfigurationsResponseContent = {
  readonly items?: ReadonlyArray<EnvironmentBlueprintConfigurationItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMetadataGenerationRunsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(MetadataGenerationRunItem)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListMetadataGenerationRunsResponseContent = {
  readonly items?: ReadonlyArray<MetadataGenerationRunItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListNotebookRunsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(NotebookRunSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListNotebookRunsResponseContent = {
  readonly items?: ReadonlyArray<NotebookRunSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const MatchClause = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        relationPattern: RelationPattern,
      }).annotate({ title: "relationPattern" }),
      Struct({
        entityPattern: EntityPattern,
      }).annotate({ title: "entityPattern" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MatchClause" }),
);

export type MatchClause =
  | {
      readonly relationPattern: RelationPattern;
    }
  | {
      readonly entityPattern: EntityPattern;
    };

export const AcceptSubscriptionRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      identifier: Schema_String.check(schemaPattern_2),
      decisionComment: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      assetScopes: optionalKey(
        optionalRestJsonMember(Schema_Array(AcceptedAssetScope)),
      ),
      assetPermissions: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetPermission)),
      ),
    }),
);

export type AcceptSubscriptionRequestInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
  readonly assetScopes?: ReadonlyArray<AcceptedAssetScope>;
  readonly assetPermissions?: ReadonlyArray<AssetPermission>;
};

export const CreateSubscriptionRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainIdentifier: Schema_String.check(schemaPattern),
      subscribedPrincipals: Schema_Array(SubscribedPrincipalInput).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      subscribedListings: Schema_Array(SubscribedListingInput).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      requestReason: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      metadataForms: optionalKey(
        optionalRestJsonMember(Schema_Array(FormInput)),
      ),
      assetPermissions: optionalKey(
        optionalRestJsonMember(Schema_Array(AssetPermission)),
      ),
      assetScopes: optionalKey(
        optionalRestJsonMember(Schema_Array(AcceptedAssetScope)),
      ),
      defaultSubscribedLocation: optionalKey(
        optionalRestJsonMember(SubscribedLocation),
      ),
    }),
);

export type CreateSubscriptionRequestInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly subscribedPrincipals: ReadonlyArray<SubscribedPrincipalInput>;
  readonly subscribedListings: ReadonlyArray<SubscribedListingInput>;
  readonly requestReason: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly metadataForms?: ReadonlyArray<FormInput>;
  readonly assetPermissions?: ReadonlyArray<AssetPermission>;
  readonly assetScopes?: ReadonlyArray<AcceptedAssetScope>;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const SubscribedListingItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        assetListing: SubscribedAssetListing,
      }).annotate({ title: "assetListing" }),
      Struct({
        productListing: SubscribedProductListing,
      }).annotate({ title: "productListing" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SubscribedListingItem" }),
);

export type SubscribedListingItem =
  | {
      readonly assetListing: SubscribedAssetListing;
    }
  | {
      readonly productListing: SubscribedProductListing;
    };

export const CreateProjectProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    projectResourceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTagParameter).check(isMaxLength(25)),
      ),
    ),
    allowCustomProjectResourceTags: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    projectResourceTagsDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    environmentConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(EnvironmentConfiguration)),
    ),
    domainUnitIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type CreateProjectProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly projectResourceTags?: ReadonlyArray<ResourceTagParameter>;
  readonly allowCustomProjectResourceTags?: typeof Schema_Boolean.Type;
  readonly projectResourceTagsDescription?: typeof Schema_String.Type;
  readonly environmentConfigurations?: ReadonlyArray<EnvironmentConfiguration>;
  readonly domainUnitIdentifier?: typeof Schema_String.Type;
};

export const CreateProjectProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern),
      id: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(Status)),
      projectResourceTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceTagParameter).check(isMaxLength(25)),
        ),
      ),
      allowCustomProjectResourceTags: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      projectResourceTagsDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      environmentConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentConfiguration)),
      ),
      createdBy: Schema_String,
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      domainUnitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateProjectProfileResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly projectResourceTags?: ReadonlyArray<ResourceTagParameter>;
  readonly allowCustomProjectResourceTags?: typeof Schema_Boolean.Type;
  readonly projectResourceTagsDescription?: typeof Schema_String.Type;
  readonly environmentConfigurations?: ReadonlyArray<EnvironmentConfiguration>;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const GetProjectProfileResponseContent =
  CreateProjectProfileResponseContent;

export type GetProjectProfileResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly projectResourceTags?: ReadonlyArray<ResourceTagParameter>;
  readonly allowCustomProjectResourceTags?: typeof Schema_Boolean.Type;
  readonly projectResourceTagsDescription?: typeof Schema_String.Type;
  readonly environmentConfigurations?: ReadonlyArray<EnvironmentConfiguration>;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const UpdateProjectProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    projectResourceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTagParameter).check(isMaxLength(25)),
      ),
    ),
    allowCustomProjectResourceTags: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    projectResourceTagsDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    environmentConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(EnvironmentConfiguration)),
    ),
    domainUnitIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateProjectProfileInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly projectResourceTags?: ReadonlyArray<ResourceTagParameter>;
  readonly allowCustomProjectResourceTags?: typeof Schema_Boolean.Type;
  readonly projectResourceTagsDescription?: typeof Schema_String.Type;
  readonly environmentConfigurations?: ReadonlyArray<EnvironmentConfiguration>;
  readonly domainUnitIdentifier?: typeof Schema_String.Type;
};

export const UpdateProjectProfileResponseContent =
  CreateProjectProfileResponseContent;

export type UpdateProjectProfileResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly projectResourceTags?: ReadonlyArray<ResourceTagParameter>;
  readonly allowCustomProjectResourceTags?: typeof Schema_Boolean.Type;
  readonly projectResourceTagsDescription?: typeof Schema_String.Type;
  readonly environmentConfigurations?: ReadonlyArray<EnvironmentConfiguration>;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly domainUnitId?: typeof Schema_String.Type;
};

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ruleType: optionalKey(optionalRestJsonMember(RuleType)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    targetType: optionalKey(optionalRestJsonMember(RuleTargetType)),
    target: optionalKey(optionalRestJsonMember(RuleTarget)),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
    scope: optionalKey(optionalRestJsonMember(RuleScope)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = {
  readonly identifier?: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
  readonly ruleType?: RuleType;
  readonly name?: typeof Schema_String.Type;
  readonly targetType?: RuleTargetType;
  readonly target?: RuleTarget;
  readonly action?: RuleAction;
  readonly scope?: RuleScope;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly lastUpdatedBy?: typeof Schema_String.Type;
};

export const CreateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    target: RuleTarget,
    action: RuleAction,
    scope: RuleScope,
    detail: RuleDetail,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateRuleInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly target: RuleTarget;
  readonly action: RuleAction;
  readonly scope: RuleScope;
  readonly detail: RuleDetail;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    ruleType: RuleType,
    target: RuleTarget,
    action: RuleAction,
    scope: RuleScope,
    detail: RuleDetail,
    targetType: optionalKey(optionalRestJsonMember(RuleTargetType)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    createdBy: Schema_String,
  }),
);

export type CreateRuleResponseContent = {
  readonly identifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly ruleType: RuleType;
  readonly target: RuleTarget;
  readonly action: RuleAction;
  readonly scope: RuleScope;
  readonly detail: RuleDetail;
  readonly targetType?: RuleTargetType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly createdBy: typeof Schema_String.Type;
};

export const GetRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_2),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    ruleType: RuleType,
    target: RuleTarget,
    action: RuleAction,
    scope: RuleScope,
    detail: RuleDetail,
    targetType: optionalKey(optionalRestJsonMember(RuleTargetType)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    createdBy: Schema_String,
    lastUpdatedBy: Schema_String,
  }),
);

export type GetRuleResponseContent = {
  readonly identifier: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly ruleType: RuleType;
  readonly target: RuleTarget;
  readonly action: RuleAction;
  readonly scope: RuleScope;
  readonly detail: RuleDetail;
  readonly targetType?: RuleTargetType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly lastUpdatedBy: typeof Schema_String.Type;
};

export const UpdateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    scope: optionalKey(optionalRestJsonMember(RuleScope)),
    detail: optionalKey(optionalRestJsonMember(RuleDetail)),
    includeChildDomainUnits: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateRuleInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly scope?: RuleScope;
  readonly detail?: RuleDetail;
  readonly includeChildDomainUnits?: typeof Schema_Boolean.Type;
};

export const UpdateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_2),
    revision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    ruleType: RuleType,
    target: RuleTarget,
    action: RuleAction,
    scope: RuleScope,
    detail: RuleDetail,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    createdBy: Schema_String,
    lastUpdatedBy: Schema_String,
  }),
);

export type UpdateRuleResponseContent = {
  readonly identifier: typeof Schema_String.Type;
  readonly revision: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly ruleType: RuleType;
  readonly target: RuleTarget;
  readonly action: RuleAction;
  readonly scope: RuleScope;
  readonly detail: RuleDetail;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly lastUpdatedBy: typeof Schema_String.Type;
};

export const GetJobRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: optionalKey(optionalRestJsonMember(Schema_String)),
    jobType: optionalKey(optionalRestJsonMember(JobType)),
    runMode: optionalKey(optionalRestJsonMember(JobRunMode)),
    details: optionalKey(optionalRestJsonMember(JobRunDetails)),
    status: optionalKey(optionalRestJsonMember(JobRunStatus)),
    error: optionalKey(optionalRestJsonMember(JobRunError)),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetJobRunResponseContent = {
  readonly domainId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly jobId?: typeof Schema_String.Type;
  readonly jobType?: JobType;
  readonly runMode?: JobRunMode;
  readonly details?: JobRunDetails;
  readonly status?: JobRunStatus;
  readonly error?: JobRunError;
  readonly createdBy?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
};

export const ListingItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        assetListing: AssetListing,
      }).annotate({ title: "assetListing" }),
      Struct({
        dataProductListing: DataProductListing,
      }).annotate({ title: "dataProductListing" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ListingItem" }),
);

export type ListingItem =
  | {
      readonly assetListing: AssetListing;
    }
  | {
      readonly dataProductListing: DataProductListing;
    };

export const ListProjectMembershipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      members: Schema_Array(ProjectMember),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListProjectMembershipsResponseContent = {
  readonly members: ReadonlyArray<ProjectMember>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartNotebookImportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    sourceLocation: SourceLocation,
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(NotebookType)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartNotebookImportInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly sourceLocation: SourceLocation;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type?: NotebookType;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StartNotebookImportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      notebookId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      status: optionalKey(optionalRestJsonMember(NotebookStatus)),
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      owningProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256),
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(NotebookType)),
      sourceLocation: optionalKey(optionalRestJsonMember(SourceLocation)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type StartNotebookImportResponseContent = {
  readonly notebookId?: typeof Schema_String.Type;
  readonly status?: NotebookStatus;
  readonly domainId?: typeof Schema_String.Type;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type?: NotebookType;
  readonly sourceLocation?: SourceLocation;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
};

export const StartNotebookSyncInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    owningProjectIdentifier: Schema_String.check(schemaPattern_2),
    sourceLocation: SourceLocation,
    gitMetadata: optionalKey(optionalRestJsonMember(GitMetadata)),
    notebookId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartNotebookSyncInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly owningProjectIdentifier: typeof Schema_String.Type;
  readonly sourceLocation: SourceLocation;
  readonly gitMetadata?: GitMetadata;
  readonly notebookId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StartNotebookSyncResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      notebookId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      status: optionalKey(optionalRestJsonMember(NotebookStatus)),
      domainId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      owningProjectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      sourceLocation: optionalKey(optionalRestJsonMember(SourceLocation)),
      gitMetadata: optionalKey(optionalRestJsonMember(GitMetadata)),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256),
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type StartNotebookSyncResponseContent = {
  readonly notebookId?: typeof Schema_String.Type;
  readonly status?: NotebookStatus;
  readonly domainId?: typeof Schema_String.Type;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly sourceLocation?: SourceLocation;
  readonly gitMetadata?: GitMetadata;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
};

export const PolicyGrantPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        user: UserPolicyGrantPrincipal,
      }).annotate({ title: "user" }),
      Struct({
        group: GroupPolicyGrantPrincipal,
      }).annotate({ title: "group" }),
      Struct({
        project: ProjectPolicyGrantPrincipal,
      }).annotate({ title: "project" }),
      Struct({
        domainUnit: DomainUnitPolicyGrantPrincipal,
      }).annotate({ title: "domainUnit" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyGrantPrincipal" }),
);

export type PolicyGrantPrincipal =
  | {
      readonly user: UserPolicyGrantPrincipal;
    }
  | {
      readonly group: GroupPolicyGrantPrincipal;
    }
  | {
      readonly project: ProjectPolicyGrantPrincipal;
    }
  | {
      readonly domainUnit: DomainUnitPolicyGrantPrincipal;
    };

export const ConnectionPropertiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        athenaProperties: AthenaPropertiesOutput,
      }).annotate({ title: "athenaProperties" }),
      Struct({
        glueProperties: GluePropertiesOutput,
      }).annotate({ title: "glueProperties" }),
      Struct({
        hyperPodProperties: HyperPodPropertiesOutput,
      }).annotate({ title: "hyperPodProperties" }),
      Struct({
        iamProperties: IamPropertiesOutput,
      }).annotate({ title: "iamProperties" }),
      Struct({
        redshiftProperties: RedshiftPropertiesOutput,
      }).annotate({ title: "redshiftProperties" }),
      Struct({
        sparkEmrProperties: SparkEmrPropertiesOutput,
      }).annotate({ title: "sparkEmrProperties" }),
      Struct({
        sparkGlueProperties: SparkGluePropertiesOutput,
      }).annotate({ title: "sparkGlueProperties" }),
      Struct({
        s3Properties: S3PropertiesOutput,
      }).annotate({ title: "s3Properties" }),
      Struct({
        snowflakeProperties: SnowflakePropertiesOutput,
      }).annotate({ title: "snowflakeProperties" }),
      Struct({
        amazonQProperties: AmazonQPropertiesOutput,
      }).annotate({ title: "amazonQProperties" }),
      Struct({
        mlflowProperties: MlflowPropertiesOutput,
      }).annotate({ title: "mlflowProperties" }),
      Struct({
        workflowsMwaaProperties: WorkflowsMwaaPropertiesOutput,
      }).annotate({ title: "workflowsMwaaProperties" }),
      Struct({
        workflowsServerlessProperties: WorkflowsServerlessPropertiesOutput,
      }).annotate({ title: "workflowsServerlessProperties" }),
      Struct({
        lakehouseProperties: LakehousePropertiesOutput,
      }).annotate({ title: "lakehouseProperties" }),
      Struct({
        vpcProperties: VpcPropertiesOutput,
      }).annotate({ title: "vpcProperties" }),
      Struct({
        gitProperties: GitPropertiesOutput,
      }).annotate({ title: "gitProperties" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConnectionPropertiesOutput" }),
);

export type ConnectionPropertiesOutput =
  | {
      readonly athenaProperties: AthenaPropertiesOutput;
    }
  | {
      readonly glueProperties: GluePropertiesOutput;
    }
  | {
      readonly hyperPodProperties: HyperPodPropertiesOutput;
    }
  | {
      readonly iamProperties: IamPropertiesOutput;
    }
  | {
      readonly redshiftProperties: RedshiftPropertiesOutput;
    }
  | {
      readonly sparkEmrProperties: SparkEmrPropertiesOutput;
    }
  | {
      readonly sparkGlueProperties: SparkGluePropertiesOutput;
    }
  | {
      readonly s3Properties: S3PropertiesOutput;
    }
  | {
      readonly snowflakeProperties: SnowflakePropertiesOutput;
    }
  | {
      readonly amazonQProperties: AmazonQPropertiesOutput;
    }
  | {
      readonly mlflowProperties: MlflowPropertiesOutput;
    }
  | {
      readonly workflowsMwaaProperties: WorkflowsMwaaPropertiesOutput;
    }
  | {
      readonly workflowsServerlessProperties: WorkflowsServerlessPropertiesOutput;
    }
  | {
      readonly lakehouseProperties: LakehousePropertiesOutput;
    }
  | {
      readonly vpcProperties: VpcPropertiesOutput;
    }
  | {
      readonly gitProperties: GitPropertiesOutput;
    };

export const SelfGrantStatusOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        glueSelfGrantStatus: GlueSelfGrantStatusOutput,
      }).annotate({ title: "glueSelfGrantStatus" }),
      Struct({
        redshiftSelfGrantStatus: RedshiftSelfGrantStatusOutput,
      }).annotate({ title: "redshiftSelfGrantStatus" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SelfGrantStatusOutput" }),
);

export type SelfGrantStatusOutput =
  | {
      readonly glueSelfGrantStatus: GlueSelfGrantStatusOutput;
    }
  | {
      readonly redshiftSelfGrantStatus: RedshiftSelfGrantStatusOutput;
    };

export const LineageEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    domainId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    processingStatus: optionalKey(
      optionalRestJsonMember(LineageEventProcessingStatus),
    ),
    eventTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    eventSummary: optionalKey(optionalRestJsonMember(EventSummary)),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LineageEventSummary" }),
);

export type LineageEventSummary = {
  readonly id?: typeof Schema_String.Type;
  readonly domainId?: typeof Schema_String.Type;
  readonly processingStatus?: LineageEventProcessingStatus;
  readonly eventTime?: typeof Schema_Number.Type;
  readonly eventSummary?: EventSummary;
  readonly createdBy?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const NotificationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_2),
    domainIdentifier: Schema_String.check(schemaPattern),
    type: NotificationType,
    topic: Topic,
    title: Schema_String.annotate({ format: "password" }).check(
      isMaxCodePoints(1000),
    ),
    message: Schema_String.annotate({ format: "password" }).check(
      isMaxCodePoints(16384),
    ),
    status: optionalKey(optionalRestJsonMember(TaskStatus)),
    actionLink: Schema_String.annotate({ format: "password" }),
    creationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    metadata: optionalKey(optionalRestJsonMember(MetadataMap)),
  }).annotate({ identifier: "NotificationOutput" }),
);

export type NotificationOutput = {
  readonly identifier: typeof Schema_String.Type;
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly type: NotificationType;
  readonly topic: Topic;
  readonly title: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
  readonly status?: TaskStatus;
  readonly actionLink: typeof Schema_String.Type;
  readonly creationTimestamp: typeof Schema_Number.Type;
  readonly lastUpdatedTimestamp: typeof Schema_Number.Type;
  readonly metadata?: MetadataMap;
};

export const RowFilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rowFilter: RowFilter,
    sensitive: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }).annotate({ identifier: "RowFilterConfiguration" }),
);

export type RowFilterConfiguration = {
  readonly rowFilter: RowFilter;
  readonly sensitive?: typeof Schema_Boolean.Type;
};

export const GlueConnectionPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionProperties: optionalKey(
      optionalRestJsonMember(ConnectionProperties),
    ),
    authenticationConfiguration: optionalKey(
      optionalRestJsonMember(AuthenticationConfigurationPatch),
    ),
  }).annotate({ identifier: "GlueConnectionPatch" }),
);

export type GlueConnectionPatch = {
  readonly description?: typeof Schema_String.Type;
  readonly connectionProperties?: ConnectionProperties;
  readonly authenticationConfiguration?: AuthenticationConfigurationPatch;
};

export const ConnectivityPropertiesPatch = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_57),
        ),
      ),
      connectionProperties: optionalKey(
        optionalRestJsonMember(ConnectionProperties),
      ),
      authenticationConfiguration: optionalKey(
        optionalRestJsonMember(AuthenticationConfigurationPatch),
      ),
    }).annotate({ identifier: "ConnectivityPropertiesPatch" }),
);

export type ConnectivityPropertiesPatch = {
  readonly description?: typeof Schema_String.Type;
  readonly connectionProperties?: ConnectionProperties;
  readonly authenticationConfiguration?: AuthenticationConfigurationPatch;
};

export const GlueConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
    connectionType: optionalKey(optionalRestJsonMember(ConnectionType)),
    matchCriteria: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    connectionProperties: optionalKey(
      optionalRestJsonMember(ConnectionProperties),
    ),
    sparkProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    athenaProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    pythonProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    physicalConnectionRequirements: optionalKey(
      optionalRestJsonMember(PhysicalConnectionRequirements),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ConnectionStatus)),
    statusReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
      ),
    ),
    lastConnectionValidationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    authenticationConfiguration: optionalKey(
      optionalRestJsonMember(AuthenticationConfiguration),
    ),
    connectionSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    compatibleComputeEnvironments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComputeEnvironments).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "GlueConnection" }),
);

export type GlueConnection = {
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly connectionType?: ConnectionType;
  readonly matchCriteria?: ReadonlyArray<typeof Schema_String.Type>;
  readonly connectionProperties?: ConnectionProperties;
  readonly sparkProperties?: PropertyMap;
  readonly athenaProperties?: PropertyMap;
  readonly pythonProperties?: PropertyMap;
  readonly physicalConnectionRequirements?: PhysicalConnectionRequirements;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
  readonly lastUpdatedBy?: typeof Schema_String.Type;
  readonly status?: ConnectionStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly lastConnectionValidationTime?: typeof Schema_Number.Type;
  readonly authenticationConfiguration?: AuthenticationConfiguration;
  readonly connectionSchemaVersion?: typeof Schema_Number.Type;
  readonly compatibleComputeEnvironments?: ReadonlyArray<ComputeEnvironments>;
};

export const GlueConnectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionProperties: optionalKey(
      optionalRestJsonMember(ConnectionProperties),
    ),
    physicalConnectionRequirements: optionalKey(
      optionalRestJsonMember(PhysicalConnectionRequirements),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionType: optionalKey(optionalRestJsonMember(GlueConnectionType)),
    matchCriteria: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(10)),
      ),
    ),
    validateCredentials: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    validateForComputeEnvironments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComputeEnvironments).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    ),
    sparkProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    athenaProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    pythonProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    authenticationConfiguration: optionalKey(
      optionalRestJsonMember(AuthenticationConfigurationInput),
    ),
  }).annotate({ identifier: "GlueConnectionInput" }),
);

export type GlueConnectionInput = {
  readonly connectionProperties?: ConnectionProperties;
  readonly physicalConnectionRequirements?: PhysicalConnectionRequirements;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly connectionType?: GlueConnectionType;
  readonly matchCriteria?: typeof Schema_String.Type;
  readonly validateCredentials?: typeof Schema_Boolean.Type;
  readonly validateForComputeEnvironments?: ReadonlyArray<ComputeEnvironments>;
  readonly sparkProperties?: PropertyMap;
  readonly athenaProperties?: PropertyMap;
  readonly pythonProperties?: PropertyMap;
  readonly authenticationConfiguration?: AuthenticationConfigurationInput;
};

export const ConnectivityProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionProperties: optionalKey(
      optionalRestJsonMember(ConnectionProperties),
    ),
    physicalConnectionRequirements: optionalKey(
      optionalRestJsonMember(PhysicalConnectionRequirements),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(41),
          schemaPattern_52,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_53),
      ),
    ),
    validateCredentials: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    validateForComputeEnvironments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComputeEnvironments).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    ),
    sparkProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    athenaProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    pythonProperties: optionalKey(optionalRestJsonMember(PropertyMap)),
    authenticationConfiguration: optionalKey(
      optionalRestJsonMember(AuthenticationConfigurationInput),
    ),
  }).annotate({ identifier: "ConnectivityProperties" }),
);

export type ConnectivityProperties = {
  readonly connectionProperties?: ConnectionProperties;
  readonly physicalConnectionRequirements?: PhysicalConnectionRequirements;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly validateCredentials?: typeof Schema_Boolean.Type;
  readonly validateForComputeEnvironments?: ReadonlyArray<ComputeEnvironments>;
  readonly sparkProperties?: PropertyMap;
  readonly athenaProperties?: PropertyMap;
  readonly pythonProperties?: PropertyMap;
  readonly authenticationConfiguration?: AuthenticationConfigurationInput;
};

export const GlueRunConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataAccessRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
    relationalFilterConfigurations: Schema_Array(RelationalFilterConfiguration),
    autoImportDataQualityResult: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    catalogName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "GlueRunConfigurationInput" }),
);

export type GlueRunConfigurationInput = {
  readonly dataAccessRole?: typeof Schema_String.Type;
  readonly relationalFilterConfigurations: ReadonlyArray<RelationalFilterConfiguration>;
  readonly autoImportDataQualityResult?: typeof Schema_Boolean.Type;
  readonly catalogName?: typeof Schema_String.Type;
};

export const RedshiftRunConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dataAccessRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
      ),
      relationalFilterConfigurations: Schema_Array(
        RelationalFilterConfiguration,
      ),
      redshiftCredentialConfiguration: optionalKey(
        optionalRestJsonMember(RedshiftCredentialConfiguration),
      ),
      redshiftStorage: optionalKey(optionalRestJsonMember(RedshiftStorage)),
    }).annotate({ identifier: "RedshiftRunConfigurationInput" }),
);

export type RedshiftRunConfigurationInput = {
  readonly dataAccessRole?: typeof Schema_String.Type;
  readonly relationalFilterConfigurations: ReadonlyArray<RelationalFilterConfiguration>;
  readonly redshiftCredentialConfiguration?: RedshiftCredentialConfiguration;
  readonly redshiftStorage?: RedshiftStorage;
};

export const GlueRunConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_12,
        ),
      ),
    ),
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(4),
          isMaxCodePoints(16),
          schemaPattern_49,
        ),
      ),
    ),
    dataAccessRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
    relationalFilterConfigurations: Schema_Array(RelationalFilterConfiguration),
    autoImportDataQualityResult: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    catalogName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "GlueRunConfigurationOutput" }),
);

export type GlueRunConfigurationOutput = {
  readonly accountId?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
  readonly dataAccessRole?: typeof Schema_String.Type;
  readonly relationalFilterConfigurations: ReadonlyArray<RelationalFilterConfiguration>;
  readonly autoImportDataQualityResult?: typeof Schema_Boolean.Type;
  readonly catalogName?: typeof Schema_String.Type;
};

export const RedshiftRunConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_12,
          ),
        ),
      ),
      region: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(4),
            isMaxCodePoints(16),
            schemaPattern_49,
          ),
        ),
      ),
      dataAccessRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
      ),
      relationalFilterConfigurations: Schema_Array(
        RelationalFilterConfiguration,
      ),
      redshiftCredentialConfiguration: optionalKey(
        optionalRestJsonMember(RedshiftCredentialConfiguration),
      ),
      redshiftStorage: RedshiftStorage,
    }).annotate({ identifier: "RedshiftRunConfigurationOutput" }),
);

export type RedshiftRunConfigurationOutput = {
  readonly accountId?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
  readonly dataAccessRole?: typeof Schema_String.Type;
  readonly relationalFilterConfigurations: ReadonlyArray<RelationalFilterConfiguration>;
  readonly redshiftCredentialConfiguration?: RedshiftCredentialConfiguration;
  readonly redshiftStorage: RedshiftStorage;
};

export const GlossaryItemAdditionalAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      matchRationale: optionalKey(
        optionalRestJsonMember(Schema_Array(MatchRationaleItem)),
      ),
    }).annotate({ identifier: "GlossaryItemAdditionalAttributes" }),
  );

export type GlossaryItemAdditionalAttributes = {
  readonly matchRationale?: ReadonlyArray<MatchRationaleItem>;
};

export const GlossaryTermItemAdditionalAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      matchRationale: optionalKey(
        optionalRestJsonMember(Schema_Array(MatchRationaleItem)),
      ),
    }).annotate({ identifier: "GlossaryTermItemAdditionalAttributes" }),
  );

export type GlossaryTermItemAdditionalAttributes = {
  readonly matchRationale?: ReadonlyArray<MatchRationaleItem>;
};

export const AssetItemAdditionalAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      formsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      readOnlyFormsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      latestTimeSeriesDataPointFormsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TimeSeriesDataPointSummaryFormOutput),
        ),
      ),
      matchRationale: optionalKey(
        optionalRestJsonMember(Schema_Array(MatchRationaleItem)),
      ),
    }).annotate({ identifier: "AssetItemAdditionalAttributes" }),
);

export type AssetItemAdditionalAttributes = {
  readonly formsOutput?: ReadonlyArray<FormOutput>;
  readonly readOnlyFormsOutput?: ReadonlyArray<FormOutput>;
  readonly latestTimeSeriesDataPointFormsOutput?: ReadonlyArray<TimeSeriesDataPointSummaryFormOutput>;
  readonly matchRationale?: ReadonlyArray<MatchRationaleItem>;
};

export const DataProductItemAdditionalAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      matchRationale: optionalKey(
        optionalRestJsonMember(Schema_Array(MatchRationaleItem)),
      ),
    }).annotate({ identifier: "DataProductItemAdditionalAttributes" }),
  );

export type DataProductItemAdditionalAttributes = {
  readonly matchRationale?: ReadonlyArray<MatchRationaleItem>;
};

export const AssetListingItemAdditionalAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      forms: optionalKey(optionalRestJsonMember(Schema_String)),
      matchRationale: optionalKey(
        optionalRestJsonMember(Schema_Array(MatchRationaleItem)),
      ),
      latestTimeSeriesDataPointForms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TimeSeriesDataPointSummaryFormOutput),
        ),
      ),
    }).annotate({ identifier: "AssetListingItemAdditionalAttributes" }),
  );

export type AssetListingItemAdditionalAttributes = {
  readonly forms?: typeof Schema_String.Type;
  readonly matchRationale?: ReadonlyArray<MatchRationaleItem>;
  readonly latestTimeSeriesDataPointForms?: ReadonlyArray<TimeSeriesDataPointSummaryFormOutput>;
};

export const DataProductListingItemAdditionalAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      forms: optionalKey(optionalRestJsonMember(Schema_String)),
      matchRationale: optionalKey(
        optionalRestJsonMember(Schema_Array(MatchRationaleItem)),
      ),
    }).annotate({ identifier: "DataProductListingItemAdditionalAttributes" }),
  );

export type DataProductListingItemAdditionalAttributes = {
  readonly forms?: typeof Schema_String.Type;
  readonly matchRationale?: ReadonlyArray<MatchRationaleItem>;
};

export const SearchTypesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(
      optionalRestJsonMember(Schema_Array(SearchTypesResultItem)),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    totalMatchCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type SearchTypesResponseContent = {
  readonly items?: ReadonlyArray<SearchTypesResultItem>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly totalMatchCount?: typeof Schema_Number.Type;
};

export const CreateSubscriptionGrantResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      createdBy: Schema_String,
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      domainId: Schema_String.check(schemaPattern),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      subscriptionTargetId: Schema_String.check(schemaPattern_2),
      grantedEntity: GrantedEntity,
      status: SubscriptionGrantOverallStatus,
      assets: optionalKey(
        optionalRestJsonMember(Schema_Array(SubscribedAsset)),
      ),
      subscribedPrincipal: optionalKey(
        optionalRestJsonMember(SubscribedPrincipal),
      ),
      subscribedLocation: optionalKey(
        optionalRestJsonMember(SubscribedLocation),
      ),
      subscriptionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
  );

export type CreateSubscriptionGrantResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly subscriptionTargetId: typeof Schema_String.Type;
  readonly grantedEntity: GrantedEntity;
  readonly status: SubscriptionGrantOverallStatus;
  readonly assets?: ReadonlyArray<SubscribedAsset>;
  readonly subscribedPrincipal?: SubscribedPrincipal;
  readonly subscribedLocation?: SubscribedLocation;
  readonly subscriptionId?: typeof Schema_String.Type;
};

export const DeleteSubscriptionGrantResponseContent =
  CreateSubscriptionGrantResponseContent;

export type DeleteSubscriptionGrantResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly subscriptionTargetId: typeof Schema_String.Type;
  readonly grantedEntity: GrantedEntity;
  readonly status: SubscriptionGrantOverallStatus;
  readonly assets?: ReadonlyArray<SubscribedAsset>;
  readonly subscribedPrincipal?: SubscribedPrincipal;
  readonly subscribedLocation?: SubscribedLocation;
  readonly subscriptionId?: typeof Schema_String.Type;
};

export const GetSubscriptionGrantResponseContent =
  CreateSubscriptionGrantResponseContent;

export type GetSubscriptionGrantResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly subscriptionTargetId: typeof Schema_String.Type;
  readonly grantedEntity: GrantedEntity;
  readonly status: SubscriptionGrantOverallStatus;
  readonly assets?: ReadonlyArray<SubscribedAsset>;
  readonly subscribedPrincipal?: SubscribedPrincipal;
  readonly subscribedLocation?: SubscribedLocation;
  readonly subscriptionId?: typeof Schema_String.Type;
};

export const UpdateSubscriptionGrantStatusResponseContent =
  CreateSubscriptionGrantResponseContent;

export type UpdateSubscriptionGrantStatusResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly subscriptionTargetId: typeof Schema_String.Type;
  readonly grantedEntity: GrantedEntity;
  readonly status: SubscriptionGrantOverallStatus;
  readonly assets?: ReadonlyArray<SubscribedAsset>;
  readonly subscribedPrincipal?: SubscribedPrincipal;
  readonly subscribedLocation?: SubscribedLocation;
  readonly subscriptionId?: typeof Schema_String.Type;
};

export const SubscriptionGrantSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    createdBy: Schema_String,
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    domainId: Schema_String.check(schemaPattern),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    environmentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    subscriptionTargetId: Schema_String.check(schemaPattern_2),
    grantedEntity: GrantedEntity,
    status: SubscriptionGrantOverallStatus,
    assets: optionalKey(optionalRestJsonMember(Schema_Array(SubscribedAsset))),
    subscribedPrincipal: optionalKey(
      optionalRestJsonMember(SubscribedPrincipal),
    ),
    subscribedLocation: optionalKey(optionalRestJsonMember(SubscribedLocation)),
    subscriptionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "SubscriptionGrantSummary" }),
);

export type SubscriptionGrantSummary = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly subscriptionTargetId: typeof Schema_String.Type;
  readonly grantedEntity: GrantedEntity;
  readonly status: SubscriptionGrantOverallStatus;
  readonly assets?: ReadonlyArray<SubscribedAsset>;
  readonly subscribedPrincipal?: SubscribedPrincipal;
  readonly subscribedLocation?: SubscribedLocation;
  readonly subscriptionId?: typeof Schema_String.Type;
};

export const QueryGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    match: Schema_Array(MatchClause).check(isMinLength(2), isMaxLength(2)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(AdditionalAttributes),
    ),
  }),
);

export type QueryGraphInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly match: ReadonlyArray<MatchClause>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly additionalAttributes?: AdditionalAttributes;
};

export const SubscribedListing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    revision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    description: Schema_String.annotate({ format: "password" }).check(
      isMaxCodePoints(2048),
    ),
    item: SubscribedListingItem,
    ownerProjectId: Schema_String.check(schemaPattern_2),
    ownerProjectName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SubscribedListing" }),
);

export type SubscribedListing = {
  readonly id: typeof Schema_String.Type;
  readonly revision?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly item: SubscribedListingItem;
  readonly ownerProjectId: typeof Schema_String.Type;
  readonly ownerProjectName?: typeof Schema_String.Type;
};

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(RuleSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }),
);

export type ListRulesResponseContent = {
  readonly items: ReadonlyArray<RuleSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetListingResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    listingRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    item: optionalKey(optionalRestJsonMember(ListingItem)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ListingStatus)),
  }),
);

export type GetListingResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly listingRevision: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly item?: ListingItem;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: ListingStatus;
};

export const AddPolicyGrantInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    entityType: TargetEntityType,
    entityIdentifier: Schema_String,
    policyType: ManagedPolicyType,
    principal: PolicyGrantPrincipal,
    detail: PolicyGrantDetail,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type AddPolicyGrantInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: TargetEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly policyType: ManagedPolicyType;
  readonly principal: PolicyGrantPrincipal;
  readonly detail: PolicyGrantDetail;
  readonly clientToken?: typeof Schema_String.Type;
};

export const RemovePolicyGrantInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    entityType: TargetEntityType,
    entityIdentifier: Schema_String,
    policyType: ManagedPolicyType,
    principal: PolicyGrantPrincipal,
    grantIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type RemovePolicyGrantInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly entityType: TargetEntityType;
  readonly entityIdentifier: typeof Schema_String.Type;
  readonly policyType: ManagedPolicyType;
  readonly principal: PolicyGrantPrincipal;
  readonly grantIdentifier?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const PolicyGrantMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principal: optionalKey(optionalRestJsonMember(PolicyGrantPrincipal)),
    detail: optionalKey(optionalRestJsonMember(PolicyGrantDetail)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    grantId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "PolicyGrantMember" }),
);

export type PolicyGrantMember = {
  readonly principal?: PolicyGrantPrincipal;
  readonly detail?: PolicyGrantDetail;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly grantId?: typeof Schema_String.Type;
};

export const ListLineageEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(LineageEventSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListLineageEventsResponseContent = {
  readonly items?: ReadonlyArray<LineageEventSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      notifications: optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationOutput)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListNotificationsResponseContent = {
  readonly notifications?: ReadonlyArray<NotificationOutput>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AssetFilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        columnConfiguration: ColumnFilterConfiguration,
      }).annotate({ title: "columnConfiguration" }),
      Struct({
        rowConfiguration: RowFilterConfiguration,
      }).annotate({ title: "rowConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AssetFilterConfiguration" }),
);

export type AssetFilterConfiguration =
  | {
      readonly columnConfiguration: ColumnFilterConfiguration;
    }
  | {
      readonly rowConfiguration: RowFilterConfiguration;
    };

export const GluePropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    glueConnectionInput: optionalKey(
      optionalRestJsonMember(GlueConnectionPatch),
    ),
  }).annotate({ identifier: "GluePropertiesPatch" }),
);

export type GluePropertiesPatch = {
  readonly glueConnectionInput?: GlueConnectionPatch;
};

export const SnowflakePropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectivityPropertiesPatch: optionalKey(
      optionalRestJsonMember(ConnectivityPropertiesPatch),
    ),
    snowflakeRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_40,
        ),
      ),
    ),
    lineageSync: optionalKey(optionalRestJsonMember(LineageSyncInput)),
  }).annotate({ identifier: "SnowflakePropertiesPatch" }),
);

export type SnowflakePropertiesPatch = {
  readonly connectivityPropertiesPatch?: ConnectivityPropertiesPatch;
  readonly snowflakeRole?: typeof Schema_String.Type;
  readonly lineageSync?: LineageSyncInput;
};

export const PhysicalEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsLocation: optionalKey(optionalRestJsonMember(AwsLocation)),
    glueConnectionName: optionalKey(optionalRestJsonMember(Schema_String)),
    glueConnectionNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(64))).check(
          isMinLength(1),
          isMaxLength(16),
        ),
      ),
    ),
    glueConnection: optionalKey(optionalRestJsonMember(GlueConnection)),
    enableTrustedIdentityPropagation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    host: optionalKey(optionalRestJsonMember(Schema_String)),
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    protocol: optionalKey(optionalRestJsonMember(Protocol)),
    stage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PhysicalEndpoint" }),
);

export type PhysicalEndpoint = {
  readonly awsLocation?: AwsLocation;
  readonly glueConnectionName?: typeof Schema_String.Type;
  readonly glueConnectionNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly glueConnection?: GlueConnection;
  readonly enableTrustedIdentityPropagation?: typeof Schema_Boolean.Type;
  readonly host?: typeof Schema_String.Type;
  readonly port?: typeof Schema_Number.Type;
  readonly protocol?: Protocol;
  readonly stage?: typeof Schema_String.Type;
};

export const GluePropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    glueConnectionInput: optionalKey(
      optionalRestJsonMember(GlueConnectionInput),
    ),
  }).annotate({ identifier: "GluePropertiesInput" }),
);

export type GluePropertiesInput = {
  readonly glueConnectionInput?: GlueConnectionInput;
};

export const SnowflakePropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectivityProperties: optionalKey(
      optionalRestJsonMember(ConnectivityProperties),
    ),
    snowflakeRole: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_40,
    ),
    identityMapping: IdentityMapping,
    lineageSync: optionalKey(optionalRestJsonMember(LineageSyncInput)),
  }).annotate({ identifier: "SnowflakePropertiesInput" }),
);

export type SnowflakePropertiesInput = {
  readonly connectivityProperties?: ConnectivityProperties;
  readonly snowflakeRole: typeof Schema_String.Type;
  readonly identityMapping: IdentityMapping;
  readonly lineageSync?: LineageSyncInput;
};

export const DataSourceConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          glueRunConfiguration: GlueRunConfigurationInput,
        }).annotate({ title: "glueRunConfiguration" }),
        Struct({
          redshiftRunConfiguration: RedshiftRunConfigurationInput,
        }).annotate({ title: "redshiftRunConfiguration" }),
        Struct({
          sageMakerRunConfiguration: SageMakerRunConfigurationInput,
        }).annotate({ title: "sageMakerRunConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DataSourceConfigurationInput" }),
);

export type DataSourceConfigurationInput =
  | {
      readonly glueRunConfiguration: GlueRunConfigurationInput;
    }
  | {
      readonly redshiftRunConfiguration: RedshiftRunConfigurationInput;
    }
  | {
      readonly sageMakerRunConfiguration: SageMakerRunConfigurationInput;
    };

export const DataSourceConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          glueRunConfiguration: GlueRunConfigurationOutput,
        }).annotate({ title: "glueRunConfiguration" }),
        Struct({
          redshiftRunConfiguration: RedshiftRunConfigurationOutput,
        }).annotate({ title: "redshiftRunConfiguration" }),
        Struct({
          sageMakerRunConfiguration: SageMakerRunConfigurationOutput,
        }).annotate({ title: "sageMakerRunConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DataSourceConfigurationOutput" }),
);

export type DataSourceConfigurationOutput =
  | {
      readonly glueRunConfiguration: GlueRunConfigurationOutput;
    }
  | {
      readonly redshiftRunConfiguration: RedshiftRunConfigurationOutput;
    }
  | {
      readonly sageMakerRunConfiguration: SageMakerRunConfigurationOutput;
    };

export const GlossaryItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    owningProjectId: Schema_String.check(schemaPattern_2),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    status: GlossaryStatus,
    usageRestrictions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GlossaryUsageRestriction).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(GlossaryItemAdditionalAttributes),
    ),
  }).annotate({ identifier: "GlossaryItem" }),
);

export type GlossaryItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: GlossaryStatus;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly additionalAttributes?: GlossaryItemAdditionalAttributes;
};

export const GlossaryTermItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    glossaryId: Schema_String.check(schemaPattern_2),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    shortDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1024),
        ),
      ),
    ),
    usageRestrictions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GlossaryUsageRestriction).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    longDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(4096),
        ),
      ),
    ),
    termRelations: optionalKey(optionalRestJsonMember(TermRelations)),
    status: GlossaryTermStatus,
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(GlossaryTermItemAdditionalAttributes),
    ),
  }).annotate({ identifier: "GlossaryTermItem" }),
);

export type GlossaryTermItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly glossaryId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly usageRestrictions?: ReadonlyArray<GlossaryUsageRestriction>;
  readonly longDescription?: typeof Schema_String.Type;
  readonly termRelations?: TermRelations;
  readonly status: GlossaryTermStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly additionalAttributes?: GlossaryTermItemAdditionalAttributes;
};

export const AssetItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    typeIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(513),
      schemaPattern_7,
    ),
    typeRevision: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    externalIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(600)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    firstRevisionCreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    firstRevisionCreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    owningProjectId: Schema_String.check(schemaPattern_2),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(AssetItemAdditionalAttributes),
    ),
    governedGlossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "AssetItem" }),
);

export type AssetItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly typeIdentifier: typeof Schema_String.Type;
  readonly typeRevision: typeof Schema_String.Type;
  readonly externalIdentifier?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly additionalAttributes?: AssetItemAdditionalAttributes;
  readonly governedGlossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DataProductResultItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    owningProjectId: Schema_String.check(schemaPattern_2),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    firstRevisionCreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    firstRevisionCreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(DataProductItemAdditionalAttributes),
    ),
  }).annotate({ identifier: "DataProductResultItem" }),
);

export type DataProductResultItem = {
  readonly domainId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly owningProjectId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly firstRevisionCreatedAt?: typeof Schema_Number.Type;
  readonly firstRevisionCreatedBy?: typeof Schema_String.Type;
  readonly additionalAttributes?: DataProductItemAdditionalAttributes;
};

export const AssetListingItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    listingId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    listingRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    entityId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    entityRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    entityType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    listingCreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    listingUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
    governedGlossaryTerms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DetailedGlossaryTerm).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
    owningProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(AssetListingItemAdditionalAttributes),
    ),
  }).annotate({ identifier: "AssetListingItem" }),
);

export type AssetListingItem = {
  readonly listingId?: typeof Schema_String.Type;
  readonly listingRevision?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly entityId?: typeof Schema_String.Type;
  readonly entityRevision?: typeof Schema_String.Type;
  readonly entityType?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly listingCreatedBy?: typeof Schema_String.Type;
  readonly listingUpdatedBy?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly governedGlossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly additionalAttributes?: AssetListingItemAdditionalAttributes;
};

export const DataProductListingItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    listingId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    listingRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
    entityId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    entityRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    listingCreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    listingUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    glossaryTerms: optionalKey(
      optionalRestJsonMember(Schema_Array(DetailedGlossaryTerm)),
    ),
    owningProjectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    additionalAttributes: optionalKey(
      optionalRestJsonMember(DataProductListingItemAdditionalAttributes),
    ),
    items: optionalKey(
      optionalRestJsonMember(Schema_Array(ListingSummaryItem)),
    ),
  }).annotate({ identifier: "DataProductListingItem" }),
);

export type DataProductListingItem = {
  readonly listingId?: typeof Schema_String.Type;
  readonly listingRevision?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly entityId?: typeof Schema_String.Type;
  readonly entityRevision?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly listingCreatedBy?: typeof Schema_String.Type;
  readonly listingUpdatedBy?: typeof Schema_String.Type;
  readonly glossaryTerms?: ReadonlyArray<DetailedGlossaryTerm>;
  readonly owningProjectId?: typeof Schema_String.Type;
  readonly additionalAttributes?: DataProductListingItemAdditionalAttributes;
  readonly items?: ReadonlyArray<ListingSummaryItem>;
};

export const ListSubscriptionGrantsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(SubscriptionGrantSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListSubscriptionGrantsResponseContent = {
  readonly items: ReadonlyArray<SubscriptionGrantSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AcceptSubscriptionRequestResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      createdBy: Schema_String,
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      domainId: Schema_String.check(schemaPattern),
      status: SubscriptionRequestStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      requestReason: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      subscribedPrincipals: Schema_Array(SubscribedPrincipal).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      subscribedListings: Schema_Array(SubscribedListing).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      reviewerId: optionalKey(optionalRestJsonMember(Schema_String)),
      decisionComment: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      existingSubscriptionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      metadataForms: optionalKey(
        optionalRestJsonMember(Schema_Array(FormOutput)),
      ),
      defaultSubscribedLocation: optionalKey(
        optionalRestJsonMember(SubscribedLocation),
      ),
    }),
  );

export type AcceptSubscriptionRequestResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionRequestStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly requestReason: typeof Schema_String.Type;
  readonly subscribedPrincipals: ReadonlyArray<SubscribedPrincipal>;
  readonly subscribedListings: ReadonlyArray<SubscribedListing>;
  readonly reviewerId?: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
  readonly existingSubscriptionId?: typeof Schema_String.Type;
  readonly metadataForms?: ReadonlyArray<FormOutput>;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const CancelSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      createdBy: Schema_String,
      updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      domainId: Schema_String.check(schemaPattern),
      status: SubscriptionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      subscribedPrincipal: SubscribedPrincipal,
      subscribedListing: SubscribedListing,
      subscriptionRequestId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      retainPermissions: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      defaultSubscribedLocation: optionalKey(
        optionalRestJsonMember(SubscribedLocation),
      ),
    }),
  );

export type CancelSubscriptionResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly subscribedPrincipal: SubscribedPrincipal;
  readonly subscribedListing: SubscribedListing;
  readonly subscriptionRequestId?: typeof Schema_String.Type;
  readonly retainPermissions?: typeof Schema_Boolean.Type;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const CreateSubscriptionRequestResponseContent =
  AcceptSubscriptionRequestResponseContent;

export type CreateSubscriptionRequestResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionRequestStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly requestReason: typeof Schema_String.Type;
  readonly subscribedPrincipals: ReadonlyArray<SubscribedPrincipal>;
  readonly subscribedListings: ReadonlyArray<SubscribedListing>;
  readonly reviewerId?: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
  readonly existingSubscriptionId?: typeof Schema_String.Type;
  readonly metadataForms?: ReadonlyArray<FormOutput>;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const GetSubscriptionResponseContent = CancelSubscriptionResponseContent;

export type GetSubscriptionResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly subscribedPrincipal: SubscribedPrincipal;
  readonly subscribedListing: SubscribedListing;
  readonly subscriptionRequestId?: typeof Schema_String.Type;
  readonly retainPermissions?: typeof Schema_Boolean.Type;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const GetSubscriptionRequestDetailsResponseContent =
  AcceptSubscriptionRequestResponseContent;

export type GetSubscriptionRequestDetailsResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionRequestStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly requestReason: typeof Schema_String.Type;
  readonly subscribedPrincipals: ReadonlyArray<SubscribedPrincipal>;
  readonly subscribedListings: ReadonlyArray<SubscribedListing>;
  readonly reviewerId?: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
  readonly existingSubscriptionId?: typeof Schema_String.Type;
  readonly metadataForms?: ReadonlyArray<FormOutput>;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const RejectSubscriptionRequestResponseContent =
  AcceptSubscriptionRequestResponseContent;

export type RejectSubscriptionRequestResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionRequestStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly requestReason: typeof Schema_String.Type;
  readonly subscribedPrincipals: ReadonlyArray<SubscribedPrincipal>;
  readonly subscribedListings: ReadonlyArray<SubscribedListing>;
  readonly reviewerId?: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
  readonly existingSubscriptionId?: typeof Schema_String.Type;
  readonly metadataForms?: ReadonlyArray<FormOutput>;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const RevokeSubscriptionResponseContent =
  CancelSubscriptionResponseContent;

export type RevokeSubscriptionResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly subscribedPrincipal: SubscribedPrincipal;
  readonly subscribedListing: SubscribedListing;
  readonly subscriptionRequestId?: typeof Schema_String.Type;
  readonly retainPermissions?: typeof Schema_Boolean.Type;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const UpdateSubscriptionRequestResponseContent =
  AcceptSubscriptionRequestResponseContent;

export type UpdateSubscriptionRequestResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionRequestStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly requestReason: typeof Schema_String.Type;
  readonly subscribedPrincipals: ReadonlyArray<SubscribedPrincipal>;
  readonly subscribedListings: ReadonlyArray<SubscribedListing>;
  readonly reviewerId?: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
  readonly existingSubscriptionId?: typeof Schema_String.Type;
  readonly metadataForms?: ReadonlyArray<FormOutput>;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const SubscriptionRequestSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    createdBy: Schema_String,
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    domainId: Schema_String.check(schemaPattern),
    status: SubscriptionRequestStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    requestReason: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    subscribedPrincipals: Schema_Array(SubscribedPrincipal).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    subscribedListings: Schema_Array(SubscribedListing).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    reviewerId: optionalKey(optionalRestJsonMember(Schema_String)),
    decisionComment: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    existingSubscriptionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    metadataFormsSummary: optionalKey(
      optionalRestJsonMember(Schema_Array(MetadataFormSummary)),
    ),
    defaultSubscribedLocation: optionalKey(
      optionalRestJsonMember(SubscribedLocation),
    ),
  }).annotate({ identifier: "SubscriptionRequestSummary" }),
);

export type SubscriptionRequestSummary = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionRequestStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly requestReason: typeof Schema_String.Type;
  readonly subscribedPrincipals: ReadonlyArray<SubscribedPrincipal>;
  readonly subscribedListings: ReadonlyArray<SubscribedListing>;
  readonly reviewerId?: typeof Schema_String.Type;
  readonly decisionComment?: typeof Schema_String.Type;
  readonly existingSubscriptionId?: typeof Schema_String.Type;
  readonly metadataFormsSummary?: ReadonlyArray<MetadataFormSummary>;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const SubscriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_2),
    createdBy: Schema_String,
    updatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    domainId: Schema_String.check(schemaPattern),
    status: SubscriptionStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    subscribedPrincipal: SubscribedPrincipal,
    subscribedListing: SubscribedListing,
    subscriptionRequestId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    retainPermissions: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    defaultSubscribedLocation: optionalKey(
      optionalRestJsonMember(SubscribedLocation),
    ),
  }).annotate({ identifier: "SubscriptionSummary" }),
);

export type SubscriptionSummary = {
  readonly id: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly updatedBy?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly status: SubscriptionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly subscribedPrincipal: SubscribedPrincipal;
  readonly subscribedListing: SubscribedListing;
  readonly subscriptionRequestId?: typeof Schema_String.Type;
  readonly retainPermissions?: typeof Schema_Boolean.Type;
  readonly defaultSubscribedLocation?: SubscribedLocation;
};

export const ListPolicyGrantsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      grantList: Schema_Array(PolicyGrantMember),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListPolicyGrantsResponseContent = {
  readonly grantList: ReadonlyArray<PolicyGrantMember>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAssetFilterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    assetIdentifier: Schema_String.check(schemaPattern_2),
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    configuration: AssetFilterConfiguration,
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateAssetFilterInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly assetIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly configuration: AssetFilterConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateAssetFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      domainId: Schema_String.check(schemaPattern),
      assetId: Schema_String.check(schemaPattern_2),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(FilterStatus)),
      configuration: AssetFilterConfiguration,
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      effectiveColumnNames: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      effectiveRowFilter: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateAssetFilterResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: FilterStatus;
  readonly configuration: AssetFilterConfiguration;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly effectiveColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly effectiveRowFilter?: typeof Schema_String.Type;
};

export const GetAssetFilterResponseContent = CreateAssetFilterResponseContent;

export type GetAssetFilterResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: FilterStatus;
  readonly configuration: AssetFilterConfiguration;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly effectiveColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly effectiveRowFilter?: typeof Schema_String.Type;
};

export const UpdateAssetFilterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    assetIdentifier: Schema_String.check(schemaPattern_2),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(AssetFilterConfiguration),
    ),
  }),
);

export type UpdateAssetFilterInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly assetIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly configuration?: AssetFilterConfiguration;
};

export const UpdateAssetFilterResponseContent =
  CreateAssetFilterResponseContent;

export type UpdateAssetFilterResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: FilterStatus;
  readonly configuration: AssetFilterConfiguration;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly effectiveColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly effectiveRowFilter?: typeof Schema_String.Type;
};

export const ConnectionPropertiesPatch = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        athenaProperties: AthenaPropertiesPatch,
      }).annotate({ title: "athenaProperties" }),
      Struct({
        glueProperties: GluePropertiesPatch,
      }).annotate({ title: "glueProperties" }),
      Struct({
        iamProperties: IamPropertiesPatch,
      }).annotate({ title: "iamProperties" }),
      Struct({
        redshiftProperties: RedshiftPropertiesPatch,
      }).annotate({ title: "redshiftProperties" }),
      Struct({
        sparkEmrProperties: SparkEmrPropertiesPatch,
      }).annotate({ title: "sparkEmrProperties" }),
      Struct({
        s3Properties: S3PropertiesPatch,
      }).annotate({ title: "s3Properties" }),
      Struct({
        snowflakeProperties: SnowflakePropertiesPatch,
      }).annotate({ title: "snowflakeProperties" }),
      Struct({
        amazonQProperties: AmazonQPropertiesPatch,
      }).annotate({ title: "amazonQProperties" }),
      Struct({
        mlflowProperties: MlflowPropertiesPatch,
      }).annotate({ title: "mlflowProperties" }),
      Struct({
        lakehouseProperties: LakehousePropertiesPatch,
      }).annotate({ title: "lakehouseProperties" }),
      Struct({
        vpcProperties: VpcPropertiesPatch,
      }).annotate({ title: "vpcProperties" }),
      Struct({
        gitProperties: GitPropertiesPatch,
      }).annotate({ title: "gitProperties" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConnectionPropertiesPatch" }),
);

export type ConnectionPropertiesPatch =
  | {
      readonly athenaProperties: AthenaPropertiesPatch;
    }
  | {
      readonly glueProperties: GluePropertiesPatch;
    }
  | {
      readonly iamProperties: IamPropertiesPatch;
    }
  | {
      readonly redshiftProperties: RedshiftPropertiesPatch;
    }
  | {
      readonly sparkEmrProperties: SparkEmrPropertiesPatch;
    }
  | {
      readonly s3Properties: S3PropertiesPatch;
    }
  | {
      readonly snowflakeProperties: SnowflakePropertiesPatch;
    }
  | {
      readonly amazonQProperties: AmazonQPropertiesPatch;
    }
  | {
      readonly mlflowProperties: MlflowPropertiesPatch;
    }
  | {
      readonly lakehouseProperties: LakehousePropertiesPatch;
    }
  | {
      readonly vpcProperties: VpcPropertiesPatch;
    }
  | {
      readonly gitProperties: GitPropertiesPatch;
    };

export const CreateConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectionId: Schema_String.check(isMaxCodePoints(128)),
      configurations: optionalKey(
        optionalRestJsonMember(Schema_Array(Configuration)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
      domainUnitId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      name: Schema_String.check(isMaxCodePoints(64)),
      physicalEndpoints: Schema_Array(PhysicalEndpoint),
      projectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      props: optionalKey(optionalRestJsonMember(ConnectionPropertiesOutput)),
      type: ConnectionType,
      scope: optionalKey(optionalRestJsonMember(ConnectionScope)),
    }),
);

export type CreateConnectionResponseContent = {
  readonly connectionId: typeof Schema_String.Type;
  readonly configurations?: ReadonlyArray<Configuration>;
  readonly description?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly domainUnitId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly physicalEndpoints: ReadonlyArray<PhysicalEndpoint>;
  readonly projectId?: typeof Schema_String.Type;
  readonly props?: ConnectionPropertiesOutput;
  readonly type: ConnectionType;
  readonly scope?: ConnectionScope;
};

export const GetConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectionCredentials: optionalKey(
        optionalRestJsonMember(ConnectionCredentials),
      ),
      configurations: optionalKey(
        optionalRestJsonMember(Schema_Array(Configuration)),
      ),
      connectionId: Schema_String.check(isMaxCodePoints(128)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
      domainUnitId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      environmentUserRole: optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_String.check(isMaxCodePoints(64)),
      physicalEndpoints: Schema_Array(PhysicalEndpoint),
      projectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      props: optionalKey(optionalRestJsonMember(ConnectionPropertiesOutput)),
      type: ConnectionType,
      scope: optionalKey(optionalRestJsonMember(ConnectionScope)),
    }),
);

export type GetConnectionResponseContent = {
  readonly connectionCredentials?: ConnectionCredentials;
  readonly configurations?: ReadonlyArray<Configuration>;
  readonly connectionId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly domainUnitId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly environmentUserRole?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly physicalEndpoints: ReadonlyArray<PhysicalEndpoint>;
  readonly projectId?: typeof Schema_String.Type;
  readonly props?: ConnectionPropertiesOutput;
  readonly type: ConnectionType;
  readonly scope?: ConnectionScope;
};

export const UpdateConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      configurations: optionalKey(
        optionalRestJsonMember(Schema_Array(Configuration)),
      ),
      connectionId: Schema_String.check(isMaxCodePoints(128)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
      domainUnitId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      name: Schema_String.check(isMaxCodePoints(64)),
      physicalEndpoints: Schema_Array(PhysicalEndpoint),
      projectId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      props: optionalKey(optionalRestJsonMember(ConnectionPropertiesOutput)),
      type: ConnectionType,
      scope: optionalKey(optionalRestJsonMember(ConnectionScope)),
    }),
);

export type UpdateConnectionResponseContent = {
  readonly configurations?: ReadonlyArray<Configuration>;
  readonly connectionId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly domainUnitId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly physicalEndpoints: ReadonlyArray<PhysicalEndpoint>;
  readonly projectId?: typeof Schema_String.Type;
  readonly props?: ConnectionPropertiesOutput;
  readonly type: ConnectionType;
  readonly scope?: ConnectionScope;
};

export const ConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurations: optionalKey(
      optionalRestJsonMember(Schema_Array(Configuration)),
    ),
    connectionId: Schema_String.check(isMaxCodePoints(128)),
    domainId: Schema_String.check(schemaPattern),
    domainUnitId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    environmentId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    name: Schema_String.check(isMaxCodePoints(64)),
    physicalEndpoints: Schema_Array(PhysicalEndpoint),
    projectId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    props: optionalKey(optionalRestJsonMember(ConnectionPropertiesOutput)),
    type: ConnectionType,
    scope: optionalKey(optionalRestJsonMember(ConnectionScope)),
  }).annotate({ identifier: "ConnectionSummary" }),
);

export type ConnectionSummary = {
  readonly configurations?: ReadonlyArray<Configuration>;
  readonly connectionId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly domainUnitId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly physicalEndpoints: ReadonlyArray<PhysicalEndpoint>;
  readonly projectId?: typeof Schema_String.Type;
  readonly props?: ConnectionPropertiesOutput;
  readonly type: ConnectionType;
  readonly scope?: ConnectionScope;
};

export const ConnectionPropertiesInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        athenaProperties: AthenaPropertiesInput,
      }).annotate({ title: "athenaProperties" }),
      Struct({
        glueProperties: GluePropertiesInput,
      }).annotate({ title: "glueProperties" }),
      Struct({
        hyperPodProperties: HyperPodPropertiesInput,
      }).annotate({ title: "hyperPodProperties" }),
      Struct({
        iamProperties: IamPropertiesInput,
      }).annotate({ title: "iamProperties" }),
      Struct({
        redshiftProperties: RedshiftPropertiesInput,
      }).annotate({ title: "redshiftProperties" }),
      Struct({
        sparkEmrProperties: SparkEmrPropertiesInput,
      }).annotate({ title: "sparkEmrProperties" }),
      Struct({
        sparkGlueProperties: SparkGluePropertiesInput,
      }).annotate({ title: "sparkGlueProperties" }),
      Struct({
        s3Properties: S3PropertiesInput,
      }).annotate({ title: "s3Properties" }),
      Struct({
        snowflakeProperties: SnowflakePropertiesInput,
      }).annotate({ title: "snowflakeProperties" }),
      Struct({
        amazonQProperties: AmazonQPropertiesInput,
      }).annotate({ title: "amazonQProperties" }),
      Struct({
        mlflowProperties: MlflowPropertiesInput,
      }).annotate({ title: "mlflowProperties" }),
      Struct({
        workflowsMwaaProperties: WorkflowsMwaaPropertiesInput,
      }).annotate({ title: "workflowsMwaaProperties" }),
      Struct({
        workflowsServerlessProperties: WorkflowsServerlessPropertiesInput,
      }).annotate({ title: "workflowsServerlessProperties" }),
      Struct({
        lakehouseProperties: LakehousePropertiesInput,
      }).annotate({ title: "lakehouseProperties" }),
      Struct({
        vpcProperties: VpcPropertiesInput,
      }).annotate({ title: "vpcProperties" }),
      Struct({
        gitProperties: GitPropertiesInput,
      }).annotate({ title: "gitProperties" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConnectionPropertiesInput" }),
);

export type ConnectionPropertiesInput =
  | {
      readonly athenaProperties: AthenaPropertiesInput;
    }
  | {
      readonly glueProperties: GluePropertiesInput;
    }
  | {
      readonly hyperPodProperties: HyperPodPropertiesInput;
    }
  | {
      readonly iamProperties: IamPropertiesInput;
    }
  | {
      readonly redshiftProperties: RedshiftPropertiesInput;
    }
  | {
      readonly sparkEmrProperties: SparkEmrPropertiesInput;
    }
  | {
      readonly sparkGlueProperties: SparkGluePropertiesInput;
    }
  | {
      readonly s3Properties: S3PropertiesInput;
    }
  | {
      readonly snowflakeProperties: SnowflakePropertiesInput;
    }
  | {
      readonly amazonQProperties: AmazonQPropertiesInput;
    }
  | {
      readonly mlflowProperties: MlflowPropertiesInput;
    }
  | {
      readonly workflowsMwaaProperties: WorkflowsMwaaPropertiesInput;
    }
  | {
      readonly workflowsServerlessProperties: WorkflowsServerlessPropertiesInput;
    }
  | {
      readonly lakehouseProperties: LakehousePropertiesInput;
    }
  | {
      readonly vpcProperties: VpcPropertiesInput;
    }
  | {
      readonly gitProperties: GitPropertiesInput;
    };

export const CreateDataSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    domainIdentifier: Schema_String.check(schemaPattern),
    projectIdentifier: Schema_String.check(schemaPattern_2),
    environmentIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    connectionIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    type: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    configuration: optionalKey(
      optionalRestJsonMember(DataSourceConfigurationInput),
    ),
    recommendation: optionalKey(
      optionalRestJsonMember(RecommendationConfiguration),
    ),
    enableSetting: optionalKey(optionalRestJsonMember(EnableSetting)),
    schedule: optionalKey(optionalRestJsonMember(ScheduleConfiguration)),
    publishOnImport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    assetFormsInput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormInput)
          .annotate({ format: "password" })
          .check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateDataSourceInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly projectIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier?: typeof Schema_String.Type;
  readonly connectionIdentifier?: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly configuration?: DataSourceConfigurationInput;
  readonly recommendation?: RecommendationConfiguration;
  readonly enableSetting?: EnableSetting;
  readonly schedule?: ScheduleConfiguration;
  readonly publishOnImport?: typeof Schema_Boolean.Type;
  readonly assetFormsInput?: ReadonlyArray<FormInput>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateDataSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(schemaPattern_2),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    enableSetting: optionalKey(optionalRestJsonMember(EnableSetting)),
    publishOnImport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    assetFormsInput: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FormInput)
          .annotate({ format: "password" })
          .check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    schedule: optionalKey(optionalRestJsonMember(ScheduleConfiguration)),
    configuration: optionalKey(
      optionalRestJsonMember(DataSourceConfigurationInput),
    ),
    recommendation: optionalKey(
      optionalRestJsonMember(RecommendationConfiguration),
    ),
    retainPermissionsOnRevokeFailure: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateDataSourceInput = {
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly enableSetting?: EnableSetting;
  readonly publishOnImport?: typeof Schema_Boolean.Type;
  readonly assetFormsInput?: ReadonlyArray<FormInput>;
  readonly schedule?: ScheduleConfiguration;
  readonly configuration?: DataSourceConfigurationInput;
  readonly recommendation?: RecommendationConfiguration;
  readonly retainPermissionsOnRevokeFailure?: typeof Schema_Boolean.Type;
};

export const CreateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
      type: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
      projectId: Schema_String.check(schemaPattern_2),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      configuration: optionalKey(
        optionalRestJsonMember(DataSourceConfigurationOutput),
      ),
      recommendation: optionalKey(
        optionalRestJsonMember(RecommendationConfiguration),
      ),
      enableSetting: optionalKey(optionalRestJsonMember(EnableSetting)),
      publishOnImport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      assetFormsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      schedule: optionalKey(optionalRestJsonMember(ScheduleConfiguration)),
      lastRunStatus: optionalKey(optionalRestJsonMember(DataSourceRunStatus)),
      lastRunAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastRunErrorMessage: optionalKey(
        optionalRestJsonMember(DataSourceErrorMessage),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateDataSourceResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly status?: DataSourceStatus;
  readonly type?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly connectionId?: typeof Schema_String.Type;
  readonly configuration?: DataSourceConfigurationOutput;
  readonly recommendation?: RecommendationConfiguration;
  readonly enableSetting?: EnableSetting;
  readonly publishOnImport?: typeof Schema_Boolean.Type;
  readonly assetFormsOutput?: ReadonlyArray<FormOutput>;
  readonly schedule?: ScheduleConfiguration;
  readonly lastRunStatus?: DataSourceRunStatus;
  readonly lastRunAt?: typeof Schema_String.Type;
  readonly lastRunErrorMessage?: DataSourceErrorMessage;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const DeleteDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
      type: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
      projectId: Schema_String.check(schemaPattern_2),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      configuration: optionalKey(
        optionalRestJsonMember(DataSourceConfigurationOutput),
      ),
      enableSetting: optionalKey(optionalRestJsonMember(EnableSetting)),
      publishOnImport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      assetFormsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      schedule: optionalKey(optionalRestJsonMember(ScheduleConfiguration)),
      lastRunStatus: optionalKey(optionalRestJsonMember(DataSourceRunStatus)),
      lastRunAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastRunErrorMessage: optionalKey(
        optionalRestJsonMember(DataSourceErrorMessage),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      selfGrantStatus: optionalKey(
        optionalRestJsonMember(SelfGrantStatusOutput),
      ),
      retainPermissionsOnRevokeFailure: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type DeleteDataSourceResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly status?: DataSourceStatus;
  readonly type?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly connectionId?: typeof Schema_String.Type;
  readonly configuration?: DataSourceConfigurationOutput;
  readonly enableSetting?: EnableSetting;
  readonly publishOnImport?: typeof Schema_Boolean.Type;
  readonly assetFormsOutput?: ReadonlyArray<FormOutput>;
  readonly schedule?: ScheduleConfiguration;
  readonly lastRunStatus?: DataSourceRunStatus;
  readonly lastRunAt?: typeof Schema_String.Type;
  readonly lastRunErrorMessage?: DataSourceErrorMessage;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly selfGrantStatus?: SelfGrantStatusOutput;
  readonly retainPermissionsOnRevokeFailure?: typeof Schema_Boolean.Type;
};

export const GetDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
      type: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
      projectId: Schema_String.check(schemaPattern_2),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      configuration: optionalKey(
        optionalRestJsonMember(DataSourceConfigurationOutput),
      ),
      recommendation: optionalKey(
        optionalRestJsonMember(RecommendationConfiguration),
      ),
      enableSetting: optionalKey(optionalRestJsonMember(EnableSetting)),
      publishOnImport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      assetFormsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      schedule: optionalKey(optionalRestJsonMember(ScheduleConfiguration)),
      lastRunStatus: optionalKey(optionalRestJsonMember(DataSourceRunStatus)),
      lastRunAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastRunErrorMessage: optionalKey(
        optionalRestJsonMember(DataSourceErrorMessage),
      ),
      lastRunAssetCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      selfGrantStatus: optionalKey(
        optionalRestJsonMember(SelfGrantStatusOutput),
      ),
    }),
);

export type GetDataSourceResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly status?: DataSourceStatus;
  readonly type?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly connectionId?: typeof Schema_String.Type;
  readonly configuration?: DataSourceConfigurationOutput;
  readonly recommendation?: RecommendationConfiguration;
  readonly enableSetting?: EnableSetting;
  readonly publishOnImport?: typeof Schema_Boolean.Type;
  readonly assetFormsOutput?: ReadonlyArray<FormOutput>;
  readonly schedule?: ScheduleConfiguration;
  readonly lastRunStatus?: DataSourceRunStatus;
  readonly lastRunAt?: typeof Schema_String.Type;
  readonly lastRunErrorMessage?: DataSourceErrorMessage;
  readonly lastRunAssetCount?: typeof Schema_Number.Type;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly selfGrantStatus?: SelfGrantStatusOutput;
};

export const UpdateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_2),
      status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
      type: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
      projectId: Schema_String.check(schemaPattern_2),
      environmentId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      configuration: optionalKey(
        optionalRestJsonMember(DataSourceConfigurationOutput),
      ),
      recommendation: optionalKey(
        optionalRestJsonMember(RecommendationConfiguration),
      ),
      enableSetting: optionalKey(optionalRestJsonMember(EnableSetting)),
      publishOnImport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      assetFormsOutput: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FormOutput).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      schedule: optionalKey(optionalRestJsonMember(ScheduleConfiguration)),
      lastRunStatus: optionalKey(optionalRestJsonMember(DataSourceRunStatus)),
      lastRunAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastRunErrorMessage: optionalKey(
        optionalRestJsonMember(DataSourceErrorMessage),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(DataSourceErrorMessage)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      selfGrantStatus: optionalKey(
        optionalRestJsonMember(SelfGrantStatusOutput),
      ),
      retainPermissionsOnRevokeFailure: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type UpdateDataSourceResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly status?: DataSourceStatus;
  readonly type?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly environmentId?: typeof Schema_String.Type;
  readonly connectionId?: typeof Schema_String.Type;
  readonly configuration?: DataSourceConfigurationOutput;
  readonly recommendation?: RecommendationConfiguration;
  readonly enableSetting?: EnableSetting;
  readonly publishOnImport?: typeof Schema_Boolean.Type;
  readonly assetFormsOutput?: ReadonlyArray<FormOutput>;
  readonly schedule?: ScheduleConfiguration;
  readonly lastRunStatus?: DataSourceRunStatus;
  readonly lastRunAt?: typeof Schema_String.Type;
  readonly lastRunErrorMessage?: DataSourceErrorMessage;
  readonly errorMessage?: DataSourceErrorMessage;
  readonly createdAt?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly selfGrantStatus?: SelfGrantStatusOutput;
  readonly retainPermissionsOnRevokeFailure?: typeof Schema_Boolean.Type;
};

export const SearchInventoryResultItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        glossaryItem: GlossaryItem,
      }).annotate({ title: "glossaryItem" }),
      Struct({
        glossaryTermItem: GlossaryTermItem,
      }).annotate({ title: "glossaryTermItem" }),
      Struct({
        assetItem: AssetItem,
      }).annotate({ title: "assetItem" }),
      Struct({
        dataProductItem: DataProductResultItem,
      }).annotate({ title: "dataProductItem" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SearchInventoryResultItem" }),
);

export type SearchInventoryResultItem =
  | {
      readonly glossaryItem: GlossaryItem;
    }
  | {
      readonly glossaryTermItem: GlossaryTermItem;
    }
  | {
      readonly assetItem: AssetItem;
    }
  | {
      readonly dataProductItem: DataProductResultItem;
    };

export const SearchResultItem = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        assetListing: AssetListingItem,
      }).annotate({ title: "assetListing" }),
      Struct({
        dataProductListing: DataProductListingItem,
      }).annotate({ title: "dataProductListing" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SearchResultItem" }),
);

export type SearchResultItem =
  | {
      readonly assetListing: AssetListingItem;
    }
  | {
      readonly dataProductListing: DataProductListingItem;
    };

export const ListSubscriptionRequestsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(SubscriptionRequestSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListSubscriptionRequestsResponseContent = {
  readonly items: ReadonlyArray<SubscriptionRequestSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(SubscriptionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
  );

export type ListSubscriptionsResponseContent = {
  readonly items: ReadonlyArray<SubscriptionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateConnectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurations: optionalKey(
      optionalRestJsonMember(Schema_Array(Configuration)),
    ),
    domainIdentifier: Schema_String.check(schemaPattern),
    identifier: Schema_String.check(isMaxCodePoints(128)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(128),
        ),
      ),
    ),
    awsLocation: optionalKey(optionalRestJsonMember(AwsLocation)),
    props: optionalKey(optionalRestJsonMember(ConnectionPropertiesPatch)),
  }),
);

export type UpdateConnectionInput = {
  readonly configurations?: ReadonlyArray<Configuration>;
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly identifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly awsLocation?: AwsLocation;
  readonly props?: ConnectionPropertiesPatch;
};

export const ListConnectionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(ConnectionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }),
);

export type ListConnectionsResponseContent = {
  readonly items: ReadonlyArray<ConnectionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateConnectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsLocation: optionalKey(optionalRestJsonMember(AwsLocation)),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    configurations: optionalKey(
      optionalRestJsonMember(Schema_Array(Configuration)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(128),
        ),
      ),
    ),
    domainIdentifier: Schema_String.check(schemaPattern),
    environmentIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    name: Schema_String.check(isMaxCodePoints(64)),
    props: optionalKey(optionalRestJsonMember(ConnectionPropertiesInput)),
    enableTrustedIdentityPropagation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    scope: optionalKey(optionalRestJsonMember(ConnectionScope)),
  }),
);

export type CreateConnectionInput = {
  readonly awsLocation?: AwsLocation;
  readonly clientToken?: typeof Schema_String.Type;
  readonly configurations?: ReadonlyArray<Configuration>;
  readonly description?: typeof Schema_String.Type;
  readonly domainIdentifier: typeof Schema_String.Type;
  readonly environmentIdentifier?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly props?: ConnectionPropertiesInput;
  readonly enableTrustedIdentityPropagation?: typeof Schema_Boolean.Type;
  readonly scope?: ConnectionScope;
};

export const SearchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(
      optionalRestJsonMember(Schema_Array(SearchInventoryResultItem)),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    totalMatchCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type SearchResponseContent = {
  readonly items?: ReadonlyArray<SearchInventoryResultItem>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly totalMatchCount?: typeof Schema_Number.Type;
};

export const SearchListingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(SearchResultItem)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      totalMatchCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      aggregates: optionalKey(
        optionalRestJsonMember(Schema_Array(AggregationOutput)),
      ),
    }),
);

export type SearchListingsResponseContent = {
  readonly items?: ReadonlyArray<SearchResultItem>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly totalMatchCount?: typeof Schema_Number.Type;
  readonly aggregates?: ReadonlyArray<AggregationOutput>;
};
