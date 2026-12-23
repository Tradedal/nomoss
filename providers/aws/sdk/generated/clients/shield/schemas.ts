// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws:route53:::healthcheck\\/\\S{36}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ a-zA-Z0-9_\\\\.\\\\-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+@\\S+\\.\\S+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s\\.\\-,:/()+@]*$", "u")),
);

export const AccessDeniedForDependencyException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(Schema_String),
    }),
  );

export type AccessDeniedForDependencyException =
  typeof AccessDeniedForDependencyException.Type;

export const InvalidOperationException = AccessDeniedForDependencyException;

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const LimitsExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    Type: optionalKey(Schema_String),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }),
);

export type LimitsExceededException = typeof LimitsExceededException.Type;

export const NoAssociatedRoleException = AccessDeniedForDependencyException;

export type NoAssociatedRoleException = typeof NoAssociatedRoleException.Type;

export const OptimisticLockException = AccessDeniedForDependencyException;

export type OptimisticLockException = typeof OptimisticLockException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    resourceType: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InternalErrorException = AccessDeniedForDependencyException;

export type InternalErrorException = typeof InternalErrorException.Type;

export const InvalidResourceException = AccessDeniedForDependencyException;

export type InvalidResourceException = typeof InvalidResourceException.Type;

export const ResourceAlreadyExistsException = ResourceNotFoundException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const CreateSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type CreateSubscriptionRequest = typeof CreateSubscriptionRequest.Type;

export const DeleteSubscriptionRequest = CreateSubscriptionRequest;

export type DeleteSubscriptionRequest = typeof DeleteSubscriptionRequest.Type;

export const LockedSubscriptionException = AccessDeniedForDependencyException;

export type LockedSubscriptionException =
  typeof LockedSubscriptionException.Type;

export const AccessDeniedException = AccessDeniedForDependencyException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DescribeAttackStatisticsRequest = CreateSubscriptionRequest;

export type DescribeAttackStatisticsRequest =
  typeof DescribeAttackStatisticsRequest.Type;

export const DescribeDRTAccessRequest = CreateSubscriptionRequest;

export type DescribeDRTAccessRequest = typeof DescribeDRTAccessRequest.Type;

export const DescribeEmergencyContactSettingsRequest =
  CreateSubscriptionRequest;

export type DescribeEmergencyContactSettingsRequest =
  typeof DescribeEmergencyContactSettingsRequest.Type;

export const DescribeSubscriptionRequest = CreateSubscriptionRequest;

export type DescribeSubscriptionRequest =
  typeof DescribeSubscriptionRequest.Type;

export const DisableProactiveEngagementRequest = CreateSubscriptionRequest;

export type DisableProactiveEngagementRequest =
  typeof DisableProactiveEngagementRequest.Type;

export const DisassociateDRTRoleRequest = CreateSubscriptionRequest;

export type DisassociateDRTRoleRequest = typeof DisassociateDRTRoleRequest.Type;

export const EnableProactiveEngagementRequest = CreateSubscriptionRequest;

export type EnableProactiveEngagementRequest =
  typeof EnableProactiveEngagementRequest.Type;

export const GetSubscriptionStateRequest = CreateSubscriptionRequest;

export type GetSubscriptionStateRequest =
  typeof GetSubscriptionStateRequest.Type;

export const InvalidPaginationTokenException =
  AccessDeniedForDependencyException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const LogBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "LogBucket" }),
  ),
);

export type LogBucket = typeof LogBucket.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FIELD_VALIDATION_FAILED"), Literal("OTHER")]).annotate({
    identifier: "ValidationExceptionReason",
  }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ProtectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "ProtectionId" }),
  ),
);

export type ProtectionId = typeof ProtectionId.Type;

export const HealthCheckArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "HealthCheckArn" }),
  ),
);

export type HealthCheckArn = typeof HealthCheckArn.Type;

export const ProtectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "ProtectionName" }),
  ),
);

export type ProtectionName = typeof ProtectionName.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ProtectionGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "ProtectionGroupId" }),
  ),
);

export type ProtectionGroupId = typeof ProtectionGroupId.Type;

