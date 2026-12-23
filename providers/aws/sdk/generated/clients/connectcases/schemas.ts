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
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\s]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9/_\\-:.]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*[\\S]$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-._/:#=+-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_\\-\\.@:/ ]*[a-zA-Z0-9_\\-\\.@:/]$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z0-9 _.:/=+\\-@]*)$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?![aA][wW][sS]:)[a-zA-Z0-9 _.:/=+\\-@]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^$|^.*[\\S]$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+\\-@]+$", "u")),
);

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

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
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

export const CreateCaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    caseArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }),
);

export type CreateCaseResponseContent = {
  readonly caseId: typeof Schema_String.Type;
  readonly caseArn: typeof Schema_String.Type;
};

export const CreateCaseRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      caseRuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      caseRuleArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
);

export type CreateCaseRuleResponseContent = {
  readonly caseRuleId: typeof Schema_String.Type;
  readonly caseRuleArn: typeof Schema_String.Type;
};

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
  }),
);

export type CreateDomainRequest = {
  readonly name: typeof Schema_String.Type;
};

export const CreateFieldResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fieldArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }),
);

export type CreateFieldResponseContent = {
  readonly fieldId: typeof Schema_String.Type;
  readonly fieldArn: typeof Schema_String.Type;
};

export const CreateLayoutResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      layoutId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      layoutArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
);

export type CreateLayoutResponseContent = {
  readonly layoutId: typeof Schema_String.Type;
  readonly layoutArn: typeof Schema_String.Type;
};

export const CreateRelatedItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relatedItemId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      relatedItemArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
  );

export type CreateRelatedItemResponseContent = {
  readonly relatedItemId: typeof Schema_String.Type;
  readonly relatedItemArn: typeof Schema_String.Type;
};

export const CreateTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      templateArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }),
);

export type CreateTemplateResponseContent = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
};

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }),
);

export type DeleteDomainRequest = {
  readonly domainId: typeof Schema_String.Type;
};

export const GetCaseAuditEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
  }),
);

export type GetCaseAuditEventsRequest = {
  readonly caseId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetCaseEventConfigurationRequest = DeleteDomainRequest;

export type GetCaseEventConfigurationRequest = {
  readonly domainId: typeof Schema_String.Type;
};

export const GetDomainRequest = DeleteDomainRequest;

export type GetDomainRequest = {
  readonly domainId: typeof Schema_String.Type;
};

export const GetMergeCasesStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
  }),
);

export type GetMergeCasesStatusRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
};

export const ListCaseRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
  }),
);

export type ListCaseRulesRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCasesForContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    contactArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
  }),
);

export type ListCasesForContactRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly contactArn: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
  }),
);

export type ListDomainsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFieldOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(100))).check(
          isMaxLength(1),
        ),
      ),
    ),
  }),
);

export type ListFieldOptionsRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly fieldId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListFieldsRequest = ListCaseRulesRequest;

export type ListFieldsRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListLayoutsRequest = ListCaseRulesRequest;

export type ListLayoutsRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }),
);

export type ListTagsForResourceRequest = {
  readonly arn: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly arn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UserUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        userArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      }).annotate({ title: "userArn" }),
      Struct({
        customEntity: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_7,
        ),
      }).annotate({ title: "customEntity" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UserUnion" }),
);

export type UserUnion =
  | {
      readonly userArn: typeof Schema_String.Type;
    }
  | {
      readonly customEntity: typeof Schema_String.Type;
    };

export const CaseRuleIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "NULL" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "CaseRuleIdentifier" }),
);

export type CaseRuleIdentifier = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const CaseRuleError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    errorCode: Schema_String,
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CaseRuleError" }),
);

export type CaseRuleError = {
  readonly id: typeof Schema_String.Type;
  readonly errorCode: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const FieldIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "NULL" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "FieldIdentifier" }),
);

export type FieldIdentifier = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const FieldError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    errorCode: Schema_String,
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FieldError" }),
);

export type FieldError = {
  readonly id: typeof Schema_String.Type;
  readonly errorCode: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const FieldOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    active: Schema_Boolean,
  }).annotate({ identifier: "FieldOption" }),
);

export type FieldOption = {
  readonly name: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
  readonly active: typeof Schema_Boolean.Type;
};

export const FieldOptionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    errorCode: Schema_String,
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "FieldOptionError" }),
);

export type FieldOptionError = {
  readonly message: typeof Schema_String.Type;
  readonly errorCode: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const MutableTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).annotate({
      identifier: "MutableTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MutableTags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof Schema_String.Type;

export const FieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldType" }),
);

export type FieldType = typeof Schema_String.Type;

export const RelatedItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelatedItemType" }),
);

export type RelatedItemType = typeof Schema_String.Type;

export const IdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentifierType" }),
);

export type IdentifierType = typeof Schema_String.Type;

export const LayoutConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultLayout: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    defaultLayoutName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "LayoutConfiguration" }),
);

export type LayoutConfiguration = {
  readonly defaultLayout?: typeof Schema_String.Type;
  readonly defaultLayoutName?: typeof Schema_String.Type;
};

export const RequiredField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "NULL" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "RequiredField" }),
);

export type RequiredField = {
  readonly fieldId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const TemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateStatus" }),
);

export type TemplateStatus = typeof Schema_String.Type;

export const TemplateRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseRuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fieldId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "NULL" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
  }).annotate({ identifier: "TemplateRule" }),
);

export type TemplateRule = {
  readonly caseRuleId: typeof Schema_String.Type;
  readonly fieldId?: typeof Schema_String.Type;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MergeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MergeStatus" }),
);

export type MergeStatus = typeof Schema_String.Type;

export const CaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }).annotate({ identifier: "CaseSummary" }),
);

export type CaseSummary = {
  readonly caseId: typeof Schema_String.Type;
  readonly templateId: typeof Schema_String.Type;
};

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    domainArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly domainArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const LayoutSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    layoutId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    layoutArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "LayoutSummary" }),
);

export type LayoutSummary = {
  readonly layoutId: typeof Schema_String.Type;
  readonly layoutArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const RelatedItemsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    connectCase: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    contact: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    custom: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "RelatedItemsConfiguration" }),
);

export type RelatedItemsConfiguration = {
  readonly comment?: typeof Schema_Boolean.Type;
  readonly connectCase?: typeof Schema_Boolean.Type;
  readonly contact?: typeof Schema_Boolean.Type;
  readonly custom?: typeof Schema_Boolean.Type;
};

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contactArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }).annotate({ identifier: "Contact" }),
);

export type Contact = {
  readonly contactArn: typeof Schema_String.Type;
};

export const FileContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }).annotate({ identifier: "FileContent" }),
);

export type FileContent = {
  readonly fileArn: typeof Schema_String.Type;
};

export const ConnectCaseInputContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "ConnectCaseInputContent" }),
);

export type ConnectCaseInputContent = {
  readonly caseId: typeof Schema_String.Type;
};

export const CaseIdentifierUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        caseId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_5,
        ),
      }).annotate({ title: "caseId" }),
      Struct({
        referenceId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      }).annotate({ title: "referenceId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CaseIdentifierUnion" }),
);

