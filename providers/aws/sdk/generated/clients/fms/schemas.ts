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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9A-Z-]{36}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9A-Z]{22}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{1,2}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(af|ap|ca|eu|il|me|mx|sa|us|cn|us-gov)-\\w+-\\d+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=,+\\-@]*)$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^((?!\\\\[nr]).)+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@*\\\\]*)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-f0-9:./]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

export const InternalErrorException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InternalErrorException = typeof InternalErrorException.Type;

export const InvalidInputException = InternalErrorException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const InvalidOperationException = InternalErrorException;

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const LimitExceededException = InternalErrorException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = InternalErrorException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteNotificationChannelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DeleteNotificationChannelRequest =
  typeof DeleteNotificationChannelRequest.Type;

export const DisassociateAdminAccountRequest = DeleteNotificationChannelRequest;

export type DisassociateAdminAccountRequest =
  typeof DisassociateAdminAccountRequest.Type;

export const GetAdminAccountRequest = DeleteNotificationChannelRequest;

export type GetAdminAccountRequest = typeof GetAdminAccountRequest.Type;

export const GetNotificationChannelRequest = DeleteNotificationChannelRequest;

export type GetNotificationChannelRequest =
  typeof GetNotificationChannelRequest.Type;

export const InvalidTypeException = InternalErrorException;

export type InvalidTypeException = typeof InvalidTypeException.Type;

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof AWSAccountId.Type;

export const ThirdPartyFirewall = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PALO_ALTO_NETWORKS_CLOUD_NGFW"),
    Schema_Literal("FORTIGATE_CLOUD_NATIVE_FIREWALL"),
  ]).annotate({ identifier: "ThirdPartyFirewall" }),
);

export type ThirdPartyFirewall = typeof ThirdPartyFirewall.Type;

export const ThirdPartyFirewallAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ONBOARDING"),
      Schema_Literal("ONBOARD_COMPLETE"),
      Schema_Literal("OFFBOARDING"),
      Schema_Literal("OFFBOARD_COMPLETE"),
      Schema_Literal("NOT_EXIST"),
    ]).annotate({ identifier: "ThirdPartyFirewallAssociationStatus" }),
  );

export type ThirdPartyFirewallAssociationStatus =
  typeof ThirdPartyFirewallAssociationStatus.Type;

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "Identifier" }),
  ),
);

export type Identifier = typeof Identifier.Type;

export const ListId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "ListId" }),
  ),
);

export type ListId = typeof ListId.Type;

export const PolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "PolicyId" }),
  ),
);

export type PolicyId = typeof PolicyId.Type;

export const Base62Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(22),
    Schema_isMaxCodePoints(22),
    schemaPattern_4.annotate({ identifier: "Base62Id" }),
  ),
);

export type Base62Id = typeof Base62Id.Type;

export const AccountRoleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("READY"),
    Schema_Literal("CREATING"),
    Schema_Literal("PENDING_DELETION"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "AccountRoleStatus" }),
);

export type AccountRoleStatus = typeof AccountRoleStatus.Type;

export const OrganizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONBOARDING"),
    Schema_Literal("ONBOARDING_COMPLETE"),
    Schema_Literal("OFFBOARDING"),
    Schema_Literal("OFFBOARDING_COMPLETE"),
  ]).annotate({ identifier: "OrganizationStatus" }),
);

export type OrganizationStatus = typeof OrganizationStatus.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_2.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const SecurityServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WAF"),
    Schema_Literal("WAFV2"),
    Schema_Literal("SHIELD_ADVANCED"),
    Schema_Literal("SECURITY_GROUPS_COMMON"),
    Schema_Literal("SECURITY_GROUPS_CONTENT_AUDIT"),
    Schema_Literal("SECURITY_GROUPS_USAGE_AUDIT"),
    Schema_Literal("NETWORK_FIREWALL"),
    Schema_Literal("DNS_FIREWALL"),
    Schema_Literal("THIRD_PARTY_FIREWALL"),
    Schema_Literal("IMPORT_NETWORK_FIREWALL"),
    Schema_Literal("NETWORK_ACL_COMMON"),
  ]).annotate({ identifier: "SecurityServiceType" }),
);

export type SecurityServiceType = typeof SecurityServiceType.Type;

export const MarketplaceSubscriptionOnboardingStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("NO_SUBSCRIPTION"),
      Schema_Literal("NOT_COMPLETE"),
      Schema_Literal("COMPLETE"),
    ]).annotate({ identifier: "MarketplaceSubscriptionOnboardingStatus" }),
  );

export type MarketplaceSubscriptionOnboardingStatus =
  typeof MarketplaceSubscriptionOnboardingStatus.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "ResourceType" }),
  ),
);

export type ResourceType = typeof ResourceType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const FailedItemReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_VALID_ARN"),
    Schema_Literal("NOT_VALID_PARTITION"),
    Schema_Literal("NOT_VALID_REGION"),
    Schema_Literal("NOT_VALID_SERVICE"),
    Schema_Literal("NOT_VALID_RESOURCE_TYPE"),
    Schema_Literal("NOT_VALID_ACCOUNT_ID"),
  ]).annotate({ identifier: "FailedItemReason" }),
);

export type FailedItemReason = typeof FailedItemReason.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const UpdateToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "UpdateToken" }),
  ),
);

export type UpdateToken = typeof UpdateToken.Type;

export const PolicyUpdateToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "PolicyUpdateToken" }),
  ),
);

export type PolicyUpdateToken = typeof PolicyUpdateToken.Type;

export const ResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "ResourceDescription" }),
  ),
);

export type ResourceDescription = typeof ResourceDescription.Type;

export const CustomerPolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("OUT_OF_ADMIN_SCOPE"),
  ]).annotate({ identifier: "CustomerPolicyStatus" }),
);

export type CustomerPolicyStatus = typeof CustomerPolicyStatus.Type;

export const ResourceTagLogicalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("AND"), Schema_Literal("OR")]).annotate({
    identifier: "ResourceTagLogicalOperator",
  }),
);

export type ResourceTagLogicalOperator = typeof ResourceTagLogicalOperator.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_2.annotate({ identifier: "Protocol" }),
  ),
);

export type Protocol = typeof Protocol.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ResourceSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("OUT_OF_ADMIN_SCOPE"),
  ]).annotate({ identifier: "ResourceSetStatus" }),
);

export type ResourceSetStatus = typeof ResourceSetStatus.Type;

export const LengthBoundedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "LengthBoundedString",
    }),
  ),
);

export type LengthBoundedString = typeof LengthBoundedString.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const FirewallPolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "FirewallPolicyId" }),
  ),
);

export type FirewallPolicyId = typeof FirewallPolicyId.Type;

export const FirewallPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "FirewallPolicyName" }),
  ),
);

export type FirewallPolicyName = typeof FirewallPolicyName.Type;

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(68),
    schemaPattern_6.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof OrganizationalUnitId.Type;

export const AWSRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(32),
    schemaPattern_7.annotate({ identifier: "AWSRegion" }),
  ),
);

export type AWSRegion = typeof AWSRegion.Type;

export const ViolationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WEB_ACL_MISSING_RULE_GROUP"),
    Schema_Literal("RESOURCE_MISSING_WEB_ACL"),
    Schema_Literal("RESOURCE_INCORRECT_WEB_ACL"),
    Schema_Literal("RESOURCE_MISSING_SHIELD_PROTECTION"),
    Schema_Literal("RESOURCE_MISSING_WEB_ACL_OR_SHIELD_PROTECTION"),
    Schema_Literal("RESOURCE_MISSING_SECURITY_GROUP"),
    Schema_Literal("RESOURCE_VIOLATES_AUDIT_SECURITY_GROUP"),
    Schema_Literal("SECURITY_GROUP_UNUSED"),
    Schema_Literal("SECURITY_GROUP_REDUNDANT"),
    Schema_Literal("FMS_CREATED_SECURITY_GROUP_EDITED"),
    Schema_Literal("MISSING_FIREWALL"),
    Schema_Literal("MISSING_FIREWALL_SUBNET_IN_AZ"),
    Schema_Literal("MISSING_EXPECTED_ROUTE_TABLE"),
    Schema_Literal("NETWORK_FIREWALL_POLICY_MODIFIED"),
    Schema_Literal("FIREWALL_SUBNET_IS_OUT_OF_SCOPE"),
    Schema_Literal("INTERNET_GATEWAY_MISSING_EXPECTED_ROUTE"),
    Schema_Literal("FIREWALL_SUBNET_MISSING_EXPECTED_ROUTE"),
    Schema_Literal("UNEXPECTED_FIREWALL_ROUTES"),
    Schema_Literal("UNEXPECTED_TARGET_GATEWAY_ROUTES"),
    Schema_Literal("TRAFFIC_INSPECTION_CROSSES_AZ_BOUNDARY"),
    Schema_Literal("INVALID_ROUTE_CONFIGURATION"),
    Schema_Literal("MISSING_TARGET_GATEWAY"),
    Schema_Literal("INTERNET_TRAFFIC_NOT_INSPECTED"),
    Schema_Literal("BLACK_HOLE_ROUTE_DETECTED"),
    Schema_Literal("BLACK_HOLE_ROUTE_DETECTED_IN_FIREWALL_SUBNET"),
    Schema_Literal("RESOURCE_MISSING_DNS_FIREWALL"),
    Schema_Literal("ROUTE_HAS_OUT_OF_SCOPE_ENDPOINT"),
    Schema_Literal("FIREWALL_SUBNET_MISSING_VPCE_ENDPOINT"),
    Schema_Literal("INVALID_NETWORK_ACL_ENTRY"),
    Schema_Literal("WEB_ACL_CONFIGURATION_OR_SCOPE_OF_USE"),
  ]).annotate({ identifier: "ViolationReason" }),
);

