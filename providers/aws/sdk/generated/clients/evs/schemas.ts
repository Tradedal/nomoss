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
  Never,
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
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(env-[a-zA-Z0-9]{10})$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eipalloc-[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(cnctr-[a-zA-Z0-9]{10})$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vm-[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w.:/=+-@]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[a-f0-9]{8}([a-f0-9]{9})?$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-f0-9]{8}([a-f0-9]{9})?$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@!-]+|[a-zA-Z0-9/_+=.@!-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z0-9\\-]*)$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eipassoc-[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:evs:[a-z]{2}-[a-z]+-[0-9]:[0-9]{12}:environment\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\/(3[0-2]|[1-2][0-9]|[0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^acl-[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w.:/=+-@]+|$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pg-[a-f0-9]{8}([a-f0-9]{9})?$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^h-[a-f0-9]{8}([a-f0-9]{9})?$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\d{1,3}\\.){3}\\d{1,3}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const GetAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequest.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const GetDepotUrlResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    depotUrl: Schema_String,
    token: Schema_String,
  }),
);

export type GetDepotUrlResponse = typeof GetDepotUrlResponse.Type;

export const GetVersionsRequest = GetAccountSettingsRequest;

export type GetVersionsRequest = typeof GetVersionsRequest.Type;

export const TagPolicyException = InternalServerException;

export type TagPolicyException = typeof TagPolicyException.Type;

export const TooManyTagsException = InternalServerException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const EnvironmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "EnvironmentId" }),
  ),
);

export type EnvironmentId = typeof EnvironmentId.Type;

export const AllocationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(26),
    schemaPattern_3.annotate({ identifier: "AllocationId" }),
  ),
);

export type AllocationId = typeof AllocationId.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unknownOperation"),
    Literal("cannotParse"),
    Literal("fieldValidationFailed"),
    Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ConnectorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "ConnectorId" })),
);

export type ConnectorId = typeof ConnectorId.Type;

export const EntitlementType = /* @__PURE__ */ initializeSchema(() =>
  Literal("WINDOWS_SERVER").annotate({ identifier: "EntitlementType" }),
);

export type EntitlementType = typeof EntitlementType.Type;

export const VmId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "VmId" }),
  ),
);

export type VmId = typeof VmId.Type;

export const EnvironmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_6.annotate({ identifier: "EnvironmentName" }),
  ),
);

export type EnvironmentName = typeof EnvironmentName.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(21),
    schemaPattern_8.annotate({ identifier: "VpcId" }),
  ),
);

export type VpcId = typeof VpcId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(15),
    isMaxCodePoints(24),
    schemaPattern_9.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const VcfVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VCF-5.2.1"),
    Literal("VCF-5.2.2"),
    Literal("SELF_DEPLOYED"),
  ]).annotate({ identifier: "VcfVersion" }),
);

export type VcfVersion = typeof VcfVersion.Type;

export const ConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OPERATIONS_MANAGER"),
    Literal("SDDC_MANAGER"),
    Literal("VCENTER"),
  ]).annotate({ identifier: "ConnectorType" }),
);

export type ConnectorType = typeof ConnectorType.Type;

export const ApplianceFqdn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_10.annotate({ identifier: "ApplianceFqdn" }),
  ),
);

export type ApplianceFqdn = typeof ApplianceFqdn.Type;

export const SecretIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_11.annotate({ identifier: "SecretIdentifier" }),
  ),
);

export type SecretIdentifier = typeof SecretIdentifier.Type;

export const EsxVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(128).annotate({ identifier: "EsxVersion" }),
  ),
);

export type EsxVersion = typeof EsxVersion.Type;

export const HostName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "HostName" })),
);

export type HostName = typeof HostName.Type;

export const AssociationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(26),
    schemaPattern_13.annotate({ identifier: "AssociationId" }),
  ),
);

export type AssociationId = typeof AssociationId.Type;

export const EnvironmentState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETING"),
    Literal("DELETED"),
    Literal("CREATE_FAILED"),
  ]).annotate({ identifier: "EnvironmentState" }),
);

export type EnvironmentState = typeof EnvironmentState.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_14.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Cidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_15.annotate({ identifier: "Cidr" })),
);

export type Cidr = typeof Cidr.Type;

export const VlanState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETING"),
    Literal("DELETED"),
    Literal("CREATE_FAILED"),
  ]).annotate({ identifier: "VlanState" }),
);

