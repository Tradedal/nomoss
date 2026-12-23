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
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServiceErrorException = AccessDeniedException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    ResourceType: optionalKey(Schema_String),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = LimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    FieldName: optionalKey(Schema_String),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const InvalidRequestException = AccessDeniedException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceExistsException = LimitExceededException;

export type ResourceExistsException = typeof ResourceExistsException.Type;

export const ResourceUnavailableException = LimitExceededException;

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ResourceInUseException = LimitExceededException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const UnknownResourceException = AccessDeniedException;

export type UnknownResourceException = typeof UnknownResourceException.Type;

export const ListFirewallConfigsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListFirewallConfigsRequest = typeof ListFirewallConfigsRequest.Type;

export const ListFirewallDomainListsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListFirewallDomainListsRequest =
  typeof ListFirewallDomainListsRequest.Type;

export const ListFirewallRuleGroupsRequest = ListFirewallDomainListsRequest;

export type ListFirewallRuleGroupsRequest =
  typeof ListFirewallRuleGroupsRequest.Type;

export const ListResolverConfigsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListResolverConfigsRequest = typeof ListResolverConfigsRequest.Type;

export const InvalidNextTokenException = AccessDeniedException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const PutFirewallRuleGroupPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReturnValue: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type PutFirewallRuleGroupPolicyResponse =
  typeof PutFirewallRuleGroupPolicyResponse.Type;

export const PutResolverQueryLogConfigPolicyResponse =
  PutFirewallRuleGroupPolicyResponse;

export type PutResolverQueryLogConfigPolicyResponse =
  typeof PutResolverQueryLogConfigPolicyResponse.Type;

export const InvalidPolicyDocument = AccessDeniedException;

export type InvalidPolicyDocument = typeof InvalidPolicyDocument.Type;

export const PutResolverRulePolicyResponse = PutFirewallRuleGroupPolicyResponse;

export type PutResolverRulePolicyResponse =
  typeof PutResolverRulePolicyResponse.Type;

export const InvalidTagException = AccessDeniedException;

export type InvalidTagException = typeof InvalidTagException.Type;

export const CreatorRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "CreatorRequestId" }),
  ),
);

export type CreatorRequestId = typeof CreatorRequestId.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const MutationProtectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "MutationProtectionStatus",
  }),
);

export type MutationProtectionStatus = typeof MutationProtectionStatus.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOW"), Literal("BLOCK"), Literal("ALERT")]).annotate({
    identifier: "Action",
  }),
);

export type Action = typeof Action.Type;

export const BlockResponse = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NODATA"), Literal("NXDOMAIN"), Literal("OVERRIDE")]).annotate(
    { identifier: "BlockResponse" },
  ),
);

export type BlockResponse = typeof BlockResponse.Type;

export const BlockOverrideDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "BlockOverrideDomain" }),
  ),
);

export type BlockOverrideDomain = typeof BlockOverrideDomain.Type;

export const BlockOverrideDnsType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CNAME").annotate({ identifier: "BlockOverrideDnsType" }),
);

export type BlockOverrideDnsType = typeof BlockOverrideDnsType.Type;

export const FirewallDomainRedirectionAction = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INSPECT_REDIRECTION_DOMAIN"),
      Literal("TRUST_REDIRECTION_DOMAIN"),
    ]).annotate({ identifier: "FirewallDomainRedirectionAction" }),
);

export type FirewallDomainRedirectionAction =
  typeof FirewallDomainRedirectionAction.Type;

export const Qtype = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16).annotate({ identifier: "Qtype" }),
  ),
);

export type Qtype = typeof Qtype.Type;

export const DnsThreatProtection = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DGA"),
    Literal("DNS_TUNNELING"),
    Literal("DICTIONARY_DGA"),
  ]).annotate({ identifier: "DnsThreatProtection" }),
);

export type DnsThreatProtection = typeof DnsThreatProtection.Type;

export const ConfidenceThreshold = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOW"), Literal("MEDIUM"), Literal("HIGH")]).annotate({
    identifier: "ConfidenceThreshold",
  }),
);

export type ConfidenceThreshold = typeof ConfidenceThreshold.Type;

export const OutpostResolverName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "OutpostResolverName" }),
  ),
);

export type OutpostResolverName = typeof OutpostResolverName.Type;

export const OutpostInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "OutpostInstanceType" }),
  ),
);

export type OutpostInstanceType = typeof OutpostInstanceType.Type;

export const OutpostArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "OutpostArn" }),
  ),
);

export type OutpostArn = typeof OutpostArn.Type;

export const ResolverEndpointDirection = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INBOUND"),
    Literal("OUTBOUND"),
    Literal("INBOUND_DELEGATION"),
  ]).annotate({ identifier: "ResolverEndpointDirection" }),
);

export type ResolverEndpointDirection = typeof ResolverEndpointDirection.Type;

export const ResolverEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV6"), Literal("IPV4"), Literal("DUALSTACK")]).annotate({
    identifier: "ResolverEndpointType",
  }),
);

export type ResolverEndpointType = typeof ResolverEndpointType.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DoH"), Literal("Do53"), Literal("DoH-FIPS")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol = typeof Protocol.Type;

export const ResolverQueryLogConfigName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ResolverQueryLogConfigName" }),
  ),
);

export type ResolverQueryLogConfigName = typeof ResolverQueryLogConfigName.Type;

export const DestinationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(600).annotate({ identifier: "DestinationArn" }),
  ),
);

export type DestinationArn = typeof DestinationArn.Type;

export const RuleTypeOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FORWARD"),
    Literal("SYSTEM"),
    Literal("RECURSIVE"),
    Literal("DELEGATE"),
  ]).annotate({ identifier: "RuleTypeOption" }),
);

export type RuleTypeOption = typeof RuleTypeOption.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const DelegationRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "DelegationRecord" }),
  ),
);

export type DelegationRecord = typeof DelegationRecord.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const FirewallRuleGroupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(30000).annotate({ identifier: "FirewallRuleGroupPolicy" }),
  ),
);

export type FirewallRuleGroupPolicy = typeof FirewallRuleGroupPolicy.Type;

export const ResolverQueryLogConfigPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(30000).annotate({
        identifier: "ResolverQueryLogConfigPolicy",
      }),
    ),
);

export type ResolverQueryLogConfigPolicy =
  typeof ResolverQueryLogConfigPolicy.Type;

export const ResolverRulePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(30000).annotate({ identifier: "ResolverRulePolicy" }),
  ),
);

export type ResolverRulePolicy = typeof ResolverRulePolicy.Type;

export const FirewallDomainImportOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("REPLACE").annotate({
      identifier: "FirewallDomainImportOperation",
    }),
);

export type FirewallDomainImportOperation =
  typeof FirewallDomainImportOperation.Type;

export const DomainListFileUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "DomainListFileUrl" }),
  ),
);

export type DomainListFileUrl = typeof DomainListFileUrl.Type;

export const FirewallDomainListStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETE"),
    Literal("COMPLETE_IMPORT_FAILED"),
    Literal("IMPORTING"),
    Literal("DELETING"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "FirewallDomainListStatus" }),
);

export type FirewallDomainListStatus = typeof FirewallDomainListStatus.Type;

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "StatusMessage" }),
  ),
);

export type StatusMessage = typeof StatusMessage.Type;

export const FirewallDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "FirewallDomainName" }),
  ),
);

export type FirewallDomainName = typeof FirewallDomainName.Type;

export const FirewallRuleGroupAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("COMPLETE"),
      Literal("DELETING"),
      Literal("UPDATING"),
    ]).annotate({ identifier: "FirewallRuleGroupAssociationStatus" }),
  );

export type FirewallRuleGroupAssociationStatus =
  typeof FirewallRuleGroupAssociationStatus.Type;

export const RuleTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "RuleTypeName" }),
  ),
);

export type RuleTypeName = typeof RuleTypeName.Type;

export const SortByKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "SortByKey" }),
  ),
);

export type SortByKey = typeof SortByKey.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const FirewallFailOpenStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("DISABLED"),
    Literal("USE_LOCAL_RESOURCE_SETTING"),
  ]).annotate({ identifier: "FirewallFailOpenStatus" }),
);

export type FirewallFailOpenStatus = typeof FirewallFailOpenStatus.Type;

export const FirewallDomainUpdateOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ADD"),
      Literal("REMOVE"),
      Literal("REPLACE"),
      Literal("DENY"),
    ]).annotate({ identifier: "FirewallDomainUpdateOperation" }),
);

export type FirewallDomainUpdateOperation =
  typeof FirewallDomainUpdateOperation.Type;

export const AutodefinedReverseFlag = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLE"),
    Literal("DISABLE"),
    Literal("USE_LOCAL_RESOURCE_SETTING"),
  ]).annotate({ identifier: "AutodefinedReverseFlag" }),
);