export type ViolationReason = typeof ViolationReason.Type;

export const DetailedInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_8.annotate({ identifier: "DetailedInfo" }),
  ),
);

export type DetailedInfo = typeof DetailedInfo.Type;

export const ManagedServiceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(30000),
    schemaPattern_9.annotate({ identifier: "ManagedServiceData" }),
  ),
);

export type ManagedServiceData = typeof ManagedServiceData.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const CustomerPolicyScopeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "CustomerPolicyScopeId" }),
  ),
);

export type CustomerPolicyScopeId = typeof CustomerPolicyScopeId.Type;

export const PolicyComplianceStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPLIANT"),
    Schema_Literal("NON_COMPLIANT"),
  ]).annotate({ identifier: "PolicyComplianceStatusType" }),
);

export type PolicyComplianceStatusType = typeof PolicyComplianceStatusType.Type;

export const ViolationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "ViolationTarget" }),
  ),
);

export type ViolationTarget = typeof ViolationTarget.Type;

export const TargetViolationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "TargetViolationReason" }),
  ),
);

export type TargetViolationReason = typeof TargetViolationReason.Type;

export const FirewallDeploymentModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CENTRALIZED"),
    Schema_Literal("DISTRIBUTED"),
  ]).annotate({ identifier: "FirewallDeploymentModel" }),
);

export type FirewallDeploymentModel = typeof FirewallDeploymentModel.Type;

export const RemediationActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("REMOVE"), Schema_Literal("MODIFY")]).annotate({
    identifier: "RemediationActionType",
  }),
);

export type RemediationActionType = typeof RemediationActionType.Type;

export const RemediationActionDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_11.annotate({ identifier: "RemediationActionDescription" }),
    ),
);

export type RemediationActionDescription =
  typeof RemediationActionDescription.Type;

export const NetworkFirewallAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_13.annotate({ identifier: "NetworkFirewallAction" }),
  ),
);

export type NetworkFirewallAction = typeof NetworkFirewallAction.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IPV4"),
    Schema_Literal("IPV6"),
    Schema_Literal("PREFIX_LIST"),
  ]).annotate({ identifier: "DestinationType" }),
);

export type DestinationType = typeof DestinationType.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GATEWAY"),
    Schema_Literal("CARRIER_GATEWAY"),
    Schema_Literal("INSTANCE"),
    Schema_Literal("LOCAL_GATEWAY"),
    Schema_Literal("NAT_GATEWAY"),
    Schema_Literal("NETWORK_INTERFACE"),
    Schema_Literal("VPC_ENDPOINT"),
    Schema_Literal("VPC_PEERING_CONNECTION"),
    Schema_Literal("EGRESS_ONLY_INTERNET_GATEWAY"),
    Schema_Literal("TRANSIT_GATEWAY"),
  ]).annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const CIDR = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_14.annotate({ identifier: "CIDR" }),
  ),
);

export type CIDR = typeof CIDR.Type;

export const EntryViolationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MISSING_EXPECTED_ENTRY"),
    Schema_Literal("INCORRECT_ENTRY_ORDER"),
    Schema_Literal("ENTRY_CONFLICT"),
  ]).annotate({ identifier: "EntryViolationReason" }),
);

export type EntryViolationReason = typeof EntryViolationReason.Type;

export const NetworkFirewallResourceName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_15.annotate({ identifier: "NetworkFirewallResourceName" }),
    ),
);

export type NetworkFirewallResourceName =
  typeof NetworkFirewallResourceName.Type;

export const RuleOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STRICT_ORDER"),
    Schema_Literal("DEFAULT_ACTION_ORDER"),
  ]).annotate({ identifier: "RuleOrder" }),
);

export type RuleOrder = typeof RuleOrder.Type;

export const StreamExceptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DROP"),
    Schema_Literal("CONTINUE"),
    Schema_Literal("REJECT"),
    Schema_Literal("FMS_IGNORE"),
  ]).annotate({ identifier: "StreamExceptionPolicy" }),
);

export type StreamExceptionPolicy = typeof StreamExceptionPolicy.Type;

export const EntryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FMS_MANAGED_FIRST_ENTRY"),
    Schema_Literal("FMS_MANAGED_LAST_ENTRY"),
    Schema_Literal("CUSTOM_ENTRY"),
  ]).annotate({ identifier: "EntryType" }),
);

export type EntryType = typeof EntryType.Type;

export const NetworkAclIcmpTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    Type: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "NetworkAclIcmpTypeCode" }),
);

export type NetworkAclIcmpTypeCode = typeof NetworkAclIcmpTypeCode.Type;

export const NetworkAclPortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    From: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    To: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "NetworkAclPortRange" }),
);

export type NetworkAclPortRange = typeof NetworkAclPortRange.Type;

export const LengthBoundedNonEmptyString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "LengthBoundedNonEmptyString",
      }),
    ),
);

export type LengthBoundedNonEmptyString =
  typeof LengthBoundedNonEmptyString.Type;

export const NetworkAclRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("allow"), Schema_Literal("deny")]).annotate({
    identifier: "NetworkAclRuleAction",
  }),
);

export type NetworkAclRuleAction = typeof NetworkAclRuleAction.Type;

export const NetworkFirewallOverrideAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("DROP_TO_ALERT").annotate({
      identifier: "NetworkFirewallOverrideAction",
    }),
);

export type NetworkFirewallOverrideAction =
  typeof NetworkFirewallOverrideAction.Type;

export const AssociateAdminAccountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdminAccount: AWSAccountId,
    }),
);

export type AssociateAdminAccountRequest =
  typeof AssociateAdminAccountRequest.Type;

export const GetAdminScopeRequest = AssociateAdminAccountRequest;

export type GetAdminScopeRequest = typeof GetAdminScopeRequest.Type;

export const AccountScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Accounts: Schema_optionalKey(Schema_Array(AWSAccountId)),
    AllAccountsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ExcludeSpecifiedAccounts: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "AccountScope" }),
);

export type AccountScope = typeof AccountScope.Type;

export const AssociateThirdPartyFirewallRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThirdPartyFirewall: ThirdPartyFirewall,
    }),
  );

export type AssociateThirdPartyFirewallRequest =
  typeof AssociateThirdPartyFirewallRequest.Type;

export const DisassociateThirdPartyFirewallRequest =
  AssociateThirdPartyFirewallRequest;

export type DisassociateThirdPartyFirewallRequest =
  typeof DisassociateThirdPartyFirewallRequest.Type;

export const GetThirdPartyFirewallAssociationStatusRequest =
  AssociateThirdPartyFirewallRequest;

export type GetThirdPartyFirewallAssociationStatusRequest =
  typeof GetThirdPartyFirewallAssociationStatusRequest.Type;

export const AssociateThirdPartyFirewallResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThirdPartyFirewallStatus: Schema_optionalKey(
        ThirdPartyFirewallAssociationStatus,
      ),
    }),
  );

export type AssociateThirdPartyFirewallResponse =
  typeof AssociateThirdPartyFirewallResponse.Type;

export const DisassociateThirdPartyFirewallResponse =
  AssociateThirdPartyFirewallResponse;

export type DisassociateThirdPartyFirewallResponse =
  typeof DisassociateThirdPartyFirewallResponse.Type;

export const BatchAssociateResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceSetIdentifier: Identifier,
      Items: Schema_Array(Identifier),
    }),
);

export type BatchAssociateResourceRequest =
  typeof BatchAssociateResourceRequest.Type;

export const BatchDisassociateResourceRequest = BatchAssociateResourceRequest;

export type BatchDisassociateResourceRequest =
  typeof BatchDisassociateResourceRequest.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    URI: Identifier,
    AccountId: Schema_optionalKey(AWSAccountId),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const DeleteAppsListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListId: ListId,
  }),
);

export type DeleteAppsListRequest = typeof DeleteAppsListRequest.Type;

export const DeleteProtocolsListRequest = DeleteAppsListRequest;

export type DeleteProtocolsListRequest = typeof DeleteProtocolsListRequest.Type;

export const GetAppsListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListId: ListId,
    DefaultList: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type GetAppsListRequest = typeof GetAppsListRequest.Type;

export const GetProtocolsListRequest = GetAppsListRequest;

export type GetProtocolsListRequest = typeof GetProtocolsListRequest.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: PolicyId,
    DeleteAllPolicyResources: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const GetComplianceDetailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: PolicyId,
    MemberAccount: AWSAccountId,
  }),
);

export type GetComplianceDetailRequest = typeof GetComplianceDetailRequest.Type;

