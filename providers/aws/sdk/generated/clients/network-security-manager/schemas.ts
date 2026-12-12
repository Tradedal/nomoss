// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+\\-@]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{1,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[1-9][0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?:[0-9]{12})$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9.,?!@&:;()'\"\\s\\-\\/\\n_=<>+*#\\[\\]{}]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z:/+=_-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$", "u"),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      message: Schema_String,
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      message: Schema_String,
      retryAfterSeconds: Schema_optionalKey(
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
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_8,
    ),
  }),
);

export type DeleteAdminAccountRequest = {
  readonly accountId: typeof Schema_String.Type;
};

export const DeleteDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
  }),
);

export type DeleteDeploymentInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
};

export const DeletePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
  }),
);

export type DeletePolicyInput = {
  readonly policyIdentifier: typeof Schema_String.Type;
};

export const DeleteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
  }),
);

export type DeleteRuleInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
};

export const DeleteScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
  }),
);

export type DeleteScopeInput = {
  readonly scopeIdentifier: typeof Schema_String.Type;
};

export const DeleteTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
  }),
);

export type DeleteTemplateInput = {
  readonly templateIdentifier: typeof Schema_String.Type;
};

export const GenerateRuleConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: Schema_String.check(Schema_isMaxCodePoints(32768)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
    Schema_Struct({
      deploymentIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1010),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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

export const ListPolicySnapshotsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
    Schema_Struct({
      resourceIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1010),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
  Schema_Struct({
    ruleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
  Schema_Struct({
    scopeIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListTemplateSnapshotsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).check(Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeploymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableCrossAccountVisibility: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DeploymentConfiguration" }),
);

export type DeploymentConfiguration = {
  readonly enableCrossAccountVisibility: typeof Schema_Boolean.Type;
};

export const PolicyReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
  }).annotate({ identifier: "PolicyReference" }),
);

export type PolicyReference = {
  readonly policyIdentifier: typeof Schema_String.Type;
};

export const ScopeReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
  }).annotate({ identifier: "ScopeReference" }),
);

export type ScopeReference = {
  readonly scopeIdentifier: typeof Schema_String.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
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
  Schema_Struct({
    policyArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "AssociatedPolicy" }),
);

export type AssociatedPolicy = {
  readonly policyArn: typeof Schema_String.Type;
};

export const AssociatedScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "AssociatedScope" }),
);

export type AssociatedScope = {
  readonly scopeArn: typeof Schema_String.Type;
};

export const DeploymentWarningEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_String,
    policyArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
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
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const TemplateOrRuleReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        templateIdentifier: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1010),
        ),
      }).annotate({ title: "templateIdentifier" }),
      Schema_Struct({
        ruleIdentifier: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1010),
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
  Schema_Union(
    [
      Schema_Struct({
        templateArn: Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(1010),
          schemaPattern_5,
        ),
      }).annotate({ title: "templateArn" }),
      Schema_Struct({
        ruleArn: Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(1010),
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

export const RuleReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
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
  Schema_Struct({
    ruleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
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
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_8,
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    email: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(256),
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

export const ServiceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceResourceType" }),
);

export type ServiceResourceType = typeof Schema_String.Type;

export const ExistingCustomerWebACLResolution =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ExistingCustomerWebACLResolution" }),
  );

export type ExistingCustomerWebACLResolution = typeof Schema_String.Type;

export const WAFConflictResolutionOptions = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "WAFConflictResolutionOptions" }),
);

export type WAFConflictResolutionOptions = typeof Schema_String.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const AccountSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_8,
          ),
        ).check(Schema_isMaxLength(1000)),
      ),
    ),
    organizationalUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(68))).check(
          Schema_isMaxLength(1000),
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
  Schema_Struct({
    reason: Schema_String,
  }).annotate({ identifier: "NotVisibleMarker" }),
);

export type NotVisibleMarker = {
  readonly reason: typeof Schema_String.Type;
};

export const AdminScopeSelectionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_8,
          ),
        ).check(Schema_isMaxLength(1000)),
      ),
    ),
    organizationalUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(16),
            Schema_isMaxCodePoints(68),
            schemaPattern_12,
          ),
        ).check(Schema_isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "AdminScopeSelectionInput" }),
);

export type AdminScopeSelectionInput = {
  readonly accounts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly organizationalUnits?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RemediationIssueDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    issueType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    correctiveAction: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RemediationIssueDetails" }),
);

