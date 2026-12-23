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
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9]+([_-][a-z0-9]+)*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^ \\p{Cc}][^\\p{Cc}]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{10,63}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:cloudextensions:[a-z0-9-]*:([0-9]{0,12}|aws):[a-z]+\\/[a-zA-Z0-9/_:-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]{10,63}|[a-z][a-z0-9]+([_-][a-z0-9]+)*)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]{3,16}:[a-z][a-z0-9]+([_-][a-z0-9]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:iam:[a-z0-9-]*:[0-9]{0,12}:role\\/[a-zA-Z0-9/_+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z][a-zA-Z0-9]{2,31}(\\.([a-z][a-zA-Z0-9]{2,31}|0|[1-9][0-9]?))*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\s\\p{Cc}]([^\\p{Cc}]*[^\\s\\p{Cc}])?$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(0|[1-9]\\d{0,7})\\.(0|[1-9]\\d{0,7})\\.(0|[1-9]\\d{0,7})$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/([a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}(\\/[a-zA-Z0-9._~-]+)*\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\s\\p{Cc}]([^\\p{Cc}]|[\\t\\n\\r])*$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(0|[1-9]\\d{0,7})(\\.[xX*](\\.[xX*])?|\\.(0|[1-9]\\d{0,7})(\\.([xX*]|0|[1-9]\\d{0,7}))?)?$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^$|^[^ \\p{Cc}][^\\p{Cc}]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^arn:[a-z0-9-]+:iam:[a-z0-9-]*:[0-9]{0,12}:role\\/[a-zA-Z0-9/_+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]([a-zA-Z0-9]{2,31})$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9~-][a-zA-Z0-9._~-]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^CXEK[A-Z0-9]{16}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{16,36}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:secretsmanager:[a-z0-9-]*:[0-9]{0,12}:secret:[a-zA-Z0-9/_+=\\.@-]+$",
      "u",
    ),
  ),
);

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly identifier?: typeof Schema_String.Type;
};

export const DeleteProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
  }),
);

export type DeleteProfileInput = {
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteProfileEntryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    profileIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
  }),
);

export type DeleteProfileEntryInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly profileIdentifier: typeof Schema_String.Type;
};

export const GetExtensionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(49),
      schemaPattern_7,
    ),
    extensionVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }),
);

export type GetExtensionInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly extensionVersion?: typeof Schema_String.Type;
};

export const GetProfileInput = DeleteProfileInput;

export type GetProfileInput = {
  readonly identifier: typeof Schema_String.Type;
};

export const GetProfileEntryInput = DeleteProfileEntryInput;

export type GetProfileEntryInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly profileIdentifier: typeof Schema_String.Type;
};

export const ListExtensionVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(49),
      schemaPattern_7,
    ),
    versionSelector: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
  }),
);

export type ListExtensionVersionsInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly versionSelector?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListExtensionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
  }),
);

export type ListExtensionsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProfileEntriesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
  }),
);

export type ListProfileEntriesInput = {
  readonly profileIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
  }),
);

export type ListProfilesInput = {
  readonly name?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMaxLength(50)),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ExtensionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(49),
      schemaPattern_7,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    version: Schema_String.check(schemaPattern_11),
    overview: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    documentationLink: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    releaseNotes: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(512)),
      ),
    ),
    releasedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ExtensionSummary" }),
);

export type ExtensionSummary = {
  readonly id: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly overview?: typeof Schema_String.Type;
  readonly documentationLink?: typeof Schema_String.Type;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly releasedAt: typeof Schema_String.Type;
};

export const ProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    entryCount: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ProfileSummary" }),
);

export type ProfileSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly entryCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DuplicateValueConflict = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: Schema_String,
    value: Schema_String,
    conflictsWith: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DuplicateValueConflict" }),
);

export type DuplicateValueConflict = {
  readonly field: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
  readonly conflictsWith?: typeof Schema_String.Type;
};