export const ProtectionGroupAggregation = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUM"), Literal("MEAN"), Literal("MAX")]).annotate({
    identifier: "ProtectionGroupAggregation",
  }),
);

export type ProtectionGroupAggregation = typeof ProtectionGroupAggregation.Type;

export const ProtectionGroupPattern = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALL"),
    Literal("ARBITRARY"),
    Literal("BY_RESOURCE_TYPE"),
  ]).annotate({ identifier: "ProtectionGroupPattern" }),
);

export type ProtectionGroupPattern = typeof ProtectionGroupPattern.Type;

export const ProtectedResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLOUDFRONT_DISTRIBUTION"),
    Literal("ROUTE_53_HOSTED_ZONE"),
    Literal("ELASTIC_IP_ALLOCATION"),
    Literal("CLASSIC_LOAD_BALANCER"),
    Literal("APPLICATION_LOAD_BALANCER"),
    Literal("GLOBAL_ACCELERATOR"),
  ]).annotate({ identifier: "ProtectedResourceType" }),
);

export type ProtectedResourceType = typeof ProtectedResourceType.Type;

export const AttackId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "AttackId" }),
  ),
);

export type AttackId = typeof AttackId.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromInclusive: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ToExclusive: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const SubscriptionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE")]).annotate({
    identifier: "SubscriptionState",
  }),
);

export type SubscriptionState = typeof SubscriptionState.Type;

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_7.annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Token.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const AutoRenew = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "AutoRenew",
  }),
);

export type AutoRenew = typeof AutoRenew.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(150),
    schemaPattern_8.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof EmailAddress.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16),
    schemaPattern_9.annotate({ identifier: "PhoneNumber" }),
  ),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const ContactNotes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "ContactNotes" }),
  ),
);

export type ContactNotes = typeof ContactNotes.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SummarizedCounter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Max: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Average: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Sum: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    N: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Unit: optionalKey(Schema_String),
  }).annotate({ identifier: "SummarizedCounter" }),
);

export type SummarizedCounter = typeof SummarizedCounter.Type;

export const Mitigation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MitigationName: optionalKey(Schema_String),
  }).annotate({ identifier: "Mitigation" }),
);

export type Mitigation = typeof Mitigation.Type;

export const Limit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(Schema_String),
    Max: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "Limit" }),
);

export type Limit = typeof Limit.Type;

export const ProactiveEngagementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED"), Literal("PENDING")]).annotate(
    { identifier: "ProactiveEngagementStatus" },
  ),
);

export type ProactiveEngagementStatus = typeof ProactiveEngagementStatus.Type;

export const BlockAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "BlockAction" }),
);

export type BlockAction = typeof BlockAction.Type;

export const CountAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CountAction" }),
);

export type CountAction = typeof CountAction.Type;

export const AttackVectorDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VectorType: Schema_String,
  }).annotate({ identifier: "AttackVectorDescription" }),
);

export type AttackVectorDescription = typeof AttackVectorDescription.Type;

export const SubResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IP"), Literal("URL")]).annotate({
    identifier: "SubResourceType",
  }),
);

export type SubResourceType = typeof SubResourceType.Type;

export const AttackLayer = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NETWORK"), Literal("APPLICATION")]).annotate({
    identifier: "AttackLayer",
  }),
);

export type AttackLayer = typeof AttackLayer.Type;

export const AttackPropertyIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DESTINATION_URL"),
    Literal("REFERRER"),
    Literal("SOURCE_ASN"),
    Literal("SOURCE_COUNTRY"),
    Literal("SOURCE_IP_ADDRESS"),
    Literal("SOURCE_USER_AGENT"),
    Literal("WORDPRESS_PINGBACK_REFLECTOR"),
    Literal("WORDPRESS_PINGBACK_SOURCE"),
  ]).annotate({ identifier: "AttackPropertyIdentifier" }),
);

export type AttackPropertyIdentifier = typeof AttackPropertyIdentifier.Type;

export const Contributor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Value: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "Contributor" }),
);

