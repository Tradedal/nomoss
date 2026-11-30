// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ValidationExceptionReason = "FIELD_VALIDATION_FAILED" | "OTHER";

export const ValidationExceptionReason = Schema.Literals([
  "FIELD_VALIDATION_FAILED",
  "OTHER",
]).annotate({ identifier: "ValidationExceptionReason" });

export type ValidationExceptionField = {
  readonly name: string;
  readonly message: string;
};

export const ValidationExceptionField = Schema.Struct({
  name: Schema.String,
  message: Schema.String,
}).annotate({ identifier: "ValidationExceptionField" });

export type EmergencyContact = {
  readonly EmailAddress: string;
  readonly PhoneNumber?: string;
  readonly ContactNotes?: string;
};

export const EmergencyContact = Schema.Struct({
  EmailAddress: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^\\S+@\\S+\\.\\S+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^\\S+@\\S+\\.\\S+$",
      }),
    ),
  PhoneNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
        }),
      ),
  ),
  ContactNotes: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\s\\.\\-,:/()+@]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\s\\.\\-,:/()+@]*$",
        }),
      ),
  ),
}).annotate({ identifier: "EmergencyContact" });

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Tag" });

export type ProtectionGroupAggregation = "SUM" | "MEAN" | "MAX";

export const ProtectionGroupAggregation = Schema.Literals([
  "SUM",
  "MEAN",
  "MAX",
]).annotate({ identifier: "ProtectionGroupAggregation" });

export type ProtectionGroupPattern = "ALL" | "ARBITRARY" | "BY_RESOURCE_TYPE";

export const ProtectionGroupPattern = Schema.Literals([
  "ALL",
  "ARBITRARY",
  "BY_RESOURCE_TYPE",
]).annotate({ identifier: "ProtectionGroupPattern" });

export type ProtectedResourceType =
  | "CLOUDFRONT_DISTRIBUTION"
  | "ROUTE_53_HOSTED_ZONE"
  | "ELASTIC_IP_ALLOCATION"
  | "CLASSIC_LOAD_BALANCER"
  | "APPLICATION_LOAD_BALANCER"
  | "GLOBAL_ACCELERATOR";

export const ProtectedResourceType = Schema.Literals([
  "CLOUDFRONT_DISTRIBUTION",
  "ROUTE_53_HOSTED_ZONE",
  "ELASTIC_IP_ALLOCATION",
  "CLASSIC_LOAD_BALANCER",
  "APPLICATION_LOAD_BALANCER",
  "GLOBAL_ACCELERATOR",
]).annotate({ identifier: "ProtectedResourceType" });

export type SubResourceType = "IP" | "URL";

export const SubResourceType = Schema.Literals(["IP", "URL"]).annotate({
  identifier: "SubResourceType",
});

export type SummarizedCounter = {
  readonly Name?: string;
  readonly Max?: number;
  readonly Average?: number;
  readonly Sum?: number;
  readonly N?: number;
  readonly Unit?: string;
};

export const SummarizedCounter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Average: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Sum: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  N: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Unit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SummarizedCounter" });

export type SummarizedAttackVector = {
  readonly VectorType: string;
  readonly VectorCounters?: globalThis.ReadonlyArray<SummarizedCounter>;
};

export const SummarizedAttackVector = Schema.Struct({
  VectorType: Schema.String,
  VectorCounters: Schema.optionalKey(Schema.Array(SummarizedCounter)),
}).annotate({ identifier: "SummarizedAttackVector" });

export type SubResourceSummary = {
  readonly Type?: SubResourceType;
  readonly Id?: string;
  readonly AttackVectors?: globalThis.ReadonlyArray<SummarizedAttackVector>;
  readonly Counters?: globalThis.ReadonlyArray<SummarizedCounter>;
};

export const SubResourceSummary = Schema.Struct({
  Type: Schema.optionalKey(SubResourceType),
  Id: Schema.optionalKey(Schema.String),
  AttackVectors: Schema.optionalKey(Schema.Array(SummarizedAttackVector)),
  Counters: Schema.optionalKey(Schema.Array(SummarizedCounter)),
}).annotate({ identifier: "SubResourceSummary" });

export type AttackLayer = "NETWORK" | "APPLICATION";

