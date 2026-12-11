// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServiceErrorException = AccessDeniedException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    ResourceType: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    Message: Schema.String,
    FieldName: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListFirewallConfigsRequest = typeof ListFirewallConfigsRequest.Type;

export const ListFirewallDomainListsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListFirewallDomainListsRequest =
  typeof ListFirewallDomainListsRequest.Type;

export const ListFirewallRuleGroupsRequest = ListFirewallDomainListsRequest;

export type ListFirewallRuleGroupsRequest =
  typeof ListFirewallRuleGroupsRequest.Type;

export const ListResolverConfigsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListResolverConfigsRequest = typeof ListResolverConfigsRequest.Type;

export const InvalidNextTokenException = AccessDeniedException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const PutFirewallRuleGroupPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReturnValue: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "CreatorRequestId",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type CreatorRequestId = typeof CreatorRequestId.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceId",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const MutationProtectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "MutationProtectionStatus" }),
);

export type MutationProtectionStatus = typeof MutationProtectionStatus.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALLOW"),
    Schema.Literal("BLOCK"),
    Schema.Literal("ALERT"),
  ]).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const BlockResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NODATA"),
    Schema.Literal("NXDOMAIN"),
    Schema.Literal("OVERRIDE"),
  ]).annotate({ identifier: "BlockResponse" }),
);

export type BlockResponse = typeof BlockResponse.Type;

export const BlockOverrideDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "BlockOverrideDomain",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type BlockOverrideDomain = typeof BlockOverrideDomain.Type;

export const BlockOverrideDnsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("CNAME").annotate({ identifier: "BlockOverrideDnsType" }),
);

export type BlockOverrideDnsType = typeof BlockOverrideDnsType.Type;

export const FirewallDomainRedirectionAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("INSPECT_REDIRECTION_DOMAIN"),
      Schema.Literal("TRUST_REDIRECTION_DOMAIN"),
    ]).annotate({ identifier: "FirewallDomainRedirectionAction" }),
);

export type FirewallDomainRedirectionAction =
  typeof FirewallDomainRedirectionAction.Type;

export const Qtype = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16).annotate({
      identifier: "Qtype",
      expected: "a string with at most 16 code points",
    }),
  ),
);

export type Qtype = typeof Qtype.Type;

export const DnsThreatProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DGA"),
    Schema.Literal("DNS_TUNNELING"),
    Schema.Literal("DICTIONARY_DGA"),
  ]).annotate({ identifier: "DnsThreatProtection" }),
);

export type DnsThreatProtection = typeof DnsThreatProtection.Type;

export const ConfidenceThreshold = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LOW"),
    Schema.Literal("MEDIUM"),
    Schema.Literal("HIGH"),
  ]).annotate({ identifier: "ConfidenceThreshold" }),
);

export type ConfidenceThreshold = typeof ConfidenceThreshold.Type;

export const OutpostResolverName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "OutpostResolverName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type OutpostResolverName = typeof OutpostResolverName.Type;

export const OutpostInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "OutpostInstanceType",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type OutpostInstanceType = typeof OutpostInstanceType.Type;

export const OutpostArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_2.annotate({ identifier: "OutpostArn" }),
  ),
);

export type OutpostArn = typeof OutpostArn.Type;

export const ResolverEndpointDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INBOUND"),
    Schema.Literal("OUTBOUND"),
    Schema.Literal("INBOUND_DELEGATION"),
  ]).annotate({ identifier: "ResolverEndpointDirection" }),
);

export type ResolverEndpointDirection = typeof ResolverEndpointDirection.Type;

export const ResolverEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IPV6"),
    Schema.Literal("IPV4"),
    Schema.Literal("DUALSTACK"),
  ]).annotate({ identifier: "ResolverEndpointType" }),
);

export type ResolverEndpointType = typeof ResolverEndpointType.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DoH"),
    Schema.Literal("Do53"),
    Schema.Literal("DoH-FIPS"),
  ]).annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const ResolverQueryLogConfigName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern.annotate({ identifier: "ResolverQueryLogConfigName" }),
  ),
);

export type ResolverQueryLogConfigName = typeof ResolverQueryLogConfigName.Type;

export const DestinationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(600).annotate({
      identifier: "DestinationArn",
      expected: "a string with at most 600 code points",
    }),
  ),
);

export type DestinationArn = typeof DestinationArn.Type;

export const RuleTypeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FORWARD"),
    Schema.Literal("SYSTEM"),
    Schema.Literal("RECURSIVE"),
    Schema.Literal("DELEGATE"),
  ]).annotate({ identifier: "RuleTypeOption" }),
);

export type RuleTypeOption = typeof RuleTypeOption.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "DomainName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const DelegationRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "DelegationRecord",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type DelegationRecord = typeof DelegationRecord.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "Arn",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type Arn = typeof Arn.Type;

export const FirewallRuleGroupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(30000).annotate({
      identifier: "FirewallRuleGroupPolicy",
      expected: "a string with at most 30000 code points",
    }),
  ),
);

export type FirewallRuleGroupPolicy = typeof FirewallRuleGroupPolicy.Type;

export const ResolverQueryLogConfigPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(30000).annotate({
        identifier: "ResolverQueryLogConfigPolicy",
        expected: "a string with at most 30000 code points",
      }),
    ),
);

export type ResolverQueryLogConfigPolicy =
  typeof ResolverQueryLogConfigPolicy.Type;

export const ResolverRulePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(30000).annotate({
      identifier: "ResolverRulePolicy",
      expected: "a string with at most 30000 code points",
    }),
  ),
);

export type ResolverRulePolicy = typeof ResolverRulePolicy.Type;

export const FirewallDomainImportOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("REPLACE").annotate({
      identifier: "FirewallDomainImportOperation",
    }),
);

export type FirewallDomainImportOperation =
  typeof FirewallDomainImportOperation.Type;

export const DomainListFileUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "DomainListFileUrl",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type DomainListFileUrl = typeof DomainListFileUrl.Type;

export const FirewallDomainListStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETE"),
    Schema.Literal("COMPLETE_IMPORT_FAILED"),
    Schema.Literal("IMPORTING"),
    Schema.Literal("DELETING"),
    Schema.Literal("UPDATING"),
  ]).annotate({ identifier: "FirewallDomainListStatus" }),
);

export type FirewallDomainListStatus = typeof FirewallDomainListStatus.Type;

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "StatusMessage",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type StatusMessage = typeof StatusMessage.Type;

export const FirewallDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "FirewallDomainName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type FirewallDomainName = typeof FirewallDomainName.Type;

export const FirewallRuleGroupAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("COMPLETE"),
      Schema.Literal("DELETING"),
      Schema.Literal("UPDATING"),
    ]).annotate({ identifier: "FirewallRuleGroupAssociationStatus" }),
  );

export type FirewallRuleGroupAssociationStatus =
  typeof FirewallRuleGroupAssociationStatus.Type;

export const RuleTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "RuleTypeName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type RuleTypeName = typeof RuleTypeName.Type;

export const SortByKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "SortByKey",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type SortByKey = typeof SortByKey.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ASCENDING"),
    Schema.Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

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

