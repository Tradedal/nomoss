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
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _.:/=+\\-@]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+\\-@]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{1,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?:[0-9]{12})$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9.,?!@&:;()'\"\\s\\-\\/\\n_=<>+*#\\[\\]{}]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z:/+=_-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
};

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      retryAfterSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ServiceUnavailableException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const TagPolicyViolationException = AccessDeniedException;

export type TagPolicyViolationException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = ServiceUnavailableException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
};

export const DeleteAdminAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_8,
    ),
  }),
);

export type DeleteAdminAccountRequest = {
  readonly accountId: typeof Schema_String.Type;
};

export const DeleteDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
  }),
);

export type DeleteDeploymentInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
};

export const DeletePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
  }),
);

export type DeletePolicyInput = {
  readonly policyIdentifier: typeof Schema_String.Type;
};

export const DeleteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
  }),
);

export type DeleteRuleInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
};

export const DeleteScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
  }),
);

export type DeleteScopeInput = {
  readonly scopeIdentifier: typeof Schema_String.Type;
};

export const DeleteTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
  }),
);

export type DeleteTemplateInput = {
  readonly templateIdentifier: typeof Schema_String.Type;
};

export const GenerateRuleConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configuration: Schema_String.check(isMaxCodePoints(32768)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GenerateRuleConfigurationResponseContent = {
  readonly configuration: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const GetAdminAccountRequest = DeleteAdminAccountRequest;

export type GetAdminAccountRequest = {
  readonly accountId: typeof Schema_String.Type;
};

export const GetDeploymentInput = DeleteDeploymentInput;

export type GetDeploymentInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
};

export const GetPolicyInput = DeletePolicyInput;

export type GetPolicyInput = {
  readonly policyIdentifier: typeof Schema_String.Type;
};

export const GetRuleInput = DeleteRuleInput;

export type GetRuleInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
};

export const GetScopeInput = DeleteScopeInput;

export type GetScopeInput = {
  readonly scopeIdentifier: typeof Schema_String.Type;
};

export const GetTemplateInput = DeleteTemplateInput;

export type GetTemplateInput = {
  readonly templateIdentifier: typeof Schema_String.Type;
};

export const ListAdminAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListAdminAccountsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDeploymentSnapshotsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1010),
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
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListDeploymentSnapshotsInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEntityCoveragesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entityArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    resourceOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_8,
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListEntityCoveragesInput = {
  readonly entityArn: typeof Schema_String.Type;
  readonly resourceOwnerAccountId?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicySnapshotsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListPolicySnapshotsInput = {
  readonly policyIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListResourceAssociationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1010),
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
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListResourceAssociationsInput = {
  readonly resourceIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRuleSnapshotsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListRuleSnapshotsInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListScopeSnapshotsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListScopeSnapshotsInput = {
  readonly scopeIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListTemplateSnapshotsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListTemplateSnapshotsInput = {
  readonly templateIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).check(isMaxLength(200)),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeploymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enableCrossAccountVisibility: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DeploymentConfiguration" }),
);

export type DeploymentConfiguration = {
  readonly enableCrossAccountVisibility: typeof Schema_Boolean.Type;
};

export const PolicyReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
  }).annotate({ identifier: "PolicyReference" }),
);

export type PolicyReference = {
  readonly policyIdentifier: typeof Schema_String.Type;
};

export const ScopeReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
  }).annotate({ identifier: "ScopeReference" }),
);

export type ScopeReference = {
  readonly scopeIdentifier: typeof Schema_String.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const EntityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityStatus" }),
);

export type EntityStatus = typeof Schema_String.Type;

export const AssociatedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "AssociatedPolicy" }),
);

export type AssociatedPolicy = {
  readonly policyArn: typeof Schema_String.Type;
};

export const AssociatedScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "AssociatedScope" }),
);

export type AssociatedScope = {
  readonly scopeArn: typeof Schema_String.Type;
};

export const DeploymentWarningEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    policyArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    message: Schema_String,
  }).annotate({ identifier: "DeploymentWarningEntry" }),
);

export type DeploymentWarningEntry = {
  readonly code: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const TemplateOrRuleReference = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        templateIdentifier: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1010),
        ),
      }).annotate({ title: "templateIdentifier" }),
      Struct({
        ruleIdentifier: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1010),
        ),
      }).annotate({ title: "ruleIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TemplateOrRuleReference" }),
);

export type TemplateOrRuleReference =
  | {
      readonly templateIdentifier: typeof Schema_String.Type;
    }
  | {
      readonly ruleIdentifier: typeof Schema_String.Type;
    };

export const PolicyFirewallType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyFirewallType" }),
);

export type PolicyFirewallType = typeof Schema_String.Type;

export const AssociatedTemplateOrRule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        templateArn: Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1010),
          schemaPattern_5,
        ),
      }).annotate({ title: "templateArn" }),
      Struct({
        ruleArn: Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1010),
          schemaPattern_5,
        ),
      }).annotate({ title: "ruleArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AssociatedTemplateOrRule" }),
);

export type AssociatedTemplateOrRule =
  | {
      readonly templateArn: typeof Schema_String.Type;
    }
  | {
      readonly ruleArn: typeof Schema_String.Type;
    };

export const RuleFirewallType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleFirewallType" }),
);

export type RuleFirewallType = typeof Schema_String.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof Schema_String.Type;

export const SpecializedScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpecializedScopeType" }),
);

export type SpecializedScopeType = typeof Schema_String.Type;

export const RuleReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
  }).annotate({ identifier: "RuleReference" }),
);

export type RuleReference = {
  readonly ruleIdentifier: typeof Schema_String.Type;
};

export const TemplateFirewallType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateFirewallType" }),
);

export type TemplateFirewallType = typeof Schema_String.Type;

export const AssociatedRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "AssociatedRule" }),
);

export type AssociatedRule = {
  readonly ruleArn: typeof Schema_String.Type;
};

export const WAFConfigDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WAFConfigDataType" }),
);

export type WAFConfigDataType = typeof Schema_String.Type;

export const AdminAccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_8,
    ),
    priority: optionalKey(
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
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(256),
        ),
      ),
    ),
    email: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "AdminAccountSummary" }),
);

export type AdminAccountSummary = {
  readonly accountId: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
  readonly email?: typeof Schema_String.Type;
};

