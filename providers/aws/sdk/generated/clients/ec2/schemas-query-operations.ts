// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import {
  encodeKeys,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
} from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_12,
} from "./schemaPatterns.js";
import {
  AccessScopePathRequest,
  AccountAttributeName,
  AccountVpcEncryptionControlMode1,
  AddIpamOperatingRegion,
  AddIpamOrganizationalUnitExclusion,
  AddPrefixListEntry,
  AddressAttributeName,
  AddressFamily1,
  Affinity,
  AggregationStatusEnum1,
  AllowedImagesSettingsEnabledState1,
  ApplyCancellationCharges1,
  ArchitectureType1,
  ArchitectureValues1,
  AsnAuthorizationContext,
  AttributeBooleanValue1,
  AttributeValue1,
  AutoPlacement1,
  AvailabilityMode1,
  AvailabilityZoneAddress,
  AwsOrganizationsFeature1,
  BlockDeviceMapping1,
  BootModeOverrideValues,
  BootModeValues1,
  CallerRole,
  CapacityBlockInstanceTypePreference,
  CapacityManagerCondition,
  CapacityReservationDeliveryPreference1,
  CapacityReservationInstancePlatform1,
  CapacityReservationSpecification,
  CapacityReservationTenancy1,
  CapacityUnit,
  ChronologicalOrder,
  CidrAuthorizationContext,
  ClientConnectOptions,
  ClientData,
  ClientLoginBannerOptions,
  ClientRouteEnforcementOptions,
  ClientVpnAuthenticationRequest,
  ClientVpnAuthorizationPolicyShadowMode1,
  ConnectionLogOptions,
  ConnectionTrackingSpecificationRequest1,
  ConnectivityType1,
  CopyTagsFromSource,
  CpuOptionsRequest,
  CreatePeeringConnectionOptionsRequest,
  CreateTransitGatewayConnectRequestOptions,
  CreateTransitGatewayMulticastDomainRequestOptions,
  CreateTransitGatewayPeeringAttachmentRequestOptions,
  CreateTransitGatewayVpcAttachmentRequestOptions,
  CreateVerifiedAccessEndpointCidrOptions,
  CreateVerifiedAccessEndpointEniOptions,
  CreateVerifiedAccessEndpointLoadBalancerOptions,
  CreateVerifiedAccessEndpointRdsOptions,
  CreateVerifiedAccessNativeApplicationOidcOptions,
  CreateVerifiedAccessTrustProviderDeviceOptions,
  CreateVerifiedAccessTrustProviderOidcOptions,
  CreateVolumePermissionModifications,
  CreditSpecificationRequest,
  CurrencyCodeValues1,
  CustomTagKeyValueRequestPair,
  DataQuery,
  DefaultHttpTokensEnforcedState,
  DefaultInstanceMetadataEndpointState,
  DefaultInstanceMetadataTagsState,
  DeregisterInstanceTagAttributeRequest,
  DestinationOptionsRequest,
  DevicePostureOptions,
  DeviceTrustProviderType1,
  DiskImage,
  DiskImageDetail,
  DiskImageFormat1,
  DnsOptionsSpecification,
  DnsServersOptionsModifyStructure,
  DomainType1,
  EkPubKeyFormat1,
  EkPubKeyType1,
  ElasticGpuSpecification,
  ElasticInferenceAccelerator,
  EnaSrdSpecification,
  EnclaveOptionsRequest,
  EndDateType1,
  EndpointIpAddressType1,
  EventType1,
  ExcessCapacityTerminationPolicy1,
  ExportEnvironment1,
  ExportTaskS3LocationRequest,
  ExportToS3TaskSpecification,
  ExternalAuthorityConfiguration,
  FastLaunchLaunchTemplateSpecificationRequest,
  FastLaunchSnapshotConfigurationRequest,
  Filter,
  FleetCapacityReservationTenancy1,
  FleetEventType1,
  FleetExcessCapacityTerminationPolicy1,
  FleetInstanceMatchCriteria1,
  FleetLaunchTemplateConfigRequest,
  FleetType1,
  FlexCostAllocationNetworkResourceScope,
  FlexCostAllocationNetworkResourceType1,
  FlowLogsResourceType,
  FpgaImageAttributeName,
  GatewayType1,
  GroupBy,
  HealthCheckPathRequestObject,
  HibernationOptionsRequest,
  HostCpuOptionsRequest,
  HostMaintenance1,
  HostnameType1,
  HostRecovery1,
  HostTenancy,
  HttpTokensState1,
  IamInstanceProfileSpecification1,
  IcmpTypeCode1,
  ImageAttributeName,
  ImageBlockPublicAccessEnabledState1,
  ImageCriterionRequest,
  ImageDiskContainer,
  ImageUsageResourceTypeRequest,
  ImdsSupportValues1,
  ImportImageLicenseConfigurationRequest,
  ImportInstanceLaunchSpecification,
  InstanceAttributeName,
  InstanceAutoRecoveryState1,
  InstanceBandwidthWeighting1,
  InstanceBlockDeviceMappingSpecification,
  InstanceCreditSpecificationRequest,
  InstanceEventWindowAssociationRequest,
  InstanceEventWindowDisassociationRequest,
  InstanceEventWindowTimeRangeRequest,
  InstanceFlexCostAllocationPolicyDocument1,
  InstanceInterruptionBehavior1,
  InstanceIpv6Address1,
  InstanceMaintenanceOptionsRequest,
  InstanceMarketOptionsRequest,
  InstanceMatchCriteria1,
  InstanceMetadataEndpointState1,
  InstanceMetadataOptionsRequest,
  InstanceMetadataProtocolState1,
  InstanceMetadataTagsState1,
  InstanceNetworkInterfaceSpecification1,
  InstanceNetworkPerformanceOptionsRequest,
  InstanceRebootMigrationState1,
  InstanceRequirementsRequest1,
  InstanceRequirementsWithMetadataRequest,
  InstanceSecondaryInterfaceSpecificationRequest,
  InstanceSpecification,
  InstanceType1,
  InstanceTypeSpecificationRequest,
  IntegrateServices,
  InterfacePermissionType1,
  InternetGatewayBlockMode1,
  InternetGatewayExclusionMode1,
  IpAddressType1,
  IpamCidrAuthorizationContext,
  IpamMeteredAccount1,
  IpamPolicyAllocationRuleRequest,
  IpamPolicyResourceType1,
  IpamPoolAwsService1,
  IpamPoolPublicIpSource1,
  IpamPoolSourceResourceRequest,
  IpamPrefixListResolverRuleRequest,
  IpamResourceType1,
  IpamTier1,
  IpPermission1,
  IpScopeEnum1,
  IpVersionEnum1,
  Ipv4PrefixSpecificationRequest1,
  Ipv6PrefixSpecificationRequest1,
  KeyFormat,
  KeyType1,
  LaunchPermissionModifications,
  LaunchTemplateConfig1,
  LaunchTemplateSpecification,
  LicenseConfigurationRequest,
  LoadPermissionModifications,
  LocalGatewayRouteTableMode1,
  LocationType1,
  LockMode,
  LogDestinationType1,
  MacSystemIntegrityProtectionConfigurationRequest,
  MacSystemIntegrityProtectionSettingStatus1,
  ManagedResourceDefaultVisibility1,
  MetadataDefaultHttpTokensState,
  Metric1,
  MetricType1,
  ModifyAvailabilityZoneOptInStatus,
  ModifyTransitGatewayOptions,
  ModifyTransitGatewayPeeringAttachmentRequestOptions,
  ModifyTransitGatewayVpcAttachmentRequestOptions,
  ModifyVerifiedAccessEndpointCidrOptions,
  ModifyVerifiedAccessEndpointEniOptions,
  ModifyVerifiedAccessEndpointLoadBalancerOptions,
  ModifyVerifiedAccessEndpointRdsOptions,
  ModifyVerifiedAccessNativeApplicationOidcOptions,
  ModifyVerifiedAccessTrustProviderDeviceOptions,
  ModifyVerifiedAccessTrustProviderOidcOptions,
  ModifyVpnTunnelOptionsSpecification,
  MultiAvailabilityZoneVolumeConfigurationModifyRequest,
  MultiAvailabilityZoneVolumeConfigurationRequest,
  NatFlexCostAllocationPolicyDocument1,
  NestedVirtualizationSpecification1,
  NetworkInterfaceAttachmentChanges,
  NetworkInterfaceAttribute,
  NetworkInterfaceCreationType,
  NetworkProtocolEnum1,
  NewDhcpConfiguration,
  OfferingClassType1,
  OfferingTypeValues1,
  OnDemandOptionsRequest,
  OperationType,
  OperatorRequest,
  OutputFormat1,
  PathRequestFilter,
  PayerResponsibility1,
  PayerResponsibilityScope1,
  PayerResponsibilityType1,
  PcxFlexCostAllocationPolicyDocument1,
  PeeringConnectionOptionsRequest,
  PermissionType1,
  Placement1,
  PlacementStrategy1,
  PlatformValues1,
  PortRange1,
  PriceScheduleSpecification,
  PrivateDnsNameOptionsRequest,
  PrivateIpAddressSpecification1,
  Protocol1,
  PublicIpDnsOption,
  PurchaseRequest,
  RegisterInstanceTagAttributeRequest,
  RemoveIpamOperatingRegion,
  RemoveIpamOrganizationalUnitExclusion,
  RemovePrefixListEntry,
  ReportInstanceReasonCodes,
  ReportStatusType,
  RequestIpamResourceTag,
  RequestLaunchTemplateData,
  RequestSpotLaunchSpecification,
  ReservationFleetInstanceSpecification,
  ReservedCapacityOptionsRequest,
  ReservedInstanceLimitPrice,
  ReservedInstancesConfiguration1,
  ResetFpgaImageAttributeName,
  ResetImageAttributeName,
  ResourceTypeRequest,
  RIProductDescription1,
  Rir1,
  RouteServerBgpOptionsRequest,
  RouteServerPersistRoutesAction,
  RuleAction1,
  RunInstancesMonitoringEnabled1,
  S3ObjectTag,
  Schedule1,
  ScheduledInstanceRecurrenceRequest,
  ScheduledInstancesLaunchSpecification,
  SecondaryNetworkAclAddressType1,
  SecondaryNetworkAclEntryKeyRequest,
  SecondaryNetworkAclEntryRequest,
  SecondaryNetworkType1,
  SecondaryNetworkVlanMode1,
  SecureBlobAttributeValue,
  SecurityGroupAttributeName,
  SecurityGroupRuleDescription,
  SecurityGroupRuleUpdate,
  SelfServicePortal,
  ShutdownBehavior1,
  SlotDateTimeRangeRequest,
  SlotStartTimeRangeRequest,
  SnapshotAttributeName,
  SnapshotBlockPublicAccessState1,
  SnapshotDiskContainer,
  SnapshotLocationEnum,
  SpotFleetRequestConfigData1,
  SpotInstanceType1,
  SpotOptionsRequest,
  SpreadLevel1,
  StatisticType1,
  Storage1,
  StorageLocation,
  SubnetCidrReservationType1,
  SubnetConfiguration,
  SupportabilityMarketType,
  Tag1,
  TagFieldSpecificationRequest,
  TagSpecification1,
  TargetCapacitySpecificationRequest,
  TargetCapacityUnitType1,
  TargetConfigurationRequest,
  TargetStorageTier,
  Tenancy1,
  TpmSupportValues1,
  TrafficDirection1,
  TrafficIpAddressType1,
  TrafficMirrorFilterRuleField,
  TrafficMirrorNetworkService1,
  TrafficMirrorPortRangeRequest,
  TrafficMirrorRuleAction1,
  TrafficMirrorSessionField,
  TrafficType1,
  TransitGatewayAttachmentNatGatewaySupportValue,
  TransitGatewayAttachmentNatSystemRouteSupportValue1,
  TransitGatewayAttachmentResourceType1,
  TransitGatewayConfigurationInputStructure,
  TransitGatewayConnectRequestBgpOptions,
  TransitGatewayMeteringPayerType1,
  TransitGatewayNatRuleRequest,
  TransitGatewayRequestOptions,
  TransitGatewayRequestPolicyRule,
  TransportProtocol1,
  TrimOnAttach1,
  TrustProviderType1,
  UnlimitedSupportedInstanceFamily1,
  UserTrustProviderType1,
  VerificationMethod,
  VerifiedAccessEndpointAttachmentType1,
  VerifiedAccessEndpointType1,
  VerifiedAccessLogOptions,
  VerifiedAccessSseSpecificationRequest,
  VirtualEdgeNetworkGatewayAllowedAdvertisementType1,
  VirtualEdgeNetworkGatewayRouteRequest,
  VirtualEdgeNetworkGatewayRouteTableAddressType1,
  VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest,
  VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest,
  VirtualEdgeNetworkRouteServerPeerEndpoint1,
  VirtualizationType1,
  VolumeAttributeName,
  VolumeDetail,
  VolumePlacement1,
  VolumeType1,
  VpcAttributeName,
  VpcEncryptionControlConfiguration,
  VpcEncryptionControlExclusionStateInput,
  VpcEncryptionControlMode1,
  VpcEndpointType1,
  VpcTenancy,
  VpnConcentratorType,
  VpnConnectionOptionsSpecification,
  VpnTunnelBandwidth1,
  ZeroSizePreference1,
} from "./schemas-query-models.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const AcceptCapacityReservationBillingOwnershipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      CapacityReservationId: Schema_String,
    }),
  );

export type AcceptCapacityReservationBillingOwnershipRequest =
  typeof AcceptCapacityReservationBillingOwnershipRequest.Type;

export const AcceptTransitGatewayClientVpnAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AcceptTransitGatewayClientVpnAttachmentRequest =
  typeof AcceptTransitGatewayClientVpnAttachmentRequest.Type;

export const AcceptTransitGatewayMulticastDomainAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMulticastDomainId: optionalKey(Schema_String),
      TransitGatewayAttachmentId: optionalKey(Schema_String),
      SubnetIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AcceptTransitGatewayMulticastDomainAssociationsRequest =
  typeof AcceptTransitGatewayMulticastDomainAssociationsRequest.Type;

export const AcceptTransitGatewayPeeringAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type AcceptTransitGatewayPeeringAttachmentRequest =
  typeof AcceptTransitGatewayPeeringAttachmentRequest.Type;

export const AcceptTransitGatewaySseConnectAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type AcceptTransitGatewaySseConnectAttachmentRequest =
  typeof AcceptTransitGatewaySseConnectAttachmentRequest.Type;

export const AcceptTransitGatewayVpcAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type AcceptTransitGatewayVpcAttachmentRequest =
  typeof AcceptTransitGatewayVpcAttachmentRequest.Type;

export const AcceptVpcEndpointConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: Schema_String,
      VpcEndpointIds: Schema_Array(Schema_String),
      TransitGatewayAttachmentIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
      ),
    }).pipe(
      encodeKeys({
        VpcEndpointIds: "VpcEndpointId",
        TransitGatewayAttachmentIds: "TransitGatewayAttachmentId",
      }),
    ),
  );

export type AcceptVpcEndpointConnectionsRequest =
  typeof AcceptVpcEndpointConnectionsRequest.Type;

export const AcceptVpcPeeringConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcPeeringConnectionId: Schema_String,
    }),
  );

export type AcceptVpcPeeringConnectionRequest =
  typeof AcceptVpcPeeringConnectionRequest.Type;

export const AdvertiseByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: Schema_String,
    Asn: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    NetworkBorderGroup: optionalKey(Schema_String),
  }),
);

export type AdvertiseByoipCidrRequest = typeof AdvertiseByoipCidrRequest.Type;

export const ApplySecurityGroupsToClientVpnTargetNetworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      VpcId: Schema_String,
      SecurityGroupIds: Schema_Array(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
      }),
    ),
  );

export type ApplySecurityGroupsToClientVpnTargetNetworkRequest =
  typeof ApplySecurityGroupsToClientVpnTargetNetworkRequest.Type;

export const AssignIpv6AddressesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ipv6PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    Ipv6Prefixes: optionalKey(Schema_Array(Schema_String)),
    NetworkInterfaceId: Schema_String,
    Ipv6Addresses: optionalKey(Schema_Array(Schema_String)),
    Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).pipe(
    encodeKeys({
      Ipv6Prefixes: "Ipv6Prefix",
    }),
  ),
);

export type AssignIpv6AddressesRequest = typeof AssignIpv6AddressesRequest.Type;

export const AssignPrivateIpAddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv4Prefixes: optionalKey(Schema_Array(Schema_String)),
      Ipv4PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      NetworkInterfaceId: Schema_String,
      PrivateIpAddresses: optionalKey(Schema_Array(Schema_String)),
      SecondaryPrivateIpAddressCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AllowReassignment: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Ipv4Prefixes: "Ipv4Prefix",
        PrivateIpAddresses: "PrivateIpAddress",
      }),
    ),
);

export type AssignPrivateIpAddressesRequest =
  typeof AssignPrivateIpAddressesRequest.Type;

export const AssignPrivateNatGatewayAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NatGatewayId: Schema_String,
      PrivateIpAddresses: optionalKey(Schema_Array(Schema_String)),
      PrivateIpAddressCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(31).annotate({
            expected: "a value less than or equal to 31",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        PrivateIpAddresses: "PrivateIpAddress",
      }),
    ),
  );

export type AssignPrivateNatGatewayAddressRequest =
  typeof AssignPrivateNatGatewayAddressRequest.Type;

export const AssociateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllocationId: optionalKey(Schema_String),
    InstanceId: optionalKey(Schema_String),
    PublicIp: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    NetworkInterfaceId: optionalKey(Schema_String),
    PrivateIpAddress: optionalKey(Schema_String),
    AllowReassociation: optionalKey(Schema_Boolean),
  }),
);

export type AssociateAddressRequest = typeof AssociateAddressRequest.Type;

export const AssociateCapacityReservationBillingOwnerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      CapacityReservationId: Schema_String,
      UnusedReservationBillingOwnerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_5,
      ),
    }),
  );

export type AssociateCapacityReservationBillingOwnerRequest =
  typeof AssociateCapacityReservationBillingOwnerRequest.Type;

export const AssociateClientVpnTargetNetworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      SubnetId: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
    }),
  );

export type AssociateClientVpnTargetNetworkRequest =
  typeof AssociateClientVpnTargetNetworkRequest.Type;

export const AssociateDhcpOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DhcpOptionsId: Schema_String,
      VpcId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type AssociateDhcpOptionsRequest =
  typeof AssociateDhcpOptionsRequest.Type;

export const AssociateEnclaveCertificateIamRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateArn: Schema_String,
      RoleArn: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AssociateEnclaveCertificateIamRoleRequest =
  typeof AssociateEnclaveCertificateIamRoleRequest.Type;

export const AssociateIpamByoasnRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Asn: Schema_String,
    Cidr: Schema_String,
  }),
);

export type AssociateIpamByoasnRequest = typeof AssociateIpamByoasnRequest.Type;

export const AssociateKmsKeyIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotId: optionalKey(Schema_String),
    KmsKeyId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type AssociateKmsKeyIdRequest = typeof AssociateKmsKeyIdRequest.Type;

export const AssociateNatGatewayAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NatGatewayId: Schema_String,
      AllocationIds: Schema_Array(Schema_String),
      PrivateIpAddresses: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        AllocationIds: "AllocationId",
        PrivateIpAddresses: "PrivateIpAddress",
      }),
    ),
  );

export type AssociateNatGatewayAddressRequest =
  typeof AssociateNatGatewayAddressRequest.Type;

export const AssociateRouteServerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RouteServerId: Schema_String,
      VpcId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type AssociateRouteServerRequest =
  typeof AssociateRouteServerRequest.Type;

export const AssociateRouteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayId: optionalKey(Schema_String),
    PublicIpv4Pool: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    SubnetId: optionalKey(Schema_String),
    RouteTableId: Schema_String,
  }),
);

export type AssociateRouteTableRequest = typeof AssociateRouteTableRequest.Type;

export const AssociateSecurityGroupVpcRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupId: Schema_String,
      VpcId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AssociateSecurityGroupVpcRequest =
  typeof AssociateSecurityGroupVpcRequest.Type;

export const AssociateSubnetCidrBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv6IpamPoolId: optionalKey(Schema_String),
      Ipv6NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      SubnetId: Schema_String,
      Ipv6CidrBlock: optionalKey(Schema_String),
    }),
);

export type AssociateSubnetCidrBlockRequest =
  typeof AssociateSubnetCidrBlockRequest.Type;

export const AssociateTransitGatewayMulticastDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMulticastDomainId: Schema_String,
      TransitGatewayAttachmentId: Schema_String,
      SubnetIds: Schema_Array(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AssociateTransitGatewayMulticastDomainRequest =
  typeof AssociateTransitGatewayMulticastDomainRequest.Type;

export const AssociateTransitGatewayPolicyTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayPolicyTableId: Schema_String,
      TransitGatewayAttachmentId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AssociateTransitGatewayPolicyTableRequest =
  typeof AssociateTransitGatewayPolicyTableRequest.Type;

export const AssociateTransitGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      TransitGatewayAttachmentId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AssociateTransitGatewayRouteTableRequest =
  typeof AssociateTransitGatewayRouteTableRequest.Type;

export const AssociateTrunkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BranchInterfaceId: Schema_String,
      TrunkInterfaceId: Schema_String,
      VlanId: optionalKey(Schema_Number.check(Schema_isFinite())),
      GreKey: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type AssociateTrunkInterfaceRequest =
  typeof AssociateTrunkInterfaceRequest.Type;

export const AssociateVpcCidrBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CidrBlock: optionalKey(Schema_String),
      Ipv6CidrBlockNetworkBorderGroup: optionalKey(Schema_String),
      Ipv6Pool: optionalKey(Schema_String),
      Ipv6CidrBlock: optionalKey(Schema_String),
      Ipv4IpamPoolId: optionalKey(Schema_String),
      Ipv4NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6IpamPoolId: optionalKey(Schema_String),
      Ipv6NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      VpcId: Schema_String,
      AmazonProvidedIpv6CidrBlock: optionalKey(Schema_Boolean),
    }),
);

export type AssociateVpcCidrBlockRequest =
  typeof AssociateVpcCidrBlockRequest.Type;

export const AttachClassicLinkVpcRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      VpcId: Schema_String,
      Groups: Schema_Array(Schema_String),
    }).pipe(
      encodeKeys({
        Groups: "SecurityGroupId",
      }),
    ),
);

export type AttachClassicLinkVpcRequest =
  typeof AttachClassicLinkVpcRequest.Type;

export const AttachImageWatermarkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageId: Schema_String,
      WatermarkName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type AttachImageWatermarkRequest =
  typeof AttachImageWatermarkRequest.Type;

export const AttachInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InternetGatewayId: Schema_String,
      VpcId: Schema_String,
    }),
);

export type AttachInternetGatewayRequest =
  typeof AttachInternetGatewayRequest.Type;

export const AttachVerifiedAccessTrustProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceId: Schema_String,
      VerifiedAccessTrustProviderId: Schema_String,
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AttachVerifiedAccessTrustProviderRequest =
  typeof AttachVerifiedAccessTrustProviderRequest.Type;

export const AttachVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Device: Schema_String,
    InstanceId: Schema_String,
    VolumeId: Schema_String,
    EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type AttachVolumeRequest = typeof AttachVolumeRequest.Type;

export const AttachVpnGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcId: Schema_String,
    VpnGatewayId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type AttachVpnGatewayRequest = typeof AttachVpnGatewayRequest.Type;

export const AuthorizeClientVpnIngressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      TargetNetworkCidr: Schema_String,
      AccessGroupId: optionalKey(Schema_String),
      AuthorizeAllGroups: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AuthorizeClientVpnIngressRequest =
  typeof AuthorizeClientVpnIngressRequest.Type;

export const BatchModifyIpamRoutingPolicyRegistrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
      DeltaJson: Schema_String,
      Force: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type BatchModifyIpamRoutingPolicyRegistrationsRequest =
  typeof BatchModifyIpamRoutingPolicyRegistrationsRequest.Type;

export const CancelBundleTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BundleId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type CancelBundleTaskRequest = typeof CancelBundleTaskRequest.Type;

export const CancelCapacityReservationFleetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      CapacityReservationFleetIds: Schema_Array(Schema_String),
    }).pipe(
      encodeKeys({
        CapacityReservationFleetIds: "CapacityReservationFleetId",
      }),
    ),
  );

export type CancelCapacityReservationFleetsRequest =
  typeof CancelCapacityReservationFleetsRequest.Type;

export const CancelConversionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    ConversionTaskId: Schema_String,
    ReasonMessage: optionalKey(Schema_String),
  }),
);

export type CancelConversionRequest = typeof CancelConversionRequest.Type;

export const CancelDeclarativePoliciesReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ReportId: Schema_String,
    }),
  );

export type CancelDeclarativePoliciesReportRequest =
  typeof CancelDeclarativePoliciesReportRequest.Type;

export const CancelExportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportTaskId: Schema_String,
  }),
);

export type CancelExportTaskRequest = typeof CancelExportTaskRequest.Type;

export const CancelImageLaunchPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CancelImageLaunchPermissionRequest =
  typeof CancelImageLaunchPermissionRequest.Type;

export const CancelImportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CancelReason: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    ImportTaskId: optionalKey(Schema_String),
  }),
);

export type CancelImportTaskRequest = typeof CancelImportTaskRequest.Type;

export const CancelReservedInstancesListingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstancesListingId: Schema_String,
    }),
  );

export type CancelReservedInstancesListingRequest =
  typeof CancelReservedInstancesListingRequest.Type;

export const CancelSpotFleetRequestsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      SpotFleetRequestIds: Schema_Array(Schema_String),
      TerminateInstances: Schema_Boolean,
    }).pipe(
      encodeKeys({
        SpotFleetRequestIds: "SpotFleetRequestId",
      }),
    ),
);

export type CancelSpotFleetRequestsRequest =
  typeof CancelSpotFleetRequestsRequest.Type;

export const CancelSpotInstanceRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      SpotInstanceRequestIds: Schema_Array(Schema_String),
    }).pipe(
      encodeKeys({
        SpotInstanceRequestIds: "SpotInstanceRequestId",
      }),
    ),
  );

export type CancelSpotInstanceRequestsRequest =
  typeof CancelSpotInstanceRequestsRequest.Type;

export const ConfirmProductInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String,
      ProductCode: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type ConfirmProductInstanceRequest =
  typeof ConfirmProductInstanceRequest.Type;

export const CopyFpgaImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    SourceFpgaImageId: Schema_String,
    Description: optionalKey(Schema_String),
    Name: optionalKey(Schema_String),
    SourceRegion: Schema_String,
    ClientToken: optionalKey(Schema_String),
  }),
);

export type CopyFpgaImageRequest = typeof CopyFpgaImageRequest.Type;

export const CreateClientVpnRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      DestinationCidrBlock: Schema_String,
      TargetVpcSubnetId: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type CreateClientVpnRouteRequest =
  typeof CreateClientVpnRouteRequest.Type;

export const CreateCoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: Schema_String,
    CoipPoolId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type CreateCoipCidrRequest = typeof CreateCoipCidrRequest.Type;

export const CreateDefaultSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZone: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    Ipv6Native: optionalKey(Schema_Boolean),
    AvailabilityZoneId: optionalKey(Schema_String),
  }),
);

export type CreateDefaultSubnetRequest = typeof CreateDefaultSubnetRequest.Type;

export const CreateDefaultVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type CreateDefaultVpcRequest = typeof CreateDefaultVpcRequest.Type;

export const CreateIpamRoutingPolicyRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
      Cidr: Schema_String,
      Asns: Schema_Array(Schema_String),
      PermitMoreSpecificAnnouncements: optionalKey(Schema_Boolean),
      MaxLength: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(48).annotate({
            expected: "a value less than or equal to 48",
          }),
        ),
      ),
      Description: optionalKey(Schema_String),
      Force: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Asns: "Asn",
      }),
    ),
  );

export type CreateIpamRoutingPolicyRegistrationRequest =
  typeof CreateIpamRoutingPolicyRegistrationRequest.Type;

export const CreateLocalGatewayRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationCidrBlock: optionalKey(Schema_String),
      LocalGatewayRouteTableId: Schema_String,
      LocalGatewayVirtualInterfaceGroupId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      NetworkInterfaceId: optionalKey(Schema_String),
      DestinationPrefixListId: optionalKey(Schema_String),
    }),
);

export type CreateLocalGatewayRouteRequest =
  typeof CreateLocalGatewayRouteRequest.Type;

export const CreateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationPrefixListId: optionalKey(Schema_String),
    VpcEndpointId: optionalKey(Schema_String),
    TransitGatewayId: optionalKey(Schema_String),
    LocalGatewayId: optionalKey(Schema_String),
    CarrierGatewayId: optionalKey(Schema_String),
    CoreNetworkArn: optionalKey(Schema_String),
    OdbNetworkArn: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    RouteTableId: Schema_String,
    DestinationCidrBlock: optionalKey(Schema_String),
    GatewayId: optionalKey(Schema_String),
    DestinationIpv6CidrBlock: optionalKey(Schema_String),
    EgressOnlyInternetGatewayId: optionalKey(Schema_String),
    InstanceId: optionalKey(Schema_String),
    NetworkInterfaceId: optionalKey(Schema_String),
    VpcPeeringConnectionId: optionalKey(Schema_String),
    NatGatewayId: optionalKey(Schema_String),
  }),
);

export type CreateRouteRequest = typeof CreateRouteRequest.Type;

export const CreateSpotDatafeedSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Bucket: Schema_String,
      Prefix: optionalKey(Schema_String),
    }),
  );

export type CreateSpotDatafeedSubscriptionRequest =
  typeof CreateSpotDatafeedSubscriptionRequest.Type;

export const CreateTransitGatewayPrefixListReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      PrefixListId: Schema_String,
      TransitGatewayAttachmentId: optionalKey(Schema_String),
      Blackhole: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateTransitGatewayPrefixListReferenceRequest =
  typeof CreateTransitGatewayPrefixListReferenceRequest.Type;

export const CreateTransitGatewayRouteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationCidrBlock: Schema_String,
      TransitGatewayRouteTableId: Schema_String,
      TransitGatewayAttachmentId: optionalKey(Schema_String),
      Blackhole: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateTransitGatewayRouteRequest =
  typeof CreateTransitGatewayRouteRequest.Type;

export const CreateVpcEndpointConnectionNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: optionalKey(Schema_String),
      VpcEndpointId: optionalKey(Schema_String),
      ConnectionNotificationArn: Schema_String,
      ConnectionEvents: Schema_Array(Schema_String),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type CreateVpcEndpointConnectionNotificationRequest =
  typeof CreateVpcEndpointConnectionNotificationRequest.Type;

export const CreateVpnConnectionRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationCidrBlock: Schema_String,
      VpnConnectionId: Schema_String,
    }),
);

export type CreateVpnConnectionRouteRequest =
  typeof CreateVpnConnectionRouteRequest.Type;

export const DeleteApplicationStatusCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationStatusCheckId: Schema_String,
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteApplicationStatusCheckRequest =
  typeof DeleteApplicationStatusCheckRequest.Type;

export const DeleteCapacityManagerDataExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityManagerDataExportId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteCapacityManagerDataExportRequest =
  typeof DeleteCapacityManagerDataExportRequest.Type;

export const DeleteCarrierGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CarrierGatewayId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteCarrierGatewayRequest =
  typeof DeleteCarrierGatewayRequest.Type;

export const DeleteClientVpnEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteClientVpnEndpointRequest =
  typeof DeleteClientVpnEndpointRequest.Type;

export const DeleteClientVpnEndpointAuthorizationPolicyRequest =
  DeleteClientVpnEndpointRequest;

export type DeleteClientVpnEndpointAuthorizationPolicyRequest =
  typeof DeleteClientVpnEndpointAuthorizationPolicyRequest.Type;

export const DeleteClientVpnRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      TargetVpcSubnetId: optionalKey(Schema_String),
      DestinationCidrBlock: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteClientVpnRouteRequest =
  typeof DeleteClientVpnRouteRequest.Type;

export const DeleteCoipCidrRequest = CreateCoipCidrRequest;

export type DeleteCoipCidrRequest = typeof DeleteCoipCidrRequest.Type;

export const DeleteCoipPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoipPoolId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteCoipPoolRequest = typeof DeleteCoipPoolRequest.Type;

export const DeleteCustomerGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomerGatewayId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteCustomerGatewayRequest =
  typeof DeleteCustomerGatewayRequest.Type;

export const DeleteDhcpOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DhcpOptionsId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteDhcpOptionsRequest = typeof DeleteDhcpOptionsRequest.Type;

export const DeleteEgressOnlyInternetGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      EgressOnlyInternetGatewayId: Schema_String,
    }),
  );

export type DeleteEgressOnlyInternetGatewayRequest =
  typeof DeleteEgressOnlyInternetGatewayRequest.Type;

export const DeleteFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    FleetIds: Schema_Array(Schema_String),
    TerminateInstances: Schema_Boolean,
  }).pipe(
    encodeKeys({
      FleetIds: "FleetId",
    }),
  ),
);

export type DeleteFleetsRequest = typeof DeleteFleetsRequest.Type;

export const DeleteFlowLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    FlowLogIds: Schema_Array(Schema_String),
  }).pipe(
    encodeKeys({
      FlowLogIds: "FlowLogId",
    }),
  ),
);

export type DeleteFlowLogsRequest = typeof DeleteFlowLogsRequest.Type;

export const DeleteFpgaImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    FpgaImageId: Schema_String,
  }),
);

export type DeleteFpgaImageRequest = typeof DeleteFpgaImageRequest.Type;

export const DeleteImageUsageReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReportId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteImageUsageReportRequest =
  typeof DeleteImageUsageReportRequest.Type;

export const DeleteInstanceConnectEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceConnectEndpointId: Schema_String,
    }),
  );

export type DeleteInstanceConnectEndpointRequest =
  typeof DeleteInstanceConnectEndpointRequest.Type;

export const DeleteInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ForceDelete: optionalKey(Schema_Boolean),
      InstanceEventWindowId: Schema_String,
    }),
  );

export type DeleteInstanceEventWindowRequest =
  typeof DeleteInstanceEventWindowRequest.Type;

export const DeleteInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InternetGatewayId: Schema_String,
    }),
);

export type DeleteInternetGatewayRequest =
  typeof DeleteInternetGatewayRequest.Type;

export const DeleteIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamId: Schema_String,
    Cascade: optionalKey(Schema_Boolean),
  }),
);

export type DeleteIpamRequest = typeof DeleteIpamRequest.Type;

export const DeleteIpamExternalResourceVerificationTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamExternalResourceVerificationTokenId: Schema_String,
    }),
  );

export type DeleteIpamExternalResourceVerificationTokenRequest =
  typeof DeleteIpamExternalResourceVerificationTokenRequest.Type;

export const DeleteIpamInternetRegistryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
    }),
  );

export type DeleteIpamInternetRegistryAssociationRequest =
  typeof DeleteIpamInternetRegistryAssociationRequest.Type;

export const DeleteIpamPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamPolicyId: Schema_String,
  }),
);