export type VlanState = typeof VlanState.Type;

export const NetworkAclId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(21),
    schemaPattern_16.annotate({ identifier: "NetworkAclId" }),
  ),
);

export type NetworkAclId = typeof NetworkAclId.Type;

export const VmName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "VmName" }),
  ),
);

export type VmName = typeof VmName.Type;

export const EntitlementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("DELETED"),
    Literal("AT_RISK"),
    Literal("ENTITLEMENT_REMOVED"),
    Literal("CREATE_FAILED"),
  ]).annotate({ identifier: "EntitlementStatus" }),
);

export type EntitlementStatus = typeof EntitlementStatus.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: Schema_String,
    errorMessage: Schema_String,
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_17.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(25),
    schemaPattern_18.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const RouteServerPeering = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(21).annotate({ identifier: "RouteServerPeering" }),
  ),
);

export type RouteServerPeering = typeof RouteServerPeering.Type;

export const SolutionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_19.annotate({ identifier: "SolutionKey" }),
  ),
);

export type SolutionKey = typeof SolutionKey.Type;

export const VSanLicenseKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_19.annotate({ identifier: "VSanLicenseKey" }),
  ),
);

export type VSanLicenseKey = typeof VSanLicenseKey.Type;

export const KeyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "KeyName" }),
  ),
);

export type KeyName = typeof KeyName.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("i4i.metal"),
    Literal("i7i.metal-24xl"),
    Literal("i7i.metal-48xl"),
    Literal("r7i.metal-24xl"),
    Literal("r7i.metal-48xl"),
    Literal("i7ie.metal-24xl"),
  ]).annotate({ identifier: "InstanceType" }),
);

export type InstanceType = typeof InstanceType.Type;

export const PlacementGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25),
    schemaPattern_20.annotate({ identifier: "PlacementGroupId" }),
  ),
);

export type PlacementGroupId = typeof PlacementGroupId.Type;

export const DedicatedHostId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(25),
    schemaPattern_21.annotate({ identifier: "DedicatedHostId" }),
  ),
);

export type DedicatedHostId = typeof DedicatedHostId.Type;

export const CheckResult = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PASSED"), Literal("FAILED"), Literal("UNKNOWN")]).annotate({
    identifier: "CheckResult",
  }),
);

export type CheckResult = typeof CheckResult.Type;

export const Secret = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretArn: optionalKey(Schema_String),
  }).annotate({ identifier: "Secret" }),
);

export type Secret = typeof Secret.Type;

export const ConnectorState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATE_FAILED"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("UPDATE_FAILED"),
    Literal("DELETING"),
    Literal("DELETED"),
  ]).annotate({ identifier: "ConnectorState" }),
);

export type ConnectorState = typeof ConnectorState.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_22.annotate({ identifier: "IpAddress" })),
);

export type IpAddress = typeof IpAddress.Type;

export const HostState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATED"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("DELETED"),
    Literal("CREATE_FAILED"),
    Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "HostState" }),
);

export type HostState = typeof HostState.Type;

export const SettingName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_23.annotate({ identifier: "SettingName" }),
  ),
);

export type SettingName = typeof SettingName.Type;

export const SettingValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_23.annotate({ identifier: "SettingValue" }),
  ),
);

export type SettingValue = typeof SettingValue.Type;

export const CheckType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KEY_REUSE"),
    Literal("KEY_COVERAGE"),
    Literal("REACHABILITY"),
    Literal("HOST_COUNT"),
    Literal("VCENTER_REACHABILITY"),
    Literal("VCENTER_VM_SYNC"),
    Literal("VCENTER_VM_EVENT"),
    Literal("OPERATIONS_MANAGER_REACHABILITY"),
    Literal("SDDC_MANAGER_REACHABILITY"),
    Literal("SDDC_MANAGER_HOST_COUNT"),
    Literal("SDDC_MANAGER_KEY_COVERAGE"),
    Literal("SDDC_MANAGER_KEY_REUSE"),
    Literal("CONNECTOR_HEALTH"),
  ]).annotate({ identifier: "CheckType" }),
);

export type CheckType = typeof CheckType.Type;

export const NetworkInterfaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "NetworkInterfaceId" }),
  ),
);

export type NetworkInterfaceId = typeof NetworkInterfaceId.Type;