export const FirewallFailOpenStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
    Schema.Literal("USE_LOCAL_RESOURCE_SETTING"),
  ]).annotate({ identifier: "FirewallFailOpenStatus" }),
);

export type FirewallFailOpenStatus = typeof FirewallFailOpenStatus.Type;

export const FirewallDomainUpdateOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ADD"),
      Schema.Literal("REMOVE"),
      Schema.Literal("REPLACE"),
    ]).annotate({ identifier: "FirewallDomainUpdateOperation" }),
);

export type FirewallDomainUpdateOperation =
  typeof FirewallDomainUpdateOperation.Type;

export const AutodefinedReverseFlag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLE"),
    Schema.Literal("DISABLE"),
    Schema.Literal("USE_LOCAL_RESOURCE_SETTING"),
  ]).annotate({ identifier: "AutodefinedReverseFlag" }),
);

export type AutodefinedReverseFlag = typeof AutodefinedReverseFlag.Type;

export const Validation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLE"),
    Schema.Literal("DISABLE"),
    Schema.Literal("USE_LOCAL_RESOURCE_SETTING"),
  ]).annotate({ identifier: "Validation" }),
);

export type Validation = typeof Validation.Type;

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

export const ServicePrinciple = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "ServicePrinciple",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type ServicePrinciple = typeof ServicePrinciple.Type;

export const Rfc3339TimeString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(40).annotate({
      identifier: "Rfc3339TimeString",
      expected: "a string with at most 40 code points",
    }),
  ),
);

export type Rfc3339TimeString = typeof Rfc3339TimeString.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "SubnetId",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const Ip = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "Ip",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type Ip = typeof Ip.Type;

export const Ipv6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(39).annotate({
      identifier: "Ipv6",
      expected: "a string with at most 39 code points",
    }),
  ),
);

export type Ipv6 = typeof Ipv6.Type;

export const ResolverEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("OPERATIONAL"),
    Schema.Literal("UPDATING"),
    Schema.Literal("AUTO_RECOVERING"),
    Schema.Literal("ACTION_NEEDED"),
    Schema.Literal("DELETING"),
  ]).annotate({ identifier: "ResolverEndpointStatus" }),
);

export type ResolverEndpointStatus = typeof ResolverEndpointStatus.Type;

export const ResolverQueryLogConfigAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("CREATING"),
      Schema.Literal("ACTIVE"),
      Schema.Literal("ACTION_NEEDED"),
      Schema.Literal("DELETING"),
      Schema.Literal("FAILED"),
    ]).annotate({ identifier: "ResolverQueryLogConfigAssociationStatus" }),
  );

export type ResolverQueryLogConfigAssociationStatus =
  typeof ResolverQueryLogConfigAssociationStatus.Type;

export const ResolverQueryLogConfigAssociationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("NONE"),
      Schema.Literal("DESTINATION_NOT_FOUND"),
      Schema.Literal("ACCESS_DENIED"),
      Schema.Literal("INTERNAL_SERVICE_ERROR"),
    ]).annotate({ identifier: "ResolverQueryLogConfigAssociationError" }),
  );

export type ResolverQueryLogConfigAssociationError =
  typeof ResolverQueryLogConfigAssociationError.Type;

export const ResolverRuleAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("CREATING"),
      Schema.Literal("COMPLETE"),
      Schema.Literal("DELETING"),
      Schema.Literal("FAILED"),
      Schema.Literal("OVERRIDDEN"),
    ]).annotate({ identifier: "ResolverRuleAssociationStatus" }),
);

export type ResolverRuleAssociationStatus =
  typeof ResolverRuleAssociationStatus.Type;

export const FirewallRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "FirewallRuleStatus",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type FirewallRuleStatus = typeof FirewallRuleStatus.Type;

export const FirewallRuleStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "FirewallRuleStatusMessage",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type FirewallRuleStatusMessage = typeof FirewallRuleStatusMessage.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "Category",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type Category = typeof Category.Type;

export const DomainListType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("THREAT"), Schema.Literal("CONTENT")]).annotate({
    identifier: "DomainListType",
  }),
);

export type DomainListType = typeof DomainListType.Type;

export const FirewallRuleGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETE"),
    Schema.Literal("DELETING"),
    Schema.Literal("UPDATING"),
  ]).annotate({ identifier: "FirewallRuleGroupStatus" }),
);

export type FirewallRuleGroupStatus = typeof FirewallRuleGroupStatus.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "AccountId",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NOT_SHARED"),
    Schema.Literal("SHARED_WITH_ME"),
    Schema.Literal("SHARED_BY_ME"),
  ]).annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const OutpostResolverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("OPERATIONAL"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("ACTION_NEEDED"),
    Schema.Literal("FAILED_CREATION"),
    Schema.Literal("FAILED_DELETION"),
  ]).annotate({ identifier: "OutpostResolverStatus" }),
);

export type OutpostResolverStatus = typeof OutpostResolverStatus.Type;

export const OutpostResolverStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(4096).annotate({
        identifier: "OutpostResolverStatusMessage",
        expected: "a string with at most 4096 code points",
      }),
    ),
);

export type OutpostResolverStatusMessage =
  typeof OutpostResolverStatusMessage.Type;

export const ResolverQueryLogConfigStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("CREATING"),
      Schema.Literal("CREATED"),
      Schema.Literal("DELETING"),
      Schema.Literal("FAILED"),
    ]).annotate({ identifier: "ResolverQueryLogConfigStatus" }),
);

export type ResolverQueryLogConfigStatus =
  typeof ResolverQueryLogConfigStatus.Type;

export const ServerNameIndication = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ServerNameIndication",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ServerNameIndication = typeof ServerNameIndication.Type;

export const ResolverRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETE"),
    Schema.Literal("DELETING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ResolverRuleStatus" }),
);

export type ResolverRuleStatus = typeof ResolverRuleStatus.Type;

export const ResolverAutodefinedReverseStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLING"),
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLING"),
      Schema.Literal("DISABLED"),
      Schema.Literal("UPDATING_TO_USE_LOCAL_RESOURCE_SETTING"),
      Schema.Literal("USE_LOCAL_RESOURCE_SETTING"),
    ]).annotate({ identifier: "ResolverAutodefinedReverseStatus" }),
  );

export type ResolverAutodefinedReverseStatus =
  typeof ResolverAutodefinedReverseStatus.Type;

export const ResolverDNSSECValidationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ENABLING"),
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLING"),
      Schema.Literal("DISABLED"),
      Schema.Literal("UPDATING_TO_USE_LOCAL_RESOURCE_SETTING"),
      Schema.Literal("USE_LOCAL_RESOURCE_SETTING"),
    ]).annotate({ identifier: "ResolverDNSSECValidationStatus" }),
);

export type ResolverDNSSECValidationStatus =
  typeof ResolverDNSSECValidationStatus.Type;

