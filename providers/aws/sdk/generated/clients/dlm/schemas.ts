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
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[a-z]{1,4}){0,2}:iam::\\d+:role\\/", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z _-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^policy-[a-f0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,4}){0,2}:dlm:[A-Za-z0-9_/.-]{0,63}:\\d+:policy\\/[0-9A-Za-z_-]{1,128}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cron\\([^\\n]{11,100}\\)$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d[a-z]$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{3,4}\\d-az\\d+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w:\\-\\/\\*]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]{1,4}){0,2}:kms:([a-z]+-){2,3}\\d:\\d+:key\\/",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_\\-.]{3,128}|[a-zA-Z0-9_\\-.:/]{3,200}|[A-Z0-9_]+)$",
      "u",
    ),
  ),
);

export const CreateLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateLifecyclePolicyResponseContent =
  typeof CreateLifecyclePolicyResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Code: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Code: optionalKey(optionalRestJsonMember(Schema_String)),
    RequiredParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    MutuallyExclusiveParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Code: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const DeleteLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
);

export type DeleteLifecyclePolicyRequest =
  typeof DeleteLifecyclePolicyRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Code: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    ResourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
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
  Struct({
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).check(isMinLength(1), isMaxLength(200)),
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
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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

export const PolicyClassValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyClassValues" }),
);

export type PolicyClassValues = typeof PolicyClassValues.Type;

export const CrossRegionCopyTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(16),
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
  Struct({
    Key: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
      schemaPattern_4,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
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

export const CopyIntervalUnitValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CopyIntervalUnitValues" }),
);

export type CopyIntervalUnitValues = typeof CopyIntervalUnitValues.Type;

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
  Struct({
    Encrypted: Schema_Boolean,
    CmkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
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
    Struct({
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetLifecyclePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(64),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(GettablePolicyStateValues)),
      ResourceTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceTypeValues).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      TargetTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_4,
            ),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      TagsToAdd: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_4,
            ),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      DefaultPolicyType: optionalKey(
        optionalRestJsonMember(DefaultPoliciesTypeValues),
      ),
      PolicyClass: optionalKey(optionalRestJsonMember(PolicyClassValues)),
    }),
);

export type GetLifecyclePoliciesRequest =
  typeof GetLifecyclePoliciesRequest.Type;

export const LifecyclePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(GettablePolicyStateValues)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    PolicyType: optionalKey(optionalRestJsonMember(PolicyTypeValues)),
    DefaultPolicy: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PolicyClass: optionalKey(optionalRestJsonMember(PolicyClassValues)),
  }).annotate({ identifier: "LifecyclePolicySummary" }),
);

export type LifecyclePolicySummary = typeof LifecyclePolicySummary.Type;

export const Exclusions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExcludeBootVolumes: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ExcludeVolumeTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(6)),
      ),
    ),
    ExcludeTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "Exclusions" }),
);

export type Exclusions = typeof Exclusions.Type;

export const Parameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExcludeBootVolume: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    NoReboot: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ExcludeDataVolumeTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "Parameters" }),
);

export type Parameters = typeof Parameters.Type;

export const CopyInterval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Interval: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    IntervalUnit: CopyIntervalUnitValues,
  }).annotate({ identifier: "CopyInterval" }),
);

export type CopyInterval = typeof CopyInterval.Type;

export const RetainRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    Interval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    IntervalUnit: optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "RetainRule" }),
);

export type RetainRule = typeof RetainRule.Type;

export const FastRestoreRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    Interval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
    AvailabilityZones: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(16),
            schemaPattern_10,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    AvailabilityZoneIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(16),
            schemaPattern_11,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "FastRestoreRule" }),
);

export type FastRestoreRule = typeof FastRestoreRule.Type;

export const ShareRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetAccounts: Schema_Array(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_14,
      ),
    ).check(isMinLength(1)),
    UnshareInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    UnshareIntervalUnit: optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "ShareRule" }),
);

export type ShareRule = typeof ShareRule.Type;

export const DeprecateRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    Interval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "DeprecateRule" }),
);

export type DeprecateRule = typeof DeprecateRule.Type;

export const CrossRegionCopyRetainRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Interval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "CrossRegionCopyRetainRule" }),
);