export const GetPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: PolicyId,
  }),
);

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const DeleteResourceSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Base62Id,
  }),
);

export type DeleteResourceSetRequest = typeof DeleteResourceSetRequest.Type;

export const GetResourceSetRequest = DeleteResourceSetRequest;

export type GetResourceSetRequest = typeof GetResourceSetRequest.Type;

export const GetAdminAccountResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdminAccount: Schema_optionalKey(AWSAccountId),
    RoleStatus: Schema_optionalKey(AccountRoleStatus),
  }),
);

export type GetAdminAccountResponse = typeof GetAdminAccountResponse.Type;

export const AdminAccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdminAccount: Schema_optionalKey(AWSAccountId),
    DefaultAdmin: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Status: Schema_optionalKey(OrganizationStatus),
  }).annotate({ identifier: "AdminAccountSummary" }),
);

export type AdminAccountSummary = typeof AdminAccountSummary.Type;

export const GetNotificationChannelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnsTopicArn: Schema_optionalKey(ResourceArn),
      SnsRoleName: Schema_optionalKey(ResourceArn),
    }),
);

export type GetNotificationChannelResponse =
  typeof GetNotificationChannelResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutNotificationChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnsTopicArn: ResourceArn,
      SnsRoleName: ResourceArn,
    }),
);

export type PutNotificationChannelRequest =
  typeof PutNotificationChannelRequest.Type;

export const WebACLHasOutOfScopeResourcesViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebACLArn: Schema_optionalKey(ResourceArn),
      OutOfScopeResourceList: Schema_optionalKey(Schema_Array(ResourceArn)),
    }).annotate({ identifier: "WebACLHasOutOfScopeResourcesViolation" }),
  );

export type WebACLHasOutOfScopeResourcesViolation =
  typeof WebACLHasOutOfScopeResourcesViolation.Type;

export const GetProtectionStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: PolicyId,
    MemberAccountId: Schema_optionalKey(AWSAccountId),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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

export type GetProtectionStatusRequest = typeof GetProtectionStatusRequest.Type;

export const ListAdminAccountsForOrganizationRequest =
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
    }),
  );

export type ListAdminAccountsForOrganizationRequest =
  typeof ListAdminAccountsForOrganizationRequest.Type;

export const ListAdminsManagingAccountRequest =
  ListAdminAccountsForOrganizationRequest;

export type ListAdminsManagingAccountRequest =
  typeof ListAdminsManagingAccountRequest.Type;

export const ListAdminsManagingAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AdminAccounts: Schema_optionalKey(Schema_Array(AWSAccountId)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListAdminsManagingAccountResponse =
  typeof ListAdminsManagingAccountResponse.Type;

export const ListAppsListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultLists: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }),
);

export type ListAppsListsRequest = typeof ListAppsListsRequest.Type;

export const ListComplianceStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyId: PolicyId,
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

export type ListComplianceStatusRequest =
  typeof ListComplianceStatusRequest.Type;

export const ListMemberAccountsRequest =
  ListAdminAccountsForOrganizationRequest;

export type ListMemberAccountsRequest = typeof ListMemberAccountsRequest.Type;

export const ListMemberAccountsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberAccounts: Schema_optionalKey(Schema_Array(AWSAccountId)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListMemberAccountsResponse = typeof ListMemberAccountsResponse.Type;

export const ListPoliciesRequest = ListAdminAccountsForOrganizationRequest;

export type ListPoliciesRequest = typeof ListPoliciesRequest.Type;

export const ListProtocolsListsRequest = ListAppsListsRequest;

export type ListProtocolsListsRequest = typeof ListProtocolsListsRequest.Type;

export const ListResourceSetsRequest = ListAdminAccountsForOrganizationRequest;

export type ListResourceSetsRequest = typeof ListResourceSetsRequest.Type;

export const ListThirdPartyFirewallFirewallPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThirdPartyFirewall: ThirdPartyFirewall,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }),
  );

export type ListThirdPartyFirewallFirewallPoliciesRequest =
  typeof ListThirdPartyFirewallFirewallPoliciesRequest.Type;

export const GetProtectionStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdminAccountId: Schema_optionalKey(AWSAccountId),
      ServiceType: Schema_optionalKey(SecurityServiceType),
      Data: Schema_optionalKey(Schema_String),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type GetProtectionStatusResponse =
  typeof GetProtectionStatusResponse.Type;

export const PolicyTypeScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyTypes: Schema_optionalKey(
      Schema_Array(SecurityServiceType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(32),
      ),
    ),
    AllPolicyTypesEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "PolicyTypeScope" }),
);

export type PolicyTypeScope = typeof PolicyTypeScope.Type;

export const GetThirdPartyFirewallAssociationStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThirdPartyFirewallStatus: Schema_optionalKey(
        ThirdPartyFirewallAssociationStatus,
      ),
      MarketplaceOnboardingStatus: Schema_optionalKey(
        MarketplaceSubscriptionOnboardingStatus,
      ),
    }),
  );

export type GetThirdPartyFirewallAssociationStatusResponse =
  typeof GetThirdPartyFirewallAssociationStatusResponse.Type;

export const ListResourceSetResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: ResourceId,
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

export type ListResourceSetResourcesRequest =
  typeof ListResourceSetResourcesRequest.Type;

export const GetViolationDetailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: PolicyId,
    MemberAccount: AWSAccountId,
    ResourceId: ResourceId,
    ResourceType: ResourceType,
  }),
);

export type GetViolationDetailsRequest = typeof GetViolationDetailsRequest.Type;

export const ListDiscoveredResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MemberAccountIds: Schema_Array(AWSAccountId),
      ResourceType: ResourceType,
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

export type ListDiscoveredResourcesRequest =
  typeof ListDiscoveredResourcesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const FailedItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    URI: Schema_optionalKey(Identifier),
    Reason: Schema_optionalKey(FailedItemReason),
  }).annotate({ identifier: "FailedItem" }),
);

export type FailedItem = typeof FailedItem.Type;

export const DiscoveredResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    URI: Schema_optionalKey(Identifier),
    AccountId: Schema_optionalKey(AWSAccountId),
    Type: Schema_optionalKey(ResourceType),
    Name: Schema_optionalKey(ResourceName),
  }).annotate({ identifier: "DiscoveredResource" }),
);

export type DiscoveredResource = typeof DiscoveredResource.Type;

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyArn: Schema_optionalKey(ResourceArn),
    PolicyId: Schema_optionalKey(PolicyId),
    PolicyName: Schema_optionalKey(ResourceName),
    ResourceType: Schema_optionalKey(ResourceType),
    SecurityServiceType: Schema_optionalKey(SecurityServiceType),
    RemediationEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeleteUnusedFMManagedResources: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    PolicyStatus: Schema_optionalKey(CustomerPolicyStatus),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = typeof PolicySummary.Type;

export const ProtocolsListDataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListArn: Schema_optionalKey(ResourceArn),
    ListId: Schema_optionalKey(ListId),
    ListName: Schema_optionalKey(ResourceName),
    ProtocolsList: Schema_optionalKey(Schema_Array(Protocol)),
  }).annotate({ identifier: "ProtocolsListDataSummary" }),
);

export type ProtocolsListDataSummary = typeof ProtocolsListDataSummary.Type;

export const App = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppName: ResourceName,
    Protocol: Protocol,
    Port: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "App" }),
);

export type App = typeof App.Type;

export const PreviousProtocolsList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Protocol)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "PreviousProtocolsList",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PreviousProtocolsList = typeof PreviousProtocolsList.Type;

export const ResourceSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Base62Id),
    Name: Name,
    Description: Schema_optionalKey(Description),
    UpdateToken: Schema_optionalKey(UpdateToken),
    ResourceTypeList: Schema_Array(ResourceType),
    LastUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceSetStatus: Schema_optionalKey(ResourceSetStatus),
  }).annotate({ identifier: "ResourceSet" }),
);

export type ResourceSet = typeof ResourceSet.Type;

export const ResourceSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(Base62Id),
    Name: Schema_optionalKey(Name),
    Description: Schema_optionalKey(Description),
    LastUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceSetStatus: Schema_optionalKey(ResourceSetStatus),
  }).annotate({ identifier: "ResourceSetSummary" }),
);

export type ResourceSetSummary = typeof ResourceSetSummary.Type;

export const ComplianceViolatorMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LengthBoundedString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ).annotate({
      identifier: "ComplianceViolatorMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComplianceViolatorMetadata = typeof ComplianceViolatorMetadata.Type;

export const FirewallSubnetIsOutOfScopeViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallSubnetId: Schema_optionalKey(ResourceId),
      VpcId: Schema_optionalKey(ResourceId),
      SubnetAvailabilityZone: Schema_optionalKey(LengthBoundedString),
      SubnetAvailabilityZoneId: Schema_optionalKey(LengthBoundedString),
      VpcEndpointId: Schema_optionalKey(ResourceId),
    }).annotate({ identifier: "FirewallSubnetIsOutOfScopeViolation" }),
  );

export type FirewallSubnetIsOutOfScopeViolation =
  typeof FirewallSubnetIsOutOfScopeViolation.Type;

export const FirewallSubnetMissingVPCEndpointViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallSubnetId: Schema_optionalKey(ResourceId),
      VpcId: Schema_optionalKey(ResourceId),
      SubnetAvailabilityZone: Schema_optionalKey(LengthBoundedString),
      SubnetAvailabilityZoneId: Schema_optionalKey(LengthBoundedString),
    }).annotate({ identifier: "FirewallSubnetMissingVPCEndpointViolation" }),
  );

export type FirewallSubnetMissingVPCEndpointViolation =
  typeof FirewallSubnetMissingVPCEndpointViolation.Type;

export const WebACLHasIncompatibleConfigurationViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebACLArn: Schema_optionalKey(ResourceArn),
      Description: Schema_optionalKey(LengthBoundedString),
    }).annotate({ identifier: "WebACLHasIncompatibleConfigurationViolation" }),
  );

export type WebACLHasIncompatibleConfigurationViolation =
  typeof WebACLHasIncompatibleConfigurationViolation.Type;

export const ActionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(ResourceId),
    Description: Schema_optionalKey(LengthBoundedString),
  }).annotate({ identifier: "ActionTarget" }),
);

export type ActionTarget = typeof ActionTarget.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ThirdPartyFirewallFirewallPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallPolicyId: Schema_optionalKey(FirewallPolicyId),
      FirewallPolicyName: Schema_optionalKey(FirewallPolicyName),
    }).annotate({ identifier: "ThirdPartyFirewallFirewallPolicy" }),
  );

export type ThirdPartyFirewallFirewallPolicy =
  typeof ThirdPartyFirewallFirewallPolicy.Type;

export const OrganizationalUnitScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationalUnits: Schema_optionalKey(Schema_Array(OrganizationalUnitId)),
    AllOrganizationalUnitsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ExcludeSpecifiedOrganizationalUnits: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "OrganizationalUnitScope" }),
);

export type OrganizationalUnitScope = typeof OrganizationalUnitScope.Type;

export const RegionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Regions: Schema_optionalKey(
      Schema_Array(AWSRegion).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(64),
      ),
    ),
    AllRegionsEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "RegionScope" }),
);

export type RegionScope = typeof RegionScope.Type;

export const IssueInfoMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DetailedInfo).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("AWSCONFIG"),
        Schema_Literal("AWSWAF"),
        Schema_Literal("AWSSHIELD_ADVANCED"),
        Schema_Literal("AWSVPC"),
      ]),
    ).annotate({
      identifier: "IssueInfoMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IssueInfoMap = typeof IssueInfoMap.Type;

export const FMSPolicyUpdateFirewallCreationConfigAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Description: Schema_optionalKey(LengthBoundedString),
      FirewallCreationConfig: Schema_optionalKey(ManagedServiceData),
    }).annotate({ identifier: "FMSPolicyUpdateFirewallCreationConfigAction" }),
  );

export type FMSPolicyUpdateFirewallCreationConfigAction =
  typeof FMSPolicyUpdateFirewallCreationConfigAction.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: ResourceTagKey,
    Value: Schema_optionalKey(ResourceTagValue),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const CustomerPolicyScopeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(CustomerPolicyScopeId)).check(
    Schema_isPropertyNames(
      Schema_Union([Schema_Literal("ACCOUNT"), Schema_Literal("ORG_UNIT")]),
    ).annotate({
      identifier: "CustomerPolicyScopeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomerPolicyScopeMap = typeof CustomerPolicyScopeMap.Type;

export const EvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComplianceStatus: Schema_optionalKey(PolicyComplianceStatusType),
    ViolatorCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    EvaluationLimitExceeded: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "EvaluationResult" }),
);

export type EvaluationResult = typeof EvaluationResult.Type;

export const AwsEc2NetworkInterfaceViolation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      ViolatingSecurityGroups: Schema_optionalKey(Schema_Array(ResourceId)),
    }).annotate({ identifier: "AwsEc2NetworkInterfaceViolation" }),
);

export type AwsEc2NetworkInterfaceViolation =
  typeof AwsEc2NetworkInterfaceViolation.Type;

export const NetworkFirewallMissingExpectedRTViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      VPC: Schema_optionalKey(ResourceId),
      AvailabilityZone: Schema_optionalKey(LengthBoundedString),
      CurrentRouteTable: Schema_optionalKey(ResourceId),
      ExpectedRouteTable: Schema_optionalKey(ResourceId),
    }).annotate({ identifier: "NetworkFirewallMissingExpectedRTViolation" }),
  );

export type NetworkFirewallMissingExpectedRTViolation =
  typeof NetworkFirewallMissingExpectedRTViolation.Type;

export const DnsRuleGroupPriorityConflictViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      ViolationTargetDescription: Schema_optionalKey(LengthBoundedString),
      ConflictingPriority: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      ConflictingPolicyId: Schema_optionalKey(PolicyId),
      UnavailablePriorities: Schema_optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32", default: 0 }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DnsRuleGroupPriorityConflictViolation" }),
  );

export type DnsRuleGroupPriorityConflictViolation =
  typeof DnsRuleGroupPriorityConflictViolation.Type;

export const DnsDuplicateRuleGroupViolation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      ViolationTargetDescription: Schema_optionalKey(LengthBoundedString),
    }).annotate({ identifier: "DnsDuplicateRuleGroupViolation" }),
);

export type DnsDuplicateRuleGroupViolation =
  typeof DnsDuplicateRuleGroupViolation.Type;

export const DnsRuleGroupLimitExceededViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      ViolationTargetDescription: Schema_optionalKey(LengthBoundedString),
      NumberOfRuleGroupsAlreadyAssociated: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "DnsRuleGroupLimitExceededViolation" }),
  );

export type DnsRuleGroupLimitExceededViolation =
  typeof DnsRuleGroupLimitExceededViolation.Type;

export const ThirdPartyFirewallMissingExpectedRouteTableViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      VPC: Schema_optionalKey(ResourceId),
      AvailabilityZone: Schema_optionalKey(LengthBoundedString),
      CurrentRouteTable: Schema_optionalKey(ResourceId),
      ExpectedRouteTable: Schema_optionalKey(ResourceId),
    }).annotate({
      identifier: "ThirdPartyFirewallMissingExpectedRouteTableViolation",
    }),
  );

export type ThirdPartyFirewallMissingExpectedRouteTableViolation =
  typeof ThirdPartyFirewallMissingExpectedRouteTableViolation.Type;

export const NetworkFirewallMissingFirewallViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      VPC: Schema_optionalKey(ResourceId),
      AvailabilityZone: Schema_optionalKey(LengthBoundedString),
      TargetViolationReason: Schema_optionalKey(TargetViolationReason),
    }).annotate({ identifier: "NetworkFirewallMissingFirewallViolation" }),
  );

export type NetworkFirewallMissingFirewallViolation =
  typeof NetworkFirewallMissingFirewallViolation.Type;

export const NetworkFirewallMissingSubnetViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      VPC: Schema_optionalKey(ResourceId),
      AvailabilityZone: Schema_optionalKey(LengthBoundedString),
      TargetViolationReason: Schema_optionalKey(TargetViolationReason),
    }).annotate({ identifier: "NetworkFirewallMissingSubnetViolation" }),
  );

export type NetworkFirewallMissingSubnetViolation =
  typeof NetworkFirewallMissingSubnetViolation.Type;

export const ThirdPartyFirewallMissingFirewallViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      VPC: Schema_optionalKey(ResourceId),
      AvailabilityZone: Schema_optionalKey(LengthBoundedString),
      TargetViolationReason: Schema_optionalKey(TargetViolationReason),
    }).annotate({ identifier: "ThirdPartyFirewallMissingFirewallViolation" }),
  );

export type ThirdPartyFirewallMissingFirewallViolation =
  typeof ThirdPartyFirewallMissingFirewallViolation.Type;

export const ThirdPartyFirewallMissingSubnetViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      VPC: Schema_optionalKey(ResourceId),
      AvailabilityZone: Schema_optionalKey(LengthBoundedString),
      TargetViolationReason: Schema_optionalKey(TargetViolationReason),
    }).annotate({ identifier: "ThirdPartyFirewallMissingSubnetViolation" }),
  );

export type ThirdPartyFirewallMissingSubnetViolation =
  typeof ThirdPartyFirewallMissingSubnetViolation.Type;

export const PartialMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Reference: Schema_optionalKey(Schema_String),
    TargetViolationReasons: Schema_optionalKey(
      Schema_Array(TargetViolationReason),
    ),
  }).annotate({ identifier: "PartialMatch" }),
);

export type PartialMatch = typeof PartialMatch.Type;

export const NetworkFirewallPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallDeploymentModel: Schema_optionalKey(FirewallDeploymentModel),
  }).annotate({ identifier: "NetworkFirewallPolicy" }),
);

export type NetworkFirewallPolicy = typeof NetworkFirewallPolicy.Type;

export const ThirdPartyFirewallPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirewallDeploymentModel: Schema_optionalKey(FirewallDeploymentModel),
  }).annotate({ identifier: "ThirdPartyFirewallPolicy" }),
);

