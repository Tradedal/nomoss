// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^tgw-attach-[0-9a-z]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[0-9a-f]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^tgw-[0-9a-z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpce-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9- ]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-f]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z:\\/+=]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rslvr-frg-[0-9a-f]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_.-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z.\\-_@\\/]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-fA-F\\d:\\.]+($|\\/\\d{1,3}))$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_ ]+$", "u")),
);

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = InvalidRequestException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = InvalidRequestException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerError = InvalidRequestException;

export type InternalServerError = typeof InternalServerError.Type;

export const InvalidOperationException = InvalidRequestException;

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const InvalidTokenException = InvalidRequestException;

export type InvalidTokenException = typeof InvalidTokenException.Type;

export const InsufficientCapacityException = InvalidRequestException;

export type InsufficientCapacityException =
  typeof InsufficientCapacityException.Type;

export const LimitExceededException = InvalidRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const UnsupportedOperationException = InvalidRequestException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const InvalidResourcePolicyException = InvalidRequestException;

export type InvalidResourcePolicyException =
  typeof InvalidResourcePolicyException.Type;

export const ResourceOwnerCheckException = InvalidRequestException;

export type ResourceOwnerCheckException =
  typeof ResourceOwnerCheckException.Type;

export const LogDestinationPermissionException = InvalidRequestException;

export type LogDestinationPermissionException =
  typeof LogDestinationPermissionException.Type;

export const TransitGatewayAttachmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "TransitGatewayAttachmentId" }),
  ),
);

export type TransitGatewayAttachmentId = typeof TransitGatewayAttachmentId.Type;

export const TransitGatewayAttachmentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CREATING"),
      Schema_Literal("DELETING"),
      Schema_Literal("DELETED"),
      Schema_Literal("FAILED"),
      Schema_Literal("ERROR"),
      Schema_Literal("READY"),
      Schema_Literal("PENDING_ACCEPTANCE"),
      Schema_Literal("REJECTING"),
      Schema_Literal("REJECTED"),
    ]).annotate({ identifier: "TransitGatewayAttachmentStatus" }),
);

export type TransitGatewayAttachmentStatus =
  typeof TransitGatewayAttachmentStatus.Type;

export const UpdateToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "UpdateToken" }),
  ),
);

export type UpdateToken = typeof UpdateToken.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_5.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ContainerMonitoringType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ECS"), Schema_Literal("EKS")]).annotate({
    identifier: "ContainerMonitoringType",
  }),
);

export type ContainerMonitoringType = typeof ContainerMonitoringType.Type;

export const ContainerAssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "ContainerAssociationStatus" }),
);

export type ContainerAssociationStatus = typeof ContainerAssociationStatus.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "VpcId" }),
  ),
);

export type VpcId = typeof VpcId.Type;

export const EnabledAnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TLS_SNI"),
    Schema_Literal("HTTP_HOST"),
  ]).annotate({ identifier: "EnabledAnalysisType" }),
);

export type EnabledAnalysisType = typeof EnabledAnalysisType.Type;

export const TransitGatewayId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TransitGatewayId" }),
  ),
);

export type TransitGatewayId = typeof TransitGatewayId.Type;

export const NatGatewayId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "NatGatewayId" }),
  ),
);

export type NatGatewayId = typeof NatGatewayId.Type;

export const RulesString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2000000).annotate({ identifier: "RulesString" }),
  ),
);

export type RulesString = typeof RulesString.Type;

export const RuleGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STATELESS"),
    Schema_Literal("STATEFUL"),
    Schema_Literal("STATEFUL_DOMAIN"),
  ]).annotate({ identifier: "RuleGroupType" }),
);

export type RuleGroupType = typeof RuleGroupType.Type;

export const FirewallStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONING"),
    Schema_Literal("DELETING"),
    Schema_Literal("READY"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "FirewallStatusValue" }),
);

export type FirewallStatusValue = typeof FirewallStatusValue.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof VpcEndpointId.Type;

export const FlowOperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_2.annotate({ identifier: "FlowOperationId" }),
  ),
);

export type FlowOperationId = typeof FlowOperationId.Type;

export const FlowOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FLOW_FLUSH"),
    Schema_Literal("FLOW_CAPTURE"),
  ]).annotate({ identifier: "FlowOperationType" }),
);

export type FlowOperationType = typeof FlowOperationType.Type;

export const FlowOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPLETED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED_WITH_ERRORS"),
  ]).annotate({ identifier: "FlowOperationStatus" }),
);

export type FlowOperationStatus = typeof FlowOperationStatus.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "StatusReason" }),
  ),
);

export type StatusReason = typeof StatusReason.Type;

export const PolicyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(395000),
    schemaPattern_10.annotate({ identifier: "PolicyString" }),
  ),
);

export type PolicyString = typeof PolicyString.Type;

export const AzSubnet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "AzSubnet" }),
  ),
);

export type AzSubnet = typeof AzSubnet.Type;

export const AnalysisReportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "AnalysisReportId" }),
  ),
);

export type AnalysisReportId = typeof AnalysisReportId.Type;

export const AnalysisReportNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "AnalysisReportNextToken",
    }),
  ),
);

export type AnalysisReportNextToken = typeof AnalysisReportNextToken.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_13.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ResourceManagedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("MANAGED"), Schema_Literal("ACCOUNT")]).annotate(
    { identifier: "ResourceManagedStatus" },
  ),
);

export type ResourceManagedStatus = typeof ResourceManagedStatus.Type;

export const ResourceManagedType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_MANAGED_THREAT_SIGNATURES"),
    Schema_Literal("AWS_MANAGED_DOMAIN_LISTS"),
    Schema_Literal("ACTIVE_THREAT_DEFENSE"),
    Schema_Literal("PARTNER_MANAGED"),
  ]).annotate({ identifier: "ResourceManagedType" }),
);

export type ResourceManagedType = typeof ResourceManagedType.Type;

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_SUBSCRIBED"),
    Schema_Literal("SUBSCRIBED"),
  ]).annotate({ identifier: "SubscriptionStatus" }),
);

export type SubscriptionStatus = typeof SubscriptionStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ProxyRulePhaseAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALLOW"),
    Schema_Literal("DENY"),
    Schema_Literal("ALERT"),
  ]).annotate({ identifier: "ProxyRulePhaseAction" }),
);

export type ProxyRulePhaseAction = typeof ProxyRulePhaseAction.Type;

export const ProxyRuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConditionOperator: Schema_optionalKey(Schema_String),
    ConditionKey: Schema_optionalKey(Schema_String),
    ConditionValues: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ProxyRuleCondition" }),
);

export type ProxyRuleCondition = typeof ProxyRuleCondition.Type;

export const RuleGroupRequestPhase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PRE_DNS"),
    Schema_Literal("PRE_REQ"),
    Schema_Literal("POST_RES"),
  ]).annotate({ identifier: "RuleGroupRequestPhase" }),
);

export type RuleGroupRequestPhase = typeof RuleGroupRequestPhase.Type;

export const AvailabilityZoneMappingString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12.annotate({
        identifier: "AvailabilityZoneMappingString",
      }),
    ),
);

export type AvailabilityZoneMappingString =
  typeof AvailabilityZoneMappingString.Type;

export const IPAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DUALSTACK"),
    Schema_Literal("IPV4"),
    Schema_Literal("IPV6"),
  ]).annotate({ identifier: "IPAddressType" }),
);

export type IPAddressType = typeof IPAddressType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const KeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "KeyId" }),
  ),
);

export type KeyId = typeof KeyId.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOMER_KMS"),
    Schema_Literal("AWS_OWNED_KMS_KEY"),
  ]).annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_2.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_14.annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof AWSAccountId.Type;

export const ConfigurationSyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("IN_SYNC"),
    Schema_Literal("CAPACITY_CONSTRAINED"),
  ]).annotate({ identifier: "ConfigurationSyncState" }),
);

export type ConfigurationSyncState = typeof ConfigurationSyncState.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("ERROR"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const ResourceStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192).annotate({
      identifier: "ResourceStatusMessage",
    }),
  ),
);

export type ResourceStatusMessage = typeof ResourceStatusMessage.Type;

export const ListenerPropertyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("HTTP"), Schema_Literal("HTTPS")]).annotate({
    identifier: "ListenerPropertyType",
  }),
);

export type ListenerPropertyType = typeof ListenerPropertyType.Type;

export const TlsInterceptMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "TlsInterceptMode" }),
);

export type TlsInterceptMode = typeof TlsInterceptMode.Type;

export const ProxyState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ATTACHING"),
    Schema_Literal("ATTACHED"),
    Schema_Literal("DETACHING"),
    Schema_Literal("DETACHED"),
    Schema_Literal("ATTACH_FAILED"),
    Schema_Literal("DETACH_FAILED"),
  ]).annotate({ identifier: "ProxyState" }),
);

export type ProxyState = typeof ProxyState.Type;

export const ProxyModifyState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MODIFYING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ProxyModifyState" }),
);

export type ProxyModifyState = typeof ProxyModifyState.Type;

export const SummaryRuleOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SID"),
    Schema_Literal("MSG"),
    Schema_Literal("METADATA"),
  ]).annotate({ identifier: "SummaryRuleOption" }),
);

export type SummaryRuleOption = typeof SummaryRuleOption.Type;

export const RuleOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT_ACTION_ORDER"),
    Schema_Literal("STRICT_ORDER"),
  ]).annotate({ identifier: "RuleOrder" }),
);

export type RuleOrder = typeof RuleOrder.Type;

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SID: Schema_optionalKey(Schema_String),
    Msg: Schema_optionalKey(Schema_String),
    Metadata: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = typeof RuleSummary.Type;

export const Hits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "Hits" }),
);

export type Hits = typeof Hits.Type;

export const UniqueSources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "UniqueSources" }),
);

export type UniqueSources = typeof UniqueSources.Type;

export const Port = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "Port" }),
  ),
);

export type Port = typeof Port.Type;

export const ProtocolString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(12),
    schemaPattern_5.annotate({ identifier: "ProtocolString" }),
  ),
);

export type ProtocolString = typeof ProtocolString.Type;

export const ContainerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ContainerAttributeKey" }),
  ),
);

export type ContainerAttributeKey = typeof ContainerAttributeKey.Type;

export const ContainerAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ContainerAttributeValue" }),
  ),
);

export type ContainerAttributeValue = typeof ContainerAttributeValue.Type;

export const ActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_15.annotate({ identifier: "ActionName" }),
  ),
);

export type ActionName = typeof ActionName.Type;

export const StreamExceptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DROP"),
    Schema_Literal("CONTINUE"),
    Schema_Literal("REJECT"),
  ]).annotate({ identifier: "StreamExceptionPolicy" }),
);

export type StreamExceptionPolicy = typeof StreamExceptionPolicy.Type;

export const FlowTimeouts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TcpIdleTimeoutSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "FlowTimeouts" }),
);

export type FlowTimeouts = typeof FlowTimeouts.Type;

export const Route53ResolvedIPValidationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("REJECT"),
      Schema_Literal("DROP"),
      Schema_Literal("ALERT"),
    ]).annotate({ identifier: "Route53ResolvedIPValidationAction" }),
  );

export type Route53ResolvedIPValidationAction =
  typeof Route53ResolvedIPValidationAction.Type;

export const DNSFirewallRuleGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_17.annotate({ identifier: "DNSFirewallRuleGroupId" }),
  ),
);

export type DNSFirewallRuleGroupId = typeof DNSFirewallRuleGroupId.Type;

export const DNSExpiryExceptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REJECT"),
    Schema_Literal("DROP"),
    Schema_Literal("CONTINUE"),
  ]).annotate({ identifier: "DNSExpiryExceptionPolicy" }),
);

export type DNSExpiryExceptionPolicy = typeof DNSExpiryExceptionPolicy.Type;

export const FirewallPolicyErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DNS_FIREWALL_RULE_GROUP_UNAVAILABLE"),
    Schema_Literal("ROUTE53_RESOLVED_IP_VALIDATION_MISSING"),
  ]).annotate({ identifier: "FirewallPolicyErrorCode" }),
);

export type FirewallPolicyErrorCode = typeof FirewallPolicyErrorCode.Type;