export type CrossRegionCopyRetainRule = typeof CrossRegionCopyRetainRule.Type;

export const CrossRegionCopyDeprecateRule = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Interval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      IntervalUnit: optionalKey(
        optionalRestJsonMember(RetentionIntervalUnitValues),
      ),
    }).annotate({ identifier: "CrossRegionCopyDeprecateRule" }),
);

export type CrossRegionCopyDeprecateRule =
  typeof CrossRegionCopyDeprecateRule.Type;

export const RetentionArchiveTier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    Interval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: optionalKey(
      optionalRestJsonMember(RetentionIntervalUnitValues),
    ),
  }).annotate({ identifier: "RetentionArchiveTier" }),
);

export type RetentionArchiveTier = typeof RetentionArchiveTier.Type;

export const EventParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventType: EventTypeValues,
    SnapshotOwner: Schema_Array(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_14,
      ),
    ).check(isMinLength(0), isMaxLength(50)),
    DescriptionRegex: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "EventParameters" }),
);

export type EventParameters = typeof EventParameters.Type;

export const Script = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Stages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StageValues).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
    ExecutionHandlerService: optionalKey(
      optionalRestJsonMember(ExecutionHandlerServiceValues),
    ),
    ExecutionHandler: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(200),
      schemaPattern_15,
    ),
    ExecuteOperationOnScriptFailure: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExecutionTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    MaximumRetryCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3).annotate({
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
    Struct({
      Policies: optionalKey(
        optionalRestJsonMember(Schema_Array(LifecyclePolicySummary)),
      ),
    }),
  );

export type GetLifecyclePoliciesResponseContent =
  typeof GetLifecyclePoliciesResponseContent.Type;

export const CrossRegionCopyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CopyInterval: optionalKey(optionalRestJsonMember(CopyInterval)),
      Destinations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossRegionCopyTarget).check(
            isMinLength(1),
            isMaxLength(3),
          ),
        ),
      ),
    }).annotate({ identifier: "CrossRegionCopyConfiguration" }),
);

export type CrossRegionCopyConfiguration =
  typeof CrossRegionCopyConfiguration.Type;

export const CrossRegionCopyAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Target: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    EncryptionConfiguration: EncryptionConfiguration,
    RetainRule: optionalKey(optionalRestJsonMember(CrossRegionCopyRetainRule)),
  }).annotate({ identifier: "CrossRegionCopyAction" }),
);

export type CrossRegionCopyAction = typeof CrossRegionCopyAction.Type;

export const CrossRegionCopyRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(16),
          schemaPattern_7,
        ),
      ),
    ),
    Target: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    Encrypted: Schema_Boolean,
    CmkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    CopyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RetainRule: optionalKey(optionalRestJsonMember(CrossRegionCopyRetainRule)),
    DeprecateRule: optionalKey(
      optionalRestJsonMember(CrossRegionCopyDeprecateRule),
    ),
  }).annotate({ identifier: "CrossRegionCopyRule" }),
);

export type CrossRegionCopyRule = typeof CrossRegionCopyRule.Type;

export const ArchiveRetainRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RetentionArchiveTier: RetentionArchiveTier,
  }).annotate({ identifier: "ArchiveRetainRule" }),
);

export type ArchiveRetainRule = typeof ArchiveRetainRule.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: EventSourceValues,
    Parameters: optionalKey(optionalRestJsonMember(EventParameters)),
  }).annotate({ identifier: "EventSource" }),
);

export type EventSource = typeof EventSource.Type;

export const CreateRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: optionalKey(optionalRestJsonMember(LocationValues)),
    Interval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IntervalUnit: optionalKey(optionalRestJsonMember(IntervalUnitValues)),
    Times: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(5),
            schemaPattern_8,
          ),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    CronExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(17),
          isMaxCodePoints(106),
          schemaPattern_9,
        ),
      ),
    ),
    Scripts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Script).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "CreateRule" }),
);

export type CreateRule = typeof CreateRule.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(120),
      schemaPattern_2,
    ),
    CrossRegionCopy: Schema_Array(CrossRegionCopyAction).check(
      isMinLength(0),
      isMaxLength(3),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const ArchiveRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RetainRule: ArchiveRetainRule,
  }).annotate({ identifier: "ArchiveRule" }),
);

