// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^tgw-attach-[0-9a-z]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[0-9a-f]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^tgw-[0-9a-z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9- ]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-f]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z:\\/+=]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9.-]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-\\d+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rslvr-frg-[0-9a-f]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_.-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z.\\-_@\\/]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-fA-F\\d:\\.]+($|\\/\\d{1,3}))$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]+|::(ffff(:0{1,4})?:)?((25[0-5]|(2[0-4]|1?\\d)?\\d)\\.){3}(25[0-5]|(2[0-4]|1?\\d)?\\d)|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1?\\d)?\\d)\\.){3}(25[0-5]|(2[0-4]|1?\\d)?\\d))(\\/(12[0-8]|1[01]\\d|[1-9]?\\d))?$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(25[0-5]|2[0-4]\\d|[01]?\\d\\d?)(\\/([0-9]|[12]\\d|3[0-2]))?$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_ ]+$", "u")),
);

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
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
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "TransitGatewayAttachmentId" }),
  ),
);

export type TransitGatewayAttachmentId = typeof TransitGatewayAttachmentId.Type;

export const TransitGatewayAttachmentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CREATING"),
      Literal("DELETING"),
      Literal("DELETED"),
      Literal("FAILED"),
      Literal("ERROR"),
      Literal("READY"),
      Literal("PENDING_ACCEPTANCE"),
      Literal("REJECTING"),
      Literal("REJECTED"),
    ]).annotate({ identifier: "TransitGatewayAttachmentStatus" }),
);

export type TransitGatewayAttachmentStatus =
  typeof TransitGatewayAttachmentStatus.Type;

export const UpdateToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "UpdateToken" }),
  ),
);

export type UpdateToken = typeof UpdateToken.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const FirewallType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FIREWALL"), Literal("IGW_FIREWALL")]).annotate({
    identifier: "FirewallType",
  }),
);

export type FirewallType = typeof FirewallType.Type;

export const NatGatewayCreateMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetId: Schema_String,
    AllocationIds: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(32)),
    ),
    PrivateIps: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(32)),
    ),
  }).annotate({ identifier: "NatGatewayCreateMapping" }),
);

export type NatGatewayCreateMapping = typeof NatGatewayCreateMapping.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_5.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ContainerMonitoringType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ECS"), Literal("EKS")]).annotate({
    identifier: "ContainerMonitoringType",
  }),
);

export type ContainerMonitoringType = typeof ContainerMonitoringType.Type;

export const ContainerAssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "ContainerAssociationStatus" }),
);

export type ContainerAssociationStatus = typeof ContainerAssociationStatus.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "VpcId" }),
  ),
);

export type VpcId = typeof VpcId.Type;

export const EnabledAnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TLS_SNI"), Literal("HTTP_HOST")]).annotate({
    identifier: "EnabledAnalysisType",
  }),
);

export type EnabledAnalysisType = typeof EnabledAnalysisType.Type;

export const TransitGatewayId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TransitGatewayId" }),
  ),
);

export type TransitGatewayId = typeof TransitGatewayId.Type;

export const TransparentFilteringNatScope = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("NAT_ALL"), Literal("NAT_NONE")]).annotate({
      identifier: "TransparentFilteringNatScope",
    }),
);

export type TransparentFilteringNatScope =
  typeof TransparentFilteringNatScope.Type;

export const RulesString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2000000).annotate({ identifier: "RulesString" }),
  ),
);

export type RulesString = typeof RulesString.Type;

export const RuleGroupType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STATELESS"),
    Literal("STATEFUL"),
    Literal("STATEFUL_DOMAIN"),
    Literal("FIREWALL"),
    Literal("IPS"),
  ]).annotate({ identifier: "RuleGroupType" }),
);

export type RuleGroupType = typeof RuleGroupType.Type;

export const NatGatewayId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "NatGatewayId" })),
);

export type NatGatewayId = typeof NatGatewayId.Type;

export const FirewallStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONING"),
    Literal("DELETING"),
    Literal("READY"),
    Literal("FAILED"),
    Literal("STANDBY"),
  ]).annotate({ identifier: "FirewallStatusValue" }),
);

export type FirewallStatusValue = typeof FirewallStatusValue.Type;

export const RuleOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FIREWALL_RULES"), Literal("RULES_STRING")]).annotate({
    identifier: "RuleOutputFormat",
  }),
);

export type RuleOutputFormat = typeof RuleOutputFormat.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof VpcEndpointId.Type;

export const FlowOperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_2.annotate({ identifier: "FlowOperationId" }),
  ),
);

export type FlowOperationId = typeof FlowOperationId.Type;

export const FlowOperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FLOW_FLUSH"), Literal("FLOW_CAPTURE")]).annotate({
    identifier: "FlowOperationType",
  }),
);

export type FlowOperationType = typeof FlowOperationType.Type;

export const FlowOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETED"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("COMPLETED_WITH_ERRORS"),
  ]).annotate({ identifier: "FlowOperationStatus" }),
);

export type FlowOperationStatus = typeof FlowOperationStatus.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "StatusReason" }),
  ),
);

export type StatusReason = typeof StatusReason.Type;

export const PolicyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(395000),
    schemaPattern_10.annotate({ identifier: "PolicyString" }),
  ),
);

export type PolicyString = typeof PolicyString.Type;

export const AzSubnet = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "AzSubnet" }),
  ),
);

export type AzSubnet = typeof AzSubnet.Type;

export const AnalysisReportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "AnalysisReportId" }),
  ),
);

export type AnalysisReportId = typeof AnalysisReportId.Type;

export const AnalysisReportNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "AnalysisReportNextToken" }),
  ),
);

export type AnalysisReportNextToken = typeof AnalysisReportNextToken.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_13.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ResourceManagedStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MANAGED"), Literal("ACCOUNT")]).annotate({
    identifier: "ResourceManagedStatus",
  }),
);

export type ResourceManagedStatus = typeof ResourceManagedStatus.Type;

export const ResourceManagedType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS_MANAGED_THREAT_SIGNATURES"),
    Literal("AWS_MANAGED_DOMAIN_LISTS"),
    Literal("ACTIVE_THREAT_DEFENSE"),
    Literal("PARTNER_MANAGED"),
  ]).annotate({ identifier: "ResourceManagedType" }),
);

export type ResourceManagedType = typeof ResourceManagedType.Type;

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NOT_SUBSCRIBED"), Literal("SUBSCRIBED")]).annotate({
    identifier: "SubscriptionStatus",
  }),
);

export type SubscriptionStatus = typeof SubscriptionStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const AvailabilityZoneMappingString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_12.annotate({
        identifier: "AvailabilityZoneMappingString",
      }),
    ),
);

export type AvailabilityZoneMappingString =
  typeof AvailabilityZoneMappingString.Type;

export const IPAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DUALSTACK"), Literal("IPV4"), Literal("IPV6")]).annotate({
    identifier: "IPAddressType",
  }),
);

export type IPAddressType = typeof IPAddressType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const KeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "KeyId" }),
  ),
);

export type KeyId = typeof KeyId.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOMER_KMS"), Literal("AWS_OWNED_KMS_KEY")]).annotate({
    identifier: "EncryptionType",
  }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const EnforcementMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("POLICY_CONTROLLED").annotate({ identifier: "EnforcementMode" }),
);

export type EnforcementMode = typeof EnforcementMode.Type;

export const ProxyDomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_14.annotate({ identifier: "ProxyDomainName" }),
  ),
);

export type ProxyDomainName = typeof ProxyDomainName.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_2.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_15.annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof AWSAccountId.Type;

export const ConfigurationSyncState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("IN_SYNC"),
    Literal("CAPACITY_CONSTRAINED"),
  ]).annotate({ identifier: "ConfigurationSyncState" }),
);

export type ConfigurationSyncState = typeof ConfigurationSyncState.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("DELETING"),
    Literal("ERROR"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const ResourceStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "ResourceStatusMessage" }),
  ),
);

export type ResourceStatusMessage = typeof ResourceStatusMessage.Type;

export const PolicyMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENFORCE"), Literal("MONITOR")]).annotate({
    identifier: "PolicyMode",
  }),
);

export type PolicyMode = typeof PolicyMode.Type;

export const PolicyDefaultAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DROP"),
    Literal("ACCEPT"),
    Literal("REJECT"),
    Literal("ALERT"),
  ]).annotate({ identifier: "PolicyDefaultAction" }),
);

export type PolicyDefaultAction = typeof PolicyDefaultAction.Type;

export const SummaryRuleOption = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SID"), Literal("MSG"), Literal("METADATA")]).annotate({
    identifier: "SummaryRuleOption",
  }),
);

export type SummaryRuleOption = typeof SummaryRuleOption.Type;

export const ProxyState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ATTACHING"),
    Literal("ATTACHED"),
    Literal("DETACHING"),
    Literal("DETACHED"),
    Literal("ATTACH_FAILED"),
    Literal("DETACH_FAILED"),
  ]).annotate({ identifier: "ProxyState" }),
);

export type ProxyState = typeof ProxyState.Type;

export const ProxyModifyState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MODIFYING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ProxyModifyState" }),
);

export type ProxyModifyState = typeof ProxyModifyState.Type;

export const RuleOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEFAULT_ACTION_ORDER"), Literal("STRICT_ORDER")]).annotate({
    identifier: "RuleOrder",
  }),
);

export type RuleOrder = typeof RuleOrder.Type;

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SID: optionalKey(Schema_String),
    Msg: optionalKey(Schema_String),
    Metadata: optionalKey(Schema_String),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = typeof RuleSummary.Type;

export const Hits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "Hits" }),
);

export type Hits = typeof Hits.Type;

export const UniqueSources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "UniqueSources" }),
);

export type UniqueSources = typeof UniqueSources.Type;

export const Port = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "Port" }),
  ),
);

export type Port = typeof Port.Type;

export const ProtocolString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(12),
    schemaPattern_5.annotate({ identifier: "ProtocolString" }),
  ),
);

export type ProtocolString = typeof ProtocolString.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_16.annotate({ identifier: "Region" })),
);

export type Region = typeof Region.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SecurityGroup"),
    Literal("VPC"),
    Literal("Subnet"),
    Literal("TGWAttachment"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ContextType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ResourceId"),
    Literal("SegmentId"),
    Literal("Subnet"),
    Literal("Attachment"),
  ]).annotate({ identifier: "ContextType" }),
);

export type ContextType = typeof ContextType.Type;

export const ContainerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ContainerAttributeKey" }),
  ),
);

export type ContainerAttributeKey = typeof ContainerAttributeKey.Type;

export const ContainerAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ContainerAttributeValue" }),
  ),
);

export type ContainerAttributeValue = typeof ContainerAttributeValue.Type;

export const ListenerPropertyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HTTP"), Literal("HTTPS")]).annotate({
    identifier: "ListenerPropertyType",
  }),
);

export type ListenerPropertyType = typeof ListenerPropertyType.Type;

export const ContextStoreSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SYNCING"),
    Literal("PARTIALLY_RESOLVED"),
    Literal("FULLY_RESOLVED"),
    Literal("SYNC_FAILED"),
    Literal("UNRESOLVED"),
  ]).annotate({ identifier: "ContextStoreSyncStatus" }),
);

export type ContextStoreSyncStatus = typeof ContextStoreSyncStatus.Type;

export const ActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_17.annotate({ identifier: "ActionName" }),
  ),
);

export type ActionName = typeof ActionName.Type;

export const StreamExceptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DROP"), Literal("CONTINUE"), Literal("REJECT")]).annotate({
    identifier: "StreamExceptionPolicy",
  }),
);

export type StreamExceptionPolicy = typeof StreamExceptionPolicy.Type;

export const FlowTimeouts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TcpIdleTimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "FlowTimeouts" }),
);

export type FlowTimeouts = typeof FlowTimeouts.Type;

export const Route53ResolvedIPValidationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("REJECT"), Literal("DROP"), Literal("ALERT")]).annotate({
      identifier: "Route53ResolvedIPValidationAction",
    }),
  );

export type Route53ResolvedIPValidationAction =
  typeof Route53ResolvedIPValidationAction.Type;

export const DNSFirewallRuleGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "DNSFirewallRuleGroupId" }),
  ),
);

export type DNSFirewallRuleGroupId = typeof DNSFirewallRuleGroupId.Type;

export const DNSExpiryExceptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REJECT"), Literal("DROP"), Literal("CONTINUE")]).annotate({
    identifier: "DNSExpiryExceptionPolicy",
  }),
);

export type DNSExpiryExceptionPolicy = typeof DNSExpiryExceptionPolicy.Type;

export const FirewallPolicyErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DNS_FIREWALL_RULE_GROUP_UNAVAILABLE"),
    Literal("ROUTE53_RESOLVED_IP_VALIDATION_MISSING"),
  ]).annotate({ identifier: "FirewallPolicyErrorCode" }),
);

export type FirewallPolicyErrorCode = typeof FirewallPolicyErrorCode.Type;

export const FirewallPolicyErrorResourceId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_20.annotate({
        identifier: "FirewallPolicyErrorResourceId",
      }),
    ),
);