export const RuleTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "RuleTypeValue",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type RuleTypeValue = typeof RuleTypeValue.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "DisplayName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const RuleTypeDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "RuleTypeDescription",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type RuleTypeDescription = typeof RuleTypeDescription.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "FilterName",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type FilterName = typeof FilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(600).annotate({
      identifier: "FilterValue",
      expected: "a string with at most 600 code points",
    }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const IpAddressStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("FAILED_CREATION"),
    Schema.Literal("FAILED_CREATION_INSUFFICIENT_EC2_CAPACITY_IN_OUTPOST"),
    Schema.Literal("ATTACHING"),
    Schema.Literal("ATTACHED"),
    Schema.Literal("REMAP_DETACHING"),
    Schema.Literal("REMAP_ATTACHING"),
    Schema.Literal("DETACHING"),
    Schema.Literal("FAILED_RESOURCE_GONE"),
    Schema.Literal("DELETING"),
    Schema.Literal("DELETE_FAILED_FAS_EXPIRED"),
    Schema.Literal("UPDATING"),
    Schema.Literal("UPDATE_FAILED"),
    Schema.Literal("ISOLATED"),
  ]).annotate({ identifier: "IpAddressStatus" }),
);

export type IpAddressStatus = typeof IpAddressStatus.Type;

export const PartnerValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "PartnerValue",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type PartnerValue = typeof PartnerValue.Type;

export const FirewallAdvancedContentCategoryValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        identifier: "FirewallAdvancedContentCategoryValue",
        expected: "a string with at most 128 code points",
      }),
    ),
  );

export type FirewallAdvancedContentCategoryValue =
  typeof FirewallAdvancedContentCategoryValue.Type;

export const FirewallAdvancedThreatCategoryValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        identifier: "FirewallAdvancedThreatCategoryValue",
        expected: "a string with at most 128 code points",
      }),
    ),
  );

export type FirewallAdvancedThreatCategoryValue =
  typeof FirewallAdvancedThreatCategoryValue.Type;

export const DnsThreatProtectionRuleTypeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        identifier: "DnsThreatProtectionRuleTypeValue",
        expected: "a string with at most 128 code points",
      }),
    ),
  );

export type DnsThreatProtectionRuleTypeValue =
  typeof DnsThreatProtectionRuleTypeValue.Type;

export const VendorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "VendorName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type VendorName = typeof VendorName.Type;

export const ProductId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ProductId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ProductId = typeof ProductId.Type;

export const AssociateResolverQueryLogConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResolverQueryLogConfigId: ResourceId,
      ResourceId: ResourceId,
    }),
  );

export type AssociateResolverQueryLogConfigRequest =
  typeof AssociateResolverQueryLogConfigRequest.Type;

export const DeleteFirewallDomainListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallDomainListId: ResourceId,
    }),
);

export type DeleteFirewallDomainListRequest =
  typeof DeleteFirewallDomainListRequest.Type;

export const DeleteFirewallRuleGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallRuleGroupId: ResourceId,
    }),
);

export type DeleteFirewallRuleGroupRequest =
  typeof DeleteFirewallRuleGroupRequest.Type;

export const DeleteOutpostResolverRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: ResourceId,
    }),
);

export type DeleteOutpostResolverRequest =
  typeof DeleteOutpostResolverRequest.Type;

export const DeleteResolverEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResolverEndpointId: ResourceId,
    }),
);

export type DeleteResolverEndpointRequest =
  typeof DeleteResolverEndpointRequest.Type;

export const DeleteResolverQueryLogConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResolverQueryLogConfigId: ResourceId,
    }),
  );

export type DeleteResolverQueryLogConfigRequest =
  typeof DeleteResolverQueryLogConfigRequest.Type;

export const DeleteResolverRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResolverRuleId: ResourceId,
  }),
);

export type DeleteResolverRuleRequest = typeof DeleteResolverRuleRequest.Type;

export const DisassociateFirewallRuleGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      VPCId: ResourceId,
      ResolverRuleId: ResourceId,
    }),
);

export type DisassociateResolverRuleRequest =
  typeof DisassociateResolverRuleRequest.Type;

export const GetFirewallConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
      ResolverQueryLogConfigAssociationId: ResourceId,
    }),
  );

export type GetResolverQueryLogConfigAssociationRequest =
  typeof GetResolverQueryLogConfigAssociationRequest.Type;

export const GetResolverRuleRequest = DeleteResolverRuleRequest;

export type GetResolverRuleRequest = typeof GetResolverRuleRequest.Type;

export const GetResolverRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResolverRuleAssociationId: ResourceId,
    }),
  );

export type GetResolverRuleAssociationRequest =
  typeof GetResolverRuleAssociationRequest.Type;

export const ListFirewallDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallDomainListId: ResourceId,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListFirewallDomainsRequest = typeof ListFirewallDomainsRequest.Type;

export const ListResolverEndpointIpAddressesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResolverEndpointId: ResourceId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListResolverEndpointIpAddressesRequest =
  typeof ListResolverEndpointIpAddressesRequest.Type;

export const AssociateResolverRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResolverRuleId: ResourceId,
      Name: Schema.optionalKey(Name),
      VPCId: ResourceId,
    }),
);

export type AssociateResolverRuleRequest =
  typeof AssociateResolverRuleRequest.Type;

export const UpdateFirewallRuleGroupAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FirewallRuleGroupAssociationId: ResourceId,
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      MutationProtection: Schema.optionalKey(MutationProtectionStatus),
      Name: Schema.optionalKey(Name),
    }),
  );

export type UpdateFirewallRuleGroupAssociationRequest =
  typeof UpdateFirewallRuleGroupAssociationRequest.Type;

export const ListFirewallRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallRuleGroupId: ResourceId,
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Action: Schema.optionalKey(Action),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListFirewallRulesRequest = typeof ListFirewallRulesRequest.Type;

export const DeleteFirewallRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: Schema.optionalKey(ResourceId),
    FirewallThreatProtectionId: Schema.optionalKey(ResourceId),
    Qtype: Schema.optionalKey(Qtype),
  }),
);

export type DeleteFirewallRuleRequest = typeof DeleteFirewallRuleRequest.Type;

export const DeleteFirewallRuleEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: Schema.optionalKey(ResourceId),
    FirewallThreatProtectionId: Schema.optionalKey(ResourceId),
    Qtype: Schema.optionalKey(Qtype),
  }).annotate({ identifier: "DeleteFirewallRuleEntry" }),
);

export type DeleteFirewallRuleEntry = typeof DeleteFirewallRuleEntry.Type;

export const UpdateOutpostResolverRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: ResourceId,
      Name: Schema.optionalKey(OutpostResolverName),
      InstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      PreferredInstanceType: Schema.optionalKey(OutpostInstanceType),
    }),
);

export type UpdateOutpostResolverRequest =
  typeof UpdateOutpostResolverRequest.Type;

export const ListOutpostResolversRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OutpostArn: Schema.optionalKey(OutpostArn),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListOutpostResolversRequest =
  typeof ListOutpostResolversRequest.Type;

export const GetFirewallRuleGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
  Schema.Struct({
    ResourceArn: Arn,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const GetFirewallRuleGroupPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FirewallRuleGroupPolicy: Schema.optionalKey(FirewallRuleGroupPolicy),
    }),
  );

export type GetFirewallRuleGroupPolicyResponse =
  typeof GetFirewallRuleGroupPolicyResponse.Type;

export const PutFirewallRuleGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Arn,
      FirewallRuleGroupPolicy: FirewallRuleGroupPolicy,
    }),
  );