export const ResourceStateConflict = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: optionalKey(optionalRestJsonMember(Schema_String)),
    problem: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceStateConflict" }),
);

export type ResourceStateConflict = {
  readonly state?: typeof Schema_String.Type;
  readonly problem?: typeof Schema_String.Type;
};

export const DependencyStateConflict = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dependency: optionalKey(optionalRestJsonMember(Schema_String)),
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(Schema_String)),
    problem: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DependencyStateConflict" }),
);

export type DependencyStateConflict = {
  readonly dependency?: typeof Schema_String.Type;
  readonly identifier?: typeof Schema_String.Type;
  readonly state?: typeof Schema_String.Type;
  readonly problem?: typeof Schema_String.Type;
};

export const FieldConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    constraint: optionalKey(optionalRestJsonMember(Schema_String)),
    constraintValuesFrom: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "FieldConstraint" }),
);

export type FieldConstraint = {
  readonly field?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
  readonly constraint?: typeof Schema_String.Type;
  readonly constraintValuesFrom?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SemanticError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    problem: Schema_String,
    item: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SemanticError" }),
);

export type SemanticError = {
  readonly problem: typeof Schema_String.Type;
  readonly item?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const UpdateStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateStrategy" }),
);

export type UpdateStrategy = typeof Schema_String.Type;

export const Interface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_18),
  }).annotate({ identifier: "Interface" }),
);

export type Interface = {
  readonly id: typeof Schema_String.Type;
};

export const ExecCapability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    command: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    args: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    timeoutInSeconds: optionalKey(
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
  }).annotate({ identifier: "ExecCapability" }),
);

export type ExecCapability = {
  readonly command: typeof Schema_String.Type;
  readonly args?: ReadonlyArray<typeof Schema_String.Type>;
  readonly timeoutInSeconds?: typeof Schema_Number.Type;
};

export const AccessModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessModeType" }),
);

export type AccessModeType = typeof Schema_String.Type;

export const CreateModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CreateModeType" }),
);

export type CreateModeType = typeof Schema_String.Type;

export const MapServiceToOperationList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(
      isMinLength(1),
      isMaxLength(100),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    ).annotate({
      identifier: "MapServiceToOperationList",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapServiceToOperationList = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const IntegerSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    default: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    min: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    max: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IntegerSetting" }),
);

export type IntegerSetting = {
  readonly default?: typeof Schema_Number.Type;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const FloatSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    default: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    min: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    max: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "FloatSetting" }),
);

export type FloatSetting = {
  readonly default?: typeof Schema_Number.Type;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const BooleanSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    default: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BooleanSetting" }),
);

export type BooleanSetting = {
  readonly default?: typeof Schema_Boolean.Type;
};

export const ArraySetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    maxLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    itemDefinition: suspend((): Codec<SettingDefinition> => SettingDefinition),
  }).annotate({ identifier: "ArraySetting" }),
);

export type ArraySetting = {
  readonly minLength?: typeof Schema_Number.Type;
  readonly maxLength?: typeof Schema_Number.Type;
  readonly itemDefinition: SettingDefinition;
};

export const RuntimeCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RuntimeCredentials" }),
);

export type RuntimeCredentials = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const FormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FormatType" }),
);

export type FormatType = typeof Schema_String.Type;