export const AttackLayer = Schema.Literals(["NETWORK", "APPLICATION"]).annotate(
  { identifier: "AttackLayer" },
);

export type AttackPropertyIdentifier =
  | "DESTINATION_URL"
  | "REFERRER"
  | "SOURCE_ASN"
  | "SOURCE_COUNTRY"
  | "SOURCE_IP_ADDRESS"
  | "SOURCE_USER_AGENT"
  | "WORDPRESS_PINGBACK_REFLECTOR"
  | "WORDPRESS_PINGBACK_SOURCE";

export const AttackPropertyIdentifier = Schema.Literals([
  "DESTINATION_URL",
  "REFERRER",
  "SOURCE_ASN",
  "SOURCE_COUNTRY",
  "SOURCE_IP_ADDRESS",
  "SOURCE_USER_AGENT",
  "WORDPRESS_PINGBACK_REFLECTOR",
  "WORDPRESS_PINGBACK_SOURCE",
]).annotate({ identifier: "AttackPropertyIdentifier" });

export type Contributor = { readonly Name?: string; readonly Value?: number };

export const Contributor = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "Contributor" });

export type Unit = "BITS" | "BYTES" | "PACKETS" | "REQUESTS";

export const Unit = Schema.Literals([
  "BITS",
  "BYTES",
  "PACKETS",
  "REQUESTS",
]).annotate({ identifier: "Unit" });

export type AttackProperty = {
  readonly AttackLayer?: AttackLayer;
  readonly AttackPropertyIdentifier?: AttackPropertyIdentifier;
  readonly TopContributors?: globalThis.ReadonlyArray<Contributor>;
  readonly Unit?: Unit;
  readonly Total?: number;
};

export const AttackProperty = Schema.Struct({
  AttackLayer: Schema.optionalKey(AttackLayer),
  AttackPropertyIdentifier: Schema.optionalKey(AttackPropertyIdentifier),
  TopContributors: Schema.optionalKey(Schema.Array(Contributor)),
  Unit: Schema.optionalKey(Unit),
  Total: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "AttackProperty" });

export type Mitigation = { readonly MitigationName?: string };

export const Mitigation = Schema.Struct({
  MitigationName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Mitigation" });

export type AttackDetail = {
  readonly AttackId?: string;
  readonly ResourceArn?: string;
  readonly SubResources?: globalThis.ReadonlyArray<SubResourceSummary>;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly AttackCounters?: globalThis.ReadonlyArray<SummarizedCounter>;
  readonly AttackProperties?: globalThis.ReadonlyArray<AttackProperty>;
  readonly Mitigations?: globalThis.ReadonlyArray<Mitigation>;
};

export const AttackDetail = Schema.Struct({
  AttackId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
        }),
      ),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  ),
  SubResources: Schema.optionalKey(Schema.Array(SubResourceSummary)),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AttackCounters: Schema.optionalKey(Schema.Array(SummarizedCounter)),
  AttackProperties: Schema.optionalKey(Schema.Array(AttackProperty)),
  Mitigations: Schema.optionalKey(Schema.Array(Mitigation)),
}).annotate({ identifier: "AttackDetail" });

export type TimeRange = {
  readonly FromInclusive?: number;
  readonly ToExclusive?: number;
};