export type AutodefinedReverseFlag = typeof AutodefinedReverseFlag.Type;

export const Validation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLE"),
    Literal("DISABLE"),
    Literal("USE_LOCAL_RESOURCE_SETTING"),
  ]).annotate({ identifier: "Validation" }),
);

export type Validation = typeof Validation.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ServicePrinciple = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "ServicePrinciple" }),
  ),
);

export type ServicePrinciple = typeof ServicePrinciple.Type;

export const Rfc3339TimeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(40).annotate({ identifier: "Rfc3339TimeString" }),
  ),
);

export type Rfc3339TimeString = typeof Rfc3339TimeString.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32).annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const Ip = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(36).annotate({ identifier: "Ip" }),
  ),
);

export type Ip = typeof Ip.Type;

export const Ipv6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(39).annotate({ identifier: "Ipv6" }),
  ),
);

export type Ipv6 = typeof Ipv6.Type;

export const ResolverEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("OPERATIONAL"),
    Literal("UPDATING"),
    Literal("AUTO_RECOVERING"),
    Literal("ACTION_NEEDED"),
    Literal("DELETING"),
  ]).annotate({ identifier: "ResolverEndpointStatus" }),
);

export type ResolverEndpointStatus = typeof ResolverEndpointStatus.Type;

export const ResolverQueryLogConfigAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CREATING"),
      Literal("ACTIVE"),
      Literal("ACTION_NEEDED"),
      Literal("DELETING"),
      Literal("FAILED"),
    ]).annotate({ identifier: "ResolverQueryLogConfigAssociationStatus" }),
  );

export type ResolverQueryLogConfigAssociationStatus =
  typeof ResolverQueryLogConfigAssociationStatus.Type;

export const ResolverQueryLogConfigAssociationError =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("NONE"),
      Literal("DESTINATION_NOT_FOUND"),
      Literal("ACCESS_DENIED"),
      Literal("INTERNAL_SERVICE_ERROR"),
    ]).annotate({ identifier: "ResolverQueryLogConfigAssociationError" }),
  );

export type ResolverQueryLogConfigAssociationError =
  typeof ResolverQueryLogConfigAssociationError.Type;

export const ResolverRuleAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATING"),
      Literal("COMPLETE"),
      Literal("DELETING"),
      Literal("FAILED"),
      Literal("OVERRIDDEN"),
    ]).annotate({ identifier: "ResolverRuleAssociationStatus" }),
);

export type ResolverRuleAssociationStatus =
  typeof ResolverRuleAssociationStatus.Type;

export const FirewallRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(32).annotate({ identifier: "FirewallRuleStatus" }),
  ),
);

export type FirewallRuleStatus = typeof FirewallRuleStatus.Type;

export const FirewallRuleStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "FirewallRuleStatusMessage" }),
  ),
);

export type FirewallRuleStatusMessage = typeof FirewallRuleStatusMessage.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "Category" }),
  ),
);

export type Category = typeof Category.Type;

export const DomainListType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("THREAT"),
    Literal("CONTENT"),
    Literal("AUTOALLOWLIST"),
  ]).annotate({ identifier: "DomainListType" }),
);

export type DomainListType = typeof DomainListType.Type;

export const FirewallRuleGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETE"),
    Literal("DELETING"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "FirewallRuleGroupStatus" }),
);

export type FirewallRuleGroupStatus = typeof FirewallRuleGroupStatus.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(32).annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NOT_SHARED"),
    Literal("SHARED_WITH_ME"),
    Literal("SHARED_BY_ME"),
  ]).annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const OutpostResolverStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("OPERATIONAL"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("ACTION_NEEDED"),
    Literal("FAILED_CREATION"),
    Literal("FAILED_DELETION"),
  ]).annotate({ identifier: "OutpostResolverStatus" }),
);

export type OutpostResolverStatus = typeof OutpostResolverStatus.Type;

export const OutpostResolverStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(4096).annotate({
        identifier: "OutpostResolverStatusMessage",
      }),
    ),
);

export type OutpostResolverStatusMessage =
  typeof OutpostResolverStatusMessage.Type;

export const ResolverQueryLogConfigStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATING"),
      Literal("CREATED"),
      Literal("DELETING"),
      Literal("FAILED"),
    ]).annotate({ identifier: "ResolverQueryLogConfigStatus" }),
);

export type ResolverQueryLogConfigStatus =
  typeof ResolverQueryLogConfigStatus.Type;

export const ServerNameIndication = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "ServerNameIndication" }),
  ),
);

export type ServerNameIndication = typeof ServerNameIndication.Type;

export const ResolverRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETE"),
    Literal("DELETING"),
    Literal("UPDATING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ResolverRuleStatus" }),
);

export type ResolverRuleStatus = typeof ResolverRuleStatus.Type;

export const ResolverAutodefinedReverseStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ENABLING"),
      Literal("ENABLED"),
      Literal("DISABLING"),
      Literal("DISABLED"),
      Literal("UPDATING_TO_USE_LOCAL_RESOURCE_SETTING"),
      Literal("USE_LOCAL_RESOURCE_SETTING"),
    ]).annotate({ identifier: "ResolverAutodefinedReverseStatus" }),
  );

export type ResolverAutodefinedReverseStatus =
  typeof ResolverAutodefinedReverseStatus.Type;

export const ResolverDNSSECValidationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ENABLING"),
      Literal("ENABLED"),
      Literal("DISABLING"),
      Literal("DISABLED"),
      Literal("UPDATING_TO_USE_LOCAL_RESOURCE_SETTING"),
      Literal("USE_LOCAL_RESOURCE_SETTING"),
    ]).annotate({ identifier: "ResolverDNSSECValidationStatus" }),
);

export type ResolverDNSSECValidationStatus =
  typeof ResolverDNSSECValidationStatus.Type;

export const FirewallDomainStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OBSERVED"), Literal("ALLOWED"), Literal("DENIED")]).annotate({
    identifier: "FirewallDomainStatusFilter",
  }),
);

export type FirewallDomainStatusFilter = typeof FirewallDomainStatusFilter.Type;

export const FirewallRuleDomainSortBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TIME_ADDED"),
    Literal("DAILY_TOTAL"),
    Literal("TOTAL_REQUESTS"),
  ]).annotate({ identifier: "FirewallRuleDomainSortBy" }),
);

export type FirewallRuleDomainSortBy = typeof FirewallRuleDomainSortBy.Type;

export const FirewallRuleDomainSortOrder = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ASC"), Literal("DESC")]).annotate({
      identifier: "FirewallRuleDomainSortOrder",
    }),
);

export type FirewallRuleDomainSortOrder =
  typeof FirewallRuleDomainSortOrder.Type;

export const FirewallDomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OBSERVED"),
    Literal("ALLOWED"),
    Literal("DENIED"),
    Literal("UNKNOWN"),
  ]).annotate({ identifier: "FirewallDomainStatus" }),
);

export type FirewallDomainStatus = typeof FirewallDomainStatus.Type;

export const RuleTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "RuleTypeValue" }),
  ),
);

export type RuleTypeValue = typeof RuleTypeValue.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const RuleTypeDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "RuleTypeDescription" }),
  ),
);

export type RuleTypeDescription = typeof RuleTypeDescription.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "FilterName" }),
  ),
);

export type FilterName = typeof FilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(600).annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const IpAddressStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("FAILED_CREATION"),
    Literal("FAILED_CREATION_INSUFFICIENT_EC2_CAPACITY_IN_OUTPOST"),
    Literal("ATTACHING"),
    Literal("ATTACHED"),
    Literal("REMAP_DETACHING"),
    Literal("REMAP_ATTACHING"),
    Literal("DETACHING"),
    Literal("FAILED_RESOURCE_GONE"),
    Literal("DELETING"),
    Literal("DELETE_FAILED_FAS_EXPIRED"),
    Literal("UPDATING"),
    Literal("UPDATE_FAILED"),
    Literal("ISOLATED"),
  ]).annotate({ identifier: "IpAddressStatus" }),
);

export type IpAddressStatus = typeof IpAddressStatus.Type;

export const PartnerValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "PartnerValue" }),
  ),
);

export type PartnerValue = typeof PartnerValue.Type;

export const FirewallAdvancedContentCategoryValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "FirewallAdvancedContentCategoryValue",
      }),
    ),
  );

export type FirewallAdvancedContentCategoryValue =
  typeof FirewallAdvancedContentCategoryValue.Type;

export const FirewallAdvancedThreatCategoryValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "FirewallAdvancedThreatCategoryValue",
      }),
    ),
  );