export type RemediationIssueDetails = {
  readonly issueType?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
  readonly correctiveAction?: typeof Schema_String.Type;
};

export const AccountReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    email: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(6),
          Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      ouId: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(68),
        schemaPattern_12,
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "OrganizationalUnitReference" }),
);

export type OrganizationalUnitReference = {
  readonly ouId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const ConfigurationIssue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    expectedValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    actualValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConfigurationIssue" }),
);

export type ConfigurationIssue = {
  readonly configurationName?: typeof Schema_String.Type;
  readonly expectedValue?: typeof Schema_String.Type;
  readonly actualValue?: typeof Schema_String.Type;
};

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
    deploymentIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_7,
    ),
    deploymentDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    deploymentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DeploymentConfiguration),
    ),
    associatedPolicyList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PolicyReference).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    associatedScopeList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ScopeReference).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    isPublished: Schema_Boolean,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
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
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    deploymentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    deploymentDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    deploymentConfiguration: DeploymentConfiguration,
    associatedPolicyList: Schema_Array(PolicyReference).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    associatedScopeList: Schema_Array(ScopeReference).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    isPublished: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
    Schema_Struct({
      deploymentIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1010),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDeploymentSnapshotInput = {
  readonly deploymentIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreatePolicySnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePolicySnapshotInput = {
  readonly policyIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateRuleSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRuleSnapshotInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateScopeSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeSnapshotInput = {
  readonly scopeIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateTemplateSnapshotInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1010),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateTemplateSnapshotInput = {
  readonly templateIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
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
  Schema_Struct({
    deploymentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    deploymentArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    deploymentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(EntityStatus)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    updatedAt: Schema_optionalKey(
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

export const ScopeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    scopeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    scopeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(EntityStatus)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ScopeSummary" }),
);

export type ScopeSummary = {
  readonly scopeId: typeof Schema_String.Type;
  readonly scopeArn: typeof Schema_String.Type;
  readonly scopeName?: typeof Schema_String.Type;
  readonly status?: EntityStatus;
  readonly version?: typeof Schema_String.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreateDeploymentSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deploymentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      deploymentArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      deploymentDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      deploymentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DeploymentConfiguration),
      ),
      associatedPolicyList: Schema_Array(AssociatedPolicy).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      associatedScopeList: Schema_Array(AssociatedScope).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      updatedAt: Schema_optionalKey(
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
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationExceptionField).check(Schema_isMaxLength(100)),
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
  Schema_Struct({
    policyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    policyArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(EntityStatus)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    firewallType: Schema_optionalKey(
      optionalRestJsonMember(PolicyFirewallType),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    updatedAt: Schema_optionalKey(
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
  Schema_Struct({
    allFirewallTypesEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    firewallTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PolicyFirewallType).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "AdminFirewallTypeScope" }),
);

export type AdminFirewallTypeScope = {
  readonly allFirewallTypesEnabled?: typeof Schema_Boolean.Type;
  readonly firewallTypes?: ReadonlyArray<PolicyFirewallType>;
};

export const CreateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    firewallType: RuleFirewallType,
    ruleType: RuleType,
    ruleDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    configuration: Schema_Json.annotate({ expected: "JSON value" }),
    isPublished: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRuleInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly ruleName: typeof Schema_String.Type;
  readonly firewallType: RuleFirewallType;
  readonly ruleType: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration: typeof Schema_Json.Type;
  readonly isPublished?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
};

export const CreateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    ruleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    firewallType: RuleFirewallType,
    ruleType: Schema_optionalKey(optionalRestJsonMember(RuleType)),
    ruleDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    configuration: Schema_Json.annotate({ expected: "JSON value" }),
    status: EntityStatus,
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
    updateToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    isSnapshot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    hasPublishedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    updatedAt: Schema_optionalKey(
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
  readonly configuration: typeof Schema_Json.Type;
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
  readonly configuration: typeof Schema_Json.Type;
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
  readonly configuration: typeof Schema_Json.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_7,
    ),
    ruleType: Schema_optionalKey(optionalRestJsonMember(RuleType)),
    ruleDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    isPublished: Schema_Boolean,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type UpdateRuleInput = {
  readonly ruleIdentifier: typeof Schema_String.Type;
  readonly updateToken: typeof Schema_String.Type;
  readonly ruleType?: RuleType;
  readonly ruleDescription?: typeof Schema_String.Type;
  readonly configuration?: typeof Schema_Json.Type;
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
  readonly configuration: typeof Schema_Json.Type;
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    ruleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    firewallType: Schema_optionalKey(optionalRestJsonMember(RuleFirewallType)),
    ruleType: Schema_optionalKey(optionalRestJsonMember(RuleType)),
    status: Schema_optionalKey(optionalRestJsonMember(EntityStatus)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    updatedAt: Schema_optionalKey(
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

export const UpdateTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_7,
    ),
    templateDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    associatedRuleList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RuleReference).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    isPublished: Schema_Boolean,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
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
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    templateName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    templateDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    associatedRuleList: Schema_Array(RuleReference).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
    firewallType: TemplateFirewallType,
    isPublished: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    templateArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    templateName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    status: Schema_optionalKey(optionalRestJsonMember(EntityStatus)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_6,
        ),
      ),
    ),
    hasPublishedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    firewallType: Schema_optionalKey(
      optionalRestJsonMember(TemplateFirewallType),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = {
  readonly templateId: typeof Schema_String.Type;
  readonly templateArn: typeof Schema_String.Type;
  readonly templateName: typeof Schema_String.Type;
  readonly status?: EntityStatus;
  readonly version?: typeof Schema_String.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly firewallType?: TemplateFirewallType;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreateTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      templateArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      templateDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      associatedRuleList: Schema_Array(AssociatedRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
      updateToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      firewallType: TemplateFirewallType,
      updatedAt: Schema_optionalKey(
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
    Schema_Struct({
      prompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2000),
        schemaPattern_9,
      ),
      ruleFirewallType: RuleFirewallType,
      ruleType: RuleType,
      wafConfigDataType: Schema_optionalKey(
        optionalRestJsonMember(WAFConfigDataType),
      ),
      currentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(32768)),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      adminAccounts: Schema_Array(AdminAccountSummary).check(
        Schema_isMaxLength(100),
      ),
    }),
  );

export type ListAdminAccountsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly adminAccounts: ReadonlyArray<AdminAccountSummary>;
};

export const ListAggregateResourceSynchronizationStatusesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      synchronizationStatus: Schema_optionalKey(
        optionalRestJsonMember(SynchronizationStatus),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
    Schema_Struct({
      deploymentIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1010),
      ),
      synchronizationStatus: Schema_optionalKey(
        optionalRestJsonMember(SynchronizationStatus),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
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
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(EntityStatusFilter)),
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

export const ListTemplatesInput = ListDeploymentsInput;

export type ListTemplatesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: EntityStatusFilter;
};

export const DeploymentCoverageEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    firewallType: PolicyFirewallType,
    policyArns: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1010),
        schemaPattern_5,
      ),
    ).check(Schema_isMaxLength(100)),
    inScopeResourceTypes: Schema_Array(ScopeResourceType).check(
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "DeploymentCoverageEntry" }),
);

