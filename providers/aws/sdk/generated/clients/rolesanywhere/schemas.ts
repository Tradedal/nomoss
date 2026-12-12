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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam(:.*){2}(:role.*)$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("[a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:trust-anchor.*)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ a-zA-Z0-9_.:/=+@-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:rolesanywhere(:.*){2}(:profile.*)$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ScalarCrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crlId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
  }),
);

export type ScalarCrlRequest = typeof ScalarCrlRequest.Type;

export const ScalarProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
  }),
);

export type ScalarProfileRequest = typeof ScalarProfileRequest.Type;

export const ScalarTrustAnchorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trustAnchorId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
  }),
);

export type ScalarTrustAnchorRequest = typeof ScalarTrustAnchorRequest.Type;

export const ScalarSubjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subjectId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
  }),
);

export type ScalarSubjectRequest = typeof ScalarSubjectRequest.Type;

export const ListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListRequest = typeof ListRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const TooManyTagsException = AccessDeniedException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tagKeys: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateCrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crlId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    crlData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300000),
        ),
      ),
    ),
  }),
);

export type UpdateCrlRequest = typeof UpdateCrlRequest.Type;

export const UpdateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    sessionPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100000),
        ),
      ),
    ),
    roleArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
      ),
    ),
    managedPolicyArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    durationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    acceptRoleSessionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateProfileRequest = typeof UpdateProfileRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    value: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CertificateField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CertificateField" }),
);

export type CertificateField = typeof CertificateField.Type;

export const CrlDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crlId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    crlArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    crlData: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    trustAnchorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CrlDetail" }),
);

export type CrlDetail = typeof CrlDetail.Type;

export const SubjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subjectArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    subjectId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    x509Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastSeenAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SubjectSummary" }),
);

export type SubjectSummary = typeof SubjectSummary.Type;

export const MappingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    specifier: Schema_String.check(Schema_isMaxCodePoints(60)),
  }).annotate({ identifier: "MappingRule" }),
);

export type MappingRule = typeof MappingRule.Type;

export const TrustAnchorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrustAnchorType" }),
);

export type TrustAnchorType = typeof TrustAnchorType.Type;

export const SourceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        x509CertificateData: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(204800),
        ),
      }).annotate({ title: "x509CertificateData" }),
      Schema_Struct({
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
  Schema_Struct({
    seenAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    serialNumber: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    issuer: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    x509CertificateData: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    failed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CredentialSummary" }),
);

export type CredentialSummary = typeof CredentialSummary.Type;

export const InstancePropertyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
    ).annotate({
      identifier: "InstancePropertyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InstancePropertyMap = typeof InstancePropertyMap.Type;

export const CreateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    requireInstanceProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    sessionPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
    managedPolicyArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    durationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    acceptRoleSessionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CreateProfileRequest = typeof CreateProfileRequest.Type;

export const ImportCrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    crlData: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300000),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    trustAnchorArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }),
);

export type ImportCrlRequest = typeof ImportCrlRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteAttributeMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
      certificateField: CertificateField,
      specifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type DeleteAttributeMappingRequest =
  typeof DeleteAttributeMappingRequest.Type;

export const DeleteCrlResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    crls: Schema_optionalKey(optionalRestJsonMember(Schema_Array(CrlDetail))),
  }),
);

export type ListCrlsResponseContent = typeof ListCrlsResponseContent.Type;

export const UpdateCrlResponseContent = DeleteCrlResponseContent;

export type UpdateCrlResponseContent = typeof UpdateCrlResponseContent.Type;

export const ListSubjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      subjects: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SubjectSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSubjectsResponseContent =
  typeof ListSubjectsResponseContent.Type;

export const PutAttributeMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
    certificateField: CertificateField,
    mappingRules: Schema_Array(MappingRule),
  }),
);

export type PutAttributeMappingRequest = typeof PutAttributeMappingRequest.Type;

