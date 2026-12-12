// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S ]{0,255}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{11}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:\\S+:rbin:[a-z\\-0-9]{0,63}:[0-9]{12}:rule\\/[0-9a-zA-Z]{11}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]{1,2048}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]{1,128}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]{0,256}$", "u")),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const DeleteRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const GetRuleRequest = DeleteRuleRequest;

export type GetRuleRequest = typeof GetRuleRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UnlockRuleRequest = DeleteRuleRequest;

export type UnlockRuleRequest = typeof UnlockRuleRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceTagKey: Schema_String.check(schemaPattern_6),
    ResourceTagValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const RuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleStatus" }),
);

export type RuleStatus = typeof RuleStatus.Type;

export const LockState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LockState" }),
);

export type LockState = typeof LockState.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceQuotaExceededExceptionReason",
    }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ResourceNotFoundExceptionReason" }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const RetentionPeriodUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetentionPeriodUnit" }),
);

export type RetentionPeriodUnit = typeof RetentionPeriodUnit.Type;

export const UnlockDelayUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UnlockDelayUnit" }),
);

export type UnlockDelayUnit = typeof UnlockDelayUnit.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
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
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    ResourceType: ResourceType,
    ResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    LockState: Schema_optionalKey(optionalRestJsonMember(LockState)),
    ExcludeResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Reason: Schema_optionalKey(
        optionalRestJsonMember(ServiceQuotaExceededExceptionReason),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(ConflictExceptionReason)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ResourceNotFoundExceptionReason),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const RetentionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionPeriodValue: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(3650).annotate({
        expected: "a value less than or equal to 3650",
      }),
    ),
    RetentionPeriodUnit: RetentionPeriodUnit,
  }).annotate({ identifier: "RetentionPeriod" }),
);

export type RetentionPeriod = typeof RetentionPeriod.Type;

export const UnlockDelay = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UnlockDelayValue: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(7).annotate({
        expected: "a value greater than or equal to 7",
      }),
      Schema_isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
    UnlockDelayUnit: UnlockDelayUnit,
  }).annotate({ identifier: "UnlockDelay" }),
);

export type UnlockDelay = typeof UnlockDelay.Type;

export const UpdateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(schemaPattern_2),
    RetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(RetentionPeriod),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    ExcludeResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type UpdateRuleRequest = typeof UpdateRuleRequest.Type;

export const UpdateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    RetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(RetentionPeriod),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
    LockState: Schema_optionalKey(optionalRestJsonMember(LockState)),
    LockEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1011),
          schemaPattern_3,
        ),
      ),
    ),
    ExcludeResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type UpdateRuleResponseContent = typeof UpdateRuleResponseContent.Type;

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(RetentionPeriod),
    ),
    LockState: Schema_optionalKey(optionalRestJsonMember(LockState)),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1011),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = typeof RuleSummary.Type;

export const LockConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UnlockDelay: UnlockDelay,
  }).annotate({ identifier: "LockConfiguration" }),
);

export type LockConfiguration = typeof LockConfiguration.Type;

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RuleSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }),
);

export type ListRulesResponseContent = typeof ListRulesResponseContent.Type;

export const CreateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionPeriod: RetentionPeriod,
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    ResourceType: ResourceType,
    ResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    LockConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LockConfiguration),
    ),
    ExcludeResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type CreateRuleRequest = typeof CreateRuleRequest.Type;

export const CreateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    RetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(RetentionPeriod),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
    LockConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LockConfiguration),
    ),
    LockState: Schema_optionalKey(optionalRestJsonMember(LockState)),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1011),
          schemaPattern_3,
        ),
      ),
    ),
    ExcludeResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type CreateRuleResponseContent = typeof CreateRuleResponseContent.Type;

export const GetRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    RetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(RetentionPeriod),
    ),
    ResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
    LockConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LockConfiguration),
    ),
    LockState: Schema_optionalKey(optionalRestJsonMember(LockState)),
    LockEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1011),
          schemaPattern_3,
        ),
      ),
    ),
    ExcludeResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type GetRuleResponseContent = typeof GetRuleResponseContent.Type;

export const LockRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(schemaPattern_2),
    LockConfiguration: LockConfiguration,
  }),
);

export type LockRuleRequest = typeof LockRuleRequest.Type;

export const LockRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    RetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(RetentionPeriod),
    ),
    ResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(RuleStatus)),
    LockConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LockConfiguration),
    ),
    LockState: Schema_optionalKey(optionalRestJsonMember(LockState)),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1011),
          schemaPattern_3,
        ),
      ),
    ),
    ExcludeResourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type LockRuleResponseContent = typeof LockRuleResponseContent.Type;

export const UnlockRuleResponseContent = GetRuleResponseContent;

export type UnlockRuleResponseContent = typeof UnlockRuleResponseContent.Type;
