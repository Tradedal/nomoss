// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import * as Schema from "effect/Schema";
import { encodeKeys } from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_9,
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
  BlockDeviceMapping1,
  BootModeOverrideValues,
  BootModeValues1,
  CallerRole,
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
  ModifyTransitGatewayVpcAttachmentRequestOptions,
  ModifyVerifiedAccessEndpointCidrOptions,
  ModifyVerifiedAccessEndpointEniOptions,
  ModifyVerifiedAccessEndpointLoadBalancerOptions,
  ModifyVerifiedAccessEndpointRdsOptions,
  ModifyVerifiedAccessNativeApplicationOidcOptions,
  ModifyVerifiedAccessTrustProviderDeviceOptions,
  ModifyVerifiedAccessTrustProviderOidcOptions,
  ModifyVpnTunnelOptionsSpecification,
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
  PeeringConnectionOptionsRequest,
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
  SecondaryNetworkType1,
  SecureBlobAttributeValue,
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
  TrustProviderType1,
  UnlimitedSupportedInstanceFamily1,
  UserTrustProviderType1,
  VerificationMethod,
  VerifiedAccessEndpointAttachmentType1,
  VerifiedAccessEndpointType1,
  VerifiedAccessLogOptions,
  VerifiedAccessSseSpecificationRequest,
  VirtualizationType1,
  VolumeAttributeName,
  VolumeDetail,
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      CapacityReservationId: Schema.String,
    }),
  );

export type AcceptCapacityReservationBillingOwnershipRequest =
  typeof AcceptCapacityReservationBillingOwnershipRequest.Type;

export const AcceptTransitGatewayClientVpnAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayAttachmentId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AcceptTransitGatewayClientVpnAttachmentRequest =
  typeof AcceptTransitGatewayClientVpnAttachmentRequest.Type;

export const AcceptTransitGatewayMulticastDomainAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
      TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
      SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AcceptTransitGatewayMulticastDomainAssociationsRequest =
  typeof AcceptTransitGatewayMulticastDomainAssociationsRequest.Type;

export const AcceptTransitGatewayPeeringAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type AcceptTransitGatewayPeeringAttachmentRequest =
  typeof AcceptTransitGatewayPeeringAttachmentRequest.Type;

export const AcceptTransitGatewayVpcAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type AcceptTransitGatewayVpcAttachmentRequest =
  typeof AcceptTransitGatewayVpcAttachmentRequest.Type;

export const AcceptVpcEndpointConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.String,
      VpcEndpointIds: Schema.Array(Schema.String),
    }).pipe(
      encodeKeys({
        VpcEndpointIds: "VpcEndpointId",
      }),
    ),
  );

export type AcceptVpcEndpointConnectionsRequest =
  typeof AcceptVpcEndpointConnectionsRequest.Type;

export const AcceptVpcPeeringConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcPeeringConnectionId: Schema.String,
    }),
  );

export type AcceptVpcPeeringConnectionRequest =
  typeof AcceptVpcPeeringConnectionRequest.Type;

export const AdvertiseByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Cidr: Schema.String,
    Asn: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    NetworkBorderGroup: Schema.optionalKey(Schema.String),
  }),
);

export type AdvertiseByoipCidrRequest = typeof AdvertiseByoipCidrRequest.Type;

export const ApplySecurityGroupsToClientVpnTargetNetworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      VpcId: Schema.String,
      SecurityGroupIds: Schema.Array(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
      }),
    ),
  );

export type ApplySecurityGroupsToClientVpnTargetNetworkRequest =
  typeof ApplySecurityGroupsToClientVpnTargetNetworkRequest.Type;

export const AssignIpv6AddressesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Ipv6PrefixCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Ipv6Prefixes: Schema.optionalKey(Schema.Array(Schema.String)),
    NetworkInterfaceId: Schema.String,
    Ipv6Addresses: Schema.optionalKey(Schema.Array(Schema.String)),
    Ipv6AddressCount: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
  }).pipe(
    encodeKeys({
      Ipv6Prefixes: "Ipv6Prefix",
    }),
  ),
);

export type AssignIpv6AddressesRequest = typeof AssignIpv6AddressesRequest.Type;

export const AssignPrivateIpAddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv4Prefixes: Schema.optionalKey(Schema.Array(Schema.String)),
      Ipv4PrefixCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      NetworkInterfaceId: Schema.String,
      PrivateIpAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
      SecondaryPrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      AllowReassignment: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      NatGatewayId: Schema.String,
      PrivateIpAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
      PrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(31).annotate({
            expected: "a value less than or equal to 31",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        PrivateIpAddresses: "PrivateIpAddress",
      }),
    ),
  );

export type AssignPrivateNatGatewayAddressRequest =
  typeof AssignPrivateNatGatewayAddressRequest.Type;

export const AssociateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AllocationId: Schema.optionalKey(Schema.String),
    InstanceId: Schema.optionalKey(Schema.String),
    PublicIp: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    NetworkInterfaceId: Schema.optionalKey(Schema.String),
    PrivateIpAddress: Schema.optionalKey(Schema.String),
    AllowReassociation: Schema.optionalKey(Schema.Boolean),
  }),
);

export type AssociateAddressRequest = typeof AssociateAddressRequest.Type;

export const AssociateCapacityReservationBillingOwnerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      CapacityReservationId: Schema.String,
      UnusedReservationBillingOwnerId: Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(12),
        schemaPattern_3,
      ),
    }),
  );

export type AssociateCapacityReservationBillingOwnerRequest =
  typeof AssociateCapacityReservationBillingOwnerRequest.Type;

export const AssociateClientVpnTargetNetworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      SubnetId: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
    }),
  );

export type AssociateClientVpnTargetNetworkRequest =
  typeof AssociateClientVpnTargetNetworkRequest.Type;

export const AssociateDhcpOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DhcpOptionsId: Schema.String,
      VpcId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type AssociateDhcpOptionsRequest =
  typeof AssociateDhcpOptionsRequest.Type;

export const AssociateEnclaveCertificateIamRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CertificateArn: Schema.String,
      RoleArn: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AssociateEnclaveCertificateIamRoleRequest =
  typeof AssociateEnclaveCertificateIamRoleRequest.Type;

export const AssociateIpamByoasnRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Asn: Schema.String,
    Cidr: Schema.String,
  }),
);

export type AssociateIpamByoasnRequest = typeof AssociateIpamByoasnRequest.Type;

export const AssociateNatGatewayAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NatGatewayId: Schema.String,
      AllocationIds: Schema.Array(Schema.String),
      PrivateIpAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      RouteServerId: Schema.String,
      VpcId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type AssociateRouteServerRequest =
  typeof AssociateRouteServerRequest.Type;

export const AssociateRouteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GatewayId: Schema.optionalKey(Schema.String),
    PublicIpv4Pool: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    SubnetId: Schema.optionalKey(Schema.String),
    RouteTableId: Schema.String,
  }),
);

export type AssociateRouteTableRequest = typeof AssociateRouteTableRequest.Type;

export const AssociateSecurityGroupVpcRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GroupId: Schema.String,
      VpcId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AssociateSecurityGroupVpcRequest =
  typeof AssociateSecurityGroupVpcRequest.Type;

export const AssociateSubnetCidrBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
      Ipv6NetmaskLength: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SubnetId: Schema.String,
      Ipv6CidrBlock: Schema.optionalKey(Schema.String),
    }),
);

export type AssociateSubnetCidrBlockRequest =
  typeof AssociateSubnetCidrBlockRequest.Type;

export const AssociateTransitGatewayMulticastDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMulticastDomainId: Schema.String,
      TransitGatewayAttachmentId: Schema.String,
      SubnetIds: Schema.Array(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AssociateTransitGatewayMulticastDomainRequest =
  typeof AssociateTransitGatewayMulticastDomainRequest.Type;

export const AssociateTransitGatewayPolicyTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayPolicyTableId: Schema.String,
      TransitGatewayAttachmentId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AssociateTransitGatewayPolicyTableRequest =
  typeof AssociateTransitGatewayPolicyTableRequest.Type;

export const AssociateTransitGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      TransitGatewayAttachmentId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AssociateTransitGatewayRouteTableRequest =
  typeof AssociateTransitGatewayRouteTableRequest.Type;

export const AssociateTrunkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BranchInterfaceId: Schema.String,
      TrunkInterfaceId: Schema.String,
      VlanId: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      GreKey: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type AssociateTrunkInterfaceRequest =
  typeof AssociateTrunkInterfaceRequest.Type;

export const AssociateVpcCidrBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CidrBlock: Schema.optionalKey(Schema.String),
      Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(Schema.String),
      Ipv6Pool: Schema.optionalKey(Schema.String),
      Ipv6CidrBlock: Schema.optionalKey(Schema.String),
      Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
      Ipv4NetmaskLength: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
      Ipv6NetmaskLength: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      VpcId: Schema.String,
      AmazonProvidedIpv6CidrBlock: Schema.optionalKey(Schema.Boolean),
    }),
);

export type AssociateVpcCidrBlockRequest =
  typeof AssociateVpcCidrBlockRequest.Type;

export const AttachClassicLinkVpcRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      VpcId: Schema.String,
      Groups: Schema.Array(Schema.String),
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
    Schema.Struct({
      ImageId: Schema.String,
      WatermarkName: Schema.String.check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(128),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type AttachImageWatermarkRequest =
  typeof AttachImageWatermarkRequest.Type;

export const AttachInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InternetGatewayId: Schema.String,
      VpcId: Schema.String,
    }),
);

export type AttachInternetGatewayRequest =
  typeof AttachInternetGatewayRequest.Type;

export const AttachVerifiedAccessTrustProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessInstanceId: Schema.String,
      VerifiedAccessTrustProviderId: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AttachVerifiedAccessTrustProviderRequest =
  typeof AttachVerifiedAccessTrustProviderRequest.Type;

export const AttachVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Device: Schema.String,
    InstanceId: Schema.String,
    VolumeId: Schema.String,
    EbsCardIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type AttachVolumeRequest = typeof AttachVolumeRequest.Type;

export const AttachVpnGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcId: Schema.String,
    VpnGatewayId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type AttachVpnGatewayRequest = typeof AttachVpnGatewayRequest.Type;

export const AuthorizeClientVpnIngressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      TargetNetworkCidr: Schema.String,
      AccessGroupId: Schema.optionalKey(Schema.String),
      AuthorizeAllGroups: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type AuthorizeClientVpnIngressRequest =
  typeof AuthorizeClientVpnIngressRequest.Type;

export const BatchModifyIpamRoutingPolicyRegistrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
      DeltaJson: Schema.String,
      Force: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type BatchModifyIpamRoutingPolicyRegistrationsRequest =
  typeof BatchModifyIpamRoutingPolicyRegistrationsRequest.Type;

export const CancelBundleTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BundleId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CancelBundleTaskRequest = typeof CancelBundleTaskRequest.Type;

export const CancelCapacityReservationFleetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      CapacityReservationFleetIds: Schema.Array(Schema.String),
    }).pipe(
      encodeKeys({
        CapacityReservationFleetIds: "CapacityReservationFleetId",
      }),
    ),
  );

export type CancelCapacityReservationFleetsRequest =
  typeof CancelCapacityReservationFleetsRequest.Type;

export const CancelConversionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    ConversionTaskId: Schema.String,
    ReasonMessage: Schema.optionalKey(Schema.String),
  }),
);

export type CancelConversionRequest = typeof CancelConversionRequest.Type;

export const CancelDeclarativePoliciesReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ReportId: Schema.String,
    }),
  );

export type CancelDeclarativePoliciesReportRequest =
  typeof CancelDeclarativePoliciesReportRequest.Type;

export const CancelExportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportTaskId: Schema.String,
  }),
);

export type CancelExportTaskRequest = typeof CancelExportTaskRequest.Type;

export const CancelImageLaunchPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ImageId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CancelImageLaunchPermissionRequest =
  typeof CancelImageLaunchPermissionRequest.Type;

export const CancelImportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CancelReason: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    ImportTaskId: Schema.optionalKey(Schema.String),
  }),
);

export type CancelImportTaskRequest = typeof CancelImportTaskRequest.Type;

export const CancelReservedInstancesListingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReservedInstancesListingId: Schema.String,
    }),
  );

export type CancelReservedInstancesListingRequest =
  typeof CancelReservedInstancesListingRequest.Type;

export const CancelSpotFleetRequestsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      SpotFleetRequestIds: Schema.Array(Schema.String),
      TerminateInstances: Schema.Boolean,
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      SpotInstanceRequestIds: Schema.Array(Schema.String),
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
    Schema.Struct({
      InstanceId: Schema.String,
      ProductCode: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ConfirmProductInstanceRequest =
  typeof ConfirmProductInstanceRequest.Type;

export const CopyFpgaImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    SourceFpgaImageId: Schema.String,
    Description: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    SourceRegion: Schema.String,
    ClientToken: Schema.optionalKey(Schema.String),
  }),
);

export type CopyFpgaImageRequest = typeof CopyFpgaImageRequest.Type;

export const CreateClientVpnRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      DestinationCidrBlock: Schema.String,
      TargetVpcSubnetId: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type CreateClientVpnRouteRequest =
  typeof CreateClientVpnRouteRequest.Type;

export const CreateCoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Cidr: Schema.String,
    CoipPoolId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateCoipCidrRequest = typeof CreateCoipCidrRequest.Type;

export const CreateDefaultSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityZone: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Ipv6Native: Schema.optionalKey(Schema.Boolean),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
  }),
);

export type CreateDefaultSubnetRequest = typeof CreateDefaultSubnetRequest.Type;

export const CreateDefaultVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateDefaultVpcRequest = typeof CreateDefaultVpcRequest.Type;

export const CreateIpamRoutingPolicyRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
      Cidr: Schema.String,
      Asns: Schema.Array(Schema.String),
      PermitMoreSpecificAnnouncements: Schema.optionalKey(Schema.Boolean),
      MaxLength: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(48).annotate({
            expected: "a value less than or equal to 48",
          }),
        ),
      ),
      Description: Schema.optionalKey(Schema.String),
      Force: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DestinationCidrBlock: Schema.optionalKey(Schema.String),
      LocalGatewayRouteTableId: Schema.String,
      LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      DestinationPrefixListId: Schema.optionalKey(Schema.String),
    }),
);

export type CreateLocalGatewayRouteRequest =
  typeof CreateLocalGatewayRouteRequest.Type;

export const CreateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DestinationPrefixListId: Schema.optionalKey(Schema.String),
    VpcEndpointId: Schema.optionalKey(Schema.String),
    TransitGatewayId: Schema.optionalKey(Schema.String),
    LocalGatewayId: Schema.optionalKey(Schema.String),
    CarrierGatewayId: Schema.optionalKey(Schema.String),
    CoreNetworkArn: Schema.optionalKey(Schema.String),
    OdbNetworkArn: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableId: Schema.String,
    DestinationCidrBlock: Schema.optionalKey(Schema.String),
    GatewayId: Schema.optionalKey(Schema.String),
    DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
    EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
    InstanceId: Schema.optionalKey(Schema.String),
    NetworkInterfaceId: Schema.optionalKey(Schema.String),
    VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
    NatGatewayId: Schema.optionalKey(Schema.String),
  }),
);

export type CreateRouteRequest = typeof CreateRouteRequest.Type;

export const CreateSpotDatafeedSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Bucket: Schema.String,
      Prefix: Schema.optionalKey(Schema.String),
    }),
  );

export type CreateSpotDatafeedSubscriptionRequest =
  typeof CreateSpotDatafeedSubscriptionRequest.Type;

export const CreateTransitGatewayPrefixListReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      PrefixListId: Schema.String,
      TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
      Blackhole: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CreateTransitGatewayPrefixListReferenceRequest =
  typeof CreateTransitGatewayPrefixListReferenceRequest.Type;

export const CreateTransitGatewayRouteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DestinationCidrBlock: Schema.String,
      TransitGatewayRouteTableId: Schema.String,
      TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
      Blackhole: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CreateTransitGatewayRouteRequest =
  typeof CreateTransitGatewayRouteRequest.Type;

export const CreateVpcEndpointConnectionNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.optionalKey(Schema.String),
      VpcEndpointId: Schema.optionalKey(Schema.String),
      ConnectionNotificationArn: Schema.String,
      ConnectionEvents: Schema.Array(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type CreateVpcEndpointConnectionNotificationRequest =
  typeof CreateVpcEndpointConnectionNotificationRequest.Type;

export const CreateVpnConnectionRouteRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DestinationCidrBlock: Schema.String,
      VpnConnectionId: Schema.String,
    }),
);

export type CreateVpnConnectionRouteRequest =
  typeof CreateVpnConnectionRouteRequest.Type;

export const DeleteApplicationStatusCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationStatusCheckId: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteApplicationStatusCheckRequest =
  typeof DeleteApplicationStatusCheckRequest.Type;

export const DeleteCapacityManagerDataExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityManagerDataExportId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteCapacityManagerDataExportRequest =
  typeof DeleteCapacityManagerDataExportRequest.Type;

export const DeleteCarrierGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CarrierGatewayId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DeleteCarrierGatewayRequest =
  typeof DeleteCarrierGatewayRequest.Type;

export const DeleteClientVpnEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      TargetVpcSubnetId: Schema.optionalKey(Schema.String),
      DestinationCidrBlock: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DeleteClientVpnRouteRequest =
  typeof DeleteClientVpnRouteRequest.Type;

export const DeleteCoipCidrRequest = CreateCoipCidrRequest;

export type DeleteCoipCidrRequest = typeof DeleteCoipCidrRequest.Type;

export const DeleteCoipPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CoipPoolId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteCoipPoolRequest = typeof DeleteCoipPoolRequest.Type;

export const DeleteCustomerGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomerGatewayId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DeleteCustomerGatewayRequest =
  typeof DeleteCustomerGatewayRequest.Type;

export const DeleteDhcpOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DhcpOptionsId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteDhcpOptionsRequest = typeof DeleteDhcpOptionsRequest.Type;

export const DeleteEgressOnlyInternetGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      EgressOnlyInternetGatewayId: Schema.String,
    }),
  );

export type DeleteEgressOnlyInternetGatewayRequest =
  typeof DeleteEgressOnlyInternetGatewayRequest.Type;

export const DeleteFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    FleetIds: Schema.Array(Schema.String),
    TerminateInstances: Schema.Boolean,
  }).pipe(
    encodeKeys({
      FleetIds: "FleetId",
    }),
  ),
);

export type DeleteFleetsRequest = typeof DeleteFleetsRequest.Type;

export const DeleteFlowLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    FlowLogIds: Schema.Array(Schema.String),
  }).pipe(
    encodeKeys({
      FlowLogIds: "FlowLogId",
    }),
  ),
);

export type DeleteFlowLogsRequest = typeof DeleteFlowLogsRequest.Type;

export const DeleteFpgaImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    FpgaImageId: Schema.String,
  }),
);

export type DeleteFpgaImageRequest = typeof DeleteFpgaImageRequest.Type;

export const DeleteImageUsageReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReportId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DeleteImageUsageReportRequest =
  typeof DeleteImageUsageReportRequest.Type;

export const DeleteInstanceConnectEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceConnectEndpointId: Schema.String,
    }),
  );

export type DeleteInstanceConnectEndpointRequest =
  typeof DeleteInstanceConnectEndpointRequest.Type;

export const DeleteInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ForceDelete: Schema.optionalKey(Schema.Boolean),
      InstanceEventWindowId: Schema.String,
    }),
  );

export type DeleteInstanceEventWindowRequest =
  typeof DeleteInstanceEventWindowRequest.Type;

export const DeleteInternetGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InternetGatewayId: Schema.String,
    }),
);

export type DeleteInternetGatewayRequest =
  typeof DeleteInternetGatewayRequest.Type;

export const DeleteIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamId: Schema.String,
    Cascade: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteIpamRequest = typeof DeleteIpamRequest.Type;

export const DeleteIpamExternalResourceVerificationTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamExternalResourceVerificationTokenId: Schema.String,
    }),
  );

export type DeleteIpamExternalResourceVerificationTokenRequest =
  typeof DeleteIpamExternalResourceVerificationTokenRequest.Type;

export const DeleteIpamInternetRegistryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
    }),
  );

export type DeleteIpamInternetRegistryAssociationRequest =
  typeof DeleteIpamInternetRegistryAssociationRequest.Type;

export const DeleteIpamPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamPolicyId: Schema.String,
  }),
);

export type DeleteIpamPolicyRequest = typeof DeleteIpamPolicyRequest.Type;

export const DeleteIpamPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamPoolId: Schema.String,
    Cascade: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteIpamPoolRequest = typeof DeleteIpamPoolRequest.Type;

export const DeleteIpamPrefixListResolverRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverId: Schema.String,
    }),
  );

export type DeleteIpamPrefixListResolverRequest =
  typeof DeleteIpamPrefixListResolverRequest.Type;

export const DeleteIpamPrefixListResolverTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverTargetId: Schema.String,
    }),
  );

export type DeleteIpamPrefixListResolverTargetRequest =
  typeof DeleteIpamPrefixListResolverTargetRequest.Type;

export const DeleteIpamResourceDiscoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryId: Schema.String,
    }),
  );

export type DeleteIpamResourceDiscoveryRequest =
  typeof DeleteIpamResourceDiscoveryRequest.Type;

export const DeleteIpamRoutingPolicyRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
      Cidr: Schema.String,
      Force: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteIpamRoutingPolicyRegistrationRequest =
  typeof DeleteIpamRoutingPolicyRegistrationRequest.Type;

export const DeleteIpamScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamScopeId: Schema.String,
  }),
);

export type DeleteIpamScopeRequest = typeof DeleteIpamScopeRequest.Type;

export const DeleteKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyName: Schema.optionalKey(Schema.String),
    KeyPairId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteKeyPairRequest = typeof DeleteKeyPairRequest.Type;

export const DeleteLaunchTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    }),
);

export type DeleteLaunchTemplateRequest =
  typeof DeleteLaunchTemplateRequest.Type;

export const DeleteLaunchTemplateVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
      Versions: Schema.Array(Schema.String),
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
    Schema.Struct({
      DestinationCidrBlock: Schema.optionalKey(Schema.String),
      LocalGatewayRouteTableId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      DestinationPrefixListId: Schema.optionalKey(Schema.String),
    }),
);

export type DeleteLocalGatewayRouteRequest =
  typeof DeleteLocalGatewayRouteRequest.Type;

export const DeleteLocalGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocalGatewayRouteTableId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteLocalGatewayRouteTableRequest =
  typeof DeleteLocalGatewayRouteTableRequest.Type;

export const DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest =
  typeof DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest.Type;

export const DeleteLocalGatewayRouteTableVpcAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocalGatewayRouteTableVpcAssociationId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteLocalGatewayRouteTableVpcAssociationRequest =
  typeof DeleteLocalGatewayRouteTableVpcAssociationRequest.Type;

export const DeleteLocalGatewayVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocalGatewayVirtualInterfaceId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteLocalGatewayVirtualInterfaceRequest =
  typeof DeleteLocalGatewayVirtualInterfaceRequest.Type;

export const DeleteLocalGatewayVirtualInterfaceGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocalGatewayVirtualInterfaceGroupId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteLocalGatewayVirtualInterfaceGroupRequest =
  typeof DeleteLocalGatewayVirtualInterfaceGroupRequest.Type;

export const DeleteManagedPrefixListRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PrefixListId: Schema.String,
    }),
);

export type DeleteManagedPrefixListRequest =
  typeof DeleteManagedPrefixListRequest.Type;

export const DeleteNatGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    NatGatewayId: Schema.String,
  }),
);

export type DeleteNatGatewayRequest = typeof DeleteNatGatewayRequest.Type;

export const DeleteNetworkAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    NetworkAclId: Schema.String,
  }),
);

export type DeleteNetworkAclRequest = typeof DeleteNetworkAclRequest.Type;

export const DeleteNetworkAclEntryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkAclId: Schema.String,
      RuleNumber: Schema.Number.check(Schema.isFinite()),
      Egress: Schema.Boolean,
    }),
);

export type DeleteNetworkAclEntryRequest =
  typeof DeleteNetworkAclEntryRequest.Type;

export const DeleteNetworkInsightsAccessScopeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInsightsAccessScopeId: Schema.String,
    }),
  );

export type DeleteNetworkInsightsAccessScopeRequest =
  typeof DeleteNetworkInsightsAccessScopeRequest.Type;

export const DeleteNetworkInsightsAccessScopeAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NetworkInsightsAccessScopeAnalysisId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteNetworkInsightsAccessScopeAnalysisRequest =
  typeof DeleteNetworkInsightsAccessScopeAnalysisRequest.Type;

export const DeleteNetworkInsightsAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInsightsAnalysisId: Schema.String,
    }),
  );

export type DeleteNetworkInsightsAnalysisRequest =
  typeof DeleteNetworkInsightsAnalysisRequest.Type;

export const DeleteNetworkInsightsPathRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInsightsPathId: Schema.String,
    }),
  );

export type DeleteNetworkInsightsPathRequest =
  typeof DeleteNetworkInsightsPathRequest.Type;

export const DeleteNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceId: Schema.String,
    }),
);

export type DeleteNetworkInterfaceRequest =
  typeof DeleteNetworkInterfaceRequest.Type;

export const DeleteNetworkInterfacePermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NetworkInterfacePermissionId: Schema.String,
      Force: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteNetworkInterfacePermissionRequest =
  typeof DeleteNetworkInterfacePermissionRequest.Type;

export const DeletePlacementGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      GroupName: Schema.String,
    }),
);

export type DeletePlacementGroupRequest =
  typeof DeletePlacementGroupRequest.Type;

export const DeletePublicIpv4PoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PoolId: Schema.String,
      NetworkBorderGroup: Schema.optionalKey(Schema.String),
    }),
);

export type DeletePublicIpv4PoolRequest =
  typeof DeletePublicIpv4PoolRequest.Type;

export const DeleteQueuedReservedInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ReservedInstancesIds: Schema.Array(Schema.String).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(100),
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
  Schema.Struct({
    DestinationPrefixListId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableId: Schema.String,
    DestinationCidrBlock: Schema.optionalKey(Schema.String),
    DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteRouteRequest = typeof DeleteRouteRequest.Type;

export const DeleteRouteServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RouteServerId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteRouteServerRequest = typeof DeleteRouteServerRequest.Type;

export const DeleteRouteServerEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RouteServerEndpointId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteRouteServerEndpointRequest =
  typeof DeleteRouteServerEndpointRequest.Type;

export const DeleteRouteServerPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RouteServerPeerId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DeleteRouteServerPeerRequest =
  typeof DeleteRouteServerPeerRequest.Type;

export const DeleteRouteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableId: Schema.String,
  }),
);

export type DeleteRouteTableRequest = typeof DeleteRouteTableRequest.Type;

export const DeleteSecondaryNetworkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SecondaryNetworkId: Schema.String,
    }),
);

export type DeleteSecondaryNetworkRequest =
  typeof DeleteSecondaryNetworkRequest.Type;

export const DeleteSecondarySubnetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SecondarySubnetId: Schema.String,
    }),
);

export type DeleteSecondarySubnetRequest =
  typeof DeleteSecondarySubnetRequest.Type;

export const DeleteSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupId: Schema.optionalKey(Schema.String),
    GroupName: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteSecurityGroupRequest = typeof DeleteSecurityGroupRequest.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SnapshotId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DeleteSpotDatafeedSubscriptionRequest = CreateDefaultVpcRequest;

export type DeleteSpotDatafeedSubscriptionRequest =
  typeof DeleteSpotDatafeedSubscriptionRequest.Type;

export const DeleteSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SubnetId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteSubnetRequest = typeof DeleteSubnetRequest.Type;

export const DeleteSubnetCidrReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubnetCidrReservationId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteSubnetCidrReservationRequest =
  typeof DeleteSubnetCidrReservationRequest.Type;

export const DeleteTrafficMirrorFilterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficMirrorFilterId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTrafficMirrorFilterRequest =
  typeof DeleteTrafficMirrorFilterRequest.Type;

export const DeleteTrafficMirrorFilterRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficMirrorFilterRuleId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTrafficMirrorFilterRuleRequest =
  typeof DeleteTrafficMirrorFilterRuleRequest.Type;

export const DeleteTrafficMirrorSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficMirrorSessionId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTrafficMirrorSessionRequest =
  typeof DeleteTrafficMirrorSessionRequest.Type;

export const DeleteTrafficMirrorTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficMirrorTargetId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTrafficMirrorTargetRequest =
  typeof DeleteTrafficMirrorTargetRequest.Type;

export const DeleteTransitGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TransitGatewayId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayConnectPeerId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayConnectPeerRequest =
  typeof DeleteTransitGatewayConnectPeerRequest.Type;

export const DeleteTransitGatewayMeteringPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMeteringPolicyId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayMeteringPolicyRequest =
  typeof DeleteTransitGatewayMeteringPolicyRequest.Type;

export const DeleteTransitGatewayMeteringPolicyEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMeteringPolicyId: Schema.String,
      PolicyRuleNumber: Schema.Number.check(Schema.isFinite()),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayMeteringPolicyEntryRequest =
  typeof DeleteTransitGatewayMeteringPolicyEntryRequest.Type;

export const DeleteTransitGatewayMulticastDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMulticastDomainId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayMulticastDomainRequest =
  typeof DeleteTransitGatewayMulticastDomainRequest.Type;

export const DeleteTransitGatewayPeeringAttachmentRequest =
  AcceptTransitGatewayClientVpnAttachmentRequest;

export type DeleteTransitGatewayPeeringAttachmentRequest =
  typeof DeleteTransitGatewayPeeringAttachmentRequest.Type;

export const DeleteTransitGatewayPolicyTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayPolicyTableId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayPolicyTableRequest =
  typeof DeleteTransitGatewayPolicyTableRequest.Type;

export const DeleteTransitGatewayPolicyTableEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayPolicyTableId: Schema.String,
      PolicyRuleNumber: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayPolicyTableEntryRequest =
  typeof DeleteTransitGatewayPolicyTableEntryRequest.Type;

export const DeleteTransitGatewayPrefixListReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      PrefixListId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayPrefixListReferenceRequest =
  typeof DeleteTransitGatewayPrefixListReferenceRequest.Type;

export const DeleteTransitGatewayRouteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      DestinationCidrBlock: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayRouteRequest =
  typeof DeleteTransitGatewayRouteRequest.Type;

export const DeleteTransitGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteTransitGatewayRouteTableRequest =
  typeof DeleteTransitGatewayRouteTableRequest.Type;

export const DeleteTransitGatewayRouteTableAnnouncementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayRouteTableAnnouncementId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessEndpointId: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteVerifiedAccessEndpointRequest =
  typeof DeleteVerifiedAccessEndpointRequest.Type;

export const DeleteVerifiedAccessGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessGroupId: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeleteVerifiedAccessGroupRequest =
  typeof DeleteVerifiedAccessGroupRequest.Type;

export const DeleteVerifiedAccessInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessInstanceId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteVerifiedAccessInstanceRequest =
  typeof DeleteVerifiedAccessInstanceRequest.Type;

export const DeleteVerifiedAccessTrustProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessTrustProviderId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteVerifiedAccessTrustProviderRequest =
  typeof DeleteVerifiedAccessTrustProviderRequest.Type;

export const DeleteVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VolumeId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteVolumeRequest = typeof DeleteVolumeRequest.Type;

export const DeleteVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteVpcRequest = typeof DeleteVpcRequest.Type;

export const DeleteVpcBlockPublicAccessExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ExclusionId: Schema.String,
    }),
  );

export type DeleteVpcBlockPublicAccessExclusionRequest =
  typeof DeleteVpcBlockPublicAccessExclusionRequest.Type;

export const DeleteVpcEncryptionControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcEncryptionControlId: Schema.String,
    }),
  );

export type DeleteVpcEncryptionControlRequest =
  typeof DeleteVpcEncryptionControlRequest.Type;

export const DeleteVpcEndpointConnectionNotificationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ConnectionNotificationIds: Schema.Array(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceIds: Schema.Array(Schema.String),
    }).pipe(
      encodeKeys({
        ServiceIds: "ServiceId",
      }),
    ),
  );

export type DeleteVpcEndpointServiceConfigurationsRequest =
  typeof DeleteVpcEndpointServiceConfigurationsRequest.Type;

export const DeleteVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcEndpointIds: Schema.Array(Schema.String),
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
    Schema.Struct({
      VpnConcentratorId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DeleteVpnConcentratorRequest =
  typeof DeleteVpnConcentratorRequest.Type;

export const DeleteVpnConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpnConnectionId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteVpnConnectionRequest = typeof DeleteVpnConnectionRequest.Type;

export const DeleteVpnConnectionRouteRequest = CreateVpnConnectionRouteRequest;

export type DeleteVpnConnectionRouteRequest =
  typeof DeleteVpnConnectionRouteRequest.Type;

export const DeleteVpnGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpnGatewayId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeleteVpnGatewayRequest = typeof DeleteVpnGatewayRequest.Type;

export const DeprovisionByoipCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Cidr: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DeprovisionByoipCidrRequest =
  typeof DeprovisionByoipCidrRequest.Type;

export const DeprovisionIpamByoasnRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamId: Schema.String,
      Asn: Schema.String,
    }),
);

export type DeprovisionIpamByoasnRequest =
  typeof DeprovisionIpamByoasnRequest.Type;

export const DeprovisionIpamPoolCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolId: Schema.String,
      Cidr: Schema.optionalKey(Schema.String),
    }),
);

export type DeprovisionIpamPoolCidrRequest =
  typeof DeprovisionIpamPoolCidrRequest.Type;

export const DeprovisionPublicIpv4PoolCidrRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PoolId: Schema.String,
      Cidr: Schema.String,
    }),
  );

export type DeprovisionPublicIpv4PoolCidrRequest =
  typeof DeprovisionPublicIpv4PoolCidrRequest.Type;

export const DeregisterImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImageId: Schema.String,
    DeleteAssociatedSnapshots: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DeregisterImageRequest = typeof DeregisterImageRequest.Type;

export const DeregisterTransitGatewayMulticastGroupMembersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
      GroupIpAddress: Schema.optionalKey(Schema.String),
      NetworkInterfaceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      AllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    MaxResults: Schema.Number.check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeByoipCidrsRequest = typeof DescribeByoipCidrsRequest.Type;

export const DescribeCapacityBlockExtensionOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      CapacityBlockExtensionDurationHours: Schema.Number.check(
        Schema.isFinite(),
      ),
      CapacityReservationId: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type DescribeCapacityBlockExtensionOfferingsRequest =
  typeof DescribeCapacityBlockExtensionOfferingsRequest.Type;

export const DescribeCapacityBlockOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceType: Schema.optionalKey(Schema.String),
      InstanceCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      StartDateRange: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndDateRange: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CapacityDurationHours: Schema.Number.check(Schema.isFinite()),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      UltraserverType: Schema.optionalKey(Schema.String),
      UltraserverCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      AllAvailabilityZones: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DescribeCapacityBlockOfferingsRequest =
  typeof DescribeCapacityBlockOfferingsRequest.Type;

export const DescribeConversionTasksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ConversionTaskIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      ReportIds: Schema.optionalKey(Schema.Array(Schema.String)),
    }).pipe(
      encodeKeys({
        ReportIds: "ReportId",
      }),
    ),
  );

export type DescribeDeclarativePoliciesReportsRequest =
  typeof DescribeDeclarativePoliciesReportsRequest.Type;

export const DescribeIdFormatRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeIdFormatRequest = typeof DescribeIdFormatRequest.Type;

export const DescribeIdentityIdFormatRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Resource: Schema.optionalKey(Schema.String),
      PrincipalArn: Schema.String,
    }),
);

export type DescribeIdentityIdFormatRequest =
  typeof DescribeIdentityIdFormatRequest.Type;

export const DescribeInstanceEventNotificationAttributesRequest =
  CreateDefaultVpcRequest;

export type DescribeInstanceEventNotificationAttributesRequest =
  typeof DescribeInstanceEventNotificationAttributesRequest.Type;

export const DescribeIpamByoasnRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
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

export type DescribeIpamByoasnRequest = typeof DescribeIpamByoasnRequest.Type;

export const DescribePrincipalIdFormatRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Resources: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      GroupId: Schema.Array(Schema.String),
    }),
  );

export type DescribeSecurityGroupReferencesRequest =
  typeof DescribeSecurityGroupReferencesRequest.Type;

export const DescribeSpotDatafeedSubscriptionRequest = CreateDefaultVpcRequest;

export type DescribeSpotDatafeedSubscriptionRequest =
  typeof DescribeSpotDatafeedSubscriptionRequest.Type;

export const DescribeSpotFleetInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      SpotFleetRequestId: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      SpotFleetRequestIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
        ),
      ),
      VpcId: Schema.String,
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
    Schema.Struct({
      VpcIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
        ),
      ),
    }),
  );

export type DescribeVpcClassicLinkDnsSupportRequest =
  typeof DescribeVpcClassicLinkDnsSupportRequest.Type;

export const DetachClassicLinkVpcRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      VpcId: Schema.String,
    }),
);

export type DetachClassicLinkVpcRequest =
  typeof DetachClassicLinkVpcRequest.Type;

export const DetachImageWatermarkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ImageId: Schema.String,
      WatermarkKey: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DetachImageWatermarkRequest =
  typeof DetachImageWatermarkRequest.Type;

export const DetachInternetGatewayRequest = AttachInternetGatewayRequest;

export type DetachInternetGatewayRequest =
  typeof DetachInternetGatewayRequest.Type;

export const DetachNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      AttachmentId: Schema.String,
      Force: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DetachNetworkInterfaceRequest =
  typeof DetachNetworkInterfaceRequest.Type;

export const DetachVerifiedAccessTrustProviderRequest =
  AttachVerifiedAccessTrustProviderRequest;

export type DetachVerifiedAccessTrustProviderRequest =
  typeof DetachVerifiedAccessTrustProviderRequest.Type;

export const DetachVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Device: Schema.optionalKey(Schema.String),
    Force: Schema.optionalKey(Schema.Boolean),
    InstanceId: Schema.optionalKey(Schema.String),
    VolumeId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DetachVolumeRequest = typeof DetachVolumeRequest.Type;

export const DetachVpnGatewayRequest = AttachVpnGatewayRequest;

export type DetachVpnGatewayRequest = typeof DetachVpnGatewayRequest.Type;

export const DisableAddressTransferRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AllocationId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DisableAddressTransferRequest =
  typeof DisableAddressTransferRequest.Type;

export const DisableAllowedImagesSettingsRequest = CreateDefaultVpcRequest;

export type DisableAllowedImagesSettingsRequest =
  typeof DisableAllowedImagesSettingsRequest.Type;

export const DisableApplicationStatusCheckSuppressionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        InstanceIds: "InstanceId",
      }),
    ),
  );

export type DisableApplicationStatusCheckSuppressionRequest =
  typeof DisableApplicationStatusCheckSuppressionRequest.Type;

export const DisableCapacityManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
);

export type DisableCapacityManagerRequest =
  typeof DisableCapacityManagerRequest.Type;

export const DisableEbsEncryptionByDefaultRequest = CreateDefaultVpcRequest;

export type DisableEbsEncryptionByDefaultRequest =
  typeof DisableEbsEncryptionByDefaultRequest.Type;

export const DisableFastLaunchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImageId: Schema.String,
    Force: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DisableFastLaunchRequest = typeof DisableFastLaunchRequest.Type;

export const DisableFastSnapshotRestoresRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
      AvailabilityZoneIds: Schema.optionalKey(Schema.Array(Schema.String)),
      SourceSnapshotIds: Schema.Array(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      InstanceIds: Schema.Array(Schema.String).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(30),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      DelegatedAdminAccountId: Schema.String,
    }),
  );

export type DisableIpamOrganizationAdminAccountRequest =
  typeof DisableIpamOrganizationAdminAccountRequest.Type;

export const DisableIpamPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamPolicyId: Schema.String,
    OrganizationTargetId: Schema.optionalKey(Schema.String),
  }),
);

export type DisableIpamPolicyRequest = typeof DisableIpamPolicyRequest.Type;

export const DisableRouteServerPropagationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RouteServerId: Schema.String,
      RouteTableId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      TransitGatewayRouteTableAnnouncementId: Schema.optionalKey(Schema.String),
    }),
  );

export type DisableTransitGatewayRouteTablePropagationRequest =
  typeof DisableTransitGatewayRouteTablePropagationRequest.Type;

export const DisableVgwRoutePropagationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GatewayId: Schema.String,
      RouteTableId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DisableVgwRoutePropagationRequest =
  typeof DisableVgwRoutePropagationRequest.Type;

export const DisableVpcClassicLinkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcId: Schema.String,
    }),
);

export type DisableVpcClassicLinkRequest =
  typeof DisableVpcClassicLinkRequest.Type;

export const DisableVpcClassicLinkDnsSupportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VpcId: Schema.optionalKey(Schema.String),
    }),
  );

export type DisableVpcClassicLinkDnsSupportRequest =
  typeof DisableVpcClassicLinkDnsSupportRequest.Type;

export const DisassociateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociationId: Schema.optionalKey(Schema.String),
    PublicIp: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DisassociateAddressRequest = typeof DisassociateAddressRequest.Type;

export const DisassociateCapacityReservationBillingOwnerRequest =
  AssociateCapacityReservationBillingOwnerRequest;

export type DisassociateCapacityReservationBillingOwnerRequest =
  typeof DisassociateCapacityReservationBillingOwnerRequest.Type;

export const DisassociateClientVpnTargetNetworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      AssociationId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      AssociationId: Schema.String,
    }),
  );

export type DisassociateIamInstanceProfileRequest =
  typeof DisassociateIamInstanceProfileRequest.Type;

export const DisassociateIpamByoasnRequest = AssociateIpamByoasnRequest;

export type DisassociateIpamByoasnRequest =
  typeof DisassociateIpamByoasnRequest.Type;

export const DisassociateIpamResourceDiscoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryAssociationId: Schema.String,
    }),
  );

export type DisassociateIpamResourceDiscoveryRequest =
  typeof DisassociateIpamResourceDiscoveryRequest.Type;

export const DisassociateNatGatewayAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NatGatewayId: Schema.String,
      AssociationIds: Schema.Array(Schema.String),
      MaxDrainDurationSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(4000).annotate({
            expected: "a value less than or equal to 4000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        AssociationIds: "AssociationId",
      }),
    ),
  );

export type DisassociateNatGatewayAddressRequest =
  typeof DisassociateNatGatewayAddressRequest.Type;