export type DeleteIpamPolicyRequest = typeof DeleteIpamPolicyRequest.Type;

export const DeleteIpamPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamPoolId: Schema_String,
    Cascade: optionalKey(Schema_Boolean),
  }),
);

export type DeleteIpamPoolRequest = typeof DeleteIpamPoolRequest.Type;

export const DeleteIpamPrefixListResolverRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverId: Schema_String,
    }),
  );

export type DeleteIpamPrefixListResolverRequest =
  typeof DeleteIpamPrefixListResolverRequest.Type;

export const DeleteIpamPrefixListResolverTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverTargetId: Schema_String,
    }),
  );

export type DeleteIpamPrefixListResolverTargetRequest =
  typeof DeleteIpamPrefixListResolverTargetRequest.Type;

export const DeleteIpamResourceDiscoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryId: Schema_String,
    }),
  );

export type DeleteIpamResourceDiscoveryRequest =
  typeof DeleteIpamResourceDiscoveryRequest.Type;

export const DeleteIpamRoutingPolicyRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
      Cidr: Schema_String,
      Force: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type DeleteIpamRoutingPolicyRegistrationRequest =
  typeof DeleteIpamRoutingPolicyRegistrationRequest.Type;

export const DeleteIpamScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamScopeId: Schema_String,
  }),
);

export type DeleteIpamScopeRequest = typeof DeleteIpamScopeRequest.Type;

export const DeleteKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyName: optionalKey(Schema_String),
    KeyPairId: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteKeyPairRequest = typeof DeleteKeyPairRequest.Type;

export const DeleteLaunchTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    }),
);

export type DeleteLaunchTemplateRequest =
  typeof DeleteLaunchTemplateRequest.Type;

export const DeleteLaunchTemplateVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
      Versions: Schema_Array(Schema_String),
    }).pipe(
      encodeKeys({
        Versions: "LaunchTemplateVersion",
      }),
    ),
  );

export type DeleteLaunchTemplateVersionsRequest =
  typeof DeleteLaunchTemplateVersionsRequest.Type;

export const DeleteLocalGatewayRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationCidrBlock: optionalKey(Schema_String),
      LocalGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      DestinationPrefixListId: optionalKey(Schema_String),
    }),
);

export type DeleteLocalGatewayRouteRequest =
  typeof DeleteLocalGatewayRouteRequest.Type;

export const DeleteLocalGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteLocalGatewayRouteTableRequest =
  typeof DeleteLocalGatewayRouteTableRequest.Type;

export const DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest =
  typeof DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest.Type;

export const DeleteLocalGatewayRouteTableVpcAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableVpcAssociationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteLocalGatewayRouteTableVpcAssociationRequest =
  typeof DeleteLocalGatewayRouteTableVpcAssociationRequest.Type;

export const DeleteLocalGatewayVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayVirtualInterfaceId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteLocalGatewayVirtualInterfaceRequest =
  typeof DeleteLocalGatewayVirtualInterfaceRequest.Type;

export const DeleteLocalGatewayVirtualInterfaceGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayVirtualInterfaceGroupId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteLocalGatewayVirtualInterfaceGroupRequest =
  typeof DeleteLocalGatewayVirtualInterfaceGroupRequest.Type;

export const DeleteManagedPrefixListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PrefixListId: Schema_String,
    }),
);

export type DeleteManagedPrefixListRequest =
  typeof DeleteManagedPrefixListRequest.Type;

export const DeleteMetricCategoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricCategoryId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteMetricCategoryRequest =
  typeof DeleteMetricCategoryRequest.Type;

export const DeleteNatGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    NatGatewayId: Schema_String,
  }),
);

export type DeleteNatGatewayRequest = typeof DeleteNatGatewayRequest.Type;

export const DeleteNetworkAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    NetworkAclId: Schema_String,
  }),
);

export type DeleteNetworkAclRequest = typeof DeleteNetworkAclRequest.Type;

export const DeleteNetworkAclEntryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkAclId: Schema_String,
      RuleNumber: Schema_Number.check(Schema_isFinite()),
      Egress: Schema_Boolean,
    }),
);

export type DeleteNetworkAclEntryRequest =
  typeof DeleteNetworkAclEntryRequest.Type;

export const DeleteNetworkInsightsAccessScopeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkInsightsAccessScopeId: Schema_String,
    }),
  );

export type DeleteNetworkInsightsAccessScopeRequest =
  typeof DeleteNetworkInsightsAccessScopeRequest.Type;

export const DeleteNetworkInsightsAccessScopeAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsAccessScopeAnalysisId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteNetworkInsightsAccessScopeAnalysisRequest =
  typeof DeleteNetworkInsightsAccessScopeAnalysisRequest.Type;

export const DeleteNetworkInsightsAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkInsightsAnalysisId: Schema_String,
    }),
  );

export type DeleteNetworkInsightsAnalysisRequest =
  typeof DeleteNetworkInsightsAnalysisRequest.Type;

export const DeleteNetworkInsightsPathRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkInsightsPathId: Schema_String,
    }),
  );

export type DeleteNetworkInsightsPathRequest =
  typeof DeleteNetworkInsightsPathRequest.Type;

export const DeleteNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkInterfaceId: Schema_String,
    }),
);

export type DeleteNetworkInterfaceRequest =
  typeof DeleteNetworkInterfaceRequest.Type;

export const DeleteNetworkInterfacePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfacePermissionId: Schema_String,
      Force: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteNetworkInterfacePermissionRequest =
  typeof DeleteNetworkInterfacePermissionRequest.Type;

export const DeleteNetworkingFlexCostAllocationPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FcaPolicyIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(22),
          isMaxCodePoints(22),
          schemaPattern,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteNetworkingFlexCostAllocationPoliciesRequest =
  typeof DeleteNetworkingFlexCostAllocationPoliciesRequest.Type;

export const DeletePlacementGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      GroupName: Schema_String,
    }),
);

export type DeletePlacementGroupRequest =
  typeof DeletePlacementGroupRequest.Type;

export const DeletePublicIpv4PoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PoolId: Schema_String,
      NetworkBorderGroup: optionalKey(Schema_String),
    }),
);

export type DeletePublicIpv4PoolRequest =
  typeof DeletePublicIpv4PoolRequest.Type;

export const DeleteQueuedReservedInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ReservedInstancesIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }).pipe(
      encodeKeys({
        ReservedInstancesIds: "ReservedInstancesId",
      }),
    ),
  );

export type DeleteQueuedReservedInstancesRequest =
  typeof DeleteQueuedReservedInstancesRequest.Type;

export const DeleteRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationPrefixListId: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    RouteTableId: Schema_String,
    DestinationCidrBlock: optionalKey(Schema_String),
    DestinationIpv6CidrBlock: optionalKey(Schema_String),
  }),
);

export type DeleteRouteRequest = typeof DeleteRouteRequest.Type;

export const DeleteRouteServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RouteServerId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteRouteServerRequest = typeof DeleteRouteServerRequest.Type;

export const DeleteRouteServerEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RouteServerEndpointId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteRouteServerEndpointRequest =
  typeof DeleteRouteServerEndpointRequest.Type;

export const DeleteRouteServerPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RouteServerPeerId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteRouteServerPeerRequest =
  typeof DeleteRouteServerPeerRequest.Type;

export const DeleteRouteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    RouteTableId: Schema_String,
  }),
);

export type DeleteRouteTableRequest = typeof DeleteRouteTableRequest.Type;

export const DeleteSecondaryNetworkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SecondaryNetworkId: Schema_String,
    }),
);

export type DeleteSecondaryNetworkRequest =
  typeof DeleteSecondaryNetworkRequest.Type;

export const DeleteSecondaryNetworkAclRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SecondaryNetworkAclId: Schema_String,
    }),
  );

export type DeleteSecondaryNetworkAclRequest =
  typeof DeleteSecondaryNetworkAclRequest.Type;

export const DeleteSecondaryNetworkAclAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SecondaryNetworkAclAssociationId: Schema_String,
    }),
  );

export type DeleteSecondaryNetworkAclAssociationRequest =
  typeof DeleteSecondaryNetworkAclAssociationRequest.Type;

export const DeleteSecondarySubnetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SecondarySubnetId: Schema_String,
    }),
);

export type DeleteSecondarySubnetRequest =
  typeof DeleteSecondarySubnetRequest.Type;

export const DeleteSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupId: optionalKey(Schema_String),
    GroupName: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteSecurityGroupRequest = typeof DeleteSecurityGroupRequest.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DeleteSpotDatafeedSubscriptionRequest = CreateDefaultVpcRequest;

export type DeleteSpotDatafeedSubscriptionRequest =
  typeof DeleteSpotDatafeedSubscriptionRequest.Type;

export const DeleteSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteSubnetRequest = typeof DeleteSubnetRequest.Type;

export const DeleteSubnetCidrReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetCidrReservationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteSubnetCidrReservationRequest =
  typeof DeleteSubnetCidrReservationRequest.Type;

export const DeleteTrafficMirrorFilterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorFilterId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTrafficMirrorFilterRequest =
  typeof DeleteTrafficMirrorFilterRequest.Type;

export const DeleteTrafficMirrorFilterRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorFilterRuleId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTrafficMirrorFilterRuleRequest =
  typeof DeleteTrafficMirrorFilterRuleRequest.Type;

export const DeleteTrafficMirrorSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorSessionId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTrafficMirrorSessionRequest =
  typeof DeleteTrafficMirrorSessionRequest.Type;

export const DeleteTrafficMirrorTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorTargetId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTrafficMirrorTargetRequest =
  typeof DeleteTrafficMirrorTargetRequest.Type;

export const DeleteTransitGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TransitGatewayId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteTransitGatewayRequest =
  typeof DeleteTransitGatewayRequest.Type;

export const DeleteTransitGatewayClientVpnAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type DeleteTransitGatewayClientVpnAttachmentRequest =
  typeof DeleteTransitGatewayClientVpnAttachmentRequest.Type;

export const DeleteTransitGatewayConnectRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type DeleteTransitGatewayConnectRequest =
  typeof DeleteTransitGatewayConnectRequest.Type;

export const DeleteTransitGatewayConnectPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayConnectPeerId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayConnectPeerRequest =
  typeof DeleteTransitGatewayConnectPeerRequest.Type;

export const DeleteTransitGatewayMeteringPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMeteringPolicyId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayMeteringPolicyRequest =
  typeof DeleteTransitGatewayMeteringPolicyRequest.Type;

export const DeleteTransitGatewayMeteringPolicyEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMeteringPolicyId: Schema_String,
      PolicyRuleNumber: Schema_Number.check(Schema_isFinite()),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayMeteringPolicyEntryRequest =
  typeof DeleteTransitGatewayMeteringPolicyEntryRequest.Type;

export const DeleteTransitGatewayMulticastDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMulticastDomainId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayMulticastDomainRequest =
  typeof DeleteTransitGatewayMulticastDomainRequest.Type;

export const DeleteTransitGatewayNetworkFunctionAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type DeleteTransitGatewayNetworkFunctionAttachmentRequest =
  typeof DeleteTransitGatewayNetworkFunctionAttachmentRequest.Type;

export const DeleteTransitGatewayPeeringAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type DeleteTransitGatewayPeeringAttachmentRequest =
  typeof DeleteTransitGatewayPeeringAttachmentRequest.Type;

export const DeleteTransitGatewayPolicyTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayPolicyTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayPolicyTableRequest =
  typeof DeleteTransitGatewayPolicyTableRequest.Type;

export const DeleteTransitGatewayPolicyTableEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayPolicyTableId: Schema_String,
      PolicyRuleNumber: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayPolicyTableEntryRequest =
  typeof DeleteTransitGatewayPolicyTableEntryRequest.Type;

export const DeleteTransitGatewayPrefixListReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      PrefixListId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayPrefixListReferenceRequest =
  typeof DeleteTransitGatewayPrefixListReferenceRequest.Type;

export const DeleteTransitGatewayRouteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      DestinationCidrBlock: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayRouteRequest =
  typeof DeleteTransitGatewayRouteRequest.Type;

export const DeleteTransitGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayRouteTableRequest =
  typeof DeleteTransitGatewayRouteTableRequest.Type;

export const DeleteTransitGatewayRouteTableAnnouncementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableAnnouncementId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteTransitGatewayRouteTableAnnouncementRequest =
  typeof DeleteTransitGatewayRouteTableAnnouncementRequest.Type;

export const DeleteTransitGatewayVpcAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type DeleteTransitGatewayVpcAttachmentRequest =
  typeof DeleteTransitGatewayVpcAttachmentRequest.Type;

export const DeleteVerifiedAccessEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessEndpointId: Schema_String,
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteVerifiedAccessEndpointRequest =
  typeof DeleteVerifiedAccessEndpointRequest.Type;

export const DeleteVerifiedAccessGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessGroupId: Schema_String,
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteVerifiedAccessGroupRequest =
  typeof DeleteVerifiedAccessGroupRequest.Type;

export const DeleteVerifiedAccessInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type DeleteVerifiedAccessInstanceRequest =
  typeof DeleteVerifiedAccessInstanceRequest.Type;

export const DeleteVerifiedAccessTrustProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessTrustProviderId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type DeleteVerifiedAccessTrustProviderRequest =
  typeof DeleteVerifiedAccessTrustProviderRequest.Type;

export const DeleteVirtualEdgeNetworkGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      VirtualEdgeNetworkGatewayId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteVirtualEdgeNetworkGatewayRequest =
  typeof DeleteVirtualEdgeNetworkGatewayRequest.Type;

export const DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      Ipv4CidrBlock: optionalKey(Schema_String),
      Ipv6CidrBlock: optionalKey(Schema_String),
    }),
  );

export type DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest =
  typeof DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest.Type;

export const DeleteVirtualEdgeNetworkGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      VirtualEdgeNetworkGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteVirtualEdgeNetworkGatewayRouteTableRequest =
  typeof DeleteVirtualEdgeNetworkGatewayRouteTableRequest.Type;

export const DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      VirtualEdgeNetworkGatewayRouteTableAssociationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest =
  typeof DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest.Type;

export const DeleteVirtualEdgeNetworkGatewayRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      Ipv4DestinationCidrBlocks: optionalKey(Schema_Array(Schema_String)),
      Ipv6DestinationCidrBlocks: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Ipv4DestinationCidrBlocks: "Ipv4DestinationCidrBlock",
        Ipv6DestinationCidrBlocks: "Ipv6DestinationCidrBlock",
      }),
    ),
  );

export type DeleteVirtualEdgeNetworkGatewayRoutesRequest =
  typeof DeleteVirtualEdgeNetworkGatewayRoutesRequest.Type;

export const DeleteVirtualEdgeNetworkRouteServerPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      VirtualEdgeNetworkRouteServerPeerId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeleteVirtualEdgeNetworkRouteServerPeerRequest =
  typeof DeleteVirtualEdgeNetworkRouteServerPeerRequest.Type;

export const DeleteVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteVolumeRequest = typeof DeleteVolumeRequest.Type;

export const DeleteVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteVpcRequest = typeof DeleteVpcRequest.Type;

export const DeleteVpcBlockPublicAccessExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ExclusionId: Schema_String,
    }),
  );

export type DeleteVpcBlockPublicAccessExclusionRequest =
  typeof DeleteVpcBlockPublicAccessExclusionRequest.Type;

export const DeleteVpcEncryptionControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcEncryptionControlId: Schema_String,
    }),
  );

export type DeleteVpcEncryptionControlRequest =
  typeof DeleteVpcEncryptionControlRequest.Type;

export const DeleteVpcEndpointConnectionNotificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ConnectionNotificationIds: Schema_Array(Schema_String),
    }).pipe(
      encodeKeys({
        ConnectionNotificationIds: "ConnectionNotificationId",
      }),
    ),
  );

export type DeleteVpcEndpointConnectionNotificationsRequest =
  typeof DeleteVpcEndpointConnectionNotificationsRequest.Type;

export const DeleteVpcEndpointServiceConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceIds: Schema_Array(Schema_String),
    }).pipe(
      encodeKeys({
        ServiceIds: "ServiceId",
      }),
    ),
  );

export type DeleteVpcEndpointServiceConfigurationsRequest =
  typeof DeleteVpcEndpointServiceConfigurationsRequest.Type;

export const DeleteVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    VpcEndpointIds: Schema_Array(Schema_String),
  }).pipe(
    encodeKeys({
      VpcEndpointIds: "VpcEndpointId",
    }),
  ),
);

export type DeleteVpcEndpointsRequest = typeof DeleteVpcEndpointsRequest.Type;

export const DeleteVpcPeeringConnectionRequest =
  AcceptVpcPeeringConnectionRequest;

export type DeleteVpcPeeringConnectionRequest =
  typeof DeleteVpcPeeringConnectionRequest.Type;

export const DeleteVpnConcentratorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpnConcentratorId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeleteVpnConcentratorRequest =
  typeof DeleteVpnConcentratorRequest.Type;

export const DeleteVpnConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpnConnectionId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteVpnConnectionRequest = typeof DeleteVpnConnectionRequest.Type;

export const DeleteVpnConnectionRouteRequest = CreateVpnConnectionRouteRequest;

export type DeleteVpnConnectionRouteRequest =
  typeof DeleteVpnConnectionRouteRequest.Type;

export const DeleteVpnGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpnGatewayId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeleteVpnGatewayRequest = typeof DeleteVpnGatewayRequest.Type;

export const DeprovisionByoipCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Cidr: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DeprovisionByoipCidrRequest =
  typeof DeprovisionByoipCidrRequest.Type;

export const DeprovisionIpamByoasnRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamId: Schema_String,
      Asn: Schema_String,
    }),
);

export type DeprovisionIpamByoasnRequest =
  typeof DeprovisionIpamByoasnRequest.Type;

export const DeprovisionIpamPoolCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolId: Schema_String,
      Cidr: optionalKey(Schema_String),
    }),
);

export type DeprovisionIpamPoolCidrRequest =
  typeof DeprovisionIpamPoolCidrRequest.Type;

export const DeprovisionPublicIpv4PoolCidrRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PoolId: Schema_String,
      Cidr: Schema_String,
    }),
  );

export type DeprovisionPublicIpv4PoolCidrRequest =
  typeof DeprovisionPublicIpv4PoolCidrRequest.Type;

export const DeregisterImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageId: Schema_String,
    DeleteAssociatedSnapshots: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DeregisterImageRequest = typeof DeregisterImageRequest.Type;

export const DeregisterTransitGatewayMulticastGroupMembersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMulticastDomainId: optionalKey(Schema_String),
      GroupIpAddress: optionalKey(Schema_String),
      NetworkInterfaceIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DeregisterTransitGatewayMulticastGroupMembersRequest =
  typeof DeregisterTransitGatewayMulticastGroupMembersRequest.Type;

export const DeregisterTransitGatewayMulticastGroupSourcesRequest =
  DeregisterTransitGatewayMulticastGroupMembersRequest;

export type DeregisterTransitGatewayMulticastGroupSourcesRequest =
  typeof DeregisterTransitGatewayMulticastGroupSourcesRequest.Type;

export const DescribeAccountVpcEncryptionControlRequest =
  CreateDefaultVpcRequest;

export type DescribeAccountVpcEncryptionControlRequest =
  typeof DescribeAccountVpcEncryptionControlRequest.Type;

export const DescribeAddressTransfersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllocationIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AllocationIds: "AllocationId",
      }),
    ),
);

export type DescribeAddressTransfersRequest =
  typeof DescribeAddressTransfersRequest.Type;

export const DescribeAggregateIdFormatRequest = CreateDefaultVpcRequest;

export type DescribeAggregateIdFormatRequest =
  typeof DescribeAggregateIdFormatRequest.Type;

export const DescribeByoipCidrsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    MaxResults: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeByoipCidrsRequest = typeof DescribeByoipCidrsRequest.Type;

export const DescribeCapacityBlockExtensionOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      CapacityBlockExtensionDurationHours: Schema_Number.check(
        Schema_isFinite(),
      ),
      CapacityReservationId: Schema_String,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
  );

export type DescribeCapacityBlockExtensionOfferingsRequest =
  typeof DescribeCapacityBlockExtensionOfferingsRequest.Type;

export const DescribeConversionTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ConversionTaskIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        ConversionTaskIds: "ConversionTaskId",
      }),
    ),
);

export type DescribeConversionTasksRequest =
  typeof DescribeConversionTasksRequest.Type;

export const DescribeDeclarativePoliciesReportsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      ReportIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        ReportIds: "ReportId",
      }),
    ),
  );

export type DescribeDeclarativePoliciesReportsRequest =
  typeof DescribeDeclarativePoliciesReportsRequest.Type;

export const DescribeIdFormatRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: optionalKey(Schema_String),
  }),
);

export type DescribeIdFormatRequest = typeof DescribeIdFormatRequest.Type;

export const DescribeIdentityIdFormatRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Resource: optionalKey(Schema_String),
      PrincipalArn: Schema_String,
    }),
);

export type DescribeIdentityIdFormatRequest =
  typeof DescribeIdentityIdFormatRequest.Type;

export const DescribeInstanceEventNotificationAttributesRequest =
  CreateDefaultVpcRequest;

export type DescribeInstanceEventNotificationAttributesRequest =
  typeof DescribeInstanceEventNotificationAttributesRequest.Type;

export const DescribeIpamByoasnRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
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

export type DescribeIpamByoasnRequest = typeof DescribeIpamByoasnRequest.Type;

export const DescribePrincipalIdFormatRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Resources: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Resources: "Resource",
      }),
    ),
  );

export type DescribePrincipalIdFormatRequest =
  typeof DescribePrincipalIdFormatRequest.Type;

export const DescribeSecurityGroupReferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      GroupId: Schema_Array(Schema_String),
    }),
  );

export type DescribeSecurityGroupReferencesRequest =
  typeof DescribeSecurityGroupReferencesRequest.Type;

export const DescribeSpotDatafeedSubscriptionRequest = CreateDefaultVpcRequest;

export type DescribeSpotDatafeedSubscriptionRequest =
  typeof DescribeSpotDatafeedSubscriptionRequest.Type;

export const DescribeSpotFleetInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      SpotFleetRequestId: Schema_String,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
  );

export type DescribeSpotFleetInstancesRequest =
  typeof DescribeSpotFleetInstancesRequest.Type;

export const DescribeSpotFleetRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      SpotFleetRequestIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).pipe(
      encodeKeys({
        SpotFleetRequestIds: "SpotFleetRequestId",
      }),
    ),
  );

export type DescribeSpotFleetRequestsRequest =
  typeof DescribeSpotFleetRequestsRequest.Type;

export const DescribeStaleSecurityGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      VpcId: Schema_String,
    }),
  );

export type DescribeStaleSecurityGroupsRequest =
  typeof DescribeStaleSecurityGroupsRequest.Type;

export const DescribeVpcBlockPublicAccessOptionsRequest =
  CreateDefaultVpcRequest;

export type DescribeVpcBlockPublicAccessOptionsRequest =
  typeof DescribeVpcBlockPublicAccessOptionsRequest.Type;

export const DescribeVpcClassicLinkDnsSupportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    }),
  );

export type DescribeVpcClassicLinkDnsSupportRequest =
  typeof DescribeVpcClassicLinkDnsSupportRequest.Type;

export const DetachClassicLinkVpcRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      VpcId: Schema_String,
    }),
);

export type DetachClassicLinkVpcRequest =
  typeof DetachClassicLinkVpcRequest.Type;

export const DetachImageWatermarkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageId: Schema_String,
      WatermarkKey: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DetachImageWatermarkRequest =
  typeof DetachImageWatermarkRequest.Type;

export const DetachInternetGatewayRequest = AttachInternetGatewayRequest;

export type DetachInternetGatewayRequest =
  typeof DetachInternetGatewayRequest.Type;

export const DetachNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      AttachmentId: Schema_String,
      Force: optionalKey(Schema_Boolean),
    }),
);

export type DetachNetworkInterfaceRequest =
  typeof DetachNetworkInterfaceRequest.Type;

export const DetachVerifiedAccessTrustProviderRequest =
  AttachVerifiedAccessTrustProviderRequest;

export type DetachVerifiedAccessTrustProviderRequest =
  typeof DetachVerifiedAccessTrustProviderRequest.Type;

export const DetachVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Device: optionalKey(Schema_String),
    Force: optionalKey(Schema_Boolean),
    InstanceId: optionalKey(Schema_String),
    VolumeId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DetachVolumeRequest = typeof DetachVolumeRequest.Type;

export const DetachVpnGatewayRequest = AttachVpnGatewayRequest;

export type DetachVpnGatewayRequest = typeof DetachVpnGatewayRequest.Type;

export const DisableAddressTransferRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllocationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DisableAddressTransferRequest =
  typeof DisableAddressTransferRequest.Type;

export const DisableAllowedImagesSettingsRequest = CreateDefaultVpcRequest;

export type DisableAllowedImagesSettingsRequest =
  typeof DisableAllowedImagesSettingsRequest.Type;

export const DisableApplicationStatusCheckSuppressionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type DisableApplicationStatusCheckSuppressionRequest =
  typeof DisableApplicationStatusCheckSuppressionRequest.Type;

export const DisableAwsOrganizationsManagementRequest = CreateDefaultVpcRequest;

export type DisableAwsOrganizationsManagementRequest =
  typeof DisableAwsOrganizationsManagementRequest.Type;

export const DisableCapacityManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
);

export type DisableCapacityManagerRequest =
  typeof DisableCapacityManagerRequest.Type;

export const DisableEbsEncryptionByDefaultRequest = CreateDefaultVpcRequest;

export type DisableEbsEncryptionByDefaultRequest =
  typeof DisableEbsEncryptionByDefaultRequest.Type;

export const DisableFastLaunchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageId: Schema_String,
    Force: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DisableFastLaunchRequest = typeof DisableFastLaunchRequest.Type;

export const DisableFastSnapshotRestoresRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AvailabilityZones: optionalKey(Schema_Array(Schema_String)),
      AvailabilityZoneIds: optionalKey(Schema_Array(Schema_String)),
      SourceSnapshotIds: Schema_Array(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AvailabilityZones: "AvailabilityZone",
        AvailabilityZoneIds: "AvailabilityZoneId",
        SourceSnapshotIds: "SourceSnapshotId",
      }),
    ),
  );

export type DisableFastSnapshotRestoresRequest =
  typeof DisableFastSnapshotRestoresRequest.Type;

export const DisableImageRequest = CancelImageLaunchPermissionRequest;

export type DisableImageRequest = typeof DisableImageRequest.Type;

export const DisableImageBlockPublicAccessRequest = CreateDefaultVpcRequest;

export type DisableImageBlockPublicAccessRequest =
  typeof DisableImageBlockPublicAccessRequest.Type;

export const DisableImageDeprecationRequest =
  CancelImageLaunchPermissionRequest;

export type DisableImageDeprecationRequest =
  typeof DisableImageDeprecationRequest.Type;

export const DisableImageDeregistrationProtectionRequest =
  CancelImageLaunchPermissionRequest;

export type DisableImageDeregistrationProtectionRequest =
  typeof DisableImageDeregistrationProtectionRequest.Type;

export const DisableInstanceSqlHaStandbyDetectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(30),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type DisableInstanceSqlHaStandbyDetectionsRequest =
  typeof DisableInstanceSqlHaStandbyDetectionsRequest.Type;

export const DisableIpamOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      DelegatedAdminAccountId: Schema_String,
    }),
  );

export type DisableIpamOrganizationAdminAccountRequest =
  typeof DisableIpamOrganizationAdminAccountRequest.Type;

export const DisableIpamPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamPolicyId: Schema_String,
    OrganizationTargetId: optionalKey(Schema_String),
  }),
);

export type DisableIpamPolicyRequest = typeof DisableIpamPolicyRequest.Type;

export const DisableRouteServerPropagationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RouteServerId: Schema_String,
      RouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DisableRouteServerPropagationRequest =
  typeof DisableRouteServerPropagationRequest.Type;

export const DisableSerialConsoleAccessRequest = CreateDefaultVpcRequest;

export type DisableSerialConsoleAccessRequest =
  typeof DisableSerialConsoleAccessRequest.Type;

export const DisableSnapshotBlockPublicAccessRequest = CreateDefaultVpcRequest;

export type DisableSnapshotBlockPublicAccessRequest =
  typeof DisableSnapshotBlockPublicAccessRequest.Type;

export const DisableTransitGatewayRouteTablePropagationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      TransitGatewayAttachmentId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      TransitGatewayRouteTableAnnouncementId: optionalKey(Schema_String),
    }),
  );

export type DisableTransitGatewayRouteTablePropagationRequest =
  typeof DisableTransitGatewayRouteTablePropagationRequest.Type;

export const DisableVgwRoutePropagationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GatewayId: Schema_String,
      RouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DisableVgwRoutePropagationRequest =
  typeof DisableVgwRoutePropagationRequest.Type;

export const DisableVpcClassicLinkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcId: Schema_String,
    }),
);

export type DisableVpcClassicLinkRequest =
  typeof DisableVpcClassicLinkRequest.Type;

export const DisableVpcClassicLinkDnsSupportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcId: optionalKey(Schema_String),
    }),
  );

export type DisableVpcClassicLinkDnsSupportRequest =
  typeof DisableVpcClassicLinkDnsSupportRequest.Type;

export const DisassociateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(Schema_String),
    PublicIp: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type DisassociateAddressRequest = typeof DisassociateAddressRequest.Type;

export const DisassociateCapacityReservationBillingOwnerRequest =
  AssociateCapacityReservationBillingOwnerRequest;

export type DisassociateCapacityReservationBillingOwnerRequest =
  typeof DisassociateCapacityReservationBillingOwnerRequest.Type;

export const DisassociateClientVpnTargetNetworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      AssociationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DisassociateClientVpnTargetNetworkRequest =
  typeof DisassociateClientVpnTargetNetworkRequest.Type;

export const DisassociateEnclaveCertificateIamRoleRequest =
  AssociateEnclaveCertificateIamRoleRequest;

export type DisassociateEnclaveCertificateIamRoleRequest =
  typeof DisassociateEnclaveCertificateIamRoleRequest.Type;

export const DisassociateIamInstanceProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: Schema_String,
    }),
  );

export type DisassociateIamInstanceProfileRequest =
  typeof DisassociateIamInstanceProfileRequest.Type;

export const DisassociateIpamByoasnRequest = AssociateIpamByoasnRequest;

export type DisassociateIpamByoasnRequest =
  typeof DisassociateIpamByoasnRequest.Type;

export const DisassociateIpamResourceDiscoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryAssociationId: Schema_String,
    }),
  );

export type DisassociateIpamResourceDiscoveryRequest =
  typeof DisassociateIpamResourceDiscoveryRequest.Type;

export const DisassociateKmsKeyIdRequest = AssociateKmsKeyIdRequest;

export type DisassociateKmsKeyIdRequest =
  typeof DisassociateKmsKeyIdRequest.Type;

export const DisassociateNatGatewayAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NatGatewayId: Schema_String,
      AssociationIds: Schema_Array(Schema_String),
      MaxDrainDurationSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(4000).annotate({
            expected: "a value less than or equal to 4000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AssociationIds: "AssociationId",
      }),
    ),
  );

export type DisassociateNatGatewayAddressRequest =
  typeof DisassociateNatGatewayAddressRequest.Type;

export const DisassociateNetworkingFlexCostAllocationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FcaPolicyAssociationIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(27),
          isMaxCodePoints(27),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DisassociateNetworkingFlexCostAllocationPolicyRequest =
  typeof DisassociateNetworkingFlexCostAllocationPolicyRequest.Type;

export const DisassociateRouteServerRequest = AssociateRouteServerRequest;

export type DisassociateRouteServerRequest =
  typeof DisassociateRouteServerRequest.Type;

export const DisassociateRouteTableRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      AssociationId: Schema_String,
    }),
);

export type DisassociateRouteTableRequest =
  typeof DisassociateRouteTableRequest.Type;

export const DisassociateSecurityGroupVpcRequest =
  AssociateSecurityGroupVpcRequest;

export type DisassociateSecurityGroupVpcRequest =
  typeof DisassociateSecurityGroupVpcRequest.Type;

export const DisassociateSubnetCidrBlockRequest =
  DisassociateIamInstanceProfileRequest;

export type DisassociateSubnetCidrBlockRequest =
  typeof DisassociateSubnetCidrBlockRequest.Type;

export const DisassociateTransitGatewayMulticastDomainRequest =
  AssociateTransitGatewayMulticastDomainRequest;

export type DisassociateTransitGatewayMulticastDomainRequest =
  typeof DisassociateTransitGatewayMulticastDomainRequest.Type;

export const DisassociateTransitGatewayPolicyTableRequest =
  AssociateTransitGatewayPolicyTableRequest;

export type DisassociateTransitGatewayPolicyTableRequest =
  typeof DisassociateTransitGatewayPolicyTableRequest.Type;

export const DisassociateTransitGatewayRouteTableRequest =
  AssociateTransitGatewayRouteTableRequest;

export type DisassociateTransitGatewayRouteTableRequest =
  typeof DisassociateTransitGatewayRouteTableRequest.Type;

export const DisassociateTrunkInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: Schema_String,
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DisassociateTrunkInterfaceRequest =
  typeof DisassociateTrunkInterfaceRequest.Type;

export const DisassociateVpcCidrBlockRequest =
  DisassociateIamInstanceProfileRequest;

export type DisassociateVpcCidrBlockRequest =
  typeof DisassociateVpcCidrBlockRequest.Type;

export const EnableAddressTransferRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllocationId: Schema_String,
      TransferAccountId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type EnableAddressTransferRequest =
  typeof EnableAddressTransferRequest.Type;

export const EnableApplicationStatusCheckSuppressionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      DurationSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type EnableApplicationStatusCheckSuppressionRequest =
  typeof EnableApplicationStatusCheckSuppressionRequest.Type;

export const EnableCapacityManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OrganizationsAccess: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
);

export type EnableCapacityManagerRequest =
  typeof EnableCapacityManagerRequest.Type;

export const EnableEbsEncryptionByDefaultRequest = CreateDefaultVpcRequest;

export type EnableEbsEncryptionByDefaultRequest =
  typeof EnableEbsEncryptionByDefaultRequest.Type;

export const EnableFastSnapshotRestoresRequest =
  DisableFastSnapshotRestoresRequest;

export type EnableFastSnapshotRestoresRequest =
  typeof EnableFastSnapshotRestoresRequest.Type;

export const EnableImageRequest = CancelImageLaunchPermissionRequest;

export type EnableImageRequest = typeof EnableImageRequest.Type;

export const EnableImageDeprecationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageId: Schema_String,
      DeprecateAt: Schema_String.annotate({ format: "date-time" }),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type EnableImageDeprecationRequest =
  typeof EnableImageDeprecationRequest.Type;

export const EnableImageDeregistrationProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageId: Schema_String,
      WithCooldown: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type EnableImageDeregistrationProtectionRequest =
  typeof EnableImageDeregistrationProtectionRequest.Type;

export const EnableInstanceSqlHaStandbyDetectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(30),
      ),
      SqlServerCredentials: optionalKey(Schema_String.check(schemaPattern_12)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type EnableInstanceSqlHaStandbyDetectionsRequest =
  typeof EnableInstanceSqlHaStandbyDetectionsRequest.Type;

export const EnableIpamInternetRegistryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
      RpkiVersion: Schema_String,
      ServiceUri: Schema_String,
      ChildHandle: Schema_String,
      ParentHandle: Schema_String,
      ParentBpkiTa: Schema_String,
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type EnableIpamInternetRegistryAssociationRequest =
  typeof EnableIpamInternetRegistryAssociationRequest.Type;

export const EnableIpamOrganizationAdminAccountRequest =
  DisableIpamOrganizationAdminAccountRequest;

export type EnableIpamOrganizationAdminAccountRequest =
  typeof EnableIpamOrganizationAdminAccountRequest.Type;

export const EnableIpamPolicyRequest = DisableIpamPolicyRequest;

export type EnableIpamPolicyRequest = typeof EnableIpamPolicyRequest.Type;

export const EnableReachabilityAnalyzerOrganizationSharingRequest =
  CreateDefaultVpcRequest;

export type EnableReachabilityAnalyzerOrganizationSharingRequest =
  typeof EnableReachabilityAnalyzerOrganizationSharingRequest.Type;

export const EnableRouteServerPropagationRequest =
  DisableRouteServerPropagationRequest;

export type EnableRouteServerPropagationRequest =
  typeof EnableRouteServerPropagationRequest.Type;

export const EnableSerialConsoleAccessRequest = CreateDefaultVpcRequest;

export type EnableSerialConsoleAccessRequest =
  typeof EnableSerialConsoleAccessRequest.Type;

export const EnableTransitGatewayRouteTablePropagationRequest =
  DisableTransitGatewayRouteTablePropagationRequest;

export type EnableTransitGatewayRouteTablePropagationRequest =
  typeof EnableTransitGatewayRouteTablePropagationRequest.Type;

export const EnableVgwRoutePropagationRequest =
  DisableVgwRoutePropagationRequest;

export type EnableVgwRoutePropagationRequest =
  typeof EnableVgwRoutePropagationRequest.Type;

export const EnableVolumeIORequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    VolumeId: Schema_String,
  }),
);

export type EnableVolumeIORequest = typeof EnableVolumeIORequest.Type;

export const EnableVpcClassicLinkRequest = DisableVpcClassicLinkRequest;

export type EnableVpcClassicLinkRequest =
  typeof EnableVpcClassicLinkRequest.Type;

export const EnableVpcClassicLinkDnsSupportRequest =
  DisableVpcClassicLinkDnsSupportRequest;

export type EnableVpcClassicLinkDnsSupportRequest =
  typeof EnableVpcClassicLinkDnsSupportRequest.Type;

export const ExportClientVpnClientCertificateRevocationListRequest =
  DeleteClientVpnEndpointRequest;

export type ExportClientVpnClientCertificateRevocationListRequest =
  typeof ExportClientVpnClientCertificateRevocationListRequest.Type;

export const ExportClientVpnClientConfigurationRequest =
  DeleteClientVpnEndpointRequest;

export type ExportClientVpnClientConfigurationRequest =
  typeof ExportClientVpnClientConfigurationRequest.Type;

export const ExportVerifiedAccessInstanceClientConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ExportVerifiedAccessInstanceClientConfigurationRequest =
  typeof ExportVerifiedAccessInstanceClientConfigurationRequest.Type;

export const FailoverVolumesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeId: optionalKey(Schema_String),
    InstanceId: optionalKey(Schema_String),
    SourceActiveAvailabilityZone: optionalKey(Schema_String),
    SourceActiveAvailabilityZoneId: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type FailoverVolumesRequest = typeof FailoverVolumesRequest.Type;

export const GetActiveVpnTunnelStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpnConnectionId: Schema_String,
      VpnTunnelOutsideIpAddress: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type GetActiveVpnTunnelStatusRequest =
  typeof GetActiveVpnTunnelStatusRequest.Type;

export const GetAllowedImagesSettingsRequest = CreateDefaultVpcRequest;

export type GetAllowedImagesSettingsRequest =
  typeof GetAllowedImagesSettingsRequest.Type;

export const GetAssociatedEnclaveCertificateIamRolesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CertificateArn: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetAssociatedEnclaveCertificateIamRolesRequest =
  typeof GetAssociatedEnclaveCertificateIamRolesRequest.Type;

export const GetAssociatedIpv6PoolCidrsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PoolId: Schema_String,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetAssociatedIpv6PoolCidrsRequest =
  typeof GetAssociatedIpv6PoolCidrsRequest.Type;

export const GetCapacityManagerAttributesRequest = CreateDefaultVpcRequest;

export type GetCapacityManagerAttributesRequest =
  typeof GetCapacityManagerAttributesRequest.Type;

export const GetCapacityManagerMonitoredTagKeysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetCapacityManagerMonitoredTagKeysRequest =
  typeof GetCapacityManagerMonitoredTagKeysRequest.Type;

export const GetCapacityReservationUsageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationId: Schema_String,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetCapacityReservationUsageRequest =
  typeof GetCapacityReservationUsageRequest.Type;

export const GetClientVpnEndpointAuthorizationPolicyRequest =
  DeleteClientVpnEndpointRequest;

export type GetClientVpnEndpointAuthorizationPolicyRequest =
  typeof GetClientVpnEndpointAuthorizationPolicyRequest.Type;

export const GetConsoleOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String,
    Latest: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GetConsoleOutputRequest = typeof GetConsoleOutputRequest.Type;

export const GetConsoleScreenshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      WakeUp: optionalKey(Schema_Boolean),
    }),
);

export type GetConsoleScreenshotRequest =
  typeof GetConsoleScreenshotRequest.Type;

export const GetDeclarativePoliciesReportSummaryRequest =
  CancelDeclarativePoliciesReportRequest;

export type GetDeclarativePoliciesReportSummaryRequest =
  typeof GetDeclarativePoliciesReportSummaryRequest.Type;

export const GetEbsDefaultKmsKeyIdRequest = CreateDefaultVpcRequest;

export type GetEbsDefaultKmsKeyIdRequest =
  typeof GetEbsDefaultKmsKeyIdRequest.Type;

export const GetEbsEncryptionByDefaultRequest = CreateDefaultVpcRequest;

export type GetEbsEncryptionByDefaultRequest =
  typeof GetEbsEncryptionByDefaultRequest.Type;

export const GetEnabledIpamPolicyRequest = CreateDefaultVpcRequest;

export type GetEnabledIpamPolicyRequest =
  typeof GetEnabledIpamPolicyRequest.Type;

export const GetGroupsForCapacityReservationRequest =
  GetCapacityReservationUsageRequest;

export type GetGroupsForCapacityReservationRequest =
  typeof GetGroupsForCapacityReservationRequest.Type;

export const GetHostReservationPurchasePreviewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostIdSet: Schema_Array(Schema_String),
      OfferingId: Schema_String,
    }),
  );

export type GetHostReservationPurchasePreviewRequest =
  typeof GetHostReservationPurchasePreviewRequest.Type;

export const GetImageAncestryRequest = CancelImageLaunchPermissionRequest;

export type GetImageAncestryRequest = typeof GetImageAncestryRequest.Type;

export const GetImageBlockPublicAccessStateRequest = CreateDefaultVpcRequest;

export type GetImageBlockPublicAccessStateRequest =
  typeof GetImageBlockPublicAccessStateRequest.Type;

export const GetImageFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageId: Schema_String,
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GetImageFindingsRequest = typeof GetImageFindingsRequest.Type;

export const GetInstanceMetadataDefaultsRequest = CreateDefaultVpcRequest;

export type GetInstanceMetadataDefaultsRequest =
  typeof GetInstanceMetadataDefaultsRequest.Type;

export const GetInstanceUefiDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GetInstanceUefiDataRequest = typeof GetInstanceUefiDataRequest.Type;

export const GetIpamAddressHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Cidr: Schema_String,
      IpamScopeId: Schema_String,
      VpcId: optionalKey(Schema_String),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type GetIpamAddressHistoryRequest =
  typeof GetIpamAddressHistoryRequest.Type;

export const GetIpamPrefixListResolverVersionEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverId: Schema_String,
      IpamPrefixListResolverVersion: Schema_Number.check(Schema_isFinite()),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetIpamPrefixListResolverVersionEntriesRequest =
  typeof GetIpamPrefixListResolverVersionEntriesRequest.Type;

export const GetIpamRouteOriginAuthorizationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
      Cidr: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetIpamRouteOriginAuthorizationsRequest =
  typeof GetIpamRouteOriginAuthorizationsRequest.Type;

export const GetIpamRoutingPolicyRegistrationsRequest =
  GetIpamRouteOriginAuthorizationsRequest;

export type GetIpamRoutingPolicyRegistrationsRequest =
  typeof GetIpamRoutingPolicyRegistrationsRequest.Type;

export const GetLaunchTemplateDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
    }),
);

export type GetLaunchTemplateDataRequest =
  typeof GetLaunchTemplateDataRequest.Type;

export const GetManagedPrefixListAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PrefixListId: Schema_String,
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetManagedPrefixListAssociationsRequest =
  typeof GetManagedPrefixListAssociationsRequest.Type;

export const GetManagedPrefixListEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PrefixListId: Schema_String,
      TargetVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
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

export type GetManagedPrefixListEntriesRequest =
  typeof GetManagedPrefixListEntriesRequest.Type;

export const GetManagedResourceVisibilityRequest = CreateDefaultVpcRequest;

export type GetManagedResourceVisibilityRequest =
  typeof GetManagedResourceVisibilityRequest.Type;

export const GetNetworkInsightsAccessScopeAnalysisFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsAccessScopeAnalysisId: Schema_String,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetNetworkInsightsAccessScopeAnalysisFindingsRequest =
  typeof GetNetworkInsightsAccessScopeAnalysisFindingsRequest.Type;

export const GetNetworkInsightsAccessScopeContentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsAccessScopeId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetNetworkInsightsAccessScopeContentRequest =
  typeof GetNetworkInsightsAccessScopeContentRequest.Type;

export const GetNetworkingFlexCostAllocationPolicyVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FcaPolicyId: Schema_String.check(
        isMinCodePoints(22),
        isMaxCodePoints(22),
        schemaPattern,
      ),
      VersionsToInclude: optionalKey(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetNetworkingFlexCostAllocationPolicyVersionsRequest =
  typeof GetNetworkingFlexCostAllocationPolicyVersionsRequest.Type;

export const GetPasswordDataRequest = GetInstanceUefiDataRequest;

export type GetPasswordDataRequest = typeof GetPasswordDataRequest.Type;

export const GetRouteServerAssociationsRequest = DeleteRouteServerRequest;

export type GetRouteServerAssociationsRequest =
  typeof GetRouteServerAssociationsRequest.Type;

export const GetRouteServerPropagationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RouteServerId: Schema_String,
      RouteTableId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetRouteServerPropagationsRequest =
  typeof GetRouteServerPropagationsRequest.Type;

export const GetSerialConsoleAccessStatusRequest = CreateDefaultVpcRequest;

export type GetSerialConsoleAccessStatusRequest =
  typeof GetSerialConsoleAccessStatusRequest.Type;

export const GetSnapshotBlockPublicAccessStateRequest = CreateDefaultVpcRequest;

export type GetSnapshotBlockPublicAccessStateRequest =
  typeof GetSnapshotBlockPublicAccessStateRequest.Type;

export const GetTransitGatewayAttachmentNatConfigurationRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type GetTransitGatewayAttachmentNatConfigurationRequest =
  typeof GetTransitGatewayAttachmentNatConfigurationRequest.Type;

export const GetVerifiedAccessEndpointPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessEndpointId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetVerifiedAccessEndpointPolicyRequest =
  typeof GetVerifiedAccessEndpointPolicyRequest.Type;

export const GetVerifiedAccessEndpointTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessEndpointId: Schema_String,
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetVerifiedAccessEndpointTargetsRequest =
  typeof GetVerifiedAccessEndpointTargetsRequest.Type;

export const GetVerifiedAccessGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessGroupId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetVerifiedAccessGroupPolicyRequest =
  typeof GetVerifiedAccessGroupPolicyRequest.Type;

export const GetVpcResourcesBlockingEncryptionEnforcementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpcId: Schema_String,
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetVpcResourcesBlockingEncryptionEnforcementRequest =
  typeof GetVpcResourcesBlockingEncryptionEnforcementRequest.Type;

export const GetVpnConnectionDeviceSampleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpnConnectionId: Schema_String,
      VpnConnectionDeviceTypeId: Schema_String,
      InternetKeyExchangeVersion: optionalKey(Schema_String),
      SampleType: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetVpnConnectionDeviceSampleConfigurationRequest =
  typeof GetVpnConnectionDeviceSampleConfigurationRequest.Type;

export const GetVpnConnectionDeviceTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(200).annotate({
            expected: "a value greater than or equal to 200",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type GetVpnConnectionDeviceTypesRequest =
  typeof GetVpnConnectionDeviceTypesRequest.Type;

export const GetVpnTunnelReplacementStatusRequest =
  GetActiveVpnTunnelStatusRequest;

export type GetVpnTunnelReplacementStatusRequest =
  typeof GetVpnTunnelReplacementStatusRequest.Type;

export const ImportClientVpnClientCertificateRevocationListRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      CertificateRevocationList: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ImportClientVpnClientCertificateRevocationListRequest =
  typeof ImportClientVpnClientCertificateRevocationListRequest.Type;

export const ListImagesInRecycleBinRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ImageIds: "ImageId",
      }),
    ),
);

export type ListImagesInRecycleBinRequest =
  typeof ListImagesInRecycleBinRequest.Type;

export const ListSnapshotsInRecycleBinRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      SnapshotIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        SnapshotIds: "SnapshotId",
      }),
    ),
  );

export type ListSnapshotsInRecycleBinRequest =
  typeof ListSnapshotsInRecycleBinRequest.Type;

export const ListVolumesInRecycleBinRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VolumeIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        VolumeIds: "VolumeId",
      }),
    ),
);

export type ListVolumesInRecycleBinRequest =
  typeof ListVolumesInRecycleBinRequest.Type;

export const ModifyAddressAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllocationId: Schema_String,
      DomainName: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type ModifyAddressAttributeRequest =
  typeof ModifyAddressAttributeRequest.Type;

export const ModifyCapacityReservationFleetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationFleetId: Schema_String,
      TotalTargetCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      DryRun: optionalKey(Schema_Boolean),
      RemoveEndDate: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyCapacityReservationFleetRequest =
  typeof ModifyCapacityReservationFleetRequest.Type;

export const ModifyEbsDefaultKmsKeyIdRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KmsKeyId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type ModifyEbsDefaultKmsKeyIdRequest =
  typeof ModifyEbsDefaultKmsKeyIdRequest.Type;

export const ModifyIdFormatRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: Schema_String,
    UseLongIds: Schema_Boolean,
  }),
);

export type ModifyIdFormatRequest = typeof ModifyIdFormatRequest.Type;

export const ModifyIdentityIdFormatRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Resource: Schema_String,
      UseLongIds: Schema_Boolean,
      PrincipalArn: Schema_String,
    }),
);

export type ModifyIdentityIdFormatRequest =
  typeof ModifyIdentityIdFormatRequest.Type;

export const ModifyInstanceEventStartTimeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      InstanceEventId: Schema_String,
      NotBefore: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type ModifyInstanceEventStartTimeRequest =
  typeof ModifyInstanceEventStartTimeRequest.Type;

export const ModifyIpamPoolAllocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolAllocationId: Schema_String,
      Description: optionalKey(Schema_String),
    }),
);

export type ModifyIpamPoolAllocationRequest =
  typeof ModifyIpamPoolAllocationRequest.Type;

export const ModifyIpamPrefixListResolverTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverTargetId: Schema_String,
      DesiredVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
      TrackLatestVersion: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type ModifyIpamPrefixListResolverTargetRequest =
  typeof ModifyIpamPrefixListResolverTargetRequest.Type;

export const ModifyIpamResourceCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ResourceId: Schema_String,
      ResourceCidr: Schema_String,
      ResourceRegion: Schema_String,
      CurrentIpamScopeId: Schema_String,
      DestinationIpamScopeId: optionalKey(Schema_String),
      Monitored: Schema_Boolean,
    }),
);

export type ModifyIpamResourceCidrRequest =
  typeof ModifyIpamResourceCidrRequest.Type;

export const ModifyIpamRoutingPolicyRegistrationRequest =
  CreateIpamRoutingPolicyRegistrationRequest;

export type ModifyIpamRoutingPolicyRegistrationRequest =
  typeof ModifyIpamRoutingPolicyRegistrationRequest.Type;

export const ModifyLaunchTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
      DefaultVersion: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        DefaultVersion: "SetDefaultVersion",
      }),
    ),
);

export type ModifyLaunchTemplateRequest =
  typeof ModifyLaunchTemplateRequest.Type;

export const ModifyLocalGatewayRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationCidrBlock: optionalKey(Schema_String),
      LocalGatewayRouteTableId: Schema_String,
      LocalGatewayVirtualInterfaceGroupId: optionalKey(Schema_String),
      NetworkInterfaceId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      DestinationPrefixListId: optionalKey(Schema_String),
    }),
);

export type ModifyLocalGatewayRouteRequest =
  typeof ModifyLocalGatewayRouteRequest.Type;

export const ModifyMetricCategoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricCategoryId: Schema_String,
      Metrics: Schema_Array(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Metrics: "Metric",
      }),
    ),
);

export type ModifyMetricCategoryRequest =
  typeof ModifyMetricCategoryRequest.Type;

export const ModifySecurityGroupAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupId: Schema_String,
      MaxRules: optionalKey(Schema_Number.check(Schema_isFinite())),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifySecurityGroupAttributeRequest =
  typeof ModifySecurityGroupAttributeRequest.Type;

export const ModifyTransitGatewayMeteringPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMeteringPolicyId: Schema_String,
      AddMiddleboxAttachmentIds: optionalKey(Schema_Array(Schema_String)),
      RemoveMiddleboxAttachmentIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AddMiddleboxAttachmentIds: "AddMiddleboxAttachmentId",
        RemoveMiddleboxAttachmentIds: "RemoveMiddleboxAttachmentId",
      }),
    ),
  );

export type ModifyTransitGatewayMeteringPolicyRequest =
  typeof ModifyTransitGatewayMeteringPolicyRequest.Type;

export const ModifyTransitGatewayNetworkFunctionAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentId: Schema_String,
      AddAvailabilityZones: optionalKey(Schema_Array(Schema_String)),
      AddAvailabilityZoneIds: optionalKey(Schema_Array(Schema_String)),
      RemoveAvailabilityZones: optionalKey(Schema_Array(Schema_String)),
      RemoveAvailabilityZoneIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AddAvailabilityZones: "AddAvailabilityZone",
        AddAvailabilityZoneIds: "AddAvailabilityZoneId",
        RemoveAvailabilityZones: "RemoveAvailabilityZone",
        RemoveAvailabilityZoneIds: "RemoveAvailabilityZoneId",
      }),
    ),
  );

export type ModifyTransitGatewayNetworkFunctionAttachmentRequest =
  typeof ModifyTransitGatewayNetworkFunctionAttachmentRequest.Type;

export const ModifyTransitGatewayPrefixListReferenceRequest =
  CreateTransitGatewayPrefixListReferenceRequest;

export type ModifyTransitGatewayPrefixListReferenceRequest =
  typeof ModifyTransitGatewayPrefixListReferenceRequest.Type;

export const ModifyVerifiedAccessGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessGroupId: Schema_String,
      VerifiedAccessInstanceId: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyVerifiedAccessGroupRequest =
  typeof ModifyVerifiedAccessGroupRequest.Type;

export const ModifyVerifiedAccessInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceId: Schema_String,
      Description: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      CidrEndpointsCustomSubDomain: optionalKey(Schema_String),
    }),
  );

export type ModifyVerifiedAccessInstanceRequest =
  typeof ModifyVerifiedAccessInstanceRequest.Type;

export const ModifyVpcEndpointConnectionNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ConnectionNotificationId: Schema_String,
      ConnectionNotificationArn: optionalKey(Schema_String),
      ConnectionEvents: optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type ModifyVpcEndpointConnectionNotificationRequest =
  typeof ModifyVpcEndpointConnectionNotificationRequest.Type;

export const ModifyVpcEndpointServiceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: Schema_String,
      PrivateDnsName: optionalKey(Schema_String),
      RemovePrivateDnsName: optionalKey(Schema_Boolean),
      AcceptanceRequired: optionalKey(Schema_Boolean),
      AddNetworkLoadBalancerArns: optionalKey(Schema_Array(Schema_String)),
      RemoveNetworkLoadBalancerArns: optionalKey(Schema_Array(Schema_String)),
      AddGatewayLoadBalancerArns: optionalKey(Schema_Array(Schema_String)),
      RemoveGatewayLoadBalancerArns: optionalKey(Schema_Array(Schema_String)),
      AddSupportedIpAddressTypes: optionalKey(Schema_Array(Schema_String)),
      RemoveSupportedIpAddressTypes: optionalKey(Schema_Array(Schema_String)),
      AddSupportedRegions: optionalKey(Schema_Array(Schema_String)),
      RemoveSupportedRegions: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        AddNetworkLoadBalancerArns: "AddNetworkLoadBalancerArn",
        RemoveNetworkLoadBalancerArns: "RemoveNetworkLoadBalancerArn",
        AddGatewayLoadBalancerArns: "AddGatewayLoadBalancerArn",
        RemoveGatewayLoadBalancerArns: "RemoveGatewayLoadBalancerArn",
        AddSupportedIpAddressTypes: "AddSupportedIpAddressType",
        RemoveSupportedIpAddressTypes: "RemoveSupportedIpAddressType",
        AddSupportedRegions: "AddSupportedRegion",
        RemoveSupportedRegions: "RemoveSupportedRegion",
      }),
    ),
  );

export type ModifyVpcEndpointServiceConfigurationRequest =
  typeof ModifyVpcEndpointServiceConfigurationRequest.Type;

export const ModifyVpnConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpnConnectionId: Schema_String,
    TransitGatewayId: optionalKey(Schema_String),
    CustomerGatewayId: optionalKey(Schema_String),
    VpnGatewayId: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type ModifyVpnConnectionRequest = typeof ModifyVpnConnectionRequest.Type;

export const ModifyVpnTunnelCertificateRequest =
  GetActiveVpnTunnelStatusRequest;

export type ModifyVpnTunnelCertificateRequest =
  typeof ModifyVpnTunnelCertificateRequest.Type;

export const MonitorInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: Schema_Array(Schema_String),
    MetricCategoryIds: optionalKey(Schema_Array(Schema_String)),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
      MetricCategoryIds: "MetricCategoryId",
    }),
  ),
);

export type MonitorInstancesRequest = typeof MonitorInstancesRequest.Type;

export const MoveAddressToVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    PublicIp: Schema_String,
  }),
);

export type MoveAddressToVpcRequest = typeof MoveAddressToVpcRequest.Type;

export const MoveByoipCidrToIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Cidr: Schema_String,
    IpamPoolId: Schema_String,
    IpamPoolOwner: Schema_String,
  }),
);

export type MoveByoipCidrToIpamRequest = typeof MoveByoipCidrToIpamRequest.Type;

export const MoveCapacityReservationInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      SourceCapacityReservationId: Schema_String,
      DestinationCapacityReservationId: Schema_String,
      InstanceCount: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type MoveCapacityReservationInstancesRequest =
  typeof MoveCapacityReservationInstancesRequest.Type;

export const ProvisionPublicIpv4PoolCidrRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolId: Schema_String,
      PoolId: Schema_String,
      NetmaskLength: Schema_Number.check(Schema_isFinite()),
      NetworkBorderGroup: optionalKey(Schema_String),
    }),
  );

export type ProvisionPublicIpv4PoolCidrRequest =
  typeof ProvisionPublicIpv4PoolCidrRequest.Type;

export const PurchaseCapacityBlockExtensionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityBlockExtensionOfferingId: Schema_String,
      CapacityReservationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type PurchaseCapacityBlockExtensionRequest =
  typeof PurchaseCapacityBlockExtensionRequest.Type;

export const RebootInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: Schema_Array(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type RebootInstancesRequest = typeof RebootInstancesRequest.Type;

export const RegisterTransitGatewayMulticastGroupMembersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMulticastDomainId: Schema_String,
      GroupIpAddress: optionalKey(Schema_String),
      NetworkInterfaceIds: Schema_Array(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type RegisterTransitGatewayMulticastGroupMembersRequest =
  typeof RegisterTransitGatewayMulticastGroupMembersRequest.Type;

export const RegisterTransitGatewayMulticastGroupSourcesRequest =
  RegisterTransitGatewayMulticastGroupMembersRequest;

export type RegisterTransitGatewayMulticastGroupSourcesRequest =
  typeof RegisterTransitGatewayMulticastGroupSourcesRequest.Type;

export const RejectCapacityReservationBillingOwnershipRequest =
  AcceptCapacityReservationBillingOwnershipRequest;

export type RejectCapacityReservationBillingOwnershipRequest =
  typeof RejectCapacityReservationBillingOwnershipRequest.Type;

export const RejectTransitGatewayClientVpnAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type RejectTransitGatewayClientVpnAttachmentRequest =
  typeof RejectTransitGatewayClientVpnAttachmentRequest.Type;

export const RejectTransitGatewayMulticastDomainAssociationsRequest =
  AcceptTransitGatewayMulticastDomainAssociationsRequest;

export type RejectTransitGatewayMulticastDomainAssociationsRequest =
  typeof RejectTransitGatewayMulticastDomainAssociationsRequest.Type;

export const RejectTransitGatewayPeeringAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type RejectTransitGatewayPeeringAttachmentRequest =
  typeof RejectTransitGatewayPeeringAttachmentRequest.Type;

export const RejectTransitGatewaySseConnectAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type RejectTransitGatewaySseConnectAttachmentRequest =
  typeof RejectTransitGatewaySseConnectAttachmentRequest.Type;

export const RejectTransitGatewayVpcAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type RejectTransitGatewayVpcAttachmentRequest =
  typeof RejectTransitGatewayVpcAttachmentRequest.Type;

export const RejectVpcEndpointConnectionsRequest =
  AcceptVpcEndpointConnectionsRequest;

export type RejectVpcEndpointConnectionsRequest =
  typeof RejectVpcEndpointConnectionsRequest.Type;

export const RejectVpcPeeringConnectionRequest =
  AcceptVpcPeeringConnectionRequest;

export type RejectVpcPeeringConnectionRequest =
  typeof RejectVpcPeeringConnectionRequest.Type;

export const ReleaseAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllocationId: optionalKey(Schema_String),
    PublicIp: optionalKey(Schema_String),
    NetworkBorderGroup: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type ReleaseAddressRequest = typeof ReleaseAddressRequest.Type;

export const ReleaseHostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostIds: Schema_Array(Schema_String),
  }).pipe(
    encodeKeys({
      HostIds: "HostId",
    }),
  ),
);

export type ReleaseHostsRequest = typeof ReleaseHostsRequest.Type;

export const ReleaseIpamPoolAllocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolId: Schema_String,
      Cidr: Schema_String,
      IpamPoolAllocationId: Schema_String,
    }),
  );

export type ReleaseIpamPoolAllocationRequest =
  typeof ReleaseIpamPoolAllocationRequest.Type;

export const ReplaceNetworkAclAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      AssociationId: Schema_String,
      NetworkAclId: Schema_String,
    }),
  );

export type ReplaceNetworkAclAssociationRequest =
  typeof ReplaceNetworkAclAssociationRequest.Type;

export const ReplaceRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationPrefixListId: optionalKey(Schema_String),
    VpcEndpointId: optionalKey(Schema_String),
    LocalTarget: optionalKey(Schema_Boolean),
    TransitGatewayId: optionalKey(Schema_String),
    LocalGatewayId: optionalKey(Schema_String),
    CarrierGatewayId: optionalKey(Schema_String),
    CoreNetworkArn: optionalKey(Schema_String),
    OdbNetworkArn: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    RouteTableId: Schema_String,
    DestinationCidrBlock: optionalKey(Schema_String),
    GatewayId: optionalKey(Schema_String),
    DestinationIpv6CidrBlock: optionalKey(Schema_String),
    EgressOnlyInternetGatewayId: optionalKey(Schema_String),
    InstanceId: optionalKey(Schema_String),
    NetworkInterfaceId: optionalKey(Schema_String),
    VpcPeeringConnectionId: optionalKey(Schema_String),
    NatGatewayId: optionalKey(Schema_String),
  }),
);

export type ReplaceRouteRequest = typeof ReplaceRouteRequest.Type;

export const ReplaceRouteTableAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      AssociationId: Schema_String,
      RouteTableId: Schema_String,
    }),
  );

export type ReplaceRouteTableAssociationRequest =
  typeof ReplaceRouteTableAssociationRequest.Type;

export const ReplaceTransitGatewayRouteRequest =
  CreateTransitGatewayRouteRequest;

export type ReplaceTransitGatewayRouteRequest =
  typeof ReplaceTransitGatewayRouteRequest.Type;

export const ReplaceVpnTunnelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpnConnectionId: Schema_String,
    VpnTunnelOutsideIpAddress: Schema_String,
    ApplyPendingMaintenance: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type ReplaceVpnTunnelRequest = typeof ReplaceVpnTunnelRequest.Type;

export const ResetEbsDefaultKmsKeyIdRequest = CreateDefaultVpcRequest;

export type ResetEbsDefaultKmsKeyIdRequest =
  typeof ResetEbsDefaultKmsKeyIdRequest.Type;

export const ResetNetworkInterfaceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkInterfaceId: Schema_String,
      SourceDestCheck: optionalKey(Schema_String),
    }),
  );

export type ResetNetworkInterfaceAttributeRequest =
  typeof ResetNetworkInterfaceAttributeRequest.Type;

export const RestoreAddressToClassicRequest = MoveAddressToVpcRequest;

export type RestoreAddressToClassicRequest =
  typeof RestoreAddressToClassicRequest.Type;

export const RestoreImageFromRecycleBinRequest =
  CancelImageLaunchPermissionRequest;

export type RestoreImageFromRecycleBinRequest =
  typeof RestoreImageFromRecycleBinRequest.Type;

export const RestoreManagedPrefixListVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PrefixListId: Schema_String,
      PreviousVersion: Schema_Number.check(Schema_isFinite()),
      CurrentVersion: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type RestoreManagedPrefixListVersionRequest =
  typeof RestoreManagedPrefixListVersionRequest.Type;

export const RestoreSnapshotFromRecycleBinRequest = DeleteSnapshotRequest;

export type RestoreSnapshotFromRecycleBinRequest =
  typeof RestoreSnapshotFromRecycleBinRequest.Type;

export const RestoreSnapshotTierRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotId: Schema_String,
    TemporaryRestoreDays: optionalKey(Schema_Number.check(Schema_isFinite())),
    PermanentRestore: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type RestoreSnapshotTierRequest = typeof RestoreSnapshotTierRequest.Type;

export const RestoreVolumeFromRecycleBinRequest = DeleteVolumeRequest;

export type RestoreVolumeFromRecycleBinRequest =
  typeof RestoreVolumeFromRecycleBinRequest.Type;

export const RevokeClientVpnIngressRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      TargetNetworkCidr: Schema_String,
      AccessGroupId: optionalKey(Schema_String),
      RevokeAllGroups: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type RevokeClientVpnIngressRequest =
  typeof RevokeClientVpnIngressRequest.Type;

export const SendDiagnosticInterruptRequest = GetInstanceUefiDataRequest;

export type SendDiagnosticInterruptRequest =
  typeof SendDiagnosticInterruptRequest.Type;

export const StartInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: Schema_Array(Schema_String),
    AdditionalInfo: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type StartInstancesRequest = typeof StartInstancesRequest.Type;

export const StartVpcEndpointServicePrivateDnsVerificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: Schema_String,
    }),
  );

export type StartVpcEndpointServicePrivateDnsVerificationRequest =
  typeof StartVpcEndpointServicePrivateDnsVerificationRequest.Type;

export const StopInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: Schema_Array(Schema_String),
    Hibernate: optionalKey(Schema_Boolean),
    SkipOsShutdown: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
    Force: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type StopInstancesRequest = typeof StopInstancesRequest.Type;

export const TerminateClientVpnConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      ConnectionId: optionalKey(Schema_String),
      Username: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type TerminateClientVpnConnectionsRequest =
  typeof TerminateClientVpnConnectionsRequest.Type;

export const TerminateInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: Schema_Array(Schema_String),
    Force: optionalKey(Schema_Boolean),
    SkipOsShutdown: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type TerminateInstancesRequest = typeof TerminateInstancesRequest.Type;

export const UnassignIpv6AddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv6Prefixes: optionalKey(Schema_Array(Schema_String)),
      NetworkInterfaceId: Schema_String,
      Ipv6Addresses: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Ipv6Prefixes: "Ipv6Prefix",
      }),
    ),
);

export type UnassignIpv6AddressesRequest =
  typeof UnassignIpv6AddressesRequest.Type;

export const UnassignPrivateIpAddressesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Ipv4Prefixes: optionalKey(Schema_Array(Schema_String)),
      NetworkInterfaceId: Schema_String,
      PrivateIpAddresses: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Ipv4Prefixes: "Ipv4Prefix",
        PrivateIpAddresses: "PrivateIpAddress",
      }),
    ),
  );

export type UnassignPrivateIpAddressesRequest =
  typeof UnassignPrivateIpAddressesRequest.Type;

export const UnassignPrivateNatGatewayAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NatGatewayId: Schema_String,
      PrivateIpAddresses: Schema_Array(Schema_String),
      MaxDrainDurationSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(4000).annotate({
            expected: "a value less than or equal to 4000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        PrivateIpAddresses: "PrivateIpAddress",
      }),
    ),
  );

export type UnassignPrivateNatGatewayAddressRequest =
  typeof UnassignPrivateNatGatewayAddressRequest.Type;

export const UnlockSnapshotRequest = DeleteSnapshotRequest;

export type UnlockSnapshotRequest = typeof UnlockSnapshotRequest.Type;

export const UnmonitorInstancesRequest = MonitorInstancesRequest;

export type UnmonitorInstancesRequest = typeof UnmonitorInstancesRequest.Type;

export const UpdateCapacityManagerMonitoredTagKeysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ActivateTagKeys: optionalKey(Schema_Array(Schema_String)),
      DeactivateTagKeys: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        ActivateTagKeys: "ActivateTagKey",
        DeactivateTagKeys: "DeactivateTagKey",
      }),
    ),
  );

export type UpdateCapacityManagerMonitoredTagKeysRequest =
  typeof UpdateCapacityManagerMonitoredTagKeysRequest.Type;

export const UpdateCapacityManagerOrganizationsAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationsAccess: Schema_Boolean,
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type UpdateCapacityManagerOrganizationsAccessRequest =
  typeof UpdateCapacityManagerOrganizationsAccessRequest.Type;

export const ValidateSecurityGroupQuotasForInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityGroupIds: Schema_Array(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
      }),
    ),
  );