export type PutFirewallRuleGroupPolicyRequest =
  typeof PutFirewallRuleGroupPolicyRequest.Type;

export const GetResolverQueryLogConfigPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResolverQueryLogConfigPolicy: Schema.optionalKey(
        ResolverQueryLogConfigPolicy,
      ),
    }),
  );

export type GetResolverQueryLogConfigPolicyResponse =
  typeof GetResolverQueryLogConfigPolicyResponse.Type;

export const PutResolverQueryLogConfigPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Arn,
      ResolverQueryLogConfigPolicy: ResolverQueryLogConfigPolicy,
    }),
  );

export type PutResolverQueryLogConfigPolicyRequest =
  typeof PutResolverQueryLogConfigPolicyRequest.Type;

export const GetResolverRulePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResolverRulePolicy: Schema.optionalKey(ResolverRulePolicy),
    }),
);

export type GetResolverRulePolicyResponse =
  typeof GetResolverRulePolicyResponse.Type;

export const PutResolverRulePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Arn: Arn,
      ResolverRulePolicy: ResolverRulePolicy,
    }),
);

export type PutResolverRulePolicyRequest =
  typeof PutResolverRulePolicyRequest.Type;

export const ImportFirewallDomainsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallDomainListId: ResourceId,
      Operation: FirewallDomainImportOperation,
      DomainFileUrl: DomainListFileUrl,
    }),
);

export type ImportFirewallDomainsRequest =
  typeof ImportFirewallDomainsRequest.Type;

export const ImportFirewallDomainsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.optionalKey(ResourceId),
      Name: Schema.optionalKey(Name),
      Status: Schema.optionalKey(FirewallDomainListStatus),
      StatusMessage: Schema.optionalKey(StatusMessage),
    }),
);

export type ImportFirewallDomainsResponse =
  typeof ImportFirewallDomainsResponse.Type;

export const UpdateFirewallDomainsResponse = ImportFirewallDomainsResponse;

export type UpdateFirewallDomainsResponse =
  typeof UpdateFirewallDomainsResponse.Type;

export const ListFirewallDomainsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Domains: Schema.optionalKey(Schema.Array(FirewallDomainName)),
    }),
);

export type ListFirewallDomainsResponse =
  typeof ListFirewallDomainsResponse.Type;

export const ListFirewallRuleGroupAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FirewallRuleGroupId: Schema.optionalKey(ResourceId),
      VpcId: Schema.optionalKey(ResourceId),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Status: Schema.optionalKey(FirewallRuleGroupAssociationStatus),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListFirewallRuleGroupAssociationsRequest =
  typeof ListFirewallRuleGroupAssociationsRequest.Type;

export const ListFirewallRuleTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RuleType: Schema.optionalKey(RuleTypeName),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListFirewallRuleTypesRequest =
  typeof ListFirewallRuleTypesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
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

export const UpdateFirewallConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceId: ResourceId,
      FirewallFailOpen: FirewallFailOpenStatus,
    }),
);

export type UpdateFirewallConfigRequest =
  typeof UpdateFirewallConfigRequest.Type;

export const UpdateFirewallDomainsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallDomainListId: ResourceId,
      Operation: FirewallDomainUpdateOperation,
      Domains: Schema.Array(FirewallDomainName),
    }),
);

export type UpdateFirewallDomainsRequest =
  typeof UpdateFirewallDomainsRequest.Type;

export const UpdateResolverConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceId: ResourceId,
      AutodefinedReverseFlag: AutodefinedReverseFlag,
    }),
);

export type UpdateResolverConfigRequest =
  typeof UpdateResolverConfigRequest.Type;

export const UpdateResolverDnssecConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceId: ResourceId,
      Validation: Validation,
    }),
  );

export type UpdateResolverDnssecConfigRequest =
  typeof UpdateResolverDnssecConfigRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const FirewallRuleGroupAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.optionalKey(ResourceId),
      Arn: Schema.optionalKey(Arn),
      FirewallRuleGroupId: Schema.optionalKey(ResourceId),
      VpcId: Schema.optionalKey(ResourceId),
      Name: Schema.optionalKey(Name),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      MutationProtection: Schema.optionalKey(MutationProtectionStatus),
      ManagedOwnerName: Schema.optionalKey(ServicePrinciple),
      Status: Schema.optionalKey(FirewallRuleGroupAssociationStatus),
      StatusMessage: Schema.optionalKey(StatusMessage),
      CreatorRequestId: Schema.optionalKey(CreatorRequestId),
      CreationTime: Schema.optionalKey(Rfc3339TimeString),
      ModificationTime: Schema.optionalKey(Rfc3339TimeString),
    }).annotate({ identifier: "FirewallRuleGroupAssociation" }),
);

export type FirewallRuleGroupAssociation =
  typeof FirewallRuleGroupAssociation.Type;

export const IpAddressUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpId: Schema.optionalKey(ResourceId),
    SubnetId: Schema.optionalKey(SubnetId),
    Ip: Schema.optionalKey(Ip),
    Ipv6: Schema.optionalKey(Ipv6),
  }).annotate({ identifier: "IpAddressUpdate" }),
);

export type IpAddressUpdate = typeof IpAddressUpdate.Type;

export const IpAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetId: SubnetId,
    Ip: Schema.optionalKey(Ip),
    Ipv6: Schema.optionalKey(Ipv6),
  }).annotate({ identifier: "IpAddressRequest" }),
);

export type IpAddressRequest = typeof IpAddressRequest.Type;

export const UpdateIpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpId: ResourceId,
    Ipv6: Ipv6,
  }).annotate({ identifier: "UpdateIpAddress" }),
);

export type UpdateIpAddress = typeof UpdateIpAddress.Type;

export const ResolverEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    Arn: Schema.optionalKey(Arn),
    Name: Schema.optionalKey(Name),
    SecurityGroupIds: Schema.optionalKey(Schema.Array(ResourceId)),
    Direction: Schema.optionalKey(ResolverEndpointDirection),
    IpAddressCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    HostVPCId: Schema.optionalKey(ResourceId),
    Status: Schema.optionalKey(ResolverEndpointStatus),
    StatusMessage: Schema.optionalKey(StatusMessage),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
    ModificationTime: Schema.optionalKey(Rfc3339TimeString),
    OutpostArn: Schema.optionalKey(OutpostArn),
    PreferredInstanceType: Schema.optionalKey(OutpostInstanceType),
    ResolverEndpointType: Schema.optionalKey(ResolverEndpointType),
    Protocols: Schema.optionalKey(
      Schema.Array(Protocol).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    RniEnhancedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
    TargetNameServerMetricsEnabled: Schema.optionalKey(Schema.Boolean),
    Dns64Enabled: Schema.optionalKey(Schema.Boolean),
    Ipv6InternetAccessEnabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "ResolverEndpoint" }),
);

export type ResolverEndpoint = typeof ResolverEndpoint.Type;

export const ResolverQueryLogConfigAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.optionalKey(ResourceId),
      ResolverQueryLogConfigId: Schema.optionalKey(ResourceId),
      ResourceId: Schema.optionalKey(ResourceId),
      Status: Schema.optionalKey(ResolverQueryLogConfigAssociationStatus),
      Error: Schema.optionalKey(ResolverQueryLogConfigAssociationError),
      ErrorMessage: Schema.optionalKey(Schema.String),
      CreationTime: Schema.optionalKey(Rfc3339TimeString),
    }).annotate({ identifier: "ResolverQueryLogConfigAssociation" }),
  );