export const DisassociateRouteServerRequest = AssociateRouteServerRequest;

export type DisassociateRouteServerRequest =
  typeof DisassociateRouteServerRequest.Type;

export const DisassociateRouteTableRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      AssociationId: Schema.String,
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
    Schema.Struct({
      AssociationId: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      AllocationId: Schema.String,
      TransferAccountId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type EnableAddressTransferRequest =
  typeof EnableAddressTransferRequest.Type;

export const EnableApplicationStatusCheckSuppressionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DurationSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      OrganizationsAccess: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      ImageId: Schema.String,
      DeprecateAt: Schema.String.annotate({ format: "date-time" }),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type EnableImageDeprecationRequest =
  typeof EnableImageDeprecationRequest.Type;

export const EnableImageDeregistrationProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ImageId: Schema.String,
      WithCooldown: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type EnableImageDeregistrationProtectionRequest =
  typeof EnableImageDeregistrationProtectionRequest.Type;

export const EnableInstanceSqlHaStandbyDetectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceIds: Schema.Array(Schema.String).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(30),
      ),
      SqlServerCredentials: Schema.optionalKey(
        Schema.String.check(schemaPattern_9),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
      RpkiVersion: Schema.String,
      ServiceUri: Schema.String,
      ChildHandle: Schema.String,
      ParentHandle: Schema.String,
      ParentBpkiTa: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VolumeId: Schema.String,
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
    Schema.Struct({
      VerifiedAccessInstanceId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ExportVerifiedAccessInstanceClientConfigurationRequest =
  typeof ExportVerifiedAccessInstanceClientConfigurationRequest.Type;

export const GetActiveVpnTunnelStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VpnConnectionId: Schema.String,
      VpnTunnelOutsideIpAddress: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type GetActiveVpnTunnelStatusRequest =
  typeof GetActiveVpnTunnelStatusRequest.Type;

export const GetAllowedImagesSettingsRequest = CreateDefaultVpcRequest;

export type GetAllowedImagesSettingsRequest =
  typeof GetAllowedImagesSettingsRequest.Type;

export const GetAssociatedEnclaveCertificateIamRolesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CertificateArn: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetAssociatedEnclaveCertificateIamRolesRequest =
  typeof GetAssociatedEnclaveCertificateIamRolesRequest.Type;

export const GetAssociatedIpv6PoolCidrsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PoolId: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetAssociatedIpv6PoolCidrsRequest =
  typeof GetAssociatedIpv6PoolCidrsRequest.Type;

export const GetCapacityManagerAttributesRequest = CreateDefaultVpcRequest;

export type GetCapacityManagerAttributesRequest =
  typeof GetCapacityManagerAttributesRequest.Type;

export const GetCapacityManagerMonitoredTagKeysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetCapacityManagerMonitoredTagKeysRequest =
  typeof GetCapacityManagerMonitoredTagKeysRequest.Type;

export const GetCapacityReservationUsageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationId: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetCapacityReservationUsageRequest =
  typeof GetCapacityReservationUsageRequest.Type;

export const GetClientVpnEndpointAuthorizationPolicyRequest =
  DeleteClientVpnEndpointRequest;

export type GetClientVpnEndpointAuthorizationPolicyRequest =
  typeof GetClientVpnEndpointAuthorizationPolicyRequest.Type;

export const GetConsoleOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: Schema.String,
    Latest: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetConsoleOutputRequest = typeof GetConsoleOutputRequest.Type;

export const GetConsoleScreenshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      WakeUp: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      HostIdSet: Schema.Array(Schema.String),
      OfferingId: Schema.String,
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
  Schema.Struct({
    ImageId: Schema.String,
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetImageFindingsRequest = typeof GetImageFindingsRequest.Type;

export const GetInstanceMetadataDefaultsRequest = CreateDefaultVpcRequest;

export type GetInstanceMetadataDefaultsRequest =
  typeof GetInstanceMetadataDefaultsRequest.Type;

export const GetInstanceUefiDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetInstanceUefiDataRequest = typeof GetInstanceUefiDataRequest.Type;

export const GetIpamAddressHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Cidr: Schema.String,
      IpamScopeId: Schema.String,
      VpcId: Schema.optionalKey(Schema.String),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type GetIpamAddressHistoryRequest =
  typeof GetIpamAddressHistoryRequest.Type;

export const GetIpamPrefixListResolverVersionEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverId: Schema.String,
      IpamPrefixListResolverVersion: Schema.Number.check(Schema.isFinite()),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetIpamPrefixListResolverVersionEntriesRequest =
  typeof GetIpamPrefixListResolverVersionEntriesRequest.Type;

export const GetIpamRouteOriginAuthorizationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
      Cidr: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
    }),
);

export type GetLaunchTemplateDataRequest =
  typeof GetLaunchTemplateDataRequest.Type;

export const GetManagedPrefixListAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PrefixListId: Schema.String,
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetManagedPrefixListAssociationsRequest =
  typeof GetManagedPrefixListAssociationsRequest.Type;

export const GetManagedPrefixListEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PrefixListId: Schema.String,
      TargetVersion: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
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

export type GetManagedPrefixListEntriesRequest =
  typeof GetManagedPrefixListEntriesRequest.Type;

export const GetManagedResourceVisibilityRequest = CreateDefaultVpcRequest;

export type GetManagedResourceVisibilityRequest =
  typeof GetManagedResourceVisibilityRequest.Type;

export const GetNetworkInsightsAccessScopeAnalysisFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NetworkInsightsAccessScopeAnalysisId: Schema.String,
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetNetworkInsightsAccessScopeAnalysisFindingsRequest =
  typeof GetNetworkInsightsAccessScopeAnalysisFindingsRequest.Type;

export const GetNetworkInsightsAccessScopeContentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NetworkInsightsAccessScopeId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetNetworkInsightsAccessScopeContentRequest =
  typeof GetNetworkInsightsAccessScopeContentRequest.Type;

export const GetPasswordDataRequest = GetInstanceUefiDataRequest;

export type GetPasswordDataRequest = typeof GetPasswordDataRequest.Type;

export const GetRouteServerAssociationsRequest = DeleteRouteServerRequest;

export type GetRouteServerAssociationsRequest =
  typeof GetRouteServerAssociationsRequest.Type;

export const GetRouteServerPropagationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RouteServerId: Schema.String,
      RouteTableId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessEndpointId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetVerifiedAccessEndpointPolicyRequest =
  typeof GetVerifiedAccessEndpointPolicyRequest.Type;

export const GetVerifiedAccessEndpointTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessEndpointId: Schema.String,
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetVerifiedAccessEndpointTargetsRequest =
  typeof GetVerifiedAccessEndpointTargetsRequest.Type;

export const GetVerifiedAccessGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessGroupId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetVerifiedAccessGroupPolicyRequest =
  typeof GetVerifiedAccessGroupPolicyRequest.Type;

export const GetVpcResourcesBlockingEncryptionEnforcementRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VpcId: Schema.String,
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetVpcResourcesBlockingEncryptionEnforcementRequest =
  typeof GetVpcResourcesBlockingEncryptionEnforcementRequest.Type;

export const GetVpnConnectionDeviceSampleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VpnConnectionId: Schema.String,
      VpnConnectionDeviceTypeId: Schema.String,
      InternetKeyExchangeVersion: Schema.optionalKey(Schema.String),
      SampleType: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type GetVpnConnectionDeviceSampleConfigurationRequest =
  typeof GetVpnConnectionDeviceSampleConfigurationRequest.Type;

export const GetVpnConnectionDeviceTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(200).annotate({
            expected: "a value greater than or equal to 200",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      CertificateRevocationList: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ImportClientVpnClientCertificateRevocationListRequest =
  typeof ImportClientVpnClientCertificateRevocationListRequest.Type;

export const ListImagesInRecycleBinRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ImageIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      SnapshotIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VolumeIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      AllocationId: Schema.String,
      DomainName: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ModifyAddressAttributeRequest =
  typeof ModifyAddressAttributeRequest.Type;

export const ModifyCapacityReservationFleetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationFleetId: Schema.String,
      TotalTargetCapacity: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      EndDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      RemoveEndDate: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyCapacityReservationFleetRequest =
  typeof ModifyCapacityReservationFleetRequest.Type;

export const ModifyEbsDefaultKmsKeyIdRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      KmsKeyId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ModifyEbsDefaultKmsKeyIdRequest =
  typeof ModifyEbsDefaultKmsKeyIdRequest.Type;

export const ModifyIdFormatRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Resource: Schema.String,
    UseLongIds: Schema.Boolean,
  }),
);

export type ModifyIdFormatRequest = typeof ModifyIdFormatRequest.Type;

export const ModifyIdentityIdFormatRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Resource: Schema.String,
      UseLongIds: Schema.Boolean,
      PrincipalArn: Schema.String,
    }),
);

export type ModifyIdentityIdFormatRequest =
  typeof ModifyIdentityIdFormatRequest.Type;

export const ModifyInstanceEventStartTimeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      InstanceEventId: Schema.String,
      NotBefore: Schema.String.annotate({ format: "date-time" }),
    }),
  );

export type ModifyInstanceEventStartTimeRequest =
  typeof ModifyInstanceEventStartTimeRequest.Type;

export const ModifyIpamPoolAllocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolAllocationId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
    }),
);

export type ModifyIpamPoolAllocationRequest =
  typeof ModifyIpamPoolAllocationRequest.Type;

export const ModifyIpamPrefixListResolverTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverTargetId: Schema.String,
      DesiredVersion: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      TrackLatestVersion: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ModifyIpamPrefixListResolverTargetRequest =
  typeof ModifyIpamPrefixListResolverTargetRequest.Type;

export const ModifyIpamResourceCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ResourceId: Schema.String,
      ResourceCidr: Schema.String,
      ResourceRegion: Schema.String,
      CurrentIpamScopeId: Schema.String,
      DestinationIpamScopeId: Schema.optionalKey(Schema.String),
      Monitored: Schema.Boolean,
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
      DefaultVersion: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DestinationCidrBlock: Schema.optionalKey(Schema.String),
      LocalGatewayRouteTableId: Schema.String,
      LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(Schema.String),
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      DestinationPrefixListId: Schema.optionalKey(Schema.String),
    }),
);

export type ModifyLocalGatewayRouteRequest =
  typeof ModifyLocalGatewayRouteRequest.Type;

export const ModifyTransitGatewayMeteringPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMeteringPolicyId: Schema.String,
      AddMiddleboxAttachmentIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      RemoveMiddleboxAttachmentIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        AddMiddleboxAttachmentIds: "AddMiddleboxAttachmentId",
        RemoveMiddleboxAttachmentIds: "RemoveMiddleboxAttachmentId",
      }),
    ),
  );

export type ModifyTransitGatewayMeteringPolicyRequest =
  typeof ModifyTransitGatewayMeteringPolicyRequest.Type;

export const ModifyTransitGatewayPrefixListReferenceRequest =
  CreateTransitGatewayPrefixListReferenceRequest;

export type ModifyTransitGatewayPrefixListReferenceRequest =
  typeof ModifyTransitGatewayPrefixListReferenceRequest.Type;

export const ModifyVerifiedAccessGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessGroupId: Schema.String,
      VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyVerifiedAccessGroupRequest =
  typeof ModifyVerifiedAccessGroupRequest.Type;

export const ModifyVerifiedAccessInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessInstanceId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      CidrEndpointsCustomSubDomain: Schema.optionalKey(Schema.String),
    }),
  );

export type ModifyVerifiedAccessInstanceRequest =
  typeof ModifyVerifiedAccessInstanceRequest.Type;

export const ModifyVpcEndpointConnectionNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ConnectionNotificationId: Schema.String,
      ConnectionNotificationArn: Schema.optionalKey(Schema.String),
      ConnectionEvents: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  );

export type ModifyVpcEndpointConnectionNotificationRequest =
  typeof ModifyVpcEndpointConnectionNotificationRequest.Type;

export const ModifyVpcEndpointServiceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.String,
      PrivateDnsName: Schema.optionalKey(Schema.String),
      RemovePrivateDnsName: Schema.optionalKey(Schema.Boolean),
      AcceptanceRequired: Schema.optionalKey(Schema.Boolean),
      AddNetworkLoadBalancerArns: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      RemoveNetworkLoadBalancerArns: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      AddGatewayLoadBalancerArns: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      RemoveGatewayLoadBalancerArns: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      AddSupportedIpAddressTypes: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      RemoveSupportedIpAddressTypes: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      AddSupportedRegions: Schema.optionalKey(Schema.Array(Schema.String)),
      RemoveSupportedRegions: Schema.optionalKey(Schema.Array(Schema.String)),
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

export const ModifyVpcEndpointServicePermissionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.String,
      AddAllowedPrincipals: Schema.optionalKey(Schema.Array(Schema.String)),
      RemoveAllowedPrincipals: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  );

export type ModifyVpcEndpointServicePermissionsRequest =
  typeof ModifyVpcEndpointServicePermissionsRequest.Type;

export const ModifyVpnConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpnConnectionId: Schema.String,
    TransitGatewayId: Schema.optionalKey(Schema.String),
    CustomerGatewayId: Schema.optionalKey(Schema.String),
    VpnGatewayId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyVpnConnectionRequest = typeof ModifyVpnConnectionRequest.Type;

export const ModifyVpnTunnelCertificateRequest =
  GetActiveVpnTunnelStatusRequest;

export type ModifyVpnTunnelCertificateRequest =
  typeof ModifyVpnTunnelCertificateRequest.Type;

export const MonitorInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: Schema.Array(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type MonitorInstancesRequest = typeof MonitorInstancesRequest.Type;

export const MoveAddressToVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    PublicIp: Schema.String,
  }),
);

export type MoveAddressToVpcRequest = typeof MoveAddressToVpcRequest.Type;

export const MoveByoipCidrToIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Cidr: Schema.String,
    IpamPoolId: Schema.String,
    IpamPoolOwner: Schema.String,
  }),
);

export type MoveByoipCidrToIpamRequest = typeof MoveByoipCidrToIpamRequest.Type;

export const MoveCapacityReservationInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      SourceCapacityReservationId: Schema.String,
      DestinationCapacityReservationId: Schema.String,
      InstanceCount: Schema.Number.check(Schema.isFinite()),
    }),
  );

export type MoveCapacityReservationInstancesRequest =
  typeof MoveCapacityReservationInstancesRequest.Type;

export const ProvisionPublicIpv4PoolCidrRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolId: Schema.String,
      PoolId: Schema.String,
      NetmaskLength: Schema.Number.check(Schema.isFinite()),
      NetworkBorderGroup: Schema.optionalKey(Schema.String),
    }),
  );

export type ProvisionPublicIpv4PoolCidrRequest =
  typeof ProvisionPublicIpv4PoolCidrRequest.Type;

export const PurchaseCapacityBlockExtensionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityBlockExtensionOfferingId: Schema.String,
      CapacityReservationId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type PurchaseCapacityBlockExtensionRequest =
  typeof PurchaseCapacityBlockExtensionRequest.Type;

export const RebootInstancesRequest = MonitorInstancesRequest;

export type RebootInstancesRequest = typeof RebootInstancesRequest.Type;

export const RegisterTransitGatewayMulticastGroupMembersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayMulticastDomainId: Schema.String,
      GroupIpAddress: Schema.optionalKey(Schema.String),
      NetworkInterfaceIds: Schema.Array(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    AllocationId: Schema.optionalKey(Schema.String),
    PublicIp: Schema.optionalKey(Schema.String),
    NetworkBorderGroup: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ReleaseAddressRequest = typeof ReleaseAddressRequest.Type;

export const ReleaseHostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostIds: Schema.Array(Schema.String),
  }).pipe(
    encodeKeys({
      HostIds: "HostId",
    }),
  ),
);

export type ReleaseHostsRequest = typeof ReleaseHostsRequest.Type;

export const ReleaseIpamPoolAllocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolId: Schema.String,
      Cidr: Schema.String,
      IpamPoolAllocationId: Schema.String,
    }),
  );

export type ReleaseIpamPoolAllocationRequest =
  typeof ReleaseIpamPoolAllocationRequest.Type;

export const ReplaceNetworkAclAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      AssociationId: Schema.String,
      NetworkAclId: Schema.String,
    }),
  );

export type ReplaceNetworkAclAssociationRequest =
  typeof ReplaceNetworkAclAssociationRequest.Type;

export const ReplaceRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DestinationPrefixListId: Schema.optionalKey(Schema.String),
    VpcEndpointId: Schema.optionalKey(Schema.String),
    LocalTarget: Schema.optionalKey(Schema.Boolean),
    TransitGatewayId: Schema.optionalKey(Schema.String),
    LocalGatewayId: Schema.optionalKey(Schema.String),
    CarrierGatewayId: Schema.optionalKey(Schema.String),
    CoreNetworkArn: Schema.optionalKey(Schema.String),
    OdbNetworkArn: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableId: Schema.String,
    DestinationCidrBlock: Schema.optionalKey(Schema.String),
    GatewayId: Schema.optionalKey(Schema.String),
    DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
    EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
    InstanceId: Schema.optionalKey(Schema.String),
    NetworkInterfaceId: Schema.optionalKey(Schema.String),
    VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
    NatGatewayId: Schema.optionalKey(Schema.String),
  }),
);

export type ReplaceRouteRequest = typeof ReplaceRouteRequest.Type;

export const ReplaceRouteTableAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      AssociationId: Schema.String,
      RouteTableId: Schema.String,
    }),
  );

export type ReplaceRouteTableAssociationRequest =
  typeof ReplaceRouteTableAssociationRequest.Type;

export const ReplaceTransitGatewayRouteRequest =
  CreateTransitGatewayRouteRequest;

export type ReplaceTransitGatewayRouteRequest =
  typeof ReplaceTransitGatewayRouteRequest.Type;

export const ReplaceVpnTunnelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpnConnectionId: Schema.String,
    VpnTunnelOutsideIpAddress: Schema.String,
    ApplyPendingMaintenance: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ReplaceVpnTunnelRequest = typeof ReplaceVpnTunnelRequest.Type;

export const ResetEbsDefaultKmsKeyIdRequest = CreateDefaultVpcRequest;

export type ResetEbsDefaultKmsKeyIdRequest =
  typeof ResetEbsDefaultKmsKeyIdRequest.Type;

export const ResetNetworkInterfaceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceId: Schema.String,
      SourceDestCheck: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PrefixListId: Schema.String,
      PreviousVersion: Schema.Number.check(Schema.isFinite()),
      CurrentVersion: Schema.Number.check(Schema.isFinite()),
    }),
  );

export type RestoreManagedPrefixListVersionRequest =
  typeof RestoreManagedPrefixListVersionRequest.Type;

export const RestoreSnapshotFromRecycleBinRequest = DeleteSnapshotRequest;

export type RestoreSnapshotFromRecycleBinRequest =
  typeof RestoreSnapshotFromRecycleBinRequest.Type;

export const RestoreSnapshotTierRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SnapshotId: Schema.String,
    TemporaryRestoreDays: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    PermanentRestore: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type RestoreSnapshotTierRequest = typeof RestoreSnapshotTierRequest.Type;

export const RestoreVolumeFromRecycleBinRequest = DeleteVolumeRequest;

export type RestoreVolumeFromRecycleBinRequest =
  typeof RestoreVolumeFromRecycleBinRequest.Type;

export const RevokeClientVpnIngressRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      TargetNetworkCidr: Schema.String,
      AccessGroupId: Schema.optionalKey(Schema.String),
      RevokeAllGroups: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type RevokeClientVpnIngressRequest =
  typeof RevokeClientVpnIngressRequest.Type;

export const SendDiagnosticInterruptRequest = GetInstanceUefiDataRequest;

export type SendDiagnosticInterruptRequest =
  typeof SendDiagnosticInterruptRequest.Type;

export const StartInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: Schema.Array(Schema.String),
    AdditionalInfo: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type StartInstancesRequest = typeof StartInstancesRequest.Type;

export const StartVpcEndpointServicePrivateDnsVerificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.String,
    }),
  );

export type StartVpcEndpointServicePrivateDnsVerificationRequest =
  typeof StartVpcEndpointServicePrivateDnsVerificationRequest.Type;

export const StopInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: Schema.Array(Schema.String),
    Hibernate: Schema.optionalKey(Schema.Boolean),
    SkipOsShutdown: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Force: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type StopInstancesRequest = typeof StopInstancesRequest.Type;

export const TerminateClientVpnConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      ConnectionId: Schema.optionalKey(Schema.String),
      Username: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type TerminateClientVpnConnectionsRequest =
  typeof TerminateClientVpnConnectionsRequest.Type;

export const TerminateInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: Schema.Array(Schema.String),
    Force: Schema.optionalKey(Schema.Boolean),
    SkipOsShutdown: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      InstanceIds: "InstanceId",
    }),
  ),
);

export type TerminateInstancesRequest = typeof TerminateInstancesRequest.Type;