export type ThirdPartyFirewallPolicy = typeof ThirdPartyFirewallPolicy.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationType: Schema_optionalKey(DestinationType),
    TargetType: Schema_optionalKey(TargetType),
    Destination: Schema_optionalKey(LengthBoundedString),
    Target: Schema_optionalKey(LengthBoundedString),
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const ExpectedRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpV4Cidr: Schema_optionalKey(CIDR),
    PrefixListId: Schema_optionalKey(CIDR),
    IpV6Cidr: Schema_optionalKey(CIDR),
    ContributingSubnets: Schema_optionalKey(Schema_Array(ResourceId)),
    AllowedTargets: Schema_optionalKey(Schema_Array(LengthBoundedString)),
    RouteTableId: Schema_optionalKey(ResourceId),
  }).annotate({ identifier: "ExpectedRoute" }),
);

export type ExpectedRoute = typeof ExpectedRoute.Type;

export const SecurityGroupRuleDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IPV4Range: Schema_optionalKey(CIDR),
      IPV6Range: Schema_optionalKey(CIDR),
      PrefixListId: Schema_optionalKey(ResourceId),
      Protocol: Schema_optionalKey(LengthBoundedString),
      FromPort: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ToPort: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "SecurityGroupRuleDescription" }),
);

export type SecurityGroupRuleDescription =
  typeof SecurityGroupRuleDescription.Type;

export const StatelessRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupName: Schema_optionalKey(NetworkFirewallResourceName),
    ResourceId: Schema_optionalKey(ResourceId),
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
  }).annotate({ identifier: "StatelessRuleGroup" }),
);

export type StatelessRuleGroup = typeof StatelessRuleGroup.Type;

export const StatefulEngineOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleOrder: Schema_optionalKey(RuleOrder),
    StreamExceptionPolicy: Schema_optionalKey(StreamExceptionPolicy),
  }).annotate({ identifier: "StatefulEngineOptions" }),
);

export type StatefulEngineOptions = typeof StatefulEngineOptions.Type;

export const NetworkAclEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IcmpTypeCode: Schema_optionalKey(NetworkAclIcmpTypeCode),
    Protocol: LengthBoundedString,
    PortRange: Schema_optionalKey(NetworkAclPortRange),
    CidrBlock: Schema_optionalKey(LengthBoundedNonEmptyString),
    Ipv6CidrBlock: Schema_optionalKey(LengthBoundedNonEmptyString),
    RuleAction: NetworkAclRuleAction,
    Egress: Schema_Boolean,
  }).annotate({ identifier: "NetworkAclEntry" }),
);

export type NetworkAclEntry = typeof NetworkAclEntry.Type;

export const NetworkFirewallStatefulRuleGroupOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Action: Schema_optionalKey(NetworkFirewallOverrideAction),
    }).annotate({ identifier: "NetworkFirewallStatefulRuleGroupOverride" }),
  );

export type NetworkFirewallStatefulRuleGroupOverride =
  typeof NetworkFirewallStatefulRuleGroupOverride.Type;

export const ListResourceSetResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_Array(Resource),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListResourceSetResourcesResponse =
  typeof ListResourceSetResourcesResponse.Type;

export const ListAdminAccountsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AdminAccounts: Schema_optionalKey(Schema_Array(AdminAccountSummary)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListAdminAccountsForOrganizationResponse =
  typeof ListAdminAccountsForOrganizationResponse.Type;

export const BatchAssociateResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceSetIdentifier: Identifier,
      FailedItems: Schema_Array(FailedItem),
    }),
);

export type BatchAssociateResourceResponse =
  typeof BatchAssociateResourceResponse.Type;

export const BatchDisassociateResourceResponse = BatchAssociateResourceResponse;

export type BatchDisassociateResourceResponse =
  typeof BatchDisassociateResourceResponse.Type;

export const ListDiscoveredResourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(Schema_Array(DiscoveredResource)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListDiscoveredResourcesResponse =
  typeof ListDiscoveredResourcesResponse.Type;

export const ListPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyList: Schema_optionalKey(Schema_Array(PolicySummary)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListPoliciesResponse = typeof ListPoliciesResponse.Type;

export const ListProtocolsListsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProtocolsLists: Schema_optionalKey(Schema_Array(ProtocolsListDataSummary)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListProtocolsListsResponse = typeof ListProtocolsListsResponse.Type;

export const AppsListDataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListArn: Schema_optionalKey(ResourceArn),
    ListId: Schema_optionalKey(ListId),
    ListName: Schema_optionalKey(ResourceName),
    AppsList: Schema_optionalKey(Schema_Array(App)),
  }).annotate({ identifier: "AppsListDataSummary" }),
);

export type AppsListDataSummary = typeof AppsListDataSummary.Type;

export const PreviousAppsList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(App)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "PreviousAppsList",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PreviousAppsList = typeof PreviousAppsList.Type;

export const ProtocolsListData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListId: Schema_optionalKey(ListId),
    ListName: ResourceName,
    ListUpdateToken: Schema_optionalKey(UpdateToken),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProtocolsList: Schema_Array(Protocol),
    PreviousProtocolsList: Schema_optionalKey(PreviousProtocolsList),
  }).annotate({ identifier: "ProtocolsListData" }),
);

export type ProtocolsListData = typeof ProtocolsListData.Type;

export const GetResourceSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceSet: ResourceSet,
    ResourceSetArn: ResourceArn,
  }),
);

export type GetResourceSetResponse = typeof GetResourceSetResponse.Type;

export const PutResourceSetResponse = GetResourceSetResponse;

export type PutResourceSetResponse = typeof PutResourceSetResponse.Type;

export const ListResourceSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceSets: Schema_optionalKey(Schema_Array(ResourceSetSummary)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListResourceSetsResponse = typeof ListResourceSetsResponse.Type;

export const ComplianceViolator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(ResourceId),
    ViolationReason: Schema_optionalKey(ViolationReason),
    ResourceType: Schema_optionalKey(ResourceType),
    Metadata: Schema_optionalKey(ComplianceViolatorMetadata),
  }).annotate({ identifier: "ComplianceViolator" }),
);

export type ComplianceViolator = typeof ComplianceViolator.Type;

export const EC2CreateRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    DestinationCidrBlock: Schema_optionalKey(CIDR),
    DestinationPrefixListId: Schema_optionalKey(ResourceId),
    DestinationIpv6CidrBlock: Schema_optionalKey(CIDR),
    VpcEndpointId: Schema_optionalKey(ActionTarget),
    GatewayId: Schema_optionalKey(ActionTarget),
    RouteTableId: ActionTarget,
  }).annotate({ identifier: "EC2CreateRouteAction" }),
);

export type EC2CreateRouteAction = typeof EC2CreateRouteAction.Type;

export const EC2ReplaceRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    DestinationCidrBlock: Schema_optionalKey(CIDR),
    DestinationPrefixListId: Schema_optionalKey(ResourceId),
    DestinationIpv6CidrBlock: Schema_optionalKey(CIDR),
    GatewayId: Schema_optionalKey(ActionTarget),
    RouteTableId: ActionTarget,
  }).annotate({ identifier: "EC2ReplaceRouteAction" }),
);

export type EC2ReplaceRouteAction = typeof EC2ReplaceRouteAction.Type;

export const EC2DeleteRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    DestinationCidrBlock: Schema_optionalKey(CIDR),
    DestinationPrefixListId: Schema_optionalKey(ResourceId),
    DestinationIpv6CidrBlock: Schema_optionalKey(CIDR),
    RouteTableId: ActionTarget,
  }).annotate({ identifier: "EC2DeleteRouteAction" }),
);

export type EC2DeleteRouteAction = typeof EC2DeleteRouteAction.Type;

export const EC2CopyRouteTableAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    VpcId: ActionTarget,
    RouteTableId: ActionTarget,
  }).annotate({ identifier: "EC2CopyRouteTableAction" }),
);

export type EC2CopyRouteTableAction = typeof EC2CopyRouteTableAction.Type;

export const EC2ReplaceRouteTableAssociationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Description: Schema_optionalKey(LengthBoundedString),
      AssociationId: ActionTarget,
      RouteTableId: ActionTarget,
    }).annotate({ identifier: "EC2ReplaceRouteTableAssociationAction" }),
  );

export type EC2ReplaceRouteTableAssociationAction =
  typeof EC2ReplaceRouteTableAssociationAction.Type;

export const EC2AssociateRouteTableAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(LengthBoundedString),
      RouteTableId: ActionTarget,
      SubnetId: Schema_optionalKey(ActionTarget),
      GatewayId: Schema_optionalKey(ActionTarget),
    }).annotate({ identifier: "EC2AssociateRouteTableAction" }),
);

export type EC2AssociateRouteTableAction =
  typeof EC2AssociateRouteTableAction.Type;

export const EC2CreateRouteTableAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    VpcId: ActionTarget,
  }).annotate({ identifier: "EC2CreateRouteTableAction" }),
);

export type EC2CreateRouteTableAction = typeof EC2CreateRouteTableAction.Type;

export const CreateNetworkAclAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    Vpc: Schema_optionalKey(ActionTarget),
    FMSCanRemediate: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "CreateNetworkAclAction" }),
);

export type CreateNetworkAclAction = typeof CreateNetworkAclAction.Type;

export const ReplaceNetworkAclAssociationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Description: Schema_optionalKey(LengthBoundedString),
      AssociationId: Schema_optionalKey(ActionTarget),
      NetworkAclId: Schema_optionalKey(ActionTarget),
      FMSCanRemediate: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ReplaceNetworkAclAssociationAction" }),
  );

export type ReplaceNetworkAclAssociationAction =
  typeof ReplaceNetworkAclAssociationAction.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TagList: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const PutResourceSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceSet: ResourceSet,
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutResourceSetRequest = typeof PutResourceSetRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    TagList: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListThirdPartyFirewallFirewallPoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThirdPartyFirewallFirewallPolicies: Schema_optionalKey(
        Schema_Array(ThirdPartyFirewallFirewallPolicy),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListThirdPartyFirewallFirewallPoliciesResponse =
  typeof ListThirdPartyFirewallFirewallPoliciesResponse.Type;

export const AdminScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountScope: Schema_optionalKey(AccountScope),
    OrganizationalUnitScope: Schema_optionalKey(OrganizationalUnitScope),
    RegionScope: Schema_optionalKey(RegionScope),
    PolicyTypeScope: Schema_optionalKey(PolicyTypeScope),
  }).annotate({ identifier: "AdminScope" }),
);

export type AdminScope = typeof AdminScope.Type;

export const PolicyComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyOwner: Schema_optionalKey(AWSAccountId),
    PolicyId: Schema_optionalKey(PolicyId),
    PolicyName: Schema_optionalKey(ResourceName),
    MemberAccount: Schema_optionalKey(AWSAccountId),
    EvaluationResults: Schema_optionalKey(Schema_Array(EvaluationResult)),
    LastUpdated: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IssueInfoMap: Schema_optionalKey(IssueInfoMap),
  }).annotate({ identifier: "PolicyComplianceStatus" }),
);

export type PolicyComplianceStatus = typeof PolicyComplianceStatus.Type;

export const AwsEc2InstanceViolation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViolationTarget: Schema_optionalKey(ViolationTarget),
    AwsEc2NetworkInterfaceViolations: Schema_optionalKey(
      Schema_Array(AwsEc2NetworkInterfaceViolation),
    ),
  }).annotate({ identifier: "AwsEc2InstanceViolation" }),
);

export type AwsEc2InstanceViolation = typeof AwsEc2InstanceViolation.Type;

export const NetworkFirewallBlackHoleRouteDetectedViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      RouteTableId: Schema_optionalKey(ResourceId),
      VpcId: Schema_optionalKey(ResourceId),
      ViolatingRoutes: Schema_optionalKey(Schema_Array(Route)),
    }).annotate({
      identifier: "NetworkFirewallBlackHoleRouteDetectedViolation",
    }),
  );

export type NetworkFirewallBlackHoleRouteDetectedViolation =
  typeof NetworkFirewallBlackHoleRouteDetectedViolation.Type;

export const NetworkFirewallUnexpectedFirewallRoutesViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FirewallSubnetId: Schema_optionalKey(ResourceId),
      ViolatingRoutes: Schema_optionalKey(Schema_Array(Route)),
      RouteTableId: Schema_optionalKey(ResourceId),
      FirewallEndpoint: Schema_optionalKey(ResourceId),
      VpcId: Schema_optionalKey(ResourceId),
    }).annotate({
      identifier: "NetworkFirewallUnexpectedFirewallRoutesViolation",
    }),
  );

export type NetworkFirewallUnexpectedFirewallRoutesViolation =
  typeof NetworkFirewallUnexpectedFirewallRoutesViolation.Type;

export const NetworkFirewallUnexpectedGatewayRoutesViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GatewayId: Schema_optionalKey(ResourceId),
      ViolatingRoutes: Schema_optionalKey(Schema_Array(Route)),
      RouteTableId: Schema_optionalKey(ResourceId),
      VpcId: Schema_optionalKey(ResourceId),
    }).annotate({
      identifier: "NetworkFirewallUnexpectedGatewayRoutesViolation",
    }),
  );

export type NetworkFirewallUnexpectedGatewayRoutesViolation =
  typeof NetworkFirewallUnexpectedGatewayRoutesViolation.Type;

export const RouteHasOutOfScopeEndpointViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubnetId: Schema_optionalKey(ResourceId),
      VpcId: Schema_optionalKey(ResourceId),
      RouteTableId: Schema_optionalKey(ResourceId),
      ViolatingRoutes: Schema_optionalKey(Schema_Array(Route)),
      SubnetAvailabilityZone: Schema_optionalKey(LengthBoundedString),
      SubnetAvailabilityZoneId: Schema_optionalKey(LengthBoundedString),
      CurrentFirewallSubnetRouteTable: Schema_optionalKey(ResourceId),
      FirewallSubnetId: Schema_optionalKey(ResourceId),
      FirewallSubnetRoutes: Schema_optionalKey(Schema_Array(Route)),
      InternetGatewayId: Schema_optionalKey(ResourceId),
      CurrentInternetGatewayRouteTable: Schema_optionalKey(ResourceId),
      InternetGatewayRoutes: Schema_optionalKey(Schema_Array(Route)),
    }).annotate({ identifier: "RouteHasOutOfScopeEndpointViolation" }),
  );

export type RouteHasOutOfScopeEndpointViolation =
  typeof RouteHasOutOfScopeEndpointViolation.Type;

export const NetworkFirewallInternetTrafficNotInspectedViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubnetId: Schema_optionalKey(ResourceId),
      SubnetAvailabilityZone: Schema_optionalKey(LengthBoundedString),
      RouteTableId: Schema_optionalKey(ResourceId),
      ViolatingRoutes: Schema_optionalKey(Schema_Array(Route)),
      IsRouteTableUsedInDifferentAZ: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CurrentFirewallSubnetRouteTable: Schema_optionalKey(ResourceId),
      ExpectedFirewallEndpoint: Schema_optionalKey(ResourceId),
      FirewallSubnetId: Schema_optionalKey(ResourceId),
      ExpectedFirewallSubnetRoutes: Schema_optionalKey(
        Schema_Array(ExpectedRoute),
      ),
      ActualFirewallSubnetRoutes: Schema_optionalKey(Schema_Array(Route)),
      InternetGatewayId: Schema_optionalKey(ResourceId),
      CurrentInternetGatewayRouteTable: Schema_optionalKey(ResourceId),
      ExpectedInternetGatewayRoutes: Schema_optionalKey(
        Schema_Array(ExpectedRoute),
      ),
      ActualInternetGatewayRoutes: Schema_optionalKey(Schema_Array(Route)),
      VpcId: Schema_optionalKey(ResourceId),
    }).annotate({
      identifier: "NetworkFirewallInternetTrafficNotInspectedViolation",
    }),
  );

export type NetworkFirewallInternetTrafficNotInspectedViolation =
  typeof NetworkFirewallInternetTrafficNotInspectedViolation.Type;

export const NetworkFirewallInvalidRouteConfigurationViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AffectedSubnets: Schema_optionalKey(Schema_Array(ResourceId)),
      RouteTableId: Schema_optionalKey(ResourceId),
      IsRouteTableUsedInDifferentAZ: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ViolatingRoute: Schema_optionalKey(Route),
      CurrentFirewallSubnetRouteTable: Schema_optionalKey(ResourceId),
      ExpectedFirewallEndpoint: Schema_optionalKey(ResourceId),
      ActualFirewallEndpoint: Schema_optionalKey(ResourceId),
      ExpectedFirewallSubnetId: Schema_optionalKey(ResourceId),
      ActualFirewallSubnetId: Schema_optionalKey(ResourceId),
      ExpectedFirewallSubnetRoutes: Schema_optionalKey(
        Schema_Array(ExpectedRoute),
      ),
      ActualFirewallSubnetRoutes: Schema_optionalKey(Schema_Array(Route)),
      InternetGatewayId: Schema_optionalKey(ResourceId),
      CurrentInternetGatewayRouteTable: Schema_optionalKey(ResourceId),
      ExpectedInternetGatewayRoutes: Schema_optionalKey(
        Schema_Array(ExpectedRoute),
      ),
      ActualInternetGatewayRoutes: Schema_optionalKey(Schema_Array(Route)),
      VpcId: Schema_optionalKey(ResourceId),
    }).annotate({
      identifier: "NetworkFirewallInvalidRouteConfigurationViolation",
    }),
  );

export type NetworkFirewallInvalidRouteConfigurationViolation =
  typeof NetworkFirewallInvalidRouteConfigurationViolation.Type;

export const NetworkFirewallMissingExpectedRoutesViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      ExpectedRoutes: Schema_optionalKey(Schema_Array(ExpectedRoute)),
      VpcId: Schema_optionalKey(ResourceId),
    }).annotate({
      identifier: "NetworkFirewallMissingExpectedRoutesViolation",
    }),
  );

export type NetworkFirewallMissingExpectedRoutesViolation =
  typeof NetworkFirewallMissingExpectedRoutesViolation.Type;