export type ArchiveRule = typeof ArchiveRule.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(120),
          schemaPattern_2,
        ),
      ),
    ),
    CopyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TagsToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(45)),
      ),
    ),
    VariableTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(45)),
      ),
    ),
    CreateRule: optionalKey(optionalRestJsonMember(CreateRule)),
    RetainRule: optionalKey(optionalRestJsonMember(RetainRule)),
    FastRestoreRule: optionalKey(optionalRestJsonMember(FastRestoreRule)),
    CrossRegionCopyRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossRegionCopyRule).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
    ShareRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ShareRule).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    DeprecateRule: optionalKey(optionalRestJsonMember(DeprecateRule)),
    ArchiveRule: optionalKey(optionalRestJsonMember(ArchiveRule)),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const PolicyDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyType: optionalKey(optionalRestJsonMember(PolicyTypeValues)),
    ResourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTypeValues).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    ResourceLocations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceLocationValues).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    TargetTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    Schedules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schedule).check(isMinLength(1), isMaxLength(4)),
      ),
    ),
    Parameters: optionalKey(optionalRestJsonMember(Parameters)),
    EventSource: optionalKey(optionalRestJsonMember(EventSource)),
    Actions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Action).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    PolicyLanguage: optionalKey(optionalRestJsonMember(PolicyLanguageValues)),
    ResourceType: optionalKey(optionalRestJsonMember(ResourceTypeValues)),
    CreateInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    RetainInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    CopyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CrossRegionCopyTargets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossRegionCopyTarget).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      ),
    ),
    CrossRegionCopyConfiguration: optionalKey(
      optionalRestJsonMember(CrossRegionCopyConfiguration),
    ),
    ExtendDeletion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Exclusions: optionalKey(optionalRestJsonMember(Exclusions)),
  }).annotate({ identifier: "PolicyDetails" }),
);

export type PolicyDetails = typeof PolicyDetails.Type;

export const CreateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExecutionRoleArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      Description: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      State: SettablePolicyStateValues,
      PolicyDetails: optionalKey(optionalRestJsonMember(PolicyDetails)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      DefaultPolicy: optionalKey(
        optionalRestJsonMember(DefaultPolicyTypeValues),
      ),
      PolicyClass: optionalKey(optionalRestJsonMember(PolicyClassValues)),
      CreateInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      RetainInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      CopyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ExtendDeletion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CrossRegionCopyTargets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossRegionCopyTarget).check(
            isMinLength(0),
            isMaxLength(3),
          ),
        ),
      ),
      CrossRegionCopyConfiguration: optionalKey(
        optionalRestJsonMember(CrossRegionCopyConfiguration),
      ),
      Exclusions: optionalKey(optionalRestJsonMember(Exclusions)),
    }),
);

export type CreateLifecyclePolicyRequest =
  typeof CreateLifecyclePolicyRequest.Type;

export const UpdateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      ExecutionRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(SettablePolicyStateValues)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      PolicyDetails: optionalKey(optionalRestJsonMember(PolicyDetails)),
      CreateInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      RetainInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      CopyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ExtendDeletion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      CrossRegionCopyTargets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CrossRegionCopyTarget).check(
            isMinLength(0),
            isMaxLength(3),
          ),
        ),
      ),
      CrossRegionCopyConfiguration: optionalKey(
        optionalRestJsonMember(CrossRegionCopyConfiguration),
      ),
      Exclusions: optionalKey(optionalRestJsonMember(Exclusions)),
    }),
);

export type UpdateLifecyclePolicyRequest =
  typeof UpdateLifecyclePolicyRequest.Type;

export const LifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(GettablePolicyStateValues)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_4,
        ),
      ),
    ),
    ExecutionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    DateCreated: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DateModified: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    PolicyDetails: optionalKey(optionalRestJsonMember(PolicyDetails)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    PolicyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    DefaultPolicy: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PolicyClass: optionalKey(optionalRestJsonMember(PolicyClassValues)),
  }).annotate({ identifier: "LifecyclePolicy" }),
);

export type LifecyclePolicy = typeof LifecyclePolicy.Type;

export const GetLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Policy: optionalKey(optionalRestJsonMember(LifecyclePolicy)),
    }),
  );

export type GetLifecyclePolicyResponseContent =
  typeof GetLifecyclePolicyResponseContent.Type;