export const DeleteEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(ClientToken),
    environmentId: EnvironmentId,
  }),
);

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequest.Type;

export const GetDepotUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: EnvironmentId,
    rotate: optionalKey(Schema_Boolean),
  }),
);

export type GetDepotUrlRequest = typeof GetDepotUrlRequest.Type;

export const GetEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: EnvironmentId,
  }),
);

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const ListEnvironmentConnectorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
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
      environmentId: EnvironmentId,
    }),
  );

export type ListEnvironmentConnectorsRequest =
  typeof ListEnvironmentConnectorsRequest.Type;

export const ListEnvironmentHostsRequest = ListEnvironmentConnectorsRequest;

export type ListEnvironmentHostsRequest =
  typeof ListEnvironmentHostsRequest.Type;

export const ListEnvironmentVlansRequest = ListEnvironmentConnectorsRequest;

export type ListEnvironmentVlansRequest =
  typeof ListEnvironmentVlansRequest.Type;

export const AssociateEipToVlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(ClientToken),
    environmentId: EnvironmentId,
    vlanName: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    allocationId: AllocationId,
  }),
);

export type AssociateEipToVlanRequest = typeof AssociateEipToVlanRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteEnvironmentConnectorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(ClientToken),
      environmentId: EnvironmentId,
      connectorId: ConnectorId,
    }),
  );

export type DeleteEnvironmentConnectorRequest =
  typeof DeleteEnvironmentConnectorRequest.Type;

export const ListVmEntitlementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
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
    environmentId: EnvironmentId,
    connectorId: ConnectorId,
    entitlementType: EntitlementType,
  }),
);

export type ListVmEntitlementsRequest = typeof ListVmEntitlementsRequest.Type;

export const CreateEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(ClientToken),
    environmentId: EnvironmentId,
    connectorId: ConnectorId,
    entitlementType: EntitlementType,
    vmIds: Schema_Array(VmId).check(isMinLength(1), isMaxLength(100)),
  }),
);

export type CreateEntitlementRequest = typeof CreateEntitlementRequest.Type;

export const DeleteEntitlementRequest = CreateEntitlementRequest;

export type DeleteEntitlementRequest = typeof DeleteEntitlementRequest.Type;

export const CreateEnvironmentConnectorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(ClientToken),
      environmentId: EnvironmentId,
      type: ConnectorType,
      applianceFqdn: ApplianceFqdn,
      secretIdentifier: SecretIdentifier,
    }),
  );

export type CreateEnvironmentConnectorRequest =
  typeof CreateEnvironmentConnectorRequest.Type;

export const UpdateEnvironmentConnectorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(ClientToken),
      environmentId: EnvironmentId,
      connectorId: ConnectorId,
      applianceFqdn: optionalKey(ApplianceFqdn),
      secretIdentifier: optionalKey(SecretIdentifier),
    }),
  );

export type UpdateEnvironmentConnectorRequest =
  typeof UpdateEnvironmentConnectorRequest.Type;

export const DeleteEnvironmentHostRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(ClientToken),
      environmentId: EnvironmentId,
      hostName: HostName,
    }),
);

export type DeleteEnvironmentHostRequest =
  typeof DeleteEnvironmentHostRequest.Type;

export const VcfHostnames = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vCenter: HostName,
    nsx: HostName,
    nsxManager1: HostName,
    nsxManager2: HostName,
    nsxManager3: HostName,
    nsxEdge1: HostName,
    nsxEdge2: HostName,
    sddcManager: HostName,
    cloudBuilder: HostName,
  }).annotate({ identifier: "VcfHostnames" }),
);

export type VcfHostnames = typeof VcfHostnames.Type;

export const DisassociateEipFromVlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(ClientToken),
      environmentId: EnvironmentId,
      vlanName: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      associationId: AssociationId,
    }),
);

export type DisassociateEipFromVlanRequest =
  typeof DisassociateEipFromVlanRequest.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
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
    state: optionalKey(Schema_Array(EnvironmentState)),
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const InitialVlanInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: Cidr,
  }).annotate({ identifier: "InitialVlanInfo" }),
);

export type InitialVlanInfo = typeof InitialVlanInfo.Type;

export const VmEntitlement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vmId: optionalKey(VmId),
    environmentId: optionalKey(EnvironmentId),
    connectorId: optionalKey(ConnectorId),
    vmName: optionalKey(VmName),
    type: optionalKey(EntitlementType),
    status: optionalKey(EntitlementStatus),
    lastSyncedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stoppedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    errorDetail: optionalKey(ErrorDetail),
  }).annotate({ identifier: "VmEntitlement" }),
);