export type ValidateSecurityGroupQuotasForInterfaceRequest =
  typeof ValidateSecurityGroupQuotasForInterfaceRequest.Type;

export const WithdrawByoipCidrRequest = DeprovisionByoipCidrRequest;

export type WithdrawByoipCidrRequest = typeof WithdrawByoipCidrRequest.Type;

export const AcceptReservedInstancesExchangeQuoteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ReservedInstanceIds: Schema_Array(Schema_String),
      TargetConfigurations: optionalKey(
        Schema_Array(TargetConfigurationRequest),
      ),
    }).pipe(
      encodeKeys({
        ReservedInstanceIds: "ReservedInstanceId",
        TargetConfigurations: "TargetConfiguration",
      }),
    ),
  );

export type AcceptReservedInstancesExchangeQuoteRequest =
  typeof AcceptReservedInstancesExchangeQuoteRequest.Type;

export const GetReservedInstancesExchangeQuoteRequest =
  AcceptReservedInstancesExchangeQuoteRequest;

export type GetReservedInstancesExchangeQuoteRequest =
  typeof GetReservedInstancesExchangeQuoteRequest.Type;

export const ModifyHostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostRecovery: optionalKey(HostRecovery1),
    InstanceType: optionalKey(Schema_String),
    InstanceFamily: optionalKey(Schema_String),
    HostMaintenance: optionalKey(HostMaintenance1),
    HostIds: Schema_Array(Schema_String),
    AutoPlacement: optionalKey(AutoPlacement1),
  }).pipe(
    encodeKeys({
      HostIds: "HostId",
    }),
  ),
);

export type ModifyHostsRequest = typeof ModifyHostsRequest.Type;

export const AssociateApplicationStatusCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationStatusCheckId: Schema_String,
      TargetTagAssociations: optionalKey(
        Schema_Array(CustomTagKeyValueRequestPair),
      ),
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TargetTagAssociations: "TargetTagAssociation",
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type AssociateApplicationStatusCheckRequest =
  typeof AssociateApplicationStatusCheckRequest.Type;

export const DisassociateApplicationStatusCheckRequest =
  AssociateApplicationStatusCheckRequest;

export type DisassociateApplicationStatusCheckRequest =
  typeof DisassociateApplicationStatusCheckRequest.Type;

export const AssociateIamInstanceProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IamInstanceProfile: IamInstanceProfileSpecification1,
      InstanceId: Schema_String,
    }),
  );

export type AssociateIamInstanceProfileRequest =
  typeof AssociateIamInstanceProfileRequest.Type;

export const ReplaceIamInstanceProfileAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IamInstanceProfile: IamInstanceProfileSpecification1,
      AssociationId: Schema_String,
    }),
  );

export type ReplaceIamInstanceProfileAssociationRequest =
  typeof ReplaceIamInstanceProfileAssociationRequest.Type;

export const CancelCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      ApplyCancellationCharges: optionalKey(ApplyCancellationCharges1),
      QuoteId: optionalKey(Schema_String),
    }),
  );

export type CancelCapacityReservationRequest =
  typeof CancelCapacityReservationRequest.Type;

export const ModifyCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationId: Schema_String,
      InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndDateType: optionalKey(EndDateType1),
      Accept: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      AdditionalInfo: optionalKey(Schema_String),
      InstanceMatchCriteria: optionalKey(InstanceMatchCriteria1),
      AcceptModificationTerms: optionalKey(Schema_Boolean),
      StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      QuoteId: optionalKey(Schema_String),
    }),
  );

export type ModifyCapacityReservationRequest =
  typeof ModifyCapacityReservationRequest.Type;

export const ModifyInstanceConnectEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceConnectEndpointId: Schema_String,
      IpAddressType: optionalKey(IpAddressType1),
      SecurityGroupIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(16)),
      ),
      PreserveClientIp: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
      }),
    ),
  );

export type ModifyInstanceConnectEndpointRequest =
  typeof ModifyInstanceConnectEndpointRequest.Type;

export const UpdateInterruptibleCapacityReservationAllocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationId: Schema_String,
      TargetInstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      DryRun: optionalKey(Schema_Boolean),
      ZeroSizePreference: optionalKey(ZeroSizePreference1),
    }),
  );

export type UpdateInterruptibleCapacityReservationAllocationRequest =
  typeof UpdateInterruptibleCapacityReservationAllocationRequest.Type;

export const ModifyIpamPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamPoolId: Schema_String,
    Description: optionalKey(Schema_String),
    AutoImport: optionalKey(Schema_Boolean),
    AllocationMinNetmaskLength: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationMaxNetmaskLength: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationDefaultNetmaskLength: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    ClearAllocationDefaultNetmaskLength: optionalKey(Schema_Boolean),
    AddAllocationResourceTags: optionalKey(
      Schema_Array(RequestIpamResourceTag),
    ),
    RemoveAllocationResourceTags: optionalKey(
      Schema_Array(RequestIpamResourceTag),
    ),
  }).pipe(
    encodeKeys({
      AddAllocationResourceTags: "AddAllocationResourceTag",
      RemoveAllocationResourceTags: "RemoveAllocationResourceTag",
    }),
  ),
);

export type ModifyIpamPoolRequest = typeof ModifyIpamPoolRequest.Type;

export const CreateNetworkAclEntryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkAclId: Schema_String,
      RuleNumber: Schema_Number.check(Schema_isFinite()),
      Protocol: Schema_String,
      RuleAction: RuleAction1,
      Egress: Schema_Boolean,
      CidrBlock: optionalKey(Schema_String),
      Ipv6CidrBlock: optionalKey(Schema_String),
      IcmpTypeCode: optionalKey(IcmpTypeCode1),
      PortRange: optionalKey(PortRange1),
    }).pipe(
      encodeKeys({
        IcmpTypeCode: "Icmp",
      }),
    ),
);

export type CreateNetworkAclEntryRequest =
  typeof CreateNetworkAclEntryRequest.Type;

export const ReplaceNetworkAclEntryRequest = CreateNetworkAclEntryRequest;

export type ReplaceNetworkAclEntryRequest =
  typeof ReplaceNetworkAclEntryRequest.Type;

export const CreateNetworkInterfacePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfaceId: Schema_String,
      AwsAccountId: optionalKey(Schema_String),
      AwsService: optionalKey(Schema_String),
      Permission: InterfacePermissionType1,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateNetworkInterfacePermissionRequest =
  typeof CreateNetworkInterfacePermissionRequest.Type;

export const ModifyRouteServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RouteServerId: Schema_String,
    PersistRoutes: optionalKey(RouteServerPersistRoutesAction),
    PersistRoutesDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnsNotificationsEnabled: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type ModifyRouteServerRequest = typeof ModifyRouteServerRequest.Type;

export const CreateStoreImageTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageId: Schema_String,
      Bucket: Schema_String,
      S3ObjectTags: optionalKey(Schema_Array(S3ObjectTag)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        S3ObjectTags: "S3ObjectTag",
      }),
    ),
);

export type CreateStoreImageTaskRequest =
  typeof CreateStoreImageTaskRequest.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Resources: Schema_Array(Schema_String),
    Tags: Schema_Array(Tag1),
  }).pipe(
    encodeKeys({
      Resources: "ResourceId",
      Tags: "Tag",
    }),
  ),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Resources: Schema_Array(Schema_String),
    Tags: optionalKey(Schema_Array(Tag1)),
  }).pipe(
    encodeKeys({
      Resources: "ResourceId",
      Tags: "Tag",
    }),
  ),
);

export type DeleteTagsRequest = typeof DeleteTagsRequest.Type;

export const CreateTransitGatewayMeteringPolicyEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMeteringPolicyId: Schema_String,
      PolicyRuleNumber: Schema_Number.check(Schema_isFinite()),
      SourceTransitGatewayAttachmentId: optionalKey(Schema_String),
      SourceTransitGatewayAttachmentType: optionalKey(
        TransitGatewayAttachmentResourceType1,
      ),
      SourceCidrBlock: optionalKey(Schema_String),
      SourcePortRange: optionalKey(Schema_String),
      DestinationTransitGatewayAttachmentId: optionalKey(Schema_String),
      DestinationTransitGatewayAttachmentType: optionalKey(
        TransitGatewayAttachmentResourceType1,
      ),
      DestinationCidrBlock: optionalKey(Schema_String),
      DestinationPortRange: optionalKey(Schema_String),
      Protocol: optionalKey(Schema_String),
      MeteredAccount: TransitGatewayMeteringPayerType1,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateTransitGatewayMeteringPolicyEntryRequest =
  typeof CreateTransitGatewayMeteringPolicyEntryRequest.Type;

export const ModifyVerifiedAccessEndpointPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessEndpointId: Schema_String,
      PolicyEnabled: optionalKey(Schema_Boolean),
      PolicyDocument: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SseSpecification: optionalKey(VerifiedAccessSseSpecificationRequest),
    }),
  );

export type ModifyVerifiedAccessEndpointPolicyRequest =
  typeof ModifyVerifiedAccessEndpointPolicyRequest.Type;

export const ModifyVerifiedAccessGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessGroupId: Schema_String,
      PolicyEnabled: optionalKey(Schema_Boolean),
      PolicyDocument: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SseSpecification: optionalKey(VerifiedAccessSseSpecificationRequest),
    }),
  );

export type ModifyVerifiedAccessGroupPolicyRequest =
  typeof ModifyVerifiedAccessGroupPolicyRequest.Type;

export const CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolId: optionalKey(Schema_String),
      Ipv4CidrBlock: optionalKey(Schema_String),
      Ipv4NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6CidrBlock: optionalKey(Schema_String),
      Ipv6NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      Types: optionalKey(
        Schema_Array(VirtualEdgeNetworkGatewayAllowedAdvertisementType1),
      ),
    }).pipe(
      encodeKeys({
        Types: "Type",
      }),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest =
  typeof CreateVirtualEdgeNetworkGatewayAllowedAdvertisementRequest.Type;

export const ModifyVpcBlockPublicAccessExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ExclusionId: Schema_String,
      InternetGatewayExclusionMode: InternetGatewayExclusionMode1,
    }),
  );

export type ModifyVpcBlockPublicAccessExclusionRequest =
  typeof ModifyVpcBlockPublicAccessExclusionRequest.Type;

export const DeregisterInstanceEventNotificationAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceTagAttribute: DeregisterInstanceTagAttributeRequest,
    }),
  );

export type DeregisterInstanceEventNotificationAttributesRequest =
  typeof DeregisterInstanceEventNotificationAttributesRequest.Type;

export const DescribeAccountAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      AttributeNames: optionalKey(Schema_Array(AccountAttributeName)),
    }).pipe(
      encodeKeys({
        AttributeNames: "AttributeName",
      }),
    ),
  );

export type DescribeAccountAttributesRequest =
  typeof DescribeAccountAttributesRequest.Type;

export const DescribeAddressesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PublicIps: optionalKey(Schema_Array(Schema_String)),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    AllocationIds: optionalKey(Schema_Array(Schema_String)),
  }).pipe(
    encodeKeys({
      PublicIps: "PublicIp",
      Filters: "Filter",
      AllocationIds: "AllocationId",
    }),
  ),
);

export type DescribeAddressesRequest = typeof DescribeAddressesRequest.Type;

export const DescribeApplicationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeApplicationStatusRequest =
  typeof DescribeApplicationStatusRequest.Type;

export const DescribeApplicationStatusCheckAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationStatusCheckIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ApplicationStatusCheckIds: "ApplicationStatusCheckId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeApplicationStatusCheckAssociationsRequest =
  typeof DescribeApplicationStatusCheckAssociationsRequest.Type;

export const DescribeApplicationStatusChecksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationStatusCheckIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      IncludeAll: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ApplicationStatusCheckIds: "ApplicationStatusCheckId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeApplicationStatusChecksRequest =
  typeof DescribeApplicationStatusChecksRequest.Type;

export const DescribeAvailabilityZonesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ZoneNames: optionalKey(Schema_Array(Schema_String)),
      ZoneIds: optionalKey(Schema_Array(Schema_String)),
      AllAvailabilityZones: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        ZoneNames: "ZoneName",
        ZoneIds: "ZoneId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeAvailabilityZonesRequest =
  typeof DescribeAvailabilityZonesRequest.Type;

export const DescribeAwsNetworkPerformanceMetricSubscriptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeAwsNetworkPerformanceMetricSubscriptionsRequest =
  typeof DescribeAwsNetworkPerformanceMetricSubscriptionsRequest.Type;

export const DescribeBundleTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BundleIds: optionalKey(Schema_Array(Schema_String)),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      BundleIds: "BundleId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeBundleTasksRequest = typeof DescribeBundleTasksRequest.Type;

export const DescribeCapacityBlockExtensionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        CapacityReservationIds: "CapacityReservationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityBlockExtensionHistoryRequest =
  typeof DescribeCapacityBlockExtensionHistoryRequest.Type;

export const DescribeCapacityBlockStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityBlockIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        CapacityBlockIds: "CapacityBlockId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityBlockStatusRequest =
  typeof DescribeCapacityBlockStatusRequest.Type;

export const DescribeCapacityBlocksRequest = DescribeCapacityBlockStatusRequest;

export type DescribeCapacityBlocksRequest =
  typeof DescribeCapacityBlocksRequest.Type;

export const DescribeCapacityManagerDataExportsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityManagerDataExportIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        CapacityManagerDataExportIds: "CapacityManagerDataExportId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityManagerDataExportsRequest =
  typeof DescribeCapacityManagerDataExportsRequest.Type;

export const DescribeCapacityReservationCancellationQuotesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationCancellationQuoteIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        CapacityReservationCancellationQuoteIds:
          "CapacityReservationCancellationQuoteId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityReservationCancellationQuotesRequest =
  typeof DescribeCapacityReservationCancellationQuotesRequest.Type;

export const DescribeCapacityReservationDateChangeQuotesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationModificationQuoteIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1000)),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        CapacityReservationModificationQuoteIds:
          "CapacityReservationModificationQuoteId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityReservationDateChangeQuotesRequest =
  typeof DescribeCapacityReservationDateChangeQuotesRequest.Type;

export const DescribeCapacityReservationFleetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationFleetIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        CapacityReservationFleetIds: "CapacityReservationFleetId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityReservationFleetsRequest =
  typeof DescribeCapacityReservationFleetsRequest.Type;

export const DescribeCapacityReservationTopologyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      CapacityReservationIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        CapacityReservationIds: "CapacityReservationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityReservationTopologyRequest =
  typeof DescribeCapacityReservationTopologyRequest.Type;

export const DescribeCapacityReservationsRequest =
  DescribeCapacityBlockExtensionHistoryRequest;

export type DescribeCapacityReservationsRequest =
  typeof DescribeCapacityReservationsRequest.Type;

export const DescribeCarrierGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CarrierGatewayIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        CarrierGatewayIds: "CarrierGatewayId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeCarrierGatewaysRequest =
  typeof DescribeCarrierGatewaysRequest.Type;

export const DescribeClassicLinkInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeClassicLinkInstancesRequest =
  typeof DescribeClassicLinkInstancesRequest.Type;

export const DescribeClientVpnAuthorizationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeClientVpnAuthorizationRulesRequest =
  typeof DescribeClientVpnAuthorizationRulesRequest.Type;

export const DescribeClientVpnConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeClientVpnConnectionsRequest =
  typeof DescribeClientVpnConnectionsRequest.Type;

export const DescribeClientVpnEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ClientVpnEndpointIds: "ClientVpnEndpointId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeClientVpnEndpointsRequest =
  typeof DescribeClientVpnEndpointsRequest.Type;

export const DescribeClientVpnRoutesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type DescribeClientVpnRoutesRequest =
  typeof DescribeClientVpnRoutesRequest.Type;

export const DescribeClientVpnTargetNetworksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      AssociationIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeClientVpnTargetNetworksRequest =
  typeof DescribeClientVpnTargetNetworksRequest.Type;

export const DescribeCoipPoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolIds: optionalKey(Schema_Array(Schema_String)),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      PoolIds: "PoolId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeCoipPoolsRequest = typeof DescribeCoipPoolsRequest.Type;

export const DescribeCustomerGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomerGatewayIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        CustomerGatewayIds: "CustomerGatewayId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeCustomerGatewaysRequest =
  typeof DescribeCustomerGatewaysRequest.Type;

export const DescribeDhcpOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DhcpOptionsIds: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      DhcpOptionsIds: "DhcpOptionsId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeDhcpOptionsRequest = typeof DescribeDhcpOptionsRequest.Type;

export const DescribeEgressOnlyInternetGatewaysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      EgressOnlyInternetGatewayIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        EgressOnlyInternetGatewayIds: "EgressOnlyInternetGatewayId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeEgressOnlyInternetGatewaysRequest =
  typeof DescribeEgressOnlyInternetGatewaysRequest.Type;

export const DescribeElasticGpusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ElasticGpuIds: optionalKey(Schema_Array(Schema_String)),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      ElasticGpuIds: "ElasticGpuId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeElasticGpusRequest = typeof DescribeElasticGpusRequest.Type;

export const DescribeExportImageTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      ExportImageTaskIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        ExportImageTaskIds: "ExportImageTaskId",
      }),
    ),
);

export type DescribeExportImageTasksRequest =
  typeof DescribeExportImageTasksRequest.Type;

export const DescribeExportTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(Filter)),
    ExportTaskIds: optionalKey(Schema_Array(Schema_String)),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      ExportTaskIds: "ExportTaskId",
    }),
  ),
);

export type DescribeExportTasksRequest = typeof DescribeExportTasksRequest.Type;

export const DescribeFastLaunchImagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ImageIds: "ImageId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeFastLaunchImagesRequest =
  typeof DescribeFastLaunchImagesRequest.Type;

export const DescribeFastSnapshotRestoresRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeFastSnapshotRestoresRequest =
  typeof DescribeFastSnapshotRestoresRequest.Type;

export const DescribeFleetInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      FleetId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type DescribeFleetInstancesRequest =
  typeof DescribeFleetInstancesRequest.Type;

export const DescribeFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    NextToken: optionalKey(Schema_String),
    FleetIds: optionalKey(Schema_Array(Schema_String)),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      FleetIds: "FleetId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeFleetsRequest = typeof DescribeFleetsRequest.Type;

export const DescribeFlowLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Filter: optionalKey(Schema_Array(Filter)),
    FlowLogIds: optionalKey(Schema_Array(Schema_String)),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    NextToken: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      FlowLogIds: "FlowLogId",
    }),
  ),
);

export type DescribeFlowLogsRequest = typeof DescribeFlowLogsRequest.Type;

export const DescribeFpgaImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    FpgaImageIds: optionalKey(Schema_Array(Schema_String)),
    Owners: optionalKey(Schema_Array(Schema_String)),
    Filters: optionalKey(Schema_Array(Filter)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }).pipe(
    encodeKeys({
      FpgaImageIds: "FpgaImageId",
      Owners: "Owner",
      Filters: "Filter",
    }),
  ),
);

export type DescribeFpgaImagesRequest = typeof DescribeFpgaImagesRequest.Type;

export const DescribeHostReservationOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filter: optionalKey(Schema_Array(Filter)),
      MaxDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      MinDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      OfferingId: optionalKey(Schema_String),
    }),
  );

export type DescribeHostReservationOfferingsRequest =
  typeof DescribeHostReservationOfferingsRequest.Type;

export const DescribeHostReservationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(Schema_Array(Filter)),
      HostReservationIdSet: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeHostReservationsRequest =
  typeof DescribeHostReservationsRequest.Type;

export const DescribeHostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostIds: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    Filter: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      HostIds: "HostId",
    }),
  ),
);

export type DescribeHostsRequest = typeof DescribeHostsRequest.Type;

export const DescribeIamInstanceProfileAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        AssociationIds: "AssociationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeIamInstanceProfileAssociationsRequest =
  typeof DescribeIamInstanceProfileAssociationsRequest.Type;

export const DescribeImageUsageReportEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(200)),
      ),
      ReportIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(200)),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        ImageIds: "ImageId",
        ReportIds: "ReportId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeImageUsageReportEntriesRequest =
  typeof DescribeImageUsageReportEntriesRequest.Type;

export const DescribeImageUsageReportsRequest =
  DescribeImageUsageReportEntriesRequest;

export type DescribeImageUsageReportsRequest =
  typeof DescribeImageUsageReportsRequest.Type;

export const DescribeImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExecutableUsers: optionalKey(Schema_Array(Schema_String)),
    ImageIds: optionalKey(Schema_Array(Schema_String)),
    Owners: optionalKey(Schema_Array(Schema_String)),
    IncludeDeprecated: optionalKey(Schema_Boolean),
    IncludeDisabled: optionalKey(Schema_Boolean),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    NextToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      ExecutableUsers: "ExecutableBy",
      ImageIds: "ImageId",
      Owners: "Owner",
      Filters: "Filter",
    }),
  ),
);

export type DescribeImagesRequest = typeof DescribeImagesRequest.Type;

export const DescribeImportImageTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      ImportTaskIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        ImportTaskIds: "ImportTaskId",
      }),
    ),
);

export type DescribeImportImageTasksRequest =
  typeof DescribeImportImageTasksRequest.Type;

export const DescribeImportSnapshotTasksRequest =
  DescribeImportImageTasksRequest;

export type DescribeImportSnapshotTasksRequest =
  typeof DescribeImportSnapshotTasksRequest.Type;

export const DescribeInstanceConnectEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      InstanceConnectEndpointIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        InstanceConnectEndpointIds: "InstanceConnectEndpointId",
      }),
    ),
  );

export type DescribeInstanceConnectEndpointsRequest =
  typeof DescribeInstanceConnectEndpointsRequest.Type;

export const DescribeInstanceCreditSpecificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type DescribeInstanceCreditSpecificationsRequest =
  typeof DescribeInstanceCreditSpecificationsRequest.Type;

export const DescribeInstanceEventWindowsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceEventWindowIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        InstanceEventWindowIds: "InstanceEventWindowId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeInstanceEventWindowsRequest =
  typeof DescribeInstanceEventWindowsRequest.Type;

export const DescribeInstanceImageMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type DescribeInstanceImageMetadataRequest =
  typeof DescribeInstanceImageMetadataRequest.Type;

export const DescribeInstanceSqlHaHistoryStatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeInstanceSqlHaHistoryStatesRequest =
  typeof DescribeInstanceSqlHaHistoryStatesRequest.Type;

export const DescribeInstanceSqlHaStatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeInstanceSqlHaStatesRequest =
  typeof DescribeInstanceSqlHaStatesRequest.Type;

export const DescribeInstanceStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      IncludeManagedResources: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      IncludeAllInstances: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeInstanceStatusRequest =
  typeof DescribeInstanceStatusRequest.Type;

export const DescribeInstanceTopologyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstanceIds: optionalKey(Schema_Array(Schema_String)),
      GroupNames: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
        GroupNames: "GroupName",
        Filters: "Filter",
      }),
    ),
);

export type DescribeInstanceTopologyRequest =
  typeof DescribeInstanceTopologyRequest.Type;

export const DescribeInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: optionalKey(Schema_Array(Schema_String)),
    IncludeManagedResources: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeInstancesRequest = typeof DescribeInstancesRequest.Type;

export const DescribeInternetGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      InternetGatewayIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        InternetGatewayIds: "InternetGatewayId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeInternetGatewaysRequest =
  typeof DescribeInternetGatewaysRequest.Type;

export const DescribeIpamExternalResourceVerificationTokensRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      IpamExternalResourceVerificationTokenIds: optionalKey(
        Schema_Array(Schema_String),
      ),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        IpamExternalResourceVerificationTokenIds:
          "IpamExternalResourceVerificationTokenId",
      }),
    ),
  );

export type DescribeIpamExternalResourceVerificationTokensRequest =
  typeof DescribeIpamExternalResourceVerificationTokensRequest.Type;

export const DescribeIpamInternetRegistryAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        IpamInternetRegistryAssociationIds: "IpamInternetRegistryAssociationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeIpamInternetRegistryAssociationsRequest =
  typeof DescribeIpamInternetRegistryAssociationsRequest.Type;

export const DescribeIpamPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      IpamPolicyIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        IpamPolicyIds: "IpamPolicyId",
      }),
    ),
);

export type DescribeIpamPoliciesRequest =
  typeof DescribeIpamPoliciesRequest.Type;

export const DescribeIpamPoolAllocationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolAllocationIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        IpamPoolAllocationIds: "IpamPoolAllocationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeIpamPoolAllocationsRequest =
  typeof DescribeIpamPoolAllocationsRequest.Type;

export const DescribeIpamPoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    IpamPoolIds: optionalKey(Schema_Array(Schema_String)),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      IpamPoolIds: "IpamPoolId",
    }),
  ),
);

export type DescribeIpamPoolsRequest = typeof DescribeIpamPoolsRequest.Type;

export const DescribeIpamPrefixListResolverTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      IpamPrefixListResolverTargetIds: optionalKey(Schema_Array(Schema_String)),
      IpamPrefixListResolverId: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        IpamPrefixListResolverTargetIds: "IpamPrefixListResolverTargetId",
      }),
    ),
  );

export type DescribeIpamPrefixListResolverTargetsRequest =
  typeof DescribeIpamPrefixListResolverTargetsRequest.Type;

export const DescribeIpamPrefixListResolversRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      IpamPrefixListResolverIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        IpamPrefixListResolverIds: "IpamPrefixListResolverId",
      }),
    ),
  );

export type DescribeIpamPrefixListResolversRequest =
  typeof DescribeIpamPrefixListResolversRequest.Type;

export const DescribeIpamResourceDiscoveriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        IpamResourceDiscoveryIds: "IpamResourceDiscoveryId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeIpamResourceDiscoveriesRequest =
  typeof DescribeIpamResourceDiscoveriesRequest.Type;

export const DescribeIpamResourceDiscoveryAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryAssociationIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        IpamResourceDiscoveryAssociationIds:
          "IpamResourceDiscoveryAssociationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeIpamResourceDiscoveryAssociationsRequest =
  typeof DescribeIpamResourceDiscoveryAssociationsRequest.Type;

export const DescribeIpamScopesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    IpamScopeIds: optionalKey(Schema_Array(Schema_String)),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      IpamScopeIds: "IpamScopeId",
    }),
  ),
);

export type DescribeIpamScopesRequest = typeof DescribeIpamScopesRequest.Type;

export const DescribeIpamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    IpamIds: optionalKey(Schema_Array(Schema_String)),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      IpamIds: "IpamId",
    }),
  ),
);

export type DescribeIpamsRequest = typeof DescribeIpamsRequest.Type;

export const DescribeIpv6PoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolIds: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      PoolIds: "PoolId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeIpv6PoolsRequest = typeof DescribeIpv6PoolsRequest.Type;

export const DescribeKeyPairsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyNames: optionalKey(Schema_Array(Schema_String)),
    KeyPairIds: optionalKey(Schema_Array(Schema_String)),
    IncludePublicKey: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      KeyNames: "KeyName",
      KeyPairIds: "KeyPairId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeKeyPairsRequest = typeof DescribeKeyPairsRequest.Type;

export const DescribeLaunchTemplateVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
      Versions: optionalKey(Schema_Array(Schema_String)),
      MinVersion: optionalKey(Schema_String),
      MaxVersion: optionalKey(Schema_String),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      Filters: optionalKey(Schema_Array(Filter)),
      ResolveAlias: optionalKey(Schema_Boolean),
      IncludeManagedResources: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Versions: "LaunchTemplateVersion",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeLaunchTemplateVersionsRequest =
  typeof DescribeLaunchTemplateVersionsRequest.Type;

export const DescribeLaunchTemplatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      LaunchTemplateIds: optionalKey(Schema_Array(Schema_String)),
      LaunchTemplateNames: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      IncludeManagedResources: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        LaunchTemplateIds: "LaunchTemplateId",
        LaunchTemplateNames: "LaunchTemplateName",
        Filters: "Filter",
      }),
    ),
);

export type DescribeLaunchTemplatesRequest =
  typeof DescribeLaunchTemplatesRequest.Type;

export const DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        LocalGatewayRouteTableVirtualInterfaceGroupAssociationIds:
          "LocalGatewayRouteTableVirtualInterfaceGroupAssociationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest =
  typeof DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRequest.Type;

export const DescribeLocalGatewayRouteTableVpcAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableVpcAssociationIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        LocalGatewayRouteTableVpcAssociationIds:
          "LocalGatewayRouteTableVpcAssociationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeLocalGatewayRouteTableVpcAssociationsRequest =
  typeof DescribeLocalGatewayRouteTableVpcAssociationsRequest.Type;

export const DescribeLocalGatewayRouteTablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        LocalGatewayRouteTableIds: "LocalGatewayRouteTableId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeLocalGatewayRouteTablesRequest =
  typeof DescribeLocalGatewayRouteTablesRequest.Type;

export const DescribeLocalGatewayVirtualInterfaceGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayVirtualInterfaceGroupIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        LocalGatewayVirtualInterfaceGroupIds:
          "LocalGatewayVirtualInterfaceGroupId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeLocalGatewayVirtualInterfaceGroupsRequest =
  typeof DescribeLocalGatewayVirtualInterfaceGroupsRequest.Type;

export const DescribeLocalGatewayVirtualInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayVirtualInterfaceIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        LocalGatewayVirtualInterfaceIds: "LocalGatewayVirtualInterfaceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeLocalGatewayVirtualInterfacesRequest =
  typeof DescribeLocalGatewayVirtualInterfacesRequest.Type;

export const DescribeLocalGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocalGatewayIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        LocalGatewayIds: "LocalGatewayId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeLocalGatewaysRequest =
  typeof DescribeLocalGatewaysRequest.Type;

export const DescribeLockedSnapshotsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      SnapshotIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SnapshotIds: "SnapshotId",
      }),
    ),
);

export type DescribeLockedSnapshotsRequest =
  typeof DescribeLockedSnapshotsRequest.Type;

export const DescribeMacHostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(Filter)),
    HostIds: optionalKey(Schema_Array(Schema_String)),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      HostIds: "HostId",
    }),
  ),
);

export type DescribeMacHostsRequest = typeof DescribeMacHostsRequest.Type;

export const DescribeMacModificationTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MacModificationTaskIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        MacModificationTaskIds: "MacModificationTaskId",
      }),
    ),
  );

export type DescribeMacModificationTasksRequest =
  typeof DescribeMacModificationTasksRequest.Type;

export const DescribeManagedPrefixListsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      PrefixListIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        PrefixListIds: "PrefixListId",
      }),
    ),
  );

export type DescribeManagedPrefixListsRequest =
  typeof DescribeManagedPrefixListsRequest.Type;

export const DescribeMetricCategoriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricCategoryIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        MetricCategoryIds: "MetricCategoryId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeMetricCategoriesRequest =
  typeof DescribeMetricCategoriesRequest.Type;

export const DescribeMovingAddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PublicIps: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        PublicIps: "PublicIp",
        Filters: "Filter",
      }),
    ),
);

export type DescribeMovingAddressesRequest =
  typeof DescribeMovingAddressesRequest.Type;

export const DescribeNatGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Filter: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NatGatewayIds: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      NatGatewayIds: "NatGatewayId",
    }),
  ),
);

export type DescribeNatGatewaysRequest = typeof DescribeNatGatewaysRequest.Type;

export const DescribeNetworkAclsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: optionalKey(Schema_Boolean),
    NetworkAclIds: optionalKey(Schema_Array(Schema_String)),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      NetworkAclIds: "NetworkAclId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeNetworkAclsRequest = typeof DescribeNetworkAclsRequest.Type;

export const DescribeNetworkInsightsAccessScopeAnalysesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsAccessScopeAnalysisIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      NetworkInsightsAccessScopeId: optionalKey(Schema_String),
      AnalysisStartTimeBegin: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      AnalysisStartTimeEnd: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        NetworkInsightsAccessScopeAnalysisIds:
          "NetworkInsightsAccessScopeAnalysisId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInsightsAccessScopeAnalysesRequest =
  typeof DescribeNetworkInsightsAccessScopeAnalysesRequest.Type;

export const DescribeNetworkInsightsAccessScopesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsAccessScopeIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        NetworkInsightsAccessScopeIds: "NetworkInsightsAccessScopeId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInsightsAccessScopesRequest =
  typeof DescribeNetworkInsightsAccessScopesRequest.Type;

export const DescribeNetworkInsightsAnalysesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsAnalysisIds: optionalKey(Schema_Array(Schema_String)),
      NetworkInsightsPathId: optionalKey(Schema_String),
      AnalysisStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      AnalysisEndTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        NetworkInsightsAnalysisIds: "NetworkInsightsAnalysisId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInsightsAnalysesRequest =
  typeof DescribeNetworkInsightsAnalysesRequest.Type;

export const DescribeNetworkInsightsPathsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsPathIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        NetworkInsightsPathIds: "NetworkInsightsPathId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInsightsPathsRequest =
  typeof DescribeNetworkInsightsPathsRequest.Type;

export const DescribeNetworkInterfacePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfacePermissionIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        NetworkInterfacePermissionIds: "NetworkInterfacePermissionId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInterfacePermissionsRequest =
  typeof DescribeNetworkInterfacePermissionsRequest.Type;

export const DescribeNetworkInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      IncludeManagedResources: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      NetworkInterfaceIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        NetworkInterfaceIds: "NetworkInterfaceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInterfacesRequest =
  typeof DescribeNetworkInterfacesRequest.Type;

export const DescribeNetworkingFlexCostAllocationPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FcaPolicyIds: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(1000)),
      ),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeNetworkingFlexCostAllocationPoliciesRequest =
  typeof DescribeNetworkingFlexCostAllocationPoliciesRequest.Type;

export const DescribeNetworkingFlexCostAllocationPolicyAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FcaPolicyAssociationIds: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(27),
            isMaxCodePoints(27),
            schemaPattern_2,
          ),
        ).check(isMinLength(1), isMaxLength(1000)),
      ),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeNetworkingFlexCostAllocationPolicyAssociationsRequest =
  typeof DescribeNetworkingFlexCostAllocationPolicyAssociationsRequest.Type;

export const DescribeOutpostLagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutpostLagIds: optionalKey(Schema_Array(Schema_String)),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      OutpostLagIds: "OutpostLagId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeOutpostLagsRequest = typeof DescribeOutpostLagsRequest.Type;

export const DescribePlacementGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      GroupNames: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        GroupIds: "GroupId",
        GroupNames: "GroupName",
        Filters: "Filter",
      }),
    ),
);

export type DescribePlacementGroupsRequest =
  typeof DescribePlacementGroupsRequest.Type;

export const DescribePrefixListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    NextToken: optionalKey(Schema_String),
    PrefixListIds: optionalKey(Schema_Array(Schema_String)),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      PrefixListIds: "PrefixListId",
    }),
  ),
);

export type DescribePrefixListsRequest = typeof DescribePrefixListsRequest.Type;

export const DescribePublicIpv4PoolsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PoolIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        PoolIds: "PoolId",
        Filters: "Filter",
      }),
    ),
);

export type DescribePublicIpv4PoolsRequest =
  typeof DescribePublicIpv4PoolsRequest.Type;