export const UnassignIpv6AddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv6Prefixes: Schema.optionalKey(Schema.Array(Schema.String)),
      NetworkInterfaceId: Schema.String,
      Ipv6Addresses: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      Ipv4Prefixes: Schema.optionalKey(Schema.Array(Schema.String)),
      NetworkInterfaceId: Schema.String,
      PrivateIpAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      NatGatewayId: Schema.String,
      PrivateIpAddresses: Schema.Array(Schema.String),
      MaxDrainDurationSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(4000).annotate({
            expected: "a value less than or equal to 4000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ActivateTagKeys: Schema.optionalKey(Schema.Array(Schema.String)),
      DeactivateTagKeys: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      OrganizationsAccess: Schema.Boolean,
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateCapacityManagerOrganizationsAccessRequest =
  typeof UpdateCapacityManagerOrganizationsAccessRequest.Type;

export const ValidateSecurityGroupQuotasForInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SecurityGroupIds: Schema.Array(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ReservedInstanceIds: Schema.Array(Schema.String),
      TargetConfigurations: Schema.optionalKey(
        Schema.Array(TargetConfigurationRequest),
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
  Schema.Struct({
    HostRecovery: Schema.optionalKey(HostRecovery1),
    InstanceType: Schema.optionalKey(Schema.String),
    InstanceFamily: Schema.optionalKey(Schema.String),
    HostMaintenance: Schema.optionalKey(HostMaintenance1),
    HostIds: Schema.Array(Schema.String),
    AutoPlacement: Schema.optionalKey(AutoPlacement1),
  }).pipe(
    encodeKeys({
      HostIds: "HostId",
    }),
  ),
);

export type ModifyHostsRequest = typeof ModifyHostsRequest.Type;

export const AssociateApplicationStatusCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplicationStatusCheckId: Schema.String,
      TargetTagAssociations: Schema.optionalKey(
        Schema.Array(CustomTagKeyValueRequestPair),
      ),
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      IamInstanceProfile: IamInstanceProfileSpecification1,
      InstanceId: Schema.String,
    }),
  );

export type AssociateIamInstanceProfileRequest =
  typeof AssociateIamInstanceProfileRequest.Type;

export const ReplaceIamInstanceProfileAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IamInstanceProfile: IamInstanceProfileSpecification1,
      AssociationId: Schema.String,
    }),
  );

export type ReplaceIamInstanceProfileAssociationRequest =
  typeof ReplaceIamInstanceProfileAssociationRequest.Type;

export const CancelCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      ApplyCancellationCharges: Schema.optionalKey(ApplyCancellationCharges1),
      QuoteId: Schema.optionalKey(Schema.String),
    }),
  );

export type CancelCapacityReservationRequest =
  typeof CancelCapacityReservationRequest.Type;

export const ModifyVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VolumeId: Schema.String,
    Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    VolumeType: Schema.optionalKey(VolumeType1),
    Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    MultiAttachEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyVolumeRequest = typeof ModifyVolumeRequest.Type;

export const ModifyCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationId: Schema.String,
      InstanceCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      EndDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndDateType: Schema.optionalKey(EndDateType1),
      Accept: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      AdditionalInfo: Schema.optionalKey(Schema.String),
      InstanceMatchCriteria: Schema.optionalKey(InstanceMatchCriteria1),
      AcceptModificationTerms: Schema.optionalKey(Schema.Boolean),
      StartDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      QuoteId: Schema.optionalKey(Schema.String),
    }),
  );

export type ModifyCapacityReservationRequest =
  typeof ModifyCapacityReservationRequest.Type;

export const ModifyInstanceConnectEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceConnectEndpointId: Schema.String,
      IpAddressType: Schema.optionalKey(IpAddressType1),
      SecurityGroupIds: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(16),
        ),
      ),
      PreserveClientIp: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      CapacityReservationId: Schema.String,
      TargetInstanceCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ZeroSizePreference: Schema.optionalKey(ZeroSizePreference1),
    }),
  );

export type UpdateInterruptibleCapacityReservationAllocationRequest =
  typeof UpdateInterruptibleCapacityReservationAllocationRequest.Type;

export const ModifyIpamPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamPoolId: Schema.String,
    Description: Schema.optionalKey(Schema.String),
    AutoImport: Schema.optionalKey(Schema.Boolean),
    AllocationMinNetmaskLength: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationMaxNetmaskLength: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationDefaultNetmaskLength: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    ClearAllocationDefaultNetmaskLength: Schema.optionalKey(Schema.Boolean),
    AddAllocationResourceTags: Schema.optionalKey(
      Schema.Array(RequestIpamResourceTag),
    ),
    RemoveAllocationResourceTags: Schema.optionalKey(
      Schema.Array(RequestIpamResourceTag),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkAclId: Schema.String,
      RuleNumber: Schema.Number.check(Schema.isFinite()),
      Protocol: Schema.String,
      RuleAction: RuleAction1,
      Egress: Schema.Boolean,
      CidrBlock: Schema.optionalKey(Schema.String),
      Ipv6CidrBlock: Schema.optionalKey(Schema.String),
      IcmpTypeCode: Schema.optionalKey(IcmpTypeCode1),
      PortRange: Schema.optionalKey(PortRange1),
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
    Schema.Struct({
      NetworkInterfaceId: Schema.String,
      AwsAccountId: Schema.optionalKey(Schema.String),
      AwsService: Schema.optionalKey(Schema.String),
      Permission: InterfacePermissionType1,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CreateNetworkInterfacePermissionRequest =
  typeof CreateNetworkInterfacePermissionRequest.Type;

export const ModifyRouteServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RouteServerId: Schema.String,
    PersistRoutes: Schema.optionalKey(RouteServerPersistRoutesAction),
    PersistRoutesDuration: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    SnsNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyRouteServerRequest = typeof ModifyRouteServerRequest.Type;

export const CreateStoreImageTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ImageId: Schema.String,
      Bucket: Schema.String,
      S3ObjectTags: Schema.optionalKey(Schema.Array(S3ObjectTag)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        S3ObjectTags: "S3ObjectTag",
      }),
    ),
);

export type CreateStoreImageTaskRequest =
  typeof CreateStoreImageTaskRequest.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Resources: Schema.Array(Schema.String),
    Tags: Schema.Array(Tag1),
  }).pipe(
    encodeKeys({
      Resources: "ResourceId",
      Tags: "Tag",
    }),
  ),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Resources: Schema.Array(Schema.String),
    Tags: Schema.optionalKey(Schema.Array(Tag1)),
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
    Schema.Struct({
      TransitGatewayMeteringPolicyId: Schema.String,
      PolicyRuleNumber: Schema.Number.check(Schema.isFinite()),
      SourceTransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
      SourceTransitGatewayAttachmentType: Schema.optionalKey(
        TransitGatewayAttachmentResourceType1,
      ),
      SourceCidrBlock: Schema.optionalKey(Schema.String),
      SourcePortRange: Schema.optionalKey(Schema.String),
      DestinationTransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
      DestinationTransitGatewayAttachmentType: Schema.optionalKey(
        TransitGatewayAttachmentResourceType1,
      ),
      DestinationCidrBlock: Schema.optionalKey(Schema.String),
      DestinationPortRange: Schema.optionalKey(Schema.String),
      Protocol: Schema.optionalKey(Schema.String),
      MeteredAccount: TransitGatewayMeteringPayerType1,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CreateTransitGatewayMeteringPolicyEntryRequest =
  typeof CreateTransitGatewayMeteringPolicyEntryRequest.Type;

export const ModifyVerifiedAccessEndpointPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessEndpointId: Schema.String,
      PolicyEnabled: Schema.optionalKey(Schema.Boolean),
      PolicyDocument: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SseSpecification: Schema.optionalKey(
        VerifiedAccessSseSpecificationRequest,
      ),
    }),
  );

export type ModifyVerifiedAccessEndpointPolicyRequest =
  typeof ModifyVerifiedAccessEndpointPolicyRequest.Type;

export const ModifyVerifiedAccessGroupPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessGroupId: Schema.String,
      PolicyEnabled: Schema.optionalKey(Schema.Boolean),
      PolicyDocument: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SseSpecification: Schema.optionalKey(
        VerifiedAccessSseSpecificationRequest,
      ),
    }),
  );

export type ModifyVerifiedAccessGroupPolicyRequest =
  typeof ModifyVerifiedAccessGroupPolicyRequest.Type;

export const ModifyVpcBlockPublicAccessExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ExclusionId: Schema.String,
      InternetGatewayExclusionMode: InternetGatewayExclusionMode1,
    }),
  );

export type ModifyVpcBlockPublicAccessExclusionRequest =
  typeof ModifyVpcBlockPublicAccessExclusionRequest.Type;

export const DeregisterInstanceEventNotificationAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceTagAttribute: DeregisterInstanceTagAttributeRequest,
    }),
  );

export type DeregisterInstanceEventNotificationAttributesRequest =
  typeof DeregisterInstanceEventNotificationAttributesRequest.Type;

export const DescribeAccountAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      AttributeNames: Schema.optionalKey(Schema.Array(AccountAttributeName)),
    }).pipe(
      encodeKeys({
        AttributeNames: "AttributeName",
      }),
    ),
  );

export type DescribeAccountAttributesRequest =
  typeof DescribeAccountAttributesRequest.Type;

export const DescribeAddressesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PublicIps: Schema.optionalKey(Schema.Array(Schema.String)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    AllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ApplicationStatusCheckIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ApplicationStatusCheckIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IncludeAll: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ZoneNames: Schema.optionalKey(Schema.Array(Schema.String)),
      ZoneIds: Schema.optionalKey(Schema.Array(Schema.String)),
      AllAvailabilityZones: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeAwsNetworkPerformanceMetricSubscriptionsRequest =
  typeof DescribeAwsNetworkPerformanceMetricSubscriptionsRequest.Type;

export const DescribeBundleTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BundleIds: Schema.optionalKey(Schema.Array(Schema.String)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      CapacityReservationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      CapacityBlockIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      CapacityManagerDataExportIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      CapacityReservationCancellationQuoteIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      CapacityReservationModificationQuoteIds: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(1000),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      CapacityReservationFleetIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      CapacityReservationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      CarrierGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientVpnEndpointIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      AssociationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeClientVpnTargetNetworksRequest =
  typeof DescribeClientVpnTargetNetworksRequest.Type;

export const DescribeCoipPoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      CustomerGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    DhcpOptionsIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      EgressOnlyInternetGatewayIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
  Schema.Struct({
    ElasticGpuIds: Schema.optionalKey(Schema.Array(Schema.String)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      ExportImageTaskIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    ExportTaskIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      ImageIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      FleetId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type DescribeFleetInstancesRequest =
  typeof DescribeFleetInstancesRequest.Type;

export const DescribeFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    NextToken: Schema.optionalKey(Schema.String),
    FleetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
  }).pipe(
    encodeKeys({
      FleetIds: "FleetId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeFleetsRequest = typeof DescribeFleetsRequest.Type;

export const DescribeFlowLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filter: Schema.optionalKey(Schema.Array(Filter)),
    FlowLogIds: Schema.optionalKey(Schema.Array(Schema.String)),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    NextToken: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      FlowLogIds: "FlowLogId",
    }),
  ),
);

export type DescribeFlowLogsRequest = typeof DescribeFlowLogsRequest.Type;

export const DescribeFpgaImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    FpgaImageIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Owners: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      Filter: Schema.optionalKey(Schema.Array(Filter)),
      MaxDuration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      MinDuration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      OfferingId: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeHostReservationOfferingsRequest =
  typeof DescribeHostReservationOfferingsRequest.Type;

export const DescribeHostReservationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Filter: Schema.optionalKey(Schema.Array(Filter)),
      HostReservationIdSet: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeHostReservationsRequest =
  typeof DescribeHostReservationsRequest.Type;

export const DescribeHostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Filter: Schema.optionalKey(Schema.Array(Filter)),
  }).pipe(
    encodeKeys({
      HostIds: "HostId",
    }),
  ),
);

export type DescribeHostsRequest = typeof DescribeHostsRequest.Type;

export const DescribeIamInstanceProfileAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      ImageIds: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(200),
        ),
      ),
      ReportIds: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(200),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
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
  Schema.Struct({
    ExecutableUsers: Schema.optionalKey(Schema.Array(Schema.String)),
    ImageIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Owners: Schema.optionalKey(Schema.Array(Schema.String)),
    IncludeDeprecated: Schema.optionalKey(Schema.Boolean),
    IncludeDisabled: Schema.optionalKey(Schema.Boolean),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    NextToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      ImportTaskIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      InstanceConnectEndpointIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceEventWindowIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      IncludeAllInstances: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      GroupNames: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
  Schema.Struct({
    InstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
    IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      InternetGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      IpamExternalResourceVerificationTokenIds: Schema.optionalKey(
        Schema.Array(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IpamPolicyIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolAllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          Schema.isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    IpamPoolIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IpamPrefixListResolverTargetIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      IpamPrefixListResolverId: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IpamPrefixListResolverIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryAssociationIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    IpamScopeIds: Schema.optionalKey(Schema.Array(Schema.String)),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      IpamScopeIds: "IpamScopeId",
    }),
  ),
);

export type DescribeIpamScopesRequest = typeof DescribeIpamScopesRequest.Type;

export const DescribeIpamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    IpamIds: Schema.optionalKey(Schema.Array(Schema.String)),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      IpamIds: "IpamId",
    }),
  ),
);

export type DescribeIpamsRequest = typeof DescribeIpamsRequest.Type;

export const DescribeIpv6PoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
  }).pipe(
    encodeKeys({
      PoolIds: "PoolId",
      Filters: "Filter",
    }),
  ),
);

export type DescribeIpv6PoolsRequest = typeof DescribeIpv6PoolsRequest.Type;

export const DescribeKeyPairsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyNames: Schema.optionalKey(Schema.Array(Schema.String)),
    KeyPairIds: Schema.optionalKey(Schema.Array(Schema.String)),
    IncludePublicKey: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
      Versions: Schema.optionalKey(Schema.Array(Schema.String)),
      MinVersion: Schema.optionalKey(Schema.String),
      MaxVersion: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      ResolveAlias: Schema.optionalKey(Schema.Boolean),
      IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      LaunchTemplateIds: Schema.optionalKey(Schema.Array(Schema.String)),
      LaunchTemplateNames: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(3),
            Schema.isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationIds:
        Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayRouteTableVpcAssociationIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayRouteTableIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayVirtualInterfaceGroupIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayVirtualInterfaceIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      SnapshotIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    HostIds: Schema.optionalKey(Schema.Array(Schema.String)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MacModificationTaskIds: Schema.optionalKey(Schema.Array(Schema.String)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      PrefixListIds: Schema.optionalKey(Schema.Array(Schema.String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        PrefixListIds: "PrefixListId",
      }),
    ),
  );

export type DescribeManagedPrefixListsRequest =
  typeof DescribeManagedPrefixListsRequest.Type;

export const DescribeMovingAddressesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PublicIps: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filter: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NatGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      NatGatewayIds: "NatGatewayId",
    }),
  ),
);

export type DescribeNatGatewaysRequest = typeof DescribeNatGatewaysRequest.Type;

export const DescribeNetworkAclsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    NetworkAclIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      NetworkInsightsAccessScopeAnalysisIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      NetworkInsightsAccessScopeId: Schema.optionalKey(Schema.String),
      AnalysisStartTimeBegin: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      AnalysisStartTimeEnd: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      NetworkInsightsAccessScopeIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      NetworkInsightsAnalysisIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      NetworkInsightsPathId: Schema.optionalKey(Schema.String),
      AnalysisStartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      AnalysisEndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      NetworkInsightsPathIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      NetworkInterfacePermissionIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(255).annotate({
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
    }).pipe(
      encodeKeys({
        NetworkInterfaceIds: "NetworkInterfaceId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeNetworkInterfacesRequest =
  typeof DescribeNetworkInterfacesRequest.Type;

export const DescribeOutpostLagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OutpostLagIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      GroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      GroupNames: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    NextToken: Schema.optionalKey(Schema.String),
    PrefixListIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      PoolIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
  Schema.Struct({
    RegionNames: Schema.optionalKey(Schema.Array(Schema.String)),
    AllRegions: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      ReplaceRootVolumeTaskIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ReservedInstancesId: Schema.optionalKey(Schema.String),
      ReservedInstancesListingId: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      ReservedInstancesModificationIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      RouteServerEndpointIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      RouteServerPeerIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      RouteServerIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    RouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      SecondaryInterfaceIds: Schema.optionalKey(Schema.Array(Schema.String)),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
        SecondaryInterfaceIds: "SecondaryInterfaceId",
      }),
    ),
  );

export type DescribeSecondaryInterfacesRequest =
  typeof DescribeSecondaryInterfacesRequest.Type;

export const DescribeSecondaryNetworksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      SecondaryNetworkIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      SecondarySubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      SecurityGroupRuleIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      GroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      GroupNames: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      ServiceLinkVirtualInterfaceIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeSnapshotTierStatusRequest =
  typeof DescribeSnapshotTierStatusRequest.Type;

export const DescribeSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    NextToken: Schema.optionalKey(Schema.String),
    OwnerIds: Schema.optionalKey(Schema.Array(Schema.String)),
    RestorableByUserIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SnapshotIds: Schema.optionalKey(Schema.Array(Schema.String)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SpotInstanceRequestIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      ImageIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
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
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
      SubnetIds: "SubnetId",
    }),
  ),
);

export type DescribeSubnetsRequest = typeof DescribeSubnetsRequest.Type;

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    NextToken: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
    }),
  ),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const DescribeTrafficMirrorFilterRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficMirrorFilterRuleIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      TrafficMirrorFilterId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TrafficMirrorFilterIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TrafficMirrorSessionIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TrafficMirrorTargetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TransitGatewayAttachmentIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayConnectPeerIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayMeteringPolicyIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayMulticastDomainIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type DescribeTransitGatewayMulticastDomainsRequest =
  typeof DescribeTransitGatewayMulticastDomainsRequest.Type;

export const DescribeTransitGatewayPeeringAttachmentsRequest =
  DescribeTransitGatewayAttachmentsRequest;

export type DescribeTransitGatewayPeeringAttachmentsRequest =
  typeof DescribeTransitGatewayPeeringAttachmentsRequest.Type;

export const DescribeTransitGatewayPolicyTablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayPolicyTableIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayRouteTableAnnouncementIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayRouteTableIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      AssociationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(255).annotate({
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
    Schema.Struct({
      VerifiedAccessEndpointIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
      VerifiedAccessGroupId: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessInstanceIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessInstanceIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessTrustProviderIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        VerifiedAccessTrustProviderIds: "VerifiedAccessTrustProviderId",
        Filters: "Filter",
      }),
    ),
  );

export type DescribeVerifiedAccessTrustProvidersRequest =
  typeof DescribeVerifiedAccessTrustProvidersRequest.Type;

export const DescribeVolumeStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      VolumeIds: Schema.optionalKey(Schema.Array(Schema.String)),
      IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
  Schema.Struct({
    VolumeIds: Schema.optionalKey(Schema.Array(Schema.String)),
    IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VolumeIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      IncludeManagedResources: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      ExclusionIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      VpcEncryptionControlIds: Schema.optionalKey(Schema.Array(Schema.String)),
      VpcIds: Schema.optionalKey(Schema.Array(Schema.String)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcEndpointIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ConnectionNotificationId: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceNames: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      ServiceRegions: Schema.optionalKey(Schema.Array(Schema.String)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcEndpointIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcPeeringConnectionIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    VpcIds: Schema.optionalKey(Schema.Array(Schema.String)),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VpnConcentratorIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(200).annotate({
            expected: "a value greater than or equal to 200",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      VpnConnectionIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    VpnGatewayIds: Schema.optionalKey(Schema.Array(Schema.String)),
    DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      S3Bucket: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
  );

export type ExportTransitGatewayRoutesRequest =
  typeof ExportTransitGatewayRoutesRequest.Type;

export const GetCoipPoolUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PoolId: Schema.String,
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
    }),
  ),
);

export type GetCoipPoolUsageRequest = typeof GetCoipPoolUsageRequest.Type;

export const GetIpamDiscoveredAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryId: Schema.String,
      DiscoveryRegion: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryId: Schema.String,
      AddressRegion: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryId: Schema.String,
      ResourceRegion: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IpamPolicyId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolId: Schema.String,
      IpamPoolAllocationId: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          Schema.isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        Filters: "Filter",
      }),
    ),
);

export type GetIpamPoolAllocationsRequest =
  typeof GetIpamPoolAllocationsRequest.Type;

export const GetIpamPoolCidrsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamPoolId: Schema.String,
    Filters: Schema.optionalKey(Schema.Array(Filter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      Filters: "Filter",
    }),
  ),
);

export type GetIpamPoolCidrsRequest = typeof GetIpamPoolCidrsRequest.Type;

export const GetIpamPrefixListResolverRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverId: Schema.String,
      IpamPrefixListResolverVersions: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isFinite())),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      RouteServerId: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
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
    Schema.Struct({
      VpcId: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      SubnetId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      TransitGatewayAttachmentId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayMeteringPolicyId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayMulticastDomainId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayPolicyTableId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayRouteTableId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      Filters: Schema.Array(Filter),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      AllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Attribute: Schema.optionalKey(AddressAttributeName),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      AllocationId: Schema.String,
      Attribute: AddressAttributeName,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ResetAddressAttributeRequest =
  typeof ResetAddressAttributeRequest.Type;

export const DescribeCapacityReservationBillingRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CapacityReservationIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Role: CallerRole,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      EventType: Schema.optionalKey(FleetEventType1),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      FleetId: Schema.String,
      StartTime: Schema.String.annotate({ format: "date-time" }),
    }),
);

export type DescribeFleetHistoryRequest =
  typeof DescribeFleetHistoryRequest.Type;

