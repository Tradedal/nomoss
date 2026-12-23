// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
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
  isPattern(new globalThis.RegExp("^[ a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam(:.*){2}(:role.*)$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!.*\\/\\/)([A-Za-z]([A-Za-z0-9_/-]*[A-Za-z0-9_-])?)?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}|arn:aws(-[^:]+)?:rolesanywhere(:.*){2}:(profile|alias\\/profile)\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}|arn:aws(-[^:]+)?:rolesanywhere(:.*){2}:(crl|alias\\/crl)\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}|arn:aws(-[^:]+)?:rolesanywhere(:.*){2}:(trust-anchor|alias\\/trust-anchor)\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("[a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:trust-anchor.*|:alias\\/trust-anchor\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ a-zA-Z0-9_.:/=+@-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:profile\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:alias\\/profile\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:trust-anchor\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:alias\\/trust-anchor\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:crl\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:alias\\/crl\\/.*)$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      retryAfterSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ScalarCrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crlId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
  }),
);

export type ScalarCrlRequest = typeof ScalarCrlRequest.Type;

export const ScalarProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }),
);

export type ScalarProfileRequest = typeof ScalarProfileRequest.Type;

export const ScalarTrustAnchorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trustAnchorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
  }),
);

export type ScalarTrustAnchorRequest = typeof ScalarTrustAnchorRequest.Type;

export const ScalarSubjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subjectId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
  }),
);

export type ScalarSubjectRequest = typeof ScalarSubjectRequest.Type;

export const ListRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
      ),
    ),
    pageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListRequest = typeof ListRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const TooManyTagsException = AccessDeniedException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    tagKeys: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateCrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crlId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    crlData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300000)),
      ),
    ),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateCrlRequest = typeof UpdateCrlRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_9,
    ),
    value: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CertificateField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CertificateField" }),
);

export type CertificateField = typeof CertificateField.Type;

export const CrlDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crlId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    crlArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_14,
        ),
      ),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    crlData: optionalKey(optionalRestJsonMember(Schema_String)),
    trustAnchorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_12,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    aliasArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_15,
        ),
      ),
    ),
    previousAliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "CrlDetail" }),
);

export type CrlDetail = typeof CrlDetail.Type;

export const SubjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subjectArn: optionalKey(optionalRestJsonMember(Schema_String)),
    subjectId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    x509Subject: optionalKey(optionalRestJsonMember(Schema_String)),
    lastSeenAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SubjectSummary" }),
);

export type SubjectSummary = typeof SubjectSummary.Type;

export const MappingRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    specifier: Schema_String.check(isMaxCodePoints(60)),
  }).annotate({ identifier: "MappingRule" }),
);

export type MappingRule = typeof MappingRule.Type;

export const TipStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TipStatus" }),
);

export type TipStatus = typeof TipStatus.Type;

export const TipSubjectType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TipSubjectType" }),
);

export type TipSubjectType = typeof TipSubjectType.Type;

export const TipSubjectSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TipSubjectSource" }),
);

export type TipSubjectSource = typeof TipSubjectSource.Type;

export const TrustAnchorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrustAnchorType" }),
);

export type TrustAnchorType = typeof TrustAnchorType.Type;

export const SourceData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        x509CertificateData: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(204800),
        ),
      }).annotate({ title: "x509CertificateData" }),
      Struct({
        acmPcaArn: Schema_String,
      }).annotate({ title: "acmPcaArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceData" }),
);

export type SourceData = typeof SourceData.Type;

export const NotificationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationEvent" }),
);

export type NotificationEvent = typeof NotificationEvent.Type;

export const NotificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationChannel" }),
);

export type NotificationChannel = typeof NotificationChannel.Type;

export const CredentialSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    seenAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    serialNumber: optionalKey(optionalRestJsonMember(Schema_String)),
    issuer: optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    x509CertificateData: optionalKey(optionalRestJsonMember(Schema_String)),
    failed: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CredentialSummary" }),
);

export type CredentialSummary = typeof CredentialSummary.Type;

export const InstancePropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    ).annotate({
      identifier: "InstancePropertyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InstancePropertyMap = typeof InstancePropertyMap.Type;

export const ImportCrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    crlData: Schema_String.check(isMinLength(1), isMaxCodePoints(300000)),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    trustAnchorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_8,
    ),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ImportCrlRequest = typeof ImportCrlRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteAttributeMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      profileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      certificateField: CertificateField,
      specifiers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type DeleteAttributeMappingRequest =
  typeof DeleteAttributeMappingRequest.Type;

export const DeleteCrlResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crl: CrlDetail,
  }),
);

export type DeleteCrlResponseContent = typeof DeleteCrlResponseContent.Type;

export const DisableCrlResponseContent = DeleteCrlResponseContent;

export type DisableCrlResponseContent = typeof DisableCrlResponseContent.Type;

export const EnableCrlResponseContent = DeleteCrlResponseContent;