export type ResolverQueryLogConfigAssociation =
  typeof ResolverQueryLogConfigAssociation.Type;

export const ResolverRuleAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    ResolverRuleId: Schema.optionalKey(ResourceId),
    Name: Schema.optionalKey(Name),
    VPCId: Schema.optionalKey(ResourceId),
    Status: Schema.optionalKey(ResolverRuleAssociationStatus),
    StatusMessage: Schema.optionalKey(StatusMessage),
  }).annotate({ identifier: "ResolverRuleAssociation" }),
);

export type ResolverRuleAssociation = typeof ResolverRuleAssociation.Type;

export const FirewallDomainList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    Arn: Schema.optionalKey(Arn),
    Name: Schema.optionalKey(Name),
    DomainCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Status: Schema.optionalKey(FirewallDomainListStatus),
    StatusMessage: Schema.optionalKey(StatusMessage),
    ManagedOwnerName: Schema.optionalKey(ServicePrinciple),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
    ModificationTime: Schema.optionalKey(Rfc3339TimeString),
    Category: Schema.optionalKey(Category),
    ManagedListType: Schema.optionalKey(DomainListType),
  }).annotate({ identifier: "FirewallDomainList" }),
);

export type FirewallDomainList = typeof FirewallDomainList.Type;

export const FirewallDomainListMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    Arn: Schema.optionalKey(Arn),
    Name: Schema.optionalKey(Name),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    ManagedOwnerName: Schema.optionalKey(ServicePrinciple),
    ManagedListType: Schema.optionalKey(DomainListType),
    Category: Schema.optionalKey(Category),
  }).annotate({ identifier: "FirewallDomainListMetadata" }),
);

export type FirewallDomainListMetadata = typeof FirewallDomainListMetadata.Type;

export const FirewallConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    ResourceId: Schema.optionalKey(ResourceId),
    OwnerId: Schema.optionalKey(AccountId),
    FirewallFailOpen: Schema.optionalKey(FirewallFailOpenStatus),
  }).annotate({ identifier: "FirewallConfig" }),
);

export type FirewallConfig = typeof FirewallConfig.Type;

export const FirewallRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    Arn: Schema.optionalKey(Arn),
    Name: Schema.optionalKey(Name),
    RuleCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Status: Schema.optionalKey(FirewallRuleGroupStatus),
    StatusMessage: Schema.optionalKey(StatusMessage),
    OwnerId: Schema.optionalKey(AccountId),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    ShareStatus: Schema.optionalKey(ShareStatus),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
    ModificationTime: Schema.optionalKey(Rfc3339TimeString),
  }).annotate({ identifier: "FirewallRuleGroup" }),
);

export type FirewallRuleGroup = typeof FirewallRuleGroup.Type;

export const FirewallRuleGroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    Arn: Schema.optionalKey(Arn),
    Name: Schema.optionalKey(Name),
    OwnerId: Schema.optionalKey(AccountId),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    ShareStatus: Schema.optionalKey(ShareStatus),
  }).annotate({ identifier: "FirewallRuleGroupMetadata" }),
);

export type FirewallRuleGroupMetadata = typeof FirewallRuleGroupMetadata.Type;

export const OutpostResolver = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(Arn),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
    ModificationTime: Schema.optionalKey(Rfc3339TimeString),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    Id: Schema.optionalKey(ResourceId),
    InstanceCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    PreferredInstanceType: Schema.optionalKey(OutpostInstanceType),
    Name: Schema.optionalKey(OutpostResolverName),
    Status: Schema.optionalKey(OutpostResolverStatus),
    StatusMessage: Schema.optionalKey(OutpostResolverStatusMessage),
    OutpostArn: Schema.optionalKey(OutpostArn),
  }).annotate({ identifier: "OutpostResolver" }),
);

export type OutpostResolver = typeof OutpostResolver.Type;

export const ResolverQueryLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    OwnerId: Schema.optionalKey(AccountId),
    Status: Schema.optionalKey(ResolverQueryLogConfigStatus),
    ShareStatus: Schema.optionalKey(ShareStatus),
    AssociationCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Arn: Schema.optionalKey(Arn),
    Name: Schema.optionalKey(ResolverQueryLogConfigName),
    DestinationArn: Schema.optionalKey(DestinationArn),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
  }).annotate({ identifier: "ResolverQueryLogConfig" }),
);

export type ResolverQueryLogConfig = typeof ResolverQueryLogConfig.Type;

export const TargetAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Ip: Schema.optionalKey(Ip),
    Port: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Ipv6: Schema.optionalKey(Ipv6),
    Protocol: Schema.optionalKey(Protocol),
    ServerNameIndication: Schema.optionalKey(ServerNameIndication),
  }).annotate({ identifier: "TargetAddress" }),
);

export type TargetAddress = typeof TargetAddress.Type;

export const ResolverConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    ResourceId: Schema.optionalKey(ResourceId),
    OwnerId: Schema.optionalKey(AccountId),
    AutodefinedReverse: Schema.optionalKey(ResolverAutodefinedReverseStatus),
  }).annotate({ identifier: "ResolverConfig" }),
);

export type ResolverConfig = typeof ResolverConfig.Type;

export const ResolverDnssecConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    OwnerId: Schema.optionalKey(AccountId),
    ResourceId: Schema.optionalKey(ResourceId),
    ValidationStatus: Schema.optionalKey(ResolverDNSSECValidationStatus),
  }).annotate({ identifier: "ResolverDnssecConfig" }),
);

export type ResolverDnssecConfig = typeof ResolverDnssecConfig.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(FilterName),
    Values: Schema.optionalKey(Schema.Array(FilterValue)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const IpAddressResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IpId: Schema.optionalKey(ResourceId),
    SubnetId: Schema.optionalKey(SubnetId),
    Ip: Schema.optionalKey(Ip),
    Ipv6: Schema.optionalKey(Ipv6),
    Status: Schema.optionalKey(IpAddressStatus),
    StatusMessage: Schema.optionalKey(StatusMessage),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
    ModificationTime: Schema.optionalKey(Rfc3339TimeString),
  }).annotate({ identifier: "IpAddressResponse" }),
);

export type IpAddressResponse = typeof IpAddressResponse.Type;

export const PartnerThreatProtectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Partner: PartnerValue,
    }).annotate({ identifier: "PartnerThreatProtectionConfig" }),
);

export type PartnerThreatProtectionConfig =
  typeof PartnerThreatProtectionConfig.Type;

export const FirewallAdvancedContentCategoryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Category: FirewallAdvancedContentCategoryValue,
    }).annotate({ identifier: "FirewallAdvancedContentCategoryConfig" }),
  );

export type FirewallAdvancedContentCategoryConfig =
  typeof FirewallAdvancedContentCategoryConfig.Type;

export const FirewallAdvancedThreatCategoryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Category: FirewallAdvancedThreatCategoryValue,
    }).annotate({ identifier: "FirewallAdvancedThreatCategoryConfig" }),
  );