export type FirewallAdvancedThreatCategoryValue =
  typeof FirewallAdvancedThreatCategoryValue.Type;

export const DnsThreatProtectionRuleTypeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "DnsThreatProtectionRuleTypeValue",
      }),
    ),
  );

export type DnsThreatProtectionRuleTypeValue =
  typeof DnsThreatProtectionRuleTypeValue.Type;

export const VendorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "VendorName" }),
  ),
);

export type VendorName = typeof VendorName.Type;

export const ProductId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ProductId" }),
  ),
);

export type ProductId = typeof ProductId.Type;

export const AssociateResolverQueryLogConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverQueryLogConfigId: ResourceId,
      ResourceId: ResourceId,
    }),
  );

export type AssociateResolverQueryLogConfigRequest =
  typeof AssociateResolverQueryLogConfigRequest.Type;

export const DeleteFirewallDomainListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallDomainListId: ResourceId,
    }),
);

export type DeleteFirewallDomainListRequest =
  typeof DeleteFirewallDomainListRequest.Type;

export const DeleteFirewallRuleGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallRuleGroupId: ResourceId,
    }),
);

export type DeleteFirewallRuleGroupRequest =
  typeof DeleteFirewallRuleGroupRequest.Type;

export const DeleteOutpostResolverRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: ResourceId,
    }),
);

export type DeleteOutpostResolverRequest =
  typeof DeleteOutpostResolverRequest.Type;

export const DeleteResolverEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResolverEndpointId: ResourceId,
    }),
);

export type DeleteResolverEndpointRequest =
  typeof DeleteResolverEndpointRequest.Type;

export const DeleteResolverQueryLogConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverQueryLogConfigId: ResourceId,
    }),
  );

export type DeleteResolverQueryLogConfigRequest =
  typeof DeleteResolverQueryLogConfigRequest.Type;

export const DeleteResolverRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResolverRuleId: ResourceId,
  }),
);

export type DeleteResolverRuleRequest = typeof DeleteResolverRuleRequest.Type;

export const DisassociateFirewallRuleGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallRuleGroupAssociationId: ResourceId,
    }),
  );

export type DisassociateFirewallRuleGroupRequest =
  typeof DisassociateFirewallRuleGroupRequest.Type;

export const DisassociateResolverQueryLogConfigRequest =
  AssociateResolverQueryLogConfigRequest;

export type DisassociateResolverQueryLogConfigRequest =
  typeof DisassociateResolverQueryLogConfigRequest.Type;

export const DisassociateResolverRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VPCId: ResourceId,
      ResolverRuleId: ResourceId,
    }),
);

export type DisassociateResolverRuleRequest =
  typeof DisassociateResolverRuleRequest.Type;

export const GetFirewallConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: ResourceId,
  }),
);

export type GetFirewallConfigRequest = typeof GetFirewallConfigRequest.Type;

export const GetFirewallDomainListRequest = DeleteFirewallDomainListRequest;

export type GetFirewallDomainListRequest =
  typeof GetFirewallDomainListRequest.Type;

export const GetFirewallRuleGroupRequest = DeleteFirewallRuleGroupRequest;

export type GetFirewallRuleGroupRequest =
  typeof GetFirewallRuleGroupRequest.Type;

export const GetFirewallRuleGroupAssociationRequest =
  DisassociateFirewallRuleGroupRequest;

export type GetFirewallRuleGroupAssociationRequest =
  typeof GetFirewallRuleGroupAssociationRequest.Type;

export const GetOutpostResolverRequest = DeleteOutpostResolverRequest;

export type GetOutpostResolverRequest = typeof GetOutpostResolverRequest.Type;

export const GetResolverConfigRequest = GetFirewallConfigRequest;

export type GetResolverConfigRequest = typeof GetResolverConfigRequest.Type;

export const GetResolverDnssecConfigRequest = GetFirewallConfigRequest;

export type GetResolverDnssecConfigRequest =
  typeof GetResolverDnssecConfigRequest.Type;

export const GetResolverEndpointRequest = DeleteResolverEndpointRequest;

export type GetResolverEndpointRequest = typeof GetResolverEndpointRequest.Type;

export const GetResolverQueryLogConfigRequest =
  DeleteResolverQueryLogConfigRequest;

export type GetResolverQueryLogConfigRequest =
  typeof GetResolverQueryLogConfigRequest.Type;

export const GetResolverQueryLogConfigAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverQueryLogConfigAssociationId: ResourceId,
    }),
  );

export type GetResolverQueryLogConfigAssociationRequest =
  typeof GetResolverQueryLogConfigAssociationRequest.Type;

export const GetResolverRuleRequest = DeleteResolverRuleRequest;

export type GetResolverRuleRequest = typeof GetResolverRuleRequest.Type;

export const GetResolverRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverRuleAssociationId: ResourceId,
    }),
  );

export type GetResolverRuleAssociationRequest =
  typeof GetResolverRuleAssociationRequest.Type;

export const ListFirewallDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallDomainListId: ResourceId,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListFirewallDomainsRequest = typeof ListFirewallDomainsRequest.Type;

export const ListResolverEndpointIpAddressesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverEndpointId: ResourceId,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListResolverEndpointIpAddressesRequest =
  typeof ListResolverEndpointIpAddressesRequest.Type;

export const AutoAllowlistConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InitialDataTimeframeHours: Schema_Number.annotate({
      format: "int32",
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(168).annotate({
        expected: "a value less than or equal to 168",
      }),
    ),
    ImportFromFirewallDomainListId: optionalKey(ResourceId),
    AutoAllowlistFirewallDomainListId: optionalKey(ResourceId),
  }).annotate({ identifier: "AutoAllowlistConfig" }),
);

export type AutoAllowlistConfig = typeof AutoAllowlistConfig.Type;

export const AssociateResolverRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResolverRuleId: ResourceId,
      Name: optionalKey(Name),
      VPCId: ResourceId,
    }),
);

export type AssociateResolverRuleRequest =
  typeof AssociateResolverRuleRequest.Type;

export const UpdateFirewallRuleGroupAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallRuleGroupAssociationId: ResourceId,
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      MutationProtection: optionalKey(MutationProtectionStatus),
      Name: optionalKey(Name),
    }),
  );

export type UpdateFirewallRuleGroupAssociationRequest =
  typeof UpdateFirewallRuleGroupAssociationRequest.Type;

export const ListFirewallRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRuleGroupId: ResourceId,
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Action: optionalKey(Action),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListFirewallRulesRequest = typeof ListFirewallRulesRequest.Type;

export const DeleteFirewallRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: optionalKey(ResourceId),
    FirewallThreatProtectionId: optionalKey(ResourceId),
    Qtype: optionalKey(Qtype),
  }),
);

export type DeleteFirewallRuleRequest = typeof DeleteFirewallRuleRequest.Type;

export const DeleteFirewallRuleEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: optionalKey(ResourceId),
    FirewallThreatProtectionId: optionalKey(ResourceId),
    Qtype: optionalKey(Qtype),
  }).annotate({ identifier: "DeleteFirewallRuleEntry" }),
);

export type DeleteFirewallRuleEntry = typeof DeleteFirewallRuleEntry.Type;

export const UpdateOutpostResolverRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: ResourceId,
      Name: optionalKey(OutpostResolverName),
      InstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      PreferredInstanceType: optionalKey(OutpostInstanceType),
    }),
);

export type UpdateOutpostResolverRequest =
  typeof UpdateOutpostResolverRequest.Type;

export const ListOutpostResolversRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OutpostArn: optionalKey(OutpostArn),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListOutpostResolversRequest =
  typeof ListOutpostResolversRequest.Type;

export const GetFirewallRuleGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Arn,
    }),
  );

export type GetFirewallRuleGroupPolicyRequest =
  typeof GetFirewallRuleGroupPolicyRequest.Type;

export const GetResolverQueryLogConfigPolicyRequest =
  GetFirewallRuleGroupPolicyRequest;

export type GetResolverQueryLogConfigPolicyRequest =
  typeof GetResolverQueryLogConfigPolicyRequest.Type;

export const GetResolverRulePolicyRequest = GetFirewallRuleGroupPolicyRequest;

export type GetResolverRulePolicyRequest =
  typeof GetResolverRulePolicyRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const GetFirewallRuleGroupPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallRuleGroupPolicy: optionalKey(FirewallRuleGroupPolicy),
    }),
  );

export type GetFirewallRuleGroupPolicyResponse =
  typeof GetFirewallRuleGroupPolicyResponse.Type;

export const PutFirewallRuleGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Arn,
      FirewallRuleGroupPolicy: FirewallRuleGroupPolicy,
    }),
  );

export type PutFirewallRuleGroupPolicyRequest =
  typeof PutFirewallRuleGroupPolicyRequest.Type;

export const GetResolverQueryLogConfigPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverQueryLogConfigPolicy: optionalKey(ResolverQueryLogConfigPolicy),
    }),
  );

export type GetResolverQueryLogConfigPolicyResponse =
  typeof GetResolverQueryLogConfigPolicyResponse.Type;

export const PutResolverQueryLogConfigPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Arn,
      ResolverQueryLogConfigPolicy: ResolverQueryLogConfigPolicy,
    }),
  );

export type PutResolverQueryLogConfigPolicyRequest =
  typeof PutResolverQueryLogConfigPolicyRequest.Type;

export const GetResolverRulePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResolverRulePolicy: optionalKey(ResolverRulePolicy),
    }),
);

export type GetResolverRulePolicyResponse =
  typeof GetResolverRulePolicyResponse.Type;

export const PutResolverRulePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Arn,
      ResolverRulePolicy: ResolverRulePolicy,
    }),
);

export type PutResolverRulePolicyRequest =
  typeof PutResolverRulePolicyRequest.Type;

export const ImportFirewallDomainsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallDomainListId: ResourceId,
      Operation: FirewallDomainImportOperation,
      DomainFileUrl: DomainListFileUrl,
    }),
);

export type ImportFirewallDomainsRequest =
  typeof ImportFirewallDomainsRequest.Type;

export const ImportFirewallDomainsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(ResourceId),
      Name: optionalKey(Name),
      Status: optionalKey(FirewallDomainListStatus),
      StatusMessage: optionalKey(StatusMessage),
    }),
);

export type ImportFirewallDomainsResponse =
  typeof ImportFirewallDomainsResponse.Type;

export const UpdateFirewallDomainsResponse = ImportFirewallDomainsResponse;

export type UpdateFirewallDomainsResponse =
  typeof UpdateFirewallDomainsResponse.Type;

export const ListFirewallDomainsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      Domains: optionalKey(Schema_Array(FirewallDomainName)),
    }),
);

export type ListFirewallDomainsResponse =
  typeof ListFirewallDomainsResponse.Type;

export const ListFirewallRuleGroupAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallRuleGroupId: optionalKey(ResourceId),
      VpcId: optionalKey(ResourceId),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Status: optionalKey(FirewallRuleGroupAssociationStatus),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListFirewallRuleGroupAssociationsRequest =
  typeof ListFirewallRuleGroupAssociationsRequest.Type;

export const ListFirewallRuleTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuleType: optionalKey(RuleTypeName),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListFirewallRuleTypesRequest =
  typeof ListFirewallRuleTypesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateFirewallConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: ResourceId,
      FirewallFailOpen: FirewallFailOpenStatus,
    }),
);

export type UpdateFirewallConfigRequest =
  typeof UpdateFirewallConfigRequest.Type;

export const UpdateFirewallDomainsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallDomainListId: ResourceId,
      Operation: FirewallDomainUpdateOperation,
      Domains: Schema_Array(FirewallDomainName),
    }),
);

export type UpdateFirewallDomainsRequest =
  typeof UpdateFirewallDomainsRequest.Type;

export const UpdateResolverConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: ResourceId,
      AutodefinedReverseFlag: AutodefinedReverseFlag,
    }),
);

export type UpdateResolverConfigRequest =
  typeof UpdateResolverConfigRequest.Type;

export const UpdateResolverDnssecConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceId: ResourceId,
      Validation: Validation,
    }),
  );

export type UpdateResolverDnssecConfigRequest =
  typeof UpdateResolverDnssecConfigRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const FirewallRuleGroupAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(ResourceId),
      Arn: optionalKey(Arn),
      FirewallRuleGroupId: optionalKey(ResourceId),
      VpcId: optionalKey(ResourceId),
      Name: optionalKey(Name),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      MutationProtection: optionalKey(MutationProtectionStatus),
      ManagedOwnerName: optionalKey(ServicePrinciple),
      Status: optionalKey(FirewallRuleGroupAssociationStatus),
      StatusMessage: optionalKey(StatusMessage),
      CreatorRequestId: optionalKey(CreatorRequestId),
      CreationTime: optionalKey(Rfc3339TimeString),
      ModificationTime: optionalKey(Rfc3339TimeString),
    }).annotate({ identifier: "FirewallRuleGroupAssociation" }),
);

export type FirewallRuleGroupAssociation =
  typeof FirewallRuleGroupAssociation.Type;

export const IpAddressUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpId: optionalKey(ResourceId),
    SubnetId: optionalKey(SubnetId),
    Ip: optionalKey(Ip),
    Ipv6: optionalKey(Ipv6),
  }).annotate({ identifier: "IpAddressUpdate" }),
);

export type IpAddressUpdate = typeof IpAddressUpdate.Type;

export const IpAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetId: SubnetId,
    Ip: optionalKey(Ip),
    Ipv6: optionalKey(Ipv6),
  }).annotate({ identifier: "IpAddressRequest" }),
);

export type IpAddressRequest = typeof IpAddressRequest.Type;

export const UpdateIpAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpId: ResourceId,
    Ipv6: Ipv6,
  }).annotate({ identifier: "UpdateIpAddress" }),
);

export type UpdateIpAddress = typeof UpdateIpAddress.Type;

export const ResolverEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    CreatorRequestId: optionalKey(CreatorRequestId),
    Arn: optionalKey(Arn),
    Name: optionalKey(Name),
    SecurityGroupIds: optionalKey(Schema_Array(ResourceId)),
    Direction: optionalKey(ResolverEndpointDirection),
    IpAddressCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    HostVPCId: optionalKey(ResourceId),
    Status: optionalKey(ResolverEndpointStatus),
    StatusMessage: optionalKey(StatusMessage),
    CreationTime: optionalKey(Rfc3339TimeString),
    ModificationTime: optionalKey(Rfc3339TimeString),
    OutpostArn: optionalKey(OutpostArn),
    PreferredInstanceType: optionalKey(OutpostInstanceType),
    ResolverEndpointType: optionalKey(ResolverEndpointType),
    Protocols: optionalKey(
      Schema_Array(Protocol).check(isMinLength(1), isMaxLength(2)),
    ),
    RniEnhancedMetricsEnabled: optionalKey(Schema_Boolean),
    TargetNameServerMetricsEnabled: optionalKey(Schema_Boolean),
    Dns64Enabled: optionalKey(Schema_Boolean),
    Ipv6InternetAccessEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ResolverEndpoint" }),
);

export type ResolverEndpoint = typeof ResolverEndpoint.Type;

export const ResolverQueryLogConfigAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: optionalKey(ResourceId),
      ResolverQueryLogConfigId: optionalKey(ResourceId),
      ResourceId: optionalKey(ResourceId),
      Status: optionalKey(ResolverQueryLogConfigAssociationStatus),
      Error: optionalKey(ResolverQueryLogConfigAssociationError),
      ErrorMessage: optionalKey(Schema_String),
      CreationTime: optionalKey(Rfc3339TimeString),
    }).annotate({ identifier: "ResolverQueryLogConfigAssociation" }),
  );

export type ResolverQueryLogConfigAssociation =
  typeof ResolverQueryLogConfigAssociation.Type;

export const ResolverRuleAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    ResolverRuleId: optionalKey(ResourceId),
    Name: optionalKey(Name),
    VPCId: optionalKey(ResourceId),
    Status: optionalKey(ResolverRuleAssociationStatus),
    StatusMessage: optionalKey(StatusMessage),
  }).annotate({ identifier: "ResolverRuleAssociation" }),
);

export type ResolverRuleAssociation = typeof ResolverRuleAssociation.Type;

export const FirewallDomainList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    Arn: optionalKey(Arn),
    Name: optionalKey(Name),
    DomainCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Status: optionalKey(FirewallDomainListStatus),
    StatusMessage: optionalKey(StatusMessage),
    ManagedOwnerName: optionalKey(ServicePrinciple),
    CreatorRequestId: optionalKey(CreatorRequestId),
    CreationTime: optionalKey(Rfc3339TimeString),
    ModificationTime: optionalKey(Rfc3339TimeString),
    Category: optionalKey(Category),
    ManagedListType: optionalKey(DomainListType),
  }).annotate({ identifier: "FirewallDomainList" }),
);

export type FirewallDomainList = typeof FirewallDomainList.Type;

export const FirewallDomainListMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    Arn: optionalKey(Arn),
    Name: optionalKey(Name),
    CreatorRequestId: optionalKey(CreatorRequestId),
    ManagedOwnerName: optionalKey(ServicePrinciple),
    ManagedListType: optionalKey(DomainListType),
    Category: optionalKey(Category),
    FirewallRuleGroupId: optionalKey(ResourceId),
    FirewallThreatProtectionId: optionalKey(ResourceId),
    Status: optionalKey(FirewallDomainListStatus),
  }).annotate({ identifier: "FirewallDomainListMetadata" }),
);