export const SecretKey = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        literal: Schema_String.annotate({ format: "password" }).check(
          schemaPattern_21,
        ),
      }).annotate({ title: "literal" }),
      Struct({
        reference: Schema_String.check(
          isMinCodePoints(54),
          isMaxCodePoints(566),
          schemaPattern_22,
        ),
      }).annotate({ title: "reference" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SecretKey" }),
);

export type SecretKey =
  | {
      readonly literal: typeof Schema_String.Type;
    }
  | {
      readonly reference: typeof Schema_String.Type;
    };

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const ListExtensionVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ExtensionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListExtensionVersionsResponseContent = {
  readonly items: ReadonlyArray<ExtensionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListExtensionsResponseContent =
  ListExtensionVersionsResponseContent;

export type ListExtensionsResponseContent = {
  readonly items: ReadonlyArray<ExtensionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListProfilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(ProfileSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
);

export type ListProfilesResponseContent = {
  readonly items: ReadonlyArray<ProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const Conflict = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        duplicateValue: DuplicateValueConflict,
      }).annotate({ title: "duplicateValue" }),
      Struct({
        resourceState: ResourceStateConflict,
      }).annotate({ title: "resourceState" }),
      Struct({
        dependencyState: DependencyStateConflict,
      }).annotate({ title: "dependencyState" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Conflict" }),
);

export type Conflict =
  | {
      readonly duplicateValue: DuplicateValueConflict;
    }
  | {
      readonly resourceState: ResourceStateConflict;
    }
  | {
      readonly dependencyState: DependencyStateConflict;
    };

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fieldConstraint: FieldConstraint,
      }).annotate({ title: "fieldConstraint" }),
      Struct({
        semanticError: SemanticError,
      }).annotate({ title: "semanticError" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ValidationError" }),
);

export type ValidationError =
  | {
      readonly fieldConstraint: FieldConstraint;
    }
  | {
      readonly semanticError: SemanticError;
    };

export const VersionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    updateStrategy: optionalKey(optionalRestJsonMember(UpdateStrategy)),
    versionSelector: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
    ),
  }).annotate({ identifier: "VersionPolicy" }),
);

export type VersionPolicy = {
  readonly updateStrategy?: UpdateStrategy;
  readonly versionSelector?: typeof Schema_String.Type;
};

export const FileSystemCapability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    directory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    paths: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    accessMode: AccessModeType,
    createMode: optionalKey(optionalRestJsonMember(CreateModeType)),
  }).annotate({ identifier: "FileSystemCapability" }),
);

export type FileSystemCapability = {
  readonly directory?: typeof Schema_String.Type;
  readonly paths?: ReadonlyArray<typeof Schema_String.Type>;
  readonly accessMode: AccessModeType;
  readonly createMode?: CreateModeType;
};

export const AwsServiceCapability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    services: MapServiceToOperationList,
  }).annotate({ identifier: "AwsServiceCapability" }),
);

export type AwsServiceCapability = {
  readonly services: MapServiceToOperationList;
};

export const StringSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    default: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    format: optionalKey(optionalRestJsonMember(FormatType)),
    pattern: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    enum: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(16)),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    minLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    maxLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StringSetting" }),
);

export type StringSetting = {
  readonly default?: typeof Schema_String.Type;
  readonly format?: FormatType;
  readonly pattern?: typeof Schema_String.Type;
  readonly enum?: ReadonlyArray<typeof Schema_String.Type>;
  readonly minLength?: typeof Schema_Number.Type;
  readonly maxLength?: typeof Schema_Number.Type;
};

export const ExtensionKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    secretKey: optionalKey(optionalRestJsonMember(SecretKey)),
  }).annotate({ identifier: "ExtensionKey" }),
);

export type ExtensionKey = {
  readonly accessKeyId?: typeof Schema_String.Type;
  readonly secretKey?: SecretKey;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    conflict: optionalKey(optionalRestJsonMember(Conflict)),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly conflict?: Conflict;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    errors: optionalKey(optionalRestJsonMember(Schema_Array(ValidationError))),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly errors?: ReadonlyArray<ValidationError>;
};

export const ProfileEntrySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_4),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    profileId: Schema_String.check(schemaPattern_4),
    profileName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    extensionId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(49),
      schemaPattern_7,
    ),
    extensionDisplayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    versionPolicy: optionalKey(optionalRestJsonMember(VersionPolicy)),
    resolvedVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    latestVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ProfileEntrySummary" }),
);