export type Contributor = typeof Contributor.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BITS"),
    Literal("BYTES"),
    Literal("PACKETS"),
    Literal("REQUESTS"),
  ]).annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const AttackVolumeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Max: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AttackVolumeStatistics" }),
);

export type AttackVolumeStatistics = typeof AttackVolumeStatistics.Type;

export const ApplicationLayerAutomaticResponseStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "ApplicationLayerAutomaticResponseStatus",
    }),
  );

export type ApplicationLayerAutomaticResponseStatus =
  typeof ApplicationLayerAutomaticResponseStatus.Type;

export const ProtectionGroupArbitraryPatternLimits =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxMembers: Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
      ),
    }).annotate({ identifier: "ProtectionGroupArbitraryPatternLimits" }),
  );

export type ProtectionGroupArbitraryPatternLimits =
  typeof ProtectionGroupArbitraryPatternLimits.Type;

export const AssociateDRTLogBucketRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LogBucket: LogBucket,
    }),
);

export type AssociateDRTLogBucketRequest =
  typeof AssociateDRTLogBucketRequest.Type;

export const DisassociateDRTLogBucketRequest = AssociateDRTLogBucketRequest;

export type DisassociateDRTLogBucketRequest =
  typeof DisassociateDRTLogBucketRequest.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    reason: optionalKey(ValidationExceptionReason),
    fields: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const AssociateDRTRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: RoleArn,
  }),
);

export type AssociateDRTRoleRequest = typeof AssociateDRTRoleRequest.Type;

export const DescribeDRTAccessResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: optionalKey(RoleArn),
    LogBucketList: optionalKey(
      Schema_Array(LogBucket).check(isMinLength(0), isMaxLength(10)),
    ),
  }),
);

export type DescribeDRTAccessResponse = typeof DescribeDRTAccessResponse.Type;

export const CreateProtectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProtectionId: optionalKey(ProtectionId),
  }),
);

export type CreateProtectionResponse = typeof CreateProtectionResponse.Type;

export const DeleteProtectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProtectionId: ProtectionId,
  }),
);

export type DeleteProtectionRequest = typeof DeleteProtectionRequest.Type;

export const AssociateHealthCheckRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectionId: ProtectionId,
      HealthCheckArn: HealthCheckArn,
    }),
);

export type AssociateHealthCheckRequest =
  typeof AssociateHealthCheckRequest.Type;

export const DisassociateHealthCheckRequest = AssociateHealthCheckRequest;

export type DisassociateHealthCheckRequest =
  typeof DisassociateHealthCheckRequest.Type;

export const DescribeProtectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProtectionId: optionalKey(ProtectionId),
    ResourceArn: optionalKey(ResourceArn),
  }),
);

export type DescribeProtectionRequest = typeof DescribeProtectionRequest.Type;

export const DisableApplicationLayerAutomaticResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: ResourceArn,
    }),
  );

export type DisableApplicationLayerAutomaticResponseRequest =
  typeof DisableApplicationLayerAutomaticResponseRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DeleteProtectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectionGroupId: ProtectionGroupId,
    }),
);

export type DeleteProtectionGroupRequest =
  typeof DeleteProtectionGroupRequest.Type;

export const DescribeProtectionGroupRequest = DeleteProtectionGroupRequest;

export type DescribeProtectionGroupRequest =
  typeof DescribeProtectionGroupRequest.Type;

export const UpdateProtectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectionGroupId: ProtectionGroupId,
      Aggregation: ProtectionGroupAggregation,
      Pattern: ProtectionGroupPattern,
      ResourceType: optionalKey(ProtectedResourceType),
      Members: optionalKey(
        Schema_Array(ResourceArn).check(isMinLength(0), isMaxLength(10000)),
      ),
    }),
);

export type UpdateProtectionGroupRequest =
  typeof UpdateProtectionGroupRequest.Type;

export const ProtectionGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProtectionGroupId: ProtectionGroupId,
    Aggregation: ProtectionGroupAggregation,
    Pattern: ProtectionGroupPattern,
    ResourceType: optionalKey(ProtectedResourceType),
    Members: Schema_Array(ResourceArn).check(
      isMinLength(0),
      isMaxLength(10000),
    ),
    ProtectionGroupArn: optionalKey(ResourceArn),
  }).annotate({ identifier: "ProtectionGroup" }),
);