export type CaseIdentifierUnion =
  | {
      readonly caseId: typeof Schema_String.Type;
    }
  | {
      readonly referenceId: typeof Schema_String.Type;
    };

export const CaseIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    referenceNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    referenceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "CaseIdentifier" }),
);

export type CaseIdentifier = {
  readonly caseId?: typeof Schema_String.Type;
  readonly referenceNumber?: typeof Schema_String.Type;
  readonly referenceId?: typeof Schema_String.Type;
};

export const FieldNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldNamespace" }),
);

export type FieldNamespace = typeof Schema_String.Type;

export const FieldIdentifierUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      }).annotate({ title: "id" }),
      Struct({
        name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      }).annotate({ title: "name" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FieldIdentifierUnion" }),
);

export type FieldIdentifierUnion =
  | {
      readonly id: typeof Schema_String.Type;
    }
  | {
      readonly name: typeof Schema_String.Type;
    };

export const TextAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isMultiline: Schema_Boolean,
  }).annotate({ identifier: "TextAttributes" }),
);

export type TextAttributes = {
  readonly isMultiline: typeof Schema_Boolean.Type;
};

export const TagPropagationResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagPropagationResourceType" }),
);

export type TagPropagationResourceType = typeof Schema_String.Type;

export const AuditEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuditEventType" }),
);

export type AuditEventType = typeof Schema_String.Type;

export const AuditMergeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mergeEventId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    primaryCaseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    secondaryCaseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "AuditMergeMetadata" }),
);

export type AuditMergeMetadata = {
  readonly mergeEventId: typeof Schema_String.Type;
  readonly primaryCaseId: typeof Schema_String.Type;
  readonly secondaryCaseId: typeof Schema_String.Type;
};

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof Schema_String.Type;

export const ContactFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channel: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(isMaxLength(3)),
      ),
    ),
    contactArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "ContactFilter" }),
);

export type ContactFilter = {
  readonly channel?: ReadonlyArray<typeof Schema_String.Type>;
  readonly contactArn?: typeof Schema_String.Type;
};

export const CommentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CommentFilter" }),
);

export type CommentFilter = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const FileFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "FileFilter" }),
);

export type FileFilter = {
  readonly fileArn?: typeof Schema_String.Type;
};

export const ConnectCaseFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectCaseFilter" }),
);

export type ConnectCaseFilter = {
  readonly caseId?: typeof Schema_String.Type;
};

export const SearchAllRelatedItemsSortProperty =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchAllRelatedItemsSortProperty" }),
  );

export type SearchAllRelatedItemsSortProperty = typeof Schema_String.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Order" }),
);

export type Order = typeof Schema_String.Type;

export const ContactContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contactArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    channel: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    connectedToSystemTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ContactContent" }),
);

export type ContactContent = {
  readonly contactArn: typeof Schema_String.Type;
  readonly channel: typeof Schema_String.Type;
  readonly connectedToSystemTime: typeof Schema_String.Type;
};

export const ConnectCaseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "ConnectCaseContent" }),
);

export type ConnectCaseContent = {
  readonly caseId: typeof Schema_String.Type;
};

export const CommentBodyTextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommentBodyTextType" }),
);

export type CommentBodyTextType = typeof Schema_String.Type;

export const EmptyFieldValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "EmptyFieldValue" }),
);

export type EmptyFieldValue = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ParentChildFieldOptionsMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      parentFieldOptionValue: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(100),
        schemaPattern_10,
      ),
      childFieldOptionValues: Schema_Array(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ).check(isMaxLength(1500)),
    }).annotate({ identifier: "ParentChildFieldOptionsMapping" }),
);

export type ParentChildFieldOptionsMapping = {
  readonly parentFieldOptionValue: typeof Schema_String.Type;
  readonly childFieldOptionValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const RelatedItemEventIncludedData = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      includeContent: Schema_Boolean,
    }).annotate({ identifier: "RelatedItemEventIncludedData" }),
);

export type RelatedItemEventIncludedData = {
  readonly includeContent: typeof Schema_Boolean.Type;
};

export const SlaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlaStatus" }),
);

export type SlaStatus = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
      ),
    ),
  }).annotate({ identifier: "TagValue" }),
);

export type TagValue = {
  readonly key?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const SlaUpdateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetSlaMinutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1051200).annotate({
        expected: "a value less than or equal to 1051200",
      }),
    ),
  }).annotate({ identifier: "SlaUpdateConfiguration" }),
);

export type SlaUpdateConfiguration = {
  readonly targetSlaMinutes: typeof Schema_Number.Type;
};

export const SlaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlaType" }),
);

export type SlaType = typeof Schema_String.Type;

export const CompoundCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    conditions: Schema_Array(
      suspend((): Codec<BooleanCondition> => BooleanCondition),
    ).check(isMaxLength(100)),
  }).annotate({ identifier: "CompoundCondition" }),
);

export type CompoundCondition = {
  readonly conditions: ReadonlyArray<BooleanCondition>;
};

export const AutoIncludeFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoIncludeFields" }),
);

export type AutoIncludeFields = typeof Schema_String.Type;

export const OperandOne = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      }).annotate({ title: "fieldId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OperandOne" }),
);

export type OperandOne = {
  readonly fieldId: typeof Schema_String.Type;
};

export const EmptyOperandValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "EmptyOperandValue" }),
);

export type EmptyOperandValue = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const FieldItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "NULL" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "FieldItem" }),
);

export type FieldItem = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const AuditEventPerformedBy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    user: optionalKey(optionalRestJsonMember(UserUnion)),
    iamPrincipalArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }).annotate({ identifier: "AuditEventPerformedBy" }),
);

export type AuditEventPerformedBy = {
  readonly user?: UserUnion;
  readonly iamPrincipalArn: typeof Schema_String.Type;
};

export const BatchGetCaseRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseRules: Schema_Array(CaseRuleIdentifier).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }),
);

export type BatchGetCaseRuleRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseRules: ReadonlyArray<CaseRuleIdentifier>;
};

export const BatchGetFieldRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fields: Schema_Array(FieldIdentifier).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }),
);

export type BatchGetFieldRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<FieldIdentifier>;
};

export const FieldsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldIds: Schema_Array(FieldIdentifier),
    sourceCaseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "FieldsConfiguration" }),
);

export type FieldsConfiguration = {
  readonly fieldIds: ReadonlyArray<FieldIdentifier>;
  readonly sourceCaseId: typeof Schema_String.Type;
};

export const BatchPutFieldOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      options: Schema_Array(FieldOption).check(isMaxLength(50)),
    }),
);

export type BatchPutFieldOptionsRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly fieldId: typeof Schema_String.Type;
  readonly options: ReadonlyArray<FieldOption>;
};

export const ListFieldOptionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      options: Schema_Array(FieldOption),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
    }),
);

export type ListFieldOptionsResponseContent = {
  readonly options: ReadonlyArray<FieldOption>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchPutFieldOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FieldOptionError).check(isMaxLength(50)),
        ),
      ),
    }),
  );

export type BatchPutFieldOptionsResponseContent = {
  readonly errors?: ReadonlyArray<FieldOptionError>;
};

export const CreateDomainResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      domainArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      domainStatus: DomainStatus,
    }),
);