export const TimeRange = Schema.Struct({
  FromInclusive: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ToExclusive: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TimeRange" });

export type AttackVolumeStatistics = { readonly Max: number };

export const AttackVolumeStatistics = Schema.Struct({
  Max: Schema.Number.annotate({ default: 0, format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "AttackVolumeStatistics" });

export type AttackVolume = {
  readonly BitsPerSecond?: AttackVolumeStatistics;
  readonly PacketsPerSecond?: AttackVolumeStatistics;
  readonly RequestsPerSecond?: AttackVolumeStatistics;
};

export const AttackVolume = Schema.Struct({
  BitsPerSecond: Schema.optionalKey(AttackVolumeStatistics),
  PacketsPerSecond: Schema.optionalKey(AttackVolumeStatistics),
  RequestsPerSecond: Schema.optionalKey(AttackVolumeStatistics),
}).annotate({ identifier: "AttackVolume" });

export type AttackStatisticsDataItem = {
  readonly AttackVolume?: AttackVolume;
  readonly AttackCount: number;
};

export const AttackStatisticsDataItem = Schema.Struct({
  AttackVolume: Schema.optionalKey(AttackVolume),
  AttackCount: Schema.Number.annotate({ default: 0, format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "AttackStatisticsDataItem" });

export type ApplicationLayerAutomaticResponseStatus = "ENABLED" | "DISABLED";

export const ApplicationLayerAutomaticResponseStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ApplicationLayerAutomaticResponseStatus" });

export type BlockAction = { readonly [x: string]: Schema.Json };

export const BlockAction = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "BlockAction" });

export type CountAction = { readonly [x: string]: Schema.Json };

export const CountAction = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "CountAction" });

export type ResponseAction = {
  readonly Block?: BlockAction;
  readonly Count?: CountAction;
};

export const ResponseAction = Schema.Struct({
  Block: Schema.optionalKey(BlockAction),
  Count: Schema.optionalKey(CountAction),
}).annotate({ identifier: "ResponseAction" });

export type ApplicationLayerAutomaticResponseConfiguration = {
  readonly Status: ApplicationLayerAutomaticResponseStatus;
  readonly Action: ResponseAction;
};

export const ApplicationLayerAutomaticResponseConfiguration = Schema.Struct({
  Status: ApplicationLayerAutomaticResponseStatus,
  Action: ResponseAction,
}).annotate({ identifier: "ApplicationLayerAutomaticResponseConfiguration" });

export type Protection = {
  readonly Id?: string;
  readonly Name?: string;
  readonly ResourceArn?: string;
  readonly HealthCheckIds?: globalThis.ReadonlyArray<string>;
  readonly ProtectionArn?: string;
  readonly ApplicationLayerAutomaticResponseConfiguration?: ApplicationLayerAutomaticResponseConfiguration;
};

export const Protection = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[ a-zA-Z0-9_\\\\.\\\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[ a-zA-Z0-9_\\\\.\\\\-]*$",
        }),
      ),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  ),
  HealthCheckIds: Schema.optionalKey(Schema.Array(Schema.String)),
  ProtectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  ),
  ApplicationLayerAutomaticResponseConfiguration: Schema.optionalKey(
    ApplicationLayerAutomaticResponseConfiguration,
  ),
}).annotate({ identifier: "Protection" });

export type ProtectionGroup = {
  readonly ProtectionGroupId: string;
  readonly Aggregation: ProtectionGroupAggregation;
  readonly Pattern: ProtectionGroupPattern;
  readonly ResourceType?: ProtectedResourceType;
  readonly Members: globalThis.ReadonlyArray<string>;
  readonly ProtectionGroupArn?: string;
};

export const ProtectionGroup = Schema.Struct({
  ProtectionGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
  Aggregation: ProtectionGroupAggregation,
  Pattern: ProtectionGroupPattern,
  ResourceType: Schema.optionalKey(ProtectedResourceType),
  Members: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
  ProtectionGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  ),
}).annotate({ identifier: "ProtectionGroup" });

export type AutoRenew = "ENABLED" | "DISABLED";

export const AutoRenew = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "AutoRenew",
});

export type Limit = { readonly Type?: string; readonly Max?: number };

export const Limit = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Max: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "Limit" });

export type ProactiveEngagementStatus = "ENABLED" | "DISABLED" | "PENDING";

export const ProactiveEngagementStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "PENDING",
]).annotate({ identifier: "ProactiveEngagementStatus" });

export type ProtectionLimits = {
  readonly ProtectedResourceTypeLimits: globalThis.ReadonlyArray<Limit>;
};

export const ProtectionLimits = Schema.Struct({
  ProtectedResourceTypeLimits: Schema.Array(Limit),
}).annotate({ identifier: "ProtectionLimits" });

export type ProtectionGroupArbitraryPatternLimits = {
  readonly MaxMembers: number;
};