export const FirewallPolicyErrorResourceId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_18.annotate({
        identifier: "FirewallPolicyErrorResourceId",
      }),
    ),
);

export type FirewallPolicyErrorResourceId =
  typeof FirewallPolicyErrorResourceId.Type;

export const IdentifiedType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STATELESS_RULE_FORWARDING_ASYMMETRICALLY"),
    Schema_Literal("STATELESS_RULE_CONTAINS_TCP_FLAGS"),
  ]).annotate({ identifier: "IdentifiedType" }),
);

export type IdentifiedType = typeof IdentifiedType.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALERT"),
    Schema_Literal("FLOW"),
    Schema_Literal("TLS"),
  ]).annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("S3"),
    Schema_Literal("CloudWatchLogs"),
    Schema_Literal("KinesisDataFirehose"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const AddressDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_20.annotate({ identifier: "AddressDefinition" }),
  ),
);

export type AddressDefinition = typeof AddressDefinition.Type;

export const OverrideAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DROP_TO_ALERT").annotate({ identifier: "OverrideAction" }),
);

export type OverrideAction = typeof OverrideAction.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TLS_SNI"),
    Schema_Literal("HTTP_HOST"),
    Schema_Literal("AWS_ROUTE_53_RESOLVED_DOMAIN"),
  ]).annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const GeneratedRulesType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALLOWLIST"),
    Schema_Literal("DENYLIST"),
    Schema_Literal("REJECTLIST"),
    Schema_Literal("ALERTLIST"),
  ]).annotate({ identifier: "GeneratedRulesType" }),
);

export type GeneratedRulesType = typeof GeneratedRulesType.Type;

export const StatefulAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PASS"),
    Schema_Literal("DROP"),
    Schema_Literal("ALERT"),
    Schema_Literal("REJECT"),
  ]).annotate({ identifier: "StatefulAction" }),
);

export type StatefulAction = typeof StatefulAction.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromPort: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = typeof PortRange.Type;

export const RevocationCheckAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PASS"),
    Schema_Literal("DROP"),
    Schema_Literal("REJECT"),
  ]).annotate({ identifier: "RevocationCheckAction" }),
);

export type RevocationCheckAction = typeof RevocationCheckAction.Type;

export const HashMapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_21.annotate({ identifier: "HashMapValue" }),
  ),
);

export type HashMapValue = typeof HashMapValue.Type;

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
    Schema_Literal("ERROR"),
    Schema_Literal("SCALING"),
    Schema_Literal("READY"),
  ]).annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const NatGatewayAttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("READY"),
    Schema_Literal("UPDATING"),
    Schema_Literal("FAILED"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "NatGatewayAttachmentStatus" }),
);

export type NatGatewayAttachmentStatus = typeof NatGatewayAttachmentStatus.Type;

export const IPSetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResolvedCIDRCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  }).annotate({ identifier: "IPSetMetadata" }),
);

export type IPSetMetadata = typeof IPSetMetadata.Type;

export const VariableDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    schemaPattern_5.annotate({ identifier: "VariableDefinition" }),
  ),
);

export type VariableDefinition = typeof VariableDefinition.Type;

export const StatefulRuleProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IP"),
    Schema_Literal("TCP"),
    Schema_Literal("UDP"),
    Schema_Literal("ICMP"),
    Schema_Literal("HTTP"),
    Schema_Literal("FTP"),
    Schema_Literal("TLS"),
    Schema_Literal("SMB"),
    Schema_Literal("DNS"),
    Schema_Literal("DCERPC"),
    Schema_Literal("SSH"),
    Schema_Literal("SMTP"),
    Schema_Literal("IMAP"),
    Schema_Literal("MSN"),
    Schema_Literal("KRB5"),
    Schema_Literal("IKEV2"),
    Schema_Literal("TFTP"),
    Schema_Literal("NTP"),
    Schema_Literal("DHCP"),
    Schema_Literal("HTTP2"),
    Schema_Literal("QUIC"),
  ]).annotate({ identifier: "StatefulRuleProtocol" }),
);

export type StatefulRuleProtocol = typeof StatefulRuleProtocol.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "Source" }),
  ),
);

export type Source = typeof Source.Type;

export const StatefulRuleDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FORWARD"), Schema_Literal("ANY")]).annotate({
    identifier: "StatefulRuleDirection",
  }),
);

export type StatefulRuleDirection = typeof StatefulRuleDirection.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "Destination" }),
  ),
);

export type Destination = typeof Destination.Type;

export const Keyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_22.annotate({ identifier: "Keyword" }),
  ),
);

export type Keyword = typeof Keyword.Type;

export const Setting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_22.annotate({ identifier: "Setting" }),
  ),
);

export type Setting = typeof Setting.Type;

export const PerObjectSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("IN_SYNC"),
    Schema_Literal("CAPACITY_CONSTRAINED"),
    Schema_Literal("NOT_SUBSCRIBED"),
    Schema_Literal("DEPRECATED"),
  ]).annotate({ identifier: "PerObjectSyncStatus" }),
);

export type PerObjectSyncStatus = typeof PerObjectSyncStatus.Type;

export const DimensionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_23.annotate({ identifier: "DimensionValue" }),
  ),
);

export type DimensionValue = typeof DimensionValue.Type;

export const TCPFlag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FIN"),
    Schema_Literal("SYN"),
    Schema_Literal("RST"),
    Schema_Literal("PSH"),
    Schema_Literal("ACK"),
    Schema_Literal("URG"),
    Schema_Literal("ECE"),
    Schema_Literal("CWR"),
  ]).annotate({ identifier: "TCPFlag" }),
);

export type TCPFlag = typeof TCPFlag.Type;

export const AcceptNetworkFirewallTransitGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayAttachmentId: TransitGatewayAttachmentId,
    }),
  );

export type AcceptNetworkFirewallTransitGatewayAttachmentRequest =
  typeof AcceptNetworkFirewallTransitGatewayAttachmentRequest.Type;

export const DeleteNetworkFirewallTransitGatewayAttachmentRequest =
  AcceptNetworkFirewallTransitGatewayAttachmentRequest;

export type DeleteNetworkFirewallTransitGatewayAttachmentRequest =
  typeof DeleteNetworkFirewallTransitGatewayAttachmentRequest.Type;

export const RejectNetworkFirewallTransitGatewayAttachmentRequest =
  AcceptNetworkFirewallTransitGatewayAttachmentRequest;

export type RejectNetworkFirewallTransitGatewayAttachmentRequest =
  typeof RejectNetworkFirewallTransitGatewayAttachmentRequest.Type;

export const AcceptNetworkFirewallTransitGatewayAttachmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayAttachmentId: TransitGatewayAttachmentId,
      TransitGatewayAttachmentStatus: TransitGatewayAttachmentStatus,
    }),
  );

export type AcceptNetworkFirewallTransitGatewayAttachmentResponse =
  typeof AcceptNetworkFirewallTransitGatewayAttachmentResponse.Type;

export const DeleteNetworkFirewallTransitGatewayAttachmentResponse =
  AcceptNetworkFirewallTransitGatewayAttachmentResponse;

export type DeleteNetworkFirewallTransitGatewayAttachmentResponse =
  typeof DeleteNetworkFirewallTransitGatewayAttachmentResponse.Type;

export const RejectNetworkFirewallTransitGatewayAttachmentResponse =
  AcceptNetworkFirewallTransitGatewayAttachmentResponse;

export type RejectNetworkFirewallTransitGatewayAttachmentResponse =
  typeof RejectNetworkFirewallTransitGatewayAttachmentResponse.Type;

export const TransitGatewayAttachmentSyncState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentId: Schema_optionalKey(Schema_String),
      TransitGatewayAttachmentStatus: Schema_optionalKey(
        TransitGatewayAttachmentStatus,
      ),
      StatusMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "TransitGatewayAttachmentSyncState" }),
  );

export type TransitGatewayAttachmentSyncState =
  typeof TransitGatewayAttachmentSyncState.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: ResourceArn,
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteVpcEndpointAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcEndpointAssociationArn: ResourceArn,
    }),
  );

export type DeleteVpcEndpointAssociationRequest =
  typeof DeleteVpcEndpointAssociationRequest.Type;

export const DescribeFirewallMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
    }),
);

export type DescribeFirewallMetadataRequest =
  typeof DescribeFirewallMetadataRequest.Type;

export const DescribeResourcePolicyRequest = DeleteResourcePolicyRequest;

export type DescribeResourcePolicyRequest =
  typeof DescribeResourcePolicyRequest.Type;

export const DescribeVpcEndpointAssociationRequest =
  DeleteVpcEndpointAssociationRequest;

export type DescribeVpcEndpointAssociationRequest =
  typeof DescribeVpcEndpointAssociationRequest.Type;

export const SourceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: Schema_optionalKey(ResourceArn),
    SourceUpdateToken: Schema_optionalKey(UpdateToken),
  }).annotate({ identifier: "SourceMetadata" }),
);

export type SourceMetadata = typeof SourceMetadata.Type;

export const VpcEndpointAssociationMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcEndpointAssociationArn: Schema_optionalKey(ResourceArn),
    }).annotate({ identifier: "VpcEndpointAssociationMetadata" }),
);

export type VpcEndpointAssociationMetadata =
  typeof VpcEndpointAssociationMetadata.Type;

export const StatelessRuleGroupReference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: ResourceArn,
      Priority: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    }).annotate({ identifier: "StatelessRuleGroupReference" }),
);

export type StatelessRuleGroupReference =
  typeof StatelessRuleGroupReference.Type;

export const ServerCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "ServerCertificate" }),
);

export type ServerCertificate = typeof ServerCertificate.Type;

export const IPSetReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReferenceArn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "IPSetReference" }),
);

export type IPSetReference = typeof IPSetReference.Type;

export const AssociateFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      FirewallPolicyArn: ResourceArn,
    }),
);

export type AssociateFirewallPolicyRequest =
  typeof AssociateFirewallPolicyRequest.Type;

export const AssociateFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      FirewallPolicyArn: Schema_optionalKey(ResourceArn),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
);

export type AssociateFirewallPolicyResponse =
  typeof AssociateFirewallPolicyResponse.Type;

export const DeleteContainerAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerAssociationName: Schema_optionalKey(ResourceName),
      ContainerAssociationArn: Schema_optionalKey(ResourceArn),
    }),
  );

export type DeleteContainerAssociationRequest =
  typeof DeleteContainerAssociationRequest.Type;

export const DeleteFirewallRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallName: Schema_optionalKey(ResourceName),
    FirewallArn: Schema_optionalKey(ResourceArn),
  }),
);

export type DeleteFirewallRequest = typeof DeleteFirewallRequest.Type;

export const DeleteFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallPolicyName: Schema_optionalKey(ResourceName),
      FirewallPolicyArn: Schema_optionalKey(ResourceArn),
    }),
);

export type DeleteFirewallPolicyRequest =
  typeof DeleteFirewallPolicyRequest.Type;

export const DeleteProxyConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyConfigurationName: Schema_optionalKey(ResourceName),
      ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
    }),
);

export type DeleteProxyConfigurationRequest =
  typeof DeleteProxyConfigurationRequest.Type;

export const DeleteProxyConfigurationResponse = DeleteProxyConfigurationRequest;

export type DeleteProxyConfigurationResponse =
  typeof DeleteProxyConfigurationResponse.Type;

export const DeleteProxyRuleGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyRuleGroupName: Schema_optionalKey(ResourceName),
      ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
    }),
);

export type DeleteProxyRuleGroupRequest =
  typeof DeleteProxyRuleGroupRequest.Type;

export const DeleteProxyRuleGroupResponse = DeleteProxyRuleGroupRequest;

export type DeleteProxyRuleGroupResponse =
  typeof DeleteProxyRuleGroupResponse.Type;

export const DeleteProxyRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    Rules: Schema_Array(ResourceName),
  }),
);

export type DeleteProxyRulesRequest = typeof DeleteProxyRulesRequest.Type;

export const DeleteTLSInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TLSInspectionConfigurationArn: Schema_optionalKey(ResourceArn),
      TLSInspectionConfigurationName: Schema_optionalKey(ResourceName),
    }),
  );