export type DeploymentCoverageEntry = {
  readonly firewallType: PolicyFirewallType;
  readonly policyArns: ReadonlyArray<typeof Schema_String.Type>;
  readonly inScopeResourceTypes: ReadonlyArray<ScopeResourceType>;
};

export const ResourceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    resourceType: ServiceResourceType,
  }).annotate({ identifier: "ResourceAssociation" }),
);

export type ResourceAssociation = {
  readonly arn: typeof Schema_String.Type;
  readonly resourceType: ServiceResourceType;
};

export const WafConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    existingCustomerWebACLResolution: ExistingCustomerWebACLResolution,
    conflictResolution: WAFConflictResolutionOptions,
  }).annotate({ identifier: "WafConfig" }),
);

export type WafConfig = {
  readonly existingCustomerWebACLResolution: ExistingCustomerWebACLResolution;
  readonly conflictResolution: WAFConflictResolutionOptions;
};

export const AccountFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        includeAll: Unit,
      }).annotate({ title: "includeAll" }),
      Schema_Struct({
        include: AccountSet,
      }).annotate({ title: "include" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        includeAll: Unit,
      }).annotate({ title: "includeAll" }),
      Schema_Struct({
        includeOnly: AdminScopeSelectionInput,
      }).annotate({ title: "includeOnly" }),
      Schema_Struct({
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

export const RemediationIssues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RemediationIssueDetails).check(
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RemediationIssues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RemediationIssues = Readonly<
  Record<typeof Schema_String.Type, RemediationIssueDetails>
>;

export const AdminScopeSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccountReference).check(Schema_isMaxLength(1000)),
      ),
    ),
    organizationalUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OrganizationalUnitReference).check(
          Schema_isMaxLength(1000),
        ),
      ),
    ),
  }).annotate({ identifier: "AdminScopeSelection" }),
);