export const ProtectionGroupArbitraryPatternLimits = Schema.Struct({
  MaxMembers: Schema.Number.annotate({ default: 0, format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "ProtectionGroupArbitraryPatternLimits" });

export type ProtectionGroupPatternTypeLimits = {
  readonly ArbitraryPatternLimits: ProtectionGroupArbitraryPatternLimits;
};

export const ProtectionGroupPatternTypeLimits = Schema.Struct({
  ArbitraryPatternLimits: ProtectionGroupArbitraryPatternLimits,
}).annotate({ identifier: "ProtectionGroupPatternTypeLimits" });

export type ProtectionGroupLimits = {
  readonly MaxProtectionGroups: number;
  readonly PatternTypeLimits: ProtectionGroupPatternTypeLimits;
};

export const ProtectionGroupLimits = Schema.Struct({
  MaxProtectionGroups: Schema.Number.annotate({
    default: 0,
    format: "int64",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  PatternTypeLimits: ProtectionGroupPatternTypeLimits,
}).annotate({ identifier: "ProtectionGroupLimits" });

export type SubscriptionLimits = {
  readonly ProtectionLimits: ProtectionLimits;
  readonly ProtectionGroupLimits: ProtectionGroupLimits;
};

export const SubscriptionLimits = Schema.Struct({
  ProtectionLimits: ProtectionLimits,
  ProtectionGroupLimits: ProtectionGroupLimits,
}).annotate({ identifier: "SubscriptionLimits" });

export type Subscription = {
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly TimeCommitmentInSeconds?: number;
  readonly AutoRenew?: AutoRenew;
  readonly Limits?: globalThis.ReadonlyArray<Limit>;
  readonly ProactiveEngagementStatus?: ProactiveEngagementStatus;
  readonly SubscriptionLimits: SubscriptionLimits;
  readonly SubscriptionArn?: string;
};

export const Subscription = Schema.Struct({
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TimeCommitmentInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  AutoRenew: Schema.optionalKey(AutoRenew),
  Limits: Schema.optionalKey(Schema.Array(Limit)),
  ProactiveEngagementStatus: Schema.optionalKey(ProactiveEngagementStatus),
  SubscriptionLimits: SubscriptionLimits,
  SubscriptionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  ),
}).annotate({ identifier: "Subscription" });

export type SubscriptionState = "ACTIVE" | "INACTIVE";

export const SubscriptionState = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
]).annotate({ identifier: "SubscriptionState" });

export type AttackVectorDescription = { readonly VectorType: string };

export const AttackVectorDescription = Schema.Struct({
  VectorType: Schema.String,
}).annotate({ identifier: "AttackVectorDescription" });

export type AttackSummary = {
  readonly AttackId?: string;
  readonly ResourceArn?: string;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly AttackVectors?: globalThis.ReadonlyArray<AttackVectorDescription>;
};

export const AttackSummary = Schema.Struct({
  AttackId: Schema.optionalKey(Schema.String),
  ResourceArn: Schema.optionalKey(Schema.String),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  AttackVectors: Schema.optionalKey(Schema.Array(AttackVectorDescription)),
}).annotate({ identifier: "AttackSummary" });

export type InclusionProtectionGroupFilters = {
  readonly ProtectionGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Patterns?: globalThis.ReadonlyArray<ProtectionGroupPattern>;
  readonly ResourceTypes?: globalThis.ReadonlyArray<ProtectedResourceType>;
  readonly Aggregations?: globalThis.ReadonlyArray<ProtectionGroupAggregation>;
};

export const InclusionProtectionGroupFilters = Schema.Struct({
  ProtectionGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Patterns: Schema.optionalKey(
    Schema.Array(ProtectionGroupPattern)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  ResourceTypes: Schema.optionalKey(
    Schema.Array(ProtectedResourceType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Aggregations: Schema.optionalKey(
    Schema.Array(ProtectionGroupAggregation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "InclusionProtectionGroupFilters" });

export type InclusionProtectionFilters = {
  readonly ResourceArns?: globalThis.ReadonlyArray<string>;
  readonly ProtectionNames?: globalThis.ReadonlyArray<string>;
  readonly ResourceTypes?: globalThis.ReadonlyArray<ProtectedResourceType>;
};

export const InclusionProtectionFilters = Schema.Struct({
  ResourceArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
            expected: "a string matching the RegExp ^arn:aws",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  ProtectionNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[ a-zA-Z0-9_\\\\.\\\\-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[ a-zA-Z0-9_\\\\.\\\\-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  ResourceTypes: Schema.optionalKey(
    Schema.Array(ProtectedResourceType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "InclusionProtectionFilters" });

export type AssociateDRTLogBucketRequest = { readonly LogBucket: string };

export const AssociateDRTLogBucketRequest = Schema.Struct({
  LogBucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
      }),
    ),
});

export type AccessDeniedForDependencyException = { readonly message?: string };

export const AccessDeniedForDependencyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidOperationException = { readonly message?: string };

export const InvalidOperationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidParameterException = {
  readonly message?: string;
  readonly reason?: ValidationExceptionReason;
  readonly fields?: globalThis.ReadonlyArray<ValidationExceptionField>;
};

export const InvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(ValidationExceptionReason),
  fields: Schema.optionalKey(Schema.Array(ValidationExceptionField)),
});

export type LimitsExceededException = {
  readonly message?: string;
  readonly Type?: string;
  readonly Limit?: number;
};

export const LimitsExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type NoAssociatedRoleException = { readonly message?: string };

export const NoAssociatedRoleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OptimisticLockException = { readonly message?: string };

export const OptimisticLockException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = {
  readonly message?: string;
  readonly resourceType?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  resourceType: Schema.optionalKey(Schema.String),
});

export type InternalErrorException = { readonly message?: string };

export const InternalErrorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AssociateDRTRoleRequest = { readonly RoleArn: string };

export const AssociateDRTRoleRequest = Schema.Struct({
  RoleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      }),
    ),
});

export type AssociateHealthCheckRequest = {
  readonly ProtectionId: string;
  readonly HealthCheckArn: string;
};

export const AssociateHealthCheckRequest = Schema.Struct({
  ProtectionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
  HealthCheckArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:aws:route53:::healthcheck\\/\\S{36}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:route53:::healthcheck\\/\\S{36}$",
      }),
    ),
});

