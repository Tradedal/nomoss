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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\-_A-Za-z0-9\\[\\]\\(\\)\\{\\}\\.: ]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):aiops:[a-zA-Z0-9-]*:[0-9]{12}:investigation-group\\/[A-Za-z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[\\-_A-Za-z0-9]{1,512}|arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):aiops:[a-zA-Z0-9-]*:[0-9]{12}:investigation-group\\/[A-Za-z0-9]{16})$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\-_\\/A-Za-z0-9:\\.]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

export const CreateInvestigationGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
  );

export type CreateInvestigationGroupResponseContent =
  typeof CreateInvestigationGroupResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ForbiddenException = AccessDeniedException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const DeleteInvestigationGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_String.check(schemaPattern_5),
    }),
);

export type DeleteInvestigationGroupRequest =
  typeof DeleteInvestigationGroupRequest.Type;

export const DeleteInvestigationGroupPolicyRequest =
  DeleteInvestigationGroupRequest;

export type DeleteInvestigationGroupPolicyRequest =
  typeof DeleteInvestigationGroupPolicyRequest.Type;

export const GetInvestigationGroupRequest = DeleteInvestigationGroupRequest;

export type GetInvestigationGroupRequest =
  typeof GetInvestigationGroupRequest.Type;

export const GetInvestigationGroupPolicyRequest =
  DeleteInvestigationGroupRequest;

export type GetInvestigationGroupPolicyRequest =
  typeof GetInvestigationGroupPolicyRequest.Type;

export const GetInvestigationGroupPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      investigationGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32768),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type GetInvestigationGroupPolicyResponseContent =
  typeof GetInvestigationGroupPolicyResponseContent.Type;

export const ListInvestigationGroupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListInvestigationGroupsInput =
  typeof ListInvestigationGroupsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutInvestigationGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identifier: Schema_String.check(schemaPattern_5),
      policy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32768),
        schemaPattern_7,
      ),
    }),
  );

export type PutInvestigationGroupPolicyRequest =
  typeof PutInvestigationGroupPolicyRequest.Type;

export const PutInvestigationGroupPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      investigationGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
  );

export type PutInvestigationGroupPolicyResponseContent =
  typeof PutInvestigationGroupPolicyResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ).check(Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_8,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ChatbotNotificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "ChatbotNotificationChannel",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChatbotNotificationChannel = typeof ChatbotNotificationChannel.Type;

export const CrossAccountConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CrossAccountConfiguration" }),
);

export type CrossAccountConfiguration = typeof CrossAccountConfiguration.Type;

export const ListInvestigationGroupsModel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ListInvestigationGroupsModel" }),
);

export type ListInvestigationGroupsModel =
  typeof ListInvestigationGroupsModel.Type;

export const EncryptionConfigurationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EncryptionConfigurationType" }),
);

export type EncryptionConfigurationType =
  typeof EncryptionConfigurationType.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListInvestigationGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      investigationGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListInvestigationGroupsModel)),
      ),
    }),
  );

export type ListInvestigationGroupsResponseContent =
  typeof ListInvestigationGroupsResponseContent.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfigurationType),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const CreateInvestigationGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      retentionInDays: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(7).annotate({
              expected: "a value greater than or equal to 7",
            }),
            Schema_isLessThanOrEqualTo(90).annotate({
              expected: "a value less than or equal to 90",
            }),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      tagKeyBoundaries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      chatbotNotificationChannel: Schema_optionalKey(
        optionalRestJsonMember(ChatbotNotificationChannel),
      ),
      isCloudTrailEventHistoryEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      crossAccountConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossAccountConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
    }),
);

export type CreateInvestigationGroupInput =
  typeof CreateInvestigationGroupInput.Type;

export const GetInvestigationGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createdBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_6,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_6,
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      retentionInDays: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(7).annotate({
              expected: "a value greater than or equal to 7",
            }),
            Schema_isLessThanOrEqualTo(90).annotate({
              expected: "a value less than or equal to 90",
            }),
          ),
        ),
      ),
      chatbotNotificationChannel: Schema_optionalKey(
        optionalRestJsonMember(ChatbotNotificationChannel),
      ),
      tagKeyBoundaries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      isCloudTrailEventHistoryEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      crossAccountConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossAccountConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
    }),
  );

export type GetInvestigationGroupResponseContent =
  typeof GetInvestigationGroupResponseContent.Type;

export const UpdateInvestigationGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_String.check(schemaPattern_5),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      tagKeyBoundaries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      chatbotNotificationChannel: Schema_optionalKey(
        optionalRestJsonMember(ChatbotNotificationChannel),
      ),
      isCloudTrailEventHistoryEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      crossAccountConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossAccountConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
    }),
);

export type UpdateInvestigationGroupRequest =
  typeof UpdateInvestigationGroupRequest.Type;