export type EnableCrlResponseContent = typeof EnableCrlResponseContent.Type;

export const GetCrlResponseContent = DeleteCrlResponseContent;

export type GetCrlResponseContent = typeof GetCrlResponseContent.Type;

export const ImportCrlResponseContent = DeleteCrlResponseContent;

export type ImportCrlResponseContent = typeof ImportCrlResponseContent.Type;

export const ListCrlsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    crls: optionalKey(optionalRestJsonMember(Schema_Array(CrlDetail))),
  }),
);

export type ListCrlsResponseContent = typeof ListCrlsResponseContent.Type;

export const UpdateCrlResponseContent = DeleteCrlResponseContent;

export type UpdateCrlResponseContent = typeof UpdateCrlResponseContent.Type;

export const ListSubjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      subjects: optionalKey(
        optionalRestJsonMember(Schema_Array(SubjectSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSubjectsResponseContent =
  typeof ListSubjectsResponseContent.Type;

export const PutAttributeMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    certificateField: CertificateField,
    mappingRules: Schema_Array(MappingRule),
  }),
);

export type PutAttributeMappingRequest = typeof PutAttributeMappingRequest.Type;

export const AttributeMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateField: optionalKey(optionalRestJsonMember(CertificateField)),
    mappingRules: optionalKey(
      optionalRestJsonMember(Schema_Array(MappingRule)),
    ),
  }).annotate({ identifier: "AttributeMapping" }),
);

export type AttributeMapping = typeof AttributeMapping.Type;

export const TipConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: TipStatus,
    subjectType: optionalKey(optionalRestJsonMember(TipSubjectType)),
    subjectSource: optionalKey(optionalRestJsonMember(TipSubjectSource)),
  }).annotate({ identifier: "TipConfiguration" }),
);

export type TipConfiguration = typeof TipConfiguration.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceType: optionalKey(optionalRestJsonMember(TrustAnchorType)),
    sourceData: optionalKey(optionalRestJsonMember(SourceData)),
  }).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const NotificationSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    event: NotificationEvent,
    threshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(360).annotate({
            expected: "a value less than or equal to 360",
          }),
        ),
      ),
    ),
    channel: optionalKey(optionalRestJsonMember(NotificationChannel)),
  }).annotate({ identifier: "NotificationSetting" }),
);

export type NotificationSetting = typeof NotificationSetting.Type;

export const NotificationSettingKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    event: NotificationEvent,
    channel: optionalKey(optionalRestJsonMember(NotificationChannel)),
  }).annotate({ identifier: "NotificationSettingKey" }),
);

export type NotificationSettingKey = typeof NotificationSettingKey.Type;

export const NotificationSettingDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    event: NotificationEvent,
    threshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(360).annotate({
            expected: "a value less than or equal to 360",
          }),
        ),
      ),
    ),
    channel: optionalKey(optionalRestJsonMember(NotificationChannel)),
    configuredBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "NotificationSettingDetail" }),
);

export type NotificationSettingDetail = typeof NotificationSettingDetail.Type;

export const InstanceProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    seenAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    properties: optionalKey(optionalRestJsonMember(InstancePropertyMap)),
    failed: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "InstanceProperty" }),
);

export type InstanceProperty = typeof InstanceProperty.Type;

export const CreateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    requireInstanceProperties: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    sessionPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArns: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
    ).check(isMinLength(0), isMaxLength(250)),
    managedPolicyArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    durationSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    acceptRoleSessionName: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    tipConfiguration: optionalKey(optionalRestJsonMember(TipConfiguration)),
  }),
);

export type CreateProfileRequest = typeof CreateProfileRequest.Type;

export const UpdateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    sessionPolicy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
      ),
    ),
    roleArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ).check(isMinLength(0), isMaxLength(250)),
      ),
    ),
    managedPolicyArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    durationSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    acceptRoleSessionName: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    tipConfiguration: optionalKey(optionalRestJsonMember(TipConfiguration)),
  }),
);

export type UpdateProfileRequest = typeof UpdateProfileRequest.Type;

export const ProfileDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    profileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_10,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    requireInstanceProperties: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    sessionPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ).check(isMinLength(0), isMaxLength(250)),
      ),
    ),
    managedPolicyArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    durationSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    acceptRoleSessionName: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    attributeMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(AttributeMapping)),
    ),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    aliasArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_11,
        ),
      ),
    ),
    tipConfiguration: optionalKey(optionalRestJsonMember(TipConfiguration)),
    previousAliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileDetail" }),
);

export type ProfileDetail = typeof ProfileDetail.Type;

export const UpdateTrustAnchorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trustAnchorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(Source)),
    crlDpRevocationEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateTrustAnchorRequest = typeof UpdateTrustAnchorRequest.Type;

export const CreateTrustAnchorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    source: Source,
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    crlDpRevocationEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    notificationSettings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationSetting).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateTrustAnchorRequest = typeof CreateTrustAnchorRequest.Type;