export type InvalidResourceException = { readonly message?: string };

export const InvalidResourceException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AssociateProactiveEngagementDetailsRequest = {
  readonly EmergencyContactList: globalThis.ReadonlyArray<EmergencyContact>;
};

export const AssociateProactiveEngagementDetailsRequest = Schema.Struct({
  EmergencyContactList: Schema.Array(EmergencyContact)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
});

export type CreateProtectionRequest = {
  readonly Name: string;
  readonly ResourceArn: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateProtectionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[ a-zA-Z0-9_\\\\.\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[ a-zA-Z0-9_\\\\.\\\\-]*$",
      }),
    ),
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
        expected: "a string matching the RegExp ^arn:aws",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type CreateProtectionResponse = { readonly ProtectionId?: string };

export const CreateProtectionResponse = Schema.Struct({
  ProtectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
        }),
      ),
  ),
});

export type ResourceAlreadyExistsException = {
  readonly message?: string;
  readonly resourceType?: string;
};

export const ResourceAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  resourceType: Schema.optionalKey(Schema.String),
});

export type CreateProtectionGroupRequest = {
  readonly ProtectionGroupId: string;
  readonly Aggregation: ProtectionGroupAggregation;
  readonly Pattern: ProtectionGroupPattern;
  readonly ResourceType?: ProtectedResourceType;
  readonly Members?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateProtectionGroupRequest = Schema.Struct({
  ProtectionGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
  Aggregation: ProtectionGroupAggregation,
  Pattern: ProtectionGroupPattern,
  ResourceType: Schema.optionalKey(ProtectedResourceType),
  Members: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
            expected: "a string matching the RegExp ^arn:aws",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type CreateSubscriptionRequest = { readonly [x: string]: never };

export const CreateSubscriptionRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DeleteProtectionRequest = { readonly ProtectionId: string };

export const DeleteProtectionRequest = Schema.Struct({
  ProtectionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
});

export type DeleteProtectionGroupRequest = {
  readonly ProtectionGroupId: string;
};

export const DeleteProtectionGroupRequest = Schema.Struct({
  ProtectionGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
});

export type DeleteSubscriptionRequest = { readonly [x: string]: never };

export const DeleteSubscriptionRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type LockedSubscriptionException = { readonly message?: string };

export const LockedSubscriptionException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeAttackRequest = { readonly AttackId: string };

export const DescribeAttackRequest = Schema.Struct({
  AttackId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
});

export type DescribeAttackResponse = { readonly Attack?: AttackDetail };

export const DescribeAttackResponse = Schema.Struct({
  Attack: Schema.optionalKey(AttackDetail),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeAttackStatisticsRequest = { readonly [x: string]: never };

export const DescribeAttackStatisticsRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeAttackStatisticsResponse = {
  readonly TimeRange: TimeRange;
  readonly DataItems: globalThis.ReadonlyArray<AttackStatisticsDataItem>;
};

export const DescribeAttackStatisticsResponse = Schema.Struct({
  TimeRange: TimeRange,
  DataItems: Schema.Array(AttackStatisticsDataItem),
});

export type DescribeDRTAccessRequest = { readonly [x: string]: never };

export const DescribeDRTAccessRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeDRTAccessResponse = {
  readonly RoleArn?: string;
  readonly LogBucketList?: globalThis.ReadonlyArray<string>;
};

export const DescribeDRTAccessResponse = Schema.Struct({
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
        }),
      ),
  ),
  LogBucketList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type DescribeEmergencyContactSettingsRequest = {
  readonly [x: string]: never;
};

export const DescribeEmergencyContactSettingsRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeEmergencyContactSettingsResponse = {
  readonly EmergencyContactList?: globalThis.ReadonlyArray<EmergencyContact>;
};

export const DescribeEmergencyContactSettingsResponse = Schema.Struct({
  EmergencyContactList: Schema.optionalKey(
    Schema.Array(EmergencyContact)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type DescribeProtectionRequest = {
  readonly ProtectionId?: string;
  readonly ResourceArn?: string;
};

export const DescribeProtectionRequest = Schema.Struct({
  ProtectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
        }),
      ),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  ),
});

export type DescribeProtectionResponse = { readonly Protection?: Protection };

export const DescribeProtectionResponse = Schema.Struct({
  Protection: Schema.optionalKey(Protection),
});

export type DescribeProtectionGroupRequest = {
  readonly ProtectionGroupId: string;
};

export const DescribeProtectionGroupRequest = Schema.Struct({
  ProtectionGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
});

export type DescribeProtectionGroupResponse = {
  readonly ProtectionGroup: ProtectionGroup;
};

export const DescribeProtectionGroupResponse = Schema.Struct({
  ProtectionGroup: ProtectionGroup,
});

export type DescribeSubscriptionRequest = { readonly [x: string]: never };

export const DescribeSubscriptionRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeSubscriptionResponse = {
  readonly Subscription?: Subscription;
};

export const DescribeSubscriptionResponse = Schema.Struct({
  Subscription: Schema.optionalKey(Subscription),
});

export type DisableApplicationLayerAutomaticResponseRequest = {
  readonly ResourceArn: string;
};

export const DisableApplicationLayerAutomaticResponseRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
        expected: "a string matching the RegExp ^arn:aws",
      }),
    ),
});