export type DeleteTLSInspectionConfigurationRequest =
  typeof DeleteTLSInspectionConfigurationRequest.Type;

export const DescribeContainerAssociationRequest =
  DeleteContainerAssociationRequest;

export type DescribeContainerAssociationRequest =
  typeof DescribeContainerAssociationRequest.Type;

export const DescribeFirewallRequest = DeleteFirewallRequest;

export type DescribeFirewallRequest = typeof DescribeFirewallRequest.Type;

export const DescribeFirewallPolicyRequest = DeleteFirewallPolicyRequest;

export type DescribeFirewallPolicyRequest =
  typeof DescribeFirewallPolicyRequest.Type;

export const DescribeLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
    }),
  );

export type DescribeLoggingConfigurationRequest =
  typeof DescribeLoggingConfigurationRequest.Type;

export const DescribeProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyName: Schema_optionalKey(ResourceName),
    ProxyArn: Schema_optionalKey(ResourceArn),
  }),
);

export type DescribeProxyRequest = typeof DescribeProxyRequest.Type;

export const DescribeProxyConfigurationRequest =
  DeleteProxyConfigurationRequest;

export type DescribeProxyConfigurationRequest =
  typeof DescribeProxyConfigurationRequest.Type;

export const DescribeProxyRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleName: ResourceName,
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
  }),
);

export type DescribeProxyRuleRequest = typeof DescribeProxyRuleRequest.Type;

export const DescribeProxyRuleGroupRequest = DeleteProxyRuleGroupRequest;

export type DescribeProxyRuleGroupRequest =
  typeof DescribeProxyRuleGroupRequest.Type;

export const DescribeTLSInspectionConfigurationRequest =
  DeleteTLSInspectionConfigurationRequest;

export type DescribeTLSInspectionConfigurationRequest =
  typeof DescribeTLSInspectionConfigurationRequest.Type;

export const DetachRuleGroupsFromProxyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxyConfigurationName: Schema_optionalKey(ResourceName),
      ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
      RuleGroupNames: Schema_optionalKey(Schema_Array(ResourceName)),
      RuleGroupArns: Schema_optionalKey(Schema_Array(ResourceArn)),
      UpdateToken: UpdateToken,
    }),
  );

export type DetachRuleGroupsFromProxyConfigurationRequest =
  typeof DetachRuleGroupsFromProxyConfigurationRequest.Type;

export const UpdateAvailabilityZoneChangeProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      AvailabilityZoneChangeProtection: Schema_Boolean.annotate({
        default: false,
      }),
    }),
  );

export type UpdateAvailabilityZoneChangeProtectionRequest =
  typeof UpdateAvailabilityZoneChangeProtectionRequest.Type;

export const UpdateAvailabilityZoneChangeProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      AvailabilityZoneChangeProtection: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type UpdateAvailabilityZoneChangeProtectionResponse =
  typeof UpdateAvailabilityZoneChangeProtectionResponse.Type;

export const UpdateFirewallDeleteProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      DeleteProtection: Schema_Boolean.annotate({ default: false }),
    }),
  );

export type UpdateFirewallDeleteProtectionRequest =
  typeof UpdateFirewallDeleteProtectionRequest.Type;

export const UpdateFirewallDeleteProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      DeleteProtection: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type UpdateFirewallDeleteProtectionResponse =
  typeof UpdateFirewallDeleteProtectionResponse.Type;

export const UpdateFirewallPolicyChangeProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      FirewallPolicyChangeProtection: Schema_Boolean.annotate({
        default: false,
      }),
    }),
  );

export type UpdateFirewallPolicyChangeProtectionRequest =
  typeof UpdateFirewallPolicyChangeProtectionRequest.Type;

export const UpdateFirewallPolicyChangeProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      FirewallPolicyChangeProtection: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type UpdateFirewallPolicyChangeProtectionResponse =
  typeof UpdateFirewallPolicyChangeProtectionResponse.Type;

export const UpdateSubnetChangeProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      SubnetChangeProtection: Schema_Boolean.annotate({ default: false }),
    }),
  );

export type UpdateSubnetChangeProtectionRequest =
  typeof UpdateSubnetChangeProtectionRequest.Type;

export const UpdateSubnetChangeProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      SubnetChangeProtection: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type UpdateSubnetChangeProtectionResponse =
  typeof UpdateSubnetChangeProtectionResponse.Type;

export const ProxyRuleGroupAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    InsertPosition: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ProxyRuleGroupAttachment" }),
);

export type ProxyRuleGroupAttachment = typeof ProxyRuleGroupAttachment.Type;

export const ContainerAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(ResourceArn),
      Name: Schema_optionalKey(ResourceName),
    }).annotate({ identifier: "ContainerAssociationSummary" }),
);

export type ContainerAssociationSummary =
  typeof ContainerAssociationSummary.Type;

export const FirewallPolicyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Arn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "FirewallPolicyMetadata" }),
);

export type FirewallPolicyMetadata = typeof FirewallPolicyMetadata.Type;

export const FirewallMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallName: Schema_optionalKey(ResourceName),
    FirewallArn: Schema_optionalKey(ResourceArn),
    TransitGatewayAttachmentId: Schema_optionalKey(TransitGatewayAttachmentId),
  }).annotate({ identifier: "FirewallMetadata" }),
);

export type FirewallMetadata = typeof FirewallMetadata.Type;

export const ProxyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Arn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "ProxyMetadata" }),
);

export type ProxyMetadata = typeof ProxyMetadata.Type;

export const ProxyConfigurationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Arn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "ProxyConfigurationMetadata" }),
);

export type ProxyConfigurationMetadata = typeof ProxyConfigurationMetadata.Type;

export const ProxyRuleGroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Arn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "ProxyRuleGroupMetadata" }),
);

export type ProxyRuleGroupMetadata = typeof ProxyRuleGroupMetadata.Type;

export const RuleGroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Arn: Schema_optionalKey(ResourceArn),
    VendorName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RuleGroupMetadata" }),
);

export type RuleGroupMetadata = typeof RuleGroupMetadata.Type;

export const TLSInspectionConfigurationMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(ResourceName),
      Arn: Schema_optionalKey(ResourceArn),
    }).annotate({ identifier: "TLSInspectionConfigurationMetadata" }),
  );

export type TLSInspectionConfigurationMetadata =
  typeof TLSInspectionConfigurationMetadata.Type;

export const ProxyRuleGroupPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    NewPosition: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ProxyRuleGroupPriority" }),
);

export type ProxyRuleGroupPriority = typeof ProxyRuleGroupPriority.Type;

export const ProxyRuleGroupPriorityResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyRuleGroupName: Schema_optionalKey(ResourceName),
      Priority: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "ProxyRuleGroupPriorityResult" }),
);

export type ProxyRuleGroupPriorityResult =
  typeof ProxyRuleGroupPriorityResult.Type;

export const ProxyRulePriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleName: Schema_optionalKey(ResourceName),
    NewPosition: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ProxyRulePriority" }),
);

export type ProxyRulePriority = typeof ProxyRulePriority.Type;

export const ProxyConfigRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
    Type: Schema_optionalKey(Schema_String),
    Priority: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ProxyConfigRuleGroup" }),
);

export type ProxyConfigRuleGroup = typeof ProxyConfigRuleGroup.Type;

export const UpdateFirewallDescriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      Description: Schema_optionalKey(Description),
    }),
  );

export type UpdateFirewallDescriptionRequest =
  typeof UpdateFirewallDescriptionRequest.Type;

export const UpdateFirewallDescriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      Description: Schema_optionalKey(Description),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type UpdateFirewallDescriptionResponse =
  typeof UpdateFirewallDescriptionResponse.Type;

export const DeleteContainerAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerAssociationName: Schema_optionalKey(ResourceName),
      ContainerAssociationArn: Schema_optionalKey(ResourceArn),
      Status: Schema_optionalKey(ContainerAssociationStatus),
    }),
  );

export type DeleteContainerAssociationResponse =
  typeof DeleteContainerAssociationResponse.Type;

export const StartAnalysisReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallName: Schema_optionalKey(ResourceName),
    FirewallArn: Schema_optionalKey(ResourceArn),
    AnalysisType: EnabledAnalysisType,
  }),
);

export type StartAnalysisReportRequest = typeof StartAnalysisReportRequest.Type;

export const UpdateFirewallAnalysisSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnabledAnalysisTypes: Schema_optionalKey(
        Schema_Array(EnabledAnalysisType),
      ),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type UpdateFirewallAnalysisSettingsRequest =
  typeof UpdateFirewallAnalysisSettingsRequest.Type;

export const UpdateFirewallAnalysisSettingsResponse =
  UpdateFirewallAnalysisSettingsRequest;

export type UpdateFirewallAnalysisSettingsResponse =
  typeof UpdateFirewallAnalysisSettingsResponse.Type;

export const DeleteProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NatGatewayId: NatGatewayId,
    ProxyName: Schema_optionalKey(ResourceName),
    ProxyArn: Schema_optionalKey(ResourceArn),
  }),
);

export type DeleteProxyRequest = typeof DeleteProxyRequest.Type;

export const DeleteProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NatGatewayId: Schema_optionalKey(NatGatewayId),
    ProxyName: Schema_optionalKey(ResourceName),
    ProxyArn: Schema_optionalKey(ResourceArn),
  }),
);

export type DeleteProxyResponse = typeof DeleteProxyResponse.Type;

export const NatGatewayMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NatGatewayId: NatGatewayId,
  }).annotate({ identifier: "NatGatewayMapping" }),
);

export type NatGatewayMapping = typeof NatGatewayMapping.Type;

export const DeleteRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupName: Schema_optionalKey(ResourceName),
    RuleGroupArn: Schema_optionalKey(ResourceArn),
    Type: Schema_optionalKey(RuleGroupType),
  }),
);

export type DeleteRuleGroupRequest = typeof DeleteRuleGroupRequest.Type;

export const DescribeRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupName: Schema_optionalKey(ResourceName),
    RuleGroupArn: Schema_optionalKey(ResourceArn),
    Type: Schema_optionalKey(RuleGroupType),
    AnalyzeRuleGroup: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DescribeRuleGroupRequest = typeof DescribeRuleGroupRequest.Type;

export const DescribeRuleGroupMetadataRequest = DeleteRuleGroupRequest;

export type DescribeRuleGroupMetadataRequest =
  typeof DescribeRuleGroupMetadataRequest.Type;

export const DescribeRuleGroupSummaryRequest = DeleteRuleGroupRequest;

export type DescribeRuleGroupSummaryRequest =
  typeof DescribeRuleGroupSummaryRequest.Type;

export const DescribeFlowOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallArn: ResourceArn,
      AvailabilityZone: Schema_optionalKey(Schema_String),
      AvailabilityZoneId: Schema_optionalKey(Schema_String),
      VpcEndpointAssociationArn: Schema_optionalKey(ResourceArn),
      VpcEndpointId: Schema_optionalKey(VpcEndpointId),
      FlowOperationId: FlowOperationId,
    }),
);

export type DescribeFlowOperationRequest =
  typeof DescribeFlowOperationRequest.Type;

export const StartFlowCaptureResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallArn: Schema_optionalKey(ResourceArn),
    FlowOperationId: Schema_optionalKey(FlowOperationId),
    FlowOperationStatus: Schema_optionalKey(FlowOperationStatus),
  }),
);

export type StartFlowCaptureResponse = typeof StartFlowCaptureResponse.Type;

export const StartFlowFlushResponse = StartFlowCaptureResponse;

export type StartFlowFlushResponse = typeof StartFlowFlushResponse.Type;

export const FlowOperationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowOperationId: Schema_optionalKey(FlowOperationId),
    FlowOperationType: Schema_optionalKey(FlowOperationType),
    FlowRequestTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FlowOperationStatus: Schema_optionalKey(FlowOperationStatus),
  }).annotate({ identifier: "FlowOperationMetadata" }),
);

export type FlowOperationMetadata = typeof FlowOperationMetadata.Type;

export const TlsCertificateData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateArn: Schema_optionalKey(ResourceArn),
    CertificateSerial: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    StatusMessage: Schema_optionalKey(StatusReason),
  }).annotate({ identifier: "TlsCertificateData" }),
);

export type TlsCertificateData = typeof TlsCertificateData.Type;