export type FirewallAdvancedThreatCategoryConfig =
  typeof FirewallAdvancedThreatCategoryConfig.Type;

export const DnsThreatProtectionRuleTypeConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Value: DnsThreatProtectionRuleTypeValue,
      ConfidenceThreshold: ConfidenceThreshold,
    }).annotate({ identifier: "DnsThreatProtectionRuleTypeConfig" }),
  );

export type DnsThreatProtectionRuleTypeConfig =
  typeof DnsThreatProtectionRuleTypeConfig.Type;

export const SubscriptionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VendorName: Schema.optionalKey(VendorName),
    ProductId: Schema.optionalKey(ProductId),
  }).annotate({ identifier: "SubscriptionInfo" }),
);

export type SubscriptionInfo = typeof SubscriptionInfo.Type;

export const BatchDeleteFirewallRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DeleteFirewallRuleEntries: Schema.Array(DeleteFirewallRuleEntry),
    }),
);

export type BatchDeleteFirewallRuleRequest =
  typeof BatchDeleteFirewallRuleRequest.Type;

export const BatchDeleteFirewallRuleError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallRule: Schema.optionalKey(DeleteFirewallRuleEntry),
      Code: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "BatchDeleteFirewallRuleError" }),
);

export type BatchDeleteFirewallRuleError =
  typeof BatchDeleteFirewallRuleError.Type;

export const AssociateFirewallRuleGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CreatorRequestId: CreatorRequestId,
      FirewallRuleGroupId: ResourceId,
      VpcId: ResourceId,
      Priority: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
      Name: Name,
      MutationProtection: Schema.optionalKey(MutationProtectionStatus),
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

export type AssociateFirewallRuleGroupRequest =
  typeof AssociateFirewallRuleGroupRequest.Type;

export const CreateFirewallDomainListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreatorRequestId: CreatorRequestId,
      Name: Name,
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

export type CreateFirewallDomainListRequest =
  typeof CreateFirewallDomainListRequest.Type;

export const CreateFirewallRuleGroupRequest = CreateFirewallDomainListRequest;

export type CreateFirewallRuleGroupRequest =
  typeof CreateFirewallRuleGroupRequest.Type;

export const CreateOutpostResolverRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreatorRequestId: CreatorRequestId,
      Name: OutpostResolverName,
      InstanceCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      PreferredInstanceType: OutpostInstanceType,
      OutpostArn: OutpostArn,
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

export type CreateOutpostResolverRequest =
  typeof CreateOutpostResolverRequest.Type;

export const CreateResolverQueryLogConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: ResolverQueryLogConfigName,
      DestinationArn: DestinationArn,
      CreatorRequestId: CreatorRequestId,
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

export type CreateResolverQueryLogConfigRequest =
  typeof CreateResolverQueryLogConfigRequest.Type;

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
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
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

export const AssociateFirewallRuleGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FirewallRuleGroupAssociation: Schema.optionalKey(
        FirewallRuleGroupAssociation,
      ),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      FirewallRuleGroupAssociations: Schema.optionalKey(
        Schema.Array(FirewallRuleGroupAssociation),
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
    Schema.Struct({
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
    Schema.Struct({
      CreatorRequestId: CreatorRequestId,
      Name: Schema.optionalKey(Name),
      SecurityGroupIds: Schema.Array(ResourceId),
      Direction: ResolverEndpointDirection,
      IpAddresses: Schema.Array(IpAddressRequest).check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
      OutpostArn: Schema.optionalKey(OutpostArn),
      PreferredInstanceType: Schema.optionalKey(OutpostInstanceType),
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
      ResolverEndpointType: Schema.optionalKey(ResolverEndpointType),
      Protocols: Schema.optionalKey(
        Schema.Array(Protocol).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
      RniEnhancedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
      TargetNameServerMetricsEnabled: Schema.optionalKey(Schema.Boolean),
      Dns64Enabled: Schema.optionalKey(Schema.Boolean),
      Ipv6InternetAccessEnabled: Schema.optionalKey(Schema.Boolean),
    }),
);

export type CreateResolverEndpointRequest =
  typeof CreateResolverEndpointRequest.Type;

export const UpdateResolverEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResolverEndpointId: ResourceId,
      Name: Schema.optionalKey(Name),
      ResolverEndpointType: Schema.optionalKey(ResolverEndpointType),
      UpdateIpAddresses: Schema.optionalKey(
        Schema.Array(UpdateIpAddress).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      Protocols: Schema.optionalKey(
        Schema.Array(Protocol).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
      RniEnhancedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
      TargetNameServerMetricsEnabled: Schema.optionalKey(Schema.Boolean),
      Dns64Enabled: Schema.optionalKey(Schema.Boolean),
      Ipv6InternetAccessEnabled: Schema.optionalKey(Schema.Boolean),
    }),
);

export type UpdateResolverEndpointRequest =
  typeof UpdateResolverEndpointRequest.Type;

export const AssociateResolverEndpointIpAddressResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResolverEndpoint: Schema.optionalKey(ResolverEndpoint),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ResolverEndpoints: Schema.optionalKey(Schema.Array(ResolverEndpoint)),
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
    Schema.Struct({
      ResolverQueryLogConfigAssociation: Schema.optionalKey(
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      TotalCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TotalFilteredCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ResolverQueryLogConfigAssociations: Schema.optionalKey(
        Schema.Array(ResolverQueryLogConfigAssociation),
      ),
    }),
  );

export type ListResolverQueryLogConfigAssociationsResponse =
  typeof ListResolverQueryLogConfigAssociationsResponse.Type;

export const AssociateResolverRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResolverRuleAssociation: Schema.optionalKey(ResolverRuleAssociation),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ResolverRuleAssociations: Schema.optionalKey(
        Schema.Array(ResolverRuleAssociation),
      ),
    }),
  );

export type ListResolverRuleAssociationsResponse =
  typeof ListResolverRuleAssociationsResponse.Type;

export const CreateFirewallDomainListResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FirewallDomainList: Schema.optionalKey(FirewallDomainList),
    }),
  );

export type CreateFirewallDomainListResponse =
  typeof CreateFirewallDomainListResponse.Type;

export const DeleteFirewallDomainListResponse =
  CreateFirewallDomainListResponse;

export type DeleteFirewallDomainListResponse =
  typeof DeleteFirewallDomainListResponse.Type;

export const GetFirewallDomainListResponse = CreateFirewallDomainListResponse;

export type GetFirewallDomainListResponse =
  typeof GetFirewallDomainListResponse.Type;

export const ListFirewallDomainListsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      FirewallDomainLists: Schema.optionalKey(
        Schema.Array(FirewallDomainListMetadata),
      ),
    }),
);

export type ListFirewallDomainListsResponse =
  typeof ListFirewallDomainListsResponse.Type;

export const GetFirewallConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallConfig: Schema.optionalKey(FirewallConfig),
  }),
);

export type GetFirewallConfigResponse = typeof GetFirewallConfigResponse.Type;

export const ListFirewallConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      FirewallConfigs: Schema.optionalKey(Schema.Array(FirewallConfig)),
    }),
);

export type ListFirewallConfigsResponse =
  typeof ListFirewallConfigsResponse.Type;