export type FirewallDomainListMetadata = typeof FirewallDomainListMetadata.Type;

export const FirewallConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    ResourceId: optionalKey(ResourceId),
    OwnerId: optionalKey(AccountId),
    FirewallFailOpen: optionalKey(FirewallFailOpenStatus),
  }).annotate({ identifier: "FirewallConfig" }),
);

export type FirewallConfig = typeof FirewallConfig.Type;

export const FirewallRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    Arn: optionalKey(Arn),
    Name: optionalKey(Name),
    RuleCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Status: optionalKey(FirewallRuleGroupStatus),
    StatusMessage: optionalKey(StatusMessage),
    OwnerId: optionalKey(AccountId),
    CreatorRequestId: optionalKey(CreatorRequestId),
    ShareStatus: optionalKey(ShareStatus),
    CreationTime: optionalKey(Rfc3339TimeString),
    ModificationTime: optionalKey(Rfc3339TimeString),
  }).annotate({ identifier: "FirewallRuleGroup" }),
);

export type FirewallRuleGroup = typeof FirewallRuleGroup.Type;

export const FirewallRuleGroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    Arn: optionalKey(Arn),
    Name: optionalKey(Name),
    OwnerId: optionalKey(AccountId),
    CreatorRequestId: optionalKey(CreatorRequestId),
    ShareStatus: optionalKey(ShareStatus),
  }).annotate({ identifier: "FirewallRuleGroupMetadata" }),
);

export type FirewallRuleGroupMetadata = typeof FirewallRuleGroupMetadata.Type;

export const OutpostResolver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Arn),
    CreationTime: optionalKey(Rfc3339TimeString),
    ModificationTime: optionalKey(Rfc3339TimeString),
    CreatorRequestId: optionalKey(CreatorRequestId),
    Id: optionalKey(ResourceId),
    InstanceCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    PreferredInstanceType: optionalKey(OutpostInstanceType),
    Name: optionalKey(OutpostResolverName),
    Status: optionalKey(OutpostResolverStatus),
    StatusMessage: optionalKey(OutpostResolverStatusMessage),
    OutpostArn: optionalKey(OutpostArn),
  }).annotate({ identifier: "OutpostResolver" }),
);

export type OutpostResolver = typeof OutpostResolver.Type;

export const ResolverQueryLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    OwnerId: optionalKey(AccountId),
    Status: optionalKey(ResolverQueryLogConfigStatus),
    ShareStatus: optionalKey(ShareStatus),
    AssociationCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Arn: optionalKey(Arn),
    Name: optionalKey(ResolverQueryLogConfigName),
    DestinationArn: optionalKey(DestinationArn),
    CreatorRequestId: optionalKey(CreatorRequestId),
    CreationTime: optionalKey(Rfc3339TimeString),
  }).annotate({ identifier: "ResolverQueryLogConfig" }),
);

export type ResolverQueryLogConfig = typeof ResolverQueryLogConfig.Type;

export const TargetAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ip: optionalKey(Ip),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Ipv6: optionalKey(Ipv6),
    Protocol: optionalKey(Protocol),
    ServerNameIndication: optionalKey(ServerNameIndication),
  }).annotate({ identifier: "TargetAddress" }),
);

export type TargetAddress = typeof TargetAddress.Type;

export const ResolverConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    ResourceId: optionalKey(ResourceId),
    OwnerId: optionalKey(AccountId),
    AutodefinedReverse: optionalKey(ResolverAutodefinedReverseStatus),
  }).annotate({ identifier: "ResolverConfig" }),
);

export type ResolverConfig = typeof ResolverConfig.Type;

export const ResolverDnssecConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    OwnerId: optionalKey(AccountId),
    ResourceId: optionalKey(ResourceId),
    ValidationStatus: optionalKey(ResolverDNSSECValidationStatus),
  }).annotate({ identifier: "ResolverDnssecConfig" }),
);

export type ResolverDnssecConfig = typeof ResolverDnssecConfig.Type;

export const ListFirewallRuleDomainsQueryOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainStatus: optionalKey(FirewallDomainStatusFilter),
      SortBy: optionalKey(FirewallRuleDomainSortBy),
      SortOrder: optionalKey(FirewallRuleDomainSortOrder),
      DomainNameFilter: optionalKey(FirewallDomainName),
    }).annotate({ identifier: "ListFirewallRuleDomainsQueryOptions" }),
  );

export type ListFirewallRuleDomainsQueryOptions =
  typeof ListFirewallRuleDomainsQueryOptions.Type;

export const FirewallRuleDomain = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: optionalKey(FirewallDomainName),
    DomainStatus: optionalKey(FirewallDomainStatus),
    Last24HourRequests: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TotalRequests: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    AddedTime: optionalKey(Rfc3339TimeString),
  }).annotate({ identifier: "FirewallRuleDomain" }),
);

export type FirewallRuleDomain = typeof FirewallRuleDomain.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(FilterName),
    Values: optionalKey(Schema_Array(FilterValue)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const IpAddressResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpId: optionalKey(ResourceId),
    SubnetId: optionalKey(SubnetId),
    Ip: optionalKey(Ip),
    Ipv6: optionalKey(Ipv6),
    Status: optionalKey(IpAddressStatus),
    StatusMessage: optionalKey(StatusMessage),
    CreationTime: optionalKey(Rfc3339TimeString),
    ModificationTime: optionalKey(Rfc3339TimeString),
  }).annotate({ identifier: "IpAddressResponse" }),
);

export type IpAddressResponse = typeof IpAddressResponse.Type;

export const PartnerThreatProtectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Partner: PartnerValue,
    }).annotate({ identifier: "PartnerThreatProtectionConfig" }),
);

export type PartnerThreatProtectionConfig =
  typeof PartnerThreatProtectionConfig.Type;

export const FirewallAdvancedContentCategoryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Category: FirewallAdvancedContentCategoryValue,
    }).annotate({ identifier: "FirewallAdvancedContentCategoryConfig" }),
  );

export type FirewallAdvancedContentCategoryConfig =
  typeof FirewallAdvancedContentCategoryConfig.Type;

export const FirewallAdvancedThreatCategoryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Category: FirewallAdvancedThreatCategoryValue,
    }).annotate({ identifier: "FirewallAdvancedThreatCategoryConfig" }),
  );

export type FirewallAdvancedThreatCategoryConfig =
  typeof FirewallAdvancedThreatCategoryConfig.Type;

export const DnsThreatProtectionRuleTypeConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Value: DnsThreatProtectionRuleTypeValue,
      ConfidenceThreshold: ConfidenceThreshold,
    }).annotate({ identifier: "DnsThreatProtectionRuleTypeConfig" }),
  );

export type DnsThreatProtectionRuleTypeConfig =
  typeof DnsThreatProtectionRuleTypeConfig.Type;

export const SubscriptionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VendorName: optionalKey(VendorName),
    ProductId: optionalKey(ProductId),
  }).annotate({ identifier: "SubscriptionInfo" }),
);

export type SubscriptionInfo = typeof SubscriptionInfo.Type;

export const BatchDeleteFirewallRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeleteFirewallRuleEntries: Schema_Array(DeleteFirewallRuleEntry),
    }),
);

export type BatchDeleteFirewallRuleRequest =
  typeof BatchDeleteFirewallRuleRequest.Type;

export const BatchDeleteFirewallRuleError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallRule: optionalKey(DeleteFirewallRuleEntry),
      Code: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "BatchDeleteFirewallRuleError" }),
);

export type BatchDeleteFirewallRuleError =
  typeof BatchDeleteFirewallRuleError.Type;

export const AssociateFirewallRuleGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreatorRequestId: CreatorRequestId,
      FirewallRuleGroupId: ResourceId,
      VpcId: ResourceId,
      Priority: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      Name: Name,
      MutationProtection: optionalKey(MutationProtectionStatus),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type AssociateFirewallRuleGroupRequest =
  typeof AssociateFirewallRuleGroupRequest.Type;

export const CreateFirewallDomainListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreatorRequestId: CreatorRequestId,
      Name: Name,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateFirewallDomainListRequest =
  typeof CreateFirewallDomainListRequest.Type;

export const CreateFirewallRuleGroupRequest = CreateFirewallDomainListRequest;

export type CreateFirewallRuleGroupRequest =
  typeof CreateFirewallRuleGroupRequest.Type;

export const CreateOutpostResolverRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreatorRequestId: CreatorRequestId,
      Name: OutpostResolverName,
      InstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      PreferredInstanceType: OutpostInstanceType,
      OutpostArn: OutpostArn,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateOutpostResolverRequest =
  typeof CreateOutpostResolverRequest.Type;