export const SynchronizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SynchronizationStatus" }),
);

export type SynchronizationStatus = typeof Schema_String.Type;

export const EntityStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityStatusFilter" }),
);

export type EntityStatusFilter = typeof Schema_String.Type;

export const ServiceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceResourceType" }),
);

export type ServiceResourceType = typeof Schema_String.Type;

export const TemplateOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateOwner" }),
);

export type TemplateOwner = typeof Schema_String.Type;

export const ScopeResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeResourceType" }),
);

export type ScopeResourceType = typeof Schema_String.Type;

export const AdminAccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdminAccountStatus" }),
);

export type AdminAccountStatus = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const CoverageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageStatus" }),
);

export type CoverageStatus = typeof Schema_String.Type;

export const ExistingCustomerWebACLResolution =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ExistingCustomerWebACLResolution" }),
  );

export type ExistingCustomerWebACLResolution = typeof Schema_String.Type;

export const WAFConflictResolutionOptions = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "WAFConflictResolutionOptions" }),
);

export type WAFConflictResolutionOptions = typeof Schema_String.Type;

export const DefaultSubnetConnectivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultSubnetConnectivity" }),
);

export type DefaultSubnetConnectivity = typeof Schema_String.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AccountSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_8,
          ),
        ).check(isMaxLength(1000)),
      ),
    ),
    organizationalUnits: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(68))).check(
          isMaxLength(1000),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountSet" }),
);

export type AccountSet = {
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly organizationalUnits?: ReadonlyArray<typeof Schema_String.Type>;
};

export const NotVisibleMarker = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: Schema_String,
  }).annotate({ identifier: "NotVisibleMarker" }),
);

export type NotVisibleMarker = {
  readonly reason: typeof Schema_String.Type;
};

export const AdminScopeSelectionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_8,
          ),
        ).check(isMaxLength(1000)),
      ),
    ),
    organizationalUnits: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(16),
            isMaxCodePoints(68),
            schemaPattern_12,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "AdminScopeSelectionInput" }),
);

export type AdminScopeSelectionInput = {
  readonly accounts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly organizationalUnits?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SubnetConnectivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubnetConnectivity" }),
);

export type SubnetConnectivity = typeof Schema_String.Type;

export const RemediationIssueDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issueType: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    correctiveAction: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RemediationIssueDetails" }),
);

export type RemediationIssueDetails = {
  readonly issueType?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly correctiveAction?: typeof Schema_String.Type;
};

export const AccountReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_8,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(50),
        ),
      ),
    ),
    email: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(6),
          isMaxCodePoints(64),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountReference" }),
);

export type AccountReference = {
  readonly accountId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly email?: typeof Schema_String.Type;
};

export const OrganizationalUnitReference = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ouId: Schema_String.check(
        isMinCodePoints(16),
        isMaxCodePoints(68),
        schemaPattern_12,
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "OrganizationalUnitReference" }),
);

export type OrganizationalUnitReference = {
  readonly ouId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const ConfigurationIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurationName: optionalKey(optionalRestJsonMember(Schema_String)),
    expectedValue: optionalKey(optionalRestJsonMember(Schema_String)),
    actualValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConfigurationIssue" }),
);

export type ConfigurationIssue = {
  readonly configurationName?: typeof Schema_String.Type;
  readonly expectedValue?: typeof Schema_String.Type;
  readonly actualValue?: typeof Schema_String.Type;
};

export const InvalidResourceIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    expectedValue: optionalKey(optionalRestJsonMember(Schema_String)),
    actualValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InvalidResourceIssue" }),
);

export type InvalidResourceIssue = {
  readonly resourceId?: typeof Schema_String.Type;
  readonly expectedValue?: typeof Schema_String.Type;
  readonly actualValue?: typeof Schema_String.Type;
};

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Scheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scheme" }),
);

export type Scheme = typeof Schema_String.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof Schema_String.Type;

export const UpdateDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
    deploymentDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    deploymentConfiguration: optionalKey(
      optionalRestJsonMember(DeploymentConfiguration),
    ),
    associatedPolicyList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PolicyReference).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
    associatedScopeList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ScopeReference).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    isPublished: Schema_Boolean,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }),
);

export type UpdateDeploymentInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
  readonly updateToken: typeof Schema_String.Type;
  readonly deploymentDescription?: typeof Schema_String.Type;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly associatedPolicyList?: ReadonlyArray<PolicyReference>;
  readonly associatedScopeList?: ReadonlyArray<ScopeReference>;
  readonly isPublished: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    deploymentName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    deploymentDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    deploymentConfiguration: DeploymentConfiguration,
    associatedPolicyList: Schema_Array(PolicyReference).check(
      isMinLength(1),
      isMaxLength(2),
    ),
    associatedScopeList: Schema_Array(ScopeReference).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    isPublished: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateDeploymentInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly deploymentName: typeof Schema_String.Type;
  readonly deploymentDescription?: typeof Schema_String.Type;
  readonly deploymentConfiguration: DeploymentConfiguration;
  readonly associatedPolicyList: ReadonlyArray<PolicyReference>;
  readonly associatedScopeList: ReadonlyArray<ScopeReference>;
  readonly isPublished?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
};

export const CreateDeploymentSnapshotInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1010),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDeploymentSnapshotInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreatePolicySnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePolicySnapshotInput = {
  readonly policyIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateRuleSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRuleSnapshotInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateScopeSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeSnapshotInput = {
  readonly scopeIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateTemplateSnapshotInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      templateIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1010),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateTemplateSnapshotInput = {
  readonly templateIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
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
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const DeploymentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    deploymentArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    deploymentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(EntityStatus)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DeploymentSummary" }),
);

export type DeploymentSummary = {
  readonly deploymentId: typeof Schema_String.Type;
  readonly deploymentArn: typeof Schema_String.Type;
  readonly deploymentName?: typeof Schema_String.Type;
  readonly status?: EntityStatus;
  readonly version?: typeof Schema_String.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreateDeploymentSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      deploymentArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      deploymentDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      deploymentConfiguration: optionalKey(
        optionalRestJsonMember(DeploymentConfiguration),
      ),
      associatedPolicyList: Schema_Array(AssociatedPolicy).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      associatedScopeList: Schema_Array(AssociatedScope).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateDeploymentSnapshotResponseContent = {
  readonly deploymentId: typeof Schema_String.Type;
  readonly deploymentArn: typeof Schema_String.Type;
  readonly deploymentName: typeof Schema_String.Type;
  readonly deploymentDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly associatedPolicyList: ReadonlyArray<AssociatedPolicy>;
  readonly associatedScopeList: ReadonlyArray<AssociatedScope>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    fieldList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationExceptionField).check(isMaxLength(100)),
      ),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    policyArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    policyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(EntityStatus)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    firewallType: optionalKey(optionalRestJsonMember(PolicyFirewallType)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = {
  readonly policyId: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly policyName?: typeof Schema_String.Type;
  readonly status?: EntityStatus;
  readonly version?: typeof Schema_String.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType?: PolicyFirewallType;
  readonly priority?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const AdminFirewallTypeScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allFirewallTypesEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    firewallTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PolicyFirewallType).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "AdminFirewallTypeScope" }),
);