export const DescribeRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionNames: optionalKey(Schema_Array(Schema_String)),
    AllRegions: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      RegionNames: "RegionName",
      Filters: "Filter",
    }),
  ),
);

export type DescribeRegionsRequest = typeof DescribeRegionsRequest.Type;

export const DescribeReplaceRootVolumeTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplaceRootVolumeTaskIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ReplaceRootVolumeTaskIds: "ReplaceRootVolumeTaskId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeReplaceRootVolumeTasksRequest =
  typeof DescribeReplaceRootVolumeTasksRequest.Type;

export const DescribeReservedInstancesListingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstancesId: optionalKey(Schema_String),
      ReservedInstancesListingId: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeReservedInstancesListingsRequest =
  typeof DescribeReservedInstancesListingsRequest.Type;

export const DescribeReservedInstancesModificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstancesModificationIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        ReservedInstancesModificationIds: "ReservedInstancesModificationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeReservedInstancesModificationsRequest =
  typeof DescribeReservedInstancesModificationsRequest.Type;

export const DescribeRouteServerEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RouteServerEndpointIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        RouteServerEndpointIds: "RouteServerEndpointId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeRouteServerEndpointsRequest =
  typeof DescribeRouteServerEndpointsRequest.Type;

export const DescribeRouteServerPeersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RouteServerPeerIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        RouteServerPeerIds: "RouteServerPeerId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeRouteServerPeersRequest =
  typeof DescribeRouteServerPeersRequest.Type;

export const DescribeRouteServersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RouteServerIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        RouteServerIds: "RouteServerId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeRouteServersRequest =
  typeof DescribeRouteServersRequest.Type;

export const DescribeRouteTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    DryRun: optionalKey(Schema_Boolean),
    RouteTableIds: optionalKey(Schema_Array(Schema_String)),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      RouteTableIds: "RouteTableId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeRouteTablesRequest = typeof DescribeRouteTablesRequest.Type;

export const DescribeSecondaryInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      SecondaryInterfaceIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SecondaryInterfaceIds: "SecondaryInterfaceId",
      }),
    ),
  );

export type DescribeSecondaryInterfacesRequest =
  typeof DescribeSecondaryInterfacesRequest.Type;

export const DescribeSecondaryNetworkAclAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      SecondaryNetworkAclAssociationIds: optionalKey(
        Schema_Array(Schema_String),
      ),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SecondaryNetworkAclAssociationIds: "SecondaryNetworkAclAssociationId",
      }),
    ),
  );

export type DescribeSecondaryNetworkAclAssociationsRequest =
  typeof DescribeSecondaryNetworkAclAssociationsRequest.Type;

export const DescribeSecondaryNetworkAclEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeSecondaryNetworkAclEntriesRequest =
  typeof DescribeSecondaryNetworkAclEntriesRequest.Type;

export const DescribeSecondaryNetworkAclsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      SecondaryNetworkAclIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SecondaryNetworkAclIds: "SecondaryNetworkAclId",
      }),
    ),
  );

export type DescribeSecondaryNetworkAclsRequest =
  typeof DescribeSecondaryNetworkAclsRequest.Type;

export const DescribeSecondaryNetworksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      SecondaryNetworkIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SecondaryNetworkIds: "SecondaryNetworkId",
      }),
    ),
  );

export type DescribeSecondaryNetworksRequest =
  typeof DescribeSecondaryNetworksRequest.Type;

export const DescribeSecondarySubnetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      SecondarySubnetIds: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SecondarySubnetIds: "SecondarySubnetId",
      }),
    ),
);

export type DescribeSecondarySubnetsRequest =
  typeof DescribeSecondarySubnetsRequest.Type;

export const DescribeSecurityGroupRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      SecurityGroupRuleIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SecurityGroupRuleIds: "SecurityGroupRuleId",
      }),
    ),
  );

export type DescribeSecurityGroupRulesRequest =
  typeof DescribeSecurityGroupRulesRequest.Type;

export const DescribeSecurityGroupVpcAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeSecurityGroupVpcAssociationsRequest =
  typeof DescribeSecurityGroupVpcAssociationsRequest.Type;

export const DescribeSecurityGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupIds: optionalKey(Schema_Array(Schema_String)),
      GroupNames: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        GroupIds: "GroupId",
        GroupNames: "GroupName",
        Filters: "Filter",
      }),
    ),
);

export type DescribeSecurityGroupsRequest =
  typeof DescribeSecurityGroupsRequest.Type;

export const DescribeServiceLinkVirtualInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServiceLinkVirtualInterfaceIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ServiceLinkVirtualInterfaceIds: "ServiceLinkVirtualInterfaceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeServiceLinkVirtualInterfacesRequest =
  typeof DescribeServiceLinkVirtualInterfacesRequest.Type;

export const DescribeSnapshotTierStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeSnapshotTierStatusRequest =
  typeof DescribeSnapshotTierStatusRequest.Type;

export const DescribeSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    NextToken: optionalKey(Schema_String),
    OwnerIds: optionalKey(Schema_Array(Schema_String)),
    RestorableByUserIds: optionalKey(Schema_Array(Schema_String)),
    SnapshotIds: optionalKey(Schema_Array(Schema_String)),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
  }).pipe(
    encodeKeys({
      OwnerIds: "Owner",
      RestorableByUserIds: "RestorableBy",
      SnapshotIds: "SnapshotId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeSnapshotsRequest = typeof DescribeSnapshotsRequest.Type;

export const DescribeSpotInstanceRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      DryRun: optionalKey(Schema_Boolean),
      SpotInstanceRequestIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        SpotInstanceRequestIds: "SpotInstanceRequestId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeSpotInstanceRequestsRequest =
  typeof DescribeSpotInstanceRequestsRequest.Type;

export const DescribeStoreImageTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        ImageIds: "ImageId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeStoreImageTasksRequest =
  typeof DescribeStoreImageTasksRequest.Type;

export const DescribeSubnetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(Filter)),
    SubnetIds: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      SubnetIds: "SubnetId",
    }),
  ),
);

export type DescribeSubnetsRequest = typeof DescribeSubnetsRequest.Type;

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    NextToken: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
    }),
  ),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const DescribeTrafficMirrorFilterRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorFilterRuleIds: optionalKey(Schema_Array(Schema_String)),
      TrafficMirrorFilterId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TrafficMirrorFilterRuleIds: "TrafficMirrorFilterRuleId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTrafficMirrorFilterRulesRequest =
  typeof DescribeTrafficMirrorFilterRulesRequest.Type;

export const DescribeTrafficMirrorFiltersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorFilterIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TrafficMirrorFilterIds: "TrafficMirrorFilterId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTrafficMirrorFiltersRequest =
  typeof DescribeTrafficMirrorFiltersRequest.Type;

export const DescribeTrafficMirrorSessionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorSessionIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TrafficMirrorSessionIds: "TrafficMirrorSessionId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTrafficMirrorSessionsRequest =
  typeof DescribeTrafficMirrorSessionsRequest.Type;

export const DescribeTrafficMirrorTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorTargetIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TrafficMirrorTargetIds: "TrafficMirrorTargetId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTrafficMirrorTargetsRequest =
  typeof DescribeTrafficMirrorTargetsRequest.Type;

export const DescribeTransitGatewayAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayAttachmentsRequest =
  typeof DescribeTransitGatewayAttachmentsRequest.Type;

export const DescribeTransitGatewayConnectPeersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayConnectPeerIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayConnectPeersRequest =
  typeof DescribeTransitGatewayConnectPeersRequest.Type;

export const DescribeTransitGatewayConnectsRequest =
  DescribeTransitGatewayAttachmentsRequest;

export type DescribeTransitGatewayConnectsRequest =
  typeof DescribeTransitGatewayConnectsRequest.Type;

export const DescribeTransitGatewayMeteringPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMeteringPolicyIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayMeteringPoliciesRequest =
  typeof DescribeTransitGatewayMeteringPoliciesRequest.Type;

export const DescribeTransitGatewayMulticastDomainsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMulticastDomainIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayMulticastDomainsRequest =
  typeof DescribeTransitGatewayMulticastDomainsRequest.Type;

export const DescribeTransitGatewayNetworkFunctionAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TransitGatewayAttachmentIds: "TransitGatewayAttachmentId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayNetworkFunctionAttachmentsRequest =
  typeof DescribeTransitGatewayNetworkFunctionAttachmentsRequest.Type;

export const DescribeTransitGatewayPeeringAttachmentsRequest =
  DescribeTransitGatewayAttachmentsRequest;

export type DescribeTransitGatewayPeeringAttachmentsRequest =
  typeof DescribeTransitGatewayPeeringAttachmentsRequest.Type;

export const DescribeTransitGatewayPolicyTablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayPolicyTableIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayPolicyTablesRequest =
  typeof DescribeTransitGatewayPolicyTablesRequest.Type;

export const DescribeTransitGatewayRouteTableAnnouncementsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableAnnouncementIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayRouteTableAnnouncementsRequest =
  typeof DescribeTransitGatewayRouteTableAnnouncementsRequest.Type;

export const DescribeTransitGatewayRouteTablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayRouteTablesRequest =
  typeof DescribeTransitGatewayRouteTablesRequest.Type;

export const DescribeTransitGatewayVpcAttachmentsRequest =
  DescribeTransitGatewayAttachmentsRequest;

export type DescribeTransitGatewayVpcAttachmentsRequest =
  typeof DescribeTransitGatewayVpcAttachmentsRequest.Type;

export const DescribeTransitGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TransitGatewayIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type DescribeTransitGatewaysRequest =
  typeof DescribeTransitGatewaysRequest.Type;

export const DescribeTrunkInterfaceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        AssociationIds: "AssociationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTrunkInterfaceAssociationsRequest =
  typeof DescribeTrunkInterfaceAssociationsRequest.Type;

export const DescribeVerifiedAccessEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessEndpointIds: optionalKey(Schema_Array(Schema_String)),
      VerifiedAccessInstanceId: optionalKey(Schema_String),
      VerifiedAccessGroupId: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        VerifiedAccessEndpointIds: "VerifiedAccessEndpointId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVerifiedAccessEndpointsRequest =
  typeof DescribeVerifiedAccessEndpointsRequest.Type;

export const DescribeVerifiedAccessGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessGroupIds: optionalKey(Schema_Array(Schema_String)),
      VerifiedAccessInstanceId: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        VerifiedAccessGroupIds: "VerifiedAccessGroupId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVerifiedAccessGroupsRequest =
  typeof DescribeVerifiedAccessGroupsRequest.Type;

export const DescribeVerifiedAccessInstanceLoggingConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        VerifiedAccessInstanceIds: "VerifiedAccessInstanceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVerifiedAccessInstanceLoggingConfigurationsRequest =
  typeof DescribeVerifiedAccessInstanceLoggingConfigurationsRequest.Type;

export const DescribeVerifiedAccessInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        VerifiedAccessInstanceIds: "VerifiedAccessInstanceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVerifiedAccessInstancesRequest =
  typeof DescribeVerifiedAccessInstancesRequest.Type;

export const DescribeVerifiedAccessTrustProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessTrustProviderIds: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        VerifiedAccessTrustProviderIds: "VerifiedAccessTrustProviderId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVerifiedAccessTrustProvidersRequest =
  typeof DescribeVerifiedAccessTrustProvidersRequest.Type;

export const DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest =
  DescribeSecondaryNetworkAclEntriesRequest;

export type DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest =
  typeof DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayRouteTableAssociationIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        VirtualEdgeNetworkGatewayRouteTableAssociationIds:
          "VirtualEdgeNetworkGatewayRouteTableAssociationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest =
  DescribeVirtualEdgeNetworkGatewayRouteTableFibRequest;

export type DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTableRibRequest.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayRouteTableIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        VirtualEdgeNetworkGatewayRouteTableIds:
          "VirtualEdgeNetworkGatewayRouteTableId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRouteTablesRequest =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTablesRequest.Type;

export const DescribeVirtualEdgeNetworkGatewayRoutesRequest =
  DescribeSecondaryNetworkAclEntriesRequest;

export type DescribeVirtualEdgeNetworkGatewayRoutesRequest =
  typeof DescribeVirtualEdgeNetworkGatewayRoutesRequest.Type;

export const DescribeVirtualEdgeNetworkGatewaysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        VirtualEdgeNetworkGatewayIds: "VirtualEdgeNetworkGatewayId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewaysRequest =
  typeof DescribeVirtualEdgeNetworkGatewaysRequest.Type;

export const DescribeVirtualEdgeNetworkRouteServerPeersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkRouteServerPeerIds: optionalKey(
        Schema_Array(Schema_String),
      ),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        VirtualEdgeNetworkRouteServerPeerIds:
          "VirtualEdgeNetworkRouteServerPeerId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVirtualEdgeNetworkRouteServerPeersRequest =
  typeof DescribeVirtualEdgeNetworkRouteServerPeersRequest.Type;

export const DescribeVolumeStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      VolumeIds: optionalKey(Schema_Array(Schema_String)),
      IncludeManagedResources: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        VolumeIds: "VolumeId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeVolumeStatusRequest =
  typeof DescribeVolumeStatusRequest.Type;

export const DescribeVolumesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeIds: optionalKey(Schema_Array(Schema_String)),
    IncludeManagedResources: optionalKey(Schema_Boolean),
    DryRun: optionalKey(Schema_Boolean),
    Filters: optionalKey(Schema_Array(Filter)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).pipe(
    encodeKeys({
      VolumeIds: "VolumeId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeVolumesRequest = typeof DescribeVolumesRequest.Type;

export const DescribeVolumesModificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VolumeIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      IncludeManagedResources: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        VolumeIds: "VolumeId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVolumesModificationsRequest =
  typeof DescribeVolumesModificationsRequest.Type;

export const DescribeVpcBlockPublicAccessExclusionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      ExclusionIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        ExclusionIds: "ExclusionId",
      }),
    ),
  );

export type DescribeVpcBlockPublicAccessExclusionsRequest =
  typeof DescribeVpcBlockPublicAccessExclusionsRequest.Type;

export const DescribeVpcClassicLinkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        VpcIds: "VpcId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeVpcClassicLinkRequest =
  typeof DescribeVpcClassicLinkRequest.Type;

export const DescribeVpcEncryptionControlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      VpcEncryptionControlIds: optionalKey(Schema_Array(Schema_String)),
      VpcIds: optionalKey(Schema_Array(Schema_String)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        VpcEncryptionControlIds: "VpcEncryptionControlId",
        VpcIds: "VpcId",
      }),
    ),
  );

export type DescribeVpcEncryptionControlsRequest =
  typeof DescribeVpcEncryptionControlsRequest.Type;

export const DescribeVpcEndpointAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcEndpointIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        VpcEndpointIds: "VpcEndpointId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVpcEndpointAssociationsRequest =
  typeof DescribeVpcEndpointAssociationsRequest.Type;

export const DescribeVpcEndpointConnectionNotificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ConnectionNotificationId: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVpcEndpointConnectionNotificationsRequest =
  typeof DescribeVpcEndpointConnectionNotificationsRequest.Type;

export const DescribeVpcEndpointConnectionsRequest = DescribeTagsRequest;

export type DescribeVpcEndpointConnectionsRequest =
  typeof DescribeVpcEndpointConnectionsRequest.Type;

export const DescribeVpcEndpointServiceConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        ServiceIds: "ServiceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVpcEndpointServiceConfigurationsRequest =
  typeof DescribeVpcEndpointServiceConfigurationsRequest.Type;

export const DescribeVpcEndpointServicePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVpcEndpointServicePermissionsRequest =
  typeof DescribeVpcEndpointServicePermissionsRequest.Type;

export const DescribeVpcEndpointServicesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceNames: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      ServiceRegions: optionalKey(Schema_Array(Schema_String)),
    }).pipe(
      encodeKeys({
        ServiceNames: "ServiceName",
        Filters: "Filter",
        ServiceRegions: "ServiceRegion",
      }),
    ),
  );

export type DescribeVpcEndpointServicesRequest =
  typeof DescribeVpcEndpointServicesRequest.Type;

export const DescribeVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcEndpointIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        VpcEndpointIds: "VpcEndpointId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeVpcEndpointsRequest =
  typeof DescribeVpcEndpointsRequest.Type;

export const DescribeVpcPeeringConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      VpcPeeringConnectionIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        VpcPeeringConnectionIds: "VpcPeeringConnectionId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVpcPeeringConnectionsRequest =
  typeof DescribeVpcPeeringConnectionsRequest.Type;

export const DescribeVpcsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(Filter)),
    VpcIds: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      VpcIds: "VpcId",
    }),
  ),
);

export type DescribeVpcsRequest = typeof DescribeVpcsRequest.Type;

export const DescribeVpnConcentratorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpnConcentratorIds: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(200).annotate({
            expected: "a value greater than or equal to 200",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        VpnConcentratorIds: "VpnConcentratorId",
        Filters: "Filter",
      }),
    ),
);

export type DescribeVpnConcentratorsRequest =
  typeof DescribeVpnConcentratorsRequest.Type;

export const DescribeVpnConnectionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      VpnConnectionIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        VpnConnectionIds: "VpnConnectionId",
      }),
    ),
);

export type DescribeVpnConnectionsRequest =
  typeof DescribeVpnConnectionsRequest.Type;

export const DescribeVpnGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(Filter)),
    VpnGatewayIds: optionalKey(Schema_Array(Schema_String)),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      VpnGatewayIds: "VpnGatewayId",
    }),
  ),
);

export type DescribeVpnGatewaysRequest = typeof DescribeVpnGatewaysRequest.Type;

export const ExportTransitGatewayRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      S3Bucket: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type ExportTransitGatewayRoutesRequest =
  typeof ExportTransitGatewayRoutesRequest.Type;

export const GetCoipPoolUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolId: Schema_String,
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
    }),
  ),
);

export type GetCoipPoolUsageRequest = typeof GetCoipPoolUsageRequest.Type;

export const GetIpamDiscoveredAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryId: Schema_String,
      DiscoveryRegion: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamDiscoveredAccountsRequest =
  typeof GetIpamDiscoveredAccountsRequest.Type;

export const GetIpamDiscoveredPublicAddressesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryId: Schema_String,
      AddressRegion: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamDiscoveredPublicAddressesRequest =
  typeof GetIpamDiscoveredPublicAddressesRequest.Type;

export const GetIpamDiscoveredResourceCidrsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryId: Schema_String,
      ResourceRegion: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamDiscoveredResourceCidrsRequest =
  typeof GetIpamDiscoveredResourceCidrsRequest.Type;

export const GetIpamDiscoveredRoutesRequest =
  GetIpamDiscoveredResourceCidrsRequest;

export type GetIpamDiscoveredRoutesRequest =
  typeof GetIpamDiscoveredRoutesRequest.Type;

export const GetIpamInternetRegistryAssociationAsnsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamInternetRegistryAssociationAsnsRequest =
  typeof GetIpamInternetRegistryAssociationAsnsRequest.Type;

export const GetIpamInternetRegistryAssociationCidrsRequest =
  GetIpamInternetRegistryAssociationAsnsRequest;

export type GetIpamInternetRegistryAssociationCidrsRequest =
  typeof GetIpamInternetRegistryAssociationCidrsRequest.Type;

export const GetIpamPolicyOrganizationTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      IpamPolicyId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamPolicyOrganizationTargetsRequest =
  typeof GetIpamPolicyOrganizationTargetsRequest.Type;

export const GetIpamPoolAllocationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolId: Schema_String,
      IpamPoolAllocationId: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type GetIpamPoolAllocationsRequest =
  typeof GetIpamPoolAllocationsRequest.Type;

export const GetIpamPoolCidrsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamPoolId: Schema_String,
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
    }),
  ),
);

export type GetIpamPoolCidrsRequest = typeof GetIpamPoolCidrsRequest.Type;

export const GetIpamPrefixListResolverRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamPrefixListResolverRulesRequest =
  typeof GetIpamPrefixListResolverRulesRequest.Type;

export const GetIpamPrefixListResolverVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverId: Schema_String,
      IpamPrefixListResolverVersions: optionalKey(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        IpamPrefixListResolverVersions: "IpamPrefixListResolverVersion",
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamPrefixListResolverVersionsRequest =
  typeof GetIpamPrefixListResolverVersionsRequest.Type;

export const GetIpamRouteProtectionFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamRouteProtectionFindingsRequest =
  typeof GetIpamRouteProtectionFindingsRequest.Type;

export const GetRouteServerRoutingDatabaseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RouteServerId: Schema_String,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetRouteServerRoutingDatabaseRequest =
  typeof GetRouteServerRoutingDatabaseRequest.Type;

export const GetSecurityGroupsForVpcRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcId: Schema_String,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type GetSecurityGroupsForVpcRequest =
  typeof GetSecurityGroupsForVpcRequest.Type;

export const GetSubnetCidrReservationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      SubnetId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetSubnetCidrReservationsRequest =
  typeof GetSubnetCidrReservationsRequest.Type;

export const GetTransitGatewayAttachmentPropagationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetTransitGatewayAttachmentPropagationsRequest =
  typeof GetTransitGatewayAttachmentPropagationsRequest.Type;

export const GetTransitGatewayMeteringPolicyEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMeteringPolicyId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetTransitGatewayMeteringPolicyEntriesRequest =
  typeof GetTransitGatewayMeteringPolicyEntriesRequest.Type;

export const GetTransitGatewayMulticastDomainAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayMulticastDomainId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetTransitGatewayMulticastDomainAssociationsRequest =
  typeof GetTransitGatewayMulticastDomainAssociationsRequest.Type;

export const GetTransitGatewayPolicyTableAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayPolicyTableId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetTransitGatewayPolicyTableAssociationsRequest =
  typeof GetTransitGatewayPolicyTableAssociationsRequest.Type;

export const GetTransitGatewayPolicyTableEntriesRequest =
  GetTransitGatewayPolicyTableAssociationsRequest;

export type GetTransitGatewayPolicyTableEntriesRequest =
  typeof GetTransitGatewayPolicyTableEntriesRequest.Type;

export const GetTransitGatewayPrefixListReferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetTransitGatewayPrefixListReferencesRequest =
  typeof GetTransitGatewayPrefixListReferencesRequest.Type;

export const GetTransitGatewayRouteTableAssociationsRequest =
  GetTransitGatewayPrefixListReferencesRequest;

export type GetTransitGatewayRouteTableAssociationsRequest =
  typeof GetTransitGatewayRouteTableAssociationsRequest.Type;

export const GetTransitGatewayRouteTablePropagationsRequest =
  GetTransitGatewayPrefixListReferencesRequest;

export type GetTransitGatewayRouteTablePropagationsRequest =
  typeof GetTransitGatewayRouteTablePropagationsRequest.Type;

export const SearchLocalGatewayRoutesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LocalGatewayRouteTableId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type SearchLocalGatewayRoutesRequest =
  typeof SearchLocalGatewayRoutesRequest.Type;

export const SearchTransitGatewayMulticastGroupsRequest =
  GetTransitGatewayMulticastDomainAssociationsRequest;

export type SearchTransitGatewayMulticastGroupsRequest =
  typeof SearchTransitGatewayMulticastGroupsRequest.Type;

export const SearchTransitGatewayRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      Filters: Schema_Array(Filter),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type SearchTransitGatewayRoutesRequest =
  typeof SearchTransitGatewayRoutesRequest.Type;

export const DescribeAddressesAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllocationIds: optionalKey(Schema_Array(Schema_String)),
      Attribute: optionalKey(AddressAttributeName),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AllocationIds: "AllocationId",
      }),
    ),
  );

export type DescribeAddressesAttributeRequest =
  typeof DescribeAddressesAttributeRequest.Type;

export const ResetAddressAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AllocationId: Schema_String,
      Attribute: AddressAttributeName,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type ResetAddressAttributeRequest =
  typeof ResetAddressAttributeRequest.Type;

export const DescribeCapacityBlockOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceType: optionalKey(Schema_String),
      InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      StartDateRange: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndDateRange: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CapacityDurationHours: Schema_Number.check(Schema_isFinite()),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      UltraserverType: optionalKey(Schema_String),
      UltraserverCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      AllAvailabilityZones: optionalKey(Schema_Boolean),
      InstanceTypePreferences: optionalKey(
        Schema_Array(CapacityBlockInstanceTypePreference).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    }).pipe(
      encodeKeys({
        InstanceTypePreferences: "InstanceTypePreference",
      }),
    ),
  );

export type DescribeCapacityBlockOfferingsRequest =
  typeof DescribeCapacityBlockOfferingsRequest.Type;

export const DescribeCapacityReservationBillingRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationIds: optionalKey(Schema_Array(Schema_String)),
      Role: CallerRole,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      Filters: optionalKey(Schema_Array(Filter)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        CapacityReservationIds: "CapacityReservationId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeCapacityReservationBillingRequestsRequest =
  typeof DescribeCapacityReservationBillingRequestsRequest.Type;

export const DescribeFleetHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      EventType: optionalKey(FleetEventType1),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      FleetId: Schema_String,
      StartTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type DescribeFleetHistoryRequest =
  typeof DescribeFleetHistoryRequest.Type;

export const DescribeFpgaImageAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      FpgaImageId: Schema_String,
      Attribute: FpgaImageAttributeName,
    }),
  );

export type DescribeFpgaImageAttributeRequest =
  typeof DescribeFpgaImageAttributeRequest.Type;

export const DescribeImageAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attribute: ImageAttributeName,
      ImageId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DescribeImageAttributeRequest =
  typeof DescribeImageAttributeRequest.Type;

export const DescribeInstanceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      Attribute: InstanceAttributeName,
    }),
  );

export type DescribeInstanceAttributeRequest =
  typeof DescribeInstanceAttributeRequest.Type;

export const ResetInstanceAttributeRequest = DescribeInstanceAttributeRequest;

export type ResetInstanceAttributeRequest =
  typeof ResetInstanceAttributeRequest.Type;

export const DescribeInstanceTypeOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      LocationType: optionalKey(LocationType1),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeInstanceTypeOfferingsRequest =
  typeof DescribeInstanceTypeOfferingsRequest.Type;

export const DescribeInstanceTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceTypes: optionalKey(
        Schema_Array(InstanceType1).check(isMinLength(0), isMaxLength(100)),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      IncludeUnsupportedInRegion: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceTypes: "InstanceType",
        Filters: "Filter",
      }),
    ),
);

export type DescribeInstanceTypesRequest =
  typeof DescribeInstanceTypesRequest.Type;

export const DescribeSpotPriceHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AvailabilityZoneId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      InstanceTypes: optionalKey(Schema_Array(InstanceType1)),
      ProductDescriptions: optionalKey(Schema_Array(Schema_String)),
      Filters: optionalKey(Schema_Array(Filter)),
      AvailabilityZone: optionalKey(Schema_String),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        InstanceTypes: "InstanceType",
        ProductDescriptions: "ProductDescription",
        Filters: "Filter",
      }),
    ),
);

export type DescribeSpotPriceHistoryRequest =
  typeof DescribeSpotPriceHistoryRequest.Type;

export const DescribeNetworkInterfaceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      NetworkInterfaceId: Schema_String,
      Attribute: optionalKey(NetworkInterfaceAttribute),
    }),
  );

export type DescribeNetworkInterfaceAttributeRequest =
  typeof DescribeNetworkInterfaceAttributeRequest.Type;

export const DescribeReservedInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OfferingClass: optionalKey(OfferingClassType1),
      ReservedInstancesIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      OfferingType: optionalKey(OfferingTypeValues1),
    }).pipe(
      encodeKeys({
        ReservedInstancesIds: "ReservedInstancesId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeReservedInstancesRequest =
  typeof DescribeReservedInstancesRequest.Type;

export const DescribeReservedInstancesOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AvailabilityZone: optionalKey(Schema_String),
      IncludeMarketplace: optionalKey(Schema_Boolean),
      InstanceType: optionalKey(InstanceType1),
      MaxDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxInstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      MinDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
      OfferingClass: optionalKey(OfferingClassType1),
      ProductDescription: optionalKey(RIProductDescription1),
      ReservedInstancesOfferingIds: optionalKey(Schema_Array(Schema_String)),
      AvailabilityZoneId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      InstanceTenancy: optionalKey(Tenancy1),
      OfferingType: optionalKey(OfferingTypeValues1),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).pipe(
      encodeKeys({
        ReservedInstancesOfferingIds: "ReservedInstancesOfferingId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeReservedInstancesOfferingsRequest =
  typeof DescribeReservedInstancesOfferingsRequest.Type;

export const DescribeScheduledInstanceAvailabilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      FirstSlotStartTimeRange: SlotDateTimeRangeRequest,
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      MaxSlotDurationInHours: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MinSlotDurationInHours: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      NextToken: optionalKey(Schema_String),
      Recurrence: ScheduledInstanceRecurrenceRequest,
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeScheduledInstanceAvailabilityRequest =
  typeof DescribeScheduledInstanceAvailabilityRequest.Type;

export const DescribeScheduledInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      ScheduledInstanceIds: optionalKey(Schema_Array(Schema_String)),
      SlotStartTimeRange: optionalKey(SlotStartTimeRangeRequest),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        ScheduledInstanceIds: "ScheduledInstanceId",
      }),
    ),
  );

export type DescribeScheduledInstancesRequest =
  typeof DescribeScheduledInstancesRequest.Type;

export const DescribeSnapshotAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Attribute: SnapshotAttributeName,
      SnapshotId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeSnapshotAttributeRequest =
  typeof DescribeSnapshotAttributeRequest.Type;

export const ResetSnapshotAttributeRequest = DescribeSnapshotAttributeRequest;

export type ResetSnapshotAttributeRequest =
  typeof ResetSnapshotAttributeRequest.Type;

export const DescribeSpotFleetRequestHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      SpotFleetRequestId: Schema_String,
      EventType: optionalKey(EventType1),
      StartTime: Schema_String.annotate({ format: "date-time" }),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
  );

export type DescribeSpotFleetRequestHistoryRequest =
  typeof DescribeSpotFleetRequestHistoryRequest.Type;

export const DescribeVolumeAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attribute: VolumeAttributeName,
      VolumeId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DescribeVolumeAttributeRequest =
  typeof DescribeVolumeAttributeRequest.Type;

export const DescribeVpcAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attribute: VpcAttributeName,
      VpcId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type DescribeVpcAttributeRequest =
  typeof DescribeVpcAttributeRequest.Type;

export const DisableAwsNetworkPerformanceMetricSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Source: optionalKey(Schema_String),
      Destination: optionalKey(Schema_String),
      Metric: optionalKey(MetricType1),
      Statistic: optionalKey(StatisticType1),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DisableAwsNetworkPerformanceMetricSubscriptionRequest =
  typeof DisableAwsNetworkPerformanceMetricSubscriptionRequest.Type;

export const EnableAwsNetworkPerformanceMetricSubscriptionRequest =
  DisableAwsNetworkPerformanceMetricSubscriptionRequest;

export type EnableAwsNetworkPerformanceMetricSubscriptionRequest =
  typeof EnableAwsNetworkPerformanceMetricSubscriptionRequest.Type;

export const DisableAwsOrganizationsFeatureRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Feature: AwsOrganizationsFeature1,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DisableAwsOrganizationsFeatureRequest =
  typeof DisableAwsOrganizationsFeatureRequest.Type;

export const EnableAwsOrganizationsFeatureRequest =
  DisableAwsOrganizationsFeatureRequest;

export type EnableAwsOrganizationsFeatureRequest =
  typeof EnableAwsOrganizationsFeatureRequest.Type;

export const EnableAwsOrganizationsManagementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Features: optionalKey(Schema_Array(AwsOrganizationsFeature1)),
    }).pipe(
      encodeKeys({
        Features: "Feature",
      }),
    ),
  );

export type EnableAwsOrganizationsManagementRequest =
  typeof EnableAwsOrganizationsManagementRequest.Type;

export const GetAwsOrganizationsFeatureStateRequest =
  DisableAwsOrganizationsFeatureRequest;

export type GetAwsOrganizationsFeatureStateRequest =
  typeof GetAwsOrganizationsFeatureStateRequest.Type;

export const EnableAllowedImagesSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllowedImagesSettingsState: AllowedImagesSettingsEnabledState1,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type EnableAllowedImagesSettingsRequest =
  typeof EnableAllowedImagesSettingsRequest.Type;

export const EnableFastLaunchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageId: Schema_String,
    ResourceType: optionalKey(Schema_String),
    SnapshotConfiguration: optionalKey(FastLaunchSnapshotConfigurationRequest),
    LaunchTemplate: optionalKey(FastLaunchLaunchTemplateSpecificationRequest),
    MaxParallelLaunches: optionalKey(Schema_Number.check(Schema_isFinite())),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type EnableFastLaunchRequest = typeof EnableFastLaunchRequest.Type;

export const EnableImageBlockPublicAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageBlockPublicAccessState: ImageBlockPublicAccessEnabledState1,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type EnableImageBlockPublicAccessRequest =
  typeof EnableImageBlockPublicAccessRequest.Type;

export const EnableSnapshotBlockPublicAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      State: SnapshotBlockPublicAccessState1,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type EnableSnapshotBlockPublicAccessRequest =
  typeof EnableSnapshotBlockPublicAccessRequest.Type;

export const GetDefaultCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceFamily: UnlimitedSupportedInstanceFamily1,
    }),
  );

export type GetDefaultCreditSpecificationRequest =
  typeof GetDefaultCreditSpecificationRequest.Type;

export const ModifyDefaultCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceFamily: UnlimitedSupportedInstanceFamily1,
      CpuCredits: Schema_String,
    }),
  );

export type ModifyDefaultCreditSpecificationRequest =
  typeof ModifyDefaultCreditSpecificationRequest.Type;

export const GetInstanceTpmEkPubRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String,
    KeyType: EkPubKeyType1,
    KeyFormat: EkPubKeyFormat1,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GetInstanceTpmEkPubRequest = typeof GetInstanceTpmEkPubRequest.Type;

export const GetIpamPolicyAllocationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPolicyId: Schema_String,
      Filters: optionalKey(Schema_Array(Filter)),
      Locale: optionalKey(Schema_String),
      ResourceType: optionalKey(IpamPolicyResourceType1),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type GetIpamPolicyAllocationRulesRequest =
  typeof GetIpamPolicyAllocationRulesRequest.Type;

export const GetIpamResourceCidrsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      IpamScopeId: Schema_String,
      IpamPoolId: optionalKey(Schema_String),
      ResourceId: optionalKey(Schema_String),
      ResourceType: optionalKey(IpamResourceType1),
      ResourceTag: optionalKey(RequestIpamResourceTag),
      ResourceOwner: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type GetIpamResourceCidrsRequest =
  typeof GetIpamResourceCidrsRequest.Type;

export const GetIpamRoutingPolicyRegistrationDeltasRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamInternetRegistryAssociationId: Schema_String,
      DeltaId: optionalKey(Schema_String),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ChronologicalOrder: optionalKey(ChronologicalOrder),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetIpamRoutingPolicyRegistrationDeltasRequest =
  typeof GetIpamRoutingPolicyRegistrationDeltasRequest.Type;