export const UpdateFirewallConfigResponse = GetFirewallConfigResponse;

export type UpdateFirewallConfigResponse =
  typeof UpdateFirewallConfigResponse.Type;

export const CreateFirewallRuleGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallRuleGroup: Schema.optionalKey(FirewallRuleGroup),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      FirewallRuleGroups: Schema.optionalKey(
        Schema.Array(FirewallRuleGroupMetadata),
      ),
    }),
);

export type ListFirewallRuleGroupsResponse =
  typeof ListFirewallRuleGroupsResponse.Type;

export const CreateOutpostResolverResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OutpostResolver: Schema.optionalKey(OutpostResolver),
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
    Schema.Struct({
      OutpostResolvers: Schema.optionalKey(Schema.Array(OutpostResolver)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListOutpostResolversResponse =
  typeof ListOutpostResolversResponse.Type;

export const UpdateOutpostResolverResponse = CreateOutpostResolverResponse;

export type UpdateOutpostResolverResponse =
  typeof UpdateOutpostResolverResponse.Type;

export const CreateResolverQueryLogConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResolverQueryLogConfig: Schema.optionalKey(ResolverQueryLogConfig),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      TotalCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TotalFilteredCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ResolverQueryLogConfigs: Schema.optionalKey(
        Schema.Array(ResolverQueryLogConfig),
      ),
    }),
  );

export type ListResolverQueryLogConfigsResponse =
  typeof ListResolverQueryLogConfigsResponse.Type;

export const CreateResolverRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreatorRequestId: CreatorRequestId,
    Name: Schema.optionalKey(Name),
    RuleType: RuleTypeOption,
    DomainName: Schema.optionalKey(DomainName),
    TargetIps: Schema.optionalKey(
      Schema.Array(TargetAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ResolverEndpointId: Schema.optionalKey(ResourceId),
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
    DelegationRecord: Schema.optionalKey(DelegationRecord),
  }),
);

export type CreateResolverRuleRequest = typeof CreateResolverRuleRequest.Type;

export const ResolverRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(ResourceId),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    Arn: Schema.optionalKey(Arn),
    DomainName: Schema.optionalKey(DomainName),
    Status: Schema.optionalKey(ResolverRuleStatus),
    StatusMessage: Schema.optionalKey(StatusMessage),
    RuleType: Schema.optionalKey(RuleTypeOption),
    Name: Schema.optionalKey(Name),
    TargetIps: Schema.optionalKey(
      Schema.Array(TargetAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ResolverEndpointId: Schema.optionalKey(ResourceId),
    OwnerId: Schema.optionalKey(AccountId),
    ShareStatus: Schema.optionalKey(ShareStatus),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
    ModificationTime: Schema.optionalKey(Rfc3339TimeString),
    DelegationRecord: Schema.optionalKey(DelegationRecord),
  }).annotate({ identifier: "ResolverRule" }),
);

export type ResolverRule = typeof ResolverRule.Type;

export const ResolverRuleConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Name),
    TargetIps: Schema.optionalKey(
      Schema.Array(TargetAddress).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ResolverEndpointId: Schema.optionalKey(ResourceId),
  }).annotate({ identifier: "ResolverRuleConfig" }),
);

export type ResolverRuleConfig = typeof ResolverRuleConfig.Type;

export const GetResolverConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResolverConfig: Schema.optionalKey(ResolverConfig),
  }),
);

export type GetResolverConfigResponse = typeof GetResolverConfigResponse.Type;

export const ListResolverConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      ResolverConfigs: Schema.optionalKey(Schema.Array(ResolverConfig)),
    }),
);

export type ListResolverConfigsResponse =
  typeof ListResolverConfigsResponse.Type;

export const UpdateResolverConfigResponse = GetResolverConfigResponse;

export type UpdateResolverConfigResponse =
  typeof UpdateResolverConfigResponse.Type;

export const GetResolverDnssecConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResolverDNSSECConfig: Schema.optionalKey(ResolverDnssecConfig),
    }),
);

export type GetResolverDnssecConfigResponse =
  typeof GetResolverDnssecConfigResponse.Type;

export const ListResolverDnssecConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      ResolverDnssecConfigs: Schema.optionalKey(
        Schema.Array(ResolverDnssecConfig),
      ),
    }),
  );

export type ListResolverDnssecConfigsResponse =
  typeof ListResolverDnssecConfigsResponse.Type;

export const UpdateResolverDnssecConfigResponse =
  GetResolverDnssecConfigResponse;

export type UpdateResolverDnssecConfigResponse =
  typeof UpdateResolverDnssecConfigResponse.Type;

export const ListResolverDnssecConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
    }),
  );

export type ListResolverDnssecConfigsRequest =
  typeof ListResolverDnssecConfigsRequest.Type;

export const ListResolverEndpointsRequest = ListResolverDnssecConfigsRequest;

export type ListResolverEndpointsRequest =
  typeof ListResolverEndpointsRequest.Type;

export const ListResolverQueryLogConfigAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      SortBy: Schema.optionalKey(SortByKey),
      SortOrder: Schema.optionalKey(SortOrder),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      IpAddresses: Schema.optionalKey(Schema.Array(IpAddressResponse)),
    }),
  );

export type ListResolverEndpointIpAddressesResponse =
  typeof ListResolverEndpointIpAddressesResponse.Type;

export const FirewallRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PartnerThreatProtection: Schema.optionalKey(PartnerThreatProtectionConfig),
    FirewallAdvancedContentCategory: Schema.optionalKey(
      FirewallAdvancedContentCategoryConfig,
    ),
    FirewallAdvancedThreatCategory: Schema.optionalKey(
      FirewallAdvancedThreatCategoryConfig,
    ),
    DnsThreatProtection: Schema.optionalKey(DnsThreatProtectionRuleTypeConfig),
  }).annotate({ identifier: "FirewallRuleType" }),
);

export type FirewallRuleType = typeof FirewallRuleType.Type;

export const FirewallRuleTypeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleType: Schema.optionalKey(RuleTypeName),
    Value: Schema.optionalKey(RuleTypeValue),
    DisplayName: Schema.optionalKey(DisplayName),
    Description: Schema.optionalKey(RuleTypeDescription),
    SubscriptionInfo: Schema.optionalKey(SubscriptionInfo),
  }).annotate({ identifier: "FirewallRuleTypeDefinition" }),
);

export type FirewallRuleTypeDefinition = typeof FirewallRuleTypeDefinition.Type;

export const CreateResolverRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResolverRule: Schema.optionalKey(ResolverRule),
  }),
);

export type CreateResolverRuleResponse = typeof CreateResolverRuleResponse.Type;

export const DeleteResolverRuleResponse = CreateResolverRuleResponse;

export type DeleteResolverRuleResponse = typeof DeleteResolverRuleResponse.Type;

export const GetResolverRuleResponse = CreateResolverRuleResponse;

export type GetResolverRuleResponse = typeof GetResolverRuleResponse.Type;

export const ListResolverRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResolverRules: Schema.optionalKey(Schema.Array(ResolverRule)),
  }),
);

export type ListResolverRulesResponse = typeof ListResolverRulesResponse.Type;