export const DescribeResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Policy: Schema_optionalKey(PolicyString),
    }),
);

export type DescribeResourcePolicyResponse =
  typeof DescribeResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    Policy: PolicyString,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const DisassociateSubnetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateToken: Schema_optionalKey(UpdateToken),
    FirewallArn: Schema_optionalKey(ResourceArn),
    FirewallName: Schema_optionalKey(ResourceName),
    SubnetIds: Schema_Array(AzSubnet),
  }),
);

export type DisassociateSubnetsRequest = typeof DisassociateSubnetsRequest.Type;

export const StartAnalysisReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AnalysisReportId: AnalysisReportId,
    }),
);

export type StartAnalysisReportResponse =
  typeof StartAnalysisReportResponse.Type;

export const AnalysisReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AnalysisReportId: Schema_optionalKey(AnalysisReportId),
    AnalysisType: Schema_optionalKey(EnabledAnalysisType),
    ReportTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AnalysisReport" }),
);

export type AnalysisReport = typeof AnalysisReport.Type;

export const GetAnalysisReportResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallName: Schema_optionalKey(ResourceName),
      AnalysisReportId: AnalysisReportId,
      FirewallArn: Schema_optionalKey(ResourceArn),
      NextToken: Schema_optionalKey(AnalysisReportNextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type GetAnalysisReportResultsRequest =
  typeof GetAnalysisReportResultsRequest.Type;

export const ListAnalysisReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallName: Schema_optionalKey(ResourceName),
    FirewallArn: Schema_optionalKey(ResourceArn),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAnalysisReportsRequest = typeof ListAnalysisReportsRequest.Type;

export const ListContainerAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListContainerAssociationsRequest =
  typeof ListContainerAssociationsRequest.Type;

export const ListFirewallPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListFirewallPoliciesRequest =
  typeof ListFirewallPoliciesRequest.Type;

export const ListFirewallsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    VpcIds: Schema_optionalKey(Schema_Array(VpcId)),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListFirewallsRequest = typeof ListFirewallsRequest.Type;

export const ListFlowOperationResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallArn: ResourceArn,
      FlowOperationId: FlowOperationId,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      AvailabilityZone: Schema_optionalKey(Schema_String),
      AvailabilityZoneId: Schema_optionalKey(Schema_String),
      VpcEndpointId: Schema_optionalKey(VpcEndpointId),
      VpcEndpointAssociationArn: Schema_optionalKey(ResourceArn),
    }),
);

export type ListFlowOperationResultsRequest =
  typeof ListFlowOperationResultsRequest.Type;

export const ListFlowOperationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallArn: ResourceArn,
    AvailabilityZone: Schema_optionalKey(Schema_String),
    AvailabilityZoneId: Schema_optionalKey(Schema_String),
    VpcEndpointAssociationArn: Schema_optionalKey(ResourceArn),
    VpcEndpointId: Schema_optionalKey(VpcEndpointId),
    FlowOperationType: Schema_optionalKey(FlowOperationType),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListFlowOperationsRequest = typeof ListFlowOperationsRequest.Type;

export const ListProxiesRequest = ListFirewallPoliciesRequest;

export type ListProxiesRequest = typeof ListProxiesRequest.Type;

export const ListProxyConfigurationsRequest = ListFirewallPoliciesRequest;

export type ListProxyConfigurationsRequest =
  typeof ListProxyConfigurationsRequest.Type;

export const ListProxyRuleGroupsRequest = ListFirewallPoliciesRequest;

export type ListProxyRuleGroupsRequest = typeof ListProxyRuleGroupsRequest.Type;

export const ListTLSInspectionConfigurationsRequest =
  ListFirewallPoliciesRequest;

export type ListTLSInspectionConfigurationsRequest =
  typeof ListTLSInspectionConfigurationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListVpcEndpointAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      FirewallArn: Schema_optionalKey(ResourceArn),
    }),
  );

export type ListVpcEndpointAssociationsRequest =
  typeof ListVpcEndpointAssociationsRequest.Type;

export const ListRuleGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Scope: Schema_optionalKey(ResourceManagedStatus),
    ManagedType: Schema_optionalKey(ResourceManagedType),
    SubscriptionStatus: Schema_optionalKey(SubscriptionStatus),
    Type: Schema_optionalKey(RuleGroupType),
  }),
);

export type ListRuleGroupsRequest = typeof ListRuleGroupsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ProxyConfigDefaultRulePhaseActionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PreDNS: Schema_optionalKey(ProxyRulePhaseAction),
      PreREQUEST: Schema_optionalKey(ProxyRulePhaseAction),
      PostRESPONSE: Schema_optionalKey(ProxyRulePhaseAction),
    }).annotate({ identifier: "ProxyConfigDefaultRulePhaseActionsRequest" }),
  );

export type ProxyConfigDefaultRulePhaseActionsRequest =
  typeof ProxyConfigDefaultRulePhaseActionsRequest.Type;

export const UpdateProxyRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
    ProxyRuleName: ResourceName,
    Description: Schema_optionalKey(Description),
    Action: Schema_optionalKey(ProxyRulePhaseAction),
    AddConditions: Schema_optionalKey(Schema_Array(ProxyRuleCondition)),
    RemoveConditions: Schema_optionalKey(Schema_Array(ProxyRuleCondition)),
    UpdateToken: UpdateToken,
  }),
);

export type UpdateProxyRuleRequest = typeof UpdateProxyRuleRequest.Type;

export const ProxyRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleName: Schema_optionalKey(ResourceName),
    Description: Schema_optionalKey(Description),
    Action: Schema_optionalKey(ProxyRulePhaseAction),
    Conditions: Schema_optionalKey(Schema_Array(ProxyRuleCondition)),
  }).annotate({ identifier: "ProxyRule" }),
);

export type ProxyRule = typeof ProxyRule.Type;

export const CreateProxyRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleName: Schema_optionalKey(ResourceName),
    Description: Schema_optionalKey(Description),
    Action: Schema_optionalKey(ProxyRulePhaseAction),
    Conditions: Schema_optionalKey(Schema_Array(ProxyRuleCondition)),
    InsertPosition: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "CreateProxyRule" }),
);

export type CreateProxyRule = typeof CreateProxyRule.Type;

export const AvailabilityZoneMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZone: AvailabilityZoneMappingString,
  }).annotate({ identifier: "AvailabilityZoneMapping" }),
);

export type AvailabilityZoneMapping = typeof AvailabilityZoneMapping.Type;

export const SubnetMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetId: Schema_String,
    IPAddressType: Schema_optionalKey(IPAddressType),
  }).annotate({ identifier: "SubnetMapping" }),
);

export type SubnetMapping = typeof SubnetMapping.Type;

export const AvailabilityZoneMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPAddressType: Schema_optionalKey(IPAddressType),
  }).annotate({ identifier: "AvailabilityZoneMetadata" }),
);

export type AvailabilityZoneMetadata = typeof AvailabilityZoneMetadata.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyId: Schema_optionalKey(KeyId),
    Type: EncryptionType,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const ListenerPropertyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Port: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    Type: ListenerPropertyType,
  }).annotate({ identifier: "ListenerPropertyRequest" }),
);

export type ListenerPropertyRequest = typeof ListenerPropertyRequest.Type;

export const ListenerProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Type: Schema_optionalKey(ListenerPropertyType),
  }).annotate({ identifier: "ListenerProperty" }),
);

export type ListenerProperty = typeof ListenerProperty.Type;

export const TlsInterceptPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PcaArn: Schema_optionalKey(ResourceArn),
      TlsInterceptMode: Schema_optionalKey(TlsInterceptMode),
    }).annotate({ identifier: "TlsInterceptPropertiesRequest" }),
);

export type TlsInterceptPropertiesRequest =
  typeof TlsInterceptPropertiesRequest.Type;

export const TlsInterceptProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PcaArn: Schema_optionalKey(ResourceArn),
    TlsInterceptMode: Schema_optionalKey(TlsInterceptMode),
  }).annotate({ identifier: "TlsInterceptProperties" }),
);

export type TlsInterceptProperties = typeof TlsInterceptProperties.Type;

export const SummaryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleOptions: Schema_optionalKey(Schema_Array(SummaryRuleOption)),
  }).annotate({ identifier: "SummaryConfiguration" }),
);

export type SummaryConfiguration = typeof SummaryConfiguration.Type;

export const StatefulRuleOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleOrder: Schema_optionalKey(RuleOrder),
  }).annotate({ identifier: "StatefulRuleOptions" }),
);

export type StatefulRuleOptions = typeof StatefulRuleOptions.Type;

export const Summary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSummaries: Schema_optionalKey(Schema_Array(RuleSummary)),
  }).annotate({ identifier: "Summary" }),
);

export type Summary = typeof Summary.Type;

export const AnalysisTypeReportResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Protocol: Schema_optionalKey(Schema_String),
    FirstAccessed: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAccessed: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Domain: Schema_optionalKey(Schema_String),
    Hits: Schema_optionalKey(Hits),
    UniqueSources: Schema_optionalKey(UniqueSources),
  }).annotate({ identifier: "AnalysisTypeReportResult" }),
);

export type AnalysisTypeReportResult = typeof AnalysisTypeReportResult.Type;

export const ContainerAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: ContainerAttributeKey,
    Value: ContainerAttributeValue,
  }).annotate({ identifier: "ContainerAttribute" }),
);

export type ContainerAttribute = typeof ContainerAttribute.Type;

export const StatefulEngineOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleOrder: Schema_optionalKey(RuleOrder),
    StreamExceptionPolicy: Schema_optionalKey(StreamExceptionPolicy),
    FlowTimeouts: Schema_optionalKey(FlowTimeouts),
  }).annotate({ identifier: "StatefulEngineOptions" }),
);

export type StatefulEngineOptions = typeof StatefulEngineOptions.Type;

export const FirewallPolicyError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: FirewallPolicyErrorCode,
    Message: StatusReason,
    ResourceId: Schema_optionalKey(FirewallPolicyErrorResourceId),
  }).annotate({ identifier: "FirewallPolicyError" }),
);

export type FirewallPolicyError = typeof FirewallPolicyError.Type;

export const AnalysisResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentifiedRuleIds: Schema_optionalKey(Schema_Array(Schema_String)),
    IdentifiedType: Schema_optionalKey(IdentifiedType),
    AnalysisDetail: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AnalysisResult" }),
);

export type AnalysisResult = typeof AnalysisResult.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressDefinition: AddressDefinition,
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const StatefulRuleGroupOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(OverrideAction),
  }).annotate({ identifier: "StatefulRuleGroupOverride" }),
);

export type StatefulRuleGroupOverride = typeof StatefulRuleGroupOverride.Type;

export const RulesSourceList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Targets: Schema_Array(Schema_String),
    TargetTypes: Schema_Array(TargetType),
    GeneratedRulesType: GeneratedRulesType,
  }).annotate({ identifier: "RulesSourceList" }),
);

export type RulesSourceList = typeof RulesSourceList.Type;

export const CheckCertificateRevocationStatusActions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RevokedStatusAction: Schema_optionalKey(RevocationCheckAction),
      UnknownStatusAction: Schema_optionalKey(RevocationCheckAction),
    }).annotate({ identifier: "CheckCertificateRevocationStatusActions" }),
  );

export type CheckCertificateRevocationStatusActions =
  typeof CheckCertificateRevocationStatusActions.Type;

export const LogDestinationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, HashMapValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(50),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "LogDestinationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogDestinationMap = typeof LogDestinationMap.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetId: Schema_optionalKey(AzSubnet),
    EndpointId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(AttachmentStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    DnsName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const NatGatewayAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NatGatewayId: NatGatewayId,
    Status: NatGatewayAttachmentStatus,
    StatusMessage: Schema_optionalKey(StatusReason),
    DnsName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "NatGatewayAttachment" }),
);

export type NatGatewayAttachment = typeof NatGatewayAttachment.Type;

export const IPSetMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IPSetMetadata).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "IPSetMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IPSetMetadataMap = typeof IPSetMetadataMap.Type;

export const IPSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Definition: Schema_Array(VariableDefinition),
  }).annotate({ identifier: "IPSet" }),
);