export type AdminFirewallTypeScope = {
  readonly allFirewallTypesEnabled?: typeof Schema_Boolean.Type;
  readonly firewallTypes?: ReadonlyArray<PolicyFirewallType>;
};

export const CreateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    ruleName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    firewallType: RuleFirewallType,
    ruleType: RuleType,
    ruleDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    configuration: Json.annotate({ expected: "JSON value" }),
    isPublished: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRuleInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly ruleName: typeof Schema_String.Type;
  readonly firewallType: RuleFirewallType;
  readonly ruleType: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration: typeof Json.Type;
  readonly isPublished?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
};

export const CreateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    ruleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    ruleName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    firewallType: RuleFirewallType,
    ruleType: optionalKey(optionalRestJsonMember(RuleType)),
    ruleDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    configuration: Json.annotate({ expected: "JSON value" }),
    status: EntityStatus,
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_6,
    ),
    updateToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    isSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type CreateRuleResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly ruleArn: typeof Schema_String.Type;
  readonly ruleName: typeof Schema_String.Type;
  readonly firewallType: RuleFirewallType;
  readonly ruleType?: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration: typeof Json.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreateRuleSnapshotResponseContent = CreateRuleResponseContent;

export type CreateRuleSnapshotResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly ruleArn: typeof Schema_String.Type;
  readonly ruleName: typeof Schema_String.Type;
  readonly firewallType: RuleFirewallType;
  readonly ruleType?: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration: typeof Json.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetRuleResponseContent = CreateRuleResponseContent;

export type GetRuleResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly ruleArn: typeof Schema_String.Type;
  readonly ruleName: typeof Schema_String.Type;
  readonly firewallType: RuleFirewallType;
  readonly ruleType?: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration: typeof Json.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
    updateToken: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
    ruleType: optionalKey(optionalRestJsonMember(RuleType)),
    ruleDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    isPublished: Schema_Boolean,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }),
);

export type UpdateRuleInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
  readonly updateToken: typeof Schema_String.Type;
  readonly ruleType?: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration?: typeof Json.Type;
  readonly isPublished: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateRuleResponseContent = CreateRuleResponseContent;

export type UpdateRuleResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly ruleArn: typeof Schema_String.Type;
  readonly ruleName: typeof Schema_String.Type;
  readonly firewallType: RuleFirewallType;
  readonly ruleType?: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration: typeof Json.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    ruleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    ruleName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    firewallType: optionalKey(optionalRestJsonMember(RuleFirewallType)),
    ruleType: optionalKey(optionalRestJsonMember(RuleType)),
    status: optionalKey(optionalRestJsonMember(EntityStatus)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = {
  readonly ruleId: typeof Schema_String.Type;
  readonly ruleArn: typeof Schema_String.Type;
  readonly ruleName: typeof Schema_String.Type;
  readonly firewallType?: RuleFirewallType;
  readonly ruleType?: RuleType;
  readonly status?: EntityStatus;
  readonly version?: typeof Schema_String.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const ScopeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    scopeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    scopeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    specializedScopeType: optionalKey(
      optionalRestJsonMember(SpecializedScopeType),
    ),
    status: optionalKey(optionalRestJsonMember(EntityStatus)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ScopeSummary" }),
);

export type ScopeSummary = {
  readonly scopeId: typeof Schema_String.Type;
  readonly scopeArn: typeof Schema_String.Type;
  readonly scopeName?: typeof Schema_String.Type;
  readonly specializedScopeType?: SpecializedScopeType;
  readonly status?: EntityStatus;
  readonly version?: typeof Schema_String.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
    templateDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    associatedRuleList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RuleReference).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    isPublished: Schema_Boolean,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }),
);

export type UpdateTemplateInput = {
  readonly templateIdentifier: typeof Schema_String.Type;
  readonly updateToken: typeof Schema_String.Type;
  readonly templateDescription?: typeof Schema_String.Type;
  readonly associatedRuleList?: ReadonlyArray<RuleReference>;
  readonly isPublished: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    templateName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    templateDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    associatedRuleList: Schema_Array(RuleReference).check(
      isMinLength(1),
      isMaxLength(50),
    ),
    firewallType: TemplateFirewallType,
    isPublished: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateTemplateInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly templateName: typeof Schema_String.Type;
  readonly templateDescription?: typeof Schema_String.Type;
  readonly associatedRuleList: ReadonlyArray<RuleReference>;
  readonly firewallType: TemplateFirewallType;
  readonly isPublished?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
};

export const CreateTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      templateId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      templateArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      templateName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      templateDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      associatedRuleList: Schema_Array(AssociatedRule).check(
        isMinLength(1),
        isMaxLength(50),
      ),
      updateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      firewallType: TemplateFirewallType,
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateTemplateResponseContent = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly templateName: typeof Schema_String.Type;
  readonly templateDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly associatedRuleList: ReadonlyArray<AssociatedRule>;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: TemplateFirewallType;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreateTemplateSnapshotResponseContent =
  CreateTemplateResponseContent;

export type CreateTemplateSnapshotResponseContent = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly templateName: typeof Schema_String.Type;
  readonly templateDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly associatedRuleList: ReadonlyArray<AssociatedRule>;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: TemplateFirewallType;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetTemplateResponseContent = CreateTemplateResponseContent;