export type FirewallPolicyErrorResourceId =
  typeof FirewallPolicyErrorResourceId.Type;

export const StreamExceptionPolicyV2 = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DROP"), Literal("REJECT")]).annotate({
    identifier: "StreamExceptionPolicyV2",
  }),
);

export type StreamExceptionPolicyV2 = typeof StreamExceptionPolicyV2.Type;

export const IdentifiedType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STATELESS_RULE_FORWARDING_ASYMMETRICALLY"),
    Literal("STATELESS_RULE_CONTAINS_TCP_FLAGS"),
  ]).annotate({ identifier: "IdentifiedType" }),
);

export type IdentifiedType = typeof IdentifiedType.Type;

export const DecryptionAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DECRYPT"), Literal("BYPASS")]).annotate({
    identifier: "DecryptionAction",
  }),
);

export type DecryptionAction = typeof DecryptionAction.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALERT"), Literal("FLOW"), Literal("TLS")]).annotate({
    identifier: "LogType",
  }),
);

export type LogType = typeof LogType.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("S3"),
    Literal("CloudWatchLogs"),
    Literal("KinesisDataFirehose"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const TlsInterceptMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "TlsInterceptMode",
  }),
);

export type TlsInterceptMode = typeof TlsInterceptMode.Type;

export const AddressDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_22.annotate({ identifier: "AddressDefinition" }),
  ),
);

export type AddressDefinition = typeof AddressDefinition.Type;

export const OverrideAction = /* @__PURE__ */ initializeSchema(() =>
  Literal("DROP_TO_ALERT").annotate({ identifier: "OverrideAction" }),
);

export type OverrideAction = typeof OverrideAction.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TLS_SNI"),
    Literal("HTTP_HOST"),
    Literal("AWS_ROUTE_53_RESOLVED_DOMAIN"),
  ]).annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const GeneratedRulesType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALLOWLIST"),
    Literal("DENYLIST"),
    Literal("REJECTLIST"),
    Literal("ALERTLIST"),
  ]).annotate({ identifier: "GeneratedRulesType" }),
);

export type GeneratedRulesType = typeof GeneratedRulesType.Type;

export const StatefulAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASS"),
    Literal("DROP"),
    Literal("ALERT"),
    Literal("REJECT"),
  ]).annotate({ identifier: "StatefulAction" }),
);

export type StatefulAction = typeof StatefulAction.Type;

export const FirewallRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCEPT"),
    Literal("DROP"),
    Literal("REJECT"),
    Literal("REJECT_DST"),
    Literal("REJECT_BOTH"),
  ]).annotate({ identifier: "FirewallRuleAction" }),
);

export type FirewallRuleAction = typeof FirewallRuleAction.Type;

export const ActionScope = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FLOW"),
    Literal("TX"),
    Literal("HOOK"),
    Literal("PACKET"),
  ]).annotate({ identifier: "ActionScope" }),
);

export type ActionScope = typeof ActionScope.Type;

export const HookKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TCP_ALL"),
    Literal("TCP_FLOW_START"),
    Literal("TCP_PRE_FLOW"),
    Literal("TCP_PRE_STREAM"),
    Literal("SCTP_ALL"),
    Literal("SCTP_FLOW_START"),
    Literal("SCTP_PRE_FLOW"),
    Literal("SCTP_PRE_STREAM"),
    Literal("IPV6_ALL"),
    Literal("IPV6_FLOW_START"),
    Literal("IPV6_PRE_FLOW"),
    Literal("IPV6_PRE_STREAM"),
    Literal("ICMPV6_ALL"),
    Literal("ICMPV6_FLOW_START"),
    Literal("ICMPV6_PRE_FLOW"),
    Literal("ICMPV6_PRE_STREAM"),
    Literal("UDP_ALL"),
    Literal("UDP_FLOW_START"),
    Literal("UDP_PRE_FLOW"),
    Literal("UDP_PRE_STREAM"),
    Literal("ICMP_ALL"),
    Literal("ICMP_FLOW_START"),
    Literal("ICMP_PRE_FLOW"),
    Literal("ICMP_PRE_STREAM"),
    Literal("ICMPV4_ALL"),
    Literal("ICMPV4_FLOW_START"),
    Literal("ICMPV4_PRE_FLOW"),
    Literal("ICMPV4_PRE_STREAM"),
    Literal("IP_ALL"),
    Literal("IP_FLOW_START"),
    Literal("IP_PRE_FLOW"),
    Literal("IP_PRE_STREAM"),
    Literal("IPV4_ALL"),
    Literal("IPV4_FLOW_START"),
    Literal("IPV4_PRE_FLOW"),
    Literal("IPV4_PRE_STREAM"),
    Literal("TLS_CLIENT_STARTED"),
    Literal("TLS_CLIENT_HELLO"),
    Literal("TLS_CLIENT_CERT"),
    Literal("TLS_CLIENT_DATA"),
    Literal("TLS_CLIENT_FINISHED"),
    Literal("TLS_SERVER_STARTED"),
    Literal("TLS_SERVER_HELLO"),
    Literal("TLS_SERVER_CERT"),
    Literal("TLS_SERVER_DATA"),
    Literal("TLS_SERVER_FINISHED"),
    Literal("HTTP1_REQUEST_STARTED"),
    Literal("HTTP1_REQUEST_LINE"),
    Literal("HTTP1_REQUEST_HEADERS"),
    Literal("HTTP1_REQUEST_BODY"),
    Literal("HTTP1_REQUEST_TRAILER"),
    Literal("HTTP1_REQUEST_COMPLETE"),
    Literal("HTTP1_RESPONSE_STARTED"),
    Literal("HTTP1_RESPONSE_LINE"),
    Literal("HTTP1_RESPONSE_HEADERS"),
    Literal("HTTP1_RESPONSE_BODY"),
    Literal("HTTP1_RESPONSE_TRAILER"),
    Literal("HTTP1_RESPONSE_COMPLETE"),
    Literal("HTTP2_STREAM_REQUEST_STARTED"),
    Literal("HTTP2_STREAM_REQUEST_HEADERS"),
    Literal("HTTP2_STREAM_REQUEST_DATA"),
    Literal("HTTP2_STREAM_REQUEST_CLOSED"),
    Literal("HTTP2_STREAM_REQUEST_COMPLETE"),
    Literal("HTTP2_STREAM_RESPONSE_STARTED"),
    Literal("HTTP2_STREAM_RESPONSE_HEADERS"),
    Literal("HTTP2_STREAM_RESPONSE_DATA"),
    Literal("HTTP2_STREAM_RESPONSE_CLOSED"),
    Literal("HTTP2_STREAM_RESPONSE_COMPLETE"),
    Literal("HTTP2_GLOBAL_REQUEST_STARTED"),
    Literal("HTTP2_GLOBAL_REQUEST_COMPLETE"),
    Literal("HTTP2_GLOBAL_RESPONSE_STARTED"),
    Literal("HTTP2_GLOBAL_RESPONSE_COMPLETE"),
    Literal("DOH2_STREAM_REQUEST_STARTED"),
    Literal("DOH2_STREAM_REQUEST_HEADERS"),
    Literal("DOH2_STREAM_REQUEST_DATA"),
    Literal("DOH2_STREAM_REQUEST_CLOSED"),
    Literal("DOH2_STREAM_REQUEST_COMPLETE"),
    Literal("DOH2_STREAM_RESPONSE_STARTED"),
    Literal("DOH2_STREAM_RESPONSE_HEADERS"),
    Literal("DOH2_STREAM_RESPONSE_DATA"),
    Literal("DOH2_STREAM_RESPONSE_CLOSED"),
    Literal("DOH2_STREAM_RESPONSE_COMPLETE"),
    Literal("DOH2_GLOBAL_REQUEST_STARTED"),
    Literal("DOH2_GLOBAL_REQUEST_COMPLETE"),
    Literal("DOH2_GLOBAL_RESPONSE_STARTED"),
    Literal("DOH2_GLOBAL_RESPONSE_COMPLETE"),
    Literal("DNS_REQUEST_STARTED"),
    Literal("DNS_REQUEST_COMPLETE"),
    Literal("DNS_RESPONSE_STARTED"),
    Literal("DNS_RESPONSE_COMPLETE"),
    Literal("SMTP_REQUEST_STARTED"),
    Literal("SMTP_REQUEST_DATA"),
    Literal("SMTP_REQUEST_COMPLETE"),
    Literal("SMTP_RESPONSE_STARTED"),
    Literal("SMTP_RESPONSE_DATA"),
    Literal("SMTP_RESPONSE_COMPLETE"),
    Literal("FTP_REQUEST_STARTED"),
    Literal("FTP_REQUEST_COMPLETE"),
    Literal("FTP_RESPONSE_STARTED"),
    Literal("FTP_RESPONSE_COMPLETE"),
    Literal("FTP_DATA_REQUEST_STARTED"),
    Literal("FTP_DATA_REQUEST_COMPLETE"),
    Literal("FTP_DATA_RESPONSE_STARTED"),
    Literal("FTP_DATA_RESPONSE_COMPLETE"),
    Literal("SMB_REQUEST_STARTED"),
    Literal("SMB_REQUEST_COMPLETE"),
    Literal("SMB_RESPONSE_STARTED"),
    Literal("SMB_RESPONSE_COMPLETE"),
    Literal("DCERPC_REQUEST_STARTED"),
    Literal("DCERPC_REQUEST_COMPLETE"),
    Literal("DCERPC_RESPONSE_STARTED"),
    Literal("DCERPC_RESPONSE_COMPLETE"),
    Literal("NFS_REQUEST_STARTED"),
    Literal("NFS_REQUEST_COMPLETE"),
    Literal("NFS_RESPONSE_STARTED"),
    Literal("NFS_RESPONSE_COMPLETE"),
    Literal("KRB5_REQUEST_STARTED"),
    Literal("KRB5_REQUEST_COMPLETE"),
    Literal("KRB5_RESPONSE_STARTED"),
    Literal("KRB5_RESPONSE_COMPLETE"),
    Literal("IKE_REQUEST_STARTED"),
    Literal("IKE_REQUEST_COMPLETE"),
    Literal("IKE_RESPONSE_STARTED"),
    Literal("IKE_RESPONSE_COMPLETE"),
    Literal("TFTP_REQUEST_STARTED"),
    Literal("TFTP_REQUEST_COMPLETE"),
    Literal("TFTP_RESPONSE_STARTED"),
    Literal("TFTP_RESPONSE_COMPLETE"),
    Literal("DHCP_REQUEST_STARTED"),
    Literal("DHCP_REQUEST_COMPLETE"),
    Literal("DHCP_RESPONSE_STARTED"),
    Literal("DHCP_RESPONSE_COMPLETE"),
    Literal("QUIC_REQUEST_STARTED"),
    Literal("QUIC_REQUEST_COMPLETE"),
    Literal("QUIC_RESPONSE_STARTED"),
    Literal("QUIC_RESPONSE_COMPLETE"),
    Literal("RDP_REQUEST_STARTED"),
    Literal("RDP_REQUEST_COMPLETE"),
    Literal("RDP_RESPONSE_STARTED"),
    Literal("RDP_RESPONSE_COMPLETE"),
    Literal("RFB_REQUEST_STARTED"),
    Literal("RFB_REQUEST_COMPLETE"),
    Literal("RFB_RESPONSE_STARTED"),
    Literal("RFB_RESPONSE_COMPLETE"),
    Literal("MQTT_REQUEST_STARTED"),
    Literal("MQTT_REQUEST_COMPLETE"),
    Literal("MQTT_RESPONSE_STARTED"),
    Literal("MQTT_RESPONSE_COMPLETE"),
    Literal("PGSQL_REQUEST_STARTED"),
    Literal("PGSQL_REQUEST_COMPLETE"),
    Literal("PGSQL_RESPONSE_STARTED"),
    Literal("PGSQL_RESPONSE_COMPLETE"),
    Literal("SNMP_REQUEST_STARTED"),
    Literal("SNMP_REQUEST_COMPLETE"),
    Literal("SNMP_RESPONSE_STARTED"),
    Literal("SNMP_RESPONSE_COMPLETE"),
    Literal("NTP_REQUEST_STARTED"),
    Literal("NTP_REQUEST_COMPLETE"),
    Literal("NTP_RESPONSE_STARTED"),
    Literal("NTP_RESPONSE_COMPLETE"),
    Literal("TELNET_REQUEST_STARTED"),
    Literal("TELNET_REQUEST_COMPLETE"),
    Literal("TELNET_RESPONSE_STARTED"),
    Literal("TELNET_RESPONSE_COMPLETE"),
    Literal("WEBSOCKET_REQUEST_STARTED"),
    Literal("WEBSOCKET_REQUEST_COMPLETE"),
    Literal("WEBSOCKET_RESPONSE_STARTED"),
    Literal("WEBSOCKET_RESPONSE_COMPLETE"),
    Literal("LDAP_REQUEST_STARTED"),
    Literal("LDAP_REQUEST_COMPLETE"),
    Literal("LDAP_RESPONSE_STARTED"),
    Literal("LDAP_RESPONSE_COMPLETE"),
    Literal("POP3_REQUEST_STARTED"),
    Literal("POP3_REQUEST_COMPLETE"),
    Literal("POP3_RESPONSE_STARTED"),
    Literal("POP3_RESPONSE_COMPLETE"),
    Literal("MDNS_REQUEST_STARTED"),
    Literal("MDNS_REQUEST_COMPLETE"),
    Literal("MDNS_RESPONSE_STARTED"),
    Literal("MDNS_RESPONSE_COMPLETE"),
    Literal("BITTORRENT_DHT_REQUEST_STARTED"),
    Literal("BITTORRENT_DHT_REQUEST_COMPLETE"),
    Literal("BITTORRENT_DHT_RESPONSE_STARTED"),
    Literal("BITTORRENT_DHT_RESPONSE_COMPLETE"),
    Literal("DNP3_REQUEST_STARTED"),
    Literal("DNP3_REQUEST_COMPLETE"),
    Literal("DNP3_RESPONSE_STARTED"),
    Literal("DNP3_RESPONSE_COMPLETE"),
    Literal("SSH_REQUEST_IN_PROGRESS"),
    Literal("SSH_REQUEST_BANNER_WAIT_EOL"),
    Literal("SSH_REQUEST_BANNER_DONE"),
    Literal("SSH_REQUEST_FINISHED"),
    Literal("SSH_RESPONSE_IN_PROGRESS"),
    Literal("SSH_RESPONSE_BANNER_WAIT_EOL"),
    Literal("SSH_RESPONSE_BANNER_DONE"),
    Literal("SSH_RESPONSE_FINISHED"),
  ]).annotate({ identifier: "HookKey" }),
);