export const DescribeFpgaImageAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      FpgaImageId: Schema.String,
      Attribute: FpgaImageAttributeName,
    }),
  );

export type DescribeFpgaImageAttributeRequest =
  typeof DescribeFpgaImageAttributeRequest.Type;

export const DescribeImageAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Attribute: ImageAttributeName,
      ImageId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DescribeImageAttributeRequest =
  typeof DescribeImageAttributeRequest.Type;

export const DescribeInstanceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      LocationType: Schema.optionalKey(LocationType1),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceTypes: Schema.optionalKey(
        Schema.Array(InstanceType1).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(100),
        ),
      ),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IncludeUnsupportedInRegion: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      InstanceTypes: Schema.optionalKey(Schema.Array(InstanceType1)),
      ProductDescriptions: Schema.optionalKey(Schema.Array(Schema.String)),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceId: Schema.String,
      Attribute: Schema.optionalKey(NetworkInterfaceAttribute),
    }),
  );

export type DescribeNetworkInterfaceAttributeRequest =
  typeof DescribeNetworkInterfaceAttributeRequest.Type;

export const DescribeReservedInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OfferingClass: Schema.optionalKey(OfferingClassType1),
      ReservedInstancesIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      OfferingType: Schema.optionalKey(OfferingTypeValues1),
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
    Schema.Struct({
      AvailabilityZone: Schema.optionalKey(Schema.String),
      IncludeMarketplace: Schema.optionalKey(Schema.Boolean),
      InstanceType: Schema.optionalKey(InstanceType1),
      MaxDuration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      MaxInstanceCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      MinDuration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      OfferingClass: Schema.optionalKey(OfferingClassType1),
      ProductDescription: Schema.optionalKey(RIProductDescription1),
      ReservedInstancesOfferingIds: Schema.optionalKey(
        Schema.Array(Schema.String),
      ),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      InstanceTenancy: Schema.optionalKey(Tenancy1),
      OfferingType: Schema.optionalKey(OfferingTypeValues1),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      FirstSlotStartTimeRange: SlotDateTimeRangeRequest,
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      MaxSlotDurationInHours: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      MinSlotDurationInHours: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      ScheduledInstanceIds: Schema.optionalKey(Schema.Array(Schema.String)),
      SlotStartTimeRange: Schema.optionalKey(SlotStartTimeRangeRequest),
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
    Schema.Struct({
      Attribute: SnapshotAttributeName,
      SnapshotId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DescribeSnapshotAttributeRequest =
  typeof DescribeSnapshotAttributeRequest.Type;

export const ResetSnapshotAttributeRequest = DescribeSnapshotAttributeRequest;

export type ResetSnapshotAttributeRequest =
  typeof ResetSnapshotAttributeRequest.Type;

export const DescribeSpotFleetRequestHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      SpotFleetRequestId: Schema.String,
      EventType: Schema.optionalKey(EventType1),
      StartTime: Schema.String.annotate({ format: "date-time" }),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      Attribute: VolumeAttributeName,
      VolumeId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DescribeVolumeAttributeRequest =
  typeof DescribeVolumeAttributeRequest.Type;

export const DescribeVpcAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Attribute: VpcAttributeName,
      VpcId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type DescribeVpcAttributeRequest =
  typeof DescribeVpcAttributeRequest.Type;

export const DisableAwsNetworkPerformanceMetricSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Source: Schema.optionalKey(Schema.String),
      Destination: Schema.optionalKey(Schema.String),
      Metric: Schema.optionalKey(MetricType1),
      Statistic: Schema.optionalKey(StatisticType1),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DisableAwsNetworkPerformanceMetricSubscriptionRequest =
  typeof DisableAwsNetworkPerformanceMetricSubscriptionRequest.Type;

export const EnableAwsNetworkPerformanceMetricSubscriptionRequest =
  DisableAwsNetworkPerformanceMetricSubscriptionRequest;

export type EnableAwsNetworkPerformanceMetricSubscriptionRequest =
  typeof EnableAwsNetworkPerformanceMetricSubscriptionRequest.Type;

export const EnableAllowedImagesSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AllowedImagesSettingsState: AllowedImagesSettingsEnabledState1,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type EnableAllowedImagesSettingsRequest =
  typeof EnableAllowedImagesSettingsRequest.Type;

export const EnableFastLaunchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImageId: Schema.String,
    ResourceType: Schema.optionalKey(Schema.String),
    SnapshotConfiguration: Schema.optionalKey(
      FastLaunchSnapshotConfigurationRequest,
    ),
    LaunchTemplate: Schema.optionalKey(
      FastLaunchLaunchTemplateSpecificationRequest,
    ),
    MaxParallelLaunches: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type EnableFastLaunchRequest = typeof EnableFastLaunchRequest.Type;

export const EnableImageBlockPublicAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ImageBlockPublicAccessState: ImageBlockPublicAccessEnabledState1,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type EnableImageBlockPublicAccessRequest =
  typeof EnableImageBlockPublicAccessRequest.Type;

export const EnableSnapshotBlockPublicAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      State: SnapshotBlockPublicAccessState1,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type EnableSnapshotBlockPublicAccessRequest =
  typeof EnableSnapshotBlockPublicAccessRequest.Type;

export const GetDefaultCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceFamily: UnlimitedSupportedInstanceFamily1,
    }),
  );

export type GetDefaultCreditSpecificationRequest =
  typeof GetDefaultCreditSpecificationRequest.Type;

export const ModifyDefaultCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceFamily: UnlimitedSupportedInstanceFamily1,
      CpuCredits: Schema.String,
    }),
  );

export type ModifyDefaultCreditSpecificationRequest =
  typeof ModifyDefaultCreditSpecificationRequest.Type;

export const GetInstanceTpmEkPubRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: Schema.String,
    KeyType: EkPubKeyType1,
    KeyFormat: EkPubKeyFormat1,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetInstanceTpmEkPubRequest = typeof GetInstanceTpmEkPubRequest.Type;

export const GetIpamPolicyAllocationRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPolicyId: Schema.String,
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      Locale: Schema.optionalKey(Schema.String),
      ResourceType: Schema.optionalKey(IpamPolicyResourceType1),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Filters: Schema.optionalKey(Schema.Array(Filter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IpamScopeId: Schema.String,
      IpamPoolId: Schema.optionalKey(Schema.String),
      ResourceId: Schema.optionalKey(Schema.String),
      ResourceType: Schema.optionalKey(IpamResourceType1),
      ResourceTag: Schema.optionalKey(RequestIpamResourceTag),
      ResourceOwner: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamInternetRegistryAssociationId: Schema.String,
      DeltaId: Schema.optionalKey(Schema.String),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ChronologicalOrder: Schema.optionalKey(ChronologicalOrder),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetIpamRoutingPolicyRegistrationDeltasRequest =
  typeof GetIpamRoutingPolicyRegistrationDeltasRequest.Type;

export const LockSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SnapshotId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
    LockMode: LockMode,
    CoolOffPeriod: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(72).annotate({
          expected: "a value less than or equal to 72",
        }),
      ),
    ),
    LockDuration: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    ExpirationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
);

export type LockSnapshotRequest = typeof LockSnapshotRequest.Type;

export const ModifyAccountVpcEncryptionControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Mode: Schema.optionalKey(AccountVpcEncryptionControlMode1),
      InternetGateway: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      EgressOnlyInternetGateway: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      NatGateway: Schema.optionalKey(VpcEncryptionControlExclusionStateInput),
      VirtualPrivateGateway: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VpcPeering: Schema.optionalKey(VpcEncryptionControlExclusionStateInput),
      Lambda: Schema.optionalKey(VpcEncryptionControlExclusionStateInput),
      VpcLattice: Schema.optionalKey(VpcEncryptionControlExclusionStateInput),
      ElasticFileSystem: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
    }),
  );

export type ModifyAccountVpcEncryptionControlRequest =
  typeof ModifyAccountVpcEncryptionControlRequest.Type;

export const ModifyAvailabilityZoneGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GroupName: Schema.String,
      OptInStatus: ModifyAvailabilityZoneOptInStatus,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyAvailabilityZoneGroupRequest =
  typeof ModifyAvailabilityZoneGroupRequest.Type;

export const ModifyClientVpnEndpointAuthorizationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      PolicyDocument: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      ShadowMode: Schema.optionalKey(ClientVpnAuthorizationPolicyShadowMode1),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyClientVpnEndpointAuthorizationPolicyRequest =
  typeof ModifyClientVpnEndpointAuthorizationPolicyRequest.Type;

export const ModifyVolumeAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutoEnableIO: Schema.optionalKey(AttributeBooleanValue1),
      VolumeId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ModifyVolumeAttributeRequest =
  typeof ModifyVolumeAttributeRequest.Type;

export const ModifyVpcAttributeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EnableDnsHostnames: Schema.optionalKey(AttributeBooleanValue1),
    EnableDnsSupport: Schema.optionalKey(AttributeBooleanValue1),
    VpcId: Schema.String,
    EnableNetworkAddressUsageMetrics: Schema.optionalKey(
      AttributeBooleanValue1,
    ),
  }),
);

export type ModifyVpcAttributeRequest = typeof ModifyVpcAttributeRequest.Type;

export const ModifyInstanceCpuOptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceId: Schema.String,
      CoreCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ThreadsPerCore: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      NestedVirtualization: Schema.optionalKey(
        NestedVirtualizationSpecification1,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ModifyInstanceCpuOptionsRequest =
  typeof ModifyInstanceCpuOptionsRequest.Type;

export const ModifyInstanceCreditSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      InstanceCreditSpecifications: Schema.Array(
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
    Schema.Struct({
      InstanceId: Schema.String,
      AutoRecovery: Schema.optionalKey(InstanceAutoRecoveryState1),
      RebootMigration: Schema.optionalKey(InstanceRebootMigrationState1),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyInstanceMaintenanceOptionsRequest =
  typeof ModifyInstanceMaintenanceOptionsRequest.Type;

export const ModifyInstanceMetadataDefaultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HttpTokens: Schema.optionalKey(MetadataDefaultHttpTokensState),
      HttpPutResponseHopLimit: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      HttpEndpoint: Schema.optionalKey(DefaultInstanceMetadataEndpointState),
      InstanceMetadataTags: Schema.optionalKey(
        DefaultInstanceMetadataTagsState,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      HttpTokensEnforced: Schema.optionalKey(DefaultHttpTokensEnforcedState),
    }),
  );

export type ModifyInstanceMetadataDefaultsRequest =
  typeof ModifyInstanceMetadataDefaultsRequest.Type;

export const ModifyInstanceMetadataOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: Schema.String,
      HttpTokens: Schema.optionalKey(HttpTokensState1),
      HttpPutResponseHopLimit: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      HttpEndpoint: Schema.optionalKey(InstanceMetadataEndpointState1),
      DryRun: Schema.optionalKey(Schema.Boolean),
      HttpProtocolIpv6: Schema.optionalKey(InstanceMetadataProtocolState1),
      InstanceMetadataTags: Schema.optionalKey(InstanceMetadataTagsState1),
    }),
  );

export type ModifyInstanceMetadataOptionsRequest =
  typeof ModifyInstanceMetadataOptionsRequest.Type;

export const ModifyInstanceNetworkPerformanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: Schema.String,
      BandwidthWeighting: InstanceBandwidthWeighting1,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyInstanceNetworkPerformanceRequest =
  typeof ModifyInstanceNetworkPerformanceRequest.Type;

export const ModifyInstancePlacementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GroupName: Schema.optionalKey(Schema.String),
      PartitionNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      HostResourceGroupArn: Schema.optionalKey(Schema.String),
      GroupId: Schema.optionalKey(Schema.String),
      InstanceId: Schema.String,
      Tenancy: Schema.optionalKey(HostTenancy),
      Affinity: Schema.optionalKey(Affinity),
      HostId: Schema.optionalKey(Schema.String),
    }),
);

export type ModifyInstancePlacementRequest =
  typeof ModifyInstancePlacementRequest.Type;

export const ModifyIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamId: Schema.String,
    Description: Schema.optionalKey(Schema.String),
    AddOperatingRegions: Schema.optionalKey(
      Schema.Array(AddIpamOperatingRegion).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(50),
      ),
    ),
    RemoveOperatingRegions: Schema.optionalKey(
      Schema.Array(RemoveIpamOperatingRegion).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(50),
      ),
    ),
    Tier: Schema.optionalKey(IpamTier1),
    EnablePrivateGua: Schema.optionalKey(Schema.Boolean),
    MeteredAccount: Schema.optionalKey(IpamMeteredAccount1),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPolicyId: Schema.String,
      Locale: Schema.String,
      ResourceType: IpamPolicyResourceType1,
      AllocationRules: Schema.optionalKey(
        Schema.Array(IpamPolicyAllocationRuleRequest),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamResourceDiscoveryId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      AddOperatingRegions: Schema.optionalKey(
        Schema.Array(AddIpamOperatingRegion).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(50),
        ),
      ),
      RemoveOperatingRegions: Schema.optionalKey(
        Schema.Array(RemoveIpamOperatingRegion).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(50),
        ),
      ),
      AddOrganizationalUnitExclusions: Schema.optionalKey(
        Schema.Array(AddIpamOrganizationalUnitExclusion).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(10),
        ),
      ),
      RemoveOrganizationalUnitExclusions: Schema.optionalKey(
        Schema.Array(RemoveIpamOrganizationalUnitExclusion).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(10),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PrefixListId: Schema.String,
      CurrentVersion: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      PrefixListName: Schema.optionalKey(Schema.String),
      AddEntries: Schema.optionalKey(
        Schema.Array(AddPrefixListEntry).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(100),
        ),
      ),
      RemoveEntries: Schema.optionalKey(
        Schema.Array(RemovePrefixListEntry).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(100),
        ),
      ),
      MaxEntries: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      IpamPrefixListResolverSyncEnabled: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      DefaultVisibility: ManagedResourceDefaultVisibility1,
    }),
  );

export type ModifyManagedResourceVisibilityRequest =
  typeof ModifyManagedResourceVisibilityRequest.Type;

export const ModifyPrivateDnsNameOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      PrivateDnsHostnameType: Schema.optionalKey(HostnameType1),
      EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
      EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyPrivateDnsNameOptionsRequest =
  typeof ModifyPrivateDnsNameOptionsRequest.Type;

export const ModifySubnetAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AssignIpv6AddressOnCreation: Schema.optionalKey(AttributeBooleanValue1),
      MapPublicIpOnLaunch: Schema.optionalKey(AttributeBooleanValue1),
      SubnetId: Schema.String,
      MapCustomerOwnedIpOnLaunch: Schema.optionalKey(AttributeBooleanValue1),
      CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
      EnableDns64: Schema.optionalKey(AttributeBooleanValue1),
      PrivateDnsHostnameTypeOnLaunch: Schema.optionalKey(HostnameType1),
      EnableResourceNameDnsARecordOnLaunch: Schema.optionalKey(
        AttributeBooleanValue1,
      ),
      EnableResourceNameDnsAAAARecordOnLaunch: Schema.optionalKey(
        AttributeBooleanValue1,
      ),
      EnableLniAtDeviceIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DisableLniAtDeviceIndex: Schema.optionalKey(AttributeBooleanValue1),
    }),
);

export type ModifySubnetAttributeRequest =
  typeof ModifySubnetAttributeRequest.Type;

export const ModifyPublicIpDnsNameOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NetworkInterfaceId: Schema.String,
      HostnameType: PublicIpDnsOption,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyPublicIpDnsNameOptionsRequest =
  typeof ModifyPublicIpDnsNameOptionsRequest.Type;

export const ModifySnapshotTierRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SnapshotId: Schema.String,
    StorageTier: Schema.optionalKey(TargetStorageTier),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifySnapshotTierRequest = typeof ModifySnapshotTierRequest.Type;

export const ModifyTrafficMirrorFilterNetworkServicesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficMirrorFilterId: Schema.String,
      AddNetworkServices: Schema.optionalKey(
        Schema.Array(TrafficMirrorNetworkService1),
      ),
      RemoveNetworkServices: Schema.optionalKey(
        Schema.Array(TrafficMirrorNetworkService1),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TrafficMirrorFilterRuleId: Schema.String,
      TrafficDirection: Schema.optionalKey(TrafficDirection1),
      RuleNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      RuleAction: Schema.optionalKey(TrafficMirrorRuleAction1),
      DestinationPortRange: Schema.optionalKey(TrafficMirrorPortRangeRequest),
      SourcePortRange: Schema.optionalKey(TrafficMirrorPortRangeRequest),
      Protocol: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      DestinationCidrBlock: Schema.optionalKey(Schema.String),
      SourceCidrBlock: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      RemoveFields: Schema.optionalKey(
        Schema.Array(TrafficMirrorFilterRuleField),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TrafficMirrorSessionId: Schema.String,
      TrafficMirrorTargetId: Schema.optionalKey(Schema.String),
      TrafficMirrorFilterId: Schema.optionalKey(Schema.String),
      PacketLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      SessionNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      VirtualNetworkId: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Description: Schema.optionalKey(Schema.String),
      RemoveFields: Schema.optionalKey(Schema.Array(TrafficMirrorSessionField)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayAttachmentId: Schema.String,
      NatGatewaySupport: Schema.optionalKey(
        TransitGatewayAttachmentNatGatewaySupportValue,
      ),
      NatSystemRouteSupport: Schema.optionalKey(
        TransitGatewayAttachmentNatSystemRouteSupportValue1,
      ),
      NatGatewayRules: Schema.optionalKey(
        Schema.Array(TransitGatewayNatRuleRequest).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(50),
        ),
      ),
      ResetNatGatewayRules: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessTrustProviderId: Schema.String,
      OidcOptions: Schema.optionalKey(
        ModifyVerifiedAccessTrustProviderOidcOptions,
      ),
      DeviceOptions: Schema.optionalKey(
        ModifyVerifiedAccessTrustProviderDeviceOptions,
      ),
      Description: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      SseSpecification: Schema.optionalKey(
        VerifiedAccessSseSpecificationRequest,
      ),
      NativeApplicationOidcOptions: Schema.optionalKey(
        ModifyVerifiedAccessNativeApplicationOidcOptions,
      ),
    }),
  );

export type ModifyVerifiedAccessTrustProviderRequest =
  typeof ModifyVerifiedAccessTrustProviderRequest.Type;

export const ModifyVpcBlockPublicAccessOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InternetGatewayBlockMode: InternetGatewayBlockMode1,
    }),
  );

export type ModifyVpcBlockPublicAccessOptionsRequest =
  typeof ModifyVpcBlockPublicAccessOptionsRequest.Type;

export const ModifyVpcEncryptionControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcEncryptionControlId: Schema.String,
      Mode: Schema.optionalKey(VpcEncryptionControlMode1),
      InternetGatewayExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      EgressOnlyInternetGatewayExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      NatGatewayExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VirtualPrivateGatewayExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VpcPeeringExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      LambdaExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      VpcLatticeExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
      ElasticFileSystemExclusion: Schema.optionalKey(
        VpcEncryptionControlExclusionStateInput,
      ),
    }),
  );

export type ModifyVpcEncryptionControlRequest =
  typeof ModifyVpcEncryptionControlRequest.Type;

export const ModifyVpcEndpointPayerResponsibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.optionalKey(Schema.String),
      VpcEndpointId: Schema.String,
      PayerResponsibility: PayerResponsibilityType1,
      Scope: PayerResponsibilityScope1,
    }),
  );

export type ModifyVpcEndpointPayerResponsibilityRequest =
  typeof ModifyVpcEndpointPayerResponsibilityRequest.Type;

export const ModifyVpcEndpointServicePayerResponsibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ServiceId: Schema.String,
      PayerResponsibility: PayerResponsibility1,
    }),
  );

export type ModifyVpcEndpointServicePayerResponsibilityRequest =
  typeof ModifyVpcEndpointServicePayerResponsibilityRequest.Type;

export const ModifyVpcPeeringConnectionOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccepterPeeringConnectionOptions: Schema.optionalKey(
        PeeringConnectionOptionsRequest,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      RequesterPeeringConnectionOptions: Schema.optionalKey(
        PeeringConnectionOptionsRequest,
      ),
      VpcPeeringConnectionId: Schema.String,
    }),
  );

export type ModifyVpcPeeringConnectionOptionsRequest =
  typeof ModifyVpcPeeringConnectionOptionsRequest.Type;

export const ModifyVpcTenancyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcId: Schema.String,
    InstanceTenancy: VpcTenancy,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyVpcTenancyRequest = typeof ModifyVpcTenancyRequest.Type;

export const ModifyVpnConnectionOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VpnConnectionId: Schema.String,
      LocalIpv4NetworkCidr: Schema.optionalKey(Schema.String),
      RemoteIpv4NetworkCidr: Schema.optionalKey(Schema.String),
      LocalIpv6NetworkCidr: Schema.optionalKey(Schema.String),
      RemoteIpv6NetworkCidr: Schema.optionalKey(Schema.String),
      TunnelBandwidth: Schema.optionalKey(VpnTunnelBandwidth1),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyVpnConnectionOptionsRequest =
  typeof ModifyVpnConnectionOptionsRequest.Type;

export const ProvisionIpamByoasnRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamId: Schema.String,
    Asn: Schema.String,
    AsnAuthorizationContext: AsnAuthorizationContext,
  }),
);

export type ProvisionIpamByoasnRequest = typeof ProvisionIpamByoasnRequest.Type;