export type IPSet = typeof IPSet.Type;

export const PortSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Definition: Schema_optionalKey(Schema_Array(VariableDefinition)),
  }).annotate({ identifier: "PortSet" }),
);

export type PortSet = typeof PortSet.Type;

export const Header = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Protocol: StatefulRuleProtocol,
    Source: Source,
    SourcePort: Port,
    Direction: StatefulRuleDirection,
    Destination: Destination,
    DestinationPort: Port,
  }).annotate({ identifier: "Header" }),
);

export type Header = typeof Header.Type;

export const RuleOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Keyword: Keyword,
    Settings: Schema_optionalKey(Schema_Array(Setting)),
  }).annotate({ identifier: "RuleOption" }),
);

export type RuleOption = typeof RuleOption.Type;

export const PerObjectStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SyncStatus: Schema_optionalKey(PerObjectSyncStatus),
    UpdateToken: Schema_optionalKey(UpdateToken),
  }).annotate({ identifier: "PerObjectStatus" }),
);

export type PerObjectStatus = typeof PerObjectStatus.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: DimensionValue,
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const TCPFlagField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Flags: Schema_Array(TCPFlag),
    Masks: Schema_optionalKey(Schema_Array(TCPFlag)),
  }).annotate({ identifier: "TCPFlagField" }),
);

export type TCPFlagField = typeof TCPFlagField.Type;

export const ListVpcEndpointAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      VpcEndpointAssociations: Schema_optionalKey(
        Schema_Array(VpcEndpointAssociationMetadata),
      ),
    }),
  );

export type ListVpcEndpointAssociationsResponse =
  typeof ListVpcEndpointAssociationsResponse.Type;

export const IPSetReferenceMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IPSetReference).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_16,
      ),
    ).annotate({
      identifier: "IPSetReferenceMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IPSetReferenceMap = typeof IPSetReferenceMap.Type;

export const AttachRuleGroupsToProxyConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxyConfigurationName: Schema_optionalKey(ResourceName),
      ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
      RuleGroups: Schema_Array(ProxyRuleGroupAttachment),
      UpdateToken: UpdateToken,
    }),
  );

export type AttachRuleGroupsToProxyConfigurationRequest =
  typeof AttachRuleGroupsToProxyConfigurationRequest.Type;

export const ListContainerAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerAssociations: Schema_optionalKey(
        Schema_Array(ContainerAssociationSummary),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListContainerAssociationsResponse =
  typeof ListContainerAssociationsResponse.Type;

export const ListFirewallPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      FirewallPolicies: Schema_optionalKey(
        Schema_Array(FirewallPolicyMetadata),
      ),
    }),
);

export type ListFirewallPoliciesResponse =
  typeof ListFirewallPoliciesResponse.Type;

export const ListFirewallsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    Firewalls: Schema_optionalKey(Schema_Array(FirewallMetadata)),
  }),
);

export type ListFirewallsResponse = typeof ListFirewallsResponse.Type;

export const ListProxiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Proxies: Schema_optionalKey(Schema_Array(ProxyMetadata)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListProxiesResponse = typeof ListProxiesResponse.Type;

export const ListProxyConfigurationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyConfigurations: Schema_optionalKey(
        Schema_Array(ProxyConfigurationMetadata),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListProxyConfigurationsResponse =
  typeof ListProxyConfigurationsResponse.Type;

export const ListProxyRuleGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyRuleGroups: Schema_optionalKey(Schema_Array(ProxyRuleGroupMetadata)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListProxyRuleGroupsResponse =
  typeof ListProxyRuleGroupsResponse.Type;

export const ListRuleGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    RuleGroups: Schema_optionalKey(Schema_Array(RuleGroupMetadata)),
  }),
);

export type ListRuleGroupsResponse = typeof ListRuleGroupsResponse.Type;

export const ListTLSInspectionConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      TLSInspectionConfigurations: Schema_optionalKey(
        Schema_Array(TLSInspectionConfigurationMetadata),
      ),
    }),
  );

export type ListTLSInspectionConfigurationsResponse =
  typeof ListTLSInspectionConfigurationsResponse.Type;

export const UpdateProxyRuleGroupPrioritiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxyConfigurationName: Schema_optionalKey(ResourceName),
      ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
      RuleGroups: Schema_Array(ProxyRuleGroupPriority),
      UpdateToken: UpdateToken,
    }),
  );

export type UpdateProxyRuleGroupPrioritiesRequest =
  typeof UpdateProxyRuleGroupPrioritiesRequest.Type;

export const UpdateProxyRuleGroupPrioritiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxyRuleGroups: Schema_optionalKey(
        Schema_Array(ProxyRuleGroupPriorityResult),
      ),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type UpdateProxyRuleGroupPrioritiesResponse =
  typeof UpdateProxyRuleGroupPrioritiesResponse.Type;

export const UpdateProxyRulePrioritiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxyRuleGroupName: Schema_optionalKey(ResourceName),
      ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
      RuleGroupRequestPhase: RuleGroupRequestPhase,
      Rules: Schema_Array(ProxyRulePriority),
      UpdateToken: UpdateToken,
    }),
  );

export type UpdateProxyRulePrioritiesRequest =
  typeof UpdateProxyRulePrioritiesRequest.Type;

export const UpdateProxyRulePrioritiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxyRuleGroupName: Schema_optionalKey(ResourceName),
      ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
      RuleGroupRequestPhase: Schema_optionalKey(RuleGroupRequestPhase),
      Rules: Schema_optionalKey(Schema_Array(ProxyRulePriority)),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type UpdateProxyRulePrioritiesResponse =
  typeof UpdateProxyRulePrioritiesResponse.Type;

export const ListFlowOperationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowOperations: Schema_optionalKey(Schema_Array(FlowOperationMetadata)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListFlowOperationsResponse = typeof ListFlowOperationsResponse.Type;

export const ListAnalysisReportsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AnalysisReports: Schema_optionalKey(Schema_Array(AnalysisReport)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListAnalysisReportsResponse =
  typeof ListAnalysisReportsResponse.Type;

export const UpdateProxyConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyConfigurationName: Schema_optionalKey(ResourceName),
      ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
      DefaultRulePhaseActions: ProxyConfigDefaultRulePhaseActionsRequest,
      UpdateToken: UpdateToken,
    }),
);

export type UpdateProxyConfigurationRequest =
  typeof UpdateProxyConfigurationRequest.Type;

export const DescribeProxyRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRule: Schema_optionalKey(ProxyRule),
    UpdateToken: Schema_optionalKey(UpdateToken),
  }),
);

export type DescribeProxyRuleResponse = typeof DescribeProxyRuleResponse.Type;

export const UpdateProxyRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRule: Schema_optionalKey(ProxyRule),
    RemovedConditions: Schema_optionalKey(Schema_Array(ProxyRuleCondition)),
    UpdateToken: Schema_optionalKey(UpdateToken),
  }),
);

export type UpdateProxyRuleResponse = typeof UpdateProxyRuleResponse.Type;

export const ProxyRulesByRequestPhase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PreDNS: Schema_optionalKey(Schema_Array(ProxyRule)),
    PreREQUEST: Schema_optionalKey(Schema_Array(ProxyRule)),
    PostRESPONSE: Schema_optionalKey(Schema_Array(ProxyRule)),
  }).annotate({ identifier: "ProxyRulesByRequestPhase" }),
);

export type ProxyRulesByRequestPhase = typeof ProxyRulesByRequestPhase.Type;

export const CreateProxyRulesByRequestPhase = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PreDNS: Schema_optionalKey(
        Schema_Array(CreateProxyRule).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
      PreREQUEST: Schema_optionalKey(
        Schema_Array(CreateProxyRule).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
      PostRESPONSE: Schema_optionalKey(
        Schema_Array(CreateProxyRule).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "CreateProxyRulesByRequestPhase" }),
);

export type CreateProxyRulesByRequestPhase =
  typeof CreateProxyRulesByRequestPhase.Type;

export const AssociateAvailabilityZonesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      AvailabilityZoneMappings: Schema_Array(AvailabilityZoneMapping),
    }),
  );

export type AssociateAvailabilityZonesRequest =
  typeof AssociateAvailabilityZonesRequest.Type;

export const AssociateAvailabilityZonesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      AvailabilityZoneMappings: Schema_optionalKey(
        Schema_Array(AvailabilityZoneMapping),
      ),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type AssociateAvailabilityZonesResponse =
  typeof AssociateAvailabilityZonesResponse.Type;

export const DisassociateAvailabilityZonesRequest =
  AssociateAvailabilityZonesRequest;

export type DisassociateAvailabilityZonesRequest =
  typeof DisassociateAvailabilityZonesRequest.Type;

export const DisassociateAvailabilityZonesResponse =
  AssociateAvailabilityZonesResponse;

export type DisassociateAvailabilityZonesResponse =
  typeof DisassociateAvailabilityZonesResponse.Type;

export const AssociateSubnetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateToken: Schema_optionalKey(UpdateToken),
    FirewallArn: Schema_optionalKey(ResourceArn),
    FirewallName: Schema_optionalKey(ResourceName),
    SubnetMappings: Schema_Array(SubnetMapping),
  }),
);

export type AssociateSubnetsRequest = typeof AssociateSubnetsRequest.Type;

export const AssociateSubnetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallArn: Schema_optionalKey(ResourceArn),
    FirewallName: Schema_optionalKey(ResourceName),
    SubnetMappings: Schema_optionalKey(Schema_Array(SubnetMapping)),
    UpdateToken: Schema_optionalKey(UpdateToken),
  }),
);

export type AssociateSubnetsResponse = typeof AssociateSubnetsResponse.Type;

export const DisassociateSubnetsResponse = AssociateSubnetsResponse;

export type DisassociateSubnetsResponse =
  typeof DisassociateSubnetsResponse.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcId: VpcId,
    SubnetMappings: Schema_Array(SubnetMapping),
  }).annotate({ identifier: "VpcEndpoint" }),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const SupportedAvailabilityZones = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AvailabilityZoneMetadata).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SupportedAvailabilityZones",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SupportedAvailabilityZones = typeof SupportedAvailabilityZones.Type;

export const CreateProxyConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyConfigurationName: ResourceName,
      Description: Schema_optionalKey(Description),
      RuleGroupNames: Schema_optionalKey(Schema_Array(ResourceName)),
      RuleGroupArns: Schema_optionalKey(Schema_Array(ResourceArn)),
      DefaultRulePhaseActions: ProxyConfigDefaultRulePhaseActionsRequest,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateProxyConfigurationRequest =
  typeof CreateProxyConfigurationRequest.Type;

export const CreateVpcEndpointAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: ResourceArn,
      VpcId: VpcId,
      SubnetMapping: SubnetMapping,
      Description: Schema_optionalKey(Description),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateVpcEndpointAssociationRequest =
  typeof CreateVpcEndpointAssociationRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyConfigurationName: Schema_optionalKey(ResourceName),
    ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
    Description: Schema_optionalKey(Description),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeleteTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RuleGroups: Schema_optionalKey(Schema_Array(ProxyConfigRuleGroup)),
    DefaultRulePhaseActions: Schema_optionalKey(
      ProxyConfigDefaultRulePhaseActionsRequest,
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = typeof ProxyConfiguration.Type;

export const VpcEndpointAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointAssociationId: Schema_optionalKey(ResourceId),
    VpcEndpointAssociationArn: ResourceArn,
    FirewallArn: ResourceArn,
    VpcId: VpcId,
    SubnetMapping: SubnetMapping,
    Description: Schema_optionalKey(Description),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "VpcEndpointAssociation" }),
);

export type VpcEndpointAssociation = typeof VpcEndpointAssociation.Type;

export const UpdateFirewallEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: Schema_optionalKey(UpdateToken),
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
  );

export type UpdateFirewallEncryptionConfigurationRequest =
  typeof UpdateFirewallEncryptionConfigurationRequest.Type;

export const UpdateFirewallEncryptionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      UpdateToken: Schema_optionalKey(UpdateToken),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
  );

export type UpdateFirewallEncryptionConfigurationResponse =
  typeof UpdateFirewallEncryptionConfigurationResponse.Type;