export type HookKey = typeof HookKey.Type;

export const FirewallRuleProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IP"),
    Literal("TCP"),
    Literal("UDP"),
    Literal("ICMP"),
    Literal("HTTP"),
    Literal("FTP"),
    Literal("TLS"),
    Literal("SMB"),
    Literal("DNS"),
    Literal("DCERPC"),
    Literal("SSH"),
    Literal("SMTP"),
    Literal("MSN"),
    Literal("KRB5"),
    Literal("IKEV2"),
    Literal("TFTP"),
    Literal("NTP"),
    Literal("DHCP"),
    Literal("HTTP2"),
    Literal("QUIC"),
    Literal("ICMPV4"),
    Literal("ICMPV6"),
    Literal("SCTP"),
    Literal("IPV4"),
    Literal("IPV6"),
    Literal("DOH2"),
    Literal("FTP_DATA"),
    Literal("NFS"),
    Literal("RDP"),
    Literal("RFB"),
    Literal("MQTT"),
    Literal("PGSQL"),
    Literal("SNMP"),
    Literal("TELNET"),
    Literal("WEBSOCKET"),
    Literal("LDAP"),
    Literal("POP3"),
    Literal("MDNS"),
    Literal("BITTORRENT_DHT"),
    Literal("DNP3"),
  ]).annotate({ identifier: "FirewallRuleProtocol" }),
);

export type FirewallRuleProtocol = typeof FirewallRuleProtocol.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "Source" }),
  ),
);

export type Source = typeof Source.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "Destination" }),
  ),
);

export type Destination = typeof Destination.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromPort: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    ToPort: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = typeof PortRange.Type;

export const TLSInspectionScopeDeploymentMode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("TRANSPARENT_FIREWALL_ONLY"),
      Literal("EXPLICIT_PROXY_ONLY"),
      Literal("ALL"),
    ]).annotate({ identifier: "TLSInspectionScopeDeploymentMode" }),
  );

export type TLSInspectionScopeDeploymentMode =
  typeof TLSInspectionScopeDeploymentMode.Type;

export const RevocationCheckAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PASS"), Literal("DROP"), Literal("REJECT")]).annotate({
    identifier: "RevocationCheckAction",
  }),
);

export type RevocationCheckAction = typeof RevocationCheckAction.Type;

export const HashMapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_23.annotate({ identifier: "HashMapValue" }),
  ),
);

export type HashMapValue = typeof HashMapValue.Type;

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("FAILED"),
    Literal("ERROR"),
    Literal("SCALING"),
    Literal("READY"),
    Literal("STANDBY"),
  ]).annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const IPv6AddressDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "IPv6AddressDefinition" }),
  ),
);

export type IPv6AddressDefinition = typeof IPv6AddressDefinition.Type;

export const IPv4AddressDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_25.annotate({ identifier: "IPv4AddressDefinition" }),
  ),
);

export type IPv4AddressDefinition = typeof IPv4AddressDefinition.Type;

export const NatGatewayAttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("READY"),
    Literal("UPDATING"),
    Literal("FAILED"),
    Literal("DELETING"),
  ]).annotate({ identifier: "NatGatewayAttachmentStatus" }),
);

export type NatGatewayAttachmentStatus = typeof NatGatewayAttachmentStatus.Type;

export const IPSetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResolvedCIDRCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  }).annotate({ identifier: "IPSetMetadata" }),
);

export type IPSetMetadata = typeof IPSetMetadata.Type;

export const VariableDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_5.annotate({ identifier: "VariableDefinition" }),
  ),
);

export type VariableDefinition = typeof VariableDefinition.Type;

export const ContextDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ContextDefinition" }),
  ),
);

export type ContextDefinition = typeof ContextDefinition.Type;

export const StatefulRuleProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IP"),
    Literal("TCP"),
    Literal("UDP"),
    Literal("ICMP"),
    Literal("HTTP"),
    Literal("FTP"),
    Literal("TLS"),
    Literal("SMB"),
    Literal("DNS"),
    Literal("DCERPC"),
    Literal("SSH"),
    Literal("SMTP"),
    Literal("IMAP"),
    Literal("MSN"),
    Literal("KRB5"),
    Literal("IKEV2"),
    Literal("TFTP"),
    Literal("NTP"),
    Literal("DHCP"),
    Literal("HTTP2"),
    Literal("QUIC"),
  ]).annotate({ identifier: "StatefulRuleProtocol" }),
);

export type StatefulRuleProtocol = typeof StatefulRuleProtocol.Type;

export const StatefulRuleDirection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FORWARD"), Literal("ANY")]).annotate({
    identifier: "StatefulRuleDirection",
  }),
);

export type StatefulRuleDirection = typeof StatefulRuleDirection.Type;

export const Keyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_26.annotate({ identifier: "Keyword" }),
  ),
);

export type Keyword = typeof Keyword.Type;

export const Setting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192),
    schemaPattern_26.annotate({ identifier: "Setting" }),
  ),
);

export type Setting = typeof Setting.Type;

export const RuleDescriptionText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_23.annotate({ identifier: "RuleDescriptionText" }),
  ),
);

export type RuleDescriptionText = typeof RuleDescriptionText.Type;

export const TLSInspectionDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "TLSInspectionDomain" }),
  ),
);

export type TLSInspectionDomain = typeof TLSInspectionDomain.Type;

export const PerObjectSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("IN_SYNC"),
    Literal("CAPACITY_CONSTRAINED"),
    Literal("NOT_SUBSCRIBED"),
    Literal("DEPRECATED"),
  ]).annotate({ identifier: "PerObjectSyncStatus" }),
);

export type PerObjectSyncStatus = typeof PerObjectSyncStatus.Type;

export const DimensionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_27.annotate({ identifier: "DimensionValue" }),
  ),
);

export type DimensionValue = typeof DimensionValue.Type;

export const TCPFlag = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FIN"),
    Literal("SYN"),
    Literal("RST"),
    Literal("PSH"),
    Literal("ACK"),
    Literal("URG"),
    Literal("ECE"),
    Literal("CWR"),
  ]).annotate({ identifier: "TCPFlag" }),
);

export type TCPFlag = typeof TCPFlag.Type;

export const AcceptNetworkFirewallTransitGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
    Struct({
      AttachmentId: optionalKey(Schema_String),
      TransitGatewayAttachmentStatus: optionalKey(
        TransitGatewayAttachmentStatus,
      ),
      StatusMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "TransitGatewayAttachmentSyncState" }),
  );

export type TransitGatewayAttachmentSyncState =
  typeof TransitGatewayAttachmentSyncState.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: ResourceArn,
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteVpcEndpointAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcEndpointAssociationArn: ResourceArn,
    }),
  );

export type DeleteVpcEndpointAssociationRequest =
  typeof DeleteVpcEndpointAssociationRequest.Type;

export const DescribeFirewallMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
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
  Struct({
    SourceArn: optionalKey(ResourceArn),
    SourceUpdateToken: optionalKey(UpdateToken),
  }).annotate({ identifier: "SourceMetadata" }),
);

export type SourceMetadata = typeof SourceMetadata.Type;

export const VpcEndpointAssociationMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcEndpointAssociationArn: optionalKey(ResourceArn),
    }).annotate({ identifier: "VpcEndpointAssociationMetadata" }),
);

export type VpcEndpointAssociationMetadata =
  typeof VpcEndpointAssociationMetadata.Type;

export const StatelessRuleGroupReference = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: ResourceArn,
      Priority: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    }).annotate({ identifier: "StatelessRuleGroupReference" }),
);

export type StatelessRuleGroupReference =
  typeof StatelessRuleGroupReference.Type;

export const ServerCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(ResourceArn),
  }).annotate({ identifier: "ServerCertificate" }),
);

export type ServerCertificate = typeof ServerCertificate.Type;

export const IPSetReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReferenceArn: optionalKey(ResourceArn),
  }).annotate({ identifier: "IPSetReference" }),
);

export type IPSetReference = typeof IPSetReference.Type;

export const AssociateFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      FirewallPolicyArn: optionalKey(ResourceArn),
      UpdateToken: optionalKey(UpdateToken),
    }),
);

export type AssociateFirewallPolicyResponse =
  typeof AssociateFirewallPolicyResponse.Type;

export const DeleteContainerAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerAssociationName: optionalKey(ResourceName),
      ContainerAssociationArn: optionalKey(ResourceArn),
    }),
  );

export type DeleteContainerAssociationRequest =
  typeof DeleteContainerAssociationRequest.Type;

export const DeleteFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallPolicyName: optionalKey(ResourceName),
      FirewallPolicyArn: optionalKey(ResourceArn),
    }),
);

export type DeleteFirewallPolicyRequest =
  typeof DeleteFirewallPolicyRequest.Type;

export const DeleteFirewallPolicyV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallPolicyV2Arn: optionalKey(ResourceArn),
      FirewallPolicyV2Name: optionalKey(ResourceName),
    }),
);

export type DeleteFirewallPolicyV2Request =
  typeof DeleteFirewallPolicyV2Request.Type;

export const DeleteTLSInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TLSInspectionConfigurationArn: optionalKey(ResourceArn),
      TLSInspectionConfigurationName: optionalKey(ResourceName),
    }),
  );

export type DeleteTLSInspectionConfigurationRequest =
  typeof DeleteTLSInspectionConfigurationRequest.Type;

export const DescribeContainerAssociationRequest =
  DeleteContainerAssociationRequest;

export type DescribeContainerAssociationRequest =
  typeof DescribeContainerAssociationRequest.Type;

export const DescribeFirewallPolicyRequest = DeleteFirewallPolicyRequest;

export type DescribeFirewallPolicyRequest =
  typeof DescribeFirewallPolicyRequest.Type;

export const DescribeProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProxyName: optionalKey(ResourceName),
    ProxyArn: optionalKey(ResourceArn),
  }),
);

export type DescribeProxyRequest = typeof DescribeProxyRequest.Type;

export const DescribeTLSInspectionConfigurationRequest =
  DeleteTLSInspectionConfigurationRequest;

export type DescribeTLSInspectionConfigurationRequest =
  typeof DescribeTLSInspectionConfigurationRequest.Type;

export const UpdateAvailabilityZoneChangeProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      AvailabilityZoneChangeProtection: Schema_Boolean.annotate({
        default: false,
      }),
    }),
  );

export type UpdateAvailabilityZoneChangeProtectionRequest =
  typeof UpdateAvailabilityZoneChangeProtectionRequest.Type;

export const UpdateAvailabilityZoneChangeProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      AvailabilityZoneChangeProtection: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type UpdateAvailabilityZoneChangeProtectionResponse =
  typeof UpdateAvailabilityZoneChangeProtectionResponse.Type;

export const UpdateFirewallDeleteProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      DeleteProtection: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      UpdateToken: optionalKey(UpdateToken),
    }),
  );

export type UpdateFirewallDeleteProtectionResponse =
  typeof UpdateFirewallDeleteProtectionResponse.Type;

export const UpdateFirewallPolicyChangeProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      FirewallPolicyChangeProtection: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type UpdateFirewallPolicyChangeProtectionResponse =
  typeof UpdateFirewallPolicyChangeProtectionResponse.Type;

export const UpdateSubnetChangeProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      SubnetChangeProtection: Schema_Boolean.annotate({ default: false }),
    }),
  );

export type UpdateSubnetChangeProtectionRequest =
  typeof UpdateSubnetChangeProtectionRequest.Type;

export const UpdateSubnetChangeProtectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      SubnetChangeProtection: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type UpdateSubnetChangeProtectionResponse =
  typeof UpdateSubnetChangeProtectionResponse.Type;

export const ContainerAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(ResourceArn),
      Name: optionalKey(ResourceName),
    }).annotate({ identifier: "ContainerAssociationSummary" }),
);

export type ContainerAssociationSummary =
  typeof ContainerAssociationSummary.Type;

export const FirewallPolicyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ResourceName),
    Arn: optionalKey(ResourceArn),
  }).annotate({ identifier: "FirewallPolicyMetadata" }),
);

export type FirewallPolicyMetadata = typeof FirewallPolicyMetadata.Type;

export const FirewallPolicyV2Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ResourceName),
    Arn: optionalKey(ResourceArn),
  }).annotate({ identifier: "FirewallPolicyV2Metadata" }),
);

export type FirewallPolicyV2Metadata = typeof FirewallPolicyV2Metadata.Type;

export const FirewallMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallName: optionalKey(ResourceName),
    FirewallArn: optionalKey(ResourceArn),
    TransitGatewayAttachmentId: optionalKey(TransitGatewayAttachmentId),
  }).annotate({ identifier: "FirewallMetadata" }),
);

export type FirewallMetadata = typeof FirewallMetadata.Type;

export const RuleGroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ResourceName),
    Arn: optionalKey(ResourceArn),
    VendorName: optionalKey(Schema_String),
  }).annotate({ identifier: "RuleGroupMetadata" }),
);

export type RuleGroupMetadata = typeof RuleGroupMetadata.Type;

export const TLSInspectionConfigurationMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(ResourceName),
      Arn: optionalKey(ResourceArn),
    }).annotate({ identifier: "TLSInspectionConfigurationMetadata" }),
  );

export type TLSInspectionConfigurationMetadata =
  typeof TLSInspectionConfigurationMetadata.Type;

export const AssociateFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      FirewallPolicyArn: ResourceArn,
      FirewallType: optionalKey(FirewallType),
    }),
);

export type AssociateFirewallPolicyRequest =
  typeof AssociateFirewallPolicyRequest.Type;

export const DeleteFirewallRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallName: optionalKey(ResourceName),
    FirewallArn: optionalKey(ResourceArn),
    FirewallType: optionalKey(FirewallType),
    DeleteAssociatedNatGateways: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteFirewallRequest = typeof DeleteFirewallRequest.Type;

export const DescribeFirewallRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallName: optionalKey(ResourceName),
    FirewallArn: optionalKey(ResourceArn),
    FirewallType: optionalKey(FirewallType),
  }),
);

export type DescribeFirewallRequest = typeof DescribeFirewallRequest.Type;

export const DescribeLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      FirewallType: optionalKey(FirewallType),
    }),
  );

export type DescribeLoggingConfigurationRequest =
  typeof DescribeLoggingConfigurationRequest.Type;

export const UpdateFirewallDeleteProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      DeleteProtection: Schema_Boolean.annotate({ default: false }),
      FirewallType: optionalKey(FirewallType),
    }),
  );

export type UpdateFirewallDeleteProtectionRequest =
  typeof UpdateFirewallDeleteProtectionRequest.Type;

export const UpdateFirewallPolicyChangeProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      FirewallPolicyChangeProtection: Schema_Boolean.annotate({
        default: false,
      }),
      FirewallType: optionalKey(FirewallType),
    }),
  );

export type UpdateFirewallPolicyChangeProtectionRequest =
  typeof UpdateFirewallPolicyChangeProtectionRequest.Type;

export const UpdateFirewallDescriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      Description: optionalKey(Description),
      FirewallType: optionalKey(FirewallType),
    }),
  );

export type UpdateFirewallDescriptionRequest =
  typeof UpdateFirewallDescriptionRequest.Type;

export const UpdateFirewallDescriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      Description: optionalKey(Description),
      UpdateToken: optionalKey(UpdateToken),
    }),
  );

export type UpdateFirewallDescriptionResponse =
  typeof UpdateFirewallDescriptionResponse.Type;

export const DeleteContainerAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerAssociationName: optionalKey(ResourceName),
      ContainerAssociationArn: optionalKey(ResourceArn),
      Status: optionalKey(ContainerAssociationStatus),
    }),
  );

export type DeleteContainerAssociationResponse =
  typeof DeleteContainerAssociationResponse.Type;

export const StartAnalysisReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallName: optionalKey(ResourceName),
    FirewallArn: optionalKey(ResourceArn),
    AnalysisType: EnabledAnalysisType,
  }),
);

export type StartAnalysisReportRequest = typeof StartAnalysisReportRequest.Type;

export const UpdateFirewallAnalysisSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnabledAnalysisTypes: optionalKey(Schema_Array(EnabledAnalysisType)),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      UpdateToken: optionalKey(UpdateToken),
      FirewallType: optionalKey(FirewallType),
    }),
  );

export type UpdateFirewallAnalysisSettingsRequest =
  typeof UpdateFirewallAnalysisSettingsRequest.Type;

export const UpdateFirewallAnalysisSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnabledAnalysisTypes: optionalKey(Schema_Array(EnabledAnalysisType)),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      UpdateToken: optionalKey(UpdateToken),
    }),
  );

export type UpdateFirewallAnalysisSettingsResponse =
  typeof UpdateFirewallAnalysisSettingsResponse.Type;

export const IpsRulesSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RulesString: optionalKey(RulesString),
  }).annotate({ identifier: "IpsRulesSource" }),
);

export type IpsRulesSource = typeof IpsRulesSource.Type;

export const DeleteRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleGroupName: optionalKey(ResourceName),
    RuleGroupArn: optionalKey(ResourceArn),
    Type: optionalKey(RuleGroupType),
  }),
);

export type DeleteRuleGroupRequest = typeof DeleteRuleGroupRequest.Type;

export const DescribeRuleGroupMetadataRequest = DeleteRuleGroupRequest;

export type DescribeRuleGroupMetadataRequest =
  typeof DescribeRuleGroupMetadataRequest.Type;

export const DescribeRuleGroupSummaryRequest = DeleteRuleGroupRequest;

export type DescribeRuleGroupSummaryRequest =
  typeof DescribeRuleGroupSummaryRequest.Type;

export const DeleteProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NatGatewayId: NatGatewayId,
    ProxyName: optionalKey(ResourceName),
    ProxyArn: optionalKey(ResourceArn),
  }),
);

export type DeleteProxyRequest = typeof DeleteProxyRequest.Type;

export const DeleteProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NatGatewayId: optionalKey(NatGatewayId),
    ProxyName: optionalKey(ResourceName),
    ProxyArn: optionalKey(ResourceArn),
  }),
);

export type DeleteProxyResponse = typeof DeleteProxyResponse.Type;

export const DescribeFirewallPolicyV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallPolicyV2Arn: optionalKey(ResourceArn),
      FirewallPolicyV2Name: optionalKey(ResourceName),
      RuleOutputFormat: optionalKey(RuleOutputFormat),
    }),
);

export type DescribeFirewallPolicyV2Request =
  typeof DescribeFirewallPolicyV2Request.Type;

export const DescribeRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleGroupName: optionalKey(ResourceName),
    RuleGroupArn: optionalKey(ResourceArn),
    Type: optionalKey(RuleGroupType),
    AnalyzeRuleGroup: optionalKey(Schema_Boolean.annotate({ default: false })),
    RuleOutputFormat: optionalKey(RuleOutputFormat),
  }),
);

export type DescribeRuleGroupRequest = typeof DescribeRuleGroupRequest.Type;

export const DescribeFlowOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallArn: ResourceArn,
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      VpcEndpointAssociationArn: optionalKey(ResourceArn),
      VpcEndpointId: optionalKey(VpcEndpointId),
      FlowOperationId: FlowOperationId,
    }),
);

export type DescribeFlowOperationRequest =
  typeof DescribeFlowOperationRequest.Type;

export const StartFlowCaptureResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallArn: optionalKey(ResourceArn),
    FlowOperationId: optionalKey(FlowOperationId),
    FlowOperationStatus: optionalKey(FlowOperationStatus),
  }),
);

export type StartFlowCaptureResponse = typeof StartFlowCaptureResponse.Type;

export const StartFlowFlushResponse = StartFlowCaptureResponse;

export type StartFlowFlushResponse = typeof StartFlowFlushResponse.Type;

export const FlowOperationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowOperationId: optionalKey(FlowOperationId),
    FlowOperationType: optionalKey(FlowOperationType),
    FlowRequestTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FlowOperationStatus: optionalKey(FlowOperationStatus),
  }).annotate({ identifier: "FlowOperationMetadata" }),
);

export type FlowOperationMetadata = typeof FlowOperationMetadata.Type;

export const TlsCertificateData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateArn: optionalKey(ResourceArn),
    CertificateSerial: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    StatusMessage: optionalKey(StatusReason),
  }).annotate({ identifier: "TlsCertificateData" }),
);

export type TlsCertificateData = typeof TlsCertificateData.Type;

export const DescribeResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Policy: optionalKey(PolicyString),
    }),
);

export type DescribeResourcePolicyResponse =
  typeof DescribeResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Policy: PolicyString,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const DisassociateSubnetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdateToken: optionalKey(UpdateToken),
    FirewallArn: optionalKey(ResourceArn),
    FirewallName: optionalKey(ResourceName),
    SubnetIds: Schema_Array(AzSubnet),
  }),
);

export type DisassociateSubnetsRequest = typeof DisassociateSubnetsRequest.Type;

export const StartAnalysisReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnalysisReportId: AnalysisReportId,
    }),
);

export type StartAnalysisReportResponse =
  typeof StartAnalysisReportResponse.Type;

export const AnalysisReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnalysisReportId: optionalKey(AnalysisReportId),
    AnalysisType: optionalKey(EnabledAnalysisType),
    ReportTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(Schema_String),
  }).annotate({ identifier: "AnalysisReport" }),
);

export type AnalysisReport = typeof AnalysisReport.Type;

export const GetAnalysisReportResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallName: optionalKey(ResourceName),
      AnalysisReportId: AnalysisReportId,
      FirewallArn: optionalKey(ResourceArn),
      NextToken: optionalKey(AnalysisReportNextToken),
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
    }),
);

export type GetAnalysisReportResultsRequest =
  typeof GetAnalysisReportResultsRequest.Type;

export const ListAnalysisReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallName: optionalKey(ResourceName),
    FirewallArn: optionalKey(ResourceArn),
    NextToken: optionalKey(PaginationToken),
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
  }),
);

export type ListAnalysisReportsRequest = typeof ListAnalysisReportsRequest.Type;

export const ListContainerAssociationsRequest =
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
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListContainerAssociationsRequest =
  typeof ListContainerAssociationsRequest.Type;

export const ListContextStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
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
  }),
);

export type ListContextStoresRequest = typeof ListContextStoresRequest.Type;

export const ListFirewallPoliciesRequest = ListContextStoresRequest;

export type ListFirewallPoliciesRequest =
  typeof ListFirewallPoliciesRequest.Type;

export const ListFirewallPoliciesV2Request = ListContextStoresRequest;

export type ListFirewallPoliciesV2Request =
  typeof ListFirewallPoliciesV2Request.Type;

export const ListFirewallsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
    VpcIds: optionalKey(Schema_Array(VpcId)),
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
    FirewallType: optionalKey(FirewallType),
  }),
);

export type ListFirewallsRequest = typeof ListFirewallsRequest.Type;

export const ListFlowOperationResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallArn: ResourceArn,
      FlowOperationId: FlowOperationId,
      NextToken: optionalKey(PaginationToken),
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
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      VpcEndpointId: optionalKey(VpcEndpointId),
      VpcEndpointAssociationArn: optionalKey(ResourceArn),
    }),
);

export type ListFlowOperationResultsRequest =
  typeof ListFlowOperationResultsRequest.Type;

export const ListFlowOperationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallArn: ResourceArn,
    AvailabilityZone: optionalKey(Schema_String),
    AvailabilityZoneId: optionalKey(Schema_String),
    VpcEndpointAssociationArn: optionalKey(ResourceArn),
    VpcEndpointId: optionalKey(VpcEndpointId),
    FlowOperationType: optionalKey(FlowOperationType),
    NextToken: optionalKey(PaginationToken),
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
  }),
);

export type ListFlowOperationsRequest = typeof ListFlowOperationsRequest.Type;

export const ListTLSInspectionConfigurationsRequest = ListContextStoresRequest;

export type ListTLSInspectionConfigurationsRequest =
  typeof ListTLSInspectionConfigurationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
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
    Struct({
      NextToken: optionalKey(PaginationToken),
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
      FirewallArn: optionalKey(ResourceArn),
    }),
  );

export type ListVpcEndpointAssociationsRequest =
  typeof ListVpcEndpointAssociationsRequest.Type;

export const ListRuleGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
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
    Scope: optionalKey(ResourceManagedStatus),
    ManagedType: optionalKey(ResourceManagedType),
    SubscriptionStatus: optionalKey(SubscriptionStatus),
    Type: optionalKey(RuleGroupType),
  }),
);