export type CreateDomainResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly domainArn: typeof Schema_String.Type;
  readonly domainStatus: DomainStatus;
};

export const DeleteCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type DeleteCaseRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const DeleteCaseRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseRuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type DeleteCaseRuleRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseRuleId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const DeleteFieldRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type DeleteFieldRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly fieldId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const DeleteLayoutRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    layoutId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type DeleteLayoutRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly layoutId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const DeleteRelatedItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    relatedItemId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type DeleteRelatedItemRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly relatedItemId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const DeleteTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type DeleteTemplateRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly templateId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const GetCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldIdentifier)
          .annotate({ default: [] })
          .check(isMinLength(0), isMaxLength(220)),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type GetCaseRequest = {
  readonly caseId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly fields?: ReadonlyArray<FieldIdentifier>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const GetLayoutRequest = DeleteLayoutRequest;

export type GetLayoutRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly layoutId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const GetTemplateRequest = DeleteTemplateRequest;

export type GetTemplateRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly templateId: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const ListTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateStatus).check(
          isMinLength(1),
          isMaxLength(2),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }),
);

export type ListTemplatesRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: ReadonlyArray<TemplateStatus>;
};

export const GetDomainResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    domainArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    createdTime: Schema_String.annotate({ format: "date-time" }),
    domainStatus: DomainStatus,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type GetDomainResponseContent = {
  readonly domainId: typeof Schema_String.Type;
  readonly domainArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdTime: typeof Schema_String.Type;
  readonly domainStatus: DomainStatus;
  readonly tags?: Tags;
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
    arn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly arn: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const GetMergeCasesStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: MergeStatus,
      primaryCaseId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
      secondaryCaseIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(500),
              schemaPattern_5,
            ),
          ),
        ),
      ),
    }),
  );

export type GetMergeCasesStatusResponseContent = {
  readonly status: MergeStatus;
  readonly primaryCaseId?: typeof Schema_String.Type;
  readonly secondaryCaseIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListCasesForContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cases: Schema_Array(CaseSummary).check(isMaxLength(10)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
    }),
  );

export type ListCasesForContactResponseContent = {
  readonly cases: ReadonlyArray<CaseSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDomainsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domains: Schema_Array(DomainSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
  }),
);

export type ListDomainsResponseContent = {
  readonly domains: ReadonlyArray<DomainSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListLayoutsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    layouts: Schema_Array(LayoutSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
  }),
);

export type ListLayoutsResponseContent = {
  readonly layouts: ReadonlyArray<LayoutSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchCreateRelatedItemIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      caseIdentifier: CaseIdentifierUnion,
    }).annotate({ identifier: "BatchCreateRelatedItemIdentifier" }),
  );

export type BatchCreateRelatedItemIdentifier = {
  readonly caseIdentifier: CaseIdentifierUnion;
};

export const BatchUpdateCaseIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseIdentifier: CaseIdentifierUnion,
  }).annotate({ identifier: "BatchUpdateCaseIdentifier" }),
);

export type BatchUpdateCaseIdentifier = {
  readonly caseIdentifier: CaseIdentifierUnion;
};

export const BatchCreateRelatedItemSuccessEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      caseIdentifier: CaseIdentifier,
      relatedItemId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      relatedItemArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    }).annotate({ identifier: "BatchCreateRelatedItemSuccessEntry" }),
  );

export type BatchCreateRelatedItemSuccessEntry = {
  readonly caseIdentifier: CaseIdentifier;
  readonly relatedItemId: typeof Schema_String.Type;
  readonly relatedItemArn: typeof Schema_String.Type;
};

export const BatchCreateRelatedItemErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      caseIdentifier: CaseIdentifier,
      errorCode: Schema_String,
      errorMessage: Schema_String,
    }).annotate({ identifier: "BatchCreateRelatedItemErrorEntry" }),
  );

export type BatchCreateRelatedItemErrorEntry = {
  readonly caseIdentifier: CaseIdentifier;
  readonly errorCode: typeof Schema_String.Type;
  readonly errorMessage: typeof Schema_String.Type;
};

export const BatchUpdateCaseSuccessEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      caseIdentifier: CaseIdentifier,
    }).annotate({ identifier: "BatchUpdateCaseSuccessEntry" }),
);

export type BatchUpdateCaseSuccessEntry = {
  readonly caseIdentifier: CaseIdentifier;
};

export const BatchUpdateCaseErrorEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseIdentifier: CaseIdentifier,
    errorCode: Schema_String,
    errorMessage: Schema_String,
  }).annotate({ identifier: "BatchUpdateCaseErrorEntry" }),
);

export type BatchUpdateCaseErrorEntry = {
  readonly caseIdentifier: CaseIdentifier;
  readonly errorCode: typeof Schema_String.Type;
  readonly errorMessage: typeof Schema_String.Type;
};

export const FieldAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: TextAttributes,
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FieldAttributes" }),
);

export type FieldAttributes = {
  readonly text: TextAttributes;
};

export const TagPropagationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceType: TagPropagationResourceType,
      tagMap: MutableTags,
    }).annotate({ identifier: "TagPropagationConfiguration" }),
);

export type TagPropagationConfiguration = {
  readonly resourceType: TagPropagationResourceType;
  readonly tagMap: MutableTags;
};

export const CaseRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseRuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    caseRuleArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    ruleType: RuleType,
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
  }).annotate({ identifier: "CaseRuleSummary" }),
);

export type CaseRuleSummary = {
  readonly caseRuleId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly caseRuleArn: typeof Schema_String.Type;
  readonly ruleType: RuleType;
  readonly description?: typeof Schema_String.Type;
};

export const SearchAllRelatedItemsSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortProperty: SearchAllRelatedItemsSortProperty,
    sortOrder: Order,
  }).annotate({ identifier: "SearchAllRelatedItemsSort" }),
);

export type SearchAllRelatedItemsSort = {
  readonly sortProperty: SearchAllRelatedItemsSortProperty;
  readonly sortOrder: Order;
};

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    sortOrder: Order,
  }).annotate({ identifier: "Sort" }),
);

export type Sort = {
  readonly fieldId: typeof Schema_String.Type;
  readonly sortOrder: Order;
};

export const CommentContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    body: Schema_String.check(isMinLength(1), isMaxCodePoints(15000)),
    contentType: CommentBodyTextType,
  }).annotate({ identifier: "CommentContent" }),
);

export type CommentContent = {
  readonly body: typeof Schema_String.Type;
  readonly contentType: CommentBodyTextType;
};

export const CommentUpdateContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    body: Schema_String.check(isMinLength(1), isMaxCodePoints(15000)),
    contentType: CommentBodyTextType,
  }).annotate({ identifier: "CommentUpdateContent" }),
);

export type CommentUpdateContent = {
  readonly body: typeof Schema_String.Type;
  readonly contentType: CommentBodyTextType;
};

export const FieldValueUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(isMaxCodePoints(4100)),
      }).annotate({ title: "stringValue" }),
      Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Struct({
        booleanValue: Schema_Boolean,
      }).annotate({ title: "booleanValue" }),
      Struct({
        emptyValue: EmptyFieldValue,
      }).annotate({ title: "emptyValue" }),
      Struct({
        userArnValue: Schema_String,
      }).annotate({ title: "userArnValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FieldValueUnion" }),
);