export type ProfileEntrySummary = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
  readonly profileName: typeof Schema_String.Type;
  readonly extensionId: typeof Schema_String.Type;
  readonly extensionDisplayName: typeof Schema_String.Type;
  readonly versionPolicy?: VersionPolicy;
  readonly resolvedVersion?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const CapabilityDefinition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        filesystem: FileSystemCapability,
      }).annotate({ title: "filesystem" }),
      Struct({
        aws: AwsServiceCapability,
      }).annotate({ title: "aws" }),
      Struct({
        exec: ExecCapability,
      }).annotate({ title: "exec" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CapabilityDefinition" }),
);

export type CapabilityDefinition =
  | {
      readonly filesystem: FileSystemCapability;
    }
  | {
      readonly aws: AwsServiceCapability;
    }
  | {
      readonly exec: ExecCapability;
    };

export const Authentication = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        none: Schema_Boolean,
      }).annotate({ title: "none" }),
      Struct({
        runtimeCredentials: RuntimeCredentials,
      }).annotate({ title: "runtimeCredentials" }),
      Struct({
        extensionKey: ExtensionKey,
      }).annotate({ title: "extensionKey" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Authentication" }),
);

export type Authentication =
  | {
      readonly none: typeof Schema_Boolean.Type;
    }
  | {
      readonly runtimeCredentials: RuntimeCredentials;
    }
  | {
      readonly extensionKey: ExtensionKey;
    };

export const ListProfileEntriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ProfileEntrySummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListProfileEntriesResponseContent = {
  readonly items: ReadonlyArray<ProfileEntrySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ApprovedCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CapabilityDefinition).check(
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).annotate({
      identifier: "ApprovedCapabilities",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ApprovedCapabilities = Readonly<
  Record<typeof Schema_String.Type, CapabilityDefinition>
>;

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_18),
    purpose: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    required: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    definition: CapabilityDefinition,
  }).annotate({ identifier: "Capability" }),
);

export type Capability = {
  readonly id: typeof Schema_String.Type;
  readonly purpose: typeof Schema_String.Type;
  readonly required?: typeof Schema_Boolean.Type;
  readonly definition: CapabilityDefinition;
};

export const HttpInterfaceDefaults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authentication: optionalKey(optionalRestJsonMember(Authentication)),
  }).annotate({ identifier: "HttpInterfaceDefaults" }),
);

export type HttpInterfaceDefaults = {
  readonly authentication?: Authentication;
};

export const HttpInterfaceOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authentication: optionalKey(optionalRestJsonMember(Authentication)),
    basePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(256),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "HttpInterfaceOptions" }),
);

export type HttpInterfaceOptions = {
  readonly authentication?: Authentication;
  readonly basePath?: typeof Schema_String.Type;
};

export const GroupSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    settings: Schema_Array(suspend((): Codec<Setting> => Setting)).check(
      isMaxLength(20),
    ),
    capabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(Capability).check(isMaxLength(10))),
    ),
  }).annotate({ identifier: "GroupSetting" }),
);

export type GroupSetting = {
  readonly settings: ReadonlyArray<Setting>;
  readonly capabilities?: ReadonlyArray<Capability>;
};

export const InterfaceDefaults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    http: optionalKey(optionalRestJsonMember(HttpInterfaceDefaults)),
  }).annotate({ identifier: "InterfaceDefaults" }),
);

export type InterfaceDefaults = {
  readonly http?: HttpInterfaceDefaults;
};