export const UpdateResolverRuleResponse = CreateResolverRuleResponse;

export type UpdateResolverRuleResponse = typeof UpdateResolverRuleResponse.Type;

export const UpdateResolverRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResolverRuleId: ResourceId,
    Config: ResolverRuleConfig,
  }),
);

export type UpdateResolverRuleRequest = typeof UpdateResolverRuleRequest.Type;

export const CreateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreatorRequestId: CreatorRequestId,
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: Schema.optionalKey(ResourceId),
    Priority: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    Action: Action,
    BlockResponse: Schema.optionalKey(BlockResponse),
    BlockOverrideDomain: Schema.optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: Name,
    FirewallDomainRedirectionAction: Schema.optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: Schema.optionalKey(Qtype),
    DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
    ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
    FirewallRuleType: Schema.optionalKey(FirewallRuleType),
  }),
);

export type CreateFirewallRuleRequest = typeof CreateFirewallRuleRequest.Type;

export const UpdateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: Schema.optionalKey(ResourceId),
    FirewallThreatProtectionId: Schema.optionalKey(ResourceId),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Action: Schema.optionalKey(Action),
    BlockResponse: Schema.optionalKey(BlockResponse),
    BlockOverrideDomain: Schema.optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: Schema.optionalKey(Name),
    FirewallDomainRedirectionAction: Schema.optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: Schema.optionalKey(Qtype),
    DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
    ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
    FirewallRuleType: Schema.optionalKey(FirewallRuleType),
  }),
);

export type UpdateFirewallRuleRequest = typeof UpdateFirewallRuleRequest.Type;

export const CreateFirewallRuleEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreatorRequestId: CreatorRequestId,
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: Schema.optionalKey(ResourceId),
    Priority: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    Action: Action,
    BlockResponse: Schema.optionalKey(BlockResponse),
    BlockOverrideDomain: Schema.optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: Name,
    FirewallDomainRedirectionAction: Schema.optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: Schema.optionalKey(Qtype),
    DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
    ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
    FirewallRuleType: Schema.optionalKey(FirewallRuleType),
  }).annotate({ identifier: "CreateFirewallRuleEntry" }),
);

export type CreateFirewallRuleEntry = typeof CreateFirewallRuleEntry.Type;

export const FirewallRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallRuleGroupId: Schema.optionalKey(ResourceId),
    FirewallDomainListId: Schema.optionalKey(ResourceId),
    FirewallThreatProtectionId: Schema.optionalKey(ResourceId),
    Name: Schema.optionalKey(Name),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Action: Schema.optionalKey(Action),
    BlockResponse: Schema.optionalKey(BlockResponse),
    BlockOverrideDomain: Schema.optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CreatorRequestId: Schema.optionalKey(CreatorRequestId),
    CreationTime: Schema.optionalKey(Rfc3339TimeString),
    ModificationTime: Schema.optionalKey(Rfc3339TimeString),
    FirewallDomainRedirectionAction: Schema.optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: Schema.optionalKey(Qtype),
    DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
    ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
    FirewallRuleType: Schema.optionalKey(FirewallRuleType),
    Status: Schema.optionalKey(FirewallRuleStatus),
    StatusMessage: Schema.optionalKey(FirewallRuleStatusMessage),
  }).annotate({ identifier: "FirewallRule" }),
);

export type FirewallRule = typeof FirewallRule.Type;

export const UpdateFirewallRuleEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallRuleGroupId: ResourceId,
    FirewallDomainListId: Schema.optionalKey(ResourceId),
    FirewallThreatProtectionId: Schema.optionalKey(ResourceId),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Action: Schema.optionalKey(Action),
    BlockResponse: Schema.optionalKey(BlockResponse),
    BlockOverrideDomain: Schema.optionalKey(BlockOverrideDomain),
    BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
    BlockOverrideTtl: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
    Name: Schema.optionalKey(Name),
    FirewallDomainRedirectionAction: Schema.optionalKey(
      FirewallDomainRedirectionAction,
    ),
    Qtype: Schema.optionalKey(Qtype),
    DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
    ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
    FirewallRuleType: Schema.optionalKey(FirewallRuleType),
  }).annotate({ identifier: "UpdateFirewallRuleEntry" }),
);

export type UpdateFirewallRuleEntry = typeof UpdateFirewallRuleEntry.Type;

export const ListFirewallRuleTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallRuleTypes: Schema.optionalKey(
        Schema.Array(FirewallRuleTypeDefinition),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListFirewallRuleTypesResponse =
  typeof ListFirewallRuleTypesResponse.Type;

export const BatchCreateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreateFirewallRuleEntries: Schema.Array(CreateFirewallRuleEntry),
    }),
);

export type BatchCreateFirewallRuleRequest =
  typeof BatchCreateFirewallRuleRequest.Type;

export const BatchCreateFirewallRuleError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallRule: Schema.optionalKey(CreateFirewallRuleEntry),
      Code: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "BatchCreateFirewallRuleError" }),
);

export type BatchCreateFirewallRuleError =
  typeof BatchCreateFirewallRuleError.Type;

export const BatchDeleteFirewallRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DeletedFirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
      DeleteErrors: Schema.optionalKey(
        Schema.Array(BatchDeleteFirewallRuleError),
      ),
    }),
);

export type BatchDeleteFirewallRuleResponse =
  typeof BatchDeleteFirewallRuleResponse.Type;

export const CreateFirewallRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FirewallRule: Schema.optionalKey(FirewallRule),
  }),
);

export type CreateFirewallRuleResponse = typeof CreateFirewallRuleResponse.Type;

export const DeleteFirewallRuleResponse = CreateFirewallRuleResponse;

export type DeleteFirewallRuleResponse = typeof DeleteFirewallRuleResponse.Type;

export const ListFirewallRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    FirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
  }),
);

export type ListFirewallRulesResponse = typeof ListFirewallRulesResponse.Type;

export const UpdateFirewallRuleResponse = CreateFirewallRuleResponse;

export type UpdateFirewallRuleResponse = typeof UpdateFirewallRuleResponse.Type;

export const BatchUpdateFirewallRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UpdateFirewallRuleEntries: Schema.Array(UpdateFirewallRuleEntry),
    }),
);

export type BatchUpdateFirewallRuleRequest =
  typeof BatchUpdateFirewallRuleRequest.Type;

export const BatchUpdateFirewallRuleError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FirewallRule: Schema.optionalKey(UpdateFirewallRuleEntry),
      Code: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "BatchUpdateFirewallRuleError" }),
);

export type BatchUpdateFirewallRuleError =
  typeof BatchUpdateFirewallRuleError.Type;

export const BatchCreateFirewallRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreatedFirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
      CreateErrors: Schema.optionalKey(
        Schema.Array(BatchCreateFirewallRuleError),
      ),
    }),
);

export type BatchCreateFirewallRuleResponse =
  typeof BatchCreateFirewallRuleResponse.Type;

export const BatchUpdateFirewallRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UpdatedFirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
      UpdateErrors: Schema.optionalKey(
        Schema.Array(BatchUpdateFirewallRuleError),
      ),
    }),
);

export type BatchUpdateFirewallRuleResponse =
  typeof BatchUpdateFirewallRuleResponse.Type;