export type FieldValueUnion =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly doubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly booleanValue: typeof Schema_Boolean.Type;
    }
  | {
      readonly emptyValue: EmptyFieldValue;
    }
  | {
      readonly userArnValue: typeof Schema_String.Type;
    };

export const AuditEventFieldValueUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(isMaxCodePoints(4100)),
      }).annotate({ title: "stringValue" }),
      Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Struct({
        booleanValue: Schema_Boolean,
      }).annotate({ title: "booleanValue" }),
      Struct({
        emptyValue: EmptyFieldValue,
      }).annotate({ title: "emptyValue" }),
      Struct({
        userArnValue: Schema_String,
      }).annotate({ title: "userArnValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuditEventFieldValueUnion" }),
);

export type AuditEventFieldValueUnion =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly doubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly booleanValue: typeof Schema_Boolean.Type;
    }
  | {
      readonly emptyValue: EmptyFieldValue;
    }
  | {
      readonly userArnValue: typeof Schema_String.Type;
    };

export const FieldOptionsCaseRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parentFieldId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    childFieldId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    parentChildFieldOptionsMappings: Schema_Array(
      ParentChildFieldOptionsMapping,
    ).check(isMinLength(1), isMaxLength(200)),
  }).annotate({ identifier: "FieldOptionsCaseRule" }),
);

export type FieldOptionsCaseRule = {
  readonly parentFieldId?: typeof Schema_String.Type;
  readonly childFieldId?: typeof Schema_String.Type;
  readonly parentChildFieldOptionsMappings: ReadonlyArray<ParentChildFieldOptionsMapping>;
};

export const SlaFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(SlaStatus)),
  }).annotate({ identifier: "SlaFilter" }),
);

export type SlaFilter = {
  readonly name?: typeof Schema_String.Type;
  readonly status?: SlaStatus;
};

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        equalTo: TagValue,
      }).annotate({ title: "equalTo" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = {
  readonly equalTo: TagValue;
};

export const SlaUpdateContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        slaUpdateConfiguration: SlaUpdateConfiguration,
      }).annotate({ title: "slaUpdateConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SlaUpdateContent" }),
);

export type SlaUpdateContent = {
  readonly slaUpdateConfiguration: SlaUpdateConfiguration;
};

export const CaseEventIncludedData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(FieldIdentifier).check(isMaxLength(400)),
    autoIncludeFields: optionalKey(optionalRestJsonMember(AutoIncludeFields)),
  }).annotate({ identifier: "CaseEventIncludedData" }),
);

export type CaseEventIncludedData = {
  readonly fields: ReadonlyArray<FieldIdentifier>;
  readonly autoIncludeFields?: AutoIncludeFields;
};

export const OperandTwo = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(isMinLength(1), isMaxCodePoints(1500)),
      }).annotate({ title: "stringValue" }),
      Struct({
        booleanValue: Schema_Boolean,
      }).annotate({ title: "booleanValue" }),
      Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Struct({
        emptyValue: EmptyOperandValue,
      }).annotate({ title: "emptyValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OperandTwo" }),
);

export type OperandTwo =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly booleanValue: typeof Schema_Boolean.Type;
    }
  | {
      readonly doubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly emptyValue: EmptyOperandValue;
    };

export const FieldGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    fields: Schema_Array(FieldItem).check(isMaxLength(220)),
  }).annotate({ identifier: "FieldGroup" }),
);

export type FieldGroup = {
  readonly name?: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<FieldItem>;
};

export const StartMergeCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    secondaryCaseIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
        schemaPattern_5,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
    fieldsConfiguration: optionalKey(
      optionalRestJsonMember(Schema_Array(FieldsConfiguration)),
    ),
    relatedItemsConfiguration: optionalKey(
      optionalRestJsonMember(RelatedItemsConfiguration),
    ),
    performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
  }),
);

export type StartMergeCasesRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly secondaryCaseIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly fieldsConfiguration?: ReadonlyArray<FieldsConfiguration>;
  readonly relatedItemsConfiguration?: RelatedItemsConfiguration;
  readonly performedBy?: UserUnion;
};

export const BatchCreateRelatedItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successfulItems: Schema_Array(BatchCreateRelatedItemSuccessEntry),
      failedItems: Schema_Array(BatchCreateRelatedItemErrorEntry),
    }),
  );

export type BatchCreateRelatedItemResponseContent = {
  readonly successfulItems: ReadonlyArray<BatchCreateRelatedItemSuccessEntry>;
  readonly failedItems: ReadonlyArray<BatchCreateRelatedItemErrorEntry>;
};

export const BatchUpdateCaseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      successfulCases: Schema_Array(BatchUpdateCaseSuccessEntry),
      failedCases: Schema_Array(BatchUpdateCaseErrorEntry),
    }),
);

export type BatchUpdateCaseResponseContent = {
  readonly successfulCases: ReadonlyArray<BatchUpdateCaseSuccessEntry>;
  readonly failedCases: ReadonlyArray<BatchUpdateCaseErrorEntry>;
};

export const CreateFieldRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    type: FieldType,
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    attributes: optionalKey(optionalRestJsonMember(FieldAttributes)),
  }),
);

export type CreateFieldRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: FieldType;
  readonly description?: typeof Schema_String.Type;
  readonly attributes?: FieldAttributes;
};

export const UpdateFieldRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    attributes: optionalKey(optionalRestJsonMember(FieldAttributes)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type UpdateFieldRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly fieldId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly attributes?: FieldAttributes;
  readonly identifierType?: IdentifierType;
};

export const GetFieldResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    fieldArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    type: FieldType,
    namespace: FieldNamespace,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    deleted: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    createdTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    attributes: optionalKey(optionalRestJsonMember(FieldAttributes)),
  }).annotate({ identifier: "GetFieldResponse" }),
);

export type GetFieldResponse = {
  readonly fieldId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly fieldArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: FieldType;
  readonly namespace: FieldNamespace;
  readonly tags?: Tags;
  readonly deleted?: typeof Schema_Boolean.Type;
  readonly createdTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly attributes?: FieldAttributes;
};

export const FieldSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fieldArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    type: FieldType,
    namespace: FieldNamespace,
    attributes: optionalKey(optionalRestJsonMember(FieldAttributes)),
  }).annotate({ identifier: "FieldSummary" }),
);

export type FieldSummary = {
  readonly fieldId: typeof Schema_String.Type;
  readonly fieldArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: FieldType;
  readonly namespace: FieldNamespace;
  readonly attributes?: FieldAttributes;
};

export const CreateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    layoutConfiguration: optionalKey(
      optionalRestJsonMember(LayoutConfiguration),
    ),
    requiredFields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RequiredField).check(isMaxLength(100)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(TemplateStatus)),
    rules: optionalKey(
      optionalRestJsonMember(Schema_Array(TemplateRule).check(isMaxLength(50))),
    ),
    tagPropagationConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagPropagationConfiguration).check(isMaxLength(1)),
      ),
    ),
  }),
);