export const InterfaceOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        http: HttpInterfaceOptions,
      }).annotate({ title: "http" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InterfaceOptions" }),
);

export type InterfaceOptions = {
  readonly http: HttpInterfaceOptions;
};

export const SettingDefinition: Codec<SettingDefinition> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          string: StringSetting,
        }).annotate({ title: "string" }),
        Struct({
          integer: IntegerSetting,
        }).annotate({ title: "integer" }),
        Struct({
          float: FloatSetting,
        }).annotate({ title: "float" }),
        Struct({
          boolean: BooleanSetting,
        }).annotate({ title: "boolean" }),
        Struct({
          array: ArraySetting,
        }).annotate({ title: "array" }),
        Struct({
          group: GroupSetting,
        }).annotate({ title: "group" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SettingDefinition" }),
  );

export type SettingDefinition =
  | {
      readonly string: StringSetting;
    }
  | {
      readonly integer: IntegerSetting;
    }
  | {
      readonly float: FloatSetting;
    }
  | {
      readonly boolean: BooleanSetting;
    }
  | {
      readonly array: ArraySetting;
    }
  | {
      readonly group: GroupSetting;
    };

export const ExtensionDefaults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1011), schemaPattern_17),
      ),
    ),
    interfaceDefaults: optionalKey(optionalRestJsonMember(InterfaceDefaults)),
  }).annotate({ identifier: "ExtensionDefaults" }),
);

export type ExtensionDefaults = {
  readonly executionRole?: typeof Schema_String.Type;
  readonly interfaceDefaults?: InterfaceDefaults;
};

export const InterfaceOptionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, InterfaceOptions).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(Schema_String.check(schemaPattern_18)).annotate({
      identifier: "InterfaceOptionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InterfaceOptionsMap = Readonly<
  Record<typeof Schema_String.Type, InterfaceOptions>
>;

export const Setting: Codec<Setting> = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_18),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    required: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    activeWhen: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    definition: SettingDefinition,
  }).annotate({ identifier: "Setting" }),
);

export type Setting = {
  readonly id: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly required?: typeof Schema_Boolean.Type;
  readonly activeWhen?: typeof Schema_String.Type;
  readonly definition: SettingDefinition;
};

export const CreateProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    extensionDefaults: optionalKey(optionalRestJsonMember(ExtensionDefaults)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProfileInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly extensionDefaults?: ExtensionDefaults;
  readonly tags?: TagMap;
};

export const CreateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      entryCount: Schema_Number.check(Schema_isFinite()),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      extensionDefaults: optionalKey(optionalRestJsonMember(ExtensionDefaults)),
    }),
);

export type CreateProfileResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly entryCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly extensionDefaults?: ExtensionDefaults;
};

export const GetProfileResponseContent = CreateProfileResponseContent;

export type GetProfileResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly entryCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly extensionDefaults?: ExtensionDefaults;
};

export const UpdateProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_16),
      ),
    ),
    extensionDefaults: optionalKey(optionalRestJsonMember(ExtensionDefaults)),
  }),
);

export type UpdateProfileInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly extensionDefaults?: ExtensionDefaults;
};

export const UpdateProfileResponseContent = CreateProfileResponseContent;

export type UpdateProfileResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly entryCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly extensionDefaults?: ExtensionDefaults;
};

export const CreateProfileEntryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    extensionIdentifier: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(49),
      schemaPattern_7,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    interfaces: optionalKey(optionalRestJsonMember(InterfaceOptionsMap)),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_8,
        ),
      ),
    ),
    versionPolicy: optionalKey(optionalRestJsonMember(VersionPolicy)),
    settings: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    approve: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProfileEntryInput = {
  readonly profileIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly extensionIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly interfaces?: InterfaceOptionsMap;
  readonly executionRole?: typeof Schema_String.Type;
  readonly versionPolicy?: VersionPolicy;
  readonly settings?: typeof Json.Type;
  readonly approve?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
};

export const CreateProfileEntryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_4),
      name: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      profileId: Schema_String.check(schemaPattern_4),
      profileName: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
      extensionId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(49),
        schemaPattern_7,
      ),
      extensionDisplayName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      versionPolicy: optionalKey(optionalRestJsonMember(VersionPolicy)),
      resolvedVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      latestVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      executionRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_8,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      effectiveSettings: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      approvedCapabilities: optionalKey(
        optionalRestJsonMember(ApprovedCapabilities),
      ),
      inherited: optionalKey(optionalRestJsonMember(ExtensionDefaults)),
      interfaces: optionalKey(optionalRestJsonMember(InterfaceOptionsMap)),
    }),
  );

