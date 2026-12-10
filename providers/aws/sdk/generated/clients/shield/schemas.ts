// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([a-z]|(\\d(?!\\d{0,2}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})))([a-z\\d]|(\\.(?!(\\.|-)))|(-(?!\\.))){1,61}[a-z\\d]$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\\\-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws:route53:::healthcheck\\/\\S{36}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ a-zA-Z0-9_\\\\.\\\\-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:aws", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\S+@\\S+\\.\\S+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\s\\.\\-,:/()+@]*$", "u")),
);

export const AccessDeniedForDependencyException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
  );

export type AccessDeniedForDependencyException =
  typeof AccessDeniedForDependencyException.Type;

export const InvalidOperationException = AccessDeniedForDependencyException;

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const LimitsExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    Type: Schema.optionalKey(Schema.String),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type LimitsExceededException = typeof LimitsExceededException.Type;

export const NoAssociatedRoleException = AccessDeniedForDependencyException;

export type NoAssociatedRoleException = typeof NoAssociatedRoleException.Type;

export const OptimisticLockException = AccessDeniedForDependencyException;

export type OptimisticLockException = typeof OptimisticLockException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    resourceType: Schema.optionalKey(Schema.String),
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
  Schema.Record(Schema.String, Schema.Never),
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
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern.annotate({ identifier: "LogBucket" }),
  ),
);

export type LogBucket = typeof LogBucket.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FIELD_VALIDATION_FAILED"),
    Schema.Literal("OTHER"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    message: Schema.String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_2.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ProtectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ProtectionId" }),
  ),
);

export type ProtectionId = typeof ProtectionId.Type;

export const HealthCheckArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_4.annotate({ identifier: "HealthCheckArn" }),
  ),
);

export type HealthCheckArn = typeof HealthCheckArn.Type;

export const ProtectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ProtectionName" }),
  ),
);

export type ProtectionName = typeof ProtectionName.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_6.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ProtectionGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ProtectionGroupId" }),
  ),
);

export type ProtectionGroupId = typeof ProtectionGroupId.Type;

export const ProtectionGroupAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUM"),
    Schema.Literal("MEAN"),
    Schema.Literal("MAX"),
  ]).annotate({ identifier: "ProtectionGroupAggregation" }),
);

export type ProtectionGroupAggregation = typeof ProtectionGroupAggregation.Type;

export const ProtectionGroupPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL"),
    Schema.Literal("ARBITRARY"),
    Schema.Literal("BY_RESOURCE_TYPE"),
  ]).annotate({ identifier: "ProtectionGroupPattern" }),
);

export type ProtectionGroupPattern = typeof ProtectionGroupPattern.Type;

export const ProtectedResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CLOUDFRONT_DISTRIBUTION"),
    Schema.Literal("ROUTE_53_HOSTED_ZONE"),
    Schema.Literal("ELASTIC_IP_ALLOCATION"),
    Schema.Literal("CLASSIC_LOAD_BALANCER"),
    Schema.Literal("APPLICATION_LOAD_BALANCER"),
    Schema.Literal("GLOBAL_ACCELERATOR"),
  ]).annotate({ identifier: "ProtectedResourceType" }),
);

export type ProtectedResourceType = typeof ProtectedResourceType.Type;

export const AttackId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AttackId" }),
  ),
);

export type AttackId = typeof AttackId.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const SubscriptionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("INACTIVE")]).annotate(
    { identifier: "SubscriptionState" },
  ),
);

export type SubscriptionState = typeof SubscriptionState.Type;

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_7.annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Token.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const AutoRenew = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "AutoRenew" }),
);

export type AutoRenew = typeof AutoRenew.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(150).annotate({
      expected: "a string with at most 150 code points",
    }),
    schemaPattern_8.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof EmailAddress.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16).annotate({
      expected: "a string with at most 16 code points",
    }),
    schemaPattern_9.annotate({ identifier: "PhoneNumber" }),
  ),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const ContactNotes = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_10.annotate({ identifier: "ContactNotes" }),
  ),
);

export type ContactNotes = typeof ContactNotes.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SummarizedCounter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Average: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Sum: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    N: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Unit: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SummarizedCounter" }),
);