export type CreateTemplateRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly layoutConfiguration?: LayoutConfiguration;
  readonly requiredFields?: ReadonlyArray<RequiredField>;
  readonly status?: TemplateStatus;
  readonly rules?: ReadonlyArray<TemplateRule>;
  readonly tagPropagationConfigurations?: ReadonlyArray<TagPropagationConfiguration>;
};

export const GetTemplateResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    templateArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    layoutConfiguration: optionalKey(
      optionalRestJsonMember(LayoutConfiguration),
    ),
    requiredFields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RequiredField).check(isMaxLength(100)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    status: TemplateStatus,
    deleted: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    createdTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    rules: optionalKey(
      optionalRestJsonMember(Schema_Array(TemplateRule).check(isMaxLength(50))),
    ),
    tagPropagationConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagPropagationConfiguration).check(isMaxLength(1)),
      ),
    ),
  }),
);

export type GetTemplateResponseContent = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly layoutConfiguration?: LayoutConfiguration;
  readonly requiredFields?: ReadonlyArray<RequiredField>;
  readonly tags?: Tags;
  readonly status: TemplateStatus;
  readonly deleted?: typeof Schema_Boolean.Type;
  readonly createdTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly rules?: ReadonlyArray<TemplateRule>;
  readonly tagPropagationConfigurations?: ReadonlyArray<TagPropagationConfiguration>;
};

export const UpdateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    layoutConfiguration: optionalKey(
      optionalRestJsonMember(LayoutConfiguration),
    ),
    requiredFields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RequiredField).check(isMaxLength(100)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(TemplateStatus)),
    rules: optionalKey(
      optionalRestJsonMember(Schema_Array(TemplateRule).check(isMaxLength(50))),
    ),
    tagPropagationConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagPropagationConfiguration).check(isMaxLength(1)),
      ),
    ),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type UpdateTemplateRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly templateId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly layoutConfiguration?: LayoutConfiguration;
  readonly requiredFields?: ReadonlyArray<RequiredField>;
  readonly status?: TemplateStatus;
  readonly rules?: ReadonlyArray<TemplateRule>;
  readonly tagPropagationConfigurations?: ReadonlyArray<TagPropagationConfiguration>;
  readonly identifierType?: IdentifierType;
};

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    templateArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    status: TemplateStatus,
    tagPropagationConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagPropagationConfiguration).check(isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: TemplateStatus;
  readonly tagPropagationConfigurations?: ReadonlyArray<TagPropagationConfiguration>;
};

export const ListCaseRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      caseRules: Schema_Array(CaseRuleSummary).check(isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
    }),
);

export type ListCaseRulesResponseContent = {
  readonly caseRules: ReadonlyArray<CaseRuleSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const FieldValueInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fieldIdentifier: FieldIdentifierUnion,
    value: FieldValueUnion,
  }).annotate({ identifier: "FieldValueInput" }),
);

export type FieldValueInput = {
  readonly fieldIdentifier: FieldIdentifierUnion;
  readonly value: FieldValueUnion;
};

export const FieldValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "NULL" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    value: FieldValueUnion,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "FieldValue" }),
);

export type FieldValue = {
  readonly id?: typeof Schema_String.Type;
  readonly value: FieldValueUnion;
  readonly name?: typeof Schema_String.Type;
};

export const SlaInputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_4,
    ),
    type: SlaType,
    fieldId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    fieldName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    targetFieldValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldValueUnion).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    targetSlaMinutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1051200).annotate({
        expected: "a value less than or equal to 1051200",
      }),
    ),
  }).annotate({ identifier: "SlaInputConfiguration" }),
);

export type SlaInputConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly type: SlaType;
  readonly fieldId?: typeof Schema_String.Type;
  readonly fieldName?: typeof Schema_String.Type;
  readonly targetFieldValues?: ReadonlyArray<FieldValueUnion>;
  readonly targetSlaMinutes: typeof Schema_Number.Type;
};

export const SlaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_4,
    ),
    type: SlaType,
    status: SlaStatus,
    fieldId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    targetFieldValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldValueUnion).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    targetTime: Schema_String.annotate({ format: "date-time" }),
    completionTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SlaConfiguration" }),
);

export type SlaConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly type: SlaType;
  readonly status: SlaStatus;
  readonly fieldId?: typeof Schema_String.Type;
  readonly targetFieldValues?: ReadonlyArray<FieldValueUnion>;
  readonly targetTime: typeof Schema_String.Type;
  readonly completionTime?: typeof Schema_String.Type;
};

export const AuditEventField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventFieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    oldValue: optionalKey(optionalRestJsonMember(AuditEventFieldValueUnion)),
    newValue: AuditEventFieldValueUnion,
  }).annotate({ identifier: "AuditEventField" }),
);

export type AuditEventField = {
  readonly eventFieldId: typeof Schema_String.Type;
  readonly oldValue?: AuditEventFieldValueUnion;
  readonly newValue: AuditEventFieldValueUnion;
};

export const EventIncludedData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseData: optionalKey(optionalRestJsonMember(CaseEventIncludedData)),
    relatedItemData: optionalKey(
      optionalRestJsonMember(RelatedItemEventIncludedData),
    ),
  }).annotate({ identifier: "EventIncludedData" }),
);

export type EventIncludedData = {
  readonly caseData?: CaseEventIncludedData;
  readonly relatedItemData?: RelatedItemEventIncludedData;
};

export const BooleanOperands = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operandOne: OperandOne,
    operandTwo: OperandTwo,
    result: Schema_Boolean,
  }).annotate({ identifier: "BooleanOperands" }),
);

export type BooleanOperands = {
  readonly operandOne: OperandOne;
  readonly operandTwo: OperandTwo;
  readonly result: typeof Schema_Boolean.Type;
};

export const Section = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fieldGroup: FieldGroup,
      }).annotate({ title: "fieldGroup" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Section" }),
);

export type Section = {
  readonly fieldGroup: FieldGroup;
};

export const BatchGetFieldResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fields: Schema_Array(GetFieldResponse).check(isMaxLength(50)),
      errors: Schema_Array(FieldError).check(isMaxLength(50)),
    }),
);

export type BatchGetFieldResponseContent = {
  readonly fields: ReadonlyArray<GetFieldResponse>;
  readonly errors: ReadonlyArray<FieldError>;
};

export const ListFieldsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(FieldSummary).check(isMaxLength(100)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
  }),
);

export type ListFieldsResponseContent = {
  readonly fields: ReadonlyArray<FieldSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      templates: Schema_Array(TemplateSummary).check(isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
    }),
);

export type ListTemplatesResponseContent = {
  readonly templates: ReadonlyArray<TemplateSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchUpdateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    cases: Schema_Array(BatchUpdateCaseIdentifier).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    fields: Schema_Array(FieldValueInput).check(isMaxLength(220)),
    performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern,
        ),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    customerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
    ),
  }),
);

export type BatchUpdateCaseRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly cases: ReadonlyArray<BatchUpdateCaseIdentifier>;
  readonly fields: ReadonlyArray<FieldValueInput>;
  readonly performedBy?: UserUnion;
  readonly title?: typeof Schema_String.Type;
  readonly status?: typeof Schema_String.Type;
  readonly customerId?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    templateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "NULL" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
      ),
    ),
    fields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldValue)
          .annotate({ default: [] })
          .check(isMaxLength(220)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
    ),
    performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
    tags: optionalKey(optionalRestJsonMember(MutableTags)),
    customerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern,
        ),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    templateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateCaseRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly templateId?: typeof Schema_String.Type;
  readonly fields?: ReadonlyArray<FieldValue>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly performedBy?: UserUnion;
  readonly tags?: MutableTags;
  readonly customerId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly status?: typeof Schema_String.Type;
  readonly templateName?: typeof Schema_String.Type;
};