export type GetTemplateResponseContent = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly templateName: typeof Schema_String.Type;
  readonly templateDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly associatedRuleList: ReadonlyArray<AssociatedRule>;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: TemplateFirewallType;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateTemplateResponseContent = CreateTemplateResponseContent;

export type UpdateTemplateResponseContent = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly templateName: typeof Schema_String.Type;
  readonly templateDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly associatedRuleList: ReadonlyArray<AssociatedRule>;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: TemplateFirewallType;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GenerateRuleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      prompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2000),
        schemaPattern_9,
      ),
      ruleFirewallType: RuleFirewallType,
      ruleType: RuleType,
      wafConfigDataType: optionalKey(optionalRestJsonMember(WAFConfigDataType)),
      currentConfiguration: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(32768))),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GenerateRuleConfigurationRequest = {
  readonly prompt: typeof Schema_String.Type;
  readonly ruleFirewallType: RuleFirewallType;
  readonly ruleType: RuleType;
  readonly wafConfigDataType?: WAFConfigDataType;
  readonly currentConfiguration?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ListAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      adminAccounts: Schema_Array(AdminAccountSummary).check(isMaxLength(100)),
    }),
  );

export type ListAdminAccountsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly adminAccounts: ReadonlyArray<AdminAccountSummary>;
};

export const ListAggregateResourceSynchronizationStatusesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      synchronizationStatus: optionalKey(
        optionalRestJsonMember(SynchronizationStatus),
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
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListAggregateResourceSynchronizationStatusesInput = {
  readonly synchronizationStatus?: SynchronizationStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListResourceSynchronizationStatusesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deploymentIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1010),
      ),
      synchronizationStatus: optionalKey(
        optionalRestJsonMember(SynchronizationStatus),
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
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListResourceSynchronizationStatusesInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
  readonly synchronizationStatus?: SynchronizationStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDeploymentsInput = /* @__PURE__ */ initializeSchema(() =>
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(EntityStatusFilter)),
  }),
);

export type ListDeploymentsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: EntityStatusFilter;
};

export const ListPoliciesInput = ListDeploymentsInput;

export type ListPoliciesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: EntityStatusFilter;
};

export const ListRulesInput = ListDeploymentsInput;

export type ListRulesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: EntityStatusFilter;
};

export const ListScopesInput = ListDeploymentsInput;

export type ListScopesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: EntityStatusFilter;
};

export const ListProtectedResourceCoveragesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      entityType: optionalKey(optionalRestJsonMember(ServiceResourceType)),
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
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListProtectedResourceCoveragesInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly entityType?: ServiceResourceType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ResourceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    resourceType: ServiceResourceType,
  }).annotate({ identifier: "ResourceAssociation" }),
);

export type ResourceAssociation = {
  readonly arn: typeof Schema_String.Type;
  readonly resourceType: ServiceResourceType;
};

export const ListTemplatesInput = /* @__PURE__ */ initializeSchema(() =>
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
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(EntityStatusFilter)),
    templateOwner: optionalKey(optionalRestJsonMember(TemplateOwner)),
  }),
);

export type ListTemplatesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: EntityStatusFilter;
  readonly templateOwner?: TemplateOwner;
};

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    templateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    templateArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    templateName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    templateOwner: optionalKey(optionalRestJsonMember(TemplateOwner)),
    status: optionalKey(optionalRestJsonMember(EntityStatus)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    firewallType: optionalKey(optionalRestJsonMember(TemplateFirewallType)),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly templateName: typeof Schema_String.Type;
  readonly templateOwner?: TemplateOwner;
  readonly status?: EntityStatus;
  readonly version?: typeof Schema_String.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType?: TemplateFirewallType;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const DeploymentCoverageEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firewallType: PolicyFirewallType,
    policyArns: Schema_Array(
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
    ).check(isMaxLength(100)),
    inScopeResourceTypes: Schema_Array(ScopeResourceType).check(
      isMaxLength(50),
    ),
  }).annotate({ identifier: "DeploymentCoverageEntry" }),
);

export type DeploymentCoverageEntry = {
  readonly firewallType: PolicyFirewallType;
  readonly policyArns: ReadonlyArray<typeof Schema_String.Type>;
  readonly inScopeResourceTypes: ReadonlyArray<ScopeResourceType>;
};

export const ResourceCoverageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1010),
          schemaPattern_5,
        ),
      ),
    ),
    entityType: optionalKey(optionalRestJsonMember(ServiceResourceType)),
    entityArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1010),
          schemaPattern_5,
        ),
      ),
    ),
    resourceOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_8,
        ),
      ),
    ),
    resourceType: optionalKey(optionalRestJsonMember(ScopeResourceType)),
    firewallType: optionalKey(optionalRestJsonMember(PolicyFirewallType)),
    coverageStatus: optionalKey(optionalRestJsonMember(CoverageStatus)),
    deploymentArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1010),
            schemaPattern_5,
          ),
        ).check(
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ResourceCoverageSummary" }),
);

export type ResourceCoverageSummary = {
  readonly resourceArn?: typeof Schema_String.Type;
  readonly entityType?: ServiceResourceType;
  readonly entityArn?: typeof Schema_String.Type;
  readonly resourceOwnerAccountId?: typeof Schema_String.Type;
  readonly resourceType?: ScopeResourceType;
  readonly firewallType?: PolicyFirewallType;
  readonly coverageStatus?: CoverageStatus;
  readonly deploymentArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const WafConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    existingCustomerWebACLResolution: ExistingCustomerWebACLResolution,
    conflictResolution: WAFConflictResolutionOptions,
  }).annotate({ identifier: "WafConfig" }),
);

export type WafConfig = {
  readonly existingCustomerWebACLResolution: ExistingCustomerWebACLResolution;
  readonly conflictResolution: WAFConflictResolutionOptions;
};