export type DisableProactiveEngagementRequest = { readonly [x: string]: never };

export const DisableProactiveEngagementRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DisassociateDRTLogBucketRequest = { readonly LogBucket: string };

export const DisassociateDRTLogBucketRequest = Schema.Struct({
  LogBucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
      }),
    ),
});

export type DisassociateDRTRoleRequest = { readonly [x: string]: never };

export const DisassociateDRTRoleRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DisassociateHealthCheckRequest = {
  readonly ProtectionId: string;
  readonly HealthCheckArn: string;
};

export const DisassociateHealthCheckRequest = Schema.Struct({
  ProtectionId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
  HealthCheckArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:aws:route53:::healthcheck\\/\\S{36}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:route53:::healthcheck\\/\\S{36}$",
      }),
    ),
});

export type EnableApplicationLayerAutomaticResponseRequest = {
  readonly ResourceArn: string;
  readonly Action: ResponseAction;
};

export const EnableApplicationLayerAutomaticResponseRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
        expected: "a string matching the RegExp ^arn:aws",
      }),
    ),
  Action: ResponseAction,
});

export type EnableProactiveEngagementRequest = { readonly [x: string]: never };

export const EnableProactiveEngagementRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetSubscriptionStateRequest = { readonly [x: string]: never };

export const GetSubscriptionStateRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetSubscriptionStateResponse = {
  readonly SubscriptionState: SubscriptionState;
};

export const GetSubscriptionStateResponse = Schema.Struct({
  SubscriptionState: SubscriptionState,
});

