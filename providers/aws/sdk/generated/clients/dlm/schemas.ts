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
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[a-z]{1,3}){0,2}:iam::\\d+:role\\/", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z _-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^policy-[a-f0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,3}){0,2}:dlm:[A-Za-z0-9_/.-]{0,63}:\\d+:policy\\/[0-9A-Za-z_-]{1,128}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^cron\\([^\\n]{11,100}\\)$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d[a-z]$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{3,4}\\d-az\\d+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w:\\-\\/\\*]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,3}){0,2}:kms:([a-z]+-){2,3}\\d:\\d+:key\\/",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_\\-.]{3,128}|[a-zA-Z0-9_\\-.:/]{3,200}|[A-Z0-9_]+)$",
      "u",
    ),
  ),
);

export const CreateLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PolicyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateLifecyclePolicyResponseContent =
  typeof CreateLifecyclePolicyResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequiredParameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    MutuallyExclusiveParameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const DeleteLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
);

export type DeleteLifecyclePolicyRequest =
  typeof DeleteLifecyclePolicyRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    ResourceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetLifecyclePolicyRequest = DeleteLifecyclePolicyRequest;

export type GetLifecyclePolicyRequest = typeof GetLifecyclePolicyRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const SettablePolicyStateValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SettablePolicyStateValues" }),
);

export type SettablePolicyStateValues = typeof SettablePolicyStateValues.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const DefaultPolicyTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultPolicyTypeValues" }),
);

export type DefaultPolicyTypeValues = typeof DefaultPolicyTypeValues.Type;

export const CrossRegionCopyTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "CrossRegionCopyTarget" }),
);

export type CrossRegionCopyTarget = typeof CrossRegionCopyTarget.Type;

export const GettablePolicyStateValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GettablePolicyStateValues" }),
);

export type GettablePolicyStateValues = typeof GettablePolicyStateValues.Type;

export const ResourceTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceTypeValues" }),
);

export type ResourceTypeValues = typeof ResourceTypeValues.Type;

export const DefaultPoliciesTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultPoliciesTypeValues" }),
);

export type DefaultPoliciesTypeValues = typeof DefaultPoliciesTypeValues.Type;

export const PolicyTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyTypeValues" }),
);

export type PolicyTypeValues = typeof PolicyTypeValues.Type;

export const ResourceLocationValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceLocationValues" }),
);

export type ResourceLocationValues = typeof ResourceLocationValues.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
      schemaPattern_4,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PolicyLanguageValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyLanguageValues" }),
);

export type PolicyLanguageValues = typeof PolicyLanguageValues.Type;

export const EventSourceValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventSourceValues" }),
);

export type EventSourceValues = typeof EventSourceValues.Type;

export const LocationValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LocationValues" }),
);

export type LocationValues = typeof LocationValues.Type;

export const IntervalUnitValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntervalUnitValues" }),
);

export type IntervalUnitValues = typeof IntervalUnitValues.Type;

export const RetentionIntervalUnitValues = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RetentionIntervalUnitValues" }),
);

export type RetentionIntervalUnitValues =
  typeof RetentionIntervalUnitValues.Type;

export const EventTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventTypeValues" }),
);

export type EventTypeValues = typeof EventTypeValues.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Encrypted: Schema_Boolean,
    CmkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const StageValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StageValues" }),
);

export type StageValues = typeof StageValues.Type;

export const ExecutionHandlerServiceValues = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ExecutionHandlerServiceValues" }),
);

export type ExecutionHandlerServiceValues =
  typeof ExecutionHandlerServiceValues.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetLifecyclePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(64),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      State: Schema_optionalKey(
        optionalRestJsonMember(GettablePolicyStateValues),
      ),
      ResourceTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceTypeValues).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      TargetTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        ),
      ),
      TagsToAdd: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      DefaultPolicyType: Schema_optionalKey(
        optionalRestJsonMember(DefaultPoliciesTypeValues),
      ),
    }),
);

export type GetLifecyclePoliciesRequest =
  typeof GetLifecyclePoliciesRequest.Type;

export const LifecyclePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(GettablePolicyStateValues),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    PolicyType: Schema_optionalKey(optionalRestJsonMember(PolicyTypeValues)),
    DefaultPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LifecyclePolicySummary" }),
);