export type ListRuleGroupsRequest = typeof ListRuleGroupsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const AvailabilityZoneMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZone: AvailabilityZoneMappingString,
  }).annotate({ identifier: "AvailabilityZoneMapping" }),
);

export type AvailabilityZoneMapping = typeof AvailabilityZoneMapping.Type;

export const SubnetMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetId: Schema_String,
    IPAddressType: optionalKey(IPAddressType),
  }).annotate({ identifier: "SubnetMapping" }),
);

export type SubnetMapping = typeof SubnetMapping.Type;

export const AvailabilityZoneMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IPAddressType: optionalKey(IPAddressType),
  }).annotate({ identifier: "AvailabilityZoneMetadata" }),
);

export type AvailabilityZoneMetadata = typeof AvailabilityZoneMetadata.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: optionalKey(KeyId),
    Type: EncryptionType,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const IgwFirewallConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnforcementMode: EnforcementMode,
  }).annotate({ identifier: "IgwFirewallConfiguration" }),
);

export type IgwFirewallConfiguration = typeof IgwFirewallConfiguration.Type;

export const ContextStore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextStoreId: Schema_String,
    ContextStoreOwnerAccountId: AWSAccountId,
  }).annotate({ identifier: "ContextStore" }),
);

export type ContextStore = typeof ContextStore.Type;

export const SummaryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleOptions: optionalKey(Schema_Array(SummaryRuleOption)),
  }).annotate({ identifier: "SummaryConfiguration" }),
);

export type SummaryConfiguration = typeof SummaryConfiguration.Type;

export const StatefulRuleOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleOrder: optionalKey(RuleOrder),
  }).annotate({ identifier: "StatefulRuleOptions" }),
);

export type StatefulRuleOptions = typeof StatefulRuleOptions.Type;

export const Summary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleSummaries: optionalKey(Schema_Array(RuleSummary)),
  }).annotate({ identifier: "Summary" }),
);

export type Summary = typeof Summary.Type;

export const AnalysisTypeReportResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Protocol: optionalKey(Schema_String),
    FirstAccessed: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAccessed: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Domain: optionalKey(Schema_String),
    Hits: optionalKey(Hits),
    UniqueSources: optionalKey(UniqueSources),
  }).annotate({ identifier: "AnalysisTypeReportResult" }),
);

export type AnalysisTypeReportResult = typeof AnalysisTypeReportResult.Type;

export const ContextFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(Region),
    ResourceType: optionalKey(ResourceType),
  }).annotate({ identifier: "ContextFilters" }),
);

export type ContextFilters = typeof ContextFilters.Type;

export const ResourceContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextType: optionalKey(ContextType),
    Region: optionalKey(Region),
    AvailabilityZone: optionalKey(Schema_String),
    AttachmentType: optionalKey(Schema_String),
    PublicId: Schema_String,
  }).annotate({ identifier: "ResourceContext" }),
);

export type ResourceContext = typeof ResourceContext.Type;

export const ContainerAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: ContainerAttributeKey,
    Value: ContainerAttributeValue,
  }).annotate({ identifier: "ContainerAttribute" }),
);

export type ContainerAttribute = typeof ContainerAttribute.Type;

export const ContainerAttributePredicate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: ContainerAttributeKey,
      Value: ContainerAttributeValue,
      Negated: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ContainerAttributePredicate" }),
);

export type ContainerAttributePredicate =
  typeof ContainerAttributePredicate.Type;

export const ListenerProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Type: optionalKey(ListenerPropertyType),
  }).annotate({ identifier: "ListenerProperty" }),
);

export type ListenerProperty = typeof ListenerProperty.Type;

export const ContextStoreSyncState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SyncStatus: optionalKey(ContextStoreSyncStatus),
    StatusMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ContextStoreSyncState" }),
);

export type ContextStoreSyncState = typeof ContextStoreSyncState.Type;

export const StatefulEngineOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleOrder: optionalKey(RuleOrder),
    StreamExceptionPolicy: optionalKey(StreamExceptionPolicy),
    FlowTimeouts: optionalKey(FlowTimeouts),
  }).annotate({ identifier: "StatefulEngineOptions" }),
);

export type StatefulEngineOptions = typeof StatefulEngineOptions.Type;

export const FirewallPolicyError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: FirewallPolicyErrorCode,
    Message: StatusReason,
    ResourceId: optionalKey(FirewallPolicyErrorResourceId),
  }).annotate({ identifier: "FirewallPolicyError" }),
);

export type FirewallPolicyError = typeof FirewallPolicyError.Type;

export const StatefulEngineOptionsV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamExceptionPolicy: optionalKey(StreamExceptionPolicyV2),
    FlowTimeouts: optionalKey(FlowTimeouts),
  }).annotate({ identifier: "StatefulEngineOptionsV2" }),
);

export type StatefulEngineOptionsV2 = typeof StatefulEngineOptionsV2.Type;

export const AnalysisResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentifiedRuleIds: optionalKey(Schema_Array(Schema_String)),
    IdentifiedType: optionalKey(IdentifiedType),
    AnalysisDetail: optionalKey(Schema_String),
  }).annotate({ identifier: "AnalysisResult" }),
);

export type AnalysisResult = typeof AnalysisResult.Type;

export const TlsInterceptProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PcaArn: optionalKey(ResourceArn),
    TlsInterceptMode: optionalKey(TlsInterceptMode),
  }).annotate({ identifier: "TlsInterceptProperties" }),
);

export type TlsInterceptProperties = typeof TlsInterceptProperties.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddressDefinition: AddressDefinition,
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const StatefulRuleGroupOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: optionalKey(OverrideAction),
  }).annotate({ identifier: "StatefulRuleGroupOverride" }),
);

export type StatefulRuleGroupOverride = typeof StatefulRuleGroupOverride.Type;

export const IpsRuleGroupOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: optionalKey(OverrideAction),
  }).annotate({ identifier: "IpsRuleGroupOverride" }),
);

export type IpsRuleGroupOverride = typeof IpsRuleGroupOverride.Type;

export const RulesSourceList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Targets: Schema_Array(Schema_String),
    TargetTypes: Schema_Array(TargetType),
    GeneratedRulesType: GeneratedRulesType,
  }).annotate({ identifier: "RulesSourceList" }),
);

export type RulesSourceList = typeof RulesSourceList.Type;

export const CheckCertificateRevocationStatusActions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RevokedStatusAction: optionalKey(RevocationCheckAction),
      UnknownStatusAction: optionalKey(RevocationCheckAction),
    }).annotate({ identifier: "CheckCertificateRevocationStatusActions" }),
  );

export type CheckCertificateRevocationStatusActions =
  typeof CheckCertificateRevocationStatusActions.Type;

export const LogDestinationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, HashMapValue).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(50),
        schemaPattern_21,
      ),
    ).annotate({
      identifier: "LogDestinationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogDestinationMap = typeof LogDestinationMap.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetId: optionalKey(AzSubnet),
    EndpointId: optionalKey(Schema_String),
    Status: optionalKey(AttachmentStatus),
    StatusMessage: optionalKey(Schema_String),
    DnsName: optionalKey(Schema_String),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const AddressTranslations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PublicIPv6Addresses: optionalKey(Schema_Array(IPv6AddressDefinition)),
    PublicIPv4Addresses: optionalKey(Schema_Array(IPv4AddressDefinition)),
  }).annotate({ identifier: "AddressTranslations" }),
);

export type AddressTranslations = typeof AddressTranslations.Type;

export const NatGatewayAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NatGatewayId: NatGatewayId,
    Status: NatGatewayAttachmentStatus,
    StatusMessage: optionalKey(StatusReason),
    DnsName: optionalKey(Schema_String),
  }).annotate({ identifier: "NatGatewayAttachment" }),
);

export type NatGatewayAttachment = typeof NatGatewayAttachment.Type;

export const IPSetMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IPSetMetadata).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "IPSetMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IPSetMetadataMap = typeof IPSetMetadataMap.Type;

export const IPSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Definition: Schema_Array(VariableDefinition),
  }).annotate({ identifier: "IPSet" }),
);

export type IPSet = typeof IPSet.Type;

export const PortSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Definition: optionalKey(Schema_Array(VariableDefinition)),
  }).annotate({ identifier: "PortSet" }),
);

export type PortSet = typeof PortSet.Type;

export const ContextSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Definition: Schema_Array(ContextDefinition).check(
      isMinLength(1),
      isMaxLength(1000),
    ),
  }).annotate({ identifier: "ContextSet" }),
);

export type ContextSet = typeof ContextSet.Type;

export const Header = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    Keyword: Keyword,
    Settings: optionalKey(Schema_Array(Setting)),
  }).annotate({ identifier: "RuleOption" }),
);

export type RuleOption = typeof RuleOption.Type;

export const RuleMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleEnabled: optionalKey(Schema_Boolean),
    RuleDescription: optionalKey(RuleDescriptionText),
  }).annotate({ identifier: "RuleMetadata" }),
);

export type RuleMetadata = typeof RuleMetadata.Type;

export const DomainMatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domains: Schema_Array(TLSInspectionDomain).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }).annotate({ identifier: "DomainMatch" }),
);

export type DomainMatch = typeof DomainMatch.Type;

export const PerObjectStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SyncStatus: optionalKey(PerObjectSyncStatus),
    UpdateToken: optionalKey(UpdateToken),
  }).annotate({ identifier: "PerObjectStatus" }),
);

export type PerObjectStatus = typeof PerObjectStatus.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: DimensionValue,
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const TCPFlagField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Flags: Schema_Array(TCPFlag),
    Masks: optionalKey(Schema_Array(TCPFlag)),
  }).annotate({ identifier: "TCPFlagField" }),
);

export type TCPFlagField = typeof TCPFlagField.Type;

export const ListVpcEndpointAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(PaginationToken),
      VpcEndpointAssociations: optionalKey(
        Schema_Array(VpcEndpointAssociationMetadata),
      ),
    }),
  );

export type ListVpcEndpointAssociationsResponse =
  typeof ListVpcEndpointAssociationsResponse.Type;

export const IPSetReferenceMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IPSetReference).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "IPSetReferenceMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IPSetReferenceMap = typeof IPSetReferenceMap.Type;

export const ListContainerAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerAssociations: optionalKey(
        Schema_Array(ContainerAssociationSummary),
      ),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListContainerAssociationsResponse =
  typeof ListContainerAssociationsResponse.Type;

export const ListFirewallPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(PaginationToken),
      FirewallPolicies: optionalKey(Schema_Array(FirewallPolicyMetadata)),
    }),
);

export type ListFirewallPoliciesResponse =
  typeof ListFirewallPoliciesResponse.Type;

export const ListFirewallPoliciesV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(PaginationToken),
      FirewallPoliciesV2: Schema_Array(FirewallPolicyV2Metadata),
    }),
);

export type ListFirewallPoliciesV2Response =
  typeof ListFirewallPoliciesV2Response.Type;

export const ListFirewallsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
    Firewalls: optionalKey(Schema_Array(FirewallMetadata)),
  }),
);

export type ListFirewallsResponse = typeof ListFirewallsResponse.Type;

export const ListRuleGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
    RuleGroups: optionalKey(Schema_Array(RuleGroupMetadata)),
  }),
);

export type ListRuleGroupsResponse = typeof ListRuleGroupsResponse.Type;

export const ListTLSInspectionConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(PaginationToken),
      TLSInspectionConfigurations: optionalKey(
        Schema_Array(TLSInspectionConfigurationMetadata),
      ),
    }),
  );

export type ListTLSInspectionConfigurationsResponse =
  typeof ListTLSInspectionConfigurationsResponse.Type;

export const ListFlowOperationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowOperations: optionalKey(Schema_Array(FlowOperationMetadata)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListFlowOperationsResponse = typeof ListFlowOperationsResponse.Type;

export const ListAnalysisReportsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnalysisReports: optionalKey(Schema_Array(AnalysisReport)),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListAnalysisReportsResponse =
  typeof ListAnalysisReportsResponse.Type;

export const AssociateAvailabilityZonesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      AvailabilityZoneMappings: Schema_Array(AvailabilityZoneMapping),
      FirewallType: optionalKey(FirewallType),
    }),
  );

export type AssociateAvailabilityZonesRequest =
  typeof AssociateAvailabilityZonesRequest.Type;

export const AssociateAvailabilityZonesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      AvailabilityZoneMappings: optionalKey(
        Schema_Array(AvailabilityZoneMapping),
      ),
      UpdateToken: optionalKey(UpdateToken),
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
  Struct({
    UpdateToken: optionalKey(UpdateToken),
    FirewallArn: optionalKey(ResourceArn),
    FirewallName: optionalKey(ResourceName),
    SubnetMappings: Schema_Array(SubnetMapping),
    NatGatewayCreateMappings: optionalKey(
      Schema_Array(NatGatewayCreateMapping).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
  }),
);

export type AssociateSubnetsRequest = typeof AssociateSubnetsRequest.Type;