export const CreateResolverQueryLogConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: ResolverQueryLogConfigName,
      DestinationArn: DestinationArn,
      CreatorRequestId: CreatorRequestId,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type CreateResolverQueryLogConfigRequest =
  typeof CreateResolverQueryLogConfigRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const AssociateFirewallRuleGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallRuleGroupAssociation: optionalKey(FirewallRuleGroupAssociation),
    }),
  );

export type AssociateFirewallRuleGroupResponse =
  typeof AssociateFirewallRuleGroupResponse.Type;

export const DisassociateFirewallRuleGroupResponse =
  AssociateFirewallRuleGroupResponse;

export type DisassociateFirewallRuleGroupResponse =
  typeof DisassociateFirewallRuleGroupResponse.Type;

export const GetFirewallRuleGroupAssociationResponse =
  AssociateFirewallRuleGroupResponse;

export type GetFirewallRuleGroupAssociationResponse =
  typeof GetFirewallRuleGroupAssociationResponse.Type;

export const ListFirewallRuleGroupAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      FirewallRuleGroupAssociations: optionalKey(
        Schema_Array(FirewallRuleGroupAssociation),
      ),
    }),
  );

export type ListFirewallRuleGroupAssociationsResponse =
  typeof ListFirewallRuleGroupAssociationsResponse.Type;

export const UpdateFirewallRuleGroupAssociationResponse =
  AssociateFirewallRuleGroupResponse;

export type UpdateFirewallRuleGroupAssociationResponse =
  typeof UpdateFirewallRuleGroupAssociationResponse.Type;

export const AssociateResolverEndpointIpAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverEndpointId: ResourceId,
      IpAddress: IpAddressUpdate,
    }),
  );

export type AssociateResolverEndpointIpAddressRequest =
  typeof AssociateResolverEndpointIpAddressRequest.Type;

export const DisassociateResolverEndpointIpAddressRequest =
  AssociateResolverEndpointIpAddressRequest;

export type DisassociateResolverEndpointIpAddressRequest =
  typeof DisassociateResolverEndpointIpAddressRequest.Type;

export const CreateResolverEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreatorRequestId: CreatorRequestId,
      Name: optionalKey(Name),
      SecurityGroupIds: Schema_Array(ResourceId),
      Direction: ResolverEndpointDirection,
      IpAddresses: Schema_Array(IpAddressRequest).check(
        isMinLength(2),
        isMaxLength(20),
      ),
      OutpostArn: optionalKey(OutpostArn),
      PreferredInstanceType: optionalKey(OutpostInstanceType),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
      ResolverEndpointType: optionalKey(ResolverEndpointType),
      Protocols: optionalKey(
        Schema_Array(Protocol).check(isMinLength(1), isMaxLength(2)),
      ),
      RniEnhancedMetricsEnabled: optionalKey(Schema_Boolean),
      TargetNameServerMetricsEnabled: optionalKey(Schema_Boolean),
      Dns64Enabled: optionalKey(Schema_Boolean),
      Ipv6InternetAccessEnabled: optionalKey(Schema_Boolean),
    }),
);

export type CreateResolverEndpointRequest =
  typeof CreateResolverEndpointRequest.Type;

export const UpdateResolverEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResolverEndpointId: ResourceId,
      Name: optionalKey(Name),
      ResolverEndpointType: optionalKey(ResolverEndpointType),
      UpdateIpAddresses: optionalKey(
        Schema_Array(UpdateIpAddress).check(isMinLength(0), isMaxLength(50)),
      ),
      Protocols: optionalKey(
        Schema_Array(Protocol).check(isMinLength(1), isMaxLength(2)),
      ),
      RniEnhancedMetricsEnabled: optionalKey(Schema_Boolean),
      TargetNameServerMetricsEnabled: optionalKey(Schema_Boolean),
      Dns64Enabled: optionalKey(Schema_Boolean),
      Ipv6InternetAccessEnabled: optionalKey(Schema_Boolean),
    }),
);

export type UpdateResolverEndpointRequest =
  typeof UpdateResolverEndpointRequest.Type;

export const AssociateResolverEndpointIpAddressResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverEndpoint: optionalKey(ResolverEndpoint),
    }),
  );

export type AssociateResolverEndpointIpAddressResponse =
  typeof AssociateResolverEndpointIpAddressResponse.Type;

export const CreateResolverEndpointResponse =
  AssociateResolverEndpointIpAddressResponse;

export type CreateResolverEndpointResponse =
  typeof CreateResolverEndpointResponse.Type;

export const DeleteResolverEndpointResponse =
  AssociateResolverEndpointIpAddressResponse;

export type DeleteResolverEndpointResponse =
  typeof DeleteResolverEndpointResponse.Type;

export const DisassociateResolverEndpointIpAddressResponse =
  AssociateResolverEndpointIpAddressResponse;

export type DisassociateResolverEndpointIpAddressResponse =
  typeof DisassociateResolverEndpointIpAddressResponse.Type;

export const GetResolverEndpointResponse =
  AssociateResolverEndpointIpAddressResponse;

export type GetResolverEndpointResponse =
  typeof GetResolverEndpointResponse.Type;

export const ListResolverEndpointsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ResolverEndpoints: optionalKey(Schema_Array(ResolverEndpoint)),
    }),
);

export type ListResolverEndpointsResponse =
  typeof ListResolverEndpointsResponse.Type;

export const UpdateResolverEndpointResponse =
  AssociateResolverEndpointIpAddressResponse;

export type UpdateResolverEndpointResponse =
  typeof UpdateResolverEndpointResponse.Type;

export const AssociateResolverQueryLogConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverQueryLogConfigAssociation: optionalKey(
        ResolverQueryLogConfigAssociation,
      ),
    }),
  );

export type AssociateResolverQueryLogConfigResponse =
  typeof AssociateResolverQueryLogConfigResponse.Type;

export const DisassociateResolverQueryLogConfigResponse =
  AssociateResolverQueryLogConfigResponse;

export type DisassociateResolverQueryLogConfigResponse =
  typeof DisassociateResolverQueryLogConfigResponse.Type;

export const GetResolverQueryLogConfigAssociationResponse =
  AssociateResolverQueryLogConfigResponse;

export type GetResolverQueryLogConfigAssociationResponse =
  typeof GetResolverQueryLogConfigAssociationResponse.Type;

export const ListResolverQueryLogConfigAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      TotalCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      TotalFilteredCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      ResolverQueryLogConfigAssociations: optionalKey(
        Schema_Array(ResolverQueryLogConfigAssociation),
      ),
    }),
  );

export type ListResolverQueryLogConfigAssociationsResponse =
  typeof ListResolverQueryLogConfigAssociationsResponse.Type;

export const AssociateResolverRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResolverRuleAssociation: optionalKey(ResolverRuleAssociation),
    }),
);

export type AssociateResolverRuleResponse =
  typeof AssociateResolverRuleResponse.Type;

export const DisassociateResolverRuleResponse = AssociateResolverRuleResponse;

export type DisassociateResolverRuleResponse =
  typeof DisassociateResolverRuleResponse.Type;

export const GetResolverRuleAssociationResponse = AssociateResolverRuleResponse;

export type GetResolverRuleAssociationResponse =
  typeof GetResolverRuleAssociationResponse.Type;

export const ListResolverRuleAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ResolverRuleAssociations: optionalKey(
        Schema_Array(ResolverRuleAssociation),
      ),
    }),
  );

export type ListResolverRuleAssociationsResponse =
  typeof ListResolverRuleAssociationsResponse.Type;

export const CreateFirewallDomainListResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallDomainList: optionalKey(FirewallDomainList),
    }),
  );

export type CreateFirewallDomainListResponse =
  typeof CreateFirewallDomainListResponse.Type;

export const DeleteFirewallDomainListResponse =
  CreateFirewallDomainListResponse;

export type DeleteFirewallDomainListResponse =
  typeof DeleteFirewallDomainListResponse.Type;

export const GetFirewallDomainListResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallDomainList: optionalKey(FirewallDomainList),
      FirewallRuleGroupId: optionalKey(ResourceId),
      FirewallThreatProtectionId: optionalKey(ResourceId),
    }),
);

export type GetFirewallDomainListResponse =
  typeof GetFirewallDomainListResponse.Type;

export const ListFirewallDomainListsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      FirewallDomainLists: optionalKey(
        Schema_Array(FirewallDomainListMetadata),
      ),
    }),
);

export type ListFirewallDomainListsResponse =
  typeof ListFirewallDomainListsResponse.Type;

export const GetFirewallConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallConfig: optionalKey(FirewallConfig),
  }),
);

export type GetFirewallConfigResponse = typeof GetFirewallConfigResponse.Type;