export const ProvisionIpamPoolCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolId: Schema.String,
      Cidr: Schema.optionalKey(Schema.String),
      CidrAuthorizationContext: Schema.optionalKey(
        IpamCidrAuthorizationContext,
      ),
      NetmaskLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ClientToken: Schema.optionalKey(Schema.String),
      VerificationMethod: Schema.optionalKey(VerificationMethod),
      IpamExternalResourceVerificationTokenId: Schema.optionalKey(
        Schema.String,
      ),
    }),
);

export type ProvisionIpamPoolCidrRequest =
  typeof ProvisionIpamPoolCidrRequest.Type;

export const PurchaseScheduledInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      PurchaseRequests: Schema.Array(PurchaseRequest).check(
        Schema.isMinLength(1),
      ),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceTagAttribute: RegisterInstanceTagAttributeRequest,
    }),
  );

export type RegisterInstanceEventNotificationAttributesRequest =
  typeof RegisterInstanceEventNotificationAttributesRequest.Type;

export const ReplaceImageInstanceTypeSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ImageId: Schema.String,
      InstanceTypeSpecification: Schema.optionalKey(
        InstanceTypeSpecificationRequest,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ReplaceImageInstanceTypeSpecificationRequest =
  typeof ReplaceImageInstanceTypeSpecificationRequest.Type;

export const ReportInstanceStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Instances: Schema.Array(Schema.String),
      Status: ReportStatusType,
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ReasonCodes: Schema.Array(ReportInstanceReasonCodes),
      Description: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      FpgaImageId: Schema.String,
      Attribute: Schema.optionalKey(ResetFpgaImageAttributeName),
    }),
);

export type ResetFpgaImageAttributeRequest =
  typeof ResetFpgaImageAttributeRequest.Type;

export const ResetImageAttributeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attribute: ResetImageAttributeName,
    ImageId: Schema.String,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ResetImageAttributeRequest = typeof ResetImageAttributeRequest.Type;

export const AssociateInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceEventWindowId: Schema.String,
      AssociationTarget: InstanceEventWindowAssociationRequest,
    }),
  );

export type AssociateInstanceEventWindowRequest =
  typeof AssociateInstanceEventWindowRequest.Type;

export const DisassociateInstanceEventWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceEventWindowId: Schema.String,
      AssociationTarget: InstanceEventWindowDisassociationRequest,
    }),
  );

export type DisassociateInstanceEventWindowRequest =
  typeof DisassociateInstanceEventWindowRequest.Type;

export const ImportVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    Image: DiskImageDetail,
    Description: Schema.optionalKey(Schema.String),
    Volume: VolumeDetail,
  }),
);

export type ImportVolumeRequest = typeof ImportVolumeRequest.Type;

export const CreateReservedInstancesListingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReservedInstancesId: Schema.String,
      InstanceCount: Schema.Number.check(Schema.isFinite()),
      PriceSchedules: Schema.Array(PriceScheduleSpecification),
      ClientToken: Schema.String,
    }),
  );

export type CreateReservedInstancesListingRequest =
  typeof CreateReservedInstancesListingRequest.Type;

export const PurchaseReservedInstancesOfferingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceCount: Schema.Number.check(Schema.isFinite()),
      ReservedInstancesOfferingId: Schema.String,
      PurchaseTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      LimitPrice: Schema.optionalKey(ReservedInstanceLimitPrice),
    }),
  );

export type PurchaseReservedInstancesOfferingRequest =
  typeof PurchaseReservedInstancesOfferingRequest.Type;

export const AcceptAddressTransferRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Address: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type AcceptAddressTransferRequest =
  typeof AcceptAddressTransferRequest.Type;

export const AllocateAddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Domain: Schema.optionalKey(DomainType1),
    Address: Schema.optionalKey(Schema.String),
    PublicIpv4Pool: Schema.optionalKey(Schema.String),
    NetworkBorderGroup: Schema.optionalKey(Schema.String),
    CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    IpamPoolId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type AllocateAddressRequest = typeof AllocateAddressRequest.Type;

export const AllocateIpamPoolCidrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPoolId: Schema.String,
      Cidr: Schema.optionalKey(Schema.String),
      NetmaskLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ClientToken: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      PreviewNextCidr: Schema.optionalKey(Schema.Boolean),
      AllowedCidrs: Schema.optionalKey(Schema.Array(Schema.String)),
      DisallowedCidrs: Schema.optionalKey(Schema.Array(Schema.String)),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamId: Schema.String,
      IpamResourceDiscoveryId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type AssociateIpamResourceDiscoveryRequest =
  typeof AssociateIpamResourceDiscoveryRequest.Type;

export const CopyImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(128),
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(255),
      ),
    ),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(Schema.String),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
    ),
    SourceImageId: Schema.String,
    SourceRegion: Schema.String,
    DestinationOutpostArn: Schema.optionalKey(Schema.String),
    CopyImageTags: Schema.optionalKey(Schema.Boolean),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    SnapshotCopyCompletionDurationMinutes: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    DestinationAvailabilityZone: Schema.optionalKey(Schema.String),
    DestinationAvailabilityZoneId: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CopyImageRequest = typeof CopyImageRequest.Type;

export const CopySnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    DestinationOutpostArn: Schema.optionalKey(Schema.String),
    DestinationRegion: Schema.optionalKey(Schema.String),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(Schema.String),
    PresignedUrl: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SourceRegion: Schema.String,
    SourceSnapshotId: Schema.String,
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    CompletionDurationMinutes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2880).annotate({
          expected: "a value less than or equal to 2880",
        }),
      ),
    ),
    DestinationAvailabilityZone: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CopySnapshotRequest = typeof CopySnapshotRequest.Type;

export const CopyVolumesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceVolumeId: Schema.String,
    Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    VolumeType: Schema.optionalKey(VolumeType1),
    DryRun: Schema.optionalKey(Schema.Boolean),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    MultiAttachEnabled: Schema.optionalKey(Schema.Boolean),
    Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ClientToken: Schema.optionalKey(Schema.String),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CopyVolumesRequest = typeof CopyVolumesRequest.Type;

export const CreateCapacityManagerDataExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      S3BucketName: Schema.String,
      S3BucketPrefix: Schema.optionalKey(Schema.String),
      Schedule: Schedule1,
      OutputFormat: OutputFormat1,
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      InstanceType: Schema.String,
      InstancePlatform: CapacityReservationInstancePlatform1,
      AvailabilityZone: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      Tenancy: Schema.optionalKey(CapacityReservationTenancy1),
      InstanceCount: Schema.Number.check(Schema.isFinite()),
      EbsOptimized: Schema.optionalKey(Schema.Boolean),
      EphemeralStorage: Schema.optionalKey(Schema.Boolean),
      EndDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndDateType: Schema.optionalKey(EndDateType1),
      InstanceMatchCriteria: Schema.optionalKey(InstanceMatchCriteria1),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      OutpostArn: Schema.optionalKey(Schema.String.check(schemaPattern)),
      PlacementGroupArn: Schema.optionalKey(
        Schema.String.check(schemaPattern_2),
      ),
      StartDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CommitmentDuration: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(200000000).annotate({
            expected: "a value less than or equal to 200000000",
          }),
        ),
      ),
      DeliveryPreference: Schema.optionalKey(
        CapacityReservationDeliveryPreference1,
      ),
    }),
  );

export type CreateCapacityReservationRequest =
  typeof CreateCapacityReservationRequest.Type;

export const CreateCapacityReservationBySplittingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      SourceCapacityReservationId: Schema.String,
      InstanceCount: Schema.Number.check(Schema.isFinite()),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      CapacityReservationId: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      CapacityReservationId: Schema.String,
      NewStartDate: Schema.String.annotate({ format: "date-time" }),
      ClientToken: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VpcId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateCarrierGatewayRequest =
  typeof CreateCarrierGatewayRequest.Type;

export const CreateCoipPoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocalGatewayRouteTableId: Schema.String,
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateCoipPoolRequest = typeof CreateCoipPoolRequest.Type;

export const CreateCustomerGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BgpAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      PublicIp: Schema.optionalKey(Schema.String),
      CertificateArn: Schema.optionalKey(Schema.String),
      Type: GatewayType1,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DeviceName: Schema.optionalKey(Schema.String),
      IpAddress: Schema.optionalKey(Schema.String),
      BgpAsnExtended: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      MacCredentials: Schema.String.annotate({ format: "password" }),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateDelegateMacVolumeOwnershipTaskRequest =
  typeof CreateDelegateMacVolumeOwnershipTaskRequest.Type;

export const CreateDhcpOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DhcpConfigurations: Schema.Array(NewDhcpConfiguration),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateEgressOnlyInternetGatewayRequest =
  typeof CreateEgressOnlyInternetGatewayRequest.Type;

export const CreateFpgaImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    InputStorageLocation: StorageLocation,
    LogsStorageLocation: Schema.optionalKey(StorageLocation),
    Description: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    ClientToken: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateFpgaImageRequest = typeof CreateFpgaImageRequest.Type;

export const CreateInstanceConnectEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      SubnetId: Schema.String,
      SecurityGroupIds: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(16),
        ),
      ),
      PreserveClientIp: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      IpAddressType: Schema.optionalKey(IpAddressType1),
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
    Schema.Struct({
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      CapacityReservationId: Schema.String,
      InstanceCount: Schema.Number.check(Schema.isFinite()),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ZeroSizePreference: Schema.optionalKey(ZeroSizePreference1),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateInterruptibleCapacityReservationAllocationRequest =
  typeof CreateInterruptibleCapacityReservationAllocationRequest.Type;

export const CreateIpamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Description: Schema.optionalKey(Schema.String),
    OperatingRegions: Schema.optionalKey(
      Schema.Array(AddIpamOperatingRegion).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(50),
      ),
    ),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    ClientToken: Schema.optionalKey(Schema.String),
    Tier: Schema.optionalKey(IpamTier1),
    EnablePrivateGua: Schema.optionalKey(Schema.Boolean),
    MeteredAccount: Schema.optionalKey(IpamMeteredAccount1),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamId: Schema.String,
      Rir: Rir1,
      OrganizationHandle: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateIpamInternetRegistryAssociationRequest =
  typeof CreateIpamInternetRegistryAssociationRequest.Type;

export const CreateIpamPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    ClientToken: Schema.optionalKey(Schema.String),
    IpamId: Schema.String,
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateIpamPolicyRequest = typeof CreateIpamPolicyRequest.Type;

export const CreateIpamPrefixListResolverTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverId: Schema.String,
      PrefixListId: Schema.String,
      PrefixListRegion: Schema.String,
      DesiredVersion: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      TrackLatestVersion: Schema.Boolean,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Schema.String),
      OperatingRegions: Schema.optionalKey(
        Schema.Array(AddIpamOperatingRegion).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(50),
        ),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    KeyName: Schema.String,
    KeyType: Schema.optionalKey(KeyType1),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    KeyFormat: Schema.optionalKey(KeyFormat),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateKeyPairRequest = typeof CreateKeyPairRequest.Type;

export const CreateLocalGatewayRouteTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LocalGatewayId: Schema.String,
      Mode: Schema.optionalKey(LocalGatewayRouteTableMode1),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayRouteTableId: Schema.String,
      LocalGatewayVirtualInterfaceGroupId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayRouteTableId: Schema.String,
      VpcId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      LocalGatewayVirtualInterfaceGroupId: Schema.String,
      OutpostLagId: Schema.String,
      Vlan: Schema.Number.check(Schema.isFinite()),
      LocalAddress: Schema.String,
      PeerAddress: Schema.String,
      PeerBgpAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      PeerBgpAsnExtended: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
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
    Schema.Struct({
      LocalGatewayId: Schema.String,
      LocalBgpAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      LocalBgpAsnExtended: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      MacCredentials: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      MacSystemIntegrityProtectionConfiguration: Schema.optionalKey(
        MacSystemIntegrityProtectionConfigurationRequest,
      ),
      MacSystemIntegrityProtectionStatus:
        MacSystemIntegrityProtectionSettingStatus1,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      PrefixListName: Schema.String,
      Entries: Schema.optionalKey(
        Schema.Array(AddPrefixListEntry).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(100),
        ),
      ),
      MaxEntries: Schema.Number.check(Schema.isFinite()),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      AddressFamily: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        Entries: "Entry",
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateManagedPrefixListRequest =
  typeof CreateManagedPrefixListRequest.Type;

export const CreateNatGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityMode: Schema.optionalKey(AvailabilityMode1),
    AllocationId: Schema.optionalKey(Schema.String),
    ClientToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    SubnetId: Schema.optionalKey(Schema.String),
    VpcId: Schema.optionalKey(Schema.String),
    AvailabilityZoneAddresses: Schema.optionalKey(
      Schema.Array(AvailabilityZoneAddress),
    ),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    ConnectivityType: Schema.optionalKey(ConnectivityType1),
    PrivateIpAddress: Schema.optionalKey(Schema.String),
    SecondaryAllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SecondaryPrivateIpAddresses: Schema.optionalKey(
      Schema.Array(Schema.String),
    ),
    SecondaryPrivateIpAddressCount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(31).annotate({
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
  Schema.Struct({
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    ClientToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcId: Schema.String,
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateNetworkAclRequest = typeof CreateNetworkAclRequest.Type;

export const CreateNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Ipv4Prefixes: Schema.optionalKey(
        Schema.Array(Ipv4PrefixSpecificationRequest1),
      ),
      Ipv4PrefixCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6Prefixes: Schema.optionalKey(
        Schema.Array(Ipv6PrefixSpecificationRequest1),
      ),
      Ipv6PrefixCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      InterfaceType: Schema.optionalKey(NetworkInterfaceCreationType),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
      EnablePrimaryIpv6: Schema.optionalKey(Schema.Boolean),
      ConnectionTrackingSpecification: Schema.optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      Operator: Schema.optionalKey(OperatorRequest),
      SubnetId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      PrivateIpAddress: Schema.optionalKey(Schema.String),
      Groups: Schema.optionalKey(Schema.Array(Schema.String)),
      PrivateIpAddresses: Schema.optionalKey(
        Schema.Array(PrivateIpAddressSpecification1),
      ),
      SecondaryPrivateIpAddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Ipv6Addresses: Schema.optionalKey(Schema.Array(InstanceIpv6Address1)),
      Ipv6AddressCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      PartitionCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      SpreadLevel: Schema.optionalKey(SpreadLevel1),
      LinkedGroupId: Schema.optionalKey(Schema.String),
      Operator: Schema.optionalKey(OperatorRequest),
      ParentGroupId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      GroupName: Schema.optionalKey(Schema.String),
      Strategy: Schema.optionalKey(PlacementStrategy1),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      NetworkBorderGroup: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      InstanceId: Schema.String,
      SnapshotId: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ImageId: Schema.optionalKey(Schema.String),
      DeleteReplacedRootVolume: Schema.optionalKey(Schema.Boolean),
      VolumeInitializationRate: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      VolumeId: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Bucket: Schema.String,
      ObjectKey: Schema.String,
      Name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
        ),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateRestoreImageTaskRequest =
  typeof CreateRestoreImageTaskRequest.Type;

export const CreateRouteServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AmazonSideAsn: Schema.Number.check(Schema.isFinite()),
    ClientToken: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    PersistRoutes: Schema.optionalKey(RouteServerPersistRoutesAction),
    PersistRoutesDuration: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    SnsNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateRouteServerRequest = typeof CreateRouteServerRequest.Type;

export const CreateRouteServerEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RouteServerId: Schema.String,
      SubnetId: Schema.String,
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Ipv4CidrBlock: Schema.String,
      NetworkType: SecondaryNetworkType1,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateSecondaryNetworkRequest =
  typeof CreateSecondaryNetworkRequest.Type;

export const CreateSecondarySubnetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      Ipv4CidrBlock: Schema.String,
      SecondaryNetworkId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateSecondarySubnetRequest =
  typeof CreateSecondarySubnetRequest.Type;

export const CreateSecurityGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.String,
    GroupName: Schema.String,
    VpcId: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      Description: "GroupDescription",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSecurityGroupRequest = typeof CreateSecurityGroupRequest.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    OutpostArn: Schema.optionalKey(Schema.String),
    VolumeId: Schema.String,
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    Location: Schema.optionalKey(SnapshotLocationEnum),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const CreateSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    InstanceSpecification: InstanceSpecification,
    OutpostArn: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    CopyTagsFromSource: Schema.optionalKey(CopyTagsFromSource),
    Location: Schema.optionalKey(SnapshotLocationEnum),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSnapshotsRequest = typeof CreateSnapshotsRequest.Type;

export const CreateSubnetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    CidrBlock: Schema.optionalKey(Schema.String),
    Ipv6CidrBlock: Schema.optionalKey(Schema.String),
    OutpostArn: Schema.optionalKey(Schema.String),
    VpcId: Schema.String,
    Ipv6Native: Schema.optionalKey(Schema.Boolean),
    Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateSubnetRequest = typeof CreateSubnetRequest.Type;

export const CreateSubnetCidrReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubnetId: Schema.String,
      Cidr: Schema.String,
      ReservationType: SubnetCidrReservationType1,
      Description: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TrafficMirrorFilterId: Schema.String,
      TrafficDirection: TrafficDirection1,
      RuleNumber: Schema.Number.check(Schema.isFinite()),
      RuleAction: TrafficMirrorRuleAction1,
      DestinationPortRange: Schema.optionalKey(TrafficMirrorPortRangeRequest),
      SourcePortRange: Schema.optionalKey(TrafficMirrorPortRangeRequest),
      Protocol: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      DestinationCidrBlock: Schema.String,
      SourceCidrBlock: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      NetworkInterfaceId: Schema.String,
      TrafficMirrorTargetId: Schema.String,
      TrafficMirrorFilterId: Schema.String,
      PacketLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      SessionNumber: Schema.Number.check(Schema.isFinite()),
      VirtualNetworkId: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Description: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      NetworkInterfaceId: Schema.optionalKey(Schema.String),
      NetworkLoadBalancerArn: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      GatewayLoadBalancerEndpointId: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TransitGatewayAttachmentId: Schema.String,
      TransitGatewayAddress: Schema.optionalKey(Schema.String),
      PeerAddress: Schema.String,
      BgpOptions: Schema.optionalKey(TransitGatewayConnectRequestBgpOptions),
      InsideCidrBlocks: Schema.Array(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayId: Schema.String,
      MiddleboxAttachmentIds: Schema.optionalKey(Schema.Array(Schema.String)),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        MiddleboxAttachmentIds: "MiddleboxAttachmentId",
      }),
    ),
  );

export type CreateTransitGatewayMeteringPolicyRequest =
  typeof CreateTransitGatewayMeteringPolicyRequest.Type;

export const CreateTransitGatewayPolicyTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayRouteTableId: Schema.String,
      PeeringAttachmentId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VerifiedAccessInstanceId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      PolicyDocument: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SseSpecification: Schema.optionalKey(
        VerifiedAccessSseSpecificationRequest,
      ),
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
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      FIPSEnabled: Schema.optionalKey(Schema.Boolean),
      CidrEndpointsCustomSubDomain: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TrustProviderType: TrustProviderType1,
      UserTrustProviderType: Schema.optionalKey(UserTrustProviderType1),
      DeviceTrustProviderType: Schema.optionalKey(DeviceTrustProviderType1),
      OidcOptions: Schema.optionalKey(
        CreateVerifiedAccessTrustProviderOidcOptions,
      ),
      DeviceOptions: Schema.optionalKey(
        CreateVerifiedAccessTrustProviderDeviceOptions,
      ),
      PolicyReferenceName: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SseSpecification: Schema.optionalKey(
        VerifiedAccessSseSpecificationRequest,
      ),
      NativeApplicationOidcOptions: Schema.optionalKey(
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

export const CreateVolumeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityZone: Schema.optionalKey(Schema.String),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    KmsKeyId: Schema.optionalKey(Schema.String),
    OutpostArn: Schema.optionalKey(Schema.String),
    Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    SnapshotId: Schema.optionalKey(Schema.String),
    VolumeType: Schema.optionalKey(VolumeType1),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    MultiAttachEnabled: Schema.optionalKey(Schema.Boolean),
    Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ClientToken: Schema.optionalKey(Schema.String),
    VolumeInitializationRate: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Operator: Schema.optionalKey(OperatorRequest),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVolumeRequest = typeof CreateVolumeRequest.Type;

export const CreateVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CidrBlock: Schema.optionalKey(Schema.String),
    Ipv6Pool: Schema.optionalKey(Schema.String),
    Ipv6CidrBlock: Schema.optionalKey(Schema.String),
    Ipv4IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv4NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Ipv6IpamPoolId: Schema.optionalKey(Schema.String),
    Ipv6NetmaskLength: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Ipv6CidrBlockNetworkBorderGroup: Schema.optionalKey(Schema.String),
    VpcEncryptionControl: Schema.optionalKey(VpcEncryptionControlConfiguration),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    InstanceTenancy: Schema.optionalKey(Tenancy1),
    AmazonProvidedIpv6CidrBlock: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVpcRequest = typeof CreateVpcRequest.Type;

export const CreateVpcBlockPublicAccessExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      SubnetId: Schema.optionalKey(Schema.String),
      VpcId: Schema.optionalKey(Schema.String),
      InternetGatewayExclusionMode: InternetGatewayExclusionMode1,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      AcceptanceRequired: Schema.optionalKey(Schema.Boolean),
      PrivateDnsName: Schema.optionalKey(Schema.String),
      NetworkLoadBalancerArns: Schema.optionalKey(Schema.Array(Schema.String)),
      GatewayLoadBalancerArns: Schema.optionalKey(Schema.Array(Schema.String)),
      SupportedIpAddressTypes: Schema.optionalKey(Schema.Array(Schema.String)),
      SupportedRegions: Schema.optionalKey(Schema.Array(Schema.String)),
      ClientToken: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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

export const CreateVpcPeeringConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PeerRegion: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      VpcId: Schema.String,
      PeerVpcId: Schema.optionalKey(Schema.String),
      PeerOwnerId: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVpcPeeringConnectionRequest =
  typeof CreateVpcPeeringConnectionRequest.Type;

export const CreateVpnConcentratorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: VpnConcentratorType,
      TransitGatewayId: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateVpnConcentratorRequest =
  typeof CreateVpnConcentratorRequest.Type;

export const CreateVpnGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AvailabilityZone: Schema.optionalKey(Schema.String),
    Type: GatewayType1,
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    AmazonSideAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVpnGatewayRequest = typeof CreateVpnGatewayRequest.Type;

export const ExportImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientToken: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    DiskImageFormat: DiskImageFormat1,
    DryRun: Schema.optionalKey(Schema.Boolean),
    ImageId: Schema.String,
    S3ExportLocation: ExportTaskS3LocationRequest,
    RoleName: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ExportImageRequest = typeof ExportImageRequest.Type;

export const ImportKeyPairRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    KeyName: Schema.String,
    PublicKeyMaterial: Schema.String,
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ImportKeyPairRequest = typeof ImportKeyPairRequest.Type;

export const ProvisionByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Cidr: Schema.String,
    CidrAuthorizationContext: Schema.optionalKey(CidrAuthorizationContext),
    PubliclyAdvertisable: Schema.optionalKey(Schema.Boolean),
    Description: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    PoolTagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    MultiRegion: Schema.optionalKey(Schema.Boolean),
    NetworkBorderGroup: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      PoolTagSpecifications: "PoolTagSpecification",
    }),
  ),
);