export const LockSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
    LockMode: LockMode,
    CoolOffPeriod: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(72).annotate({
          expected: "a value less than or equal to 72",
        }),
      ),
    ),
    LockDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    ExpirationDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type LockSnapshotRequest = typeof LockSnapshotRequest.Type;

export const ModifyAccountVpcEncryptionControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Mode: optionalKey(AccountVpcEncryptionControlMode1),
      InternetGateway: optionalKey(VpcEncryptionControlExclusionStateInput),
      EgressOnlyInternetGateway: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      NatGateway: optionalKey(VpcEncryptionControlExclusionStateInput),
      VirtualPrivateGateway: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VpcPeering: optionalKey(VpcEncryptionControlExclusionStateInput),
      Lambda: optionalKey(VpcEncryptionControlExclusionStateInput),
      VpcLattice: optionalKey(VpcEncryptionControlExclusionStateInput),
      ElasticFileSystem: optionalKey(VpcEncryptionControlExclusionStateInput),
      GlobalAccelerator: optionalKey(VpcEncryptionControlExclusionStateInput),
      ApiGatewayV2: optionalKey(VpcEncryptionControlExclusionStateInput),
    }),
  );

export type ModifyAccountVpcEncryptionControlRequest =
  typeof ModifyAccountVpcEncryptionControlRequest.Type;

export const ModifyAvailabilityZoneGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupName: Schema_String,
      OptInStatus: ModifyAvailabilityZoneOptInStatus,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyAvailabilityZoneGroupRequest =
  typeof ModifyAvailabilityZoneGroupRequest.Type;

export const ModifyClientVpnEndpointAuthorizationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      PolicyDocument: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      ShadowMode: optionalKey(ClientVpnAuthorizationPolicyShadowMode1),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyClientVpnEndpointAuthorizationPolicyRequest =
  typeof ModifyClientVpnEndpointAuthorizationPolicyRequest.Type;

export const ModifyVolumeAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoEnableIO: optionalKey(AttributeBooleanValue1),
      VolumeId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type ModifyVolumeAttributeRequest =
  typeof ModifyVolumeAttributeRequest.Type;

export const ModifyVpcAttributeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnableDnsHostnames: optionalKey(AttributeBooleanValue1),
    EnableDnsSupport: optionalKey(AttributeBooleanValue1),
    VpcId: Schema_String,
    EnableNetworkAddressUsageMetrics: optionalKey(AttributeBooleanValue1),
  }),
);

export type ModifyVpcAttributeRequest = typeof ModifyVpcAttributeRequest.Type;

export const ModifyInstanceCpuOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: Schema_String,
      CoreCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ThreadsPerCore: optionalKey(Schema_Number.check(Schema_isFinite())),
      NestedVirtualization: optionalKey(NestedVirtualizationSpecification1),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type ModifyInstanceCpuOptionsRequest =
  typeof ModifyInstanceCpuOptionsRequest.Type;

export const ModifyInstanceCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      InstanceCreditSpecifications: Schema_Array(
        InstanceCreditSpecificationRequest,
      ),
    }).pipe(
      encodeKeys({
        InstanceCreditSpecifications: "InstanceCreditSpecification",
      }),
    ),
  );

export type ModifyInstanceCreditSpecificationRequest =
  typeof ModifyInstanceCreditSpecificationRequest.Type;

export const ModifyInstanceMaintenanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String,
      AutoRecovery: optionalKey(InstanceAutoRecoveryState1),
      RebootMigration: optionalKey(InstanceRebootMigrationState1),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyInstanceMaintenanceOptionsRequest =
  typeof ModifyInstanceMaintenanceOptionsRequest.Type;

export const ModifyInstanceMetadataDefaultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HttpTokens: optionalKey(MetadataDefaultHttpTokensState),
      HttpPutResponseHopLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      HttpEndpoint: optionalKey(DefaultInstanceMetadataEndpointState),
      InstanceMetadataTags: optionalKey(DefaultInstanceMetadataTagsState),
      DryRun: optionalKey(Schema_Boolean),
      HttpTokensEnforced: optionalKey(DefaultHttpTokensEnforcedState),
    }),
  );

export type ModifyInstanceMetadataDefaultsRequest =
  typeof ModifyInstanceMetadataDefaultsRequest.Type;

export const ModifyInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String,
      HttpTokens: optionalKey(HttpTokensState1),
      HttpPutResponseHopLimit: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      HttpEndpoint: optionalKey(InstanceMetadataEndpointState1),
      DryRun: optionalKey(Schema_Boolean),
      HttpProtocolIpv6: optionalKey(InstanceMetadataProtocolState1),
      InstanceMetadataTags: optionalKey(InstanceMetadataTagsState1),
    }),
  );

export type ModifyInstanceMetadataOptionsRequest =
  typeof ModifyInstanceMetadataOptionsRequest.Type;

export const ModifyInstanceNetworkPerformanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String,
      BandwidthWeighting: InstanceBandwidthWeighting1,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyInstanceNetworkPerformanceRequest =
  typeof ModifyInstanceNetworkPerformanceRequest.Type;

export const ModifyInstancePlacementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupName: optionalKey(Schema_String),
      PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      HostResourceGroupArn: optionalKey(Schema_String),
      GroupId: optionalKey(Schema_String),
      InstanceId: Schema_String,
      Tenancy: optionalKey(HostTenancy),
      Affinity: optionalKey(Affinity),
      HostId: optionalKey(Schema_String),
    }),
);

export type ModifyInstancePlacementRequest =
  typeof ModifyInstancePlacementRequest.Type;

export const ModifyIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamId: Schema_String,
    Description: optionalKey(Schema_String),
    AddOperatingRegions: optionalKey(
      Schema_Array(AddIpamOperatingRegion).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    RemoveOperatingRegions: optionalKey(
      Schema_Array(RemoveIpamOperatingRegion).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    Tier: optionalKey(IpamTier1),
    EnablePrivateGua: optionalKey(Schema_Boolean),
    MeteredAccount: optionalKey(IpamMeteredAccount1),
  }).pipe(
    encodeKeys({
      AddOperatingRegions: "AddOperatingRegion",
      RemoveOperatingRegions: "RemoveOperatingRegion",
    }),
  ),
);

export type ModifyIpamRequest = typeof ModifyIpamRequest.Type;

export const ModifyIpamPolicyAllocationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPolicyId: Schema_String,
      Locale: Schema_String,
      ResourceType: IpamPolicyResourceType1,
      AllocationRules: optionalKey(
        Schema_Array(IpamPolicyAllocationRuleRequest),
      ),
    }).pipe(
      encodeKeys({
        AllocationRules: "AllocationRule",
      }),
    ),
  );

export type ModifyIpamPolicyAllocationRulesRequest =
  typeof ModifyIpamPolicyAllocationRulesRequest.Type;

export const ModifyIpamResourceDiscoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamResourceDiscoveryId: Schema_String,
      Description: optionalKey(Schema_String),
      AddOperatingRegions: optionalKey(
        Schema_Array(AddIpamOperatingRegion).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      RemoveOperatingRegions: optionalKey(
        Schema_Array(RemoveIpamOperatingRegion).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      AddOrganizationalUnitExclusions: optionalKey(
        Schema_Array(AddIpamOrganizationalUnitExclusion).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      RemoveOrganizationalUnitExclusions: optionalKey(
        Schema_Array(RemoveIpamOrganizationalUnitExclusion).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    }).pipe(
      encodeKeys({
        AddOperatingRegions: "AddOperatingRegion",
        RemoveOperatingRegions: "RemoveOperatingRegion",
        AddOrganizationalUnitExclusions: "AddOrganizationalUnitExclusion",
        RemoveOrganizationalUnitExclusions: "RemoveOrganizationalUnitExclusion",
      }),
    ),
  );

export type ModifyIpamResourceDiscoveryRequest =
  typeof ModifyIpamResourceDiscoveryRequest.Type;

export const ModifyManagedPrefixListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PrefixListId: Schema_String,
      CurrentVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
      PrefixListName: optionalKey(Schema_String),
      AddEntries: optionalKey(
        Schema_Array(AddPrefixListEntry).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      RemoveEntries: optionalKey(
        Schema_Array(RemovePrefixListEntry).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      MaxEntries: optionalKey(Schema_Number.check(Schema_isFinite())),
      IpamPrefixListResolverSyncEnabled: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AddEntries: "AddEntry",
        RemoveEntries: "RemoveEntry",
      }),
    ),
);

export type ModifyManagedPrefixListRequest =
  typeof ModifyManagedPrefixListRequest.Type;

export const ModifyManagedResourceVisibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      DefaultVisibility: ManagedResourceDefaultVisibility1,
    }),
  );

export type ModifyManagedResourceVisibilityRequest =
  typeof ModifyManagedResourceVisibilityRequest.Type;

export const ModifyPrivateDnsNameOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      PrivateDnsHostnameType: optionalKey(HostnameType1),
      EnableResourceNameDnsARecord: optionalKey(Schema_Boolean),
      EnableResourceNameDnsAAAARecord: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyPrivateDnsNameOptionsRequest =
  typeof ModifyPrivateDnsNameOptionsRequest.Type;

export const ModifySubnetAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssignIpv6AddressOnCreation: optionalKey(AttributeBooleanValue1),
      MapPublicIpOnLaunch: optionalKey(AttributeBooleanValue1),
      SubnetId: Schema_String,
      MapCustomerOwnedIpOnLaunch: optionalKey(AttributeBooleanValue1),
      CustomerOwnedIpv4Pool: optionalKey(Schema_String),
      EnableDns64: optionalKey(AttributeBooleanValue1),
      PrivateDnsHostnameTypeOnLaunch: optionalKey(HostnameType1),
      EnableResourceNameDnsARecordOnLaunch: optionalKey(AttributeBooleanValue1),
      EnableResourceNameDnsAAAARecordOnLaunch: optionalKey(
        AttributeBooleanValue1,
      ),
      EnableLniAtDeviceIndex: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DisableLniAtDeviceIndex: optionalKey(AttributeBooleanValue1),
    }),
);

export type ModifySubnetAttributeRequest =
  typeof ModifySubnetAttributeRequest.Type;

export const ModifyPublicIpDnsNameOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfaceId: Schema_String,
      HostnameType: PublicIpDnsOption,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyPublicIpDnsNameOptionsRequest =
  typeof ModifyPublicIpDnsNameOptionsRequest.Type;

export const ModifySnapshotTierRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotId: Schema_String,
    StorageTier: optionalKey(TargetStorageTier),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type ModifySnapshotTierRequest = typeof ModifySnapshotTierRequest.Type;

export const ModifyTrafficMirrorFilterNetworkServicesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorFilterId: Schema_String,
      AddNetworkServices: optionalKey(
        Schema_Array(TrafficMirrorNetworkService1),
      ),
      RemoveNetworkServices: optionalKey(
        Schema_Array(TrafficMirrorNetworkService1),
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AddNetworkServices: "AddNetworkService",
        RemoveNetworkServices: "RemoveNetworkService",
      }),
    ),
  );

export type ModifyTrafficMirrorFilterNetworkServicesRequest =
  typeof ModifyTrafficMirrorFilterNetworkServicesRequest.Type;

export const ModifyTrafficMirrorFilterRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorFilterRuleId: Schema_String,
      TrafficDirection: optionalKey(TrafficDirection1),
      RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      RuleAction: optionalKey(TrafficMirrorRuleAction1),
      DestinationPortRange: optionalKey(TrafficMirrorPortRangeRequest),
      SourcePortRange: optionalKey(TrafficMirrorPortRangeRequest),
      Protocol: optionalKey(Schema_Number.check(Schema_isFinite())),
      DestinationCidrBlock: optionalKey(Schema_String),
      SourceCidrBlock: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      RemoveFields: optionalKey(Schema_Array(TrafficMirrorFilterRuleField)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        RemoveFields: "RemoveField",
      }),
    ),
  );

export type ModifyTrafficMirrorFilterRuleRequest =
  typeof ModifyTrafficMirrorFilterRuleRequest.Type;

export const ModifyTrafficMirrorSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorSessionId: Schema_String,
      TrafficMirrorTargetId: optionalKey(Schema_String),
      TrafficMirrorFilterId: optionalKey(Schema_String),
      PacketLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      SessionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      VirtualNetworkId: optionalKey(Schema_Number.check(Schema_isFinite())),
      Description: optionalKey(Schema_String),
      RemoveFields: optionalKey(Schema_Array(TrafficMirrorSessionField)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        RemoveFields: "RemoveField",
      }),
    ),
  );

export type ModifyTrafficMirrorSessionRequest =
  typeof ModifyTrafficMirrorSessionRequest.Type;

export const ModifyTransitGatewayAttachmentNatConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentId: Schema_String,
      NatGatewaySupport: optionalKey(
        TransitGatewayAttachmentNatGatewaySupportValue,
      ),
      NatSystemRouteSupport: optionalKey(
        TransitGatewayAttachmentNatSystemRouteSupportValue1,
      ),
      NatGatewayRules: optionalKey(
        Schema_Array(TransitGatewayNatRuleRequest).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      ResetNatGatewayRules: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        NatGatewayRules: "NatGatewayRule",
      }),
    ),
  );

export type ModifyTransitGatewayAttachmentNatConfigurationRequest =
  typeof ModifyTransitGatewayAttachmentNatConfigurationRequest.Type;

export const ModifyVerifiedAccessTrustProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessTrustProviderId: Schema_String,
      OidcOptions: optionalKey(ModifyVerifiedAccessTrustProviderOidcOptions),
      DeviceOptions: optionalKey(
        ModifyVerifiedAccessTrustProviderDeviceOptions,
      ),
      Description: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      SseSpecification: optionalKey(VerifiedAccessSseSpecificationRequest),
      NativeApplicationOidcOptions: optionalKey(
        ModifyVerifiedAccessNativeApplicationOidcOptions,
      ),
    }),
  );

export type ModifyVerifiedAccessTrustProviderRequest =
  typeof ModifyVerifiedAccessTrustProviderRequest.Type;

export const ModifyVpcBlockPublicAccessOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InternetGatewayBlockMode: InternetGatewayBlockMode1,
    }),
  );

export type ModifyVpcBlockPublicAccessOptionsRequest =
  typeof ModifyVpcBlockPublicAccessOptionsRequest.Type;

export const ModifyVpcEncryptionControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcEncryptionControlId: Schema_String,
      Mode: optionalKey(VpcEncryptionControlMode1),
      InternetGatewayExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      EgressOnlyInternetGatewayExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      NatGatewayExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      VirtualPrivateGatewayExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VpcPeeringExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      LambdaExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      VpcLatticeExclusion: optionalKey(VpcEncryptionControlExclusionStateInput),
      ElasticFileSystemExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      GlobalAcceleratorExclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      ApiGatewayV2Exclusion: optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
    }),
  );

export type ModifyVpcEncryptionControlRequest =
  typeof ModifyVpcEncryptionControlRequest.Type;

export const ModifyVpcEndpointPayerResponsibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: optionalKey(Schema_String),
      VpcEndpointId: Schema_String,
      PayerResponsibility: PayerResponsibilityType1,
      Scope: PayerResponsibilityScope1,
    }),
  );

export type ModifyVpcEndpointPayerResponsibilityRequest =
  typeof ModifyVpcEndpointPayerResponsibilityRequest.Type;

export const ModifyVpcEndpointServicePayerResponsibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: Schema_String,
      PayerResponsibility: PayerResponsibility1,
    }),
  );

export type ModifyVpcEndpointServicePayerResponsibilityRequest =
  typeof ModifyVpcEndpointServicePayerResponsibilityRequest.Type;

export const ModifyVpcEndpointServicePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ServiceId: Schema_String,
      AddAllowedPrincipals: optionalKey(Schema_Array(Schema_String)),
      RemoveAllowedPrincipals: optionalKey(Schema_Array(Schema_String)),
      PermissionType: optionalKey(PermissionType1),
    }),
  );

export type ModifyVpcEndpointServicePermissionsRequest =
  typeof ModifyVpcEndpointServicePermissionsRequest.Type;

export const ModifyVpcTenancyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcId: Schema_String,
    InstanceTenancy: VpcTenancy,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type ModifyVpcTenancyRequest = typeof ModifyVpcTenancyRequest.Type;

export const ModifyVpnConnectionOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VpnConnectionId: Schema_String,
      LocalIpv4NetworkCidr: optionalKey(Schema_String),
      RemoteIpv4NetworkCidr: optionalKey(Schema_String),
      LocalIpv6NetworkCidr: optionalKey(Schema_String),
      RemoteIpv6NetworkCidr: optionalKey(Schema_String),
      TunnelBandwidth: optionalKey(VpnTunnelBandwidth1),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyVpnConnectionOptionsRequest =
  typeof ModifyVpnConnectionOptionsRequest.Type;

export const ProvisionIpamByoasnRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamId: Schema_String,
    Asn: Schema_String,
    AsnAuthorizationContext: AsnAuthorizationContext,
  }),
);

export type ProvisionIpamByoasnRequest = typeof ProvisionIpamByoasnRequest.Type;

export const ProvisionIpamPoolCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolId: Schema_String,
      Cidr: optionalKey(Schema_String),
      CidrAuthorizationContext: optionalKey(IpamCidrAuthorizationContext),
      NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClientToken: optionalKey(Schema_String),
      VerificationMethod: optionalKey(VerificationMethod),
      IpamExternalResourceVerificationTokenId: optionalKey(Schema_String),
    }),
);

export type ProvisionIpamPoolCidrRequest =
  typeof ProvisionIpamPoolCidrRequest.Type;

export const PurchaseScheduledInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      PurchaseRequests: Schema_Array(PurchaseRequest).check(isMinLength(1)),
    }).pipe(
      encodeKeys({
        PurchaseRequests: "PurchaseRequest",
      }),
    ),
  );

export type PurchaseScheduledInstancesRequest =
  typeof PurchaseScheduledInstancesRequest.Type;

export const RegisterInstanceEventNotificationAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceTagAttribute: RegisterInstanceTagAttributeRequest,
    }),
  );

export type RegisterInstanceEventNotificationAttributesRequest =
  typeof RegisterInstanceEventNotificationAttributesRequest.Type;

export const ReplaceImageInstanceTypeSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageId: Schema_String,
      InstanceTypeSpecification: optionalKey(InstanceTypeSpecificationRequest),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ReplaceImageInstanceTypeSpecificationRequest =
  typeof ReplaceImageInstanceTypeSpecificationRequest.Type;

export const ReportInstanceStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Instances: Schema_Array(Schema_String),
      Status: ReportStatusType,
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ReasonCodes: Schema_Array(ReportInstanceReasonCodes),
      Description: optionalKey(Schema_String.annotate({ format: "password" })),
    }).pipe(
      encodeKeys({
        Instances: "InstanceId",
        ReasonCodes: "ReasonCode",
      }),
    ),
);

export type ReportInstanceStatusRequest =
  typeof ReportInstanceStatusRequest.Type;

export const ResetFpgaImageAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      FpgaImageId: Schema_String,
      Attribute: optionalKey(ResetFpgaImageAttributeName),
    }),
);

export type ResetFpgaImageAttributeRequest =
  typeof ResetFpgaImageAttributeRequest.Type;

export const ResetImageAttributeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attribute: ResetImageAttributeName,
    ImageId: Schema_String,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type ResetImageAttributeRequest = typeof ResetImageAttributeRequest.Type;

export const ResetSecurityGroupAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupId: Schema_String,
      Attribute: SecurityGroupAttributeName,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ResetSecurityGroupAttributeRequest =
  typeof ResetSecurityGroupAttributeRequest.Type;

export const AssociateInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceEventWindowId: Schema_String,
      AssociationTarget: InstanceEventWindowAssociationRequest,
    }),
  );

export type AssociateInstanceEventWindowRequest =
  typeof AssociateInstanceEventWindowRequest.Type;

export const DisassociateInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      InstanceEventWindowId: Schema_String,
      AssociationTarget: InstanceEventWindowDisassociationRequest,
    }),
  );

export type DisassociateInstanceEventWindowRequest =
  typeof DisassociateInstanceEventWindowRequest.Type;

export const ImportVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZoneId: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    AvailabilityZone: optionalKey(Schema_String),
    Image: DiskImageDetail,
    Description: optionalKey(Schema_String),
    Volume: VolumeDetail,
  }),
);

export type ImportVolumeRequest = typeof ImportVolumeRequest.Type;

export const CreateReservedInstancesListingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedInstancesId: Schema_String,
      InstanceCount: Schema_Number.check(Schema_isFinite()),
      PriceSchedules: Schema_Array(PriceScheduleSpecification),
      ClientToken: Schema_String,
    }),
  );

export type CreateReservedInstancesListingRequest =
  typeof CreateReservedInstancesListingRequest.Type;

export const PurchaseReservedInstancesOfferingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceCount: Schema_Number.check(Schema_isFinite()),
      ReservedInstancesOfferingId: Schema_String,
      PurchaseTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DryRun: optionalKey(Schema_Boolean),
      LimitPrice: optionalKey(ReservedInstanceLimitPrice),
    }),
  );

export type PurchaseReservedInstancesOfferingRequest =
  typeof PurchaseReservedInstancesOfferingRequest.Type;

export const AcceptAddressTransferRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Address: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type AcceptAddressTransferRequest =
  typeof AcceptAddressTransferRequest.Type;

export const AllocateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domain: optionalKey(DomainType1),
    Address: optionalKey(Schema_String),
    PublicIpv4Pool: optionalKey(Schema_String),
    NetworkBorderGroup: optionalKey(Schema_String),
    CustomerOwnedIpv4Pool: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    IpamPoolId: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type AllocateAddressRequest = typeof AllocateAddressRequest.Type;

export const AllocateIpamPoolCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPoolId: Schema_String,
      Cidr: optionalKey(Schema_String),
      NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClientToken: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      PreviewNextCidr: optionalKey(Schema_Boolean),
      AllowedCidrs: optionalKey(Schema_Array(Schema_String)),
      DisallowedCidrs: optionalKey(Schema_Array(Schema_String)),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        AllowedCidrs: "AllowedCidr",
        DisallowedCidrs: "DisallowedCidr",
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type AllocateIpamPoolCidrRequest =
  typeof AllocateIpamPoolCidrRequest.Type;

export const AssociateIpamResourceDiscoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamId: Schema_String,
      IpamResourceDiscoveryId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type AssociateIpamResourceDiscoveryRequest =
  typeof AssociateIpamResourceDiscoveryRequest.Type;

export const CopyImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
    ),
    Description: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    Encrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(128)),
    SourceImageId: Schema_String,
    SourceRegion: Schema_String,
    DestinationOutpostArn: optionalKey(Schema_String),
    CopyImageTags: optionalKey(Schema_Boolean),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    SnapshotCopyCompletionDurationMinutes: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    DestinationAvailabilityZone: optionalKey(Schema_String),
    DestinationAvailabilityZoneId: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CopyImageRequest = typeof CopyImageRequest.Type;

export const CopySnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    DestinationOutpostArn: optionalKey(Schema_String),
    DestinationRegion: optionalKey(Schema_String),
    Encrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    PresignedUrl: optionalKey(Schema_String.annotate({ format: "password" })),
    SourceRegion: Schema_String,
    SourceSnapshotId: Schema_String,
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    CompletionDurationMinutes: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2880).annotate({
          expected: "a value less than or equal to 2880",
        }),
      ),
    ),
    DestinationAvailabilityZone: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CopySnapshotRequest = typeof CopySnapshotRequest.Type;

export const CopyVolumesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceVolumeId: Schema_String,
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    Size: optionalKey(Schema_Number.check(Schema_isFinite())),
    VolumeType: optionalKey(VolumeType1),
    DryRun: optionalKey(Schema_Boolean),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    MultiAttachEnabled: optionalKey(Schema_Boolean),
    Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    ClientToken: optionalKey(Schema_String),
    Encrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CopyVolumesRequest = typeof CopyVolumesRequest.Type;

export const CreateCapacityManagerDataExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3BucketName: Schema_String,
      S3BucketPrefix: optionalKey(Schema_String),
      Schedule: Schedule1,
      OutputFormat: OutputFormat1,
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateCapacityManagerDataExportRequest =
  typeof CreateCapacityManagerDataExportRequest.Type;

export const CreateCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      InstanceType: Schema_String,
      InstancePlatform: CapacityReservationInstancePlatform1,
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      Tenancy: optionalKey(CapacityReservationTenancy1),
      InstanceCount: Schema_Number.check(Schema_isFinite()),
      EbsOptimized: optionalKey(Schema_Boolean),
      EphemeralStorage: optionalKey(Schema_Boolean),
      EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndDateType: optionalKey(EndDateType1),
      InstanceMatchCriteria: optionalKey(InstanceMatchCriteria1),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      OutpostArn: optionalKey(Schema_String.check(schemaPattern_3)),
      PlacementGroupArn: optionalKey(Schema_String.check(schemaPattern_4)),
      StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      CommitmentDuration: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200000000).annotate({
            expected: "a value less than or equal to 200000000",
          }),
        ),
      ),
      DeliveryPreference: optionalKey(CapacityReservationDeliveryPreference1),
    }),
  );

export type CreateCapacityReservationRequest =
  typeof CreateCapacityReservationRequest.Type;

export const CreateCapacityReservationBySplittingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      SourceCapacityReservationId: Schema_String,
      InstanceCount: Schema_Number.check(Schema_isFinite()),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateCapacityReservationBySplittingRequest =
  typeof CreateCapacityReservationBySplittingRequest.Type;

export const CreateCapacityReservationCancellationQuoteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationId: Schema_String,
      ClientToken: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateCapacityReservationCancellationQuoteRequest =
  typeof CreateCapacityReservationCancellationQuoteRequest.Type;

export const CreateCapacityReservationDateChangeQuoteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationId: Schema_String,
      NewStartDate: Schema_String.annotate({ format: "date-time" }),
      ClientToken: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateCapacityReservationDateChangeQuoteRequest =
  typeof CreateCapacityReservationDateChangeQuoteRequest.Type;

export const CreateCarrierGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateCarrierGatewayRequest =
  typeof CreateCarrierGatewayRequest.Type;

export const CreateCoipPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocalGatewayRouteTableId: Schema_String,
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateCoipPoolRequest = typeof CreateCoipPoolRequest.Type;

export const CreateCustomerGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BgpAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
      PublicIp: optionalKey(Schema_String),
      CertificateArn: optionalKey(Schema_String),
      Type: GatewayType1,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DeviceName: optionalKey(Schema_String),
      IpAddress: optionalKey(Schema_String),
      BgpAsnExtended: optionalKey(Schema_Number.check(Schema_isFinite())),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateCustomerGatewayRequest =
  typeof CreateCustomerGatewayRequest.Type;

export const CreateDelegateMacVolumeOwnershipTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      MacCredentials: Schema_String.annotate({ format: "password" }),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateDelegateMacVolumeOwnershipTaskRequest =
  typeof CreateDelegateMacVolumeOwnershipTaskRequest.Type;

export const CreateDhcpOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DhcpConfigurations: Schema_Array(NewDhcpConfiguration),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      DhcpConfigurations: "DhcpConfiguration",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateDhcpOptionsRequest = typeof CreateDhcpOptionsRequest.Type;

export const CreateEgressOnlyInternetGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      VpcId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateEgressOnlyInternetGatewayRequest =
  typeof CreateEgressOnlyInternetGatewayRequest.Type;

export const CreateFpgaImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    InputStorageLocation: StorageLocation,
    LogsStorageLocation: optionalKey(StorageLocation),
    Description: optionalKey(Schema_String),
    Name: optionalKey(Schema_String),
    ClientToken: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateFpgaImageRequest = typeof CreateFpgaImageRequest.Type;

export const CreateInstanceConnectEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      SubnetId: Schema_String,
      SecurityGroupIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(16)),
      ),
      PreserveClientIp: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      IpAddressType: optionalKey(IpAddressType1),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateInstanceConnectEndpointRequest =
  typeof CreateInstanceConnectEndpointRequest.Type;

export const CreateInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateInternetGatewayRequest =
  typeof CreateInternetGatewayRequest.Type;

export const CreateInterruptibleCapacityReservationAllocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationId: Schema_String,
      InstanceCount: Schema_Number.check(Schema_isFinite()),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ZeroSizePreference: optionalKey(ZeroSizePreference1),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateInterruptibleCapacityReservationAllocationRequest =
  typeof CreateInterruptibleCapacityReservationAllocationRequest.Type;

export const CreateIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Description: optionalKey(Schema_String),
    OperatingRegions: optionalKey(
      Schema_Array(AddIpamOperatingRegion).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    ClientToken: optionalKey(Schema_String),
    Tier: optionalKey(IpamTier1),
    EnablePrivateGua: optionalKey(Schema_Boolean),
    MeteredAccount: optionalKey(IpamMeteredAccount1),
  }).pipe(
    encodeKeys({
      OperatingRegions: "OperatingRegion",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateIpamRequest = typeof CreateIpamRequest.Type;

export const CreateIpamExternalResourceVerificationTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateIpamExternalResourceVerificationTokenRequest =
  typeof CreateIpamExternalResourceVerificationTokenRequest.Type;

export const CreateIpamInternetRegistryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamId: Schema_String,
      Rir: Rir1,
      OrganizationHandle: Schema_String,
      Description: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateIpamInternetRegistryAssociationRequest =
  typeof CreateIpamInternetRegistryAssociationRequest.Type;

export const CreateIpamPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    ClientToken: optionalKey(Schema_String),
    IpamId: Schema_String,
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateIpamPolicyRequest = typeof CreateIpamPolicyRequest.Type;

export const CreateIpamPrefixListResolverTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverId: Schema_String,
      PrefixListId: Schema_String,
      PrefixListRegion: Schema_String,
      DesiredVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
      TrackLatestVersion: Schema_Boolean,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateIpamPrefixListResolverTargetRequest =
  typeof CreateIpamPrefixListResolverTargetRequest.Type;

export const CreateIpamResourceDiscoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      OperatingRegions: optionalKey(
        Schema_Array(AddIpamOperatingRegion).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        OperatingRegions: "OperatingRegion",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateIpamResourceDiscoveryRequest =
  typeof CreateIpamResourceDiscoveryRequest.Type;

export const CreateKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyName: Schema_String,
    KeyType: optionalKey(KeyType1),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    KeyFormat: optionalKey(KeyFormat),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateKeyPairRequest = typeof CreateKeyPairRequest.Type;

export const CreateLocalGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayId: Schema_String,
      Mode: optionalKey(LocalGatewayRouteTableMode1),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateLocalGatewayRouteTableRequest =
  typeof CreateLocalGatewayRouteTableRequest.Type;

export const CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableId: Schema_String,
      LocalGatewayVirtualInterfaceGroupId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest =
  typeof CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest.Type;

export const CreateLocalGatewayRouteTableVpcAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayRouteTableId: Schema_String,
      VpcId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateLocalGatewayRouteTableVpcAssociationRequest =
  typeof CreateLocalGatewayRouteTableVpcAssociationRequest.Type;

export const CreateLocalGatewayVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayVirtualInterfaceGroupId: Schema_String,
      OutpostLagId: Schema_String,
      Vlan: Schema_Number.check(Schema_isFinite()),
      LocalAddress: Schema_String,
      PeerAddress: Schema_String,
      PeerBgpAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      PeerBgpAsnExtended: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateLocalGatewayVirtualInterfaceRequest =
  typeof CreateLocalGatewayVirtualInterfaceRequest.Type;

export const CreateLocalGatewayVirtualInterfaceGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LocalGatewayId: Schema_String,
      LocalBgpAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
      LocalBgpAsnExtended: optionalKey(Schema_Number.check(Schema_isFinite())),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateLocalGatewayVirtualInterfaceGroupRequest =
  typeof CreateLocalGatewayVirtualInterfaceGroupRequest.Type;

export const CreateMacSystemIntegrityProtectionModificationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      MacCredentials: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      MacSystemIntegrityProtectionConfiguration: optionalKey(
        MacSystemIntegrityProtectionConfigurationRequest,
      ),
      MacSystemIntegrityProtectionStatus:
        MacSystemIntegrityProtectionSettingStatus1,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateMacSystemIntegrityProtectionModificationTaskRequest =
  typeof CreateMacSystemIntegrityProtectionModificationTaskRequest.Type;

export const CreateManagedPrefixListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      PrefixListName: Schema_String,
      Entries: optionalKey(
        Schema_Array(AddPrefixListEntry).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      MaxEntries: Schema_Number.check(Schema_isFinite()),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      AddressFamily: Schema_String,
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Entries: "Entry",
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateManagedPrefixListRequest =
  typeof CreateManagedPrefixListRequest.Type;

export const CreateMetricCategoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Metrics: Schema_Array(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Metrics: "Metric",
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateMetricCategoryRequest =
  typeof CreateMetricCategoryRequest.Type;

export const CreateNatGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityMode: optionalKey(AvailabilityMode1),
    AllocationId: optionalKey(Schema_String),
    ClientToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    SubnetId: optionalKey(Schema_String),
    VpcId: optionalKey(Schema_String),
    AvailabilityZoneAddresses: optionalKey(
      Schema_Array(AvailabilityZoneAddress),
    ),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    ConnectivityType: optionalKey(ConnectivityType1),
    PrivateIpAddress: optionalKey(Schema_String),
    SecondaryAllocationIds: optionalKey(Schema_Array(Schema_String)),
    SecondaryPrivateIpAddresses: optionalKey(Schema_Array(Schema_String)),
    SecondaryPrivateIpAddressCount: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(31).annotate({
          expected: "a value less than or equal to 31",
        }),
      ),
    ),
  }).pipe(
    encodeKeys({
      AvailabilityZoneAddresses: "AvailabilityZoneAddress",
      TagSpecifications: "TagSpecification",
      SecondaryAllocationIds: "SecondaryAllocationId",
      SecondaryPrivateIpAddresses: "SecondaryPrivateIpAddress",
    }),
  ),
);

export type CreateNatGatewayRequest = typeof CreateNatGatewayRequest.Type;

export const CreateNetworkAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    ClientToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    VpcId: Schema_String,
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateNetworkAclRequest = typeof CreateNetworkAclRequest.Type;

export const CreateNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ipv4Prefixes: optionalKey(Schema_Array(Ipv4PrefixSpecificationRequest1)),
      Ipv4PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Ipv6Prefixes: optionalKey(Schema_Array(Ipv6PrefixSpecificationRequest1)),
      Ipv6PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      InterfaceType: optionalKey(NetworkInterfaceCreationType),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      EnablePrimaryIpv6: optionalKey(Schema_Boolean),
      ConnectionTrackingSpecification: optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      Operator: optionalKey(OperatorRequest),
      SubnetId: Schema_String,
      Description: optionalKey(Schema_String),
      PrivateIpAddress: optionalKey(Schema_String),
      Groups: optionalKey(Schema_Array(Schema_String)),
      PrivateIpAddresses: optionalKey(
        Schema_Array(PrivateIpAddressSpecification1),
      ),
      SecondaryPrivateIpAddressCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Ipv6Addresses: optionalKey(Schema_Array(InstanceIpv6Address1)),
      Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        Ipv4Prefixes: "Ipv4Prefix",
        Ipv6Prefixes: "Ipv6Prefix",
        TagSpecifications: "TagSpecification",
        Groups: "SecurityGroupId",
      }),
    ),
);