export const TLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TLSInspectionConfigurationArn: ResourceArn,
      TLSInspectionConfigurationName: ResourceName,
      TLSInspectionConfigurationId: ResourceId,
      TLSInspectionConfigurationStatus: Schema_optionalKey(ResourceStatus),
      Description: Schema_optionalKey(Description),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NumberOfAssociations: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
      Certificates: Schema_optionalKey(Schema_Array(TlsCertificateData)),
      CertificateAuthority: Schema_optionalKey(TlsCertificateData),
    }).annotate({ identifier: "TLSInspectionConfigurationResponse" }),
  );

export type TLSInspectionConfigurationResponse =
  typeof TLSInspectionConfigurationResponse.Type;

export const ProxySettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerProperties: Schema_Array(ListenerProperty),
  }).annotate({ identifier: "ProxySettings" }),
);

export type ProxySettings = typeof ProxySettings.Type;

export const CreateProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyName: ResourceName,
    NatGatewayId: NatGatewayId,
    ProxyConfigurationName: Schema_optionalKey(ResourceName),
    ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
    ListenerProperties: Schema_optionalKey(
      Schema_Array(ListenerPropertyRequest).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    TlsInterceptProperties: TlsInterceptPropertiesRequest,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateProxyRequest = typeof CreateProxyRequest.Type;

export const UpdateProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NatGatewayId: NatGatewayId,
    ProxyName: Schema_optionalKey(ResourceName),
    ProxyArn: Schema_optionalKey(ResourceArn),
    ListenerPropertiesToAdd: Schema_optionalKey(
      Schema_Array(ListenerPropertyRequest).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    ListenerPropertiesToRemove: Schema_optionalKey(
      Schema_Array(ListenerPropertyRequest).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    TlsInterceptProperties: Schema_optionalKey(TlsInterceptPropertiesRequest),
    UpdateToken: UpdateToken,
  }),
);

export type UpdateProxyRequest = typeof UpdateProxyRequest.Type;

export const Proxy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeleteTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureCode: Schema_optionalKey(Schema_String),
    FailureMessage: Schema_optionalKey(Schema_String),
    ProxyState: Schema_optionalKey(ProxyState),
    ProxyModifyState: Schema_optionalKey(ProxyModifyState),
    NatGatewayId: Schema_optionalKey(NatGatewayId),
    ProxyConfigurationName: Schema_optionalKey(ResourceName),
    ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
    ProxyName: Schema_optionalKey(ResourceName),
    ProxyArn: Schema_optionalKey(ResourceArn),
    ListenerProperties: Schema_optionalKey(Schema_Array(ListenerProperty)),
    TlsInterceptProperties: Schema_optionalKey(TlsInterceptProperties),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "Proxy" }),
);

export type Proxy1 = typeof Proxy1.Type;

export const DescribeProxyResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyName: Schema_optionalKey(ResourceName),
    ProxyArn: Schema_optionalKey(ResourceArn),
    ProxyConfigurationName: Schema_optionalKey(ResourceName),
    ProxyConfigurationArn: Schema_optionalKey(ResourceArn),
    NatGatewayId: Schema_optionalKey(NatGatewayId),
    ProxyState: Schema_optionalKey(ProxyState),
    ProxyModifyState: Schema_optionalKey(ProxyModifyState),
    ListenerProperties: Schema_optionalKey(Schema_Array(ListenerProperty)),
    TlsInterceptProperties: Schema_optionalKey(TlsInterceptProperties),
    VpcEndpointServiceName: Schema_optionalKey(Schema_String),
    PrivateDNSName: Schema_optionalKey(Schema_String),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeleteTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureCode: Schema_optionalKey(Schema_String),
    FailureMessage: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "DescribeProxyResource" }),
);

export type DescribeProxyResource = typeof DescribeProxyResource.Type;

export const DescribeRuleGroupMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleGroupArn: ResourceArn,
      RuleGroupName: ResourceName,
      Description: Schema_optionalKey(Description),
      Type: Schema_optionalKey(RuleGroupType),
      Capacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      StatefulRuleOptions: Schema_optionalKey(StatefulRuleOptions),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      VendorName: Schema_optionalKey(Schema_String),
      ProductId: Schema_optionalKey(Schema_String),
      ListingName: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeRuleGroupMetadataResponse =
  typeof DescribeRuleGroupMetadataResponse.Type;

export const DescribeRuleGroupSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleGroupName: ResourceName,
      Description: Schema_optionalKey(Description),
      Summary: Schema_optionalKey(Summary),
    }),
  );

export type DescribeRuleGroupSummaryResponse =
  typeof DescribeRuleGroupSummaryResponse.Type;

export const GetAnalysisReportResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(Schema_String),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ReportTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AnalysisType: Schema_optionalKey(EnabledAnalysisType),
      NextToken: Schema_optionalKey(AnalysisReportNextToken),
      AnalysisReportResults: Schema_optionalKey(
        Schema_Array(AnalysisTypeReportResult),
      ),
    }),
  );

export type GetAnalysisReportResultsResponse =
  typeof GetAnalysisReportResultsResponse.Type;

export const ContainerMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterArn: ResourceArn,
      AttributeFilters: Schema_optionalKey(Schema_Array(ContainerAttribute)),
    }).annotate({ identifier: "ContainerMonitoringConfiguration" }),
  );

export type ContainerMonitoringConfiguration =
  typeof ContainerMonitoringConfiguration.Type;

export const FirewallPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallPolicyName: ResourceName,
    FirewallPolicyArn: ResourceArn,
    FirewallPolicyId: ResourceId,
    Description: Schema_optionalKey(Description),
    FirewallPolicyStatus: Schema_optionalKey(ResourceStatus),
    StatusMessage: Schema_optionalKey(ResourceStatusMessage),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    ConsumedStatelessRuleCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ConsumedStatefulRuleCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ConsumedStatefulDomainCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfAssociations: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    Errors: Schema_optionalKey(
      Schema_Array(FirewallPolicyError).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FirewallPolicyResponse" }),
);

export type FirewallPolicyResponse = typeof FirewallPolicyResponse.Type;

export const RuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupArn: ResourceArn,
    RuleGroupName: ResourceName,
    RuleGroupId: ResourceId,
    Description: Schema_optionalKey(Description),
    Type: Schema_optionalKey(RuleGroupType),
    Capacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RuleGroupStatus: Schema_optionalKey(ResourceStatus),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    ConsumedCapacity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfAssociations: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    SourceMetadata: Schema_optionalKey(SourceMetadata),
    SnsTopic: Schema_optionalKey(ResourceArn),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AnalysisResults: Schema_optionalKey(Schema_Array(AnalysisResult)),
    SummaryConfiguration: Schema_optionalKey(SummaryConfiguration),
  }).annotate({ identifier: "RuleGroupResponse" }),
);

export type RuleGroupResponse = typeof RuleGroupResponse.Type;

export const Flow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceAddress: Schema_optionalKey(Address),
    DestinationAddress: Schema_optionalKey(Address),
    SourcePort: Schema_optionalKey(Port),
    DestinationPort: Schema_optionalKey(Port),
    Protocol: Schema_optionalKey(ProtocolString),
    Age: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    PacketCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ByteCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "Flow" }),
);

export type Flow = typeof Flow.Type;

export const FlowFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceAddress: Schema_optionalKey(Address),
    DestinationAddress: Schema_optionalKey(Address),
    SourcePort: Schema_optionalKey(Port),
    DestinationPort: Schema_optionalKey(Port),
    Protocols: Schema_optionalKey(Schema_Array(ProtocolString)),
  }).annotate({ identifier: "FlowFilter" }),
);

export type FlowFilter = typeof FlowFilter.Type;

export const Route53ResolvedIPValidation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Action: Route53ResolvedIPValidationAction,
      DNSFirewallRuleGroupId: DNSFirewallRuleGroupId,
      DNSExpiryExceptionPolicy: DNSExpiryExceptionPolicy,
      BypassDestinationValidationIPRanges: Schema_optionalKey(
        Schema_Array(Address).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      SourceIPRanges: Schema_optionalKey(
        Schema_Array(Address).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "Route53ResolvedIPValidation" }),
);

export type Route53ResolvedIPValidation =
  typeof Route53ResolvedIPValidation.Type;

export const ServerCertificateScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sources: Schema_optionalKey(Schema_Array(Address)),
    Destinations: Schema_optionalKey(Schema_Array(Address)),
    SourcePorts: Schema_optionalKey(Schema_Array(PortRange)),
    DestinationPorts: Schema_optionalKey(Schema_Array(PortRange)),
    Protocols: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ServerCertificateScope" }),
);

export type ServerCertificateScope = typeof ServerCertificateScope.Type;

export const StatefulRuleGroupReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    Priority: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Override: Schema_optionalKey(StatefulRuleGroupOverride),
    DeepThreatInspection: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "StatefulRuleGroupReference" }),
);

export type StatefulRuleGroupReference = typeof StatefulRuleGroupReference.Type;

export const LogDestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogType: LogType,
    LogDestinationType: LogDestinationType,
    LogDestination: LogDestinationMap,
  }).annotate({ identifier: "LogDestinationConfig" }),
);

export type LogDestinationConfig = typeof LogDestinationConfig.Type;

export const AZSyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attachment: Schema_optionalKey(Attachment),
  }).annotate({ identifier: "AZSyncState" }),
);

export type AZSyncState = typeof AZSyncState.Type;

export const CIDRSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailableCIDRCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    UtilizedCIDRCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    IPSetReferences: Schema_optionalKey(IPSetMetadataMap),
  }).annotate({ identifier: "CIDRSummary" }),
);

export type CIDRSummary = typeof CIDRSummary.Type;

export const IPSets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IPSet).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_16,
      ),
    ).annotate({
      identifier: "IPSets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IPSets = typeof IPSets.Type;

export const PortSets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PortSet).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_16,
      ),
    ).annotate({
      identifier: "PortSets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PortSets = typeof PortSets.Type;

export const StatefulRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: StatefulAction,
    Header: Header,
    RuleOptions: Schema_Array(RuleOption),
  }).annotate({ identifier: "StatefulRule" }),
);

export type StatefulRule = typeof StatefulRule.Type;

export const SyncStateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PerObjectStatus).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "SyncStateConfig",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SyncStateConfig = typeof SyncStateConfig.Type;

export const PublishMetricAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: Schema_Array(Dimension).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "PublishMetricAction" }),
);

export type PublishMetricAction = typeof PublishMetricAction.Type;

export const MatchAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sources: Schema_optionalKey(Schema_Array(Address)),
    Destinations: Schema_optionalKey(Schema_Array(Address)),
    SourcePorts: Schema_optionalKey(Schema_Array(PortRange)),
    DestinationPorts: Schema_optionalKey(Schema_Array(PortRange)),
    Protocols: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    TCPFlags: Schema_optionalKey(Schema_Array(TCPFlagField)),
  }).annotate({ identifier: "MatchAttributes" }),
);

export type MatchAttributes = typeof MatchAttributes.Type;

export const ReferenceSets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSetReferences: Schema_optionalKey(IPSetReferenceMap),
  }).annotate({ identifier: "ReferenceSets" }),
);

export type ReferenceSets = typeof ReferenceSets.Type;

export const CreateProxyRuleGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyRuleGroupName: ResourceName,
      Description: Schema_optionalKey(Description),
      Rules: Schema_optionalKey(ProxyRulesByRequestPhase),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateProxyRuleGroupRequest =
  typeof CreateProxyRuleGroupRequest.Type;

export const ProxyRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeleteTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Rules: Schema_optionalKey(ProxyRulesByRequestPhase),
    Description: Schema_optionalKey(Description),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "ProxyRuleGroup" }),
);

export type ProxyRuleGroup = typeof ProxyRuleGroup.Type;

export const CreateProxyRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroupArn: Schema_optionalKey(ResourceArn),
    ProxyRuleGroupName: Schema_optionalKey(ResourceName),
    Rules: CreateProxyRulesByRequestPhase,
  }),
);

export type CreateProxyRulesRequest = typeof CreateProxyRulesRequest.Type;