export type ProvisionByoipCidrRequest = typeof ProvisionByoipCidrRequest.Type;

export const PurchaseCapacityBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      CapacityBlockOfferingId: Schema.String,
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
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      CurrencyCode: Schema.optionalKey(CurrencyCodeValues1),
      HostIdSet: Schema.Array(Schema.String),
      LimitPrice: Schema.optionalKey(Schema.String),
      OfferingId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      S3Bucket: Schema.String,
      S3Prefix: Schema.optionalKey(Schema.String),
      TargetId: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      NetworkInsightsAccessScopeId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.String,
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
    Schema.Struct({
      NetworkInsightsPathId: Schema.String,
      AdditionalAccounts: Schema.optionalKey(Schema.Array(Schema.String)),
      FilterInArns: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
      ),
      FilterOutArns: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.String,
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
  Schema.Struct({
    InstanceFamily: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    HostRecovery: Schema.optionalKey(HostRecovery1),
    OutpostArn: Schema.optionalKey(Schema.String),
    HostMaintenance: Schema.optionalKey(HostMaintenance1),
    AssetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    AvailabilityZoneId: Schema.optionalKey(Schema.String),
    CpuOptions: Schema.optionalKey(HostCpuOptionsRequest),
    AutoPlacement: Schema.optionalKey(AutoPlacement1),
    ClientToken: Schema.optionalKey(Schema.String),
    InstanceType: Schema.optionalKey(Schema.String),
    Quantity: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    AvailabilityZone: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
      AssetIds: "AssetId",
    }),
  ),
);

export type AllocateHostsRequest = typeof AllocateHostsRequest.Type;

export const AttachNetworkInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NetworkCardIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecification),
      EnaQueueCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceId: Schema.String,
      InstanceId: Schema.String,
      DeviceIndex: Schema.Number.check(Schema.isFinite()),
    }),
);

export type AttachNetworkInterfaceRequest =
  typeof AttachNetworkInterfaceRequest.Type;

export const ModifyNetworkInterfaceAttributeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecification),
      EnablePrimaryIpv6: Schema.optionalKey(Schema.Boolean),
      ConnectionTrackingSpecification: Schema.optionalKey(
        ConnectionTrackingSpecificationRequest1,
      ),
      AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
      AssociatedSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      NetworkInterfaceId: Schema.String,
      Description: Schema.optionalKey(AttributeValue1),
      SourceDestCheck: Schema.optionalKey(AttributeBooleanValue1),
      Groups: Schema.optionalKey(Schema.Array(Schema.String)),
      Attachment: Schema.optionalKey(NetworkInterfaceAttachmentChanges),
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
    Schema.Struct({
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      GroupId: Schema.String,
      SourceSecurityGroupName: Schema.optionalKey(Schema.String),
      SourceSecurityGroupOwnerId: Schema.optionalKey(Schema.String),
      IpProtocol: Schema.optionalKey(Schema.String),
      FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      CidrIp: Schema.optionalKey(Schema.String),
      IpPermissions: Schema.optionalKey(Schema.Array(IpPermission1)),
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
    Schema.Struct({
      CidrIp: Schema.optionalKey(Schema.String),
      FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      GroupId: Schema.optionalKey(Schema.String),
      GroupName: Schema.optionalKey(Schema.String),
      IpPermissions: Schema.optionalKey(Schema.Array(IpPermission1)),
      IpProtocol: Schema.optionalKey(Schema.String),
      SourceSecurityGroupName: Schema.optionalKey(Schema.String),
      SourceSecurityGroupOwnerId: Schema.optionalKey(Schema.String),
      ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      SecurityGroupRuleIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      GroupId: Schema.String,
      SourceSecurityGroupName: Schema.optionalKey(Schema.String),
      SourceSecurityGroupOwnerId: Schema.optionalKey(Schema.String),
      IpProtocol: Schema.optionalKey(Schema.String),
      FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      CidrIp: Schema.optionalKey(Schema.String),
      IpPermissions: Schema.optionalKey(Schema.Array(IpPermission1)),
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
    Schema.Struct({
      CidrIp: Schema.optionalKey(Schema.String),
      FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      GroupId: Schema.optionalKey(Schema.String),
      GroupName: Schema.optionalKey(Schema.String),
      IpPermissions: Schema.optionalKey(Schema.Array(IpPermission1)),
      IpProtocol: Schema.optionalKey(Schema.String),
      SourceSecurityGroupName: Schema.optionalKey(Schema.String),
      SourceSecurityGroupOwnerId: Schema.optionalKey(Schema.String),
      ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      SecurityGroupRuleIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      GroupId: Schema.optionalKey(Schema.String),
      GroupName: Schema.optionalKey(Schema.String),
      IpPermissions: Schema.optionalKey(Schema.Array(IpPermission1)),
      SecurityGroupRuleDescriptions: Schema.optionalKey(
        Schema.Array(SecurityGroupRuleDescription),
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
  Schema.Struct({
    InstanceId: Schema.String,
    Storage: Storage1,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type BundleInstanceRequest = typeof BundleInstanceRequest.Type;

export const CreateApplicationStatusCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HealthCheckPaths: Schema.optionalKey(
        Schema.Array(HealthCheckPathRequestObject),
      ),
      Aggregation: Schema.optionalKey(AggregationStatusEnum1),
      Protocol: NetworkProtocolEnum1,
      Port: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      Path: Schema.optionalKey(Schema.String),
      DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      IpVersion: Schema.optionalKey(IpVersionEnum1),
      IpScope: Schema.optionalKey(IpScopeEnum1),
      Interval: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Timeout: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      FailureThreshold: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SuccessThreshold: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      StatusCodeMatcher: Schema.optionalKey(Schema.String),
      InitializationGracePeriodSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      ApplicationStatusCheckId: Schema.String,
      Aggregation: Schema.optionalKey(AggregationStatusEnum1),
      HealthCheckPaths: Schema.optionalKey(
        Schema.Array(HealthCheckPathRequestObject),
      ),
      Protocol: Schema.optionalKey(NetworkProtocolEnum1),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      Path: Schema.optionalKey(Schema.String),
      DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      IpVersion: Schema.optionalKey(IpVersionEnum1),
      IpScope: Schema.optionalKey(IpScopeEnum1),
      Interval: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Timeout: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      FailureThreshold: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      SuccessThreshold: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      StatusCodeMatcher: Schema.optionalKey(Schema.String),
      InitializationGracePeriodSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        HealthCheckPaths: "HealthCheckPath",
      }),
    ),
  );

export type ModifyApplicationStatusCheckRequest =
  typeof ModifyApplicationStatusCheckRequest.Type;

export const CreateFlowLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    ClientToken: Schema.optionalKey(Schema.String),
    DeliverLogsPermissionArn: Schema.optionalKey(Schema.String),
    DeliverCrossAccountRole: Schema.optionalKey(Schema.String),
    LogGroupName: Schema.optionalKey(Schema.String),
    ResourceIds: Schema.Array(Schema.String),
    ResourceType: FlowLogsResourceType,
    TrafficType: Schema.optionalKey(TrafficType1),
    LogDestinationType: Schema.optionalKey(LogDestinationType1),
    LogDestination: Schema.optionalKey(Schema.String),
    LogFormat: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    MaxAggregationInterval: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    DestinationOptions: Schema.optionalKey(DestinationOptionsRequest),
    TagFieldSpecifications: Schema.optionalKey(
      Schema.Array(TagFieldSpecificationRequest).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(3),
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
    Schema.Struct({
      ImageId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
      ResourceTypes: Schema.Array(ImageUsageResourceTypeRequest),
      AccountIds: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(200),
        ),
      ),
      ClientToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(128),
        ),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Name: Schema.optionalKey(Schema.String),
      TimeRanges: Schema.optionalKey(
        Schema.Array(InstanceEventWindowTimeRangeRequest),
      ),
      CronExpression: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      Name: Schema.optionalKey(Schema.String),
      InstanceEventWindowId: Schema.String,
      TimeRanges: Schema.optionalKey(
        Schema.Array(InstanceEventWindowTimeRangeRequest),
      ),
      CronExpression: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      Description: Schema.optionalKey(Schema.String),
      InstanceId: Schema.String,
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamScopeId: Schema.String,
    Locale: Schema.optionalKey(Schema.String),
    SourceIpamPoolId: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    AddressFamily: AddressFamily1,
    AutoImport: Schema.optionalKey(Schema.Boolean),
    PubliclyAdvertisable: Schema.optionalKey(Schema.Boolean),
    AllocationMinNetmaskLength: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationMaxNetmaskLength: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationDefaultNetmaskLength: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    AllocationResourceTags: Schema.optionalKey(
      Schema.Array(RequestIpamResourceTag),
    ),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    ClientToken: Schema.optionalKey(Schema.String),
    AwsService: Schema.optionalKey(IpamPoolAwsService1),
    PublicIpSource: Schema.optionalKey(IpamPoolPublicIpSource1),
    SourceResource: Schema.optionalKey(IpamPoolSourceResourceRequest),
  }).pipe(
    encodeKeys({
      AllocationResourceTags: "AllocationResourceTag",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateIpamPoolRequest = typeof CreateIpamPoolRequest.Type;

export const CreateIpamScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamId: Schema.String,
    Description: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    ClientToken: Schema.optionalKey(Schema.String),
    ExternalAuthorityConfiguration: Schema.optionalKey(
      ExternalAuthorityConfiguration,
    ),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateIpamScopeRequest = typeof CreateIpamScopeRequest.Type;

export const ModifyIpamScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    IpamScopeId: Schema.String,
    Description: Schema.optionalKey(Schema.String),
    ExternalAuthorityConfiguration: Schema.optionalKey(
      ExternalAuthorityConfiguration,
    ),
    RemoveExternalAuthorityConfiguration: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyIpamScopeRequest = typeof ModifyIpamScopeRequest.Type;

export const CreateNetworkInsightsPathRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceIp: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(15),
          schemaPattern_5,
        ),
      ),
      DestinationIp: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(15),
          schemaPattern_5,
        ),
      ),
      Source: Schema.String,
      Destination: Schema.optionalKey(Schema.String),
      Protocol: Protocol1,
      DestinationPort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.String,
      FilterAtSource: Schema.optionalKey(PathRequestFilter),
      FilterAtDestination: Schema.optionalKey(PathRequestFilter),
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
    Schema.Struct({
      RouteServerEndpointId: Schema.String,
      PeerAddress: Schema.String,
      BgpOptions: RouteServerBgpOptionsRequest,
      DryRun: Schema.optionalKey(Schema.Boolean),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type CreateRouteServerPeerRequest =
  typeof CreateRouteServerPeerRequest.Type;

export const CreateTransitGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Description: Schema.optionalKey(Schema.String),
      Options: Schema.optionalKey(TransitGatewayRequestOptions),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransportTransitGatewayAttachmentId: Schema.String,
      Options: CreateTransitGatewayConnectRequestOptions,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayId: Schema.String,
      Options: Schema.optionalKey(
        CreateTransitGatewayMulticastDomainRequestOptions,
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayId: Schema.String,
      PeerTransitGatewayId: Schema.String,
      PeerAccountId: Schema.String,
      PeerRegion: Schema.String,
      Options: Schema.optionalKey(
        CreateTransitGatewayPeeringAttachmentRequestOptions,
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateTransitGatewayPeeringAttachmentRequest =
  typeof CreateTransitGatewayPeeringAttachmentRequest.Type;

export const CreateTransitGatewayPolicyTableEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayPolicyTableId: Schema.String,
      PolicyRuleNumber: Schema.String,
      PolicyRule: Schema.optionalKey(TransitGatewayRequestPolicyRule),
      TargetRouteTableId: Schema.String,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CreateTransitGatewayPolicyTableEntryRequest =
  typeof CreateTransitGatewayPolicyTableEntryRequest.Type;

export const ModifyTransitGatewayPolicyTableEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayPolicyTableId: Schema.String,
      PolicyRuleNumber: Schema.String,
      PolicyRule: Schema.optionalKey(TransitGatewayRequestPolicyRule),
      TargetRouteTableId: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyTransitGatewayPolicyTableEntryRequest =
  typeof ModifyTransitGatewayPolicyTableEntryRequest.Type;

export const CreateTransitGatewayVpcAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayId: Schema.String,
      VpcId: Schema.String,
      SubnetIds: Schema.Array(Schema.String),
      Options: Schema.optionalKey(
        CreateTransitGatewayVpcAttachmentRequestOptions,
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CreateTransitGatewayVpcAttachmentRequest =
  typeof CreateTransitGatewayVpcAttachmentRequest.Type;

export const ModifyTransitGatewayVpcAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TransitGatewayAttachmentId: Schema.String,
      AddSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      RemoveSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Options: Schema.optionalKey(
        ModifyTransitGatewayVpcAttachmentRequestOptions,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyTransitGatewayVpcAttachmentRequest =
  typeof ModifyTransitGatewayVpcAttachmentRequest.Type;

export const CreateVerifiedAccessEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessGroupId: Schema.String,
      EndpointType: VerifiedAccessEndpointType1,
      AttachmentType: VerifiedAccessEndpointAttachmentType1,
      DomainCertificateArn: Schema.optionalKey(Schema.String),
      ApplicationDomain: Schema.optionalKey(Schema.String),
      EndpointDomainPrefix: Schema.optionalKey(Schema.String),
      SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      LoadBalancerOptions: Schema.optionalKey(
        CreateVerifiedAccessEndpointLoadBalancerOptions,
      ),
      NetworkInterfaceOptions: Schema.optionalKey(
        CreateVerifiedAccessEndpointEniOptions,
      ),
      Description: Schema.optionalKey(Schema.String),
      PolicyDocument: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SseSpecification: Schema.optionalKey(
        VerifiedAccessSseSpecificationRequest,
      ),
      RdsOptions: Schema.optionalKey(CreateVerifiedAccessEndpointRdsOptions),
      CidrOptions: Schema.optionalKey(CreateVerifiedAccessEndpointCidrOptions),
    }).pipe(
      encodeKeys({
        SecurityGroupIds: "SecurityGroupId",
        TagSpecifications: "TagSpecification",
      }),
    ),
  );

export type CreateVerifiedAccessEndpointRequest =
  typeof CreateVerifiedAccessEndpointRequest.Type;

export const CreateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcEndpointType: Schema.optionalKey(VpcEndpointType1),
    VpcId: Schema.String,
    ServiceName: Schema.optionalKey(Schema.String),
    PolicyDocument: Schema.optionalKey(Schema.String),
    RouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    IpAddressType: Schema.optionalKey(IpAddressType1),
    DnsOptions: Schema.optionalKey(DnsOptionsSpecification),
    ClientToken: Schema.optionalKey(Schema.String),
    PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    SubnetConfigurations: Schema.optionalKey(Schema.Array(SubnetConfiguration)),
    ServiceNetworkArn: Schema.optionalKey(Schema.String),
    ResourceConfigurationArn: Schema.optionalKey(Schema.String),
    ServiceRegion: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    VpcEndpointId: Schema.String,
    ResetPolicy: Schema.optionalKey(Schema.Boolean),
    PolicyDocument: Schema.optionalKey(Schema.String),
    AddRouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    RemoveRouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
    AddSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    RemoveSubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
    AddSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    RemoveSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    IpAddressType: Schema.optionalKey(IpAddressType1),
    DnsOptions: Schema.optionalKey(DnsOptionsSpecification),
    PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
    SubnetConfigurations: Schema.optionalKey(Schema.Array(SubnetConfiguration)),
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

export const GetAwsNetworkPerformanceDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DataQueries: Schema.optionalKey(Schema.Array(DataQuery)),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        DataQueries: "DataQuery",
      }),
    ),
  );

export type GetAwsNetworkPerformanceDataRequest =
  typeof GetAwsNetworkPerformanceDataRequest.Type;

export const ImportImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Architecture: Schema.optionalKey(Schema.String),
    ClientData: Schema.optionalKey(ClientData),
    ClientToken: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    DiskContainers: Schema.optionalKey(Schema.Array(ImageDiskContainer)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    Hypervisor: Schema.optionalKey(Schema.String),
    KmsKeyId: Schema.optionalKey(Schema.String),
    LicenseType: Schema.optionalKey(Schema.String),
    Platform: Schema.optionalKey(Schema.String),
    RoleName: Schema.optionalKey(Schema.String),
    LicenseSpecifications: Schema.optionalKey(
      Schema.Array(ImportImageLicenseConfigurationRequest),
    ),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    UsageOperation: Schema.optionalKey(Schema.String),
    BootMode: Schema.optionalKey(BootModeValues1),
  }).pipe(
    encodeKeys({
      DiskContainers: "DiskContainer",
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ImportImageRequest = typeof ImportImageRequest.Type;

export const ImportSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientData: Schema.optionalKey(ClientData),
    ClientToken: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    DiskContainer: Schema.optionalKey(SnapshotDiskContainer),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Encrypted: Schema.optionalKey(Schema.Boolean),
    KmsKeyId: Schema.optionalKey(Schema.String),
    RoleName: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type ImportSnapshotRequest = typeof ImportSnapshotRequest.Type;

export const ModifyInstanceAttributeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceDestCheck: Schema.optionalKey(AttributeBooleanValue1),
      EnclaveOptions: Schema.optionalKey(EnclaveOptionsRequest),
      DisableApiStop: Schema.optionalKey(AttributeBooleanValue1),
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceId: Schema.String,
      Attribute: Schema.optionalKey(InstanceAttributeName),
      Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
      BlockDeviceMappings: Schema.optionalKey(
        Schema.Array(InstanceBlockDeviceMappingSpecification),
      ),
      DisableApiTermination: Schema.optionalKey(AttributeBooleanValue1),
      InstanceType: Schema.optionalKey(AttributeValue1),
      Kernel: Schema.optionalKey(AttributeValue1),
      Ramdisk: Schema.optionalKey(AttributeValue1),
      UserData: Schema.optionalKey(SecureBlobAttributeValue),
      InstanceInitiatedShutdownBehavior: Schema.optionalKey(AttributeValue1),
      Groups: Schema.optionalKey(Schema.Array(Schema.String)),
      EbsOptimized: Schema.optionalKey(AttributeBooleanValue1),
      SriovNetSupport: Schema.optionalKey(AttributeValue1),
      EnaSupport: Schema.optionalKey(AttributeBooleanValue1),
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
    Schema.Struct({
      InstanceId: Schema.String,
      CapacityReservationSpecification: CapacityReservationSpecification,
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type ModifyInstanceCapacityReservationAttributesRequest =
  typeof ModifyInstanceCapacityReservationAttributesRequest.Type;

export const ModifyReservedInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReservedInstancesIds: Schema.Array(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      TargetConfigurations: Schema.Array(ReservedInstancesConfiguration1),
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
    Schema.Struct({
      GroupId: Schema.String,
      SecurityGroupRules: Schema.Array(SecurityGroupRuleUpdate),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      TransitGatewayId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      Options: Schema.optionalKey(ModifyTransitGatewayOptions),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ModifyTransitGatewayRequest =
  typeof ModifyTransitGatewayRequest.Type;

export const ModifyVerifiedAccessEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessEndpointId: Schema.String,
      VerifiedAccessGroupId: Schema.optionalKey(Schema.String),
      LoadBalancerOptions: Schema.optionalKey(
        ModifyVerifiedAccessEndpointLoadBalancerOptions,
      ),
      NetworkInterfaceOptions: Schema.optionalKey(
        ModifyVerifiedAccessEndpointEniOptions,
      ),
      Description: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      RdsOptions: Schema.optionalKey(ModifyVerifiedAccessEndpointRdsOptions),
      CidrOptions: Schema.optionalKey(ModifyVerifiedAccessEndpointCidrOptions),
    }),
  );

export type ModifyVerifiedAccessEndpointRequest =
  typeof ModifyVerifiedAccessEndpointRequest.Type;

export const ModifyVerifiedAccessInstanceLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VerifiedAccessInstanceId: Schema.String,
      AccessLogs: VerifiedAccessLogOptions,
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ModifyVerifiedAccessInstanceLoggingConfigurationRequest =
  typeof ModifyVerifiedAccessInstanceLoggingConfigurationRequest.Type;

export const CreateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    SnapshotLocation: Schema.optionalKey(SnapshotLocationEnum),
    BootModeOverride: Schema.optionalKey(BootModeOverrideValues),
    DryRun: Schema.optionalKey(Schema.Boolean),
    InstanceId: Schema.String,
    Name: Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(255),
      ),
    ),
    NoReboot: Schema.optionalKey(Schema.Boolean),
    BlockDeviceMappings: Schema.optionalKey(Schema.Array(BlockDeviceMapping1)),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
      BlockDeviceMappings: "BlockDeviceMapping",
    }),
  ),
);