export const AccountFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        includeAll: Unit,
      }).annotate({ title: "includeAll" }),
      Struct({
        include: AccountSet,
      }).annotate({ title: "include" }),
      Struct({
        exclude: AccountSet,
      }).annotate({ title: "exclude" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AccountFilter" }),
);

export type AccountFilter =
  | {
      readonly includeAll: Unit;
    }
  | {
      readonly include: AccountSet;
    }
  | {
      readonly exclude: AccountSet;
    };

export const AdminScopeFilterInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        includeAll: Unit,
      }).annotate({ title: "includeAll" }),
      Struct({
        includeOnly: AdminScopeSelectionInput,
      }).annotate({ title: "includeOnly" }),
      Struct({
        excludeOnly: AdminScopeSelectionInput,
      }).annotate({ title: "excludeOnly" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AdminScopeFilterInput" }),
);

export type AdminScopeFilterInput =
  | {
      readonly includeAll: Unit;
    }
  | {
      readonly includeOnly: AdminScopeSelectionInput;
    }
  | {
      readonly excludeOnly: AdminScopeSelectionInput;
    };

export const SubnetConnectivityOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectivityType: SubnetConnectivity,
    scopes: Schema_Array(
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
    ).check(isMaxLength(1)),
  }).annotate({ identifier: "SubnetConnectivityOverride" }),
);

export type SubnetConnectivityOverride = {
  readonly connectivityType: SubnetConnectivity;
  readonly scopes: ReadonlyArray<typeof Schema_String.Type>;
};

export const RemediationIssues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RemediationIssueDetails).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "RemediationIssues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RemediationIssues = Readonly<
  Record<typeof Schema_String.Type, RemediationIssueDetails>
>;

export const AdminScopeSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccountReference).check(isMaxLength(1000)),
      ),
    ),
    organizationalUnits: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OrganizationalUnitReference).check(isMaxLength(1000)),
      ),
    ),
  }).annotate({ identifier: "AdminScopeSelection" }),
);

export type AdminScopeSelection = {
  readonly accounts?: ReadonlyArray<AccountReference>;
  readonly organizationalUnits?: ReadonlyArray<OrganizationalUnitReference>;
};

export const InvalidFirewallReasons = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    incorrectSingleValueConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(isMaxLength(100)),
      ),
    ),
    missingAppendableConfigurationValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(isMaxLength(100)),
      ),
    ),
    unexpectedAppendableConfigurationValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(isMaxLength(100)),
      ),
    ),
    incorrectAppendableConfigurationOrder: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(isMaxLength(100)),
      ),
    ),
    missingMergeableConfigurationValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(isMaxLength(100)),
      ),
    ),
    unexpectedMergeableConfigurationValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "InvalidFirewallReasons" }),
);

export type InvalidFirewallReasons = {
  readonly incorrectSingleValueConfigurations?: ReadonlyArray<ConfigurationIssue>;
  readonly missingAppendableConfigurationValues?: ReadonlyArray<ConfigurationIssue>;
  readonly unexpectedAppendableConfigurationValues?: ReadonlyArray<ConfigurationIssue>;
  readonly incorrectAppendableConfigurationOrder?: ReadonlyArray<ConfigurationIssue>;
  readonly missingMergeableConfigurationValues?: ReadonlyArray<ConfigurationIssue>;
  readonly unexpectedMergeableConfigurationValues?: ReadonlyArray<ConfigurationIssue>;
};

export const InvalidResourcesByType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(InvalidResourceIssue).check(isMaxLength(100)),
  ).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "InvalidResourcesByType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InvalidResourcesByType = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<InvalidResourceIssue>>
>;

export const AlbConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scheme: optionalKey(optionalRestJsonMember(Scheme)),
    ipAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
  }).annotate({ identifier: "AlbConfiguration" }),
);

export type AlbConfiguration = {
  readonly scheme?: Scheme;
  readonly ipAddressType?: IpAddressType;
};

export const ListDeploymentSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(DeploymentSummary).check(isMaxLength(100)),
    }),
  );

export type ListDeploymentSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<DeploymentSummary>;
};

export const ListDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      deployments: Schema_Array(DeploymentSummary).check(isMaxLength(100)),
    }),
);

export type ListDeploymentsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly deployments: ReadonlyArray<DeploymentSummary>;
};

export const ListPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      policies: Schema_Array(PolicySummary).check(isMaxLength(100)),
    }),
);

export type ListPoliciesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly policies: ReadonlyArray<PolicySummary>;
};

export const ListPolicySnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(PolicySummary).check(isMaxLength(100)),
    }),
  );

export type ListPolicySnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<PolicySummary>;
};

export const ListRuleSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(RuleSummary).check(isMaxLength(100)),
    }),
  );

export type ListRuleSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<RuleSummary>;
};

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
    rules: Schema_Array(RuleSummary).check(isMaxLength(100)),
  }),
);

export type ListRulesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly rules: ReadonlyArray<RuleSummary>;
};

export const ListScopeSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(ScopeSummary).check(isMaxLength(100)),
    }),
  );

export type ListScopeSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<ScopeSummary>;
};

export const ListScopesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
    scopes: Schema_Array(ScopeSummary).check(isMaxLength(100)),
  }),
);

export type ListScopesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly scopes: ReadonlyArray<ScopeSummary>;
};

export const ListResourceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      resourceAssociations: Schema_Array(ResourceAssociation).check(
        isMaxLength(100),
      ),
    }),
  );

export type ListResourceAssociationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly resourceAssociations: ReadonlyArray<ResourceAssociation>;
};

export const ListTemplateSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(TemplateSummary).check(isMaxLength(100)),
    }),
  );

export type ListTemplateSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<TemplateSummary>;
};

export const ListTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      templates: Schema_Array(TemplateSummary).check(isMaxLength(100)),
    }),
);

export type ListTemplatesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly templates: ReadonlyArray<TemplateSummary>;
};

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      deploymentArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      deploymentDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      deploymentConfiguration: optionalKey(
        optionalRestJsonMember(DeploymentConfiguration),
      ),
      associatedPolicyList: Schema_Array(AssociatedPolicy).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      associatedScopeList: Schema_Array(AssociatedScope).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      deploymentCoverage: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentCoverageEntry).check(isMaxLength(10)),
        ),
      ),
      warnings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentWarningEntry).check(isMaxLength(100)),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateDeploymentResponseContent = {
  readonly deploymentId: typeof Schema_String.Type;
  readonly deploymentArn: typeof Schema_String.Type;
  readonly deploymentName: typeof Schema_String.Type;
  readonly deploymentDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly associatedPolicyList: ReadonlyArray<AssociatedPolicy>;
  readonly associatedScopeList: ReadonlyArray<AssociatedScope>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly deploymentCoverage?: ReadonlyArray<DeploymentCoverageEntry>;
  readonly warnings?: ReadonlyArray<DeploymentWarningEntry>;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deploymentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      deploymentArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      deploymentDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      deploymentConfiguration: optionalKey(
        optionalRestJsonMember(DeploymentConfiguration),
      ),
      associatedPolicyList: Schema_Array(AssociatedPolicy).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      associatedScopeList: Schema_Array(AssociatedScope).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      deploymentCoverage: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentCoverageEntry).check(isMaxLength(10)),
        ),
      ),
      warnings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentWarningEntry).check(isMaxLength(100)),
        ),
      ),
    }),
);