export type VmEntitlement = typeof VmEntitlement.Type;

export const RequestTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "RequestTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestTagMap = typeof RequestTagMap.Type;

export const ResponseTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "ResponseTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseTagMap = typeof ResponseTagMap.Type;

export const ServiceAccessSecurityGroups = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      securityGroups: optionalKey(
        Schema_Array(SecurityGroupId).check(isMaxLength(2)),
      ),
    }).annotate({ identifier: "ServiceAccessSecurityGroups" }),
);

export type ServiceAccessSecurityGroups =
  typeof ServiceAccessSecurityGroups.Type;

export const ConnectivityInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    privateRouteServerPeerings: Schema_Array(RouteServerPeering).check(
      isMinLength(2),
      isMaxLength(2),
    ),
  }).annotate({ identifier: "ConnectivityInfo" }),
);

export type ConnectivityInfo = typeof ConnectivityInfo.Type;

export const LicenseInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    solutionKey: SolutionKey,
    vsanKey: VSanLicenseKey,
  }).annotate({ identifier: "LicenseInfo" }),
);

export type LicenseInfo = typeof LicenseInfo.Type;

export const VcfVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vcfVersion: VcfVersion,
    status: Schema_String,
    defaultEsxVersion: Schema_String,
    instanceTypes: Schema_Array(InstanceType),
  }).annotate({ identifier: "VcfVersionInfo" }),
);

export type VcfVersionInfo = typeof VcfVersionInfo.Type;

export const InstanceTypeEsxVersionsInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceType: InstanceType,
      esxVersions: Schema_Array(Schema_String),
    }).annotate({ identifier: "InstanceTypeEsxVersionsInfo" }),
);

export type InstanceTypeEsxVersionsInfo =
  typeof InstanceTypeEsxVersionsInfo.Type;

export const HostInfoForCreate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostName: HostName,
    keyName: KeyName,
    instanceType: InstanceType,
    placementGroupId: optionalKey(PlacementGroupId),
    dedicatedHostId: optionalKey(DedicatedHostId),
  }).annotate({ identifier: "HostInfoForCreate" }),
);

export type HostInfoForCreate = typeof HostInfoForCreate.Type;

export const EnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: optionalKey(EnvironmentId),
    environmentName: optionalKey(EnvironmentName),
    vcfVersion: optionalKey(VcfVersion),
    environmentStatus: optionalKey(CheckResult),
    environmentState: optionalKey(EnvironmentState),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    modifiedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    environmentArn: optionalKey(Arn),
  }).annotate({ identifier: "EnvironmentSummary" }),
);

export type EnvironmentSummary = typeof EnvironmentSummary.Type;

export const EipAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: optionalKey(AssociationId),
    allocationId: optionalKey(AllocationId),
    ipAddress: optionalKey(IpAddress),
  }).annotate({ identifier: "EipAssociation" }),
);

export type EipAssociation = typeof EipAssociation.Type;

export const AccountSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: SettingName,
    value: SettingValue,
  }).annotate({ identifier: "AccountSetting" }),
);

export type AccountSetting = typeof AccountSetting.Type;

export const Check = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(CheckType),
    id: optionalKey(Schema_String),
    result: optionalKey(CheckResult),
    impairedSince: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Check" }),
);

export type Check = typeof Check.Type;

export const ConnectorCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(CheckType),
    result: optionalKey(CheckResult),
    lastCheckAttempt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    impairedSince: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConnectorCheck" }),
);

export type ConnectorCheck = typeof ConnectorCheck.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkInterfaceId: optionalKey(NetworkInterfaceId),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const InitialVlans = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vmkManagement: InitialVlanInfo,
    vmManagement: InitialVlanInfo,
    vMotion: InitialVlanInfo,
    vSan: InitialVlanInfo,
    vTep: InitialVlanInfo,
    edgeVTep: InitialVlanInfo,
    nsxUplink: InitialVlanInfo,
    hcx: InitialVlanInfo,
    expansionVlan1: InitialVlanInfo,
    expansionVlan2: InitialVlanInfo,
    isHcxPublic: optionalKey(Schema_Boolean.annotate({ default: false })),
    hcxNetworkAclId: optionalKey(NetworkAclId),
  }).annotate({ identifier: "InitialVlans" }),
);