export type CreateNetworkInterfaceRequest =
  typeof CreateNetworkInterfaceRequest.Type;

export const CreatePlacementGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PartitionCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      SpreadLevel: optionalKey(SpreadLevel1),
      LinkedGroupId: optionalKey(Schema_String),
      Operator: optionalKey(OperatorRequest),
      ParentGroupId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      GroupName: optionalKey(Schema_String),
      Strategy: optionalKey(PlacementStrategy1),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreatePlacementGroupRequest =
  typeof CreatePlacementGroupRequest.Type;

export const CreatePublicIpv4PoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      NetworkBorderGroup: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreatePublicIpv4PoolRequest =
  typeof CreatePublicIpv4PoolRequest.Type;

export const CreateReplaceRootVolumeTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String,
      SnapshotId: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ImageId: optionalKey(Schema_String),
      DeleteReplacedRootVolume: optionalKey(Schema_Boolean),
      VolumeInitializationRate: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      VolumeId: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateReplaceRootVolumeTaskRequest =
  typeof CreateReplaceRootVolumeTaskRequest.Type;

export const CreateRestoreImageTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      ObjectKey: Schema_String,
      Name: optionalKey(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(128)),
      ),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateRestoreImageTaskRequest =
  typeof CreateRestoreImageTaskRequest.Type;

export const CreateRouteServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AmazonSideAsn: Schema_Number.check(Schema_isFinite()),
    ClientToken: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    PersistRoutes: optionalKey(RouteServerPersistRoutesAction),
    PersistRoutesDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnsNotificationsEnabled: optionalKey(Schema_Boolean),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateRouteServerRequest = typeof CreateRouteServerRequest.Type;

export const CreateRouteServerEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RouteServerId: Schema_String,
      SubnetId: Schema_String,
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateRouteServerEndpointRequest =
  typeof CreateRouteServerEndpointRequest.Type;

export const CreateRouteTableRequest = CreateNetworkAclRequest;

export type CreateRouteTableRequest = typeof CreateRouteTableRequest.Type;

export const CreateSecondaryNetworkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      Ipv4CidrBlock: optionalKey(Schema_String),
      NetworkType: SecondaryNetworkType1,
      VlanMode: optionalKey(SecondaryNetworkVlanMode1),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      DefaultNativeVlan: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateSecondaryNetworkRequest =
  typeof CreateSecondaryNetworkRequest.Type;

export const CreateSecondaryNetworkAclRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AddressType: optionalKey(SecondaryNetworkAclAddressType1),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SecondaryNetworkId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateSecondaryNetworkAclRequest =
  typeof CreateSecondaryNetworkAclRequest.Type;

export const CreateSecondaryNetworkAclAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SecondaryNetworkAclId: Schema_String,
      SecondarySubnetId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateSecondaryNetworkAclAssociationRequest =
  typeof CreateSecondaryNetworkAclAssociationRequest.Type;

export const CreateSecondarySubnetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      Ipv4CidrBlock: optionalKey(Schema_String),
      SecondaryNetworkId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      Ipv6CidrBlock: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateSecondarySubnetRequest =
  typeof CreateSecondarySubnetRequest.Type;

export const CreateSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: Schema_String,
    GroupName: Schema_String,
    VpcId: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    MaxRules: optionalKey(Schema_Number.check(Schema_isFinite())),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      Description: "GroupDescription",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSecurityGroupRequest = typeof CreateSecurityGroupRequest.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    OutpostArn: optionalKey(Schema_String),
    VolumeId: Schema_String,
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    Location: optionalKey(SnapshotLocationEnum),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const CreateSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Schema_String),
    InstanceSpecification: InstanceSpecification,
    OutpostArn: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    DryRun: optionalKey(Schema_Boolean),
    CopyTagsFromSource: optionalKey(CopyTagsFromSource),
    Location: optionalKey(SnapshotLocationEnum),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSnapshotsRequest = typeof CreateSnapshotsRequest.Type;

export const CreateSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    AvailabilityZone: optionalKey(Schema_String),
    AvailabilityZoneId: optionalKey(Schema_String),
    CidrBlock: optionalKey(Schema_String),
    Ipv6CidrBlock: optionalKey(Schema_String),
    OutpostArn: optionalKey(Schema_String),
    VpcId: Schema_String,
    Ipv6Native: optionalKey(Schema_Boolean),
    Ipv4IpamPoolId: optionalKey(Schema_String),
    Ipv4NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
    Ipv6IpamPoolId: optionalKey(Schema_String),
    Ipv6NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSubnetRequest = typeof CreateSubnetRequest.Type;

export const CreateSubnetCidrReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetId: Schema_String,
      Cidr: Schema_String,
      ReservationType: SubnetCidrReservationType1,
      Description: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateSubnetCidrReservationRequest =
  typeof CreateSubnetCidrReservationRequest.Type;

export const CreateTrafficMirrorFilterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Description: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTrafficMirrorFilterRequest =
  typeof CreateTrafficMirrorFilterRequest.Type;

export const CreateTrafficMirrorFilterRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficMirrorFilterId: Schema_String,
      TrafficDirection: TrafficDirection1,
      RuleNumber: Schema_Number.check(Schema_isFinite()),
      RuleAction: TrafficMirrorRuleAction1,
      DestinationPortRange: optionalKey(TrafficMirrorPortRangeRequest),
      SourcePortRange: optionalKey(TrafficMirrorPortRangeRequest),
      Protocol: optionalKey(Schema_Number.check(Schema_isFinite())),
      DestinationCidrBlock: Schema_String,
      SourceCidrBlock: Schema_String,
      Description: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTrafficMirrorFilterRuleRequest =
  typeof CreateTrafficMirrorFilterRuleRequest.Type;

export const CreateTrafficMirrorSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfaceId: Schema_String,
      TrafficMirrorTargetId: Schema_String,
      TrafficMirrorFilterId: Schema_String,
      PacketLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      SessionNumber: Schema_Number.check(Schema_isFinite()),
      VirtualNetworkId: optionalKey(Schema_Number.check(Schema_isFinite())),
      Description: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTrafficMirrorSessionRequest =
  typeof CreateTrafficMirrorSessionRequest.Type;

export const CreateTrafficMirrorTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInterfaceId: optionalKey(Schema_String),
      NetworkLoadBalancerArn: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      GatewayLoadBalancerEndpointId: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTrafficMirrorTargetRequest =
  typeof CreateTrafficMirrorTargetRequest.Type;

export const CreateTransitGatewayConnectPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentId: Schema_String,
      TransitGatewayAddress: optionalKey(Schema_String),
      PeerAddress: Schema_String,
      BgpOptions: optionalKey(TransitGatewayConnectRequestBgpOptions),
      InsideCidrBlocks: Schema_Array(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTransitGatewayConnectPeerRequest =
  typeof CreateTransitGatewayConnectPeerRequest.Type;

export const CreateTransitGatewayMeteringPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayId: Schema_String,
      MiddleboxAttachmentIds: optionalKey(Schema_Array(Schema_String)),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        MiddleboxAttachmentIds: "MiddleboxAttachmentId",
      }),
    ),
  );

export type CreateTransitGatewayMeteringPolicyRequest =
  typeof CreateTransitGatewayMeteringPolicyRequest.Type;

export const CreateTransitGatewayNetworkFunctionAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayId: Schema_String,
      ServiceName: Schema_String,
      AvailabilityZones: optionalKey(Schema_Array(Schema_String)),
      AvailabilityZoneIds: optionalKey(Schema_Array(Schema_String)),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        AvailabilityZones: "AvailabilityZone",
        AvailabilityZoneIds: "AvailabilityZoneId",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTransitGatewayNetworkFunctionAttachmentRequest =
  typeof CreateTransitGatewayNetworkFunctionAttachmentRequest.Type;

export const CreateTransitGatewayPolicyTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateTransitGatewayPolicyTableRequest =
  typeof CreateTransitGatewayPolicyTableRequest.Type;

export const CreateTransitGatewayRouteTableRequest =
  CreateTransitGatewayPolicyTableRequest;

export type CreateTransitGatewayRouteTableRequest =
  typeof CreateTransitGatewayRouteTableRequest.Type;

export const CreateTransitGatewayRouteTableAnnouncementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableId: Schema_String,
      PeeringAttachmentId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTransitGatewayRouteTableAnnouncementRequest =
  typeof CreateTransitGatewayRouteTableAnnouncementRequest.Type;

export const CreateVerifiedAccessGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceId: Schema_String,
      Description: optionalKey(Schema_String),
      PolicyDocument: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SseSpecification: optionalKey(VerifiedAccessSseSpecificationRequest),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVerifiedAccessGroupRequest =
  typeof CreateVerifiedAccessGroupRequest.Type;

export const CreateVerifiedAccessInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Description: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      FIPSEnabled: optionalKey(Schema_Boolean),
      CidrEndpointsCustomSubDomain: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVerifiedAccessInstanceRequest =
  typeof CreateVerifiedAccessInstanceRequest.Type;

export const CreateVerifiedAccessTrustProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrustProviderType: TrustProviderType1,
      UserTrustProviderType: optionalKey(UserTrustProviderType1),
      DeviceTrustProviderType: optionalKey(DeviceTrustProviderType1),
      OidcOptions: optionalKey(CreateVerifiedAccessTrustProviderOidcOptions),
      DeviceOptions: optionalKey(
        CreateVerifiedAccessTrustProviderDeviceOptions,
      ),
      PolicyReferenceName: Schema_String,
      Description: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SseSpecification: optionalKey(VerifiedAccessSseSpecificationRequest),
      NativeApplicationOidcOptions: optionalKey(
        CreateVerifiedAccessNativeApplicationOidcOptions,
      ),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVerifiedAccessTrustProviderRequest =
  typeof CreateVerifiedAccessTrustProviderRequest.Type;

export const CreateVirtualEdgeNetworkGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SecondaryNetworkId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayRequest =
  typeof CreateVirtualEdgeNetworkGatewayRequest.Type;

export const CreateVirtualEdgeNetworkGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      VirtualEdgeNetworkGatewayId: Schema_String,
      AddressType: optionalKey(VirtualEdgeNetworkGatewayRouteTableAddressType1),
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayRouteTableRequest =
  typeof CreateVirtualEdgeNetworkGatewayRouteTableRequest.Type;

export const CreateVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CidrBlock: optionalKey(Schema_String),
    Ipv6Pool: optionalKey(Schema_String),
    Ipv6CidrBlock: optionalKey(Schema_String),
    Ipv4IpamPoolId: optionalKey(Schema_String),
    Ipv4NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
    Ipv6IpamPoolId: optionalKey(Schema_String),
    Ipv6NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
    Ipv6CidrBlockNetworkBorderGroup: optionalKey(Schema_String),
    VpcEncryptionControl: optionalKey(VpcEncryptionControlConfiguration),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    DryRun: optionalKey(Schema_Boolean),
    InstanceTenancy: optionalKey(Tenancy1),
    AmazonProvidedIpv6CidrBlock: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVpcRequest = typeof CreateVpcRequest.Type;

export const CreateVpcBlockPublicAccessExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      SubnetId: optionalKey(Schema_String),
      VpcId: optionalKey(Schema_String),
      InternetGatewayExclusionMode: InternetGatewayExclusionMode1,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVpcBlockPublicAccessExclusionRequest =
  typeof CreateVpcBlockPublicAccessExclusionRequest.Type;

export const CreateVpcEncryptionControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      VpcId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVpcEncryptionControlRequest =
  typeof CreateVpcEncryptionControlRequest.Type;

export const CreateVpcEndpointServiceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      AcceptanceRequired: optionalKey(Schema_Boolean),
      PrivateDnsName: optionalKey(Schema_String),
      NetworkLoadBalancerArns: optionalKey(Schema_Array(Schema_String)),
      GatewayLoadBalancerArns: optionalKey(Schema_Array(Schema_String)),
      SupportedIpAddressTypes: optionalKey(Schema_Array(Schema_String)),
      SupportedRegions: optionalKey(Schema_Array(Schema_String)),
      ClientToken: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        NetworkLoadBalancerArns: "NetworkLoadBalancerArn",
        GatewayLoadBalancerArns: "GatewayLoadBalancerArn",
        SupportedIpAddressTypes: "SupportedIpAddressType",
        SupportedRegions: "SupportedRegion",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVpcEndpointServiceConfigurationRequest =
  typeof CreateVpcEndpointServiceConfigurationRequest.Type;

export const CreateVpnConcentratorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: VpnConcentratorType,
      TransitGatewayId: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateVpnConcentratorRequest =
  typeof CreateVpnConcentratorRequest.Type;

export const CreateVpnGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZone: optionalKey(Schema_String),
    Type: GatewayType1,
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    AmazonSideAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVpnGatewayRequest = typeof CreateVpnGatewayRequest.Type;

export const ExportImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    DiskImageFormat: DiskImageFormat1,
    DryRun: optionalKey(Schema_Boolean),
    ImageId: Schema_String,
    S3ExportLocation: ExportTaskS3LocationRequest,
    RoleName: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ExportImageRequest = typeof ExportImageRequest.Type;

export const ImportKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    DryRun: optionalKey(Schema_Boolean),
    KeyName: Schema_String,
    PublicKeyMaterial: Schema_String,
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ImportKeyPairRequest = typeof ImportKeyPairRequest.Type;

export const ProvisionByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: Schema_String,
    CidrAuthorizationContext: optionalKey(CidrAuthorizationContext),
    PubliclyAdvertisable: optionalKey(Schema_Boolean),
    Description: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    PoolTagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    MultiRegion: optionalKey(Schema_Boolean),
    NetworkBorderGroup: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      PoolTagSpecifications: "PoolTagSpecification",
    }),
  ),
);

export type ProvisionByoipCidrRequest = typeof ProvisionByoipCidrRequest.Type;

export const PurchaseCapacityBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      CapacityBlockOfferingId: Schema_String,
      InstancePlatform: CapacityReservationInstancePlatform1,
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type PurchaseCapacityBlockRequest =
  typeof PurchaseCapacityBlockRequest.Type;

export const PurchaseHostReservationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      CurrencyCode: optionalKey(CurrencyCodeValues1),
      HostIdSet: Schema_Array(Schema_String),
      LimitPrice: optionalKey(Schema_String),
      OfferingId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type PurchaseHostReservationRequest =
  typeof PurchaseHostReservationRequest.Type;

export const StartDeclarativePoliciesReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      S3Bucket: Schema_String,
      S3Prefix: optionalKey(Schema_String),
      TargetId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type StartDeclarativePoliciesReportRequest =
  typeof StartDeclarativePoliciesReportRequest.Type;

export const StartNetworkInsightsAccessScopeAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsAccessScopeId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: Schema_String,
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type StartNetworkInsightsAccessScopeAnalysisRequest =
  typeof StartNetworkInsightsAccessScopeAnalysisRequest.Type;

export const StartNetworkInsightsAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkInsightsPathId: Schema_String,
      AdditionalAccounts: optionalKey(Schema_Array(Schema_String)),
      FilterInArns: optionalKey(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
      ),
      FilterOutArns: optionalKey(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
      ),
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: Schema_String,
    }).pipe(
      encodeKeys({
        AdditionalAccounts: "AdditionalAccount",
        FilterInArns: "FilterInArn",
        FilterOutArns: "FilterOutArn",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type StartNetworkInsightsAnalysisRequest =
  typeof StartNetworkInsightsAnalysisRequest.Type;

export const AllocateHostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceFamily: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    HostRecovery: optionalKey(HostRecovery1),
    OutpostArn: optionalKey(Schema_String),
    HostMaintenance: optionalKey(HostMaintenance1),
    AssetIds: optionalKey(Schema_Array(Schema_String)),
    AvailabilityZoneId: optionalKey(Schema_String),
    CpuOptions: optionalKey(HostCpuOptionsRequest),
    AutoPlacement: optionalKey(AutoPlacement1),
    ClientToken: optionalKey(Schema_String),
    InstanceType: optionalKey(Schema_String),
    Quantity: optionalKey(Schema_Number.check(Schema_isFinite())),
    AvailabilityZone: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
      AssetIds: "AssetId",
    }),
  ),
);

export type AllocateHostsRequest = typeof AllocateHostsRequest.Type;

export const AssociateNetworkingFlexCostAllocationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FcaPolicyId: Schema_String.check(
        isMinCodePoints(22),
        isMaxCodePoints(22),
        schemaPattern,
      ),
      NetworkResourceIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
      ),
      NetworkResourceScope: optionalKey(FlexCostAllocationNetworkResourceScope),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type AssociateNetworkingFlexCostAllocationPolicyRequest =
  typeof AssociateNetworkingFlexCostAllocationPolicyRequest.Type;

export const AttachNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      EnaSrdSpecification: optionalKey(EnaSrdSpecification),
      EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      DryRun: optionalKey(Schema_Boolean),
      NetworkInterfaceId: Schema_String,
      InstanceId: Schema_String,
      DeviceIndex: Schema_Number.check(Schema_isFinite()),
    }),
);

export type AttachNetworkInterfaceRequest =
  typeof AttachNetworkInterfaceRequest.Type;

export const ModifyNetworkInterfaceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnaSrdSpecification: optionalKey(EnaSrdSpecification),
      EnablePrimaryIpv6: optionalKey(Schema_Boolean),
      ConnectionTrackingSpecification: optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      AssociatePublicIpAddress: optionalKey(Schema_Boolean),
      AssociatedSubnetIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      NetworkInterfaceId: Schema_String,
      Description: optionalKey(AttributeValue1),
      SourceDestCheck: optionalKey(AttributeBooleanValue1),
      Groups: optionalKey(Schema_Array(Schema_String)),
      Attachment: optionalKey(NetworkInterfaceAttachmentChanges),
    }).pipe(
      encodeKeys({
        AssociatedSubnetIds: "AssociatedSubnetId",
        Groups: "SecurityGroupId",
      }),
    ),
  );

export type ModifyNetworkInterfaceAttributeRequest =
  typeof ModifyNetworkInterfaceAttributeRequest.Type;

export const AuthorizeSecurityGroupEgressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      GroupId: Schema_String,
      SourceSecurityGroupName: optionalKey(Schema_String),
      SourceSecurityGroupOwnerId: optionalKey(Schema_String),
      IpProtocol: optionalKey(Schema_String),
      FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      CidrIp: optionalKey(Schema_String),
      IpPermissions: optionalKey(Schema_Array(IpPermission1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type AuthorizeSecurityGroupEgressRequest =
  typeof AuthorizeSecurityGroupEgressRequest.Type;

export const AuthorizeSecurityGroupIngressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CidrIp: optionalKey(Schema_String),
      FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      GroupId: optionalKey(Schema_String),
      GroupName: optionalKey(Schema_String),
      IpPermissions: optionalKey(Schema_Array(IpPermission1)),
      IpProtocol: optionalKey(Schema_String),
      SourceSecurityGroupName: optionalKey(Schema_String),
      SourceSecurityGroupOwnerId: optionalKey(Schema_String),
      ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type AuthorizeSecurityGroupIngressRequest =
  typeof AuthorizeSecurityGroupIngressRequest.Type;

export const RevokeSecurityGroupEgressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityGroupRuleIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
      GroupId: Schema_String,
      SourceSecurityGroupName: optionalKey(Schema_String),
      SourceSecurityGroupOwnerId: optionalKey(Schema_String),
      IpProtocol: optionalKey(Schema_String),
      FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      CidrIp: optionalKey(Schema_String),
      IpPermissions: optionalKey(Schema_Array(IpPermission1)),
    }).pipe(
      encodeKeys({
        SecurityGroupRuleIds: "SecurityGroupRuleId",
      }),
    ),
  );

export type RevokeSecurityGroupEgressRequest =
  typeof RevokeSecurityGroupEgressRequest.Type;

export const RevokeSecurityGroupIngressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CidrIp: optionalKey(Schema_String),
      FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      GroupId: optionalKey(Schema_String),
      GroupName: optionalKey(Schema_String),
      IpPermissions: optionalKey(Schema_Array(IpPermission1)),
      IpProtocol: optionalKey(Schema_String),
      SourceSecurityGroupName: optionalKey(Schema_String),
      SourceSecurityGroupOwnerId: optionalKey(Schema_String),
      ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      SecurityGroupRuleIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        SecurityGroupRuleIds: "SecurityGroupRuleId",
      }),
    ),
  );

export type RevokeSecurityGroupIngressRequest =
  typeof RevokeSecurityGroupIngressRequest.Type;

export const UpdateSecurityGroupRuleDescriptionsEgressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      GroupId: optionalKey(Schema_String),
      GroupName: optionalKey(Schema_String),
      IpPermissions: optionalKey(Schema_Array(IpPermission1)),
      SecurityGroupRuleDescriptions: optionalKey(
        Schema_Array(SecurityGroupRuleDescription),
      ),
    }).pipe(
      encodeKeys({
        SecurityGroupRuleDescriptions: "SecurityGroupRuleDescription",
      }),
    ),
  );

export type UpdateSecurityGroupRuleDescriptionsEgressRequest =
  typeof UpdateSecurityGroupRuleDescriptionsEgressRequest.Type;

export const UpdateSecurityGroupRuleDescriptionsIngressRequest =
  UpdateSecurityGroupRuleDescriptionsEgressRequest;

export type UpdateSecurityGroupRuleDescriptionsIngressRequest =
  typeof UpdateSecurityGroupRuleDescriptionsIngressRequest.Type;

export const BundleInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String,
    Storage: Storage1,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type BundleInstanceRequest = typeof BundleInstanceRequest.Type;

export const CreateApplicationStatusCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HealthCheckPaths: optionalKey(Schema_Array(HealthCheckPathRequestObject)),
      Aggregation: optionalKey(AggregationStatusEnum1),
      Protocol: NetworkProtocolEnum1,
      Port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      Path: optionalKey(Schema_String),
      DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      IpVersion: optionalKey(IpVersionEnum1),
      IpScope: optionalKey(IpScopeEnum1),
      Interval: optionalKey(Schema_Number.check(Schema_isFinite())),
      Timeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      FailureThreshold: optionalKey(Schema_Number.check(Schema_isFinite())),
      SuccessThreshold: optionalKey(Schema_Number.check(Schema_isFinite())),
      StatusCodeMatcher: optionalKey(Schema_String),
      InitializationGracePeriodSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        HealthCheckPaths: "HealthCheckPath",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateApplicationStatusCheckRequest =
  typeof CreateApplicationStatusCheckRequest.Type;

export const ModifyApplicationStatusCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationStatusCheckId: Schema_String,
      Aggregation: optionalKey(AggregationStatusEnum1),
      HealthCheckPaths: optionalKey(Schema_Array(HealthCheckPathRequestObject)),
      Protocol: optionalKey(NetworkProtocolEnum1),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      Path: optionalKey(Schema_String),
      DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
      IpVersion: optionalKey(IpVersionEnum1),
      IpScope: optionalKey(IpScopeEnum1),
      Interval: optionalKey(Schema_Number.check(Schema_isFinite())),
      Timeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      FailureThreshold: optionalKey(Schema_Number.check(Schema_isFinite())),
      SuccessThreshold: optionalKey(Schema_Number.check(Schema_isFinite())),
      StatusCodeMatcher: optionalKey(Schema_String),
      InitializationGracePeriodSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        HealthCheckPaths: "HealthCheckPath",
      }),
    ),
  );

export type ModifyApplicationStatusCheckRequest =
  typeof ModifyApplicationStatusCheckRequest.Type;

export const CreateFlowLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    ClientToken: optionalKey(Schema_String),
    DeliverLogsPermissionArn: optionalKey(Schema_String),
    DeliverCrossAccountRole: optionalKey(Schema_String),
    LogGroupName: optionalKey(Schema_String),
    ResourceIds: Schema_Array(Schema_String),
    ResourceType: FlowLogsResourceType,
    TrafficType: optionalKey(TrafficType1),
    LogDestinationType: optionalKey(LogDestinationType1),
    LogDestination: optionalKey(Schema_String),
    LogFormat: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    MaxAggregationInterval: optionalKey(Schema_Number.check(Schema_isFinite())),
    DestinationOptions: optionalKey(DestinationOptionsRequest),
    TagFieldSpecifications: optionalKey(
      Schema_Array(TagFieldSpecificationRequest).check(
        isMinLength(1),
        isMaxLength(3),
      ),
    ),
  }).pipe(
    encodeKeys({
      ResourceIds: "ResourceId",
      TagSpecifications: "TagSpecification",
      TagFieldSpecifications: "TagFieldSpecification",
    }),
  ),
);

export type CreateFlowLogsRequest = typeof CreateFlowLogsRequest.Type;

export const CreateImageUsageReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      ResourceTypes: Schema_Array(ImageUsageResourceTypeRequest),
      AccountIds: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(200)),
      ),
      ClientToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        ResourceTypes: "ResourceType",
        AccountIds: "AccountId",
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateImageUsageReportRequest =
  typeof CreateImageUsageReportRequest.Type;

export const CreateInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Name: optionalKey(Schema_String),
      TimeRanges: optionalKey(
        Schema_Array(InstanceEventWindowTimeRangeRequest),
      ),
      CronExpression: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TimeRanges: "TimeRange",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateInstanceEventWindowRequest =
  typeof CreateInstanceEventWindowRequest.Type;

export const ModifyInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Name: optionalKey(Schema_String),
      InstanceEventWindowId: Schema_String,
      TimeRanges: optionalKey(
        Schema_Array(InstanceEventWindowTimeRangeRequest),
      ),
      CronExpression: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TimeRanges: "TimeRange",
      }),
    ),
  );

export type ModifyInstanceEventWindowRequest =
  typeof ModifyInstanceEventWindowRequest.Type;

export const CreateInstanceExportTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      Description: optionalKey(Schema_String),
      InstanceId: Schema_String,
      TargetEnvironment: ExportEnvironment1,
      ExportToS3Task: ExportToS3TaskSpecification,
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
        ExportToS3Task: "ExportToS3",
      }),
    ),
);

export type CreateInstanceExportTaskRequest =
  typeof CreateInstanceExportTaskRequest.Type;

export const CreateIpamPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamScopeId: Schema_String,
    Locale: optionalKey(Schema_String),
    SourceIpamPoolId: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    AddressFamily: AddressFamily1,
    AutoImport: optionalKey(Schema_Boolean),
    PubliclyAdvertisable: optionalKey(Schema_Boolean),
    AllocationMinNetmaskLength: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationMaxNetmaskLength: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationDefaultNetmaskLength: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationResourceTags: optionalKey(Schema_Array(RequestIpamResourceTag)),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    ClientToken: optionalKey(Schema_String),
    AwsService: optionalKey(IpamPoolAwsService1),
    PublicIpSource: optionalKey(IpamPoolPublicIpSource1),
    SourceResource: optionalKey(IpamPoolSourceResourceRequest),
  }).pipe(
    encodeKeys({
      AllocationResourceTags: "AllocationResourceTag",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateIpamPoolRequest = typeof CreateIpamPoolRequest.Type;

export const CreateIpamScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamId: Schema_String,
    Description: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    ClientToken: optionalKey(Schema_String),
    ExternalAuthorityConfiguration: optionalKey(ExternalAuthorityConfiguration),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateIpamScopeRequest = typeof CreateIpamScopeRequest.Type;

export const ModifyIpamScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    IpamScopeId: Schema_String,
    Description: optionalKey(Schema_String),
    ExternalAuthorityConfiguration: optionalKey(ExternalAuthorityConfiguration),
    RemoveExternalAuthorityConfiguration: optionalKey(Schema_Boolean),
  }),
);

export type ModifyIpamScopeRequest = typeof ModifyIpamScopeRequest.Type;

export const CreateNetworkInsightsPathRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceIp: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(15),
          schemaPattern_7,
        ),
      ),
      DestinationIp: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(15),
          schemaPattern_7,
        ),
      ),
      Source: Schema_String,
      Destination: optionalKey(Schema_String),
      Protocol: Protocol1,
      DestinationPort: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: Schema_String,
      FilterAtSource: optionalKey(PathRequestFilter),
      FilterAtDestination: optionalKey(PathRequestFilter),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateNetworkInsightsPathRequest =
  typeof CreateNetworkInsightsPathRequest.Type;

export const CreateRouteServerPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RouteServerEndpointId: Schema_String,
      PeerAddress: Schema_String,
      BgpOptions: RouteServerBgpOptionsRequest,
      DryRun: optionalKey(Schema_Boolean),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateRouteServerPeerRequest =
  typeof CreateRouteServerPeerRequest.Type;

export const DeleteSecondaryNetworkAclEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Entries: optionalKey(Schema_Array(SecondaryNetworkAclEntryKeyRequest)),
      SecondaryNetworkAclId: Schema_String,
    }).pipe(
      encodeKeys({
        Entries: "Entry",
      }),
    ),
  );

export type DeleteSecondaryNetworkAclEntriesRequest =
  typeof DeleteSecondaryNetworkAclEntriesRequest.Type;

export const CreateSecondaryNetworkAclEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      Entries: Schema_Array(SecondaryNetworkAclEntryRequest),
      SecondaryNetworkAclId: Schema_String,
    }).pipe(
      encodeKeys({
        Entries: "Entry",
      }),
    ),
  );

export type CreateSecondaryNetworkAclEntriesRequest =
  typeof CreateSecondaryNetworkAclEntriesRequest.Type;

export const CreateTransitGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Description: optionalKey(Schema_String),
      Options: optionalKey(TransitGatewayRequestOptions),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateTransitGatewayRequest =
  typeof CreateTransitGatewayRequest.Type;

export const CreateTransitGatewayConnectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransportTransitGatewayAttachmentId: Schema_String,
      Options: CreateTransitGatewayConnectRequestOptions,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTransitGatewayConnectRequest =
  typeof CreateTransitGatewayConnectRequest.Type;

export const CreateTransitGatewayMulticastDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayId: Schema_String,
      Options: optionalKey(CreateTransitGatewayMulticastDomainRequestOptions),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTransitGatewayMulticastDomainRequest =
  typeof CreateTransitGatewayMulticastDomainRequest.Type;

export const CreateTransitGatewayPeeringAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayId: Schema_String,
      PeerTransitGatewayId: Schema_String,
      PeerAccountId: Schema_String,
      PeerRegion: Schema_String,
      Options: optionalKey(CreateTransitGatewayPeeringAttachmentRequestOptions),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTransitGatewayPeeringAttachmentRequest =
  typeof CreateTransitGatewayPeeringAttachmentRequest.Type;

export const ModifyTransitGatewayPeeringAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentId: Schema_String,
      Options: optionalKey(ModifyTransitGatewayPeeringAttachmentRequestOptions),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyTransitGatewayPeeringAttachmentRequest =
  typeof ModifyTransitGatewayPeeringAttachmentRequest.Type;

export const CreateTransitGatewayPolicyTableEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayPolicyTableId: Schema_String,
      PolicyRuleNumber: Schema_String,
      PolicyRule: optionalKey(TransitGatewayRequestPolicyRule),
      TargetRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateTransitGatewayPolicyTableEntryRequest =
  typeof CreateTransitGatewayPolicyTableEntryRequest.Type;

export const ModifyTransitGatewayPolicyTableEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayPolicyTableId: Schema_String,
      PolicyRuleNumber: Schema_String,
      PolicyRule: optionalKey(TransitGatewayRequestPolicyRule),
      TargetRouteTableId: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyTransitGatewayPolicyTableEntryRequest =
  typeof ModifyTransitGatewayPolicyTableEntryRequest.Type;

export const CreateTransitGatewayVpcAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayId: Schema_String,
      VpcId: Schema_String,
      SubnetIds: Schema_Array(Schema_String),
      Options: optionalKey(CreateTransitGatewayVpcAttachmentRequestOptions),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateTransitGatewayVpcAttachmentRequest =
  typeof CreateTransitGatewayVpcAttachmentRequest.Type;

export const ModifyTransitGatewayVpcAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentId: Schema_String,
      AddSubnetIds: optionalKey(Schema_Array(Schema_String)),
      RemoveSubnetIds: optionalKey(Schema_Array(Schema_String)),
      Options: optionalKey(ModifyTransitGatewayVpcAttachmentRequestOptions),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyTransitGatewayVpcAttachmentRequest =
  typeof ModifyTransitGatewayVpcAttachmentRequest.Type;

export const CreateVerifiedAccessEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessGroupId: Schema_String,
      EndpointType: VerifiedAccessEndpointType1,
      AttachmentType: VerifiedAccessEndpointAttachmentType1,
      DomainCertificateArn: optionalKey(Schema_String),
      ApplicationDomain: optionalKey(Schema_String),
      EndpointDomainPrefix: optionalKey(Schema_String),
      SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
      LoadBalancerOptions: optionalKey(
        CreateVerifiedAccessEndpointLoadBalancerOptions,
      ),
      NetworkInterfaceOptions: optionalKey(
        CreateVerifiedAccessEndpointEniOptions,
      ),
      Description: optionalKey(Schema_String),
      PolicyDocument: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      SseSpecification: optionalKey(VerifiedAccessSseSpecificationRequest),
      RdsOptions: optionalKey(CreateVerifiedAccessEndpointRdsOptions),
      CidrOptions: optionalKey(CreateVerifiedAccessEndpointCidrOptions),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVerifiedAccessEndpointRequest =
  typeof CreateVerifiedAccessEndpointRequest.Type;

export const CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BgpOptions: optionalKey(
        VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptionsRequest,
      ),
      ClientToken: optionalKey(Schema_String),
      VirtualEdgeNetworkGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      SecondarySubnetId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest =
  typeof CreateVirtualEdgeNetworkGatewayRouteTableAssociationRequest.Type;