export type CreateProfileEntryResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
  readonly profileName: typeof Schema_String.Type;
  readonly extensionId: typeof Schema_String.Type;
  readonly extensionDisplayName: typeof Schema_String.Type;
  readonly versionPolicy?: VersionPolicy;
  readonly resolvedVersion?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly executionRole?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly effectiveSettings?: typeof Json.Type;
  readonly approvedCapabilities?: ApprovedCapabilities;
  readonly inherited?: ExtensionDefaults;
  readonly interfaces?: InterfaceOptionsMap;
};

export const GetProfileEntryResponseContent = CreateProfileEntryResponseContent;

export type GetProfileEntryResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
  readonly profileName: typeof Schema_String.Type;
  readonly extensionId: typeof Schema_String.Type;
  readonly extensionDisplayName: typeof Schema_String.Type;
  readonly versionPolicy?: VersionPolicy;
  readonly resolvedVersion?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly executionRole?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly effectiveSettings?: typeof Json.Type;
  readonly approvedCapabilities?: ApprovedCapabilities;
  readonly inherited?: ExtensionDefaults;
  readonly interfaces?: InterfaceOptionsMap;
};

export const UpdateProfileEntryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    profileIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_16),
      ),
    ),
    interfaces: optionalKey(optionalRestJsonMember(InterfaceOptionsMap)),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1011), schemaPattern_17),
      ),
    ),
    versionPolicy: optionalKey(optionalRestJsonMember(VersionPolicy)),
    settings: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    approve: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
  }),
);

export type UpdateProfileEntryInput = {
  readonly identifier: typeof Schema_String.Type;
  readonly profileIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly interfaces?: InterfaceOptionsMap;
  readonly executionRole?: typeof Schema_String.Type;
  readonly versionPolicy?: VersionPolicy;
  readonly settings?: typeof Json.Type;
  readonly approve?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateProfileEntryResponseContent =
  CreateProfileEntryResponseContent;

export type UpdateProfileEntryResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
  readonly profileName: typeof Schema_String.Type;
  readonly extensionId: typeof Schema_String.Type;
  readonly extensionDisplayName: typeof Schema_String.Type;
  readonly versionPolicy?: VersionPolicy;
  readonly resolvedVersion?: typeof Schema_String.Type;
  readonly latestVersion?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly executionRole?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly effectiveSettings?: typeof Json.Type;
  readonly approvedCapabilities?: ApprovedCapabilities;
  readonly inherited?: ExtensionDefaults;
  readonly interfaces?: InterfaceOptionsMap;
};

export const ExtensionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    settings: optionalKey(
      optionalRestJsonMember(Schema_Array(Setting).check(isMaxLength(20))),
    ),
    capabilities: optionalKey(
      optionalRestJsonMember(Schema_Array(Capability).check(isMaxLength(10))),
    ),
    interfaces: optionalKey(
      optionalRestJsonMember(Schema_Array(Interface).check(isMaxLength(10))),
    ),
  }).annotate({ identifier: "ExtensionConfiguration" }),
);

export type ExtensionConfiguration = {
  readonly settings?: ReadonlyArray<Setting>;
  readonly capabilities?: ReadonlyArray<Capability>;
  readonly interfaces?: ReadonlyArray<Interface>;
};

export const GetExtensionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(49),
        schemaPattern_7,
      ),
      displayName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      version: Schema_String.check(schemaPattern_11),
      overview: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      documentationLink: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(256),
            schemaPattern_12,
          ),
        ),
      ),
      releaseNotes: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(12), isMaxCodePoints(512)),
        ),
      ),
      releasedAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      configuration: optionalKey(
        optionalRestJsonMember(ExtensionConfiguration),
      ),
    }),
);

export type GetExtensionResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly overview?: typeof Schema_String.Type;
  readonly documentationLink?: typeof Schema_String.Type;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly releasedAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly configuration?: ExtensionConfiguration;
};