export const AssociateSubnetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallArn: optionalKey(ResourceArn),
    FirewallName: optionalKey(ResourceName),
    SubnetMappings: optionalKey(Schema_Array(SubnetMapping)),
    UpdateToken: optionalKey(UpdateToken),
  }),
);

export type AssociateSubnetsResponse = typeof AssociateSubnetsResponse.Type;

export const DisassociateSubnetsResponse = AssociateSubnetsResponse;

export type DisassociateSubnetsResponse =
  typeof DisassociateSubnetsResponse.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcId: VpcId,
    SubnetMappings: Schema_Array(SubnetMapping),
  }).annotate({ identifier: "VpcEndpoint" }),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const SupportedAvailabilityZones = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AvailabilityZoneMetadata).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "SupportedAvailabilityZones",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SupportedAvailabilityZones = typeof SupportedAvailabilityZones.Type;

export const CreateVpcEndpointAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: ResourceArn,
      VpcId: VpcId,
      SubnetMapping: SubnetMapping,
      Description: optionalKey(Description),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type CreateVpcEndpointAssociationRequest =
  typeof CreateVpcEndpointAssociationRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(PaginationToken),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const VpcEndpointAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcEndpointAssociationId: optionalKey(ResourceId),
    VpcEndpointAssociationArn: ResourceArn,
    FirewallArn: ResourceArn,
    VpcId: VpcId,
    SubnetMapping: SubnetMapping,
    Description: optionalKey(Description),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }).annotate({ identifier: "VpcEndpointAssociation" }),
);

export type VpcEndpointAssociation = typeof VpcEndpointAssociation.Type;

export const UpdateFirewallEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: optionalKey(UpdateToken),
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
      FirewallType: optionalKey(FirewallType),
    }),
  );

export type UpdateFirewallEncryptionConfigurationRequest =
  typeof UpdateFirewallEncryptionConfigurationRequest.Type;

export const UpdateFirewallEncryptionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      UpdateToken: optionalKey(UpdateToken),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
  );

export type UpdateFirewallEncryptionConfigurationResponse =
  typeof UpdateFirewallEncryptionConfigurationResponse.Type;

export const TLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TLSInspectionConfigurationArn: ResourceArn,
      TLSInspectionConfigurationName: ResourceName,
      TLSInspectionConfigurationId: ResourceId,
      TLSInspectionConfigurationStatus: optionalKey(ResourceStatus),
      Description: optionalKey(Description),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NumberOfAssociations: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
      Certificates: optionalKey(Schema_Array(TlsCertificateData)),
      CertificateAuthority: optionalKey(TlsCertificateData),
    }).annotate({ identifier: "TLSInspectionConfigurationResponse" }),
  );

export type TLSInspectionConfigurationResponse =
  typeof TLSInspectionConfigurationResponse.Type;

export const ListContextStoresResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(PaginationToken),
    ContextStores: Schema_Array(ContextStore),
  }),
);

export type ListContextStoresResponse = typeof ListContextStoresResponse.Type;

export const DescribeRuleGroupMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleGroupArn: ResourceArn,
      RuleGroupName: ResourceName,
      Description: optionalKey(Description),
      Type: optionalKey(RuleGroupType),
      Capacity: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      StatefulRuleOptions: optionalKey(StatefulRuleOptions),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      VendorName: optionalKey(Schema_String),
      ProductId: optionalKey(Schema_String),
      ListingName: optionalKey(Schema_String),
    }),
  );

export type DescribeRuleGroupMetadataResponse =
  typeof DescribeRuleGroupMetadataResponse.Type;

export const DescribeRuleGroupSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleGroupName: ResourceName,
      Description: optionalKey(Description),
      Summary: optionalKey(Summary),
    }),
  );

export type DescribeRuleGroupSummaryResponse =
  typeof DescribeRuleGroupSummaryResponse.Type;

export const GetAnalysisReportResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(Schema_String),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ReportTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AnalysisType: optionalKey(EnabledAnalysisType),
      NextToken: optionalKey(AnalysisReportNextToken),
      AnalysisReportResults: optionalKey(
        Schema_Array(AnalysisTypeReportResult),
      ),
    }),
  );

export type GetAnalysisReportResultsResponse =
  typeof GetAnalysisReportResultsResponse.Type;

export const ListResourcesInContextStoreRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContextStoreId: Schema_String,
      Filters: optionalKey(ContextFilters),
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
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListResourcesInContextStoreRequest =
  typeof ListResourcesInContextStoreRequest.Type;

export const ListResourcesInContextStoreResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceContexts: Schema_Array(ResourceContext),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListResourcesInContextStoreResponse =
  typeof ListResourcesInContextStoreResponse.Type;

export const ContainerAttributeFilterGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AttributeFilters: optionalKey(
        Schema_Array(ContainerAttributePredicate).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    }).annotate({ identifier: "ContainerAttributeFilterGroup" }),
);

export type ContainerAttributeFilterGroup =
  typeof ContainerAttributeFilterGroup.Type;

export const ProxySettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerProperties: Schema_Array(ListenerProperty),
    CertificateArn: optionalKey(ResourceArn),
    DomainName: optionalKey(ProxyDomainName),
  }).annotate({ identifier: "ProxySettings" }),
);

export type ProxySettings = typeof ProxySettings.Type;

export const FirewallPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallPolicyName: ResourceName,
    FirewallPolicyArn: ResourceArn,
    FirewallPolicyId: ResourceId,
    Description: optionalKey(Description),
    FirewallPolicyStatus: optionalKey(ResourceStatus),
    StatusMessage: optionalKey(ResourceStatusMessage),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    ConsumedStatelessRuleCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ConsumedStatefulRuleCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ConsumedStatefulDomainCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumberOfAssociations: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    Errors: optionalKey(
      Schema_Array(FirewallPolicyError).check(isMinLength(0), isMaxLength(10)),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FirewallPolicyResponse" }),
);

export type FirewallPolicyResponse = typeof FirewallPolicyResponse.Type;

export const FirewallPolicyV2Response = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallPolicyV2Name: ResourceName,
    FirewallPolicyV2Arn: ResourceArn,
    FirewallPolicyV2Id: ResourceId,
    Description: optionalKey(Description),
    FirewallPolicyV2Status: optionalKey(ResourceStatus),
    StatusMessage: optionalKey(ResourceStatusMessage),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    ConsumedFirewallRuleCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ConsumedIpsRuleCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ConsumedIpsDomainCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumberOfAssociations: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    Errors: optionalKey(
      Schema_Array(FirewallPolicyError).check(isMinLength(0), isMaxLength(10)),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FirewallPolicyV2Response" }),
);

export type FirewallPolicyV2Response = typeof FirewallPolicyV2Response.Type;

export const RuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleGroupArn: ResourceArn,
    RuleGroupName: ResourceName,
    RuleGroupId: ResourceId,
    Description: optionalKey(Description),
    Type: optionalKey(RuleGroupType),
    Capacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    RuleGroupStatus: optionalKey(ResourceStatus),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    ConsumedCapacity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumberOfAssociations: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    SourceMetadata: optionalKey(SourceMetadata),
    SnsTopic: optionalKey(ResourceArn),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AnalysisResults: optionalKey(Schema_Array(AnalysisResult)),
    SummaryConfiguration: optionalKey(SummaryConfiguration),
  }).annotate({ identifier: "RuleGroupResponse" }),
);

export type RuleGroupResponse = typeof RuleGroupResponse.Type;

export const DescribeProxyResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProxyName: optionalKey(ResourceName),
    ProxyArn: optionalKey(ResourceArn),
    ProxyConfigurationName: optionalKey(ResourceName),
    ProxyConfigurationArn: optionalKey(ResourceArn),
    NatGatewayId: optionalKey(NatGatewayId),
    ProxyState: optionalKey(ProxyState),
    ProxyModifyState: optionalKey(ProxyModifyState),
    ListenerProperties: optionalKey(Schema_Array(ListenerProperty)),
    TlsInterceptProperties: optionalKey(TlsInterceptProperties),
    VpcEndpointServiceName: optionalKey(Schema_String),
    PrivateDNSName: optionalKey(Schema_String),
    CreateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeleteTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureCode: optionalKey(Schema_String),
    FailureMessage: optionalKey(Schema_String),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }).annotate({ identifier: "DescribeProxyResource" }),
);

export type DescribeProxyResource = typeof DescribeProxyResource.Type;

export const Flow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceAddress: optionalKey(Address),
    DestinationAddress: optionalKey(Address),
    SourcePort: optionalKey(Port),
    DestinationPort: optionalKey(Port),
    Protocol: optionalKey(ProtocolString),
    Age: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    PacketCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ByteCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "Flow" }),
);

export type Flow = typeof Flow.Type;

export const FlowFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceAddress: optionalKey(Address),
    DestinationAddress: optionalKey(Address),
    SourcePort: optionalKey(Port),
    DestinationPort: optionalKey(Port),
    Protocols: optionalKey(Schema_Array(ProtocolString)),
  }).annotate({ identifier: "FlowFilter" }),
);

export type FlowFilter = typeof FlowFilter.Type;

export const Route53ResolvedIPValidation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Action: Route53ResolvedIPValidationAction,
      DNSFirewallRuleGroupId: DNSFirewallRuleGroupId,
      DNSExpiryExceptionPolicy: DNSExpiryExceptionPolicy,
      BypassDestinationValidationIPRanges: optionalKey(
        Schema_Array(Address).check(isMinLength(0), isMaxLength(100)),
      ),
      SourceIPRanges: optionalKey(
        Schema_Array(Address).check(isMinLength(0), isMaxLength(100)),
      ),
    }).annotate({ identifier: "Route53ResolvedIPValidation" }),
);

export type Route53ResolvedIPValidation =
  typeof Route53ResolvedIPValidation.Type;

export const StatefulRuleGroupReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Override: optionalKey(StatefulRuleGroupOverride),
    DeepThreatInspection: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "StatefulRuleGroupReference" }),
);

export type StatefulRuleGroupReference = typeof StatefulRuleGroupReference.Type;

export const LogDestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogType: LogType,
    LogDestinationType: LogDestinationType,
    LogDestination: LogDestinationMap,
  }).annotate({ identifier: "LogDestinationConfig" }),
);

export type LogDestinationConfig = typeof LogDestinationConfig.Type;

export const AZSyncState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attachment: optionalKey(Attachment),
  }).annotate({ identifier: "AZSyncState" }),
);

export type AZSyncState = typeof AZSyncState.Type;

export const CIDRSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailableCIDRCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    UtilizedCIDRCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    IPSetReferences: optionalKey(IPSetMetadataMap),
  }).annotate({ identifier: "CIDRSummary" }),
);

export type CIDRSummary = typeof CIDRSummary.Type;

export const IPSets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IPSet).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_18,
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
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "PortSets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PortSets = typeof PortSets.Type;

export const ContextSets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ContextSet).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "ContextSets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextSets = typeof ContextSets.Type;

export const StatefulRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: StatefulAction,
    Header: Header,
    RuleOptions: Schema_Array(RuleOption),
  }).annotate({ identifier: "StatefulRule" }),
);

export type StatefulRule = typeof StatefulRule.Type;

export const FirewallRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: FirewallRuleAction,
    ActionScope: ActionScope,
    Hook: HookKey,
    Protocol: FirewallRuleProtocol,
    SourceIPs: optionalKey(Source),
    DestIPs: optionalKey(Destination),
    SourcePorts: optionalKey(Port),
    DestPorts: optionalKey(Port),
    RuleOptions: optionalKey(Schema_Array(RuleOption)),
    AcceptPriorHooks: optionalKey(Schema_Boolean),
    AlertEnabled: optionalKey(Schema_Boolean),
    BypassIPSEnabled: optionalKey(Schema_Boolean),
    RuleMetadata: optionalKey(RuleMetadata),
  }).annotate({ identifier: "FirewallRule" }),
);

export type FirewallRule = typeof FirewallRule.Type;

export const ServerCertificateScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sources: optionalKey(Schema_Array(Address)),
    Destinations: optionalKey(Schema_Array(Address)),
    SourcePorts: optionalKey(Schema_Array(PortRange)),
    DestinationPorts: optionalKey(Schema_Array(PortRange)),
    Protocols: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    DomainMatch: optionalKey(DomainMatch),
    DecryptionAction: optionalKey(DecryptionAction),
    DeploymentMode: optionalKey(TLSInspectionScopeDeploymentMode),
  }).annotate({ identifier: "ServerCertificateScope" }),
);

export type ServerCertificateScope = typeof ServerCertificateScope.Type;

export const SyncStateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PerObjectStatus).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    Dimensions: Schema_Array(Dimension).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "PublishMetricAction" }),
);

export type PublishMetricAction = typeof PublishMetricAction.Type;

export const MatchAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sources: optionalKey(Schema_Array(Address)),
    Destinations: optionalKey(Schema_Array(Address)),
    SourcePorts: optionalKey(Schema_Array(PortRange)),
    DestinationPorts: optionalKey(Schema_Array(PortRange)),
    Protocols: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    TCPFlags: optionalKey(Schema_Array(TCPFlagField)),
  }).annotate({ identifier: "MatchAttributes" }),
);