export const CreateVirtualEdgeNetworkGatewayRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VirtualEdgeNetworkGatewayRouteTableId: Schema_String,
      DryRun: optionalKey(Schema_Boolean),
      Routes: Schema_Array(VirtualEdgeNetworkGatewayRouteRequest),
    }).pipe(
      encodeKeys({
        Routes: "Route",
      }),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayRoutesRequest =
  typeof CreateVirtualEdgeNetworkGatewayRoutesRequest.Type;

export const CreateVirtualEdgeNetworkRouteServerPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      AmazonSideAsn: Schema_Number.check(Schema_isFinite()),
      BgpOptions: VirtualEdgeNetworkRouteServerPeerBgpOptionsRequest,
      DryRun: optionalKey(Schema_Boolean),
      Ipv4PeerAddressRange: optionalKey(Schema_String),
      Ipv6PeerAddressRange: optionalKey(Schema_String),
      SecondarySubnetId: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      RouteServerEndpoint: optionalKey(
        VirtualEdgeNetworkRouteServerPeerEndpoint1,
      ),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVirtualEdgeNetworkRouteServerPeerRequest =
  typeof CreateVirtualEdgeNetworkRouteServerPeerRequest.Type;

export const CreateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZone: optionalKey(Schema_String),
    AvailabilityZoneId: optionalKey(Schema_String),
    Encrypted: optionalKey(Schema_Boolean),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    KmsKeyId: optionalKey(Schema_String),
    OutpostArn: optionalKey(Schema_String),
    Size: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnapshotId: optionalKey(Schema_String),
    VolumeType: optionalKey(VolumeType1),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    MultiAttachEnabled: optionalKey(Schema_Boolean),
    Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    ClientToken: optionalKey(Schema_String),
    VolumePlacement: optionalKey(VolumePlacement1),
    VolumeInitializationRate: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    Operator: optionalKey(OperatorRequest),
    MultiAvailabilityZoneConfiguration: optionalKey(
      MultiAvailabilityZoneVolumeConfigurationRequest,
    ),
    TrimOnAttach: optionalKey(TrimOnAttach1),
    DryRun: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVolumeRequest = typeof CreateVolumeRequest.Type;

export const ModifyVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    VolumeId: Schema_String,
    Size: optionalKey(Schema_Number.check(Schema_isFinite())),
    VolumeType: optionalKey(VolumeType1),
    Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
    Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
    MultiAttachEnabled: optionalKey(Schema_Boolean),
    MultiAvailabilityZoneConfiguration: optionalKey(
      MultiAvailabilityZoneVolumeConfigurationModifyRequest,
    ),
    TrimOnAttach: optionalKey(TrimOnAttach1),
  }),
);

export type ModifyVolumeRequest = typeof ModifyVolumeRequest.Type;

export const CreateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    VpcEndpointType: optionalKey(VpcEndpointType1),
    VpcId: Schema_String,
    ServiceName: optionalKey(Schema_String),
    PolicyDocument: optionalKey(Schema_String),
    RouteTableIds: optionalKey(Schema_Array(Schema_String)),
    SubnetIds: optionalKey(Schema_Array(Schema_String)),
    SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    IpAddressType: optionalKey(IpAddressType1),
    DnsOptions: optionalKey(DnsOptionsSpecification),
    ClientToken: optionalKey(Schema_String),
    PrivateDnsEnabled: optionalKey(Schema_Boolean),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    SubnetConfigurations: optionalKey(Schema_Array(SubnetConfiguration)),
    ServiceNetworkArn: optionalKey(Schema_String),
    ResourceConfigurationArn: optionalKey(Schema_String),
    ServiceRegion: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      RouteTableIds: "RouteTableId",
      SubnetIds: "SubnetId",
      SecurityGroupIds: "SecurityGroupId",
      TagSpecifications: "TagSpecification",
      SubnetConfigurations: "SubnetConfiguration",
    }),
  ),
);

export type CreateVpcEndpointRequest = typeof CreateVpcEndpointRequest.Type;

export const ModifyVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    VpcEndpointId: Schema_String,
    ResetPolicy: optionalKey(Schema_Boolean),
    PolicyDocument: optionalKey(Schema_String),
    AddRouteTableIds: optionalKey(Schema_Array(Schema_String)),
    RemoveRouteTableIds: optionalKey(Schema_Array(Schema_String)),
    AddSubnetIds: optionalKey(Schema_Array(Schema_String)),
    RemoveSubnetIds: optionalKey(Schema_Array(Schema_String)),
    AddSecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    RemoveSecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    IpAddressType: optionalKey(IpAddressType1),
    DnsOptions: optionalKey(DnsOptionsSpecification),
    PrivateDnsEnabled: optionalKey(Schema_Boolean),
    SubnetConfigurations: optionalKey(Schema_Array(SubnetConfiguration)),
  }).pipe(
    encodeKeys({
      AddRouteTableIds: "AddRouteTableId",
      RemoveRouteTableIds: "RemoveRouteTableId",
      AddSubnetIds: "AddSubnetId",
      RemoveSubnetIds: "RemoveSubnetId",
      AddSecurityGroupIds: "AddSecurityGroupId",
      RemoveSecurityGroupIds: "RemoveSecurityGroupId",
      SubnetConfigurations: "SubnetConfiguration",
    }),
  ),
);

export type ModifyVpcEndpointRequest = typeof ModifyVpcEndpointRequest.Type;

export const CreateVpcPeeringConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PeerRegion: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      RequesterPeeringConnectionOptions: optionalKey(
        CreatePeeringConnectionOptionsRequest,
      ),
      DryRun: optionalKey(Schema_Boolean),
      VpcId: Schema_String,
      PeerVpcId: optionalKey(Schema_String),
      PeerOwnerId: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVpcPeeringConnectionRequest =
  typeof CreateVpcPeeringConnectionRequest.Type;

export const ModifyVpcPeeringConnectionOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccepterPeeringConnectionOptions: optionalKey(
        PeeringConnectionOptionsRequest,
      ),
      DryRun: optionalKey(Schema_Boolean),
      RequesterPeeringConnectionOptions: optionalKey(
        PeeringConnectionOptionsRequest,
      ),
      VpcPeeringConnectionId: Schema_String,
    }),
  );

export type ModifyVpcPeeringConnectionOptionsRequest =
  typeof ModifyVpcPeeringConnectionOptionsRequest.Type;

export const GetAwsNetworkPerformanceDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataQueries: optionalKey(Schema_Array(DataQuery)),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        DataQueries: "DataQuery",
      }),
    ),
  );

export type GetAwsNetworkPerformanceDataRequest =
  typeof GetAwsNetworkPerformanceDataRequest.Type;

export const ImportImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Architecture: optionalKey(Schema_String),
    ClientData: optionalKey(ClientData),
    ClientToken: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    DiskContainers: optionalKey(Schema_Array(ImageDiskContainer)),
    DryRun: optionalKey(Schema_Boolean),
    Encrypted: optionalKey(Schema_Boolean),
    Hypervisor: optionalKey(Schema_String),
    KmsKeyId: optionalKey(Schema_String),
    LicenseType: optionalKey(Schema_String),
    Platform: optionalKey(Schema_String),
    RoleName: optionalKey(Schema_String),
    LicenseSpecifications: optionalKey(
      Schema_Array(ImportImageLicenseConfigurationRequest),
    ),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    UsageOperation: optionalKey(Schema_String),
    BootMode: optionalKey(BootModeValues1),
  }).pipe(
    encodeKeys({
      DiskContainers: "DiskContainer",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ImportImageRequest = typeof ImportImageRequest.Type;

export const ImportSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientData: optionalKey(ClientData),
    ClientToken: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    DiskContainer: optionalKey(SnapshotDiskContainer),
    DryRun: optionalKey(Schema_Boolean),
    Encrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    RoleName: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ImportSnapshotRequest = typeof ImportSnapshotRequest.Type;

export const ModifyInstanceAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceDestCheck: optionalKey(AttributeBooleanValue1),
      EnclaveOptions: optionalKey(EnclaveOptionsRequest),
      DisableApiStop: optionalKey(AttributeBooleanValue1),
      DryRun: optionalKey(Schema_Boolean),
      InstanceId: Schema_String,
      Attribute: optionalKey(InstanceAttributeName),
      Value: optionalKey(Schema_String.annotate({ format: "password" })),
      BlockDeviceMappings: optionalKey(
        Schema_Array(InstanceBlockDeviceMappingSpecification),
      ),
      DisableApiTermination: optionalKey(AttributeBooleanValue1),
      InstanceType: optionalKey(AttributeValue1),
      Kernel: optionalKey(AttributeValue1),
      Ramdisk: optionalKey(AttributeValue1),
      UserData: optionalKey(SecureBlobAttributeValue),
      InstanceInitiatedShutdownBehavior: optionalKey(AttributeValue1),
      Groups: optionalKey(Schema_Array(Schema_String)),
      EbsOptimized: optionalKey(AttributeBooleanValue1),
      SriovNetSupport: optionalKey(AttributeValue1),
      EnaSupport: optionalKey(AttributeBooleanValue1),
    }).pipe(
      encodeKeys({
        BlockDeviceMappings: "BlockDeviceMapping",
        Groups: "GroupId",
      }),
    ),
);

export type ModifyInstanceAttributeRequest =
  typeof ModifyInstanceAttributeRequest.Type;

export const ModifyInstanceCapacityReservationAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: Schema_String,
      CapacityReservationSpecification: CapacityReservationSpecification,
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyInstanceCapacityReservationAttributesRequest =
  typeof ModifyInstanceCapacityReservationAttributesRequest.Type;

export const ModifyReservedInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReservedInstancesIds: Schema_Array(Schema_String),
      ClientToken: optionalKey(Schema_String),
      TargetConfigurations: Schema_Array(ReservedInstancesConfiguration1),
    }).pipe(
      encodeKeys({
        ReservedInstancesIds: "ReservedInstancesId",
        TargetConfigurations: "ReservedInstancesConfigurationSetItemType",
      }),
    ),
);

export type ModifyReservedInstancesRequest =
  typeof ModifyReservedInstancesRequest.Type;

export const ModifySecurityGroupRulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupId: Schema_String,
      SecurityGroupRules: Schema_Array(SecurityGroupRuleUpdate),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        SecurityGroupRules: "SecurityGroupRule",
      }),
    ),
);

export type ModifySecurityGroupRulesRequest =
  typeof ModifySecurityGroupRulesRequest.Type;

export const ModifyTransitGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TransitGatewayId: Schema_String,
      Description: optionalKey(Schema_String),
      Options: optionalKey(ModifyTransitGatewayOptions),
      DryRun: optionalKey(Schema_Boolean),
    }),
);

export type ModifyTransitGatewayRequest =
  typeof ModifyTransitGatewayRequest.Type;

export const ModifyVerifiedAccessEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessEndpointId: Schema_String,
      VerifiedAccessGroupId: optionalKey(Schema_String),
      LoadBalancerOptions: optionalKey(
        ModifyVerifiedAccessEndpointLoadBalancerOptions,
      ),
      NetworkInterfaceOptions: optionalKey(
        ModifyVerifiedAccessEndpointEniOptions,
      ),
      Description: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      RdsOptions: optionalKey(ModifyVerifiedAccessEndpointRdsOptions),
      CidrOptions: optionalKey(ModifyVerifiedAccessEndpointCidrOptions),
    }),
  );

export type ModifyVerifiedAccessEndpointRequest =
  typeof ModifyVerifiedAccessEndpointRequest.Type;

export const ModifyVerifiedAccessInstanceLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VerifiedAccessInstanceId: Schema_String,
      AccessLogs: VerifiedAccessLogOptions,
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
    }),
  );

export type ModifyVerifiedAccessInstanceLoggingConfigurationRequest =
  typeof ModifyVerifiedAccessInstanceLoggingConfigurationRequest.Type;

export const ImportInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    Description: optionalKey(Schema_String),
    LaunchSpecification: optionalKey(ImportInstanceLaunchSpecification),
    DiskImages: optionalKey(Schema_Array(DiskImage)),
    Platform: PlatformValues1,
  }).pipe(
    encodeKeys({
      DiskImages: "DiskImage",
    }),
  ),
);

export type ImportInstanceRequest = typeof ImportInstanceRequest.Type;

export const CreateClientVpnEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientCidrBlock: optionalKey(Schema_String),
      ServerCertificateArn: Schema_String,
      AuthenticationOptions: Schema_Array(ClientVpnAuthenticationRequest),
      ConnectionLogOptions: ConnectionLogOptions,
      DnsServers: optionalKey(Schema_Array(Schema_String)),
      TransportProtocol: optionalKey(TransportProtocol1),
      VpnPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      Description: optionalKey(Schema_String),
      SplitTunnel: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
      VpcId: optionalKey(Schema_String),
      SelfServicePortal: optionalKey(SelfServicePortal),
      ClientConnectOptions: optionalKey(ClientConnectOptions),
      SessionTimeoutHours: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClientLoginBannerOptions: optionalKey(ClientLoginBannerOptions),
      ClientRouteEnforcementOptions: optionalKey(ClientRouteEnforcementOptions),
      DisconnectOnSessionTimeout: optionalKey(Schema_Boolean),
      EndpointIpAddressType: optionalKey(EndpointIpAddressType1),
      TrafficIpAddressType: optionalKey(TrafficIpAddressType1),
      TransitGatewayConfiguration: optionalKey(
        TransitGatewayConfigurationInputStructure,
      ),
      DevicePostureOptions: optionalKey(DevicePostureOptions),
    }).pipe(
      encodeKeys({
        AuthenticationOptions: "Authentication",
        TagSpecifications: "TagSpecification",
        SecurityGroupIds: "SecurityGroupId",
      }),
    ),
);

export type CreateClientVpnEndpointRequest =
  typeof CreateClientVpnEndpointRequest.Type;

export const ModifyClientVpnEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientVpnEndpointId: Schema_String,
      ServerCertificateArn: optionalKey(Schema_String),
      ConnectionLogOptions: optionalKey(ConnectionLogOptions),
      DnsServers: optionalKey(DnsServersOptionsModifyStructure),
      VpnPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      Description: optionalKey(Schema_String),
      SplitTunnel: optionalKey(Schema_Boolean),
      DryRun: optionalKey(Schema_Boolean),
      SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
      VpcId: optionalKey(Schema_String),
      SelfServicePortal: optionalKey(SelfServicePortal),
      ClientConnectOptions: optionalKey(ClientConnectOptions),
      SessionTimeoutHours: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClientLoginBannerOptions: optionalKey(ClientLoginBannerOptions),
      ClientRouteEnforcementOptions: optionalKey(ClientRouteEnforcementOptions),
      DisconnectOnSessionTimeout: optionalKey(Schema_Boolean),
      TransitGatewayConfiguration: optionalKey(
        TransitGatewayConfigurationInputStructure,
      ),
      DevicePostureOptions: optionalKey(DevicePostureOptions),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
      }),
    ),
);

export type ModifyClientVpnEndpointRequest =
  typeof ModifyClientVpnEndpointRequest.Type;

export const CreateIpamPrefixListResolverRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamId: Schema_String,
      Description: optionalKey(Schema_String),
      AddressFamily: AddressFamily1,
      Rules: optionalKey(Schema_Array(IpamPrefixListResolverRuleRequest)),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        Rules: "Rule",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateIpamPrefixListResolverRequest =
  typeof CreateIpamPrefixListResolverRequest.Type;

export const ModifyIpamPrefixListResolverRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      IpamPrefixListResolverId: Schema_String,
      Description: optionalKey(Schema_String),
      Rules: optionalKey(Schema_Array(IpamPrefixListResolverRuleRequest)),
    }).pipe(
      encodeKeys({
        Rules: "Rule",
      }),
    ),
  );

export type ModifyIpamPrefixListResolverRequest =
  typeof ModifyIpamPrefixListResolverRequest.Type;

export const CreateNetworkingFlexCostAllocationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkResourceType: FlexCostAllocationNetworkResourceType1,
      NatFcaPolicyDocument: optionalKey(NatFlexCostAllocationPolicyDocument1),
      InstanceFcaPolicyDocument: optionalKey(
        InstanceFlexCostAllocationPolicyDocument1,
      ),
      PcxFcaPolicyDocument: optionalKey(PcxFlexCostAllocationPolicyDocument1),
      ShowBackEnabled: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type CreateNetworkingFlexCostAllocationPolicyRequest =
  typeof CreateNetworkingFlexCostAllocationPolicyRequest.Type;

export const ModifyNetworkingFlexCostAllocationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FcaPolicyId: Schema_String.check(
        isMinCodePoints(22),
        isMaxCodePoints(22),
        schemaPattern,
      ),
      NatFcaPolicyDocument: optionalKey(NatFlexCostAllocationPolicyDocument1),
      InstanceFcaPolicyDocument: optionalKey(
        InstanceFlexCostAllocationPolicyDocument1,
      ),
      PcxFcaPolicyDocument: optionalKey(PcxFlexCostAllocationPolicyDocument1),
      ShowBackEnabled: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyNetworkingFlexCostAllocationPolicyRequest =
  typeof ModifyNetworkingFlexCostAllocationPolicyRequest.Type;

export const DescribeImageReferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImageIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      IncludeAllResourceTypes: optionalKey(Schema_Boolean),
      ResourceTypes: optionalKey(Schema_Array(ResourceTypeRequest)),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
        ),
      ),
    }).pipe(
      encodeKeys({
        ImageIds: "ImageId",
        ResourceTypes: "ResourceType",
      }),
    ),
);

export type DescribeImageReferencesRequest =
  typeof DescribeImageReferencesRequest.Type;

export const GetCapacityManagerMetricDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricNames: Schema_Array(Metric1).check(isMinLength(0), isMaxLength(40)),
      StartTime: Schema_String.annotate({ format: "date-time" }),
      EndTime: Schema_String.annotate({ format: "date-time" }),
      Period: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
      ),
      GroupBy: optionalKey(
        Schema_Array(GroupBy).check(isMinLength(0), isMaxLength(20)),
      ),
      FilterBy: optionalKey(
        Schema_Array(CapacityManagerCondition).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        MetricNames: "MetricName",
      }),
    ),
  );

export type GetCapacityManagerMetricDataRequest =
  typeof GetCapacityManagerMetricDataRequest.Type;

export const GetCapacityManagerMetricDimensionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupBy: Schema_Array(GroupBy).check(isMinLength(0), isMaxLength(20)),
      FilterBy: optionalKey(
        Schema_Array(CapacityManagerCondition).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      StartTime: Schema_String.annotate({ format: "date-time" }),
      EndTime: Schema_String.annotate({ format: "date-time" }),
      MetricNames: Schema_Array(Metric1).check(isMinLength(0), isMaxLength(40)),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        MetricNames: "MetricName",
      }),
    ),
  );

export type GetCapacityManagerMetricDimensionsRequest =
  typeof GetCapacityManagerMetricDimensionsRequest.Type;

export const GetFlowLogsIntegrationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      FlowLogId: Schema_String,
      ConfigDeliveryS3DestinationArn: Schema_String,
      IntegrateServices: IntegrateServices,
    }).pipe(
      encodeKeys({
        IntegrateServices: "IntegrateService",
      }),
    ),
  );

export type GetFlowLogsIntegrationTemplateRequest =
  typeof GetFlowLogsIntegrationTemplateRequest.Type;

export const ModifyFpgaImageAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      FpgaImageId: Schema_String,
      Attribute: optionalKey(FpgaImageAttributeName),
      OperationType: optionalKey(OperationType),
      UserIds: optionalKey(Schema_Array(Schema_String)),
      UserGroups: optionalKey(Schema_Array(Schema_String)),
      ProductCodes: optionalKey(Schema_Array(Schema_String)),
      LoadPermission: optionalKey(LoadPermissionModifications),
      Description: optionalKey(Schema_String),
      Name: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        UserIds: "UserId",
        UserGroups: "UserGroup",
        ProductCodes: "ProductCode",
      }),
    ),
);

export type ModifyFpgaImageAttributeRequest =
  typeof ModifyFpgaImageAttributeRequest.Type;

export const ModifyImageAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attribute: optionalKey(Schema_String),
      Description: optionalKey(AttributeValue1),
      ImageId: Schema_String,
      LaunchPermission: optionalKey(LaunchPermissionModifications),
      OperationType: optionalKey(OperationType),
      ProductCodes: optionalKey(Schema_Array(Schema_String)),
      UserGroups: optionalKey(Schema_Array(Schema_String)),
      UserIds: optionalKey(Schema_Array(Schema_String)),
      Value: optionalKey(Schema_String),
      OrganizationArns: optionalKey(Schema_Array(Schema_String)),
      OrganizationalUnitArns: optionalKey(Schema_Array(Schema_String)),
      ImdsSupport: optionalKey(AttributeValue1),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ProductCodes: "ProductCode",
        UserGroups: "UserGroup",
        UserIds: "UserId",
        OrganizationArns: "OrganizationArn",
        OrganizationalUnitArns: "OrganizationalUnitArn",
      }),
    ),
);

export type ModifyImageAttributeRequest =
  typeof ModifyImageAttributeRequest.Type;

export const ModifySnapshotAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attribute: optionalKey(SnapshotAttributeName),
      CreateVolumePermission: optionalKey(CreateVolumePermissionModifications),
      GroupNames: optionalKey(Schema_Array(Schema_String)),
      OperationType: optionalKey(OperationType),
      SnapshotId: Schema_String,
      UserIds: optionalKey(Schema_Array(Schema_String)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        GroupNames: "UserGroup",
        UserIds: "UserId",
      }),
    ),
);

export type ModifySnapshotAttributeRequest =
  typeof ModifySnapshotAttributeRequest.Type;

export const ModifyVpnTunnelOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpnConnectionId: Schema_String,
      VpnTunnelOutsideIpAddress: Schema_String,
      TunnelOptions: ModifyVpnTunnelOptionsSpecification,
      DryRun: optionalKey(Schema_Boolean),
      SkipTunnelReplacement: optionalKey(Schema_Boolean),
      PreSharedKeyStorage: optionalKey(Schema_String),
    }),
);

export type ModifyVpnTunnelOptionsRequest =
  typeof ModifyVpnTunnelOptionsRequest.Type;

export const ReplaceImageCriteriaInAllowedImagesSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ImageCriteria: optionalKey(Schema_Array(ImageCriterionRequest)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        ImageCriteria: "ImageCriterion",
      }),
    ),
  );

export type ReplaceImageCriteriaInAllowedImagesSettingsRequest =
  typeof ReplaceImageCriteriaInAllowedImagesSettingsRequest.Type;

export const RunScheduledInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(Schema_String),
      DryRun: optionalKey(Schema_Boolean),
      InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      LaunchSpecification: ScheduledInstancesLaunchSpecification,
      ScheduledInstanceId: Schema_String,
    }),
);

export type RunScheduledInstancesRequest =
  typeof RunScheduledInstancesRequest.Type;

export const CreateNetworkInsightsAccessScopeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MatchPaths: optionalKey(Schema_Array(AccessScopePathRequest)),
      ExcludePaths: optionalKey(Schema_Array(AccessScopePathRequest)),
      ClientToken: Schema_String,
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        MatchPaths: "MatchPath",
        ExcludePaths: "ExcludePath",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateNetworkInsightsAccessScopeRequest =
  typeof CreateNetworkInsightsAccessScopeRequest.Type;

export const CreateVpnConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomerGatewayId: Schema_String,
    Type: Schema_String,
    VpnGatewayId: optionalKey(Schema_String),
    TransitGatewayId: optionalKey(Schema_String),
    VpnConcentratorId: optionalKey(Schema_String),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    PreSharedKeyStorage: optionalKey(Schema_String),
    DryRun: optionalKey(Schema_Boolean),
    Options: optionalKey(VpnConnectionOptionsSpecification),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVpnConnectionRequest = typeof CreateVpnConnectionRequest.Type;

export const CreateCapacityReservationFleetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllocationStrategy: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      InstanceTypeSpecifications: optionalKey(
        Schema_Array(ReservationFleetInstanceSpecification),
      ),
      InstanceRequirements: optionalKey(InstanceRequirementsRequest1),
      AvailabilityZone: optionalKey(Schema_String),
      AvailabilityZoneId: optionalKey(Schema_String),
      Tenancy: optionalKey(FleetCapacityReservationTenancy1),
      TotalTargetCapacity: Schema_Number.check(Schema_isFinite()),
      EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      InstanceMatchCriteria: optionalKey(FleetInstanceMatchCriteria1),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceTypeSpecifications: "InstanceTypeSpecification",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateCapacityReservationFleetRequest =
  typeof CreateCapacityReservationFleetRequest.Type;

export const GetInstanceTypesFromInstanceRequirementsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ArchitectureTypes: Schema_Array(ArchitectureType1).check(
        isMinLength(0),
        isMaxLength(3),
      ),
      VirtualizationTypes: Schema_Array(VirtualizationType1).check(
        isMinLength(0),
        isMaxLength(2),
      ),
      InstanceRequirements: InstanceRequirementsRequest1,
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(Schema_String),
      Context: optionalKey(Schema_String),
    }).pipe(
      encodeKeys({
        ArchitectureTypes: "ArchitectureType",
        VirtualizationTypes: "VirtualizationType",
      }),
    ),
  );

export type GetInstanceTypesFromInstanceRequirementsRequest =
  typeof GetInstanceTypesFromInstanceRequirementsRequest.Type;

export const CreateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    SnapshotLocation: optionalKey(SnapshotLocationEnum),
    BootModeOverride: optionalKey(BootModeOverrideValues),
    DryRun: optionalKey(Schema_Boolean),
    InstanceId: Schema_String,
    Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(128)),
    Description: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    NoReboot: optionalKey(Schema_Boolean),
    BlockDeviceMappings: optionalKey(Schema_Array(BlockDeviceMapping1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
      BlockDeviceMappings: "BlockDeviceMapping",
    }),
  ),
);

export type CreateImageRequest = typeof CreateImageRequest.Type;

export const RegisterImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageLocation: optionalKey(Schema_String),
    BillingProducts: optionalKey(Schema_Array(Schema_String)),
    BootMode: optionalKey(BootModeValues1),
    TpmSupport: optionalKey(TpmSupportValues1),
    UefiData: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(64000),
      ),
    ),
    ImdsSupport: optionalKey(ImdsSupportValues1),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    DryRun: optionalKey(Schema_Boolean),
    Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(128)),
    Description: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    Architecture: optionalKey(ArchitectureValues1),
    KernelId: optionalKey(Schema_String),
    RamdiskId: optionalKey(Schema_String),
    RootDeviceName: optionalKey(Schema_String),
    BlockDeviceMappings: optionalKey(Schema_Array(BlockDeviceMapping1)),
    VirtualizationType: optionalKey(Schema_String),
    SriovNetSupport: optionalKey(Schema_String),
    EnaSupport: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      BillingProducts: "BillingProduct",
      TagSpecifications: "TagSpecification",
      BlockDeviceMappings: "BlockDeviceMapping",
    }),
  ),
);

export type RegisterImageRequest = typeof RegisterImageRequest.Type;

export const RunInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlockDeviceMappings: optionalKey(Schema_Array(BlockDeviceMapping1)),
    ImageId: optionalKey(Schema_String),
    InstanceType: optionalKey(InstanceType1),
    Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    Ipv6Addresses: optionalKey(Schema_Array(InstanceIpv6Address1)),
    KernelId: optionalKey(Schema_String),
    KeyName: optionalKey(Schema_String),
    MaxCount: Schema_Number.check(Schema_isFinite()),
    MinCount: Schema_Number.check(Schema_isFinite()),
    Monitoring: optionalKey(RunInstancesMonitoringEnabled1),
    Placement: optionalKey(Placement1),
    RamdiskId: optionalKey(Schema_String),
    SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    SecurityGroups: optionalKey(Schema_Array(Schema_String)),
    SubnetId: optionalKey(Schema_String),
    UserData: optionalKey(Schema_String.annotate({ format: "password" })),
    ElasticGpuSpecification: optionalKey(Schema_Array(ElasticGpuSpecification)),
    ElasticInferenceAccelerators: optionalKey(
      Schema_Array(ElasticInferenceAccelerator),
    ),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    LaunchTemplate: optionalKey(LaunchTemplateSpecification),
    InstanceMarketOptions: optionalKey(InstanceMarketOptionsRequest),
    CreditSpecification: optionalKey(CreditSpecificationRequest),
    CpuOptions: optionalKey(CpuOptionsRequest),
    CapacityReservationSpecification: optionalKey(
      CapacityReservationSpecification,
    ),
    HibernationOptions: optionalKey(HibernationOptionsRequest),
    LicenseSpecifications: optionalKey(
      Schema_Array(LicenseConfigurationRequest),
    ),
    MetadataOptions: optionalKey(InstanceMetadataOptionsRequest),
    EnclaveOptions: optionalKey(EnclaveOptionsRequest),
    PrivateDnsNameOptions: optionalKey(PrivateDnsNameOptionsRequest),
    MaintenanceOptions: optionalKey(InstanceMaintenanceOptionsRequest),
    DisableApiStop: optionalKey(Schema_Boolean),
    EnablePrimaryIpv6: optionalKey(Schema_Boolean),
    NetworkPerformanceOptions: optionalKey(
      InstanceNetworkPerformanceOptionsRequest,
    ),
    Operator: optionalKey(OperatorRequest),
    SecondaryInterfaces: optionalKey(
      Schema_Array(InstanceSecondaryInterfaceSpecificationRequest),
    ),
    DryRun: optionalKey(Schema_Boolean),
    DisableApiTermination: optionalKey(Schema_Boolean),
    InstanceInitiatedShutdownBehavior: optionalKey(ShutdownBehavior1),
    PrivateIpAddress: optionalKey(Schema_String),
    ClientToken: optionalKey(Schema_String),
    AdditionalInfo: optionalKey(Schema_String),
    NetworkInterfaces: optionalKey(
      Schema_Array(InstanceNetworkInterfaceSpecification1),
    ),
    IamInstanceProfile: optionalKey(IamInstanceProfileSpecification1),
    EbsOptimized: optionalKey(Schema_Boolean),
  }).pipe(
    encodeKeys({
      BlockDeviceMappings: "BlockDeviceMapping",
      Ipv6Addresses: "Ipv6Address",
      SecurityGroupIds: "SecurityGroupId",
      SecurityGroups: "SecurityGroup",
      ElasticInferenceAccelerators: "ElasticInferenceAccelerator",
      TagSpecifications: "TagSpecification",
      LicenseSpecifications: "LicenseSpecification",
      SecondaryInterfaces: "SecondaryInterface",
      NetworkInterfaces: "NetworkInterface",
    }),
  ),
);

export type RunInstancesRequest = typeof RunInstancesRequest.Type;

export const CreateLaunchTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      LaunchTemplateName: Schema_String,
      VersionDescription: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
      LaunchTemplateData: RequestLaunchTemplateData,
      Operator: optionalKey(OperatorRequest),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateLaunchTemplateRequest =
  typeof CreateLaunchTemplateRequest.Type;

export const CreateLaunchTemplateVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DryRun: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(Schema_String),
      LaunchTemplateId: optionalKey(Schema_String),
      LaunchTemplateName: optionalKey(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
      SourceVersion: optionalKey(Schema_String),
      VersionDescription: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
      LaunchTemplateData: RequestLaunchTemplateData,
      ResolveAlias: optionalKey(Schema_Boolean),
    }),
  );

export type CreateLaunchTemplateVersionRequest =
  typeof CreateLaunchTemplateVersionRequest.Type;

export const GetCapacityManagerSupportabilityScoresRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MarketType: SupportabilityMarketType,
      CapacityAmount: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      CapacityUnit: CapacityUnit,
      CapacityAvailabilityZoneIds: Schema_Array(Schema_String).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      InstanceTypes: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
      ),
      InstanceRequirementsWithMetadata: optionalKey(
        InstanceRequirementsWithMetadataRequest,
      ),
      DryRun: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        CapacityAvailabilityZoneIds: "CapacityAvailabilityZoneId",
        InstanceTypes: "InstanceType",
      }),
    ),
  );

export type GetCapacityManagerSupportabilityScoresRequest =
  typeof GetCapacityManagerSupportabilityScoresRequest.Type;

export const GetSpotPlacementScoresRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceTypes: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(1000)),
      ),
      TargetCapacity: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2000000000).annotate({
          expected: "a value less than or equal to 2000000000",
        }),
      ),
      TargetCapacityUnitType: optionalKey(TargetCapacityUnitType1),
      SingleAvailabilityZone: optionalKey(Schema_Boolean),
      RegionNames: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
      InstanceRequirementsWithMetadata: optionalKey(
        InstanceRequirementsWithMetadataRequest,
      ),
      DryRun: optionalKey(Schema_Boolean),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      IncludeLocalZones: optionalKey(Schema_Boolean),
    }).pipe(
      encodeKeys({
        InstanceTypes: "InstanceType",
        RegionNames: "RegionName",
      }),
    ),
);

export type GetSpotPlacementScoresRequest =
  typeof GetSpotPlacementScoresRequest.Type;

export const RequestSpotInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LaunchSpecification: optionalKey(RequestSpotLaunchSpecification),
      TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
      InstanceInterruptionBehavior: optionalKey(InstanceInterruptionBehavior1),
      DryRun: optionalKey(Schema_Boolean),
      SpotPrice: optionalKey(Schema_String),
      ClientToken: optionalKey(Schema_String),
      InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Type: optionalKey(SpotInstanceType1),
      ValidFrom: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ValidUntil: optionalKey(Schema_String.annotate({ format: "date-time" })),
      LaunchGroup: optionalKey(Schema_String),
      AvailabilityZoneGroup: optionalKey(Schema_String),
      BlockDurationMinutes: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type RequestSpotInstancesRequest =
  typeof RequestSpotInstancesRequest.Type;

export const CreateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    ClientToken: optionalKey(Schema_String),
    SpotOptions: optionalKey(SpotOptionsRequest),
    OnDemandOptions: optionalKey(OnDemandOptionsRequest),
    ReservedCapacityOptions: optionalKey(ReservedCapacityOptionsRequest),
    ExcessCapacityTerminationPolicy: optionalKey(
      FleetExcessCapacityTerminationPolicy1,
    ),
    LaunchTemplateConfigs: Schema_Array(FleetLaunchTemplateConfigRequest).check(
      isMinLength(0),
      isMaxLength(50),
    ),
    TargetCapacitySpecification: TargetCapacitySpecificationRequest,
    TerminateInstancesWithExpiration: optionalKey(Schema_Boolean),
    Type: optionalKey(FleetType1),
    ValidFrom: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ValidUntil: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ReplaceUnhealthyInstances: optionalKey(Schema_Boolean),
    TagSpecifications: optionalKey(Schema_Array(TagSpecification1)),
    Context: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateFleetRequest = typeof CreateFleetRequest.Type;

export const ModifyFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    ExcessCapacityTerminationPolicy: optionalKey(
      FleetExcessCapacityTerminationPolicy1,
    ),
    LaunchTemplateConfigs: optionalKey(
      Schema_Array(FleetLaunchTemplateConfigRequest).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    FleetId: Schema_String,
    TargetCapacitySpecification: optionalKey(
      TargetCapacitySpecificationRequest,
    ),
    Context: optionalKey(Schema_String),
  }).pipe(
    encodeKeys({
      LaunchTemplateConfigs: "LaunchTemplateConfig",
    }),
  ),
);

export type ModifyFleetRequest = typeof ModifyFleetRequest.Type;

export const ModifySpotFleetRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LaunchTemplateConfigs: optionalKey(Schema_Array(LaunchTemplateConfig1)),
      OnDemandTargetCapacity: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Context: optionalKey(Schema_String),
      SpotFleetRequestId: Schema_String,
      TargetCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      ExcessCapacityTerminationPolicy: optionalKey(
        ExcessCapacityTerminationPolicy1,
      ),
    }).pipe(
      encodeKeys({
        LaunchTemplateConfigs: "LaunchTemplateConfig",
      }),
    ),
);

export type ModifySpotFleetRequestRequest =
  typeof ModifySpotFleetRequestRequest.Type;

export const RequestSpotFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DryRun: optionalKey(Schema_Boolean),
    SpotFleetRequestConfig: SpotFleetRequestConfigData1,
  }),
);

export type RequestSpotFleetRequest = typeof RequestSpotFleetRequest.Type;