export type AdminScopeSelection = {
  readonly accounts?: ReadonlyArray<AccountReference>;
  readonly organizationalUnits?: ReadonlyArray<OrganizationalUnitReference>;
};

export const InvalidFirewallReasons = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    incorrectSingleValueConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(Schema_isMaxLength(100)),
      ),
    ),
    missingAppendableConfigurationValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(Schema_isMaxLength(100)),
      ),
    ),
    unexpectedAppendableConfigurationValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(Schema_isMaxLength(100)),
      ),
    ),
    incorrectAppendableConfigurationOrder: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(Schema_isMaxLength(100)),
      ),
    ),
    missingMergeableConfigurationValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(Schema_isMaxLength(100)),
      ),
    ),
    unexpectedMergeableConfigurationValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurationIssue).check(Schema_isMaxLength(100)),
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

export const AlbConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheme: Schema_optionalKey(optionalRestJsonMember(Scheme)),
    ipAddressType: Schema_optionalKey(optionalRestJsonMember(IpAddressType)),
  }).annotate({ identifier: "AlbConfiguration" }),
);

export type AlbConfiguration = {
  readonly scheme?: Scheme;
  readonly ipAddressType?: IpAddressType;
};

export const ListDeploymentSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(DeploymentSummary).check(Schema_isMaxLength(100)),
    }),
  );

export type ListDeploymentSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<DeploymentSummary>;
};

export const ListDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      deployments: Schema_Array(DeploymentSummary).check(
        Schema_isMaxLength(100),
      ),
    }),
);

export type ListDeploymentsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly deployments: ReadonlyArray<DeploymentSummary>;
};

export const ListScopeSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(ScopeSummary).check(Schema_isMaxLength(100)),
    }),
  );

export type ListScopeSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<ScopeSummary>;
};

export const ListScopesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
    scopes: Schema_Array(ScopeSummary).check(Schema_isMaxLength(100)),
  }),
);

export type ListScopesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly scopes: ReadonlyArray<ScopeSummary>;
};

export const ListPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      policies: Schema_Array(PolicySummary).check(Schema_isMaxLength(100)),
    }),
);

export type ListPoliciesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly policies: ReadonlyArray<PolicySummary>;
};

export const ListPolicySnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(PolicySummary).check(Schema_isMaxLength(100)),
    }),
  );

export type ListPolicySnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<PolicySummary>;
};

export const ListRuleSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(RuleSummary).check(Schema_isMaxLength(100)),
    }),
  );

export type ListRuleSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<RuleSummary>;
};

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_10,
        ),
      ),
    ),
    rules: Schema_Array(RuleSummary).check(Schema_isMaxLength(100)),
  }),
);

export type ListRulesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly rules: ReadonlyArray<RuleSummary>;
};

export const ListTemplateSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      snapshots: Schema_Array(TemplateSummary).check(Schema_isMaxLength(100)),
    }),
  );

export type ListTemplateSnapshotsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly snapshots: ReadonlyArray<TemplateSummary>;
};

export const ListTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      templates: Schema_Array(TemplateSummary).check(Schema_isMaxLength(100)),
    }),
);

export type ListTemplatesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly templates: ReadonlyArray<TemplateSummary>;
};

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deploymentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      deploymentArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      deploymentDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      deploymentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DeploymentConfiguration),
      ),
      associatedPolicyList: Schema_Array(AssociatedPolicy).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      associatedScopeList: Schema_Array(AssociatedScope).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      deploymentCoverage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentCoverageEntry).check(Schema_isMaxLength(10)),
        ),
      ),
      warnings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentWarningEntry).check(Schema_isMaxLength(100)),
        ),
      ),
      updatedAt: Schema_optionalKey(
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
    Schema_Struct({
      deploymentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      deploymentArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      deploymentDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      deploymentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DeploymentConfiguration),
      ),
      associatedPolicyList: Schema_Array(AssociatedPolicy).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      associatedScopeList: Schema_Array(AssociatedScope).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      deploymentCoverage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentCoverageEntry).check(Schema_isMaxLength(10)),
        ),
      ),
      warnings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentWarningEntry).check(Schema_isMaxLength(100)),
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