export type ProtectionGroup = typeof ProtectionGroup.Type;

export const InclusionProtectionGroupFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectionGroupIds: optionalKey(
        Schema_Array(ProtectionGroupId).check(isMinLength(1), isMaxLength(1)),
      ),
      Patterns: optionalKey(
        Schema_Array(ProtectionGroupPattern).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
      ResourceTypes: optionalKey(
        Schema_Array(ProtectedResourceType).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
      Aggregations: optionalKey(
        Schema_Array(ProtectionGroupAggregation).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }).annotate({ identifier: "InclusionProtectionGroupFilters" }),
);

export type InclusionProtectionGroupFilters =
  typeof InclusionProtectionGroupFilters.Type;

export const InclusionProtectionFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArns: optionalKey(
      Schema_Array(ResourceArn).check(isMinLength(1), isMaxLength(1)),
    ),
    ProtectionNames: optionalKey(
      Schema_Array(ProtectionName).check(isMinLength(1), isMaxLength(1)),
    ),
    ResourceTypes: optionalKey(
      Schema_Array(ProtectedResourceType).check(isMinLength(1), isMaxLength(1)),
    ),
  }).annotate({ identifier: "InclusionProtectionFilters" }),
);

export type InclusionProtectionFilters = typeof InclusionProtectionFilters.Type;

export const DescribeAttackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttackId: AttackId,
  }),
);

export type DescribeAttackRequest = typeof DescribeAttackRequest.Type;

export const GetSubscriptionStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionState: SubscriptionState,
    }),
);

export type GetSubscriptionStateResponse =
  typeof GetSubscriptionStateResponse.Type;

export const ListAttacksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArns: optionalKey(Schema_Array(ResourceArn)),
    StartTime: optionalKey(TimeRange),
    EndTime: optionalKey(TimeRange),
    NextToken: optionalKey(Token),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  }),
);

export type ListAttacksRequest = typeof ListAttacksRequest.Type;

export const ListResourcesInProtectionGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProtectionGroupId: ProtectionGroupId,
      NextToken: optionalKey(Token),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    }),
  );

export type ListResourcesInProtectionGroupRequest =
  typeof ListResourcesInProtectionGroupRequest.Type;

export const ListResourcesInProtectionGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArns: Schema_Array(ResourceArn),
      NextToken: optionalKey(Token),
    }),
  );

export type ListResourcesInProtectionGroupResponse =
  typeof ListResourcesInProtectionGroupResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoRenew: optionalKey(AutoRenew),
  }),
);

export type UpdateSubscriptionRequest = typeof UpdateSubscriptionRequest.Type;

export const EmergencyContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailAddress: EmailAddress,
    PhoneNumber: optionalKey(PhoneNumber),
    ContactNotes: optionalKey(ContactNotes),
  }).annotate({ identifier: "EmergencyContact" }),
);

export type EmergencyContact = typeof EmergencyContact.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKey),
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SummarizedAttackVector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VectorType: Schema_String,
    VectorCounters: optionalKey(Schema_Array(SummarizedCounter)),
  }).annotate({ identifier: "SummarizedAttackVector" }),
);

export type SummarizedAttackVector = typeof SummarizedAttackVector.Type;

export const ProtectionLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProtectedResourceTypeLimits: Schema_Array(Limit),
  }).annotate({ identifier: "ProtectionLimits" }),
);

export type ProtectionLimits = typeof ProtectionLimits.Type;

export const ResponseAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Block: optionalKey(BlockAction),
    Count: optionalKey(CountAction),
  }).annotate({ identifier: "ResponseAction" }),
);

export type ResponseAction = typeof ResponseAction.Type;

export const AttackSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttackId: optionalKey(Schema_String),
    ResourceArn: optionalKey(Schema_String),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AttackVectors: optionalKey(Schema_Array(AttackVectorDescription)),
  }).annotate({ identifier: "AttackSummary" }),
);