export type SummarizedCounter = typeof SummarizedCounter.Type;

export const Mitigation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MitigationName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Mitigation" }),
);

export type Mitigation = typeof Mitigation.Type;

export const Limit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(Schema.String),
    Max: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "Limit" }),
);

export type Limit = typeof Limit.Type;

export const ProactiveEngagementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
    Schema.Literal("PENDING"),
  ]).annotate({ identifier: "ProactiveEngagementStatus" }),
);

export type ProactiveEngagementStatus = typeof ProactiveEngagementStatus.Type;

export const BlockAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "BlockAction" }),
);

export type BlockAction = typeof BlockAction.Type;

export const CountAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CountAction" }),
);

export type CountAction = typeof CountAction.Type;

export const AttackVectorDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VectorType: Schema.String,
  }).annotate({ identifier: "AttackVectorDescription" }),
);

export type AttackVectorDescription = typeof AttackVectorDescription.Type;

export const SubResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("IP"), Schema.Literal("URL")]).annotate({
    identifier: "SubResourceType",
  }),
);

export type SubResourceType = typeof SubResourceType.Type;

export const AttackLayer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NETWORK"),
    Schema.Literal("APPLICATION"),
  ]).annotate({ identifier: "AttackLayer" }),
);

export type AttackLayer = typeof AttackLayer.Type;

export const AttackPropertyIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DESTINATION_URL"),
    Schema.Literal("REFERRER"),
    Schema.Literal("SOURCE_ASN"),
    Schema.Literal("SOURCE_COUNTRY"),
    Schema.Literal("SOURCE_IP_ADDRESS"),
    Schema.Literal("SOURCE_USER_AGENT"),
    Schema.Literal("WORDPRESS_PINGBACK_REFLECTOR"),
    Schema.Literal("WORDPRESS_PINGBACK_SOURCE"),
  ]).annotate({ identifier: "AttackPropertyIdentifier" }),
);

export type AttackPropertyIdentifier = typeof AttackPropertyIdentifier.Type;

export const Contributor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "Contributor" }),
);

export type Contributor = typeof Contributor.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("BITS"),
    Schema.Literal("BYTES"),
    Schema.Literal("PACKETS"),
    Schema.Literal("REQUESTS"),
  ]).annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const AttackVolumeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Max: Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "AttackVolumeStatistics" }),
);

export type AttackVolumeStatistics = typeof AttackVolumeStatistics.Type;

export const ApplicationLayerAutomaticResponseStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "ApplicationLayerAutomaticResponseStatus" }),
  );

export type ApplicationLayerAutomaticResponseStatus =
  typeof ApplicationLayerAutomaticResponseStatus.Type;

export const ProtectionGroupArbitraryPatternLimits =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxMembers: Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    }).annotate({ identifier: "ProtectionGroupArbitraryPatternLimits" }),
  );

export type ProtectionGroupArbitraryPatternLimits =
  typeof ProtectionGroupArbitraryPatternLimits.Type;

export const AssociateDRTLogBucketRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LogBucket: LogBucket,
    }),
);

export type AssociateDRTLogBucketRequest =
  typeof AssociateDRTLogBucketRequest.Type;

export const DisassociateDRTLogBucketRequest = AssociateDRTLogBucketRequest;

export type DisassociateDRTLogBucketRequest =
  typeof DisassociateDRTLogBucketRequest.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    reason: Schema.optionalKey(ValidationExceptionReason),
    fields: Schema.optionalKey(Schema.Array(ValidationExceptionField)),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const AssociateDRTRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleArn: RoleArn,
  }),
);

export type AssociateDRTRoleRequest = typeof AssociateDRTRoleRequest.Type;

export const DescribeDRTAccessResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleArn: Schema.optionalKey(RoleArn),
    LogBucketList: Schema.optionalKey(
      Schema.Array(LogBucket).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }),
);

export type DescribeDRTAccessResponse = typeof DescribeDRTAccessResponse.Type;

export const CreateProtectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProtectionId: Schema.optionalKey(ProtectionId),
  }),
);

export type CreateProtectionResponse = typeof CreateProtectionResponse.Type;