export type InitialVlans = typeof InitialVlans.Type;

export const CreateEntitlementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entitlements: optionalKey(Schema_Array(VmEntitlement)),
  }),
);

export type CreateEntitlementResponse = typeof CreateEntitlementResponse.Type;

export const DeleteEntitlementResponse = CreateEntitlementResponse;

export type DeleteEntitlementResponse = typeof DeleteEntitlementResponse.Type;

export const ListVmEntitlementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    entitlements: optionalKey(Schema_Array(VmEntitlement)),
  }),
);

export type ListVmEntitlementsResponse = typeof ListVmEntitlementsResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Arn,
    tags: RequestTagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(ResponseTagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const GetVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vcfVersions: Schema_Array(VcfVersionInfo),
    instanceTypeEsxVersions: Schema_Array(InstanceTypeEsxVersionsInfo),
  }),
);

export type GetVersionsResponse = typeof GetVersionsResponse.Type;

export const CreateEnvironmentHostRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(ClientToken),
      environmentId: EnvironmentId,
      host: HostInfoForCreate,
      esxVersion: optionalKey(EsxVersion),
    }),
);

export type CreateEnvironmentHostRequest =
  typeof CreateEnvironmentHostRequest.Type;

export const ListEnvironmentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(Schema_String),
    environmentSummaries: optionalKey(Schema_Array(EnvironmentSummary)),
  }),
);

export type ListEnvironmentsResponse = typeof ListEnvironmentsResponse.Type;

export const Vlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vlanId: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    cidr: optionalKey(Cidr),
    availabilityZone: optionalKey(Schema_String),
    functionName: optionalKey(Schema_String),
    subnetId: optionalKey(SubnetId),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    modifiedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    vlanState: optionalKey(VlanState),
    stateDetails: optionalKey(Schema_String),
    eipAssociations: optionalKey(Schema_Array(EipAssociation)),
    isPublic: optionalKey(Schema_Boolean),
    networkAclId: optionalKey(NetworkAclId),
  }).annotate({ identifier: "Vlan" }),
);

export type Vlan = typeof Vlan.Type;

export const GetAccountSettingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    settings: optionalKey(
      Schema_Array(AccountSetting).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type GetAccountSettingsResponse = typeof GetAccountSettingsResponse.Type;

export const PutAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    settings: Schema_Array(AccountSetting).check(
      isMinLength(0),
      isMaxLength(100),
    ),
  }),
);

export type PutAccountSettingsRequest = typeof PutAccountSettingsRequest.Type;

export const PutAccountSettingsResponse = GetAccountSettingsResponse;

export type PutAccountSettingsResponse = typeof PutAccountSettingsResponse.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: optionalKey(EnvironmentId),
    environmentState: optionalKey(EnvironmentState),
    stateDetails: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    modifiedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    environmentArn: optionalKey(Arn),
    environmentName: optionalKey(EnvironmentName),
    vpcId: optionalKey(VpcId),
    serviceAccessSubnetId: optionalKey(SubnetId),
    vcfVersion: optionalKey(VcfVersion),
    termsAccepted: optionalKey(Schema_Boolean),
    licenseInfo: optionalKey(
      Schema_Array(LicenseInfo).check(isMinLength(1), isMaxLength(1)),
    ),
    siteId: optionalKey(Schema_String),
    environmentStatus: optionalKey(CheckResult),
    checks: optionalKey(Schema_Array(Check)),
    connectivityInfo: optionalKey(ConnectivityInfo),
    vcfHostnames: optionalKey(VcfHostnames),
    kmsKeyId: optionalKey(Schema_String),
    serviceAccessSecurityGroups: optionalKey(ServiceAccessSecurityGroups),
    credentials: optionalKey(Schema_Array(Secret)),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: optionalKey(EnvironmentId),
    connectorId: optionalKey(ConnectorId),
    type: optionalKey(ConnectorType),
    applianceFqdn: optionalKey(ApplianceFqdn),
    secretArn: optionalKey(SecretIdentifier),
    state: optionalKey(ConnectorState),
    stateDetails: optionalKey(Schema_String),
    status: optionalKey(CheckResult),
    checks: optionalKey(Schema_Array(ConnectorCheck)),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    modifiedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostName: optionalKey(HostName),
    ipAddress: optionalKey(IpAddress),
    keyName: optionalKey(KeyName),
    instanceType: optionalKey(InstanceType),
    placementGroupId: optionalKey(PlacementGroupId),
    dedicatedHostId: optionalKey(DedicatedHostId),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    modifiedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    hostState: optionalKey(HostState),
    stateDetails: optionalKey(Schema_String),
    ec2InstanceId: optionalKey(Schema_String),
    networkInterfaces: optionalKey(
      Schema_Array(NetworkInterface).check(isMaxLength(2)),
    ),
  }).annotate({ identifier: "Host" }),
);