export const AttributeMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateField: Schema_optionalKey(
      optionalRestJsonMember(CertificateField),
    ),
    mappingRules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MappingRule)),
    ),
  }).annotate({ identifier: "AttributeMapping" }),
);

export type AttributeMapping = typeof AttributeMapping.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceType: Schema_optionalKey(optionalRestJsonMember(TrustAnchorType)),
    sourceData: Schema_optionalKey(optionalRestJsonMember(SourceData)),
  }).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const NotificationSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    event: NotificationEvent,
    threshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(360).annotate({
            expected: "a value less than or equal to 360",
          }),
        ),
      ),
    ),
    channel: Schema_optionalKey(optionalRestJsonMember(NotificationChannel)),
  }).annotate({ identifier: "NotificationSetting" }),
);

export type NotificationSetting = typeof NotificationSetting.Type;

export const NotificationSettingKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    event: NotificationEvent,
    channel: Schema_optionalKey(optionalRestJsonMember(NotificationChannel)),
  }).annotate({ identifier: "NotificationSettingKey" }),
);

export type NotificationSettingKey = typeof NotificationSettingKey.Type;

export const NotificationSettingDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    event: NotificationEvent,
    threshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(360).annotate({
            expected: "a value less than or equal to 360",
          }),
        ),
      ),
    ),
    channel: Schema_optionalKey(optionalRestJsonMember(NotificationChannel)),
    configuredBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "NotificationSettingDetail" }),
);

export type NotificationSettingDetail = typeof NotificationSettingDetail.Type;

export const InstanceProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    seenAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    properties: Schema_optionalKey(optionalRestJsonMember(InstancePropertyMap)),
    failed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "InstanceProperty" }),
);

export type InstanceProperty = typeof InstanceProperty.Type;

export const ProfileDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    profileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    requireInstanceProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
      ),
    ),
    managedPolicyArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    durationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    acceptRoleSessionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    attributeMappings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttributeMapping)),
    ),
  }).annotate({ identifier: "ProfileDetail" }),
);

export type ProfileDetail = typeof ProfileDetail.Type;

export const UpdateTrustAnchorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trustAnchorId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
  }),
);

export type UpdateTrustAnchorRequest = typeof UpdateTrustAnchorRequest.Type;

export const CreateTrustAnchorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    source: Source,
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    notificationSettings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationSetting).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }),
);

export type CreateTrustAnchorRequest = typeof CreateTrustAnchorRequest.Type;

export const PutNotificationSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trustAnchorId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
      notificationSettings: Schema_Array(NotificationSetting).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    }),
);

export type PutNotificationSettingsRequest =
  typeof PutNotificationSettingsRequest.Type;

export const ResetNotificationSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trustAnchorId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
      notificationSettingKeys: Schema_Array(NotificationSettingKey).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type ResetNotificationSettingsRequest =
  typeof ResetNotificationSettingsRequest.Type;

export const TrustAnchorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trustAnchorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    trustAnchorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    notificationSettings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationSettingDetail).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "TrustAnchorDetail" }),
);

export type TrustAnchorDetail = typeof TrustAnchorDetail.Type;

export const SubjectDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subjectArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    subjectId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    x509Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastSeenAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    credentials: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CredentialSummary)),
    ),
    instanceProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceProperty)),
    ),
  }).annotate({ identifier: "SubjectDetail" }),
);

export type SubjectDetail = typeof SubjectDetail.Type;

export const CreateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profile: Schema_optionalKey(optionalRestJsonMember(ProfileDetail)),
    }),
);

export type CreateProfileResponseContent =
  typeof CreateProfileResponseContent.Type;

export const DeleteAttributeMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      profiles: Schema_optionalKey(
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
    Schema_Struct({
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
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      trustAnchors: Schema_optionalKey(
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
  Schema_Struct({
    subject: Schema_optionalKey(optionalRestJsonMember(SubjectDetail)),
  }),
);

export type GetSubjectResponseContent = typeof GetSubjectResponseContent.Type;