export const SecurityGroupRemediationAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RemediationActionType: Schema_optionalKey(RemediationActionType),
      Description: Schema_optionalKey(RemediationActionDescription),
      RemediationResult: Schema_optionalKey(SecurityGroupRuleDescription),
      IsDefaultAction: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "SecurityGroupRemediationAction" }),
);

export type SecurityGroupRemediationAction =
  typeof SecurityGroupRemediationAction.Type;

export const NetworkAclEntrySet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirstEntries: Schema_optionalKey(Schema_Array(NetworkAclEntry)),
    ForceRemediateForFirstEntries: Schema_Boolean,
    LastEntries: Schema_optionalKey(Schema_Array(NetworkAclEntry)),
    ForceRemediateForLastEntries: Schema_Boolean,
  }).annotate({ identifier: "NetworkAclEntrySet" }),
);

export type NetworkAclEntrySet = typeof NetworkAclEntrySet.Type;

export const EntryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntryDetail: Schema_optionalKey(NetworkAclEntry),
    EntryRuleNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    EntryType: Schema_optionalKey(EntryType),
  }).annotate({ identifier: "EntryDescription" }),
);

export type EntryDescription = typeof EntryDescription.Type;

export const StatefulRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupName: Schema_optionalKey(NetworkFirewallResourceName),
    ResourceId: Schema_optionalKey(ResourceId),
    Priority: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Override: Schema_optionalKey(NetworkFirewallStatefulRuleGroupOverride),
  }).annotate({ identifier: "StatefulRuleGroup" }),
);

export type StatefulRuleGroup = typeof StatefulRuleGroup.Type;

export const ListAppsListsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppsLists: Schema_optionalKey(Schema_Array(AppsListDataSummary)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAppsListsResponse = typeof ListAppsListsResponse.Type;

export const AppsListData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListId: Schema_optionalKey(ListId),
    ListName: ResourceName,
    ListUpdateToken: Schema_optionalKey(UpdateToken),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AppsList: Schema_Array(App),
    PreviousAppsList: Schema_optionalKey(PreviousAppsList),
  }).annotate({ identifier: "AppsListData" }),
);

export type AppsListData = typeof AppsListData.Type;

export const GetProtocolsListResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProtocolsList: Schema_optionalKey(ProtocolsListData),
    ProtocolsListArn: Schema_optionalKey(ResourceArn),
  }),
);

export type GetProtocolsListResponse = typeof GetProtocolsListResponse.Type;

export const PutProtocolsListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProtocolsList: ProtocolsListData,
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutProtocolsListRequest = typeof PutProtocolsListRequest.Type;

export const PutProtocolsListResponse = GetProtocolsListResponse;

export type PutProtocolsListResponse = typeof PutProtocolsListResponse.Type;

export const PolicyComplianceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyOwner: Schema_optionalKey(AWSAccountId),
    PolicyId: Schema_optionalKey(PolicyId),
    MemberAccount: Schema_optionalKey(AWSAccountId),
    Violators: Schema_optionalKey(Schema_Array(ComplianceViolator)),
    EvaluationLimitExceeded: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ExpiredAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IssueInfoMap: Schema_optionalKey(IssueInfoMap),
  }).annotate({ identifier: "PolicyComplianceDetail" }),
);

export type PolicyComplianceDetail = typeof PolicyComplianceDetail.Type;

export const GetAdminScopeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdminScope: Schema_optionalKey(AdminScope),
    Status: Schema_optionalKey(OrganizationStatus),
  }),
);

export type GetAdminScopeResponse = typeof GetAdminScopeResponse.Type;

export const PutAdminAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdminAccount: AWSAccountId,
    AdminScope: Schema_optionalKey(AdminScope),
  }),
);

export type PutAdminAccountRequest = typeof PutAdminAccountRequest.Type;

export const ListComplianceStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyComplianceStatusList: Schema_optionalKey(
        Schema_Array(PolicyComplianceStatus),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListComplianceStatusResponse =
  typeof ListComplianceStatusResponse.Type;

export const AwsVPCSecurityGroupViolation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      ViolationTargetDescription: Schema_optionalKey(LengthBoundedString),
      PartialMatches: Schema_optionalKey(Schema_Array(PartialMatch)),
      PossibleSecurityGroupRemediationActions: Schema_optionalKey(
        Schema_Array(SecurityGroupRemediationAction),
      ),
    }).annotate({ identifier: "AwsVPCSecurityGroupViolation" }),
);

export type AwsVPCSecurityGroupViolation =
  typeof AwsVPCSecurityGroupViolation.Type;

export const NetworkAclCommonPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkAclEntrySet: NetworkAclEntrySet,
  }).annotate({ identifier: "NetworkAclCommonPolicy" }),
);

export type NetworkAclCommonPolicy = typeof NetworkAclCommonPolicy.Type;

export const EntryViolation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExpectedEntry: Schema_optionalKey(EntryDescription),
    ExpectedEvaluationOrder: Schema_optionalKey(LengthBoundedString),
    ActualEvaluationOrder: Schema_optionalKey(LengthBoundedString),
    EntryAtExpectedEvaluationOrder: Schema_optionalKey(EntryDescription),
    EntriesWithConflicts: Schema_optionalKey(Schema_Array(EntryDescription)),
    EntryViolationReasons: Schema_optionalKey(
      Schema_Array(EntryViolationReason),
    ),
  }).annotate({ identifier: "EntryViolation" }),
);

export type EntryViolation = typeof EntryViolation.Type;

export const CreateNetworkAclEntriesAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(LengthBoundedString),
      NetworkAclId: Schema_optionalKey(ActionTarget),
      NetworkAclEntriesToBeCreated: Schema_optionalKey(
        Schema_Array(EntryDescription),
      ),
      FMSCanRemediate: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "CreateNetworkAclEntriesAction" }),
);

export type CreateNetworkAclEntriesAction =
  typeof CreateNetworkAclEntriesAction.Type;

export const DeleteNetworkAclEntriesAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(LengthBoundedString),
      NetworkAclId: Schema_optionalKey(ActionTarget),
      NetworkAclEntriesToBeDeleted: Schema_optionalKey(
        Schema_Array(EntryDescription),
      ),
      FMSCanRemediate: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "DeleteNetworkAclEntriesAction" }),
);

export type DeleteNetworkAclEntriesAction =
  typeof DeleteNetworkAclEntriesAction.Type;

export const NetworkFirewallPolicyDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StatelessRuleGroups: Schema_optionalKey(Schema_Array(StatelessRuleGroup)),
      StatelessDefaultActions: Schema_optionalKey(
        Schema_Array(NetworkFirewallAction),
      ),
      StatelessFragmentDefaultActions: Schema_optionalKey(
        Schema_Array(NetworkFirewallAction),
      ),
      StatelessCustomActions: Schema_optionalKey(
        Schema_Array(NetworkFirewallAction),
      ),
      StatefulRuleGroups: Schema_optionalKey(Schema_Array(StatefulRuleGroup)),
      StatefulDefaultActions: Schema_optionalKey(
        Schema_Array(NetworkFirewallAction),
      ),
      StatefulEngineOptions: Schema_optionalKey(StatefulEngineOptions),
    }).annotate({ identifier: "NetworkFirewallPolicyDescription" }),
  );

export type NetworkFirewallPolicyDescription =
  typeof NetworkFirewallPolicyDescription.Type;

export const GetAppsListResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppsList: Schema_optionalKey(AppsListData),
    AppsListArn: Schema_optionalKey(ResourceArn),
  }),
);

export type GetAppsListResponse = typeof GetAppsListResponse.Type;

export const PutAppsListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppsList: AppsListData,
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutAppsListRequest = typeof PutAppsListRequest.Type;

export const PutAppsListResponse = GetAppsListResponse;

export type PutAppsListResponse = typeof PutAppsListResponse.Type;

export const GetComplianceDetailResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyComplianceDetail: Schema_optionalKey(PolicyComplianceDetail),
    }),
);

export type GetComplianceDetailResponse =
  typeof GetComplianceDetailResponse.Type;

export const PolicyOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkFirewallPolicy: Schema_optionalKey(NetworkFirewallPolicy),
    ThirdPartyFirewallPolicy: Schema_optionalKey(ThirdPartyFirewallPolicy),
    NetworkAclCommonPolicy: Schema_optionalKey(NetworkAclCommonPolicy),
  }).annotate({ identifier: "PolicyOption" }),
);

export type PolicyOption = typeof PolicyOption.Type;

export const InvalidNetworkAclEntriesViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Vpc: Schema_optionalKey(ResourceId),
      Subnet: Schema_optionalKey(ResourceId),
      SubnetAvailabilityZone: Schema_optionalKey(LengthBoundedString),
      CurrentAssociatedNetworkAcl: Schema_optionalKey(ResourceId),
      EntryViolations: Schema_optionalKey(Schema_Array(EntryViolation)),
    }).annotate({ identifier: "InvalidNetworkAclEntriesViolation" }),
  );

export type InvalidNetworkAclEntriesViolation =
  typeof InvalidNetworkAclEntriesViolation.Type;