export const GetCaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(FieldValue),
    templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type GetCaseResponseContent = {
  readonly fields: ReadonlyArray<FieldValue>;
  readonly templateId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const UpdateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    fields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldValue)
          .annotate({ default: [] })
          .check(isMaxLength(220)),
      ),
    ),
    performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
    customerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern,
        ),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type UpdateCaseRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly fields?: ReadonlyArray<FieldValue>;
  readonly performedBy?: UserUnion;
  readonly customerId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly status?: typeof Schema_String.Type;
  readonly identifierType?: IdentifierType;
};

export const SearchCasesResponseItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    templateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    fields: Schema_Array(FieldValue).check(isMaxLength(25)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "SearchCasesResponseItem" }),
);

export type SearchCasesResponseItem = {
  readonly caseId: typeof Schema_String.Type;
  readonly templateId: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<FieldValue>;
  readonly tags?: Tags;
};

export const CustomInputContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(FieldValue).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "CustomInputContent" }),
);

export type CustomInputContent = {
  readonly fields: ReadonlyArray<FieldValue>;
};

export const FieldFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        equalTo: FieldValue,
      }).annotate({ title: "equalTo" }),
      Struct({
        contains: FieldValue,
      }).annotate({ title: "contains" }),
      Struct({
        greaterThan: FieldValue,
      }).annotate({ title: "greaterThan" }),
      Struct({
        greaterThanOrEqualTo: FieldValue,
      }).annotate({ title: "greaterThanOrEqualTo" }),
      Struct({
        lessThan: FieldValue,
      }).annotate({ title: "lessThan" }),
      Struct({
        lessThanOrEqualTo: FieldValue,
      }).annotate({ title: "lessThanOrEqualTo" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FieldFilter" }),
);

export type FieldFilter =
  | {
      readonly equalTo: FieldValue;
    }
  | {
      readonly contains: FieldValue;
    }
  | {
      readonly greaterThan: FieldValue;
    }
  | {
      readonly greaterThanOrEqualTo: FieldValue;
    }
  | {
      readonly lessThan: FieldValue;
    }
  | {
      readonly lessThanOrEqualTo: FieldValue;
    };

export const CustomUpdateContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(FieldValue).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "CustomUpdateContent" }),
);

export type CustomUpdateContent = {
  readonly fields: ReadonlyArray<FieldValue>;
};

export const CustomContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(FieldValue),
  }).annotate({ identifier: "CustomContent" }),
);

export type CustomContent = {
  readonly fields: ReadonlyArray<FieldValue>;
};

export const SlaInputContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        slaInputConfiguration: SlaInputConfiguration,
      }).annotate({ title: "slaInputConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SlaInputContent" }),
);

export type SlaInputContent = {
  readonly slaInputConfiguration: SlaInputConfiguration;
};

export const SlaContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    slaConfiguration: SlaConfiguration,
  }).annotate({ identifier: "SlaContent" }),
);

export type SlaContent = {
  readonly slaConfiguration: SlaConfiguration;
};

export const AuditEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    type: AuditEventType,
    relatedItemType: optionalKey(optionalRestJsonMember(RelatedItemType)),
    performedTime: Schema_String.annotate({ format: "date-time" }),
    fields: Schema_Array(AuditEventField),
    performedBy: optionalKey(optionalRestJsonMember(AuditEventPerformedBy)),
    mergeMetadata: optionalKey(optionalRestJsonMember(AuditMergeMetadata)),
  }).annotate({ identifier: "AuditEvent" }),
);

export type AuditEvent = {
  readonly eventId: typeof Schema_String.Type;
  readonly type: AuditEventType;
  readonly relatedItemType?: RelatedItemType;
  readonly performedTime: typeof Schema_String.Type;
  readonly fields: ReadonlyArray<AuditEventField>;
  readonly performedBy?: AuditEventPerformedBy;
  readonly mergeMetadata?: AuditMergeMetadata;
};

export const EventBridgeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    includedData: optionalKey(optionalRestJsonMember(EventIncludedData)),
  }).annotate({ identifier: "EventBridgeConfiguration" }),
);

export type EventBridgeConfiguration = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly includedData?: EventIncludedData;
};

export const BooleanCondition: Codec<BooleanCondition> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          equalTo: BooleanOperands,
        }).annotate({ title: "equalTo" }),
        Struct({
          notEqualTo: BooleanOperands,
        }).annotate({ title: "notEqualTo" }),
        Struct({
          andAll: CompoundCondition,
        }).annotate({ title: "andAll" }),
        Struct({
          orAll: CompoundCondition,
        }).annotate({ title: "orAll" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "BooleanCondition" }),
  );

export type BooleanCondition =
  | {
      readonly equalTo: BooleanOperands;
    }
  | {
      readonly notEqualTo: BooleanOperands;
    }
  | {
      readonly andAll: CompoundCondition;
    }
  | {
      readonly orAll: CompoundCondition;
    };

export const LayoutSections = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sections: optionalKey(
      optionalRestJsonMember(Schema_Array(Section).check(isMaxLength(1))),
    ),
  }).annotate({ identifier: "LayoutSections" }),
);

export type LayoutSections = {
  readonly sections?: ReadonlyArray<Section>;
};

export const SearchCasesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
    cases: Schema_Array(SearchCasesResponseItem).check(isMaxLength(100)),
    totalCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }),
);

export type SearchCasesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly cases: ReadonlyArray<SearchCasesResponseItem>;
  readonly totalCount?: typeof Schema_Number.Type;
};