export const PutNotificationSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      trustAnchorId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_7,
      ),
      notificationSettings: Schema_Array(NotificationSetting).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    }),
);

export type PutNotificationSettingsRequest =
  typeof PutNotificationSettingsRequest.Type;

export const ResetNotificationSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      trustAnchorId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_7,
      ),
      notificationSettingKeys: Schema_Array(NotificationSettingKey).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    }),
  );

export type ResetNotificationSettingsRequest =
  typeof ResetNotificationSettingsRequest.Type;

export const TrustAnchorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trustAnchorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    trustAnchorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_12,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(Source)),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    crlDpRevocationEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    notificationSettings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationSettingDetail).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
    aliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    aliasArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_13,
        ),
      ),
    ),
    previousAliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "TrustAnchorDetail" }),
);

export type TrustAnchorDetail = typeof TrustAnchorDetail.Type;

export const SubjectDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subjectArn: optionalKey(optionalRestJsonMember(Schema_String)),
    subjectId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    x509Subject: optionalKey(optionalRestJsonMember(Schema_String)),
    lastSeenAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    credentials: optionalKey(
      optionalRestJsonMember(Schema_Array(CredentialSummary)),
    ),
    instanceProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceProperty)),
    ),
  }).annotate({ identifier: "SubjectDetail" }),
);

export type SubjectDetail = typeof SubjectDetail.Type;

export const CreateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      profile: optionalKey(optionalRestJsonMember(ProfileDetail)),
    }),
);

export type CreateProfileResponseContent =
  typeof CreateProfileResponseContent.Type;

export const DeleteAttributeMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profile: ProfileDetail,
    }),
  );

export type DeleteAttributeMappingResponseContent =
  typeof DeleteAttributeMappingResponseContent.Type;

export const DeleteProfileResponseContent = CreateProfileResponseContent;

export type DeleteProfileResponseContent =
  typeof DeleteProfileResponseContent.Type;

export const DisableProfileResponseContent = CreateProfileResponseContent;

export type DisableProfileResponseContent =
  typeof DisableProfileResponseContent.Type;

export const EnableProfileResponseContent = CreateProfileResponseContent;

export type EnableProfileResponseContent =
  typeof EnableProfileResponseContent.Type;

export const GetProfileResponseContent = CreateProfileResponseContent;

export type GetProfileResponseContent = typeof GetProfileResponseContent.Type;

export const ListProfilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      profiles: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileDetail)),
      ),
    }),
);

export type ListProfilesResponseContent =
  typeof ListProfilesResponseContent.Type;

export const PutAttributeMappingResponseContent =
  DeleteAttributeMappingResponseContent;

export type PutAttributeMappingResponseContent =
  typeof PutAttributeMappingResponseContent.Type;

export const UpdateProfileResponseContent = CreateProfileResponseContent;

export type UpdateProfileResponseContent =
  typeof UpdateProfileResponseContent.Type;

export const CreateTrustAnchorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      trustAnchor: TrustAnchorDetail,
    }),
  );

export type CreateTrustAnchorResponseContent =
  typeof CreateTrustAnchorResponseContent.Type;

export const DeleteTrustAnchorResponseContent =
  CreateTrustAnchorResponseContent;

export type DeleteTrustAnchorResponseContent =
  typeof DeleteTrustAnchorResponseContent.Type;

export const DisableTrustAnchorResponseContent =
  CreateTrustAnchorResponseContent;

export type DisableTrustAnchorResponseContent =
  typeof DisableTrustAnchorResponseContent.Type;

export const EnableTrustAnchorResponseContent =
  CreateTrustAnchorResponseContent;

export type EnableTrustAnchorResponseContent =
  typeof EnableTrustAnchorResponseContent.Type;

export const GetTrustAnchorResponseContent = CreateTrustAnchorResponseContent;

export type GetTrustAnchorResponseContent =
  typeof GetTrustAnchorResponseContent.Type;

export const ListTrustAnchorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      trustAnchors: optionalKey(
        optionalRestJsonMember(Schema_Array(TrustAnchorDetail)),
      ),
    }),
);

export type ListTrustAnchorsResponseContent =
  typeof ListTrustAnchorsResponseContent.Type;

export const PutNotificationSettingsResponseContent =
  CreateTrustAnchorResponseContent;

export type PutNotificationSettingsResponseContent =
  typeof PutNotificationSettingsResponseContent.Type;

export const ResetNotificationSettingsResponseContent =
  CreateTrustAnchorResponseContent;

export type ResetNotificationSettingsResponseContent =
  typeof ResetNotificationSettingsResponseContent.Type;

export const UpdateTrustAnchorResponseContent =
  CreateTrustAnchorResponseContent;

export type UpdateTrustAnchorResponseContent =
  typeof UpdateTrustAnchorResponseContent.Type;

export const GetSubjectResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subject: optionalKey(optionalRestJsonMember(SubjectDetail)),
  }),
);

export type GetSubjectResponseContent = typeof GetSubjectResponseContent.Type;