export type LifecyclePolicySummary = typeof LifecyclePolicySummary.Type;

export const Exclusions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExcludeBootVolumes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExcludeVolumeTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(6),
        ),
      ),
    ),
    ExcludeTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "Exclusions" }),
);

export type Exclusions = typeof Exclusions.Type;

export const Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExcludeBootVolume: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NoReboot: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ExcludeDataVolumeTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "Parameters" }),
);

export type Parameters = typeof Parameters.Type;

export const RetainRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    Interval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    IntervalUnit: Schema_optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "RetainRule" }),
);

export type RetainRule = typeof RetainRule.Type;

export const FastRestoreRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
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
    Interval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: Schema_optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
    AvailabilityZones: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16),
            schemaPattern_10,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    AvailabilityZoneIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16),
            schemaPattern_11,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "FastRestoreRule" }),
);

export type FastRestoreRule = typeof FastRestoreRule.Type;

export const ShareRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetAccounts: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
    ).check(Schema_isMinLength(1)),
    UnshareInterval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    UnshareIntervalUnit: Schema_optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "ShareRule" }),
);

export type ShareRule = typeof ShareRule.Type;

export const DeprecateRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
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
    Interval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: Schema_optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "DeprecateRule" }),
);

export type DeprecateRule = typeof DeprecateRule.Type;

export const CrossRegionCopyRetainRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Interval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: Schema_optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "CrossRegionCopyRetainRule" }),
);

export type CrossRegionCopyRetainRule = typeof CrossRegionCopyRetainRule.Type;

export const CrossRegionCopyDeprecateRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Interval: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      IntervalUnit: Schema_optionalKey(
        optionalRestJsonMember(RetentionIntervalUnitValues),
      ),
    }).annotate({ identifier: "CrossRegionCopyDeprecateRule" }),
);

export type CrossRegionCopyDeprecateRule =
  typeof CrossRegionCopyDeprecateRule.Type;

export const RetentionArchiveTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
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
    Interval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: Schema_optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "RetentionArchiveTier" }),
);

export type RetentionArchiveTier = typeof RetentionArchiveTier.Type;

export const EventParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventType: EventTypeValues,
    SnapshotOwner: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_14,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    DescriptionRegex: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "EventParameters" }),
);

export type EventParameters = typeof EventParameters.Type;

export const Script = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Stages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StageValues).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    ExecutionHandlerService: Schema_optionalKey(
      optionalRestJsonMember(ExecutionHandlerServiceValues),
    ),
    ExecutionHandler: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern_15,
    ),
    ExecuteOperationOnScriptFailure: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExecutionTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema_isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
    ),
    MaximumRetryCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Script" }),
);

export type Script = typeof Script.Type;

export const GetLifecyclePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LifecyclePolicySummary)),
      ),
    }),
  );

export type GetLifecyclePoliciesResponseContent =
  typeof GetLifecyclePoliciesResponseContent.Type;

export const CrossRegionCopyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Target: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    EncryptionConfiguration: EncryptionConfiguration,
    RetainRule: Schema_optionalKey(
      optionalRestJsonMember(CrossRegionCopyRetainRule),
    ),
  }).annotate({ identifier: "CrossRegionCopyAction" }),
);

export type CrossRegionCopyAction = typeof CrossRegionCopyAction.Type;

export const CrossRegionCopyRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16),
          schemaPattern_7,
        ),
      ),
    ),
    Target: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    Encrypted: Schema_Boolean,
    CmkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    CopyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RetainRule: Schema_optionalKey(
      optionalRestJsonMember(CrossRegionCopyRetainRule),
    ),
    DeprecateRule: Schema_optionalKey(
      optionalRestJsonMember(CrossRegionCopyDeprecateRule),
    ),
  }).annotate({ identifier: "CrossRegionCopyRule" }),
);

export type CrossRegionCopyRule = typeof CrossRegionCopyRule.Type;

export const ArchiveRetainRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionArchiveTier: RetentionArchiveTier,
  }).annotate({ identifier: "ArchiveRetainRule" }),
);

export type ArchiveRetainRule = typeof ArchiveRetainRule.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: EventSourceValues,
    Parameters: Schema_optionalKey(optionalRestJsonMember(EventParameters)),
  }).annotate({ identifier: "EventSource" }),
);