export type CreateImageRequest = typeof CreateImageRequest.Type;

export const RegisterImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImageLocation: Schema.optionalKey(Schema.String),
    BillingProducts: Schema.optionalKey(Schema.Array(Schema.String)),
    BootMode: Schema.optionalKey(BootModeValues1),
    TpmSupport: Schema.optionalKey(TpmSupportValues1),
    UefiData: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }).check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(64000),
      ),
    ),
    ImdsSupport: Schema.optionalKey(ImdsSupportValues1),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0),
        Schema.isMaxCodePoints(255),
      ),
    ),
    Architecture: Schema.optionalKey(ArchitectureValues1),
    KernelId: Schema.optionalKey(Schema.String),
    RamdiskId: Schema.optionalKey(Schema.String),
    RootDeviceName: Schema.optionalKey(Schema.String),
    BlockDeviceMappings: Schema.optionalKey(Schema.Array(BlockDeviceMapping1)),
    VirtualizationType: Schema.optionalKey(Schema.String),
    SriovNetSupport: Schema.optionalKey(Schema.String),
    EnaSupport: Schema.optionalKey(Schema.Boolean),
  }).pipe(
    encodeKeys({
      BillingProducts: "BillingProduct",
      TagSpecifications: "TagSpecification",
      BlockDeviceMappings: "BlockDeviceMapping",
    }),
  ),
);

export type RegisterImageRequest = typeof RegisterImageRequest.Type;

export const ImportInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    Description: Schema.optionalKey(Schema.String),
    LaunchSpecification: Schema.optionalKey(ImportInstanceLaunchSpecification),
    DiskImages: Schema.optionalKey(Schema.Array(DiskImage)),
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
    Schema.Struct({
      ClientCidrBlock: Schema.optionalKey(Schema.String),
      ServerCertificateArn: Schema.String,
      AuthenticationOptions: Schema.Array(ClientVpnAuthenticationRequest),
      ConnectionLogOptions: ConnectionLogOptions,
      DnsServers: Schema.optionalKey(Schema.Array(Schema.String)),
      TransportProtocol: Schema.optionalKey(TransportProtocol1),
      VpnPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Description: Schema.optionalKey(Schema.String),
      SplitTunnel: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      VpcId: Schema.optionalKey(Schema.String),
      SelfServicePortal: Schema.optionalKey(SelfServicePortal),
      ClientConnectOptions: Schema.optionalKey(ClientConnectOptions),
      SessionTimeoutHours: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ClientLoginBannerOptions: Schema.optionalKey(ClientLoginBannerOptions),
      ClientRouteEnforcementOptions: Schema.optionalKey(
        ClientRouteEnforcementOptions,
      ),
      DisconnectOnSessionTimeout: Schema.optionalKey(Schema.Boolean),
      EndpointIpAddressType: Schema.optionalKey(EndpointIpAddressType1),
      TrafficIpAddressType: Schema.optionalKey(TrafficIpAddressType1),
      TransitGatewayConfiguration: Schema.optionalKey(
        TransitGatewayConfigurationInputStructure,
      ),
      DevicePostureOptions: Schema.optionalKey(DevicePostureOptions),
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
    Schema.Struct({
      ClientVpnEndpointId: Schema.String,
      ServerCertificateArn: Schema.optionalKey(Schema.String),
      ConnectionLogOptions: Schema.optionalKey(ConnectionLogOptions),
      DnsServers: Schema.optionalKey(DnsServersOptionsModifyStructure),
      VpnPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Description: Schema.optionalKey(Schema.String),
      SplitTunnel: Schema.optionalKey(Schema.Boolean),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
      VpcId: Schema.optionalKey(Schema.String),
      SelfServicePortal: Schema.optionalKey(SelfServicePortal),
      ClientConnectOptions: Schema.optionalKey(ClientConnectOptions),
      SessionTimeoutHours: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ClientLoginBannerOptions: Schema.optionalKey(ClientLoginBannerOptions),
      ClientRouteEnforcementOptions: Schema.optionalKey(
        ClientRouteEnforcementOptions,
      ),
      DisconnectOnSessionTimeout: Schema.optionalKey(Schema.Boolean),
      TransitGatewayConfiguration: Schema.optionalKey(
        TransitGatewayConfigurationInputStructure,
      ),
      DevicePostureOptions: Schema.optionalKey(DevicePostureOptions),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      AddressFamily: AddressFamily1,
      Rules: Schema.optionalKey(
        Schema.Array(IpamPrefixListResolverRuleRequest),
      ),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      IpamPrefixListResolverId: Schema.String,
      Description: Schema.optionalKey(Schema.String),
      Rules: Schema.optionalKey(
        Schema.Array(IpamPrefixListResolverRuleRequest),
      ),
    }).pipe(
      encodeKeys({
        Rules: "Rule",
      }),
    ),
  );

export type ModifyIpamPrefixListResolverRequest =
  typeof ModifyIpamPrefixListResolverRequest.Type;

export const DescribeImageReferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ImageIds: Schema.Array(Schema.String).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(10),
      ),
      IncludeAllResourceTypes: Schema.optionalKey(Schema.Boolean),
      ResourceTypes: Schema.optionalKey(Schema.Array(ResourceTypeRequest)),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(5).annotate({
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
    Schema.Struct({
      MetricNames: Schema.Array(Metric1).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(40),
      ),
      StartTime: Schema.String.annotate({ format: "date-time" }),
      EndTime: Schema.String.annotate({ format: "date-time" }),
      Period: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
      ),
      GroupBy: Schema.optionalKey(
        Schema.Array(GroupBy).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(20),
        ),
      ),
      FilterBy: Schema.optionalKey(
        Schema.Array(CapacityManagerCondition).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(20),
        ),
      ),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      GroupBy: Schema.Array(GroupBy).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(20),
      ),
      FilterBy: Schema.optionalKey(
        Schema.Array(CapacityManagerCondition).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(20),
        ),
      ),
      StartTime: Schema.String.annotate({ format: "date-time" }),
      EndTime: Schema.String.annotate({ format: "date-time" }),
      MetricNames: Schema.Array(Metric1).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(40),
      ),
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      FlowLogId: Schema.String,
      ConfigDeliveryS3DestinationArn: Schema.String,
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      FpgaImageId: Schema.String,
      Attribute: Schema.optionalKey(FpgaImageAttributeName),
      OperationType: Schema.optionalKey(OperationType),
      UserIds: Schema.optionalKey(Schema.Array(Schema.String)),
      UserGroups: Schema.optionalKey(Schema.Array(Schema.String)),
      ProductCodes: Schema.optionalKey(Schema.Array(Schema.String)),
      LoadPermission: Schema.optionalKey(LoadPermissionModifications),
      Description: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Attribute: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(AttributeValue1),
      ImageId: Schema.String,
      LaunchPermission: Schema.optionalKey(LaunchPermissionModifications),
      OperationType: Schema.optionalKey(OperationType),
      ProductCodes: Schema.optionalKey(Schema.Array(Schema.String)),
      UserGroups: Schema.optionalKey(Schema.Array(Schema.String)),
      UserIds: Schema.optionalKey(Schema.Array(Schema.String)),
      Value: Schema.optionalKey(Schema.String),
      OrganizationArns: Schema.optionalKey(Schema.Array(Schema.String)),
      OrganizationalUnitArns: Schema.optionalKey(Schema.Array(Schema.String)),
      ImdsSupport: Schema.optionalKey(AttributeValue1),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      Attribute: Schema.optionalKey(SnapshotAttributeName),
      CreateVolumePermission: Schema.optionalKey(
        CreateVolumePermissionModifications,
      ),
      GroupNames: Schema.optionalKey(Schema.Array(Schema.String)),
      OperationType: Schema.optionalKey(OperationType),
      SnapshotId: Schema.String,
      UserIds: Schema.optionalKey(Schema.Array(Schema.String)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      VpnConnectionId: Schema.String,
      VpnTunnelOutsideIpAddress: Schema.String,
      TunnelOptions: ModifyVpnTunnelOptionsSpecification,
      DryRun: Schema.optionalKey(Schema.Boolean),
      SkipTunnelReplacement: Schema.optionalKey(Schema.Boolean),
      PreSharedKeyStorage: Schema.optionalKey(Schema.String),
    }),
);

export type ModifyVpnTunnelOptionsRequest =
  typeof ModifyVpnTunnelOptionsRequest.Type;

export const ReplaceImageCriteriaInAllowedImagesSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ImageCriteria: Schema.optionalKey(Schema.Array(ImageCriterionRequest)),
      DryRun: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        ImageCriteria: "ImageCriterion",
      }),
    ),
  );

export type ReplaceImageCriteriaInAllowedImagesSettingsRequest =
  typeof ReplaceImageCriteriaInAllowedImagesSettingsRequest.Type;

export const RunInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BlockDeviceMappings: Schema.optionalKey(Schema.Array(BlockDeviceMapping1)),
    ImageId: Schema.optionalKey(Schema.String),
    InstanceType: Schema.optionalKey(InstanceType1),
    Ipv6AddressCount: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Ipv6Addresses: Schema.optionalKey(Schema.Array(InstanceIpv6Address1)),
    KernelId: Schema.optionalKey(Schema.String),
    KeyName: Schema.optionalKey(Schema.String),
    MaxCount: Schema.Number.check(Schema.isFinite()),
    MinCount: Schema.Number.check(Schema.isFinite()),
    Monitoring: Schema.optionalKey(RunInstancesMonitoringEnabled1),
    Placement: Schema.optionalKey(Placement1),
    RamdiskId: Schema.optionalKey(Schema.String),
    SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
    SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    SubnetId: Schema.optionalKey(Schema.String),
    UserData: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    ElasticGpuSpecification: Schema.optionalKey(
      Schema.Array(ElasticGpuSpecification),
    ),
    ElasticInferenceAccelerators: Schema.optionalKey(
      Schema.Array(ElasticInferenceAccelerator),
    ),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    LaunchTemplate: Schema.optionalKey(LaunchTemplateSpecification),
    InstanceMarketOptions: Schema.optionalKey(InstanceMarketOptionsRequest),
    CreditSpecification: Schema.optionalKey(CreditSpecificationRequest),
    CpuOptions: Schema.optionalKey(CpuOptionsRequest),
    CapacityReservationSpecification: Schema.optionalKey(
      CapacityReservationSpecification,
    ),
    HibernationOptions: Schema.optionalKey(HibernationOptionsRequest),
    LicenseSpecifications: Schema.optionalKey(
      Schema.Array(LicenseConfigurationRequest),
    ),
    MetadataOptions: Schema.optionalKey(InstanceMetadataOptionsRequest),
    EnclaveOptions: Schema.optionalKey(EnclaveOptionsRequest),
    PrivateDnsNameOptions: Schema.optionalKey(PrivateDnsNameOptionsRequest),
    MaintenanceOptions: Schema.optionalKey(InstanceMaintenanceOptionsRequest),
    DisableApiStop: Schema.optionalKey(Schema.Boolean),
    EnablePrimaryIpv6: Schema.optionalKey(Schema.Boolean),
    NetworkPerformanceOptions: Schema.optionalKey(
      InstanceNetworkPerformanceOptionsRequest,
    ),
    Operator: Schema.optionalKey(OperatorRequest),
    SecondaryInterfaces: Schema.optionalKey(
      Schema.Array(InstanceSecondaryInterfaceSpecificationRequest),
    ),
    DryRun: Schema.optionalKey(Schema.Boolean),
    DisableApiTermination: Schema.optionalKey(Schema.Boolean),
    InstanceInitiatedShutdownBehavior: Schema.optionalKey(ShutdownBehavior1),
    PrivateIpAddress: Schema.optionalKey(Schema.String),
    ClientToken: Schema.optionalKey(Schema.String),
    AdditionalInfo: Schema.optionalKey(Schema.String),
    NetworkInterfaces: Schema.optionalKey(
      Schema.Array(InstanceNetworkInterfaceSpecification1),
    ),
    IamInstanceProfile: Schema.optionalKey(IamInstanceProfileSpecification1),
    EbsOptimized: Schema.optionalKey(Schema.Boolean),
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

export const RunScheduledInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientToken: Schema.optionalKey(Schema.String),
      DryRun: Schema.optionalKey(Schema.Boolean),
      InstanceCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      LaunchSpecification: ScheduledInstancesLaunchSpecification,
      ScheduledInstanceId: Schema.String,
    }),
);

export type RunScheduledInstancesRequest =
  typeof RunScheduledInstancesRequest.Type;

export const CreateNetworkInsightsAccessScopeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MatchPaths: Schema.optionalKey(Schema.Array(AccessScopePathRequest)),
      ExcludePaths: Schema.optionalKey(Schema.Array(AccessScopePathRequest)),
      ClientToken: Schema.String,
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
  Schema.Struct({
    CustomerGatewayId: Schema.String,
    Type: Schema.String,
    VpnGatewayId: Schema.optionalKey(Schema.String),
    TransitGatewayId: Schema.optionalKey(Schema.String),
    VpnConcentratorId: Schema.optionalKey(Schema.String),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    PreSharedKeyStorage: Schema.optionalKey(Schema.String),
    DryRun: Schema.optionalKey(Schema.Boolean),
    Options: Schema.optionalKey(VpnConnectionOptionsSpecification),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateVpnConnectionRequest = typeof CreateVpnConnectionRequest.Type;

export const RequestSpotInstancesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LaunchSpecification: Schema.optionalKey(RequestSpotLaunchSpecification),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      InstanceInterruptionBehavior: Schema.optionalKey(
        InstanceInterruptionBehavior1,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      SpotPrice: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      InstanceCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Type: Schema.optionalKey(SpotInstanceType1),
      ValidFrom: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ValidUntil: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LaunchGroup: Schema.optionalKey(Schema.String),
      AvailabilityZoneGroup: Schema.optionalKey(Schema.String),
      BlockDurationMinutes: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    }).pipe(
      encodeKeys({
        TagSpecifications: "TagSpecification",
      }),
    ),
);

export type RequestSpotInstancesRequest =
  typeof RequestSpotInstancesRequest.Type;

export const CreateCapacityReservationFleetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AllocationStrategy: Schema.optionalKey(Schema.String),
      ClientToken: Schema.optionalKey(Schema.String),
      InstanceTypeSpecifications: Schema.optionalKey(
        Schema.Array(ReservationFleetInstanceSpecification),
      ),
      InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest1),
      AvailabilityZone: Schema.optionalKey(Schema.String),
      AvailabilityZoneId: Schema.optionalKey(Schema.String),
      Tenancy: Schema.optionalKey(FleetCapacityReservationTenancy1),
      TotalTargetCapacity: Schema.Number.check(Schema.isFinite()),
      EndDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      InstanceMatchCriteria: Schema.optionalKey(FleetInstanceMatchCriteria1),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ArchitectureTypes: Schema.Array(ArchitectureType1).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(3),
      ),
      VirtualizationTypes: Schema.Array(VirtualizationType1).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(2),
      ),
      InstanceRequirements: InstanceRequirementsRequest1,
      MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      NextToken: Schema.optionalKey(Schema.String),
      Context: Schema.optionalKey(Schema.String),
    }).pipe(
      encodeKeys({
        ArchitectureTypes: "ArchitectureType",
        VirtualizationTypes: "VirtualizationType",
      }),
    ),
  );

export type GetInstanceTypesFromInstanceRequirementsRequest =
  typeof GetInstanceTypesFromInstanceRequirementsRequest.Type;

export const CreateLaunchTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.String,
      VersionDescription: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(255),
        ),
      ),
      LaunchTemplateData: RequestLaunchTemplateData,
      Operator: Schema.optionalKey(OperatorRequest),
      TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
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
    Schema.Struct({
      DryRun: Schema.optionalKey(Schema.Boolean),
      ClientToken: Schema.optionalKey(Schema.String),
      LaunchTemplateId: Schema.optionalKey(Schema.String),
      LaunchTemplateName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3),
          Schema.isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
      SourceVersion: Schema.optionalKey(Schema.String),
      VersionDescription: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(255),
        ),
      ),
      LaunchTemplateData: RequestLaunchTemplateData,
      ResolveAlias: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type CreateLaunchTemplateVersionRequest =
  typeof CreateLaunchTemplateVersionRequest.Type;

export const GetCapacityManagerSupportabilityScoresRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MarketType: SupportabilityMarketType,
      CapacityAmount: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      CapacityUnit: CapacityUnit,
      CapacityAvailabilityZoneIds: Schema.Array(Schema.String).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(10),
      ),
      InstanceTypes: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(50),
        ),
      ),
      InstanceRequirementsWithMetadata: Schema.optionalKey(
        InstanceRequirementsWithMetadataRequest,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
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
    Schema.Struct({
      InstanceTypes: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(1000),
        ),
      ),
      TargetCapacity: Schema.Number.check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2000000000).annotate({
          expected: "a value less than or equal to 2000000000",
        }),
      ),
      TargetCapacityUnitType: Schema.optionalKey(TargetCapacityUnitType1),
      SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
      RegionNames: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0),
          Schema.isMaxLength(10),
        ),
      ),
      InstanceRequirementsWithMetadata: Schema.optionalKey(
        InstanceRequirementsWithMetadataRequest,
      ),
      DryRun: Schema.optionalKey(Schema.Boolean),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      IncludeLocalZones: Schema.optionalKey(Schema.Boolean),
    }).pipe(
      encodeKeys({
        InstanceTypes: "InstanceType",
        RegionNames: "RegionName",
      }),
    ),
);

export type GetSpotPlacementScoresRequest =
  typeof GetSpotPlacementScoresRequest.Type;

export const CreateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    ClientToken: Schema.optionalKey(Schema.String),
    SpotOptions: Schema.optionalKey(SpotOptionsRequest),
    OnDemandOptions: Schema.optionalKey(OnDemandOptionsRequest),
    ReservedCapacityOptions: Schema.optionalKey(ReservedCapacityOptionsRequest),
    ExcessCapacityTerminationPolicy: Schema.optionalKey(
      FleetExcessCapacityTerminationPolicy1,
    ),
    LaunchTemplateConfigs: Schema.Array(FleetLaunchTemplateConfigRequest).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
    ),
    TargetCapacitySpecification: TargetCapacitySpecificationRequest,
    TerminateInstancesWithExpiration: Schema.optionalKey(Schema.Boolean),
    Type: Schema.optionalKey(FleetType1),
    ValidFrom: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ValidUntil: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ReplaceUnhealthyInstances: Schema.optionalKey(Schema.Boolean),
    TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification1)),
    Context: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      TagSpecifications: "TagSpecification",
    }),
  ),
);

export type CreateFleetRequest = typeof CreateFleetRequest.Type;

export const ModifyFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    ExcessCapacityTerminationPolicy: Schema.optionalKey(
      FleetExcessCapacityTerminationPolicy1,
    ),
    LaunchTemplateConfigs: Schema.optionalKey(
      Schema.Array(FleetLaunchTemplateConfigRequest).check(
        Schema.isMinLength(0),
        Schema.isMaxLength(50),
      ),
    ),
    FleetId: Schema.String,
    TargetCapacitySpecification: Schema.optionalKey(
      TargetCapacitySpecificationRequest,
    ),
    Context: Schema.optionalKey(Schema.String),
  }).pipe(
    encodeKeys({
      LaunchTemplateConfigs: "LaunchTemplateConfig",
    }),
  ),
);

export type ModifyFleetRequest = typeof ModifyFleetRequest.Type;

export const ModifySpotFleetRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LaunchTemplateConfigs: Schema.optionalKey(
        Schema.Array(LaunchTemplateConfig1),
      ),
      OnDemandTargetCapacity: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      Context: Schema.optionalKey(Schema.String),
      SpotFleetRequestId: Schema.String,
      TargetCapacity: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ExcessCapacityTerminationPolicy: Schema.optionalKey(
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
  Schema.Struct({
    DryRun: Schema.optionalKey(Schema.Boolean),
    SpotFleetRequestConfig: SpotFleetRequestConfigData1,
  }),
);

export type RequestSpotFleetRequest = typeof RequestSpotFleetRequest.Type;