export type MatchAttributes = typeof MatchAttributes.Type;

export const ReferenceSets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IPSetReferences: optionalKey(IPSetReferenceMap),
  }).annotate({ identifier: "ReferenceSets" }),
);

export type ReferenceSets = typeof ReferenceSets.Type;

export const DescribeFirewallMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallPolicyArn: optionalKey(ResourceArn),
      Description: optionalKey(Description),
      Status: optionalKey(FirewallStatusValue),
      SupportedAvailabilityZones: optionalKey(SupportedAvailabilityZones),
      TransitGatewayAttachmentId: optionalKey(TransitGatewayAttachmentId),
    }),
  );

export type DescribeFirewallMetadataResponse =
  typeof DescribeFirewallMetadataResponse.Type;

export const CreateTLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: UpdateToken,
      TLSInspectionConfigurationResponse: TLSInspectionConfigurationResponse,
    }),
  );

export type CreateTLSInspectionConfigurationResponse =
  typeof CreateTLSInspectionConfigurationResponse.Type;

export const DeleteTLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TLSInspectionConfigurationResponse: TLSInspectionConfigurationResponse,
    }),
  );

export type DeleteTLSInspectionConfigurationResponse =
  typeof DeleteTLSInspectionConfigurationResponse.Type;

export const UpdateTLSInspectionConfigurationResponse =
  CreateTLSInspectionConfigurationResponse;

export type UpdateTLSInspectionConfigurationResponse =
  typeof UpdateTLSInspectionConfigurationResponse.Type;

export const ContainerMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterArn: ResourceArn,
      AttributeFilters: optionalKey(Schema_Array(ContainerAttribute)),
      AttributeFilterGroups: optionalKey(
        Schema_Array(ContainerAttributeFilterGroup).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    }).annotate({ identifier: "ContainerMonitoringConfiguration" }),
  );

export type ContainerMonitoringConfiguration =
  typeof ContainerMonitoringConfiguration.Type;

export const CreateFirewallRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallName: ResourceName,
    FirewallPolicyArn: ResourceArn,
    VpcId: optionalKey(VpcId),
    SubnetMappings: optionalKey(Schema_Array(SubnetMapping)),
    DeleteProtection: optionalKey(Schema_Boolean.annotate({ default: false })),
    SubnetChangeProtection: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    FirewallPolicyChangeProtection: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Description: optionalKey(Description),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    EnabledAnalysisTypes: optionalKey(Schema_Array(EnabledAnalysisType)),
    TransitGatewayId: optionalKey(TransitGatewayId),
    AvailabilityZoneMappings: optionalKey(
      Schema_Array(AvailabilityZoneMapping),
    ),
    AvailabilityZoneChangeProtection: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    IgwFirewallConfiguration: optionalKey(IgwFirewallConfiguration),
    NatGatewayCreateMappings: optionalKey(
      Schema_Array(NatGatewayCreateMapping).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
    ProxySettings: optionalKey(ProxySettings),
    VpcEndpoint: optionalKey(VpcEndpoint),
    TransparentFilteringNatScope: optionalKey(TransparentFilteringNatScope),
  }),
);

export type CreateFirewallRequest = typeof CreateFirewallRequest.Type;

export const UpdateProxySettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallArn: optionalKey(ResourceArn),
    FirewallName: optionalKey(ResourceName),
    UpdateToken: optionalKey(UpdateToken),
    ProxySettings: optionalKey(ProxySettings),
  }),
);

export type UpdateProxySettingsRequest = typeof UpdateProxySettingsRequest.Type;

export const UpdateProxySettingsResponse = UpdateProxySettingsRequest;

export type UpdateProxySettingsResponse =
  typeof UpdateProxySettingsResponse.Type;

export const Firewall = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallName: optionalKey(ResourceName),
    FirewallArn: optionalKey(ResourceArn),
    FirewallPolicyArn: ResourceArn,
    VpcId: VpcId,
    SubnetMappings: Schema_Array(SubnetMapping),
    DeleteProtection: optionalKey(Schema_Boolean.annotate({ default: false })),
    SubnetChangeProtection: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    FirewallPolicyChangeProtection: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Description: optionalKey(Description),
    FirewallId: ResourceId,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    NumberOfAssociations: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EnabledAnalysisTypes: optionalKey(Schema_Array(EnabledAnalysisType)),
    TransitGatewayId: optionalKey(TransitGatewayId),
    TransitGatewayOwnerAccountId: optionalKey(AWSAccountId),
    AvailabilityZoneMappings: optionalKey(
      Schema_Array(AvailabilityZoneMapping),
    ),
    AvailabilityZoneChangeProtection: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    IgwFirewallConfiguration: optionalKey(IgwFirewallConfiguration),
    NatGatewayCreateMappings: optionalKey(
      Schema_Array(NatGatewayCreateMapping).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
    ProxySettings: optionalKey(ProxySettings),
    VpcEndpoint: optionalKey(VpcEndpoint),
    ContextStoreId: optionalKey(Schema_String),
    ContextStoreOwnerAccountId: optionalKey(AWSAccountId),
    TransparentFilteringNatScope: optionalKey(TransparentFilteringNatScope),
  }).annotate({ identifier: "Firewall" }),
);

export type Firewall = typeof Firewall.Type;

export const CreateFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyResponse: FirewallPolicyResponse,
    }),
);

export type CreateFirewallPolicyResponse =
  typeof CreateFirewallPolicyResponse.Type;

export const DeleteFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallPolicyResponse: FirewallPolicyResponse,
    }),
);

export type DeleteFirewallPolicyResponse =
  typeof DeleteFirewallPolicyResponse.Type;

export const UpdateFirewallPolicyResponse = CreateFirewallPolicyResponse;

export type UpdateFirewallPolicyResponse =
  typeof UpdateFirewallPolicyResponse.Type;

export const CreateFirewallPolicyV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyV2Response: FirewallPolicyV2Response,
    }),
);

export type CreateFirewallPolicyV2Response =
  typeof CreateFirewallPolicyV2Response.Type;

export const DeleteFirewallPolicyV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallPolicyV2Response: FirewallPolicyV2Response,
    }),
);

export type DeleteFirewallPolicyV2Response =
  typeof DeleteFirewallPolicyV2Response.Type;

export const UpdateFirewallPolicyV2Response = CreateFirewallPolicyV2Response;

export type UpdateFirewallPolicyV2Response =
  typeof UpdateFirewallPolicyV2Response.Type;

export const CreateRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdateToken: UpdateToken,
    RuleGroupResponse: RuleGroupResponse,
  }),
);

export type CreateRuleGroupResponse = typeof CreateRuleGroupResponse.Type;

export const DeleteRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleGroupResponse: RuleGroupResponse,
  }),
);

export type DeleteRuleGroupResponse = typeof DeleteRuleGroupResponse.Type;

export const UpdateRuleGroupResponse = CreateRuleGroupResponse;

export type UpdateRuleGroupResponse = typeof UpdateRuleGroupResponse.Type;

export const DescribeProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Proxy: optionalKey(DescribeProxyResource),
    UpdateToken: optionalKey(UpdateToken),
  }),
);

export type DescribeProxyResponse = typeof DescribeProxyResponse.Type;

export const ListFlowOperationResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      VpcEndpointAssociationArn: optionalKey(ResourceArn),
      VpcEndpointId: optionalKey(VpcEndpointId),
      FlowOperationId: optionalKey(FlowOperationId),
      FlowOperationStatus: optionalKey(FlowOperationStatus),
      StatusMessage: optionalKey(StatusReason),
      FlowRequestTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Flows: optionalKey(Schema_Array(Flow)),
      NextToken: optionalKey(PaginationToken),
    }),
  );

export type ListFlowOperationResultsResponse =
  typeof ListFlowOperationResultsResponse.Type;

export const StartFlowCaptureRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallArn: ResourceArn,
    AvailabilityZone: optionalKey(Schema_String),
    AvailabilityZoneId: optionalKey(Schema_String),
    VpcEndpointAssociationArn: optionalKey(ResourceArn),
    VpcEndpointId: optionalKey(VpcEndpointId),
    MinimumFlowAgeInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    FlowFilters: Schema_Array(FlowFilter),
  }),
);

export type StartFlowCaptureRequest = typeof StartFlowCaptureRequest.Type;

export const StartFlowFlushRequest = StartFlowCaptureRequest;

export type StartFlowFlushRequest = typeof StartFlowFlushRequest.Type;

export const FlowOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumFlowAgeInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    FlowFilters: optionalKey(Schema_Array(FlowFilter)),
  }).annotate({ identifier: "FlowOperation" }),
);

export type FlowOperation = typeof FlowOperation.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogDestinationConfigs: Schema_Array(LogDestinationConfig),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const AssociationSyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AZSyncState).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AssociationSyncState",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssociationSyncState = typeof AssociationSyncState.Type;

export const CapacityUsageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CIDRs: optionalKey(CIDRSummary),
  }).annotate({ identifier: "CapacityUsageSummary" }),
);

export type CapacityUsageSummary = typeof CapacityUsageSummary.Type;

export const PolicyVariables = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleVariables: optionalKey(IPSets),
  }).annotate({ identifier: "PolicyVariables" }),
);

export type PolicyVariables = typeof PolicyVariables.Type;

export const RuleVariables = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IPSets: optionalKey(IPSets),
    PortSets: optionalKey(PortSets),
    ContextSets: optionalKey(ContextSets),
  }).annotate({ identifier: "RuleVariables" }),
);

export type RuleVariables = typeof RuleVariables.Type;

export const FirewallRulesSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RulesString: optionalKey(RulesString),
    FirewallRules: optionalKey(Schema_Array(FirewallRule)),
    RulesSourceList: optionalKey(RulesSourceList),
  }).annotate({ identifier: "FirewallRulesSource" }),
);

export type FirewallRulesSource = typeof FirewallRulesSource.Type;

export const ServerCertificateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerCertificates: optionalKey(Schema_Array(ServerCertificate)),
      Scopes: optionalKey(Schema_Array(ServerCertificateScope)),
      CertificateAuthorityArn: optionalKey(ResourceArn),
      CheckCertificateRevocationStatus: optionalKey(
        CheckCertificateRevocationStatusActions,
      ),
      DefaultDecryptionBehavior: optionalKey(DecryptionAction),
    }).annotate({ identifier: "ServerCertificateConfiguration" }),
);

export type ServerCertificateConfiguration =
  typeof ServerCertificateConfiguration.Type;

export const SyncState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attachment: optionalKey(Attachment),
    Config: optionalKey(SyncStateConfig),
    AddressTranslations: optionalKey(AddressTranslations),
    NatGatewayAttachments: optionalKey(Schema_Array(NatGatewayAttachment)),
  }).annotate({ identifier: "SyncState" }),
);

export type SyncState = typeof SyncState.Type;

export const ActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PublishMetricAction: optionalKey(PublishMetricAction),
  }).annotate({ identifier: "ActionDefinition" }),
);

export type ActionDefinition = typeof ActionDefinition.Type;

export const RuleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchAttributes: MatchAttributes,
    Actions: Schema_Array(Schema_String),
  }).annotate({ identifier: "RuleDefinition" }),
);

export type RuleDefinition = typeof RuleDefinition.Type;

export const CreateContainerAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerAssociationName: ResourceName,
      Description: optionalKey(Description),
      Type: ContainerMonitoringType,
      ContainerMonitoringConfigurations: Schema_Array(
        ContainerMonitoringConfiguration,
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type CreateContainerAssociationRequest =
  typeof CreateContainerAssociationRequest.Type;

export const CreateContainerAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerAssociationName: optionalKey(ResourceName),
      ContainerAssociationArn: optionalKey(ResourceArn),
      Description: optionalKey(Description),
      Type: optionalKey(ContainerMonitoringType),
      ContainerMonitoringConfigurations: optionalKey(
        Schema_Array(ContainerMonitoringConfiguration),
      ),
      Status: optionalKey(ContainerAssociationStatus),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      UpdateToken: optionalKey(UpdateToken),
    }),
  );

export type CreateContainerAssociationResponse =
  typeof CreateContainerAssociationResponse.Type;

export const DescribeContainerAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerAssociationName: optionalKey(ResourceName),
      ContainerAssociationArn: optionalKey(ResourceArn),
      Description: optionalKey(Description),
      Type: optionalKey(ContainerMonitoringType),
      ContainerMonitoringConfigurations: optionalKey(
        Schema_Array(ContainerMonitoringConfiguration),
      ),
      Status: optionalKey(ContainerAssociationStatus),
      ResolvedCidrCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
      LastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      UpdateToken: optionalKey(UpdateToken),
    }),
  );

export type DescribeContainerAssociationResponse =
  typeof DescribeContainerAssociationResponse.Type;