export type Host = typeof Host.Type;

export const CreateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(ClientToken),
    environmentName: optionalKey(EnvironmentName),
    kmsKeyId: optionalKey(Schema_String),
    tags: optionalKey(RequestTagMap),
    serviceAccessSecurityGroups: optionalKey(ServiceAccessSecurityGroups),
    vpcId: VpcId,
    serviceAccessSubnetId: SubnetId,
    vcfVersion: VcfVersion,
    termsAccepted: Schema_Boolean,
    initialVlans: InitialVlans,
    connectivityInfo: optionalKey(ConnectivityInfo),
    licenseInfo: optionalKey(
      Schema_Array(LicenseInfo).check(isMinLength(1), isMaxLength(1)),
    ),
    hosts: optionalKey(
      Schema_Array(HostInfoForCreate).check(isMinLength(4), isMaxLength(4)),
    ),
    vcfHostnames: optionalKey(VcfHostnames),
    siteId: optionalKey(Schema_String),
  }),
);

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequest.Type;

export const AssociateEipToVlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vlan: optionalKey(Vlan),
  }),
);

export type AssociateEipToVlanResponse = typeof AssociateEipToVlanResponse.Type;

export const DisassociateEipFromVlanResponse = AssociateEipToVlanResponse;

export type DisassociateEipFromVlanResponse =
  typeof DisassociateEipFromVlanResponse.Type;

export const ListEnvironmentVlansResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(Schema_String),
      environmentVlans: optionalKey(Schema_Array(Vlan)),
    }),
);

export type ListEnvironmentVlansResponse =
  typeof ListEnvironmentVlansResponse.Type;

export const CreateEnvironmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environment: optionalKey(Environment),
  }),
);

export type CreateEnvironmentResponse = typeof CreateEnvironmentResponse.Type;

export const DeleteEnvironmentResponse = CreateEnvironmentResponse;

export type DeleteEnvironmentResponse = typeof DeleteEnvironmentResponse.Type;

export const GetEnvironmentResponse = CreateEnvironmentResponse;

export type GetEnvironmentResponse = typeof GetEnvironmentResponse.Type;

export const CreateEnvironmentConnectorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connector: optionalKey(Connector),
    }),
  );

export type CreateEnvironmentConnectorResponse =
  typeof CreateEnvironmentConnectorResponse.Type;

export const DeleteEnvironmentConnectorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connector: optionalKey(Connector),
      environmentSummary: optionalKey(EnvironmentSummary),
    }),
  );

export type DeleteEnvironmentConnectorResponse =
  typeof DeleteEnvironmentConnectorResponse.Type;

export const ListEnvironmentConnectorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      connectors: optionalKey(Schema_Array(Connector)),
    }),
  );

export type ListEnvironmentConnectorsResponse =
  typeof ListEnvironmentConnectorsResponse.Type;

export const UpdateEnvironmentConnectorResponse =
  CreateEnvironmentConnectorResponse;

export type UpdateEnvironmentConnectorResponse =
  typeof UpdateEnvironmentConnectorResponse.Type;

export const CreateEnvironmentHostResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentSummary: optionalKey(EnvironmentSummary),
      host: optionalKey(Host),
    }),
);

export type CreateEnvironmentHostResponse =
  typeof CreateEnvironmentHostResponse.Type;

export const DeleteEnvironmentHostResponse = CreateEnvironmentHostResponse;

export type DeleteEnvironmentHostResponse =
  typeof DeleteEnvironmentHostResponse.Type;

export const ListEnvironmentHostsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(Schema_String),
      environmentHosts: optionalKey(Schema_Array(Host)),
    }),
);

export type ListEnvironmentHostsResponse =
  typeof ListEnvironmentHostsResponse.Type;