export type GetDeploymentResponseContent = {
  readonly deploymentId: typeof Schema_String.Type;
  readonly deploymentArn: typeof Schema_String.Type;
  readonly deploymentName: typeof Schema_String.Type;
  readonly deploymentDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly associatedPolicyList: ReadonlyArray<AssociatedPolicy>;
  readonly associatedScopeList: ReadonlyArray<AssociatedScope>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly deploymentCoverage?: ReadonlyArray<DeploymentCoverageEntry>;
  readonly warnings?: ReadonlyArray<DeploymentWarningEntry>;
};

export const UpdateDeploymentResponseContent = CreateDeploymentResponseContent;

export type UpdateDeploymentResponseContent = {
  readonly deploymentId: typeof Schema_String.Type;
  readonly deploymentArn: typeof Schema_String.Type;
  readonly deploymentName: typeof Schema_String.Type;
  readonly deploymentDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly deploymentConfiguration?: DeploymentConfiguration;
  readonly associatedPolicyList: ReadonlyArray<AssociatedPolicy>;
  readonly associatedScopeList: ReadonlyArray<AssociatedScope>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly deploymentCoverage?: ReadonlyArray<DeploymentCoverageEntry>;
  readonly warnings?: ReadonlyArray<DeploymentWarningEntry>;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const ListEntityCoveragesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      resourceCoverages: Schema_Array(ResourceCoverageSummary).check(
        isMaxLength(100),
      ),
    }),
  );

export type ListEntityCoveragesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly resourceCoverages: ReadonlyArray<ResourceCoverageSummary>;
};

export const ListProtectedResourceCoveragesResponseContent =
  ListEntityCoveragesResponseContent;

export type ListProtectedResourceCoveragesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly resourceCoverages: ReadonlyArray<ResourceCoverageSummary>;
};

export const AdminScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeFilter: optionalKey(optionalRestJsonMember(AdminScopeFilterInput)),
    firewallTypeScope: optionalKey(
      optionalRestJsonMember(AdminFirewallTypeScope),
    ),
  }).annotate({ identifier: "AdminScopeInput" }),
);

export type AdminScopeInput = {
  readonly scopeFilter?: AdminScopeFilterInput;
  readonly firewallTypeScope?: AdminFirewallTypeScope;
};

export const IgwFirewallConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultSubnetConnectivity: optionalKey(
      optionalRestJsonMember(DefaultSubnetConnectivity),
    ),
    subnetConnectivityOverrides: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SubnetConnectivityOverride).check(isMaxLength(4)),
      ),
    ),
  }).annotate({ identifier: "IgwFirewallConfig" }),
);

export type IgwFirewallConfig = {
  readonly defaultSubnetConnectivity?: DefaultSubnetConnectivity;
  readonly subnetConnectivityOverrides?: ReadonlyArray<SubnetConnectivityOverride>;
};

export const RemediationIssuesView = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        issues: RemediationIssues,
      }).annotate({ title: "issues" }),
      Struct({
        notVisible: NotVisibleMarker,
      }).annotate({ title: "notVisible" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RemediationIssuesView" }),
);

export type RemediationIssuesView =
  | {
      readonly issues: RemediationIssues;
    }
  | {
      readonly notVisible: NotVisibleMarker;
    };

export const AdminScopeFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        includeAll: Unit,
      }).annotate({ title: "includeAll" }),
      Struct({
        includeOnly: AdminScopeSelection,
      }).annotate({ title: "includeOnly" }),
      Struct({
        excludeOnly: AdminScopeSelection,
      }).annotate({ title: "excludeOnly" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AdminScopeFilter" }),
);

export type AdminScopeFilter =
  | {
      readonly includeAll: Unit;
    }
  | {
      readonly includeOnly: AdminScopeSelection;
    }
  | {
      readonly excludeOnly: AdminScopeSelection;
    };

export const FirewallSyncReason = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        missingFirewall: Schema_String,
      }).annotate({ title: "missingFirewall" }),
      Struct({
        invalidFirewall: InvalidFirewallReasons,
      }).annotate({ title: "invalidFirewall" }),
      Struct({
        invalidResource: InvalidResourcesByType,
      }).annotate({ title: "invalidResource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FirewallSyncReason" }),
);

export type FirewallSyncReason =
  | {
      readonly missingFirewall: typeof Schema_String.Type;
    }
  | {
      readonly invalidFirewall: InvalidFirewallReasons;
    }
  | {
      readonly invalidResource: InvalidResourcesByType;
    };

export const ResourceCriteria = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        tags: StringMap,
      }).annotate({ title: "tags" }),
      Struct({
        albConfig: AlbConfiguration,
      }).annotate({ title: "albConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceCriteria" }),
);

export type ResourceCriteria =
  | {
      readonly tags: StringMap;
    }
  | {
      readonly albConfig: AlbConfiguration;
    };

export const PutAdminAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_8,
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    adminScope: optionalKey(optionalRestJsonMember(AdminScopeInput)),
  }),
);

export type PutAdminAccountRequest = {
  readonly accountId: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly adminScope?: AdminScopeInput;
};

export const PolicyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    remediationEnabled: Schema_Boolean.annotate({ default: false }),
    resourcesCleanUp: Schema_Boolean.annotate({ default: false }),
    wafConfig: optionalKey(optionalRestJsonMember(WafConfig)),
    igwFirewallConfig: optionalKey(optionalRestJsonMember(IgwFirewallConfig)),
  }).annotate({ identifier: "PolicyConfiguration" }),
);