export const DescribeFirewallMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallPolicyArn: Schema_optionalKey(ResourceArn),
      Description: Schema_optionalKey(Description),
      Status: Schema_optionalKey(FirewallStatusValue),
      SupportedAvailabilityZones: Schema_optionalKey(
        SupportedAvailabilityZones,
      ),
      TransitGatewayAttachmentId: Schema_optionalKey(
        TransitGatewayAttachmentId,
      ),
    }),
  );

export type DescribeFirewallMetadataResponse =
  typeof DescribeFirewallMetadataResponse.Type;

export const AttachRuleGroupsToProxyConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxyConfiguration: Schema_optionalKey(ProxyConfiguration),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type AttachRuleGroupsToProxyConfigurationResponse =
  typeof AttachRuleGroupsToProxyConfigurationResponse.Type;

export const CreateProxyConfigurationResponse =
  AttachRuleGroupsToProxyConfigurationResponse;

export type CreateProxyConfigurationResponse =
  typeof CreateProxyConfigurationResponse.Type;

export const DescribeProxyConfigurationResponse =
  AttachRuleGroupsToProxyConfigurationResponse;

export type DescribeProxyConfigurationResponse =
  typeof DescribeProxyConfigurationResponse.Type;

export const DetachRuleGroupsFromProxyConfigurationResponse =
  AttachRuleGroupsToProxyConfigurationResponse;

export type DetachRuleGroupsFromProxyConfigurationResponse =
  typeof DetachRuleGroupsFromProxyConfigurationResponse.Type;

export const UpdateProxyConfigurationResponse =
  AttachRuleGroupsToProxyConfigurationResponse;

export type UpdateProxyConfigurationResponse =
  typeof UpdateProxyConfigurationResponse.Type;

export const CreateTLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: UpdateToken,
      TLSInspectionConfigurationResponse: TLSInspectionConfigurationResponse,
    }),
  );

export type CreateTLSInspectionConfigurationResponse =
  typeof CreateTLSInspectionConfigurationResponse.Type;

export const DeleteTLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TLSInspectionConfigurationResponse: TLSInspectionConfigurationResponse,
    }),
  );

export type DeleteTLSInspectionConfigurationResponse =
  typeof DeleteTLSInspectionConfigurationResponse.Type;

export const UpdateTLSInspectionConfigurationResponse =
  CreateTLSInspectionConfigurationResponse;

export type UpdateTLSInspectionConfigurationResponse =
  typeof UpdateTLSInspectionConfigurationResponse.Type;

export const CreateFirewallRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallName: ResourceName,
    FirewallPolicyArn: ResourceArn,
    VpcId: Schema_optionalKey(VpcId),
    SubnetMappings: Schema_optionalKey(Schema_Array(SubnetMapping)),
    DeleteProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SubnetChangeProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    FirewallPolicyChangeProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Description: Schema_optionalKey(Description),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    EnabledAnalysisTypes: Schema_optionalKey(Schema_Array(EnabledAnalysisType)),
    TransitGatewayId: Schema_optionalKey(TransitGatewayId),
    AvailabilityZoneMappings: Schema_optionalKey(
      Schema_Array(AvailabilityZoneMapping),
    ),
    AvailabilityZoneChangeProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    NatGatewayMappings: Schema_optionalKey(Schema_Array(NatGatewayMapping)),
    ProxySettings: Schema_optionalKey(ProxySettings),
    NoSourcePreservation: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    VpcEndpoint: Schema_optionalKey(VpcEndpoint),
  }),
);

export type CreateFirewallRequest = typeof CreateFirewallRequest.Type;

export const UpdateProxySettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallArn: Schema_optionalKey(ResourceArn),
    FirewallName: Schema_optionalKey(ResourceName),
    UpdateToken: Schema_optionalKey(UpdateToken),
    ProxySettings: Schema_optionalKey(ProxySettings),
  }),
);

export type UpdateProxySettingsRequest = typeof UpdateProxySettingsRequest.Type;

export const UpdateProxySettingsResponse = UpdateProxySettingsRequest;

export type UpdateProxySettingsResponse =
  typeof UpdateProxySettingsResponse.Type;

export const Firewall = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallName: Schema_optionalKey(ResourceName),
    FirewallArn: Schema_optionalKey(ResourceArn),
    FirewallPolicyArn: ResourceArn,
    VpcId: VpcId,
    SubnetMappings: Schema_Array(SubnetMapping),
    DeleteProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SubnetChangeProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    FirewallPolicyChangeProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Description: Schema_optionalKey(Description),
    FirewallId: ResourceId,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    NumberOfAssociations: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EnabledAnalysisTypes: Schema_optionalKey(Schema_Array(EnabledAnalysisType)),
    TransitGatewayId: Schema_optionalKey(TransitGatewayId),
    TransitGatewayOwnerAccountId: Schema_optionalKey(AWSAccountId),
    AvailabilityZoneMappings: Schema_optionalKey(
      Schema_Array(AvailabilityZoneMapping),
    ),
    AvailabilityZoneChangeProtection: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    NatGatewayMappings: Schema_optionalKey(Schema_Array(NatGatewayMapping)),
    ProxySettings: Schema_optionalKey(ProxySettings),
    NoSourcePreservation: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    VpcEndpoint: Schema_optionalKey(VpcEndpoint),
  }).annotate({ identifier: "Firewall" }),
);

export type Firewall = typeof Firewall.Type;

export const CreateProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Proxy: Schema_optionalKey(Proxy1),
    UpdateToken: Schema_optionalKey(UpdateToken),
  }),
);

export type CreateProxyResponse = typeof CreateProxyResponse.Type;

export const UpdateProxyResponse = CreateProxyResponse;

export type UpdateProxyResponse = typeof UpdateProxyResponse.Type;

export const DescribeProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Proxy: Schema_optionalKey(DescribeProxyResource),
    UpdateToken: Schema_optionalKey(UpdateToken),
  }),
);

export type DescribeProxyResponse = typeof DescribeProxyResponse.Type;

export const CreateContainerAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerAssociationName: ResourceName,
      Description: Schema_optionalKey(Description),
      Type: ContainerMonitoringType,
      ContainerMonitoringConfigurations: Schema_Array(
        ContainerMonitoringConfiguration,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateContainerAssociationRequest =
  typeof CreateContainerAssociationRequest.Type;

export const CreateContainerAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerAssociationName: Schema_optionalKey(ResourceName),
      ContainerAssociationArn: Schema_optionalKey(ResourceArn),
      Description: Schema_optionalKey(Description),
      Type: Schema_optionalKey(ContainerMonitoringType),
      ContainerMonitoringConfigurations: Schema_optionalKey(
        Schema_Array(ContainerMonitoringConfiguration),
      ),
      Status: Schema_optionalKey(ContainerAssociationStatus),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type CreateContainerAssociationResponse =
  typeof CreateContainerAssociationResponse.Type;

export const DescribeContainerAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerAssociationName: Schema_optionalKey(ResourceName),
      ContainerAssociationArn: Schema_optionalKey(ResourceArn),
      Description: Schema_optionalKey(Description),
      Type: Schema_optionalKey(ContainerMonitoringType),
      ContainerMonitoringConfigurations: Schema_optionalKey(
        Schema_Array(ContainerMonitoringConfiguration),
      ),
      Status: Schema_optionalKey(ContainerAssociationStatus),
      ResolvedCidrCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
  );

export type DescribeContainerAssociationResponse =
  typeof DescribeContainerAssociationResponse.Type;

export const UpdateContainerAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContainerAssociationName: Schema_optionalKey(ResourceName),
      ContainerAssociationArn: Schema_optionalKey(ResourceArn),
      Description: Schema_optionalKey(Description),
      Type: ContainerMonitoringType,
      ContainerMonitoringConfigurations: Schema_Array(
        ContainerMonitoringConfiguration,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      UpdateToken: UpdateToken,
    }),
  );

export type UpdateContainerAssociationRequest =
  typeof UpdateContainerAssociationRequest.Type;

export const UpdateContainerAssociationResponse =
  CreateContainerAssociationResponse;

export type UpdateContainerAssociationResponse =
  typeof UpdateContainerAssociationResponse.Type;

export const CreateFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyResponse: FirewallPolicyResponse,
    }),
);

export type CreateFirewallPolicyResponse =
  typeof CreateFirewallPolicyResponse.Type;

export const DeleteFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallPolicyResponse: FirewallPolicyResponse,
    }),
);

export type DeleteFirewallPolicyResponse =
  typeof DeleteFirewallPolicyResponse.Type;

export const UpdateFirewallPolicyResponse = CreateFirewallPolicyResponse;

export type UpdateFirewallPolicyResponse =
  typeof UpdateFirewallPolicyResponse.Type;

export const CreateRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateToken: UpdateToken,
    RuleGroupResponse: RuleGroupResponse,
  }),
);

export type CreateRuleGroupResponse = typeof CreateRuleGroupResponse.Type;

export const DeleteRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupResponse: RuleGroupResponse,
  }),
);

export type DeleteRuleGroupResponse = typeof DeleteRuleGroupResponse.Type;

export const UpdateRuleGroupResponse = CreateRuleGroupResponse;

export type UpdateRuleGroupResponse = typeof UpdateRuleGroupResponse.Type;

export const ListFlowOperationResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      AvailabilityZone: Schema_optionalKey(Schema_String),
      AvailabilityZoneId: Schema_optionalKey(Schema_String),
      VpcEndpointAssociationArn: Schema_optionalKey(ResourceArn),
      VpcEndpointId: Schema_optionalKey(VpcEndpointId),
      FlowOperationId: Schema_optionalKey(FlowOperationId),
      FlowOperationStatus: Schema_optionalKey(FlowOperationStatus),
      StatusMessage: Schema_optionalKey(StatusReason),
      FlowRequestTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Flows: Schema_optionalKey(Schema_Array(Flow)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListFlowOperationResultsResponse =
  typeof ListFlowOperationResultsResponse.Type;

export const StartFlowCaptureRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallArn: ResourceArn,
    AvailabilityZone: Schema_optionalKey(Schema_String),
    AvailabilityZoneId: Schema_optionalKey(Schema_String),
    VpcEndpointAssociationArn: Schema_optionalKey(ResourceArn),
    VpcEndpointId: Schema_optionalKey(VpcEndpointId),
    MinimumFlowAgeInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    FlowFilters: Schema_Array(FlowFilter),
  }),
);

export type StartFlowCaptureRequest = typeof StartFlowCaptureRequest.Type;

export const StartFlowFlushRequest = StartFlowCaptureRequest;

export type StartFlowFlushRequest = typeof StartFlowFlushRequest.Type;

export const FlowOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinimumFlowAgeInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    FlowFilters: Schema_optionalKey(Schema_Array(FlowFilter)),
  }).annotate({ identifier: "FlowOperation" }),
);

export type FlowOperation = typeof FlowOperation.Type;

export const ServerCertificateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerCertificates: Schema_optionalKey(Schema_Array(ServerCertificate)),
      Scopes: Schema_optionalKey(Schema_Array(ServerCertificateScope)),
      CertificateAuthorityArn: Schema_optionalKey(ResourceArn),
      CheckCertificateRevocationStatus: Schema_optionalKey(
        CheckCertificateRevocationStatusActions,
      ),
    }).annotate({ identifier: "ServerCertificateConfiguration" }),
);

export type ServerCertificateConfiguration =
  typeof ServerCertificateConfiguration.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogDestinationConfigs: Schema_Array(LogDestinationConfig),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const AssociationSyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AZSyncState).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AssociationSyncState",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssociationSyncState = typeof AssociationSyncState.Type;

export const CapacityUsageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CIDRs: Schema_optionalKey(CIDRSummary),
  }).annotate({ identifier: "CapacityUsageSummary" }),
);

export type CapacityUsageSummary = typeof CapacityUsageSummary.Type;

export const PolicyVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleVariables: Schema_optionalKey(IPSets),
  }).annotate({ identifier: "PolicyVariables" }),
);

export type PolicyVariables = typeof PolicyVariables.Type;

export const RuleVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSets: Schema_optionalKey(IPSets),
    PortSets: Schema_optionalKey(PortSets),
  }).annotate({ identifier: "RuleVariables" }),
);

export type RuleVariables = typeof RuleVariables.Type;