export type AttackSummary = typeof AttackSummary.Type;

export const AttackProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttackLayer: optionalKey(AttackLayer),
    AttackPropertyIdentifier: optionalKey(AttackPropertyIdentifier),
    TopContributors: optionalKey(Schema_Array(Contributor)),
    Unit: optionalKey(Unit),
    Total: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "AttackProperty" }),
);

export type AttackProperty = typeof AttackProperty.Type;

export const AttackVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BitsPerSecond: optionalKey(AttackVolumeStatistics),
    PacketsPerSecond: optionalKey(AttackVolumeStatistics),
    RequestsPerSecond: optionalKey(AttackVolumeStatistics),
  }).annotate({ identifier: "AttackVolume" }),
);

export type AttackVolume = typeof AttackVolume.Type;

export const ProtectionGroupPatternTypeLimits =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ArbitraryPatternLimits: ProtectionGroupArbitraryPatternLimits,
    }).annotate({ identifier: "ProtectionGroupPatternTypeLimits" }),
  );

export type ProtectionGroupPatternTypeLimits =
  typeof ProtectionGroupPatternTypeLimits.Type;

export const DescribeProtectionGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectionGroup: ProtectionGroup,
    }),
);

export type DescribeProtectionGroupResponse =
  typeof DescribeProtectionGroupResponse.Type;

export const ListProtectionGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectionGroups: Schema_Array(ProtectionGroup),
      NextToken: optionalKey(Token),
    }),
);

export type ListProtectionGroupsResponse =
  typeof ListProtectionGroupsResponse.Type;

export const ListProtectionGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Token),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      InclusionFilters: optionalKey(InclusionProtectionGroupFilters),
    }),
);

export type ListProtectionGroupsRequest =
  typeof ListProtectionGroupsRequest.Type;

export const ListProtectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Token),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    InclusionFilters: optionalKey(InclusionProtectionFilters),
  }),
);

export type ListProtectionsRequest = typeof ListProtectionsRequest.Type;

export const AssociateProactiveEngagementDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmergencyContactList: Schema_Array(EmergencyContact).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    }),
  );

export type AssociateProactiveEngagementDetailsRequest =
  typeof AssociateProactiveEngagementDetailsRequest.Type;

export const DescribeEmergencyContactSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmergencyContactList: optionalKey(
        Schema_Array(EmergencyContact).check(isMinLength(0), isMaxLength(10)),
      ),
    }),
  );

export type DescribeEmergencyContactSettingsResponse =
  typeof DescribeEmergencyContactSettingsResponse.Type;

export const UpdateEmergencyContactSettingsRequest =
  DescribeEmergencyContactSettingsResponse;

export type UpdateEmergencyContactSettingsRequest =
  typeof UpdateEmergencyContactSettingsRequest.Type;

export const CreateProtectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ProtectionName,
    ResourceArn: ResourceArn,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateProtectionRequest = typeof CreateProtectionRequest.Type;

export const CreateProtectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProtectionGroupId: ProtectionGroupId,
      Aggregation: ProtectionGroupAggregation,
      Pattern: ProtectionGroupPattern,
      ResourceType: optionalKey(ProtectedResourceType),
      Members: optionalKey(
        Schema_Array(ResourceArn).check(isMinLength(0), isMaxLength(10000)),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateProtectionGroupRequest =
  typeof CreateProtectionGroupRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceArn,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const SubResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(SubResourceType),
    Id: optionalKey(Schema_String),
    AttackVectors: optionalKey(Schema_Array(SummarizedAttackVector)),
    Counters: optionalKey(Schema_Array(SummarizedCounter)),
  }).annotate({ identifier: "SubResourceSummary" }),
);

export type SubResourceSummary = typeof SubResourceSummary.Type;

export const EnableApplicationLayerAutomaticResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: ResourceArn,
      Action: ResponseAction,
    }),
  );

export type EnableApplicationLayerAutomaticResponseRequest =
  typeof EnableApplicationLayerAutomaticResponseRequest.Type;