export type PolicyConfiguration = {
  readonly remediationEnabled: typeof Schema_Boolean.Type;
  readonly resourcesCleanUp: typeof Schema_Boolean.Type;
  readonly wafConfig?: WafConfig;
  readonly igwFirewallConfig?: IgwFirewallConfig;
};

export const AdminScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeFilter: optionalKey(optionalRestJsonMember(AdminScopeFilter)),
    firewallTypeScope: optionalKey(
      optionalRestJsonMember(AdminFirewallTypeScope),
    ),
  }).annotate({ identifier: "AdminScope" }),
);

export type AdminScope = {
  readonly scopeFilter?: AdminScopeFilter;
  readonly firewallTypeScope?: AdminFirewallTypeScope;
};

export const OutOfSyncReasons = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FirewallSyncReason).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "OutOfSyncReasons",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OutOfSyncReasons = Readonly<
  Record<typeof Schema_String.Type, FirewallSyncReason>
>;

export const ResourceLogicalExpression: Codec<ResourceLogicalExpression> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          criteria: ResourceCriteria,
        }).annotate({ title: "criteria" }),
        Struct({
          and: Schema_Array(
            suspend(
              (): Codec<ResourceLogicalExpression> => ResourceLogicalExpression,
            ),
          ).check(isMaxLength(20)),
        }).annotate({ title: "and" }),
        Struct({
          or: Schema_Array(
            suspend(
              (): Codec<ResourceLogicalExpression> => ResourceLogicalExpression,
            ),
          ).check(isMaxLength(20)),
        }).annotate({ title: "or" }),
        Struct({
          not: suspend(
            (): Codec<ResourceLogicalExpression> => ResourceLogicalExpression,
          ),
        }).annotate({ title: "not" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ResourceLogicalExpression" }),
  );

export type ResourceLogicalExpression =
  | {
      readonly criteria: ResourceCriteria;
    }
  | {
      readonly and: ReadonlyArray<ResourceLogicalExpression>;
    }
  | {
      readonly or: ReadonlyArray<ResourceLogicalExpression>;
    }
  | {
      readonly not: ResourceLogicalExpression;
    };

export const CreatePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    policyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    policyDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    associatedTemplateAndRuleList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateOrRuleReference).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    firewallType: PolicyFirewallType,
    policyConfiguration: PolicyConfiguration,
    isPublished: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePolicyInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly policyName: typeof Schema_String.Type;
  readonly policyDescription?: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly associatedTemplateAndRuleList?: ReadonlyArray<TemplateOrRuleReference>;
  readonly firewallType: PolicyFirewallType;
  readonly policyConfiguration: PolicyConfiguration;
  readonly isPublished?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
};

export const CreatePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      policyArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      policyName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      policyDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      priority: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      associatedTemplateAndRuleList: Schema_Array(
        AssociatedTemplateOrRule,
      ).check(isMinLength(0), isMaxLength(100)),
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      firewallType: PolicyFirewallType,
      policyConfiguration: optionalKey(
        optionalRestJsonMember(PolicyConfiguration),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreatePolicyResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly policyName: typeof Schema_String.Type;
  readonly policyDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly priority: typeof Schema_Number.Type;
  readonly associatedTemplateAndRuleList: ReadonlyArray<AssociatedTemplateOrRule>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: PolicyFirewallType;
  readonly policyConfiguration?: PolicyConfiguration;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreatePolicySnapshotResponseContent = CreatePolicyResponseContent;

export type CreatePolicySnapshotResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly policyName: typeof Schema_String.Type;
  readonly policyDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly priority: typeof Schema_Number.Type;
  readonly associatedTemplateAndRuleList: ReadonlyArray<AssociatedTemplateOrRule>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: PolicyFirewallType;
  readonly policyConfiguration?: PolicyConfiguration;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetPolicyResponseContent = CreatePolicyResponseContent;

export type GetPolicyResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly policyName: typeof Schema_String.Type;
  readonly policyDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly priority: typeof Schema_Number.Type;
  readonly associatedTemplateAndRuleList: ReadonlyArray<AssociatedTemplateOrRule>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: PolicyFirewallType;
  readonly policyConfiguration?: PolicyConfiguration;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdatePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
    policyDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    associatedTemplateAndRuleList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateOrRuleReference).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    policyConfiguration: optionalKey(
      optionalRestJsonMember(PolicyConfiguration),
    ),
    isPublished: Schema_Boolean,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }),
);

export type UpdatePolicyInput = {
  readonly policyIdentifier: typeof Schema_String.Type;
  readonly updateToken: typeof Schema_String.Type;
  readonly policyDescription?: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly associatedTemplateAndRuleList?: ReadonlyArray<TemplateOrRuleReference>;
  readonly policyConfiguration?: PolicyConfiguration;
  readonly isPublished: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdatePolicyResponseContent = CreatePolicyResponseContent;

export type UpdatePolicyResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly policyName: typeof Schema_String.Type;
  readonly policyDescription?: typeof Schema_String.Type;
  readonly status: EntityStatus;
  readonly priority: typeof Schema_Number.Type;
  readonly associatedTemplateAndRuleList: ReadonlyArray<AssociatedTemplateOrRule>;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType: PolicyFirewallType;
  readonly policyConfiguration?: PolicyConfiguration;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const AdminAccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adminAccount: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_8,
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    adminScope: optionalKey(optionalRestJsonMember(AdminScope)),
    status: optionalKey(optionalRestJsonMember(AdminAccountStatus)),
  }).annotate({ identifier: "AdminAccountDetails" }),
);

export type AdminAccountDetails = {
  readonly adminAccount: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly adminScope?: AdminScope;
  readonly status?: AdminAccountStatus;
};

export const OutOfSyncReasonsView = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        reasons: OutOfSyncReasons,
      }).annotate({ title: "reasons" }),
      Struct({
        notVisible: NotVisibleMarker,
      }).annotate({ title: "notVisible" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutOfSyncReasonsView" }),
);

export type OutOfSyncReasonsView =
  | {
      readonly reasons: OutOfSyncReasons;
    }
  | {
      readonly notVisible: NotVisibleMarker;
    };

export const ResourceSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    explicitArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1010),
            schemaPattern_5,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
    expression: optionalKey(optionalRestJsonMember(ResourceLogicalExpression)),
  }).annotate({ identifier: "ResourceSet" }),
);