export const DeleteProtectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProtectionId: ProtectionId,
  }),
);

export type DeleteProtectionRequest = typeof DeleteProtectionRequest.Type;

export const AssociateHealthCheckRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
  Schema.Struct({
    ProtectionId: Schema.optionalKey(ProtectionId),
    ResourceArn: Schema.optionalKey(ResourceArn),
  }),
);

export type DescribeProtectionRequest = typeof DescribeProtectionRequest.Type;

export const DisableApplicationLayerAutomaticResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceArn: ResourceArn,
    }),
  );

export type DisableApplicationLayerAutomaticResponseRequest =
  typeof DisableApplicationLayerAutomaticResponseRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DeleteProtectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    Schema.Struct({
      ProtectionGroupId: ProtectionGroupId,
      Aggregation: ProtectionGroupAggregation,
      Pattern: ProtectionGroupPattern,
      ResourceType: Schema.optionalKey(ProtectedResourceType),
      Members: Schema.optionalKey(
        Schema.Array(ResourceArn).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10000).annotate({
            expected: "a value with a length of at most 10000",
          }),
        ),
      ),
    }),
);

export type UpdateProtectionGroupRequest =
  typeof UpdateProtectionGroupRequest.Type;

export const ProtectionGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProtectionGroupId: ProtectionGroupId,
    Aggregation: ProtectionGroupAggregation,
    Pattern: ProtectionGroupPattern,
    ResourceType: Schema.optionalKey(ProtectedResourceType),
    Members: Schema.Array(ResourceArn).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
    ProtectionGroupArn: Schema.optionalKey(ResourceArn),
  }).annotate({ identifier: "ProtectionGroup" }),
);

export type ProtectionGroup = typeof ProtectionGroup.Type;

export const InclusionProtectionGroupFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ProtectionGroupIds: Schema.optionalKey(
        Schema.Array(ProtectionGroupId).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      Patterns: Schema.optionalKey(
        Schema.Array(ProtectionGroupPattern).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      ResourceTypes: Schema.optionalKey(
        Schema.Array(ProtectedResourceType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      Aggregations: Schema.optionalKey(
        Schema.Array(ProtectionGroupAggregation).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }).annotate({ identifier: "InclusionProtectionGroupFilters" }),
);

export type InclusionProtectionGroupFilters =
  typeof InclusionProtectionGroupFilters.Type;

export const InclusionProtectionFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArns: Schema.optionalKey(
      Schema.Array(ResourceArn).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ProtectionNames: Schema.optionalKey(
      Schema.Array(ProtectionName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ResourceTypes: Schema.optionalKey(
      Schema.Array(ProtectedResourceType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }).annotate({ identifier: "InclusionProtectionFilters" }),
);

export type InclusionProtectionFilters = typeof InclusionProtectionFilters.Type;

export const DescribeAttackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttackId: AttackId,
  }),
);

export type DescribeAttackRequest = typeof DescribeAttackRequest.Type;

export const GetSubscriptionStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SubscriptionState: SubscriptionState,
    }),
);

export type GetSubscriptionStateResponse =
  typeof GetSubscriptionStateResponse.Type;

export const ListAttacksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArns: Schema.optionalKey(Schema.Array(ResourceArn)),
    StartTime: Schema.optionalKey(TimeRange),
    EndTime: Schema.optionalKey(TimeRange),
    NextToken: Schema.optionalKey(Token),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  }),
);

export type ListAttacksRequest = typeof ListAttacksRequest.Type;

export const ListResourcesInProtectionGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ProtectionGroupId: ProtectionGroupId,
      NextToken: Schema.optionalKey(Token),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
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
    Schema.Struct({
      ResourceArns: Schema.Array(ResourceArn),
      NextToken: Schema.optionalKey(Token),
    }),
  );

export type ListResourcesInProtectionGroupResponse =
  typeof ListResourcesInProtectionGroupResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceArn,
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutoRenew: Schema.optionalKey(AutoRenew),
  }),
);

export type UpdateSubscriptionRequest = typeof UpdateSubscriptionRequest.Type;