export type ListAttacksRequest = {
  readonly ResourceArns?: globalThis.ReadonlyArray<string>;
  readonly StartTime?: TimeRange;
  readonly EndTime?: TimeRange;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAttacksRequest = Schema.Struct({
  ResourceArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
            expected: "a string matching the RegExp ^arn:aws",
          }),
        ),
    ),
  ),
  StartTime: Schema.optionalKey(TimeRange),
  EndTime: Schema.optionalKey(TimeRange),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
});

export type ListAttacksResponse = {
  readonly AttackSummaries?: globalThis.ReadonlyArray<AttackSummary>;
  readonly NextToken?: string;
};

export const ListAttacksResponse = Schema.Struct({
  AttackSummaries: Schema.optionalKey(Schema.Array(AttackSummary)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
});

export type ListProtectionGroupsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly InclusionFilters?: InclusionProtectionGroupFilters;
};

export const ListProtectionGroupsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  InclusionFilters: Schema.optionalKey(InclusionProtectionGroupFilters),
});

export type ListProtectionGroupsResponse = {
  readonly ProtectionGroups: globalThis.ReadonlyArray<ProtectionGroup>;
  readonly NextToken?: string;
};

export const ListProtectionGroupsResponse = Schema.Struct({
  ProtectionGroups: Schema.Array(ProtectionGroup),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
});

export type InvalidPaginationTokenException = { readonly message?: string };

export const InvalidPaginationTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListProtectionsRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly InclusionFilters?: InclusionProtectionFilters;
};

export const ListProtectionsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  InclusionFilters: Schema.optionalKey(InclusionProtectionFilters),
});

export type ListProtectionsResponse = {
  readonly Protections?: globalThis.ReadonlyArray<Protection>;
  readonly NextToken?: string;
};

export const ListProtectionsResponse = Schema.Struct({
  Protections: Schema.optionalKey(Schema.Array(Protection)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
});

export type ListResourcesInProtectionGroupRequest = {
  readonly ProtectionGroupId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListResourcesInProtectionGroupRequest = Schema.Struct({
  ProtectionGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
});

export type ListResourcesInProtectionGroupResponse = {
  readonly ResourceArns: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListResourcesInProtectionGroupResponse = Schema.Struct({
  ResourceArns: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
          expected: "a string matching the RegExp ^arn:aws",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
});

export type ListTagsForResourceRequest = { readonly ResourceARN: string };

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
        expected: "a string matching the RegExp ^arn:aws",
      }),
    ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type TagResourceRequest = {
  readonly ResourceARN: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
        expected: "a string matching the RegExp ^arn:aws",
      }),
    ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
});

export type UntagResourceRequest = {
  readonly ResourceARN: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
        expected: "a string matching the RegExp ^arn:aws",
      }),
    ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
});

export type UpdateApplicationLayerAutomaticResponseRequest = {
  readonly ResourceArn: string;
  readonly Action: ResponseAction;
};

export const UpdateApplicationLayerAutomaticResponseRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
        expected: "a string matching the RegExp ^arn:aws",
      }),
    ),
  Action: ResponseAction,
});

export type UpdateEmergencyContactSettingsRequest = {
  readonly EmergencyContactList?: globalThis.ReadonlyArray<EmergencyContact>;
};

export const UpdateEmergencyContactSettingsRequest = Schema.Struct({
  EmergencyContactList: Schema.optionalKey(
    Schema.Array(EmergencyContact)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
});

export type UpdateProtectionGroupRequest = {
  readonly ProtectionGroupId: string;
  readonly Aggregation: ProtectionGroupAggregation;
  readonly Pattern: ProtectionGroupPattern;
  readonly ResourceType?: ProtectedResourceType;
  readonly Members?: globalThis.ReadonlyArray<string>;
};

export const UpdateProtectionGroupRequest = Schema.Struct({
  ProtectionGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\\\-]*$",
      }),
    ),
  Aggregation: ProtectionGroupAggregation,
  Pattern: ProtectionGroupPattern,
  ResourceType: Schema.optionalKey(ProtectedResourceType),
  Members: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")).annotate({
            expected: "a string matching the RegExp ^arn:aws",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
  ),
});

export type UpdateSubscriptionRequest = { readonly AutoRenew?: AutoRenew };

export const UpdateSubscriptionRequest = Schema.Struct({
  AutoRenew: Schema.optionalKey(AutoRenew),
});