export const CaseFilter: Codec<CaseFilter> = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          field: FieldFilter,
        }).annotate({ title: "field" }),
        Struct({
          not: suspend((): Codec<CaseFilter> => CaseFilter),
        }).annotate({ title: "not" }),
        Struct({
          tag: TagFilter,
        }).annotate({ title: "tag" }),
        Struct({
          andAll: Schema_Array(
            suspend((): Codec<CaseFilter> => CaseFilter),
          ).check(isMaxLength(10)),
        }).annotate({ title: "andAll" }),
        Struct({
          orAll: Schema_Array(
            suspend((): Codec<CaseFilter> => CaseFilter),
          ).check(isMaxLength(10)),
        }).annotate({ title: "orAll" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CaseFilter" }),
);

export type CaseFilter =
  | {
      readonly field: FieldFilter;
    }
  | {
      readonly not: CaseFilter;
    }
  | {
      readonly tag: TagFilter;
    }
  | {
      readonly andAll: ReadonlyArray<CaseFilter>;
    }
  | {
      readonly orAll: ReadonlyArray<CaseFilter>;
    };

export const CustomFieldsFilter: Codec<CustomFieldsFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          field: FieldFilter,
        }).annotate({ title: "field" }),
        Struct({
          not: suspend((): Codec<CustomFieldsFilter> => CustomFieldsFilter),
        }).annotate({ title: "not" }),
        Struct({
          andAll: Schema_Array(
            suspend((): Codec<CustomFieldsFilter> => CustomFieldsFilter),
          ).check(isMaxLength(10)),
        }).annotate({ title: "andAll" }),
        Struct({
          orAll: Schema_Array(
            suspend((): Codec<CustomFieldsFilter> => CustomFieldsFilter),
          ).check(isMaxLength(10)),
        }).annotate({ title: "orAll" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CustomFieldsFilter" }),
  );

export type CustomFieldsFilter =
  | {
      readonly field: FieldFilter;
    }
  | {
      readonly not: CustomFieldsFilter;
    }
  | {
      readonly andAll: ReadonlyArray<CustomFieldsFilter>;
    }
  | {
      readonly orAll: ReadonlyArray<CustomFieldsFilter>;
    };

export const RelatedItemUpdateContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        comment: CommentUpdateContent,
      }).annotate({ title: "comment" }),
      Struct({
        custom: CustomUpdateContent,
      }).annotate({ title: "custom" }),
      Struct({
        sla: SlaUpdateContent,
      }).annotate({ title: "sla" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RelatedItemUpdateContent" }),
);

export type RelatedItemUpdateContent =
  | {
      readonly comment: CommentUpdateContent;
    }
  | {
      readonly custom: CustomUpdateContent;
    }
  | {
      readonly sla: SlaUpdateContent;
    };

export const RelatedItemInputContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        contact: Contact,
      }).annotate({ title: "contact" }),
      Struct({
        comment: CommentContent,
      }).annotate({ title: "comment" }),
      Struct({
        file: FileContent,
      }).annotate({ title: "file" }),
      Struct({
        sla: SlaInputContent,
      }).annotate({ title: "sla" }),
      Struct({
        connectCase: ConnectCaseInputContent,
      }).annotate({ title: "connectCase" }),
      Struct({
        custom: CustomInputContent,
      }).annotate({ title: "custom" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RelatedItemInputContent" }),
);

export type RelatedItemInputContent =
  | {
      readonly contact: Contact;
    }
  | {
      readonly comment: CommentContent;
    }
  | {
      readonly file: FileContent;
    }
  | {
      readonly sla: SlaInputContent;
    }
  | {
      readonly connectCase: ConnectCaseInputContent;
    }
  | {
      readonly custom: CustomInputContent;
    };

export const RelatedItemContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        contact: ContactContent,
      }).annotate({ title: "contact" }),
      Struct({
        comment: CommentContent,
      }).annotate({ title: "comment" }),
      Struct({
        file: FileContent,
      }).annotate({ title: "file" }),
      Struct({
        sla: SlaContent,
      }).annotate({ title: "sla" }),
      Struct({
        connectCase: ConnectCaseContent,
      }).annotate({ title: "connectCase" }),
      Struct({
        custom: CustomContent,
      }).annotate({ title: "custom" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RelatedItemContent" }),
);

export type RelatedItemContent =
  | {
      readonly contact: ContactContent;
    }
  | {
      readonly comment: CommentContent;
    }
  | {
      readonly file: FileContent;
    }
  | {
      readonly sla: SlaContent;
    }
  | {
      readonly connectCase: ConnectCaseContent;
    }
  | {
      readonly custom: CustomContent;
    };

export const GetCaseAuditEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
      auditEvents: Schema_Array(AuditEvent).check(isMaxLength(25)),
    }),
  );

export type GetCaseAuditEventsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly auditEvents: ReadonlyArray<AuditEvent>;
};

export const GetCaseEventConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      eventBridge: EventBridgeConfiguration,
    }),
  );

export type GetCaseEventConfigurationResponseContent = {
  readonly eventBridge: EventBridgeConfiguration;
};

export const PutCaseEventConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      eventBridge: EventBridgeConfiguration,
    }),
  );

export type PutCaseEventConfigurationRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly eventBridge: EventBridgeConfiguration;
};

export const RequiredCaseRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultValue: Schema_Boolean,
    conditions: Schema_Array(BooleanCondition).check(isMaxLength(100)),
  }).annotate({ identifier: "RequiredCaseRule" }),
);

export type RequiredCaseRule = {
  readonly defaultValue: typeof Schema_Boolean.Type;
  readonly conditions: ReadonlyArray<BooleanCondition>;
};

export const HiddenCaseRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultValue: Schema_Boolean,
    conditions: Schema_Array(BooleanCondition).check(isMaxLength(100)),
  }).annotate({ identifier: "HiddenCaseRule" }),
);

export type HiddenCaseRule = {
  readonly defaultValue: typeof Schema_Boolean.Type;
  readonly conditions: ReadonlyArray<BooleanCondition>;
};

export const BasicLayout = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topPanel: optionalKey(optionalRestJsonMember(LayoutSections)),
    moreInfo: optionalKey(optionalRestJsonMember(LayoutSections)),
  }).annotate({ identifier: "BasicLayout" }),
);

export type BasicLayout = {
  readonly topPanel?: LayoutSections;
  readonly moreInfo?: LayoutSections;
};

export const SearchCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
    searchTerm: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    filter: optionalKey(optionalRestJsonMember(CaseFilter)),
    sorts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Sort).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
    fields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldIdentifier).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }),
);

export type SearchCasesRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly searchTerm?: typeof Schema_String.Type;
  readonly filter?: CaseFilter;
  readonly sorts?: ReadonlyArray<Sort>;
  readonly fields?: ReadonlyArray<FieldIdentifier>;
};

export const CustomFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: optionalKey(optionalRestJsonMember(CustomFieldsFilter)),
  }).annotate({ identifier: "CustomFilter" }),
);

export type CustomFilter = {
  readonly fields?: CustomFieldsFilter;
};

export const UpdateRelatedItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    relatedItemId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    content: RelatedItemUpdateContent,
    performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type UpdateRelatedItemRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly relatedItemId: typeof Schema_String.Type;
  readonly content: RelatedItemUpdateContent;
  readonly performedBy?: UserUnion;
  readonly identifierType?: IdentifierType;
};

export const BatchCreateRelatedItemRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      content: RelatedItemInputContent,
      cases: Schema_Array(BatchCreateRelatedItemIdentifier).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
      clientToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(64))),
      ),
    }),
);

export type BatchCreateRelatedItemRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly content: RelatedItemInputContent;
  readonly cases: ReadonlyArray<BatchCreateRelatedItemIdentifier>;
  readonly performedBy?: UserUnion;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateRelatedItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
    ),
    type: RelatedItemType,
    content: RelatedItemInputContent,
    performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type CreateRelatedItemRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly type: RelatedItemType;
  readonly content: RelatedItemInputContent;
  readonly performedBy?: UserUnion;
  readonly identifierType?: IdentifierType;
};

export const UpdateRelatedItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relatedItemId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      relatedItemArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      type: RelatedItemType,
      content: RelatedItemContent,
      associationTime: Schema_String.annotate({ format: "date-time" }),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      lastUpdatedUser: optionalKey(optionalRestJsonMember(UserUnion)),
      createdBy: optionalKey(optionalRestJsonMember(UserUnion)),
    }),
  );