export const RemediationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    EC2CreateRouteAction: Schema_optionalKey(EC2CreateRouteAction),
    EC2ReplaceRouteAction: Schema_optionalKey(EC2ReplaceRouteAction),
    EC2DeleteRouteAction: Schema_optionalKey(EC2DeleteRouteAction),
    EC2CopyRouteTableAction: Schema_optionalKey(EC2CopyRouteTableAction),
    EC2ReplaceRouteTableAssociationAction: Schema_optionalKey(
      EC2ReplaceRouteTableAssociationAction,
    ),
    EC2AssociateRouteTableAction: Schema_optionalKey(
      EC2AssociateRouteTableAction,
    ),
    EC2CreateRouteTableAction: Schema_optionalKey(EC2CreateRouteTableAction),
    FMSPolicyUpdateFirewallCreationConfigAction: Schema_optionalKey(
      FMSPolicyUpdateFirewallCreationConfigAction,
    ),
    CreateNetworkAclAction: Schema_optionalKey(CreateNetworkAclAction),
    ReplaceNetworkAclAssociationAction: Schema_optionalKey(
      ReplaceNetworkAclAssociationAction,
    ),
    CreateNetworkAclEntriesAction: Schema_optionalKey(
      CreateNetworkAclEntriesAction,
    ),
    DeleteNetworkAclEntriesAction: Schema_optionalKey(
      DeleteNetworkAclEntriesAction,
    ),
  }).annotate({ identifier: "RemediationAction" }),
);

export type RemediationAction = typeof RemediationAction.Type;

export const NetworkFirewallPolicyModifiedViolation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViolationTarget: Schema_optionalKey(ViolationTarget),
      CurrentPolicyDescription: Schema_optionalKey(
        NetworkFirewallPolicyDescription,
      ),
      ExpectedPolicyDescription: Schema_optionalKey(
        NetworkFirewallPolicyDescription,
      ),
    }).annotate({ identifier: "NetworkFirewallPolicyModifiedViolation" }),
  );

export type NetworkFirewallPolicyModifiedViolation =
  typeof NetworkFirewallPolicyModifiedViolation.Type;

export const SecurityServicePolicyData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: SecurityServiceType,
    ManagedServiceData: Schema_optionalKey(ManagedServiceData),
    PolicyOption: Schema_optionalKey(PolicyOption),
  }).annotate({ identifier: "SecurityServicePolicyData" }),
);

export type SecurityServicePolicyData = typeof SecurityServicePolicyData.Type;

export const RemediationActionWithOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RemediationAction: Schema_optionalKey(RemediationAction),
    Order: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  }).annotate({ identifier: "RemediationActionWithOrder" }),
);

export type RemediationActionWithOrder = typeof RemediationActionWithOrder.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: Schema_optionalKey(PolicyId),
    PolicyName: ResourceName,
    PolicyUpdateToken: Schema_optionalKey(PolicyUpdateToken),
    SecurityServicePolicyData: SecurityServicePolicyData,
    ResourceType: ResourceType,
    ResourceTypeList: Schema_optionalKey(Schema_Array(ResourceType)),
    ResourceTags: Schema_optionalKey(
      Schema_Array(ResourceTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    ExcludeResourceTags: Schema_Boolean.annotate({ default: false }),
    RemediationEnabled: Schema_Boolean.annotate({ default: false }),
    DeleteUnusedFMManagedResources: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    IncludeMap: Schema_optionalKey(CustomerPolicyScopeMap),
    ExcludeMap: Schema_optionalKey(CustomerPolicyScopeMap),
    ResourceSetIds: Schema_optionalKey(Schema_Array(Base62Id)),
    PolicyDescription: Schema_optionalKey(ResourceDescription),
    PolicyStatus: Schema_optionalKey(CustomerPolicyStatus),
    ResourceTagLogicalOperator: Schema_optionalKey(ResourceTagLogicalOperator),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = typeof Policy.Type;

export const PossibleRemediationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    OrderedRemediationActions: Schema_Array(RemediationActionWithOrder),
    IsDefaultAction: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "PossibleRemediationAction" }),
);

export type PossibleRemediationAction = typeof PossibleRemediationAction.Type;

export const GetPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: Schema_optionalKey(Policy),
    PolicyArn: Schema_optionalKey(ResourceArn),
  }),
);

export type GetPolicyResponse = typeof GetPolicyResponse.Type;

export const PutPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: Policy,
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutPolicyRequest = typeof PutPolicyRequest.Type;

export const PutPolicyResponse = GetPolicyResponse;

export type PutPolicyResponse = typeof PutPolicyResponse.Type;

export const PossibleRemediationActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(LengthBoundedString),
    Actions: Schema_optionalKey(Schema_Array(PossibleRemediationAction)),
  }).annotate({ identifier: "PossibleRemediationActions" }),
);

export type PossibleRemediationActions = typeof PossibleRemediationActions.Type;

export const ResourceViolation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsVPCSecurityGroupViolation: Schema_optionalKey(
      AwsVPCSecurityGroupViolation,
    ),
    AwsEc2NetworkInterfaceViolation: Schema_optionalKey(
      AwsEc2NetworkInterfaceViolation,
    ),
    AwsEc2InstanceViolation: Schema_optionalKey(AwsEc2InstanceViolation),
    NetworkFirewallMissingFirewallViolation: Schema_optionalKey(
      NetworkFirewallMissingFirewallViolation,
    ),
    NetworkFirewallMissingSubnetViolation: Schema_optionalKey(
      NetworkFirewallMissingSubnetViolation,
    ),
    NetworkFirewallMissingExpectedRTViolation: Schema_optionalKey(
      NetworkFirewallMissingExpectedRTViolation,
    ),
    NetworkFirewallPolicyModifiedViolation: Schema_optionalKey(
      NetworkFirewallPolicyModifiedViolation,
    ),
    NetworkFirewallInternetTrafficNotInspectedViolation: Schema_optionalKey(
      NetworkFirewallInternetTrafficNotInspectedViolation,
    ),
    NetworkFirewallInvalidRouteConfigurationViolation: Schema_optionalKey(
      NetworkFirewallInvalidRouteConfigurationViolation,
    ),
    NetworkFirewallBlackHoleRouteDetectedViolation: Schema_optionalKey(
      NetworkFirewallBlackHoleRouteDetectedViolation,
    ),
    NetworkFirewallUnexpectedFirewallRoutesViolation: Schema_optionalKey(
      NetworkFirewallUnexpectedFirewallRoutesViolation,
    ),
    NetworkFirewallUnexpectedGatewayRoutesViolation: Schema_optionalKey(
      NetworkFirewallUnexpectedGatewayRoutesViolation,
    ),
    NetworkFirewallMissingExpectedRoutesViolation: Schema_optionalKey(
      NetworkFirewallMissingExpectedRoutesViolation,
    ),
    DnsRuleGroupPriorityConflictViolation: Schema_optionalKey(
      DnsRuleGroupPriorityConflictViolation,
    ),
    DnsDuplicateRuleGroupViolation: Schema_optionalKey(
      DnsDuplicateRuleGroupViolation,
    ),
    DnsRuleGroupLimitExceededViolation: Schema_optionalKey(
      DnsRuleGroupLimitExceededViolation,
    ),
    FirewallSubnetIsOutOfScopeViolation: Schema_optionalKey(
      FirewallSubnetIsOutOfScopeViolation,
    ),
    RouteHasOutOfScopeEndpointViolation: Schema_optionalKey(
      RouteHasOutOfScopeEndpointViolation,
    ),
    ThirdPartyFirewallMissingFirewallViolation: Schema_optionalKey(
      ThirdPartyFirewallMissingFirewallViolation,
    ),
    ThirdPartyFirewallMissingSubnetViolation: Schema_optionalKey(
      ThirdPartyFirewallMissingSubnetViolation,
    ),
    ThirdPartyFirewallMissingExpectedRouteTableViolation: Schema_optionalKey(
      ThirdPartyFirewallMissingExpectedRouteTableViolation,
    ),
    FirewallSubnetMissingVPCEndpointViolation: Schema_optionalKey(
      FirewallSubnetMissingVPCEndpointViolation,
    ),
    InvalidNetworkAclEntriesViolation: Schema_optionalKey(
      InvalidNetworkAclEntriesViolation,
    ),
    PossibleRemediationActions: Schema_optionalKey(PossibleRemediationActions),
    WebACLHasIncompatibleConfigurationViolation: Schema_optionalKey(
      WebACLHasIncompatibleConfigurationViolation,
    ),
    WebACLHasOutOfScopeResourcesViolation: Schema_optionalKey(
      WebACLHasOutOfScopeResourcesViolation,
    ),
  }).annotate({ identifier: "ResourceViolation" }),
);

export type ResourceViolation = typeof ResourceViolation.Type;

export const ViolationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: PolicyId,
    MemberAccount: AWSAccountId,
    ResourceId: ResourceId,
    ResourceType: ResourceType,
    ResourceViolations: Schema_Array(ResourceViolation),
    ResourceTags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    ResourceDescription: Schema_optionalKey(LengthBoundedString),
  }).annotate({ identifier: "ViolationDetail" }),
);

export type ViolationDetail = typeof ViolationDetail.Type;

export const GetViolationDetailsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ViolationDetail: Schema_optionalKey(ViolationDetail),
    }),
);

export type GetViolationDetailsResponse =
  typeof GetViolationDetailsResponse.Type;