export type ResourceSet = {
  readonly explicitArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly expression?: ResourceLogicalExpression;
};

export const GetAdminAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      adminAccountDetails: optionalKey(
        optionalRestJsonMember(AdminAccountDetails),
      ),
    }),
);

export type GetAdminAccountResponseContent = {
  readonly adminAccountDetails?: AdminAccountDetails;
};

export const PutAdminAccountResponseContent = GetAdminAccountResponseContent;

export type PutAdminAccountResponseContent = {
  readonly adminAccountDetails?: AdminAccountDetails;
};

export const ResourceSynchronizationStatusSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      synchronizationStatus: SynchronizationStatus,
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_8,
      ),
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1010),
            schemaPattern_5,
          ),
        ),
      ),
      resourceType: optionalKey(optionalRestJsonMember(ResourceType)),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      outOfSyncReasons: optionalKey(
        optionalRestJsonMember(OutOfSyncReasonsView),
      ),
      remediationIssues: optionalKey(
        optionalRestJsonMember(RemediationIssuesView),
      ),
      evaluatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ResourceSynchronizationStatusSummary" }),
  );

export type ResourceSynchronizationStatusSummary = {
  readonly synchronizationStatus: SynchronizationStatus;
  readonly accountId: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
  readonly deploymentArn?: typeof Schema_String.Type;
  readonly resourceType?: ResourceType;
  readonly updatedAt: typeof Schema_String.Type;
  readonly outOfSyncReasons?: OutOfSyncReasonsView;
  readonly remediationIssues?: RemediationIssuesView;
  readonly evaluatedAt?: typeof Schema_String.Type;
};

export const ResourceScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includeAll: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    include: optionalKey(optionalRestJsonMember(ResourceSet)),
    exclude: optionalKey(optionalRestJsonMember(ResourceSet)),
  }).annotate({ identifier: "ResourceScope" }),
);

export type ResourceScope = {
  readonly includeAll?: typeof Schema_Boolean.Type;
  readonly include?: ResourceSet;
  readonly exclude?: ResourceSet;
};

export const ListAggregateResourceSynchronizationStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      resourceSynchronizationStatuses: Schema_Array(
        ResourceSynchronizationStatusSummary,
      ).check(isMaxLength(100)),
    }),
  );

export type ListAggregateResourceSynchronizationStatusesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly resourceSynchronizationStatuses: ReadonlyArray<ResourceSynchronizationStatusSummary>;
};

export const ListResourceSynchronizationStatusesResponseContent =
  ListAggregateResourceSynchronizationStatusesResponseContent;

export type ListResourceSynchronizationStatusesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly resourceSynchronizationStatuses: ReadonlyArray<ResourceSynchronizationStatusSummary>;
};

export const ResourceScopeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ResourceScope).check(
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "ResourceScopeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceScopeMap = Readonly<
  Record<typeof Schema_String.Type, ResourceScope>
>;

export const ScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountFilter: optionalKey(optionalRestJsonMember(AccountFilter)),
    resourceScopes: ResourceScopeMap,
  }).annotate({ identifier: "ScopeConfiguration" }),
);

export type ScopeConfiguration = {
  readonly accountFilter?: AccountFilter;
  readonly resourceScopes: ResourceScopeMap;
};

export const CreateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    scopeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    scopeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    scopeConfiguration: ScopeConfiguration,
    specializedScopeType: optionalKey(
      optionalRestJsonMember(SpecializedScopeType),
    ),
    isPublished: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly scopeName: typeof Schema_String.Type;
  readonly scopeDescription?: typeof Schema_String.Type;
  readonly scopeConfiguration: ScopeConfiguration;
  readonly specializedScopeType?: SpecializedScopeType;
  readonly isPublished?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
};

export const CreateScopeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    scopeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    scopeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    scopeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    scopeConfiguration: optionalKey(optionalRestJsonMember(ScopeConfiguration)),
    specializedScopeType: optionalKey(
      optionalRestJsonMember(SpecializedScopeType),
    ),
    status: EntityStatus,
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_6,
    ),
    updateToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    isSnapshot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    hasPublishedVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type CreateScopeResponseContent = {
  readonly scopeId: typeof Schema_String.Type;
  readonly scopeArn: typeof Schema_String.Type;
  readonly scopeName: typeof Schema_String.Type;
  readonly scopeDescription?: typeof Schema_String.Type;
  readonly scopeConfiguration?: ScopeConfiguration;
  readonly specializedScopeType?: SpecializedScopeType;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreateScopeSnapshotResponseContent = CreateScopeResponseContent;

export type CreateScopeSnapshotResponseContent = {
  readonly scopeId: typeof Schema_String.Type;
  readonly scopeArn: typeof Schema_String.Type;
  readonly scopeName: typeof Schema_String.Type;
  readonly scopeDescription?: typeof Schema_String.Type;
  readonly scopeConfiguration?: ScopeConfiguration;
  readonly specializedScopeType?: SpecializedScopeType;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GetScopeResponseContent = CreateScopeResponseContent;

export type GetScopeResponseContent = {
  readonly scopeId: typeof Schema_String.Type;
  readonly scopeArn: typeof Schema_String.Type;
  readonly scopeName: typeof Schema_String.Type;
  readonly scopeDescription?: typeof Schema_String.Type;
  readonly scopeConfiguration?: ScopeConfiguration;
  readonly specializedScopeType?: SpecializedScopeType;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1010)),
    updateToken: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
    scopeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    scopeConfiguration: optionalKey(optionalRestJsonMember(ScopeConfiguration)),
    isPublished: Schema_Boolean,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }),
);

export type UpdateScopeInput = {
  readonly scopeIdentifier: typeof Schema_String.Type;
  readonly updateToken: typeof Schema_String.Type;
  readonly scopeDescription?: typeof Schema_String.Type;
  readonly scopeConfiguration?: ScopeConfiguration;
  readonly isPublished: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateScopeResponseContent = CreateScopeResponseContent;

export type UpdateScopeResponseContent = {
  readonly scopeId: typeof Schema_String.Type;
  readonly scopeArn: typeof Schema_String.Type;
  readonly scopeName: typeof Schema_String.Type;
  readonly scopeDescription?: typeof Schema_String.Type;
  readonly scopeConfiguration?: ScopeConfiguration;
  readonly specializedScopeType?: SpecializedScopeType;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};