export const UpdateContainerAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContainerAssociationName: optionalKey(ResourceName),
      ContainerAssociationArn: optionalKey(ResourceArn),
      Description: optionalKey(Description),
      Type: ContainerMonitoringType,
      ContainerMonitoringConfigurations: Schema_Array(
        ContainerMonitoringConfiguration,
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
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

export const DescribeFlowOperationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      VpcEndpointAssociationArn: optionalKey(ResourceArn),
      VpcEndpointId: optionalKey(VpcEndpointId),
      FlowOperationId: optionalKey(FlowOperationId),
      FlowOperationType: optionalKey(FlowOperationType),
      FlowOperationStatus: optionalKey(FlowOperationStatus),
      StatusMessage: optionalKey(StatusReason),
      FlowRequestTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FlowOperation: optionalKey(FlowOperation),
    }),
);

export type DescribeFlowOperationResponse =
  typeof DescribeFlowOperationResponse.Type;

export const DescribeLoggingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      LoggingConfiguration: optionalKey(LoggingConfiguration),
      EnableMonitoringDashboard: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeLoggingConfigurationResponse =
  typeof DescribeLoggingConfigurationResponse.Type;

export const UpdateLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      FirewallType: optionalKey(FirewallType),
      LoggingConfiguration: optionalKey(LoggingConfiguration),
      EnableMonitoringDashboard: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateLoggingConfigurationRequest =
  typeof UpdateLoggingConfigurationRequest.Type;

export const UpdateLoggingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FirewallArn: optionalKey(ResourceArn),
      FirewallName: optionalKey(ResourceName),
      LoggingConfiguration: optionalKey(LoggingConfiguration),
      EnableMonitoringDashboard: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateLoggingConfigurationResponse =
  typeof UpdateLoggingConfigurationResponse.Type;

export const VpcEndpointAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: FirewallStatusValue,
      AssociationSyncState: optionalKey(AssociationSyncState),
    }).annotate({ identifier: "VpcEndpointAssociationStatus" }),
);

export type VpcEndpointAssociationStatus =
  typeof VpcEndpointAssociationStatus.Type;

export const IpsRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RulesSource: IpsRulesSource,
    RuleVariables: optionalKey(RuleVariables),
    ReferenceSets: optionalKey(ReferenceSets),
  }).annotate({ identifier: "IpsRuleGroup" }),
);

export type IpsRuleGroup = typeof IpsRuleGroup.Type;

export const FirewallRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RulesSource: FirewallRulesSource,
    RuleVariables: optionalKey(RuleVariables),
    ReferenceSets: optionalKey(ReferenceSets),
  }).annotate({ identifier: "FirewallRuleGroup" }),
);

export type FirewallRuleGroup = typeof FirewallRuleGroup.Type;

export const TLSInspectionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServerCertificateConfigurations: optionalKey(
      Schema_Array(ServerCertificateConfiguration),
    ),
  }).annotate({ identifier: "TLSInspectionConfiguration" }),
);

export type TLSInspectionConfiguration = typeof TLSInspectionConfiguration.Type;

export const SyncStates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SyncState).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "SyncStates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SyncStates = typeof SyncStates.Type;

export const CustomAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionName: ActionName,
    ActionDefinition: ActionDefinition,
  }).annotate({ identifier: "CustomAction" }),
);

export type CustomAction = typeof CustomAction.Type;

export const StatelessRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleDefinition: RuleDefinition,
    Priority: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "StatelessRule" }),
);

export type StatelessRule = typeof StatelessRule.Type;

export const CreateVpcEndpointAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcEndpointAssociation: optionalKey(VpcEndpointAssociation),
      VpcEndpointAssociationStatus: optionalKey(VpcEndpointAssociationStatus),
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

export const IpsRuleGroupEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(ResourceArn),
    InlineRuleGroup: optionalKey(IpsRuleGroup),
    Override: optionalKey(IpsRuleGroupOverride),
  }).annotate({ identifier: "IpsRuleGroupEntry" }),
);

export type IpsRuleGroupEntry = typeof IpsRuleGroupEntry.Type;

export const FirewallRuleGroupEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    ResourceArn: optionalKey(ResourceArn),
    InlineRuleGroup: optionalKey(FirewallRuleGroup),
  }).annotate({ identifier: "FirewallRuleGroupEntry" }),
);

export type FirewallRuleGroupEntry = typeof FirewallRuleGroupEntry.Type;

export const CreateTLSInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TLSInspectionConfigurationName: ResourceName,
      TLSInspectionConfiguration: TLSInspectionConfiguration,
      Description: optionalKey(Description),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
  );

export type CreateTLSInspectionConfigurationRequest =
  typeof CreateTLSInspectionConfigurationRequest.Type;

export const DescribeTLSInspectionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: UpdateToken,
      TLSInspectionConfiguration: optionalKey(TLSInspectionConfiguration),
      TLSInspectionConfigurationResponse: TLSInspectionConfigurationResponse,
    }),
  );

export type DescribeTLSInspectionConfigurationResponse =
  typeof DescribeTLSInspectionConfigurationResponse.Type;

export const UpdateTLSInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TLSInspectionConfigurationArn: optionalKey(ResourceArn),
      TLSInspectionConfigurationName: optionalKey(ResourceName),
      TLSInspectionConfiguration: TLSInspectionConfiguration,
      Description: optionalKey(Description),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
      UpdateToken: UpdateToken,
    }),
  );

export type UpdateTLSInspectionConfigurationRequest =
  typeof UpdateTLSInspectionConfigurationRequest.Type;

export const FirewallStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: FirewallStatusValue,
    ConfigurationSyncStateSummary: ConfigurationSyncState,
    SyncStates: optionalKey(SyncStates),
    CapacityUsageSummary: optionalKey(CapacityUsageSummary),
    TransitGatewayAttachmentSyncState: optionalKey(
      TransitGatewayAttachmentSyncState,
    ),
    ContextStoreSyncState: optionalKey(ContextStoreSyncState),
  }).annotate({ identifier: "FirewallStatus" }),
);

export type FirewallStatus = typeof FirewallStatus.Type;

export const FirewallPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatelessRuleGroupReferences: optionalKey(
      Schema_Array(StatelessRuleGroupReference),
    ),
    StatelessDefaultActions: Schema_Array(Schema_String),
    StatelessFragmentDefaultActions: Schema_Array(Schema_String),
    StatelessCustomActions: optionalKey(Schema_Array(CustomAction)),
    StatefulRuleGroupReferences: optionalKey(
      Schema_Array(StatefulRuleGroupReference),
    ),
    StatefulDefaultActions: optionalKey(Schema_Array(Schema_String)),
    StatefulEngineOptions: optionalKey(StatefulEngineOptions),
    TLSInspectionConfigurationArn: optionalKey(ResourceArn),
    PolicyVariables: optionalKey(PolicyVariables),
    EnableTLSSessionHolding: optionalKey(Schema_Boolean),
    Route53ResolvedIPValidation: optionalKey(Route53ResolvedIPValidation),
  }).annotate({ identifier: "FirewallPolicy" }),
);

export type FirewallPolicy = typeof FirewallPolicy.Type;

export const StatelessRulesAndCustomActions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StatelessRules: Schema_Array(StatelessRule),
      CustomActions: optionalKey(Schema_Array(CustomAction)),
    }).annotate({ identifier: "StatelessRulesAndCustomActions" }),
);

export type StatelessRulesAndCustomActions =
  typeof StatelessRulesAndCustomActions.Type;

export const FirewallPolicyV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirewallRuleGroupEntries: optionalKey(Schema_Array(FirewallRuleGroupEntry)),
    IpsRuleGroupEntries: optionalKey(Schema_Array(IpsRuleGroupEntry)),
    PolicyMode: optionalKey(PolicyMode),
    FirewallDefaultAction: optionalKey(PolicyDefaultAction),
    StatefulEngineOptions: optionalKey(StatefulEngineOptionsV2),
    TLSInspectionConfigurationArn: optionalKey(ResourceArn),
    PolicyVariables: optionalKey(PolicyVariables),
    Route53ResolvedIPValidation: optionalKey(Route53ResolvedIPValidation),
  }).annotate({ identifier: "FirewallPolicyV2" }),
);

export type FirewallPolicyV2 = typeof FirewallPolicyV2.Type;

export const CreateFirewallResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Firewall: optionalKey(Firewall),
    FirewallStatus: optionalKey(FirewallStatus),
  }),
);

export type CreateFirewallResponse = typeof CreateFirewallResponse.Type;

export const DeleteFirewallResponse = CreateFirewallResponse;

export type DeleteFirewallResponse = typeof DeleteFirewallResponse.Type;

export const DescribeFirewallResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdateToken: optionalKey(UpdateToken),
    Firewall: optionalKey(Firewall),
    FirewallStatus: optionalKey(FirewallStatus),
  }),
);

export type DescribeFirewallResponse = typeof DescribeFirewallResponse.Type;

export const CreateFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallPolicyName: ResourceName,
      FirewallPolicy: FirewallPolicy,
      Description: optionalKey(Description),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
);

export type CreateFirewallPolicyRequest =
  typeof CreateFirewallPolicyRequest.Type;

export const DescribeFirewallPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyResponse: FirewallPolicyResponse,
      FirewallPolicy: optionalKey(FirewallPolicy),
    }),
);

export type DescribeFirewallPolicyResponse =
  typeof DescribeFirewallPolicyResponse.Type;

export const UpdateFirewallPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyArn: optionalKey(ResourceArn),
      FirewallPolicyName: optionalKey(ResourceName),
      FirewallPolicy: FirewallPolicy,
      Description: optionalKey(Description),
      DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
);

export type UpdateFirewallPolicyRequest =
  typeof UpdateFirewallPolicyRequest.Type;

export const RulesSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RulesString: optionalKey(RulesString),
    RulesSourceList: optionalKey(RulesSourceList),
    StatefulRules: optionalKey(Schema_Array(StatefulRule)),
    StatelessRulesAndCustomActions: optionalKey(StatelessRulesAndCustomActions),
  }).annotate({ identifier: "RulesSource" }),
);

export type RulesSource = typeof RulesSource.Type;

export const CreateFirewallPolicyV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FirewallPolicyV2Name: ResourceName,
      FirewallPolicyV2: FirewallPolicyV2,
      Description: optionalKey(Description),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
);

export type CreateFirewallPolicyV2Request =
  typeof CreateFirewallPolicyV2Request.Type;

export const DescribeFirewallPolicyV2Response =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyV2Response: FirewallPolicyV2Response,
      FirewallPolicyV2: optionalKey(FirewallPolicyV2),
    }),
  );

export type DescribeFirewallPolicyV2Response =
  typeof DescribeFirewallPolicyV2Response.Type;

export const UpdateFirewallPolicyV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateToken: UpdateToken,
      FirewallPolicyV2Arn: optionalKey(ResourceArn),
      FirewallPolicyV2Name: optionalKey(ResourceName),
      FirewallPolicyV2: FirewallPolicyV2,
      Description: optionalKey(Description),
      DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
);

export type UpdateFirewallPolicyV2Request =
  typeof UpdateFirewallPolicyV2Request.Type;

export const RuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleVariables: optionalKey(RuleVariables),
    ReferenceSets: optionalKey(ReferenceSets),
    RulesSource: RulesSource,
    StatefulRuleOptions: optionalKey(StatefulRuleOptions),
  }).annotate({ identifier: "RuleGroup" }),
);

export type RuleGroup = typeof RuleGroup.Type;

export const CreateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleGroupName: ResourceName,
    RuleGroup: optionalKey(RuleGroup),
    FirewallRuleGroup: optionalKey(FirewallRuleGroup),
    IpsRuleGroup: optionalKey(IpsRuleGroup),
    Rules: optionalKey(RulesString),
    Type: RuleGroupType,
    Description: optionalKey(Description),
    Capacity: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    SourceMetadata: optionalKey(SourceMetadata),
    AnalyzeRuleGroup: optionalKey(Schema_Boolean.annotate({ default: false })),
    SummaryConfiguration: optionalKey(SummaryConfiguration),
  }),
);

export type CreateRuleGroupRequest = typeof CreateRuleGroupRequest.Type;

export const DescribeRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdateToken: UpdateToken,
    RuleGroup: optionalKey(RuleGroup),
    FirewallRuleGroup: optionalKey(FirewallRuleGroup),
    IpsRuleGroup: optionalKey(IpsRuleGroup),
    RuleGroupResponse: RuleGroupResponse,
  }),
);

export type DescribeRuleGroupResponse = typeof DescribeRuleGroupResponse.Type;

export const UpdateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UpdateToken: UpdateToken,
    RuleGroupArn: optionalKey(ResourceArn),
    RuleGroupName: optionalKey(ResourceName),
    RuleGroup: optionalKey(RuleGroup),
    FirewallRuleGroup: optionalKey(FirewallRuleGroup),
    IpsRuleGroup: optionalKey(IpsRuleGroup),
    Rules: optionalKey(RulesString),
    Type: optionalKey(RuleGroupType),
    Description: optionalKey(Description),
    DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    SourceMetadata: optionalKey(SourceMetadata),
    AnalyzeRuleGroup: optionalKey(Schema_Boolean.annotate({ default: false })),
    SummaryConfiguration: optionalKey(SummaryConfiguration),
  }),
);

export type UpdateRuleGroupRequest = typeof UpdateRuleGroupRequest.Type;