export const ListFirewallConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      FirewallConfigs: optionalKey(Schema_Array(FirewallConfig)),
    }),
);

export type ListFirewallConfigsResponse =
  typeof ListFirewallConfigsResponse.Type;

export const UpdateFirewallConfigResponse = GetFirewallConfigResponse;

export type UpdateFirewallConfigResponse =
  typeof UpdateFirewallConfigResponse.Type;

export const CreateFirewallRuleGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallRuleGroup: optionalKey(FirewallRuleGroup),
    }),
);

export type CreateFirewallRuleGroupResponse =
  typeof CreateFirewallRuleGroupResponse.Type;

export const DeleteFirewallRuleGroupResponse = CreateFirewallRuleGroupResponse;

export type DeleteFirewallRuleGroupResponse =
  typeof DeleteFirewallRuleGroupResponse.Type;

export const GetFirewallRuleGroupResponse = CreateFirewallRuleGroupResponse;

export type GetFirewallRuleGroupResponse =
  typeof GetFirewallRuleGroupResponse.Type;

export const ListFirewallRuleGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      FirewallRuleGroups: optionalKey(Schema_Array(FirewallRuleGroupMetadata)),
    }),
);

export type ListFirewallRuleGroupsResponse =
  typeof ListFirewallRuleGroupsResponse.Type;

export const CreateOutpostResolverResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OutpostResolver: optionalKey(OutpostResolver),
    }),
);

export type CreateOutpostResolverResponse =
  typeof CreateOutpostResolverResponse.Type;

export const DeleteOutpostResolverResponse = CreateOutpostResolverResponse;

export type DeleteOutpostResolverResponse =
  typeof DeleteOutpostResolverResponse.Type;

export const GetOutpostResolverResponse = CreateOutpostResolverResponse;

export type GetOutpostResolverResponse = typeof GetOutpostResolverResponse.Type;

export const ListOutpostResolversResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OutpostResolvers: optionalKey(Schema_Array(OutpostResolver)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListOutpostResolversResponse =
  typeof ListOutpostResolversResponse.Type;

export const UpdateOutpostResolverResponse = CreateOutpostResolverResponse;

export type UpdateOutpostResolverResponse =
  typeof UpdateOutpostResolverResponse.Type;

export const CreateResolverQueryLogConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResolverQueryLogConfig: optionalKey(ResolverQueryLogConfig),
    }),
  );

export type CreateResolverQueryLogConfigResponse =
  typeof CreateResolverQueryLogConfigResponse.Type;

export const DeleteResolverQueryLogConfigResponse =
  CreateResolverQueryLogConfigResponse;

export type DeleteResolverQueryLogConfigResponse =
  typeof DeleteResolverQueryLogConfigResponse.Type;

export const GetResolverQueryLogConfigResponse =
  CreateResolverQueryLogConfigResponse;

export type GetResolverQueryLogConfigResponse =
  typeof GetResolverQueryLogConfigResponse.Type;

export const ListResolverQueryLogConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      TotalCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      TotalFilteredCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      ResolverQueryLogConfigs: optionalKey(
        Schema_Array(ResolverQueryLogConfig),
      ),
    }),
  );

export type ListResolverQueryLogConfigsResponse =
  typeof ListResolverQueryLogConfigsResponse.Type;

export const CreateResolverRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatorRequestId: CreatorRequestId,
    Name: optionalKey(Name),
    RuleType: RuleTypeOption,
    DomainName: optionalKey(DomainName),
    TargetIps: optionalKey(Schema_Array(TargetAddress).check(isMinLength(1))),
    ResolverEndpointId: optionalKey(ResourceId),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    DelegationRecord: optionalKey(DelegationRecord),
  }),
);

export type CreateResolverRuleRequest = typeof CreateResolverRuleRequest.Type;

export const ResolverRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(ResourceId),
    CreatorRequestId: optionalKey(CreatorRequestId),
    Arn: optionalKey(Arn),
    DomainName: optionalKey(DomainName),
    Status: optionalKey(ResolverRuleStatus),
    StatusMessage: optionalKey(StatusMessage),
    RuleType: optionalKey(RuleTypeOption),
    Name: optionalKey(Name),
    TargetIps: optionalKey(Schema_Array(TargetAddress).check(isMinLength(1))),
    ResolverEndpointId: optionalKey(ResourceId),
    OwnerId: optionalKey(AccountId),
    ShareStatus: optionalKey(ShareStatus),
    CreationTime: optionalKey(Rfc3339TimeString),
    ModificationTime: optionalKey(Rfc3339TimeString),
    DelegationRecord: optionalKey(DelegationRecord),
  }).annotate({ identifier: "ResolverRule" }),
);

export type ResolverRule = typeof ResolverRule.Type;

export const ResolverRuleConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Name),
    TargetIps: optionalKey(Schema_Array(TargetAddress).check(isMinLength(1))),
    ResolverEndpointId: optionalKey(ResourceId),
  }).annotate({ identifier: "ResolverRuleConfig" }),
);

export type ResolverRuleConfig = typeof ResolverRuleConfig.Type;

export const GetResolverConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResolverConfig: optionalKey(ResolverConfig),
  }),
);

export type GetResolverConfigResponse = typeof GetResolverConfigResponse.Type;

export const ListResolverConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      ResolverConfigs: optionalKey(Schema_Array(ResolverConfig)),
    }),
);

export type ListResolverConfigsResponse =
  typeof ListResolverConfigsResponse.Type;

export const UpdateResolverConfigResponse = GetResolverConfigResponse;

export type UpdateResolverConfigResponse =
  typeof UpdateResolverConfigResponse.Type;

export const GetResolverDnssecConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResolverDNSSECConfig: optionalKey(ResolverDnssecConfig),
    }),
);

export type GetResolverDnssecConfigResponse =
  typeof GetResolverDnssecConfigResponse.Type;

export const ListResolverDnssecConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      ResolverDnssecConfigs: optionalKey(Schema_Array(ResolverDnssecConfig)),
    }),
  );

export type ListResolverDnssecConfigsResponse =
  typeof ListResolverDnssecConfigsResponse.Type;

export const UpdateResolverDnssecConfigResponse =
  GetResolverDnssecConfigResponse;

export type UpdateResolverDnssecConfigResponse =
  typeof UpdateResolverDnssecConfigResponse.Type;

export const ListFirewallRuleDomainsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallRuleGroupId: ResourceId,
      FirewallThreatProtectionId: optionalKey(ResourceId),
      FirewallDomainListId: optionalKey(ResourceId),
      QueryOptions: optionalKey(ListFirewallRuleDomainsQueryOptions),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListFirewallRuleDomainsRequest =
  typeof ListFirewallRuleDomainsRequest.Type;

export const ListFirewallRuleDomainsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Domains: optionalKey(Schema_Array(FirewallRuleDomain)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListFirewallRuleDomainsResponse =
  typeof ListFirewallRuleDomainsResponse.Type;

export const ListResolverDnssecConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }),
  );

export type ListResolverDnssecConfigsRequest =
  typeof ListResolverDnssecConfigsRequest.Type;

export const ListResolverEndpointsRequest = ListResolverDnssecConfigsRequest;

export type ListResolverEndpointsRequest =
  typeof ListResolverEndpointsRequest.Type;

export const ListResolverQueryLogConfigAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      SortBy: optionalKey(SortByKey),
      SortOrder: optionalKey(SortOrder),
    }),
  );

export type ListResolverQueryLogConfigAssociationsRequest =
  typeof ListResolverQueryLogConfigAssociationsRequest.Type;

export const ListResolverQueryLogConfigsRequest =
  ListResolverQueryLogConfigAssociationsRequest;

export type ListResolverQueryLogConfigsRequest =
  typeof ListResolverQueryLogConfigsRequest.Type;

export const ListResolverRuleAssociationsRequest =
  ListResolverDnssecConfigsRequest;

export type ListResolverRuleAssociationsRequest =
  typeof ListResolverRuleAssociationsRequest.Type;

export const ListResolverRulesRequest = ListResolverDnssecConfigsRequest;

export type ListResolverRulesRequest = typeof ListResolverRulesRequest.Type;

export const ListResolverEndpointIpAddressesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      IpAddresses: optionalKey(Schema_Array(IpAddressResponse)),
    }),
  );

export type ListResolverEndpointIpAddressesResponse =
  typeof ListResolverEndpointIpAddressesResponse.Type;

export const FirewallRuleType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PartnerThreatProtection: optionalKey(PartnerThreatProtectionConfig),
    FirewallAdvancedContentCategory: optionalKey(
      FirewallAdvancedContentCategoryConfig,
    ),
    FirewallAdvancedThreatCategory: optionalKey(
      FirewallAdvancedThreatCategoryConfig,
    ),
    DnsThreatProtection: optionalKey(DnsThreatProtectionRuleTypeConfig),
    AutoAllowlist: optionalKey(AutoAllowlistConfig),
  }).annotate({ identifier: "FirewallRuleType" }),
);