export const EmergencyContact = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EmailAddress: EmailAddress,
    PhoneNumber: Schema.optionalKey(PhoneNumber),
    ContactNotes: Schema.optionalKey(ContactNotes),
  }).annotate({ identifier: "EmergencyContact" }),
);

export type EmergencyContact = typeof EmergencyContact.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(TagKey),
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SummarizedAttackVector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VectorType: Schema.String,
    VectorCounters: Schema.optionalKey(Schema.Array(SummarizedCounter)),
  }).annotate({ identifier: "SummarizedAttackVector" }),
);

export type SummarizedAttackVector = typeof SummarizedAttackVector.Type;

export const ProtectionLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProtectedResourceTypeLimits: Schema.Array(Limit),
  }).annotate({ identifier: "ProtectionLimits" }),
);

export type ProtectionLimits = typeof ProtectionLimits.Type;

export const ResponseAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Block: Schema.optionalKey(BlockAction),
    Count: Schema.optionalKey(CountAction),
  }).annotate({ identifier: "ResponseAction" }),
);

export type ResponseAction = typeof ResponseAction.Type;

export const AttackSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "AttackSummary" }),
);

export type AttackSummary = typeof AttackSummary.Type;

export const AttackProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttackLayer: Schema.optionalKey(AttackLayer),
    AttackPropertyIdentifier: Schema.optionalKey(AttackPropertyIdentifier),
    TopContributors: Schema.optionalKey(Schema.Array(Contributor)),
    Unit: Schema.optionalKey(Unit),
    Total: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "AttackProperty" }),
);

export type AttackProperty = typeof AttackProperty.Type;

export const AttackVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BitsPerSecond: Schema.optionalKey(AttackVolumeStatistics),
    PacketsPerSecond: Schema.optionalKey(AttackVolumeStatistics),
    RequestsPerSecond: Schema.optionalKey(AttackVolumeStatistics),
  }).annotate({ identifier: "AttackVolume" }),
);

export type AttackVolume = typeof AttackVolume.Type;

export const ProtectionGroupPatternTypeLimits =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ArbitraryPatternLimits: ProtectionGroupArbitraryPatternLimits,
    }).annotate({ identifier: "ProtectionGroupPatternTypeLimits" }),
  );

export type ProtectionGroupPatternTypeLimits =
  typeof ProtectionGroupPatternTypeLimits.Type;

export const DescribeProtectionGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ProtectionGroup: ProtectionGroup,
    }),
);

export type DescribeProtectionGroupResponse =
  typeof DescribeProtectionGroupResponse.Type;

export const ListProtectionGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ProtectionGroups: Schema.Array(ProtectionGroup),
      NextToken: Schema.optionalKey(Token),
    }),
);

export type ListProtectionGroupsResponse =
  typeof ListProtectionGroupsResponse.Type;

export const ListProtectionGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Token),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      InclusionFilters: Schema.optionalKey(InclusionProtectionGroupFilters),
    }),
);

export type ListProtectionGroupsRequest =
  typeof ListProtectionGroupsRequest.Type;

export const ListProtectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Token),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    InclusionFilters: Schema.optionalKey(InclusionProtectionFilters),
  }),
);

export type ListProtectionsRequest = typeof ListProtectionsRequest.Type;

export const AssociateProactiveEngagementDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EmergencyContactList: Schema.Array(EmergencyContact).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    }),
  );

export type AssociateProactiveEngagementDetailsRequest =
  typeof AssociateProactiveEngagementDetailsRequest.Type;

export const DescribeEmergencyContactSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EmergencyContactList: Schema.optionalKey(
        Schema.Array(EmergencyContact).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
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
  Schema.Struct({
    Name: ProtectionName,
    ResourceArn: ResourceArn,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
  }),
);

export type CreateProtectionRequest = typeof CreateProtectionRequest.Type;

export const CreateProtectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ProtectionGroupId: ProtectionGroupId,
      Aggregation: ProtectionGroupAggregation,
      Pattern: ProtectionGroupPattern,
      ResourceType: Schema.optionalKey(ProtectedResourceType),
      Members: Schema.optionalKey(
        Schema.Array(ResourceArn).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10000).annotate({
            expected: "a value with a length of at most 10000",
          }),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    }),
);