export const SyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attachment: Schema_optionalKey(Attachment),
    Config: Schema_optionalKey(SyncStateConfig),
    NatGatewayAttachments: Schema_optionalKey(
      Schema_Array(NatGatewayAttachment),
    ),
  }).annotate({ identifier: "SyncState" }),
);

export type SyncState = typeof SyncState.Type;

export const ActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PublishMetricAction: Schema_optionalKey(PublishMetricAction),
  }).annotate({ identifier: "ActionDefinition" }),
);

export type ActionDefinition = typeof ActionDefinition.Type;

export const RuleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MatchAttributes: MatchAttributes,
    Actions: Schema_Array(Schema_String),
  }).annotate({ identifier: "RuleDefinition" }),
);

export type RuleDefinition = typeof RuleDefinition.Type;

export const CreateProxyRuleGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProxyRuleGroup: Schema_optionalKey(ProxyRuleGroup),
      UpdateToken: Schema_optionalKey(UpdateToken),
    }),
);

export type CreateProxyRuleGroupResponse =
  typeof CreateProxyRuleGroupResponse.Type;

export const CreateProxyRulesResponse = CreateProxyRuleGroupResponse;

export type CreateProxyRulesResponse = typeof CreateProxyRulesResponse.Type;

export const DeleteProxyRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyRuleGroup: Schema_optionalKey(ProxyRuleGroup),
  }),
);

export type DeleteProxyRulesResponse = typeof DeleteProxyRulesResponse.Type;

export const DescribeProxyRuleGroupResponse = CreateProxyRuleGroupResponse;

export type DescribeProxyRuleGroupResponse =
  typeof DescribeProxyRuleGroupResponse.Type;

export const DescribeFlowOperationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      AvailabilityZone: Schema_optionalKey(Schema_String),
      AvailabilityZoneId: Schema_optionalKey(Schema_String),
      VpcEndpointAssociationArn: Schema_optionalKey(ResourceArn),
      VpcEndpointId: Schema_optionalKey(VpcEndpointId),
      FlowOperationId: Schema_optionalKey(FlowOperationId),
      FlowOperationType: Schema_optionalKey(FlowOperationType),
      FlowOperationStatus: Schema_optionalKey(FlowOperationStatus),
      StatusMessage: Schema_optionalKey(StatusReason),
      FlowRequestTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FlowOperation: Schema_optionalKey(FlowOperation),
    }),
);

export type DescribeFlowOperationResponse =
  typeof DescribeFlowOperationResponse.Type;

export const TLSInspectionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerCertificateConfigurations: Schema_optionalKey(
      Schema_Array(ServerCertificateConfiguration),
    ),
  }).annotate({ identifier: "TLSInspectionConfiguration" }),
);

export type TLSInspectionConfiguration = typeof TLSInspectionConfiguration.Type;

export const DescribeLoggingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      LoggingConfiguration: Schema_optionalKey(LoggingConfiguration),
      EnableMonitoringDashboard: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type DescribeLoggingConfigurationResponse =
  typeof DescribeLoggingConfigurationResponse.Type;

export const UpdateLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallArn: Schema_optionalKey(ResourceArn),
      FirewallName: Schema_optionalKey(ResourceName),
      LoggingConfiguration: Schema_optionalKey(LoggingConfiguration),
      EnableMonitoringDashboard: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateLoggingConfigurationRequest =
  typeof UpdateLoggingConfigurationRequest.Type;

export const UpdateLoggingConfigurationResponse =
  UpdateLoggingConfigurationRequest;

export type UpdateLoggingConfigurationResponse =
  typeof UpdateLoggingConfigurationResponse.Type;

export const VpcEndpointAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: FirewallStatusValue,
      AssociationSyncState: Schema_optionalKey(AssociationSyncState),
    }).annotate({ identifier: "VpcEndpointAssociationStatus" }),
);

export type VpcEndpointAssociationStatus =
  typeof VpcEndpointAssociationStatus.Type;

export const SyncStates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SyncState).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SyncStates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SyncStates = typeof SyncStates.Type;

export const CustomAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionName: ActionName,
    ActionDefinition: ActionDefinition,
  }).annotate({ identifier: "CustomAction" }),
);

export type CustomAction = typeof CustomAction.Type;

export const StatelessRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleDefinition: RuleDefinition,
    Priority: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "StatelessRule" }),
);

export type StatelessRule = typeof StatelessRule.Type;

export const CreateTLSInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TLSInspectionConfigurationName: ResourceName,
      TLSInspectionConfiguration: TLSInspectionConfiguration,
      Description: Schema_optionalKey(Description),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
  );

export type CreateTLSInspectionConfigurationRequest =
  typeof CreateTLSInspectionConfigurationRequest.Type;

export const DescribeTLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UpdateToken: UpdateToken,
      TLSInspectionConfiguration: Schema_optionalKey(
        TLSInspectionConfiguration,
      ),
      TLSInspectionConfigurationResponse: TLSInspectionConfigurationResponse,
    }),
  );

export type DescribeTLSInspectionConfigurationResponse =
  typeof DescribeTLSInspectionConfigurationResponse.Type;

export const UpdateTLSInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TLSInspectionConfigurationArn: Schema_optionalKey(ResourceArn),
      TLSInspectionConfigurationName: Schema_optionalKey(ResourceName),
      TLSInspectionConfiguration: TLSInspectionConfiguration,
      Description: Schema_optionalKey(Description),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
      UpdateToken: UpdateToken,
    }),
  );

export type UpdateTLSInspectionConfigurationRequest =
  typeof UpdateTLSInspectionConfigurationRequest.Type;

export const CreateVpcEndpointAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcEndpointAssociation: Schema_optionalKey(VpcEndpointAssociation),
      VpcEndpointAssociationStatus: Schema_optionalKey(
        VpcEndpointAssociationStatus,
      ),
    }),
  );

export type CreateVpcEndpointAssociationResponse =
  typeof CreateVpcEndpointAssociationResponse.Type;

export const DeleteVpcEndpointAssociationResponse =
  CreateVpcEndpointAssociationResponse;

export type DeleteVpcEndpointAssociationResponse =
  typeof DeleteVpcEndpointAssociationResponse.Type;

export const DescribeVpcEndpointAssociationResponse =
  CreateVpcEndpointAssociationResponse;

export type DescribeVpcEndpointAssociationResponse =
  typeof DescribeVpcEndpointAssociationResponse.Type;

export const FirewallStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: FirewallStatusValue,
    ConfigurationSyncStateSummary: ConfigurationSyncState,
    SyncStates: Schema_optionalKey(SyncStates),
    CapacityUsageSummary: Schema_optionalKey(CapacityUsageSummary),
    TransitGatewayAttachmentSyncState: Schema_optionalKey(
      TransitGatewayAttachmentSyncState,
    ),
  }).annotate({ identifier: "FirewallStatus" }),
);

export type FirewallStatus = typeof FirewallStatus.Type;

export const FirewallPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatelessRuleGroupReferences: Schema_optionalKey(
      Schema_Array(StatelessRuleGroupReference),
    ),
    StatelessDefaultActions: Schema_Array(Schema_String),
    StatelessFragmentDefaultActions: Schema_Array(Schema_String),
    StatelessCustomActions: Schema_optionalKey(Schema_Array(CustomAction)),
    StatefulRuleGroupReferences: Schema_optionalKey(
      Schema_Array(StatefulRuleGroupReference),
    ),
    StatefulDefaultActions: Schema_optionalKey(Schema_Array(Schema_String)),
    StatefulEngineOptions: Schema_optionalKey(StatefulEngineOptions),
    TLSInspectionConfigurationArn: Schema_optionalKey(ResourceArn),
    PolicyVariables: Schema_optionalKey(PolicyVariables),
    EnableTLSSessionHolding: Schema_optionalKey(Schema_Boolean),
    Route53ResolvedIPValidation: Schema_optionalKey(
      Route53ResolvedIPValidation,
    ),
  }).annotate({ identifier: "FirewallPolicy" }),
);

export type FirewallPolicy = typeof FirewallPolicy.Type;

export const StatelessRulesAndCustomActions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StatelessRules: Schema_Array(StatelessRule),
      CustomActions: Schema_optionalKey(Schema_Array(CustomAction)),
    }).annotate({ identifier: "StatelessRulesAndCustomActions" }),
);

export type StatelessRulesAndCustomActions =
  typeof StatelessRulesAndCustomActions.Type;

export const CreateFirewallResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Firewall: Schema_optionalKey(Firewall),
    FirewallStatus: Schema_optionalKey(FirewallStatus),
  }),
);

export type CreateFirewallResponse = typeof CreateFirewallResponse.Type;

export const DeleteFirewallResponse = CreateFirewallResponse;

export type DeleteFirewallResponse = typeof DeleteFirewallResponse.Type;

export const DescribeFirewallResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateToken: Schema_optionalKey(UpdateToken),
    Firewall: Schema_optionalKey(Firewall),
    FirewallStatus: Schema_optionalKey(FirewallStatus),
  }),
);

export type DescribeFirewallResponse = typeof DescribeFirewallResponse.Type;

export const CreateFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FirewallPolicyName: ResourceName,
      FirewallPolicy: FirewallPolicy,
      Description: Schema_optionalKey(Description),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
);

export type CreateFirewallPolicyRequest =
  typeof CreateFirewallPolicyRequest.Type;

export const DescribeFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyResponse: FirewallPolicyResponse,
      FirewallPolicy: Schema_optionalKey(FirewallPolicy),
    }),
);

export type DescribeFirewallPolicyResponse =
  typeof DescribeFirewallPolicyResponse.Type;

export const UpdateFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyArn: Schema_optionalKey(ResourceArn),
      FirewallPolicyName: Schema_optionalKey(ResourceName),
      FirewallPolicy: FirewallPolicy,
      Description: Schema_optionalKey(Description),
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
);

export type UpdateFirewallPolicyRequest =
  typeof UpdateFirewallPolicyRequest.Type;

export const RulesSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RulesString: Schema_optionalKey(RulesString),
    RulesSourceList: Schema_optionalKey(RulesSourceList),
    StatefulRules: Schema_optionalKey(Schema_Array(StatefulRule)),
    StatelessRulesAndCustomActions: Schema_optionalKey(
      StatelessRulesAndCustomActions,
    ),
  }).annotate({ identifier: "RulesSource" }),
);

export type RulesSource = typeof RulesSource.Type;

export const RuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleVariables: Schema_optionalKey(RuleVariables),
    ReferenceSets: Schema_optionalKey(ReferenceSets),
    RulesSource: RulesSource,
    StatefulRuleOptions: Schema_optionalKey(StatefulRuleOptions),
  }).annotate({ identifier: "RuleGroup" }),
);

export type RuleGroup = typeof RuleGroup.Type;

export const CreateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupName: ResourceName,
    RuleGroup: Schema_optionalKey(RuleGroup),
    Rules: Schema_optionalKey(RulesString),
    Type: RuleGroupType,
    Description: Schema_optionalKey(Description),
    Capacity: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    SourceMetadata: Schema_optionalKey(SourceMetadata),
    AnalyzeRuleGroup: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SummaryConfiguration: Schema_optionalKey(SummaryConfiguration),
  }),
);

export type CreateRuleGroupRequest = typeof CreateRuleGroupRequest.Type;

export const DescribeRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateToken: UpdateToken,
    RuleGroup: Schema_optionalKey(RuleGroup),
    RuleGroupResponse: RuleGroupResponse,
  }),
);

export type DescribeRuleGroupResponse = typeof DescribeRuleGroupResponse.Type;

export const UpdateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateToken: UpdateToken,
    RuleGroupArn: Schema_optionalKey(ResourceArn),
    RuleGroupName: Schema_optionalKey(ResourceName),
    RuleGroup: Schema_optionalKey(RuleGroup),
    Rules: Schema_optionalKey(RulesString),
    Type: Schema_optionalKey(RuleGroupType),
    Description: Schema_optionalKey(Description),
    DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    SourceMetadata: Schema_optionalKey(SourceMetadata),
    AnalyzeRuleGroup: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SummaryConfiguration: Schema_optionalKey(SummaryConfiguration),
  }),
);

export type UpdateRuleGroupRequest = typeof UpdateRuleGroupRequest.Type;