export type FirewallRuleType = typeof FirewallRuleType.Type;

export const FirewallRuleTypeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleType: optionalKey(RuleTypeName),
    Value: optionalKey(RuleTypeValue),
    DisplayName: optionalKey(DisplayName),
    Description: optionalKey(RuleTypeDescription),
    SubscriptionInfo: optionalKey(SubscriptionInfo),
  }).annotate({ identifier: "FirewallRuleTypeDefinition" }),
);

export type FirewallRuleTypeDefinition = typeof FirewallRuleTypeDefinition.Type;

export const CreateResolverRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResolverRule: optionalKey(ResolverRule),
  }),
);

export type CreateResolverRuleResponse = typeof CreateResolverRuleResponse.Type;

export const DeleteResolverRuleResponse = CreateResolverRuleResponse;

export type DeleteResolverRuleResponse = typeof DeleteResolverRuleResponse.Type;

export const GetResolverRuleResponse = CreateResolverRuleResponse;

export type GetResolverRuleResponse = typeof GetResolverRuleResponse.Type;

export const ListResolverRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResolverRules: optionalKey(Schema_Array(ResolverRule)),
  }),
);

export type ListResolverRulesResponse = typeof ListResolverRulesResponse.Type;

export const UpdateResolverRuleResponse = CreateResolverRuleResponse;

export type UpdateResolverRuleResponse = typeof UpdateResolverRuleResponse.Type;

export const UpdateResolverRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResolverRuleId: ResourceId,
    Config: ResolverRuleConfig,
  }),
);

export type UpdateResolverRuleRequest = typeof UpdateResolverRuleRequest.Type;

export const CreateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatorRequestId: CreatorRequestId,
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: optionalKey(ResourceId),
    Priority: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    Action: Action,
    BlockResponse: optionalKey(BlockResponse),
    BlockOverrideDomain: optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: Name,
    FirewallDomainRedirectionAction: optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: optionalKey(Qtype),
    DnsThreatProtection: optionalKey(DnsThreatProtection),
    ConfidenceThreshold: optionalKey(ConfidenceThreshold),
    FirewallRuleType: optionalKey(FirewallRuleType),
  }),
);

export type CreateFirewallRuleRequest = typeof CreateFirewallRuleRequest.Type;

export const UpdateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: optionalKey(ResourceId),
    FirewallThreatProtectionId: optionalKey(ResourceId),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Action: optionalKey(Action),
    BlockResponse: optionalKey(BlockResponse),
    BlockOverrideDomain: optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: optionalKey(Name),
    FirewallDomainRedirectionAction: optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: optionalKey(Qtype),
    DnsThreatProtection: optionalKey(DnsThreatProtection),
    ConfidenceThreshold: optionalKey(ConfidenceThreshold),
    FirewallRuleType: optionalKey(FirewallRuleType),
  }),
);

export type UpdateFirewallRuleRequest = typeof UpdateFirewallRuleRequest.Type;

export const CreateFirewallRuleEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatorRequestId: CreatorRequestId,
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: optionalKey(ResourceId),
    Priority: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    Action: Action,
    BlockResponse: optionalKey(BlockResponse),
    BlockOverrideDomain: optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: Name,
    FirewallDomainRedirectionAction: optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: optionalKey(Qtype),
    DnsThreatProtection: optionalKey(DnsThreatProtection),
    ConfidenceThreshold: optionalKey(ConfidenceThreshold),
    FirewallRuleType: optionalKey(FirewallRuleType),
  }).annotate({ identifier: "CreateFirewallRuleEntry" }),
);

export type CreateFirewallRuleEntry = typeof CreateFirewallRuleEntry.Type;

export const FirewallRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRuleGroupId: optionalKey(ResourceId),
    FirewallDomainListId: optionalKey(ResourceId),
    FirewallThreatProtectionId: optionalKey(ResourceId),
    Name: optionalKey(Name),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Action: optionalKey(Action),
    BlockResponse: optionalKey(BlockResponse),
    BlockOverrideDomain: optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    CreatorRequestId: optionalKey(CreatorRequestId),
    CreationTime: optionalKey(Rfc3339TimeString),
    ModificationTime: optionalKey(Rfc3339TimeString),
    FirewallDomainRedirectionAction: optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: optionalKey(Qtype),
    DnsThreatProtection: optionalKey(DnsThreatProtection),
    ConfidenceThreshold: optionalKey(ConfidenceThreshold),
    FirewallRuleType: optionalKey(FirewallRuleType),
    Status: optionalKey(FirewallRuleStatus),
    StatusMessage: optionalKey(FirewallRuleStatusMessage),
  }).annotate({ identifier: "FirewallRule" }),
);

export type FirewallRule = typeof FirewallRule.Type;

export const UpdateFirewallRuleEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: optionalKey(ResourceId),
    FirewallThreatProtectionId: optionalKey(ResourceId),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Action: optionalKey(Action),
    BlockResponse: optionalKey(BlockResponse),
    BlockOverrideDomain: optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: optionalKey(Name),
    FirewallDomainRedirectionAction: optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: optionalKey(Qtype),
    DnsThreatProtection: optionalKey(DnsThreatProtection),
    ConfidenceThreshold: optionalKey(ConfidenceThreshold),
    FirewallRuleType: optionalKey(FirewallRuleType),
  }).annotate({ identifier: "UpdateFirewallRuleEntry" }),
);

export type UpdateFirewallRuleEntry = typeof UpdateFirewallRuleEntry.Type;

export const ListFirewallRuleTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallRuleTypes: optionalKey(Schema_Array(FirewallRuleTypeDefinition)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListFirewallRuleTypesResponse =
  typeof ListFirewallRuleTypesResponse.Type;

export const BatchCreateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreateFirewallRuleEntries: Schema_Array(CreateFirewallRuleEntry),
    }),
);

export type BatchCreateFirewallRuleRequest =
  typeof BatchCreateFirewallRuleRequest.Type;

export const BatchCreateFirewallRuleError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallRule: optionalKey(CreateFirewallRuleEntry),
      Code: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "BatchCreateFirewallRuleError" }),
);

export type BatchCreateFirewallRuleError =
  typeof BatchCreateFirewallRuleError.Type;

export const BatchDeleteFirewallRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeletedFirewallRules: optionalKey(Schema_Array(FirewallRule)),
      DeleteErrors: optionalKey(Schema_Array(BatchDeleteFirewallRuleError)),
    }),
);

export type BatchDeleteFirewallRuleResponse =
  typeof BatchDeleteFirewallRuleResponse.Type;

export const CreateFirewallRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRule: optionalKey(FirewallRule),
  }),
);

export type CreateFirewallRuleResponse = typeof CreateFirewallRuleResponse.Type;

export const DeleteFirewallRuleResponse = CreateFirewallRuleResponse;

export type DeleteFirewallRuleResponse = typeof DeleteFirewallRuleResponse.Type;

export const ListFirewallRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    FirewallRules: optionalKey(Schema_Array(FirewallRule)),
  }),
);

export type ListFirewallRulesResponse = typeof ListFirewallRulesResponse.Type;

export const UpdateFirewallRuleResponse = CreateFirewallRuleResponse;

export type UpdateFirewallRuleResponse = typeof UpdateFirewallRuleResponse.Type;

export const BatchUpdateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateFirewallRuleEntries: Schema_Array(UpdateFirewallRuleEntry),
    }),
);

export type BatchUpdateFirewallRuleRequest =
  typeof BatchUpdateFirewallRuleRequest.Type;

export const BatchUpdateFirewallRuleError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallRule: optionalKey(UpdateFirewallRuleEntry),
      Code: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "BatchUpdateFirewallRuleError" }),
);

export type BatchUpdateFirewallRuleError =
  typeof BatchUpdateFirewallRuleError.Type;

export const BatchCreateFirewallRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreatedFirewallRules: optionalKey(Schema_Array(FirewallRule)),
      CreateErrors: optionalKey(Schema_Array(BatchCreateFirewallRuleError)),
    }),
);

export type BatchCreateFirewallRuleResponse =
  typeof BatchCreateFirewallRuleResponse.Type;

export const BatchUpdateFirewallRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdatedFirewallRules: optionalKey(Schema_Array(FirewallRule)),
      UpdateErrors: optionalKey(Schema_Array(BatchUpdateFirewallRuleError)),
    }),
);

export type BatchUpdateFirewallRuleResponse =
  typeof BatchUpdateFirewallRuleResponse.Type;