export type EventSource = typeof EventSource.Type;

export const CreateRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_optionalKey(optionalRestJsonMember(LocationValues)),
    Interval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: Schema_optionalKey(
      optionalRestJsonMember(IntervalUnitValues),
    ),
    Times: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_8,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      ),
    ),
    CronExpression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(17),
          Schema_isMaxCodePoints(106),
          schemaPattern_9,
        ),
      ),
    ),
    Scripts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Script).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "CreateRule" }),
);

export type CreateRule = typeof CreateRule.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(120),
      schemaPattern_2,
    ),
    CrossRegionCopy: Schema_Array(CrossRegionCopyAction).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(3),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const ArchiveRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetainRule: ArchiveRetainRule,
  }).annotate({ identifier: "ArchiveRule" }),
);

export type ArchiveRule = typeof ArchiveRule.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(120),
          schemaPattern_2,
        ),
      ),
    ),
    CopyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TagsToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(45)),
      ),
    ),
    VariableTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(45)),
      ),
    ),
    CreateRule: Schema_optionalKey(optionalRestJsonMember(CreateRule)),
    RetainRule: Schema_optionalKey(optionalRestJsonMember(RetainRule)),
    FastRestoreRule: Schema_optionalKey(
      optionalRestJsonMember(FastRestoreRule),
    ),
    CrossRegionCopyRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossRegionCopyRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    ShareRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ShareRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    DeprecateRule: Schema_optionalKey(optionalRestJsonMember(DeprecateRule)),
    ArchiveRule: Schema_optionalKey(optionalRestJsonMember(ArchiveRule)),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const PolicyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyType: Schema_optionalKey(optionalRestJsonMember(PolicyTypeValues)),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTypeValues).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    ResourceLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceLocationValues).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    TargetTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    Schedules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schedule).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
    EventSource: Schema_optionalKey(optionalRestJsonMember(EventSource)),
    Actions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Action).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    PolicyLanguage: Schema_optionalKey(
      optionalRestJsonMember(PolicyLanguageValues),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(ResourceTypeValues),
    ),
    CreateInterval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    RetainInterval: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    CopyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CrossRegionCopyTargets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossRegionCopyTarget).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    ExtendDeletion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Exclusions: Schema_optionalKey(optionalRestJsonMember(Exclusions)),
  }).annotate({ identifier: "PolicyDetails" }),
);

export type PolicyDetails = typeof PolicyDetails.Type;

export const CreateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExecutionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      Description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      State: SettablePolicyStateValues,
      PolicyDetails: Schema_optionalKey(optionalRestJsonMember(PolicyDetails)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      DefaultPolicy: Schema_optionalKey(
        optionalRestJsonMember(DefaultPolicyTypeValues),
      ),
      CreateInterval: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      RetainInterval: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      CopyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ExtendDeletion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      CrossRegionCopyTargets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossRegionCopyTarget).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      Exclusions: Schema_optionalKey(optionalRestJsonMember(Exclusions)),
    }),
);

export type CreateLifecyclePolicyRequest =
  typeof CreateLifecyclePolicyRequest.Type;

export const UpdateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      ExecutionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      State: Schema_optionalKey(
        optionalRestJsonMember(SettablePolicyStateValues),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      PolicyDetails: Schema_optionalKey(optionalRestJsonMember(PolicyDetails)),
      CreateInterval: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      RetainInterval: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      CopyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ExtendDeletion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      CrossRegionCopyTargets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossRegionCopyTarget).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      Exclusions: Schema_optionalKey(optionalRestJsonMember(Exclusions)),
    }),
);

export type UpdateLifecyclePolicyRequest =
  typeof UpdateLifecyclePolicyRequest.Type;

export const LifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(GettablePolicyStateValues),
    ),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    ExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    DateCreated: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DateModified: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    PolicyDetails: Schema_optionalKey(optionalRestJsonMember(PolicyDetails)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    PolicyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    DefaultPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LifecyclePolicy" }),
);

export type LifecyclePolicy = typeof LifecyclePolicy.Type;

export const GetLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: Schema_optionalKey(optionalRestJsonMember(LifecyclePolicy)),
    }),
  );

export type GetLifecyclePolicyResponseContent =
  typeof GetLifecyclePolicyResponseContent.Type;