export const ListResourceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      resourceAssociations: Schema_Array(ResourceAssociation).check(
        Schema_isMaxLength(100),
      ),
    }),
  );

export type ListResourceAssociationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly resourceAssociations: ReadonlyArray<ResourceAssociation>;
};

export const PolicyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    remediationEnabled: Schema_Boolean.annotate({ default: false }),
    resourcesCleanUp: Schema_Boolean.annotate({ default: false }),
    wafConfig: Schema_optionalKey(optionalRestJsonMember(WafConfig)),
  }).annotate({ identifier: "PolicyConfiguration" }),
);

export type PolicyConfiguration = {
  readonly remediationEnabled: typeof Schema_Boolean.Type;
  readonly resourcesCleanUp: typeof Schema_Boolean.Type;
  readonly wafConfig?: WafConfig;
};

export const AdminScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeFilter: Schema_optionalKey(
      optionalRestJsonMember(AdminScopeFilterInput),
    ),
    firewallTypeScope: Schema_optionalKey(
      optionalRestJsonMember(AdminFirewallTypeScope),
    ),
  }).annotate({ identifier: "AdminScopeInput" }),
);

export type AdminScopeInput = {
  readonly scopeFilter?: AdminScopeFilterInput;
  readonly firewallTypeScope?: AdminFirewallTypeScope;
};

export const RemediationIssuesView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        issues: RemediationIssues,
      }).annotate({ title: "issues" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        includeAll: Unit,
      }).annotate({ title: "includeAll" }),
      Schema_Struct({
        includeOnly: AdminScopeSelection,
      }).annotate({ title: "includeOnly" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        missingFirewall: Schema_String,
      }).annotate({ title: "missingFirewall" }),
      Schema_Struct({
        invalidFirewall: InvalidFirewallReasons,
      }).annotate({ title: "invalidFirewall" }),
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
    };

export const ResourceCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        tags: StringMap,
      }).annotate({ title: "tags" }),
      Schema_Struct({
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

export const CreatePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    policyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    policyDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    associatedTemplateAndRuleList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateOrRuleReference).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    firewallType: PolicyFirewallType,
    policyConfiguration: PolicyConfiguration,
    isPublished: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
    Schema_Struct({
      policyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      policyArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      policyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      policyDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
        ),
      ),
      status: EntityStatus,
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      associatedTemplateAndRuleList: Schema_Array(
        AssociatedTemplateOrRule,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      version: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10),
        schemaPattern_6,
      ),
      updateToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      isSnapshot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      hasPublishedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      firewallType: PolicyFirewallType,
      policyConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PolicyConfiguration),
      ),
      updatedAt: Schema_optionalKey(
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
  Schema_Struct({
    policyIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_7,
    ),
    policyDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    associatedTemplateAndRuleList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TemplateOrRuleReference).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    policyConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PolicyConfiguration),
    ),
    isPublished: Schema_Boolean,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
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

export const PutAdminAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_8,
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    adminScope: Schema_optionalKey(optionalRestJsonMember(AdminScopeInput)),
  }),
);

export type PutAdminAccountRequest = {
  readonly accountId: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly adminScope?: AdminScopeInput;
};

export const AdminScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeFilter: Schema_optionalKey(optionalRestJsonMember(AdminScopeFilter)),
    firewallTypeScope: Schema_optionalKey(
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
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "OutOfSyncReasons",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OutOfSyncReasons = Readonly<
  Record<typeof Schema_String.Type, FirewallSyncReason>
>;

export const ResourceLogicalExpression: Schema_Codec<ResourceLogicalExpression> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          criteria: ResourceCriteria,
        }).annotate({ title: "criteria" }),
        Schema_Struct({
          and: Schema_Array(
            Schema_suspend(
              (): Schema_Codec<ResourceLogicalExpression> =>
                ResourceLogicalExpression,
            ),
          ).check(Schema_isMaxLength(20)),
        }).annotate({ title: "and" }),
        Schema_Struct({
          or: Schema_Array(
            Schema_suspend(
              (): Schema_Codec<ResourceLogicalExpression> =>
                ResourceLogicalExpression,
            ),
          ).check(Schema_isMaxLength(20)),
        }).annotate({ title: "or" }),
        Schema_Struct({
          not: Schema_suspend(
            (): Schema_Codec<ResourceLogicalExpression> =>
              ResourceLogicalExpression,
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

export const AdminAccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adminAccount: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_8,
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    adminScope: Schema_optionalKey(optionalRestJsonMember(AdminScope)),
    status: Schema_optionalKey(optionalRestJsonMember(AdminAccountStatus)),
  }).annotate({ identifier: "AdminAccountDetails" }),
);