export type UpdateRelatedItemResponseContent = {
  readonly relatedItemId: typeof Schema_String.Type;
  readonly relatedItemArn: typeof Schema_String.Type;
  readonly type: RelatedItemType;
  readonly content: RelatedItemContent;
  readonly associationTime: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly lastUpdatedUser?: UserUnion;
  readonly createdBy?: UserUnion;
};

export const SearchAllRelatedItemsResponseItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relatedItemId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      caseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
        schemaPattern_5,
      ),
      type: RelatedItemType,
      associationTime: Schema_String.annotate({ format: "date-time" }),
      content: RelatedItemContent,
      performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }).annotate({ identifier: "SearchAllRelatedItemsResponseItem" }),
  );

export type SearchAllRelatedItemsResponseItem = {
  readonly relatedItemId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly type: RelatedItemType;
  readonly associationTime: typeof Schema_String.Type;
  readonly content: RelatedItemContent;
  readonly performedBy?: UserUnion;
  readonly tags?: Tags;
};

export const SearchRelatedItemsResponseItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      relatedItemId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      type: RelatedItemType,
      associationTime: Schema_String.annotate({ format: "date-time" }),
      content: RelatedItemContent,
      tags: optionalKey(optionalRestJsonMember(Tags)),
      performedBy: optionalKey(optionalRestJsonMember(UserUnion)),
    }).annotate({ identifier: "SearchRelatedItemsResponseItem" }),
);

export type SearchRelatedItemsResponseItem = {
  readonly relatedItemId: typeof Schema_String.Type;
  readonly type: RelatedItemType;
  readonly associationTime: typeof Schema_String.Type;
  readonly content: RelatedItemContent;
  readonly tags?: Tags;
  readonly performedBy?: UserUnion;
};

export const CaseRuleDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        required: RequiredCaseRule,
      }).annotate({ title: "required" }),
      Struct({
        fieldOptions: FieldOptionsCaseRule,
      }).annotate({ title: "fieldOptions" }),
      Struct({
        hidden: HiddenCaseRule,
      }).annotate({ title: "hidden" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CaseRuleDetails" }),
);

export type CaseRuleDetails =
  | {
      readonly required: RequiredCaseRule;
    }
  | {
      readonly fieldOptions: FieldOptionsCaseRule;
    }
  | {
      readonly hidden: HiddenCaseRule;
    };

export const LayoutContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        basic: BasicLayout,
      }).annotate({ title: "basic" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LayoutContent" }),
);

export type LayoutContent = {
  readonly basic: BasicLayout;
};

export const RelatedItemTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        contact: ContactFilter,
      }).annotate({ title: "contact" }),
      Struct({
        comment: CommentFilter,
      }).annotate({ title: "comment" }),
      Struct({
        file: FileFilter,
      }).annotate({ title: "file" }),
      Struct({
        sla: SlaFilter,
      }).annotate({ title: "sla" }),
      Struct({
        connectCase: ConnectCaseFilter,
      }).annotate({ title: "connectCase" }),
      Struct({
        custom: CustomFilter,
      }).annotate({ title: "custom" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RelatedItemTypeFilter" }),
);

export type RelatedItemTypeFilter =
  | {
      readonly contact: ContactFilter;
    }
  | {
      readonly comment: CommentFilter;
    }
  | {
      readonly file: FileFilter;
    }
  | {
      readonly sla: SlaFilter;
    }
  | {
      readonly connectCase: ConnectCaseFilter;
    }
  | {
      readonly custom: CustomFilter;
    };

export const SearchAllRelatedItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
      relatedItems: Schema_Array(SearchAllRelatedItemsResponseItem).check(
        isMaxLength(25),
      ),
    }),
  );

export type SearchAllRelatedItemsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly relatedItems: ReadonlyArray<SearchAllRelatedItemsResponseItem>;
};

export const SearchRelatedItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
      relatedItems: Schema_Array(SearchRelatedItemsResponseItem).check(
        isMaxLength(25),
      ),
    }),
  );

export type SearchRelatedItemsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly relatedItems: ReadonlyArray<SearchRelatedItemsResponseItem>;
};

export const CreateCaseRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    rule: CaseRuleDetails,
  }),
);

export type CreateCaseRuleRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly rule: CaseRuleDetails;
};

export const UpdateCaseRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseRuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    rule: optionalKey(optionalRestJsonMember(CaseRuleDetails)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type UpdateCaseRuleRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseRuleId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly rule?: CaseRuleDetails;
  readonly identifierType?: IdentifierType;
};

export const GetCaseRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseRuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    caseRuleArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    rule: CaseRuleDetails,
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    deleted: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    createdTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "GetCaseRuleResponse" }),
);

export type GetCaseRuleResponse = {
  readonly caseRuleId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly caseRuleArn: typeof Schema_String.Type;
  readonly rule: CaseRuleDetails;
  readonly description?: typeof Schema_String.Type;
  readonly deleted?: typeof Schema_Boolean.Type;
  readonly createdTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const CreateLayoutRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    content: LayoutContent,
  }),
);

export type CreateLayoutRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly content: LayoutContent;
};

export const GetLayoutResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    layoutId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    layoutArn: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_4,
    ),
    content: LayoutContent,
    tags: optionalKey(optionalRestJsonMember(Tags)),
    deleted: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    createdTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type GetLayoutResponseContent = {
  readonly layoutId: typeof Schema_String.Type;
  readonly layoutArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly content: LayoutContent;
  readonly tags?: Tags;
  readonly deleted?: typeof Schema_Boolean.Type;
  readonly createdTime?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const UpdateLayoutRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    layoutId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    content: optionalKey(optionalRestJsonMember(LayoutContent)),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type UpdateLayoutRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly layoutId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly content?: LayoutContent;
  readonly identifierType?: IdentifierType;
};

export const SearchAllRelatedItemsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RelatedItemTypeFilter).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      sorts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SearchAllRelatedItemsSort).check(
            isMinLength(0),
            isMaxLength(2),
          ),
        ),
      ),
    }),
);

export type SearchAllRelatedItemsRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RelatedItemTypeFilter>;
  readonly sorts?: ReadonlyArray<SearchAllRelatedItemsSort>;
};

export const SearchRelatedItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(500),
      schemaPattern_5,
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(9000)),
      ),
    ),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RelatedItemTypeFilter).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
    identifierType: optionalKey(optionalRestJsonMember(IdentifierType)),
  }),
);

export type SearchRelatedItemsRequest = {
  readonly domainId: typeof Schema_String.Type;
  readonly caseId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RelatedItemTypeFilter>;
  readonly identifierType?: IdentifierType;
};

export const BatchGetCaseRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      caseRules: Schema_Array(GetCaseRuleResponse).check(isMaxLength(50)),
      errors: Schema_Array(CaseRuleError).check(isMaxLength(50)),
      unprocessedCaseRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ).check(isMaxLength(50)),
        ),
      ),
    }),
);

export type BatchGetCaseRuleResponseContent = {
  readonly caseRules: ReadonlyArray<GetCaseRuleResponse>;
  readonly errors: ReadonlyArray<CaseRuleError>;
  readonly unprocessedCaseRules?: ReadonlyArray<typeof Schema_String.Type>;
};