export const UpdateApplicationLayerAutomaticResponseRequest =
  EnableApplicationLayerAutomaticResponseRequest;

export type UpdateApplicationLayerAutomaticResponseRequest =
  typeof UpdateApplicationLayerAutomaticResponseRequest.Type;

export const ApplicationLayerAutomaticResponseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: ApplicationLayerAutomaticResponseStatus,
      Action: ResponseAction,
    }).annotate({
      identifier: "ApplicationLayerAutomaticResponseConfiguration",
    }),
  );

export type ApplicationLayerAutomaticResponseConfiguration =
  typeof ApplicationLayerAutomaticResponseConfiguration.Type;

export const ListAttacksResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttackSummaries: optionalKey(Schema_Array(AttackSummary)),
    NextToken: optionalKey(Token),
  }),
);

export type ListAttacksResponse = typeof ListAttacksResponse.Type;

export const AttackStatisticsDataItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttackVolume: optionalKey(AttackVolume),
    AttackCount: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
    ),
  }).annotate({ identifier: "AttackStatisticsDataItem" }),
);

export type AttackStatisticsDataItem = typeof AttackStatisticsDataItem.Type;

export const ProtectionGroupLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxProtectionGroups: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(isInt()),
    PatternTypeLimits: ProtectionGroupPatternTypeLimits,
  }).annotate({ identifier: "ProtectionGroupLimits" }),
);

export type ProtectionGroupLimits = typeof ProtectionGroupLimits.Type;

export const AttackDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttackId: optionalKey(AttackId),
    ResourceArn: optionalKey(ResourceArn),
    SubResources: optionalKey(Schema_Array(SubResourceSummary)),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AttackCounters: optionalKey(Schema_Array(SummarizedCounter)),
    AttackProperties: optionalKey(Schema_Array(AttackProperty)),
    Mitigations: optionalKey(Schema_Array(Mitigation)),
  }).annotate({ identifier: "AttackDetail" }),
);

export type AttackDetail = typeof AttackDetail.Type;

export const Protection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ProtectionId),
    Name: optionalKey(ProtectionName),
    ResourceArn: optionalKey(ResourceArn),
    HealthCheckIds: optionalKey(Schema_Array(Schema_String)),
    ProtectionArn: optionalKey(ResourceArn),
    ApplicationLayerAutomaticResponseConfiguration: optionalKey(
      ApplicationLayerAutomaticResponseConfiguration,
    ),
  }).annotate({ identifier: "Protection" }),
);

export type Protection = typeof Protection.Type;

export const DescribeAttackStatisticsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TimeRange: TimeRange,
      DataItems: Schema_Array(AttackStatisticsDataItem),
    }),
  );

export type DescribeAttackStatisticsResponse =
  typeof DescribeAttackStatisticsResponse.Type;

export const SubscriptionLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProtectionLimits: ProtectionLimits,
    ProtectionGroupLimits: ProtectionGroupLimits,
  }).annotate({ identifier: "SubscriptionLimits" }),
);

export type SubscriptionLimits = typeof SubscriptionLimits.Type;

export const DescribeAttackResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attack: optionalKey(AttackDetail),
  }),
);

export type DescribeAttackResponse = typeof DescribeAttackResponse.Type;

export const DescribeProtectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Protection: optionalKey(Protection),
  }),
);

export type DescribeProtectionResponse = typeof DescribeProtectionResponse.Type;

export const ListProtectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Protections: optionalKey(Schema_Array(Protection)),
    NextToken: optionalKey(Token),
  }),
);

export type ListProtectionsResponse = typeof ListProtectionsResponse.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TimeCommitmentInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    AutoRenew: optionalKey(AutoRenew),
    Limits: optionalKey(Schema_Array(Limit)),
    ProactiveEngagementStatus: optionalKey(ProactiveEngagementStatus),
    SubscriptionLimits: SubscriptionLimits,
    SubscriptionArn: optionalKey(ResourceArn),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const DescribeSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Subscription: optionalKey(Subscription),
    }),
);

export type DescribeSubscriptionResponse =
  typeof DescribeSubscriptionResponse.Type;