export type AdminAccountDetails = {
  readonly adminAccount: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly adminScope?: AdminScope;
  readonly status?: AdminAccountStatus;
};

export const OutOfSyncReasonsView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        reasons: OutOfSyncReasons,
      }).annotate({ title: "reasons" }),
      Schema_Struct({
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
  Schema_Struct({
    explicitArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(1010),
            schemaPattern_5,
          ),
        ).check(Schema_isMaxLength(100)),
      ),
    ),
    expression: Schema_optionalKey(
      optionalRestJsonMember(ResourceLogicalExpression),
    ),
  }).annotate({ identifier: "ResourceSet" }),
);

export type ResourceSet = {
  readonly explicitArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly expression?: ResourceLogicalExpression;
};

export const GetAdminAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      adminAccountDetails: Schema_optionalKey(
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
    Schema_Struct({
      synchronizationStatus: SynchronizationStatus,
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_8,
      ),
      resourceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1010),
        schemaPattern_5,
      ),
      deploymentArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(1010),
            schemaPattern_5,
          ),
        ),
      ),
      resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      outOfSyncReasons: Schema_optionalKey(
        optionalRestJsonMember(OutOfSyncReasonsView),
      ),
      remediationIssues: Schema_optionalKey(
        optionalRestJsonMember(RemediationIssuesView),
      ),
      evaluatedAt: Schema_optionalKey(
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
  Schema_Struct({
    includeAll: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    include: Schema_optionalKey(optionalRestJsonMember(ResourceSet)),
    exclude: Schema_optionalKey(optionalRestJsonMember(ResourceSet)),
  }).annotate({ identifier: "ResourceScope" }),
);

export type ResourceScope = {
  readonly includeAll?: typeof Schema_Boolean.Type;
  readonly include?: ResourceSet;
  readonly exclude?: ResourceSet;
};

export const ListAggregateResourceSynchronizationStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_10,
          ),
        ),
      ),
      resourceSynchronizationStatuses: Schema_Array(
        ResourceSynchronizationStatusSummary,
      ).check(Schema_isMaxLength(100)),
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
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ResourceScopeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceScopeMap = Readonly<
  Record<typeof Schema_String.Type, ResourceScope>
>;

export const ScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountFilter: Schema_optionalKey(optionalRestJsonMember(AccountFilter)),
    resourceScopes: ResourceScopeMap,
  }).annotate({ identifier: "ScopeConfiguration" }),
);

export type ScopeConfiguration = {
  readonly accountFilter?: AccountFilter;
  readonly resourceScopes: ResourceScopeMap;
};

export const CreateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    scopeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    scopeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    scopeConfiguration: ScopeConfiguration,
    isPublished: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly scopeName: typeof Schema_String.Type;
  readonly scopeDescription?: typeof Schema_String.Type;
  readonly scopeConfiguration: ScopeConfiguration;
  readonly isPublished?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
};

export const CreateScopeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    scopeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1010),
      schemaPattern_5,
    ),
    scopeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    scopeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    scopeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ScopeConfiguration),
    ),
    status: EntityStatus,
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_6,
    ),
    updateToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    isSnapshot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    hasPublishedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    updatedAt: Schema_optionalKey(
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
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1010),
    ),
    updateToken: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_7,
    ),
    scopeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    scopeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ScopeConfiguration),
    ),
    isPublished: Schema_Boolean,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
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
  readonly status: EntityStatus;
  readonly version: typeof Schema_String.Type;
  readonly updateToken?: typeof Schema_String.Type;
  readonly isSnapshot?: typeof Schema_Boolean.Type;
  readonly hasPublishedVersion?: typeof Schema_Boolean.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};