export type CreateProtectionGroupRequest =
  typeof CreateProtectionGroupRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceArn,
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const SubResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(SubResourceType),
    Id: Schema.optionalKey(Schema.String),
    AttackVectors: Schema.optionalKey(Schema.Array(SummarizedAttackVector)),
    Counters: Schema.optionalKey(Schema.Array(SummarizedCounter)),
  }).annotate({ identifier: "SubResourceSummary" }),
);

export type SubResourceSummary = typeof SubResourceSummary.Type;

export const EnableApplicationLayerAutomaticResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      Status: ApplicationLayerAutomaticResponseStatus,
      Action: ResponseAction,
    }).annotate({
      identifier: "ApplicationLayerAutomaticResponseConfiguration",
    }),
  );

export type ApplicationLayerAutomaticResponseConfiguration =
  typeof ApplicationLayerAutomaticResponseConfiguration.Type;

export const ListAttacksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttackSummaries: Schema.optionalKey(Schema.Array(AttackSummary)),
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListAttacksResponse = typeof ListAttacksResponse.Type;

export const AttackStatisticsDataItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttackVolume: Schema.optionalKey(AttackVolume),
    AttackCount: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "AttackStatisticsDataItem" }),
);

export type AttackStatisticsDataItem = typeof AttackStatisticsDataItem.Type;

export const ProtectionGroupLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxProtectionGroups: Schema.Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
    PatternTypeLimits: ProtectionGroupPatternTypeLimits,
  }).annotate({ identifier: "ProtectionGroupLimits" }),
);

export type ProtectionGroupLimits = typeof ProtectionGroupLimits.Type;

export const AttackDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttackId: Schema.optionalKey(AttackId),
    ResourceArn: Schema.optionalKey(ResourceArn),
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
  }).annotate({ identifier: "AttackDetail" }),
);

export type AttackDetail = typeof AttackDetail.Type;

export const Protection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ProtectionId),
    Name: Schema.optionalKey(ProtectionName),
    ResourceArn: Schema.optionalKey(ResourceArn),
    HealthCheckIds: Schema.optionalKey(Schema.Array(Schema.String)),
    ProtectionArn: Schema.optionalKey(ResourceArn),
    ApplicationLayerAutomaticResponseConfiguration: Schema.optionalKey(
      ApplicationLayerAutomaticResponseConfiguration,
    ),
  }).annotate({ identifier: "Protection" }),
);

export type Protection = typeof Protection.Type;

export const DescribeAttackStatisticsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TimeRange: TimeRange,
      DataItems: Schema.Array(AttackStatisticsDataItem),
    }),
  );

export type DescribeAttackStatisticsResponse =
  typeof DescribeAttackStatisticsResponse.Type;

export const SubscriptionLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProtectionLimits: ProtectionLimits,
    ProtectionGroupLimits: ProtectionGroupLimits,
  }).annotate({ identifier: "SubscriptionLimits" }),
);

export type SubscriptionLimits = typeof SubscriptionLimits.Type;

export const DescribeAttackResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attack: Schema.optionalKey(AttackDetail),
  }),
);

export type DescribeAttackResponse = typeof DescribeAttackResponse.Type;

export const DescribeProtectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Protection: Schema.optionalKey(Protection),
  }),
);

export type DescribeProtectionResponse = typeof DescribeProtectionResponse.Type;

export const ListProtectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Protections: Schema.optionalKey(Schema.Array(Protection)),
    NextToken: Schema.optionalKey(Token),
  }),
);

export type ListProtectionsResponse = typeof ListProtectionsResponse.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    AutoRenew: Schema.optionalKey(AutoRenew),
    Limits: Schema.optionalKey(Schema.Array(Limit)),
    ProactiveEngagementStatus: Schema.optionalKey(ProactiveEngagementStatus),
    SubscriptionLimits: SubscriptionLimits,
    SubscriptionArn: Schema.optionalKey(ResourceArn),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const DescribeSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Subscription: Schema.optionalKey(Subscription),
    }),
);

export type DescribeSubscriptionResponse =
  typeof DescribeSubscriptionResponse.Type;
