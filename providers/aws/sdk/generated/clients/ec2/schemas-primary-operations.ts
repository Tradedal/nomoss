// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { Function as Fn } from "effect";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  optionalKey,
  revealCodec,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
} from "effect/Schema";
import { schemaPattern, schemaPattern_2 } from "./schemaPatterns.js";
import {
  AccessScopeAnalysisFinding,
  AccountAttribute,
  AccountVpcEncryptionControl,
  ActiveInstance,
  ActiveVpnTunnelStatus,
  AddedPrincipal,
  Address,
  AddressAttribute,
  AddressTransfer,
  AllowedImagesSettingsDisabledState,
  AllowedImagesSettingsEnabledState,
  AllowedPrincipal,
  AnalysisStatus,
  ApplicationStatusCheckAssociationObject,
  ApplicationStatusCheckResponseObject,
  ApplicationStatusesResponseType,
  AsnAssociation,
  AssignedPrivateIpAddress,
  AssociatedKmsKey,
  AssociatedRole,
  AssociationStatus,
  AttributeBooleanValue,
  AttributeSummary,
  AttributeValue,
  AuthorizationRule,
  AvailabilityZone,
  AwsOrganizationsFeature,
  AwsOrganizationsFeatureStateValue,
  BlockDeviceMapping,
  BundleTask,
  Byoasn,
  ByoipCidr,
  CancelledSpotInstanceRequest,
  CancelSpotFleetRequestsErrorItem,
  CancelSpotFleetRequestsSuccessItem,
  CapacityBlock,
  CapacityBlockExtension,
  CapacityBlockExtensionOffering,
  CapacityBlockOffering,
  CapacityBlockStatus,
  CapacityManagerDataExportResponse,
  CapacityManagerDimension,
  CapacityManagerMonitoredTagKey,
  CapacityManagerStatus,
  CapacityManagerSupportabilityScore,
  CapacityReservation,
  CapacityReservationAdjustmentDetails,
  CapacityReservationAdjustmentStatus,
  CapacityReservationBillingRequest,
  CapacityReservationCancellationQuote,
  CapacityReservationFleet,
  CapacityReservationFleetCancellationState,
  CapacityReservationFleetState,
  CapacityReservationGroup,
  CapacityReservationModificationQuote,
  CapacityReservationState,
  CapacityReservationTopology,
  CarrierGateway,
  ClassicLinkDnsSupport,
  ClassicLinkInstance,
  ClientCertificateRevocationListStatus,
  ClientVpnAuthorizationPolicyShadowMode,
  ClientVpnAuthorizationPolicyStatus,
  ClientVpnAuthorizationRuleStatus,
  ClientVpnConnection,
  ClientVpnEndpoint,
  ClientVpnEndpointStatus,
  ClientVpnRoute,
  ClientVpnRouteStatus,
  CoipAddressUsage,
  CoipCidr,
  CoipPool,
  ConnectionNotification,
  ConversionTask,
  CreateFleetError,
  CreateFleetInstance,
  CreateVolumePermission,
  CurrencyCodeValues,
  CustomerGateway,
  DataResponse,
  DeclarativePoliciesReport,
  DeleteFleetErrorItem,
  DeleteFleetSuccessItem,
  DeleteLaunchTemplateVersionsResponseErrorItem,
  DeleteLaunchTemplateVersionsResponseSuccessItem,
  DeleteSnapshotReturnCode,
  DescribeFastLaunchImagesSuccessItem,
  DescribeFastSnapshotRestoreSuccessItem,
  DeviceTrustProviderType,
  DhcpOptions,
  DisableFastSnapshotRestoreErrorItem,
  DisableFastSnapshotRestoreSuccessItem,
  DiskImageFormat,
  DomainType,
  Ec2InstanceConnectEndpoint,
  EgressOnlyInternetGateway,
  EkPubKeyFormat,
  EkPubKeyType,
  ElasticGpus,
  EnableFastSnapshotRestoreErrorItem,
  EnableFastSnapshotRestoreSuccessItem,
  EnclaveOptions,
  ExportImageTask,
  ExportTask,
  ExportTaskS3Location,
  FailedCapacityReservationFleetCancellationResult,
  FailedQueuedPurchaseDeletion,
  FastLaunchLaunchTemplateSpecificationResponse,
  FastLaunchResourceType,
  FastLaunchSnapshotConfigurationResponse,
  FastLaunchStateCode,
  FleetCapacityReservation,
  FleetCapacityReservationTenancy,
  FleetData,
  FleetInstanceMatchCriteria,
  FlexCostAllocationOperationFailure,
  FlexCostAllocationPolicyAssociationDescription,
  FlexCostAllocationPolicyDescription,
  FlexCostAllocationPolicyVersion,
  FlowLog,
  FpgaImage,
  FpgaImageAttribute,
  GroupIdentifier,
  HistoryRecord,
  HistoryRecordEntry,
  Host,
  HostOffering,
  HostReservation,
  IamInstanceProfileAssociation,
  IdFormat,
  Image,
  ImageAncestryEntry,
  ImageBlockPublicAccessDisabledState,
  ImageBlockPublicAccessEnabledState,
  ImageCriterion,
  ImageFinding,
  ImageRecycleBinInfo,
  ImageReference,
  ImageUsageReport,
  ImageUsageReportEntry,
  ImportImageLicenseConfigurationResponse,
  ImportImageTask,
  ImportSnapshotTask,
  IngestionStatus,
  Instance,
  InstanceAutoRecoveryState,
  InstanceBandwidthWeighting,
  InstanceBlockDeviceMapping,
  InstanceCreditSpecification,
  InstanceEventWindow,
  InstanceEventWindowStateChange,
  InstanceFamilyCreditSpecification,
  InstanceImageMetadata,
  InstanceMetadataDefaultsResponse,
  InstanceMetadataOptionsResponse,
  InstanceMonitoring,
  InstanceRebootMigrationState,
  InstanceStateChange,
  InstanceStatus,
  InstanceStatusEvent,
  InstanceTagNotificationAttribute,
  InstanceTopology,
  InstanceTypeInfo,
  InstanceTypeInfoFromInstanceRequirements,
  InstanceTypeOffering,
  InstanceUsage,
  InternetGateway,
  InterruptibleCapacityAllocation,
  InterruptibleCapacityReservationAllocationStatus,
  InterruptionInfo,
  InterruptionType,
  Ipam,
  IpamAddressHistoryRecord,
  IpamDiscoveredAccount,
  IpamDiscoveredPublicAddress,
  IpamDiscoveredResourceCidr,
  IpamDiscoveredRoute,
  IpamExternalResourceVerificationToken,
  IpamInternetRegistryAssociation,
  IpamInternetRegistryAssociationAsn,
  IpamInternetRegistryAssociationCidr,
  IpamPolicy,
  IpamPolicyDocument,
  IpamPolicyManagedBy,
  IpamPolicyOrganizationTarget,
  IpamPool,
  IpamPoolAllocation,
  IpamPoolCidr,
  IpamPrefixListResolver,
  IpamPrefixListResolverRule,
  IpamPrefixListResolverTarget,
  IpamPrefixListResolverVersion,
  IpamPrefixListResolverVersionEntry,
  IpamResourceCidr,
  IpamResourceDiscovery,
  IpamResourceDiscoveryAssociation,
  IpamRouteOriginAuthorizationInfo,
  IpamRouteProtectionFinding,
  IpamRoutingPolicyRegistration,
  IpamRoutingPolicyRegistrationDelta,
  IpamScope,
  IpPermission,
  Ipv4PrefixSpecification,
  Ipv6CidrAssociation,
  Ipv6Pool,
  KeyPairInfo,
  LaunchPermission,
  LaunchTemplate,
  LaunchTemplateVersion,
  LocalGateway,
  LocalGatewayRoute,
  LocalGatewayRouteTable,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
  LocalGatewayRouteTableVpcAssociation,
  LocalGatewayVirtualInterface,
  LocalGatewayVirtualInterfaceGroup,
  LockedSnapshotsInfo,
  LockState,
  MacHost,
  MacModificationTask,
  MaintenanceDetails,
  ManagedBy,
  ManagedPrefixList,
  ManagedResourceVisibilitySettings,
  MaxRulesUpdate,
  MetricCategory,
  MetricDataResult,
  MovingAddressStatus,
  MultiAvailabilityZoneVolumeConfiguration,
  NatGateway,
  NatGatewayAddress,
  NestedVirtualizationSpecification,
  NetworkAcl,
  NetworkInsightsAccessScope,
  NetworkInsightsAccessScopeAnalysis,
  NetworkInsightsAccessScopeContent,
  NetworkInsightsAnalysis,
  NetworkInsightsPath,
  NetworkInterface,
  NetworkInterfaceAttachment,
  NetworkInterfacePermission,
  OperatorResponse,
  OutpostLag,
  PayerResponsibilityEntry,
  PeeringConnectionOptions,
  PlacementGroup,
  PrefixList,
  PrefixListAssociation,
  PrefixListEntry,
  PrincipalIdFormat,
  ProductCode,
  PublicIpv4Pool,
  PublicIpv4PoolRange,
  Purchase,
  Region,
  RegisteredInstance,
  ReplaceRootVolumeTask,
  Reservation,
  ReservationValue,
  ReservedInstanceReservationValue,
  ReservedInstances,
  ReservedInstancesListing,
  ReservedInstancesModification,
  ReservedInstancesOffering,
  ResponseLaunchTemplateData,
  RevokedSecurityGroupRule,
  RouteServer,
  RouteServerAssociation,
  RouteServerEndpoint,
  RouteServerPeer,
  RouteServerPropagation,
  RouteServerRoute,
  RouteTable,
  RouteTableAssociationState,
  ScheduledInstance,
  ScheduledInstanceAvailability,
  SecondaryInterface,
  SecondaryNetwork,
  SecondaryNetworkAcl,
  SecondaryNetworkAclAssociation,
  SecondaryNetworkAclEntry,
  SecondarySubnet,
  SecurityGroup,
  SecurityGroupForVpc,
  SecurityGroupReference,
  SecurityGroupRule,
  SecurityGroupVpcAssociation,
  SecurityGroupVpcAssociationState,
  ServiceConfiguration,
  ServiceDetail,
  ServiceLinkVirtualInterface,
  Snapshot,
  SnapshotBlockPublicAccessState,
  SnapshotDetail,
  SnapshotInfo,
  SnapshotRecycleBinInfo,
  SnapshotState,
  SnapshotTaskDetail,
  SnapshotTierStatus,
  SpotDatafeedSubscription,
  SpotFleetRequestConfig,
  SpotInstanceRequest,
  SpotPlacementScore,
  SpotPrice,
  SSEType,
  StaleSecurityGroup,
  Status,
  StorageTier,
  StoreImageTaskResult,
  Subnet,
  SubnetCidrReservation,
  SubnetIpv6CidrBlockAssociation,
  Subscription,
  SuccessfulAssociationResponseObject,
  SuccessfulInstanceCreditSpecificationItem,
  SuccessfulQueuedPurchaseDeletion,
  SuccessfulSuppressionResponseObject,
  SupportabilityScore,
  Tag,
  TagDescription,
  TargetNetwork,
  TargetReservationValue,
  TerminateConnectionStatus,
  TrafficMirrorFilter,
  TrafficMirrorFilterRule,
  TrafficMirrorSession,
  TrafficMirrorTarget,
  TransferType,
  TransitGateway,
  TransitGatewayAssociation,
  TransitGatewayAttachment,
  TransitGatewayAttachmentNatGatewaySupportState,
  TransitGatewayAttachmentNatSystemRouteSupportValue,
  TransitGatewayAttachmentPropagation,
  TransitGatewayClientVpnAttachment,
  TransitGatewayConnect,
  TransitGatewayConnectPeer,
  TransitGatewayMeteringPolicy,
  TransitGatewayMeteringPolicyEntry,
  TransitGatewayMulticastDeregisteredGroupMembers,
  TransitGatewayMulticastDeregisteredGroupSources,
  TransitGatewayMulticastDomain,
  TransitGatewayMulticastDomainAssociation,
  TransitGatewayMulticastDomainAssociations,
  TransitGatewayMulticastGroup,
  TransitGatewayMulticastRegisteredGroupMembers,
  TransitGatewayMulticastRegisteredGroupSources,
  TransitGatewayNatRule,
  TransitGatewayNetworkFunctionAttachment,
  TransitGatewayPeeringAttachment,
  TransitGatewayPolicyTable,
  TransitGatewayPolicyTableAssociation,
  TransitGatewayPolicyTableEntry,
  TransitGatewayPrefixListReference,
  TransitGatewayPropagation,
  TransitGatewayRoute,
  TransitGatewayRouteTable,
  TransitGatewayRouteTableAnnouncement,
  TransitGatewayRouteTableAssociation,
  TransitGatewayRouteTablePropagation,
  TransitGatewayVpcAttachment,
  TrimOnAttach,
  TrimState,
  TrunkInterfaceAssociation,
  UnsuccessfulAssociationResponseObject,
  UnsuccessfulInstanceCreditSpecificationItem,
  UnsuccessfulItem,
  UnsuccessfulSuppressionResponseObject,
  ValidationWarning,
  VerifiedAccessEndpoint,
  VerifiedAccessEndpointTarget,
  VerifiedAccessGroup,
  VerifiedAccessInstance,
  VerifiedAccessInstanceLoggingConfiguration,
  VerifiedAccessInstanceOpenVpnClientConfiguration,
  VerifiedAccessInstanceUserTrustProviderClientConfiguration,
  VerifiedAccessSseSpecificationResponse,
  VerifiedAccessTrustProvider,
  VirtualEdgeNetworkGateway,
  VirtualEdgeNetworkGatewayAllowedAdvertisement,
  VirtualEdgeNetworkGatewayRoute,
  VirtualEdgeNetworkGatewayRouteFibEntry,
  VirtualEdgeNetworkGatewayRouteRibEntry,
  VirtualEdgeNetworkGatewayRouteTable,
  VirtualEdgeNetworkGatewayRouteTableAssociation,
  VirtualEdgeNetworkRouteServerPeer,
  Volume,
  VolumeAttachment,
  VolumeAttachmentState,
  VolumeFailoverInfo,
  VolumeModification,
  VolumePlacementResponse,
  VolumeRecycleBinInfo,
  VolumeState,
  VolumeStatusItem,
  VolumeType,
  Vpc,
  VpcAttachment,
  VpcBlockPublicAccessExclusion,
  VpcBlockPublicAccessOptions,
  VpcCidrBlockAssociation,
  VpcClassicLink,
  VpcEncryptionControl,
  VpcEncryptionNonCompliantResource,
  VpcEndpoint,
  VpcEndpointAssociation,
  VpcEndpointConnection,
  VpcIpv6CidrBlockAssociation,
  VpcPeeringConnection,
  VpnConcentrator,
  VpnConnection,
  VpnConnectionDeviceType,
  VpnGateway,
} from "./schemas-primary-models.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const AcceptCapacityReservationBillingOwnershipResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Return: optionalKey(Schema_Boolean),
        }),
        {
          Return: "return",
        },
      ),
    ),
  );

export type AcceptCapacityReservationBillingOwnershipResult =
  typeof AcceptCapacityReservationBillingOwnershipResult.Type;

export const AcceptReservedInstancesExchangeQuoteResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ExchangeId: optionalKey(Schema_String),
        }),
        {
          ExchangeId: "exchangeId",
        },
      ),
    ),
  );

export type AcceptReservedInstancesExchangeQuoteResult =
  typeof AcceptReservedInstancesExchangeQuoteResult.Type;

export const AllocateHostsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        HostIds: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
      }),
      {
        HostIds: "hostIdSet",
      },
    ),
  ),
);

export type AllocateHostsResult = typeof AllocateHostsResult.Type;

export const ApplySecurityGroupsToClientVpnTargetNetworkResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecurityGroupIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }),
        {
          SecurityGroupIds: "securityGroupIds",
        },
      ),
    ),
  );

export type ApplySecurityGroupsToClientVpnTargetNetworkResult =
  typeof ApplySecurityGroupsToClientVpnTargetNetworkResult.Type;

export const AssignIpv6AddressesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AssignedIpv6Addresses: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AssignedIpv6Prefixes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        NetworkInterfaceId: optionalKey(Schema_String),
      }),
      {
        AssignedIpv6Addresses: "assignedIpv6Addresses",
        AssignedIpv6Prefixes: "assignedIpv6PrefixSet",
        NetworkInterfaceId: "networkInterfaceId",
      },
    ),
  ),
);

export type AssignIpv6AddressesResult = typeof AssignIpv6AddressesResult.Type;

export const AssociateAddressResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AssociationId: optionalKey(Schema_String),
      }),
      {
        AssociationId: "associationId",
      },
    ),
  ),
);

export type AssociateAddressResult = typeof AssociateAddressResult.Type;

export const AssociateCapacityReservationBillingOwnerResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type AssociateCapacityReservationBillingOwnerResult =
  typeof AssociateCapacityReservationBillingOwnerResult.Type;

export const AssociateEnclaveCertificateIamRoleResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CertificateS3BucketName: optionalKey(Schema_String),
          CertificateS3ObjectKey: optionalKey(Schema_String),
          EncryptionKmsKeyId: optionalKey(Schema_String),
        }),
        {
          CertificateS3BucketName: "certificateS3BucketName",
          CertificateS3ObjectKey: "certificateS3ObjectKey",
          EncryptionKmsKeyId: "encryptionKmsKeyId",
        },
      ),
    ),
  );

export type AssociateEnclaveCertificateIamRoleResult =
  typeof AssociateEnclaveCertificateIamRoleResult.Type;

export const AssociateKmsKeyIdResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type AssociateKmsKeyIdResult = typeof AssociateKmsKeyIdResult.Type;

export const AttachClassicLinkVpcResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type AttachClassicLinkVpcResult = typeof AttachClassicLinkVpcResult.Type;

export const AttachImageWatermarkResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        WatermarkKey: optionalKey(Schema_String),
      }),
      {
        WatermarkKey: "watermarkKey",
      },
    ),
  ),
);

export type AttachImageWatermarkResult = typeof AttachImageWatermarkResult.Type;

export const AttachNetworkInterfaceResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AttachmentId: optionalKey(Schema_String),
          NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        }),
        {
          AttachmentId: "attachmentId",
          NetworkCardIndex: "networkCardIndex",
        },
      ),
    ),
);

export type AttachNetworkInterfaceResult =
  typeof AttachNetworkInterfaceResult.Type;

export const CancelCapacityReservationResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type CancelCapacityReservationResult =
  typeof CancelCapacityReservationResult.Type;

export const CancelDeclarativePoliciesReportResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type CancelDeclarativePoliciesReportResult =
  typeof CancelDeclarativePoliciesReportResult.Type;

export const CancelImageLaunchPermissionResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type CancelImageLaunchPermissionResult =
  typeof CancelImageLaunchPermissionResult.Type;

export const CancelImportTaskResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImportTaskId: optionalKey(Schema_String),
        PreviousState: optionalKey(Schema_String),
        State: optionalKey(Schema_String),
      }),
      {
        ImportTaskId: "importTaskId",
        PreviousState: "previousState",
        State: "state",
      },
    ),
  ),
);

export type CancelImportTaskResult = typeof CancelImportTaskResult.Type;

export const ConfirmProductInstanceResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Return: optionalKey(Schema_Boolean),
          OwnerId: optionalKey(Schema_String),
        }),
        {
          Return: "return",
          OwnerId: "ownerId",
        },
      ),
    ),
);

export type ConfirmProductInstanceResult =
  typeof ConfirmProductInstanceResult.Type;

export const CopyFpgaImageResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FpgaImageId: optionalKey(Schema_String),
      }),
      {
        FpgaImageId: "fpgaImageId",
      },
    ),
  ),
);

export type CopyFpgaImageResult = typeof CopyFpgaImageResult.Type;

export const CopyImageResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageId: optionalKey(Schema_String),
      }),
      {
        ImageId: "imageId",
      },
    ),
  ),
);

export type CopyImageResult = typeof CopyImageResult.Type;

export const CreateCapacityManagerDataExportResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityManagerDataExportId: optionalKey(Schema_String),
        }),
        {
          CapacityManagerDataExportId: "capacityManagerDataExportId",
        },
      ),
    ),
  );

export type CreateCapacityManagerDataExportResult =
  typeof CreateCapacityManagerDataExportResult.Type;

export const CreateFpgaImageResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FpgaImageId: optionalKey(Schema_String),
        FpgaImageGlobalId: optionalKey(Schema_String),
      }),
      {
        FpgaImageId: "fpgaImageId",
        FpgaImageGlobalId: "fpgaImageGlobalId",
      },
    ),
  ),
);

export type CreateFpgaImageResult = typeof CreateFpgaImageResult.Type;

export const CreateImageResult = CopyImageResult;

export type CreateImageResult = typeof CreateImageResult.Type;

export const CreateImageUsageReportResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReportId: optionalKey(Schema_String),
        }),
        {
          ReportId: "reportId",
        },
      ),
    ),
);

export type CreateImageUsageReportResult =
  typeof CreateImageUsageReportResult.Type;

export const CreateNetworkingFlexCostAllocationPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FcaPolicyId: optionalKey(
            Schema_String.check(
              isMinCodePoints(22),
              isMaxCodePoints(22),
              schemaPattern,
            ),
          ),
          FcaPolicyArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
          CreatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ExpectedEffectiveAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }),
        {
          FcaPolicyId: "fcaPolicyId",
          FcaPolicyArn: "fcaPolicyArn",
          CreatedAt: "createdAt",
          ExpectedEffectiveAt: "expectedEffectiveAt",
        },
      ),
    ),
  );

export type CreateNetworkingFlexCostAllocationPolicyResult =
  typeof CreateNetworkingFlexCostAllocationPolicyResult.Type;

export const CreatePublicIpv4PoolResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PoolId: optionalKey(Schema_String),
      }),
      {
        PoolId: "poolId",
      },
    ),
  ),
);

export type CreatePublicIpv4PoolResult = typeof CreatePublicIpv4PoolResult.Type;

export const CreateRestoreImageTaskResult = CopyImageResult;

export type CreateRestoreImageTaskResult =
  typeof CreateRestoreImageTaskResult.Type;

export const CreateRouteResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type CreateRouteResult = typeof CreateRouteResult.Type;

export const CreateStoreImageTaskResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ObjectKey: optionalKey(Schema_String),
      }),
      {
        ObjectKey: "objectKey",
      },
    ),
  ),
);

export type CreateStoreImageTaskResult = typeof CreateStoreImageTaskResult.Type;

export const DeleteCapacityManagerDataExportResult =
  CreateCapacityManagerDataExportResult;

export type DeleteCapacityManagerDataExportResult =
  typeof DeleteCapacityManagerDataExportResult.Type;

export const DeleteEgressOnlyInternetGatewayResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReturnCode: optionalKey(Schema_Boolean),
        }),
        {
          ReturnCode: "returnCode",
        },
      ),
    ),
  );

export type DeleteEgressOnlyInternetGatewayResult =
  typeof DeleteEgressOnlyInternetGatewayResult.Type;

export const DeleteFpgaImageResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DeleteFpgaImageResult = typeof DeleteFpgaImageResult.Type;

export const DeleteImageUsageReportResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DeleteImageUsageReportResult =
  typeof DeleteImageUsageReportResult.Type;

export const DeleteKeyPairResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Return: optionalKey(Schema_Boolean),
        KeyPairId: optionalKey(Schema_String),
      }),
      {
        Return: "return",
        KeyPairId: "keyPairId",
      },
    ),
  ),
);

export type DeleteKeyPairResult = typeof DeleteKeyPairResult.Type;

export const DeleteMetricCategoryResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MetricCategoryId: optionalKey(Schema_String),
      }),
      {
        MetricCategoryId: "metricCategoryId",
      },
    ),
  ),
);

export type DeleteMetricCategoryResult = typeof DeleteMetricCategoryResult.Type;

export const DeleteNatGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NatGatewayId: optionalKey(Schema_String),
      }),
      {
        NatGatewayId: "natGatewayId",
      },
    ),
  ),
);

export type DeleteNatGatewayResult = typeof DeleteNatGatewayResult.Type;

export const DeleteNetworkInsightsAccessScopeResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeId: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsAccessScopeId: "networkInsightsAccessScopeId",
        },
      ),
    ),
  );

export type DeleteNetworkInsightsAccessScopeResult =
  typeof DeleteNetworkInsightsAccessScopeResult.Type;

export const DeleteNetworkInsightsAccessScopeAnalysisResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeAnalysisId: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsAccessScopeAnalysisId:
            "networkInsightsAccessScopeAnalysisId",
        },
      ),
    ),
  );

export type DeleteNetworkInsightsAccessScopeAnalysisResult =
  typeof DeleteNetworkInsightsAccessScopeAnalysisResult.Type;

export const DeleteNetworkInsightsAnalysisResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAnalysisId: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsAnalysisId: "networkInsightsAnalysisId",
        },
      ),
    ),
  );

export type DeleteNetworkInsightsAnalysisResult =
  typeof DeleteNetworkInsightsAnalysisResult.Type;

export const DeleteNetworkInsightsPathResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsPathId: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsPathId: "networkInsightsPathId",
        },
      ),
    ),
);

export type DeleteNetworkInsightsPathResult =
  typeof DeleteNetworkInsightsPathResult.Type;

export const DeleteNetworkInterfacePermissionResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DeleteNetworkInterfacePermissionResult =
  typeof DeleteNetworkInterfacePermissionResult.Type;

export const DeletePublicIpv4PoolResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReturnValue: optionalKey(Schema_Boolean),
      }),
      {
        ReturnValue: "returnValue",
      },
    ),
  ),
);

export type DeletePublicIpv4PoolResult = typeof DeletePublicIpv4PoolResult.Type;

export const DeleteSecurityGroupResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Return: optionalKey(Schema_Boolean),
        GroupId: optionalKey(Schema_String),
      }),
      {
        Return: "return",
        GroupId: "groupId",
      },
    ),
  ),
);

export type DeleteSecurityGroupResult = typeof DeleteSecurityGroupResult.Type;

export const DeleteTrafficMirrorFilterResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilterId: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorFilterId: "trafficMirrorFilterId",
        },
      ),
    ),
);

export type DeleteTrafficMirrorFilterResult =
  typeof DeleteTrafficMirrorFilterResult.Type;

export const DeleteTrafficMirrorFilterRuleResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilterRuleId: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorFilterRuleId: "trafficMirrorFilterRuleId",
        },
      ),
    ),
  );

export type DeleteTrafficMirrorFilterRuleResult =
  typeof DeleteTrafficMirrorFilterRuleResult.Type;

export const DeleteTrafficMirrorSessionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorSessionId: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorSessionId: "trafficMirrorSessionId",
        },
      ),
    ),
  );

export type DeleteTrafficMirrorSessionResult =
  typeof DeleteTrafficMirrorSessionResult.Type;

export const DeleteTrafficMirrorTargetResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorTargetId: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorTargetId: "trafficMirrorTargetId",
        },
      ),
    ),
);

export type DeleteTrafficMirrorTargetResult =
  typeof DeleteTrafficMirrorTargetResult.Type;

export const DeleteVpcPeeringConnectionResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DeleteVpcPeeringConnectionResult =
  typeof DeleteVpcPeeringConnectionResult.Type;

export const DeleteVpnConcentratorResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DeleteVpnConcentratorResult =
  typeof DeleteVpnConcentratorResult.Type;

export const DeprovisionPublicIpv4PoolCidrResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PoolId: optionalKey(Schema_String),
          DeprovisionedAddresses: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }),
        {
          PoolId: "poolId",
          DeprovisionedAddresses: "deprovisionedAddressSet",
        },
      ),
    ),
  );

export type DeprovisionPublicIpv4PoolCidrResult =
  typeof DeprovisionPublicIpv4PoolCidrResult.Type;

export const DetachClassicLinkVpcResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DetachClassicLinkVpcResult = typeof DetachClassicLinkVpcResult.Type;

export const DetachImageWatermarkResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DetachImageWatermarkResult = typeof DetachImageWatermarkResult.Type;

export const DisableAwsNetworkPerformanceMetricSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Output: optionalKey(Schema_Boolean),
        }),
        {
          Output: "output",
        },
      ),
    ),
  );

export type DisableAwsNetworkPerformanceMetricSubscriptionResult =
  typeof DisableAwsNetworkPerformanceMetricSubscriptionResult.Type;

export const DisableAwsOrganizationsFeatureResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisableAwsOrganizationsFeatureResult =
  typeof DisableAwsOrganizationsFeatureResult.Type;

export const DisableAwsOrganizationsManagementResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisableAwsOrganizationsManagementResult =
  typeof DisableAwsOrganizationsManagementResult.Type;

export const DisableEbsEncryptionByDefaultResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EbsEncryptionByDefault: optionalKey(Schema_Boolean),
        }),
        {
          EbsEncryptionByDefault: "ebsEncryptionByDefault",
        },
      ),
    ),
  );

export type DisableEbsEncryptionByDefaultResult =
  typeof DisableEbsEncryptionByDefaultResult.Type;

export const DisableImageResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisableImageResult = typeof DisableImageResult.Type;

export const DisableImageDeprecationResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisableImageDeprecationResult =
  typeof DisableImageDeprecationResult.Type;

export const DisableImageDeregistrationProtectionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Return: optionalKey(Schema_String),
        }),
        {
          Return: "return",
        },
      ),
    ),
  );

export type DisableImageDeregistrationProtectionResult =
  typeof DisableImageDeregistrationProtectionResult.Type;

export const DisableIpamOrganizationAdminAccountResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Success: optionalKey(Schema_Boolean),
        }),
        {
          Success: "success",
        },
      ),
    ),
  );

export type DisableIpamOrganizationAdminAccountResult =
  typeof DisableIpamOrganizationAdminAccountResult.Type;

export const DisableIpamPolicyResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisableIpamPolicyResult = typeof DisableIpamPolicyResult.Type;

export const DisableSerialConsoleAccessResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SerialConsoleAccessEnabled: optionalKey(Schema_Boolean),
        }),
        {
          SerialConsoleAccessEnabled: "serialConsoleAccessEnabled",
        },
      ),
    ),
  );

export type DisableSerialConsoleAccessResult =
  typeof DisableSerialConsoleAccessResult.Type;

export const DisableVpcClassicLinkResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisableVpcClassicLinkResult =
  typeof DisableVpcClassicLinkResult.Type;

export const DisableVpcClassicLinkDnsSupportResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisableVpcClassicLinkDnsSupportResult =
  typeof DisableVpcClassicLinkDnsSupportResult.Type;

export const DisassociateCapacityReservationBillingOwnerResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisassociateCapacityReservationBillingOwnerResult =
  typeof DisassociateCapacityReservationBillingOwnerResult.Type;

export const DisassociateEnclaveCertificateIamRoleResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisassociateEnclaveCertificateIamRoleResult =
  typeof DisassociateEnclaveCertificateIamRoleResult.Type;

export const DisassociateKmsKeyIdResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type DisassociateKmsKeyIdResult = typeof DisassociateKmsKeyIdResult.Type;

export const DisassociateTrunkInterfaceResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Return: optionalKey(Schema_Boolean),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          Return: "return",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type DisassociateTrunkInterfaceResult =
  typeof DisassociateTrunkInterfaceResult.Type;

export const EnableAwsNetworkPerformanceMetricSubscriptionResult =
  DisableAwsNetworkPerformanceMetricSubscriptionResult;

export type EnableAwsNetworkPerformanceMetricSubscriptionResult =
  typeof EnableAwsNetworkPerformanceMetricSubscriptionResult.Type;

export const EnableAwsOrganizationsFeatureResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type EnableAwsOrganizationsFeatureResult =
  typeof EnableAwsOrganizationsFeatureResult.Type;

export const EnableAwsOrganizationsManagementResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type EnableAwsOrganizationsManagementResult =
  typeof EnableAwsOrganizationsManagementResult.Type;

export const EnableEbsEncryptionByDefaultResult =
  DisableEbsEncryptionByDefaultResult;

export type EnableEbsEncryptionByDefaultResult =
  typeof EnableEbsEncryptionByDefaultResult.Type;

export const EnableImageResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type EnableImageResult = typeof EnableImageResult.Type;

export const EnableImageDeprecationResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type EnableImageDeprecationResult =
  typeof EnableImageDeprecationResult.Type;

export const EnableImageDeregistrationProtectionResult =
  DisableImageDeregistrationProtectionResult;

export type EnableImageDeregistrationProtectionResult =
  typeof EnableImageDeregistrationProtectionResult.Type;

export const EnableIpamOrganizationAdminAccountResult =
  DisableIpamOrganizationAdminAccountResult;

export type EnableIpamOrganizationAdminAccountResult =
  typeof EnableIpamOrganizationAdminAccountResult.Type;

export const EnableIpamPolicyResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamPolicyId: optionalKey(Schema_String),
      }),
      {
        IpamPolicyId: "ipamPolicyId",
      },
    ),
  ),
);

export type EnableIpamPolicyResult = typeof EnableIpamPolicyResult.Type;

export const EnableReachabilityAnalyzerOrganizationSharingResult =
  DeletePublicIpv4PoolResult;

export type EnableReachabilityAnalyzerOrganizationSharingResult =
  typeof EnableReachabilityAnalyzerOrganizationSharingResult.Type;

export const EnableSerialConsoleAccessResult = DisableSerialConsoleAccessResult;

export type EnableSerialConsoleAccessResult =
  typeof EnableSerialConsoleAccessResult.Type;

export const EnableVpcClassicLinkResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type EnableVpcClassicLinkResult = typeof EnableVpcClassicLinkResult.Type;

export const EnableVpcClassicLinkDnsSupportResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type EnableVpcClassicLinkDnsSupportResult =
  typeof EnableVpcClassicLinkDnsSupportResult.Type;

export const ExportClientVpnClientConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientConfiguration: optionalKey(Schema_String),
        }),
        {
          ClientConfiguration: "clientConfiguration",
        },
      ),
    ),
  );

export type ExportClientVpnClientConfigurationResult =
  typeof ExportClientVpnClientConfigurationResult.Type;

export const ExportTransitGatewayRoutesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          S3Location: optionalKey(Schema_String),
        }),
        {
          S3Location: "s3Location",
        },
      ),
    ),
  );

export type ExportTransitGatewayRoutesResult =
  typeof ExportTransitGatewayRoutesResult.Type;

export const GetConsoleOutputResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Output: optionalKey(Schema_String),
      }),
      {
        InstanceId: "instanceId",
        Timestamp: "timestamp",
        Output: "output",
      },
    ),
  ),
);

export type GetConsoleOutputResult = typeof GetConsoleOutputResult.Type;

export const GetConsoleScreenshotResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageData: optionalKey(Schema_String),
        InstanceId: optionalKey(Schema_String),
      }),
      {
        ImageData: "imageData",
        InstanceId: "instanceId",
      },
    ),
  ),
);

export type GetConsoleScreenshotResult = typeof GetConsoleScreenshotResult.Type;

export const GetEbsDefaultKmsKeyIdResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          KmsKeyId: optionalKey(Schema_String),
        }),
        {
          KmsKeyId: "kmsKeyId",
        },
      ),
    ),
);

export type GetEbsDefaultKmsKeyIdResult =
  typeof GetEbsDefaultKmsKeyIdResult.Type;

export const GetFlowLogsIntegrationTemplateResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Result: optionalKey(Schema_String),
        }),
        {
          Result: "result",
        },
      ),
    ),
  );

export type GetFlowLogsIntegrationTemplateResult =
  typeof GetFlowLogsIntegrationTemplateResult.Type;

export const GetInstanceUefiDataResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        UefiData: optionalKey(Schema_String.annotate({ format: "password" })),
      }),
      {
        InstanceId: "instanceId",
        UefiData: "uefiData",
      },
    ),
  ),
);

export type GetInstanceUefiDataResult = typeof GetInstanceUefiDataResult.Type;

export const GetPasswordDataResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
        PasswordData: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
      }),
      {
        InstanceId: "instanceId",
        Timestamp: "timestamp",
        PasswordData: "passwordData",
      },
    ),
  ),
);

export type GetPasswordDataResult = typeof GetPasswordDataResult.Type;

export const GetVerifiedAccessEndpointPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PolicyEnabled: optionalKey(Schema_Boolean),
          PolicyDocument: optionalKey(Schema_String),
        }),
        {
          PolicyEnabled: "policyEnabled",
          PolicyDocument: "policyDocument",
        },
      ),
    ),
  );

export type GetVerifiedAccessEndpointPolicyResult =
  typeof GetVerifiedAccessEndpointPolicyResult.Type;

export const GetVerifiedAccessGroupPolicyResult =
  GetVerifiedAccessEndpointPolicyResult;

export type GetVerifiedAccessGroupPolicyResult =
  typeof GetVerifiedAccessGroupPolicyResult.Type;

export const GetVpnConnectionDeviceSampleConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpnConnectionDeviceSampleConfiguration: optionalKey(
            Schema_String.annotate({ format: "password" }),
          ),
        }),
        {
          VpnConnectionDeviceSampleConfiguration:
            "vpnConnectionDeviceSampleConfiguration",
        },
      ),
    ),
  );

export type GetVpnConnectionDeviceSampleConfigurationResult =
  typeof GetVpnConnectionDeviceSampleConfigurationResult.Type;

export const ImportClientVpnClientCertificateRevocationListResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ImportClientVpnClientCertificateRevocationListResult =
  typeof ImportClientVpnClientCertificateRevocationListResult.Type;

export const ModifyAvailabilityZoneGroupResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyAvailabilityZoneGroupResult =
  typeof ModifyAvailabilityZoneGroupResult.Type;

export const ModifyCapacityReservationFleetResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyCapacityReservationFleetResult =
  typeof ModifyCapacityReservationFleetResult.Type;

export const ModifyClientVpnEndpointResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyClientVpnEndpointResult =
  typeof ModifyClientVpnEndpointResult.Type;

export const ModifyEbsDefaultKmsKeyIdResult = GetEbsDefaultKmsKeyIdResult;

export type ModifyEbsDefaultKmsKeyIdResult =
  typeof ModifyEbsDefaultKmsKeyIdResult.Type;

export const ModifyFleetResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyFleetResult = typeof ModifyFleetResult.Type;

export const ModifyInstanceCapacityReservationAttributesResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyInstanceCapacityReservationAttributesResult =
  typeof ModifyInstanceCapacityReservationAttributesResult.Type;

export const ModifyInstanceConnectEndpointResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyInstanceConnectEndpointResult =
  typeof ModifyInstanceConnectEndpointResult.Type;

export const ModifyInstanceMetadataDefaultsResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyInstanceMetadataDefaultsResult =
  typeof ModifyInstanceMetadataDefaultsResult.Type;

export const ModifyInstancePlacementResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyInstancePlacementResult =
  typeof ModifyInstancePlacementResult.Type;

export const ModifyNetworkingFlexCostAllocationPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FcaPolicyId: optionalKey(
            Schema_String.check(
              isMinCodePoints(22),
              isMaxCodePoints(22),
              schemaPattern,
            ),
          ),
          UpdatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Version: optionalKey(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(2147483647).annotate({
                expected: "a value less than or equal to 2147483647",
              }),
            ),
          ),
          VersionExpectedEffectiveAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }),
        {
          FcaPolicyId: "fcaPolicyId",
          UpdatedAt: "updatedAt",
          Version: "version",
          VersionExpectedEffectiveAt: "versionExpectedEffectiveAt",
        },
      ),
    ),
  );

export type ModifyNetworkingFlexCostAllocationPolicyResult =
  typeof ModifyNetworkingFlexCostAllocationPolicyResult.Type;

export const ModifyPrivateDnsNameOptionsResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyPrivateDnsNameOptionsResult =
  typeof ModifyPrivateDnsNameOptionsResult.Type;

export const ModifyPublicIpDnsNameOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Successful: optionalKey(Schema_Boolean),
        }),
        {
          Successful: "successful",
        },
      ),
    ),
  );

export type ModifyPublicIpDnsNameOptionsResult =
  typeof ModifyPublicIpDnsNameOptionsResult.Type;

export const ModifyReservedInstancesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReservedInstancesModificationId: optionalKey(Schema_String),
        }),
        {
          ReservedInstancesModificationId: "reservedInstancesModificationId",
        },
      ),
    ),
);

export type ModifyReservedInstancesResult =
  typeof ModifyReservedInstancesResult.Type;

export const ModifySecurityGroupRulesResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifySecurityGroupRulesResult =
  typeof ModifySecurityGroupRulesResult.Type;

export const ModifySnapshotTierResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SnapshotId: optionalKey(Schema_String),
        TieringStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
      {
        SnapshotId: "snapshotId",
        TieringStartTime: "tieringStartTime",
      },
    ),
  ),
);

export type ModifySnapshotTierResult = typeof ModifySnapshotTierResult.Type;

export const ModifySpotFleetRequestResponse =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifySpotFleetRequestResponse =
  typeof ModifySpotFleetRequestResponse.Type;

export const ModifyVpcEndpointResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyVpcEndpointResult = typeof ModifyVpcEndpointResult.Type;

export const ModifyVpcEndpointConnectionNotificationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReturnValue: optionalKey(Schema_Boolean),
        }),
        {
          ReturnValue: "return",
        },
      ),
    ),
  );

export type ModifyVpcEndpointConnectionNotificationResult =
  typeof ModifyVpcEndpointConnectionNotificationResult.Type;

export const ModifyVpcEndpointServiceConfigurationResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyVpcEndpointServiceConfigurationResult =
  typeof ModifyVpcEndpointServiceConfigurationResult.Type;

export const ModifyVpcEndpointServicePayerResponsibilityResult =
  ModifyVpcEndpointConnectionNotificationResult;

export type ModifyVpcEndpointServicePayerResponsibilityResult =
  typeof ModifyVpcEndpointServicePayerResponsibilityResult.Type;

export const ModifyVpcTenancyResult =
  ModifyVpcEndpointConnectionNotificationResult;

export type ModifyVpcTenancyResult = typeof ModifyVpcTenancyResult.Type;

export const PurchaseReservedInstancesOfferingResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReservedInstancesId: optionalKey(Schema_String),
        }),
        {
          ReservedInstancesId: "reservedInstancesId",
        },
      ),
    ),
  );

export type PurchaseReservedInstancesOfferingResult =
  typeof PurchaseReservedInstancesOfferingResult.Type;

export const RegisterImageResult = CopyImageResult;

export type RegisterImageResult = typeof RegisterImageResult.Type;

export const RejectCapacityReservationBillingOwnershipResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type RejectCapacityReservationBillingOwnershipResult =
  typeof RejectCapacityReservationBillingOwnershipResult.Type;

export const RejectVpcPeeringConnectionResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type RejectVpcPeeringConnectionResult =
  typeof RejectVpcPeeringConnectionResult.Type;

export const ReleaseIpamPoolAllocationResult =
  DisableIpamOrganizationAdminAccountResult;

export type ReleaseIpamPoolAllocationResult =
  typeof ReleaseIpamPoolAllocationResult.Type;

export const ReplaceImageCriteriaInAllowedImagesSettingsResult =
  ModifyVpcEndpointConnectionNotificationResult;

export type ReplaceImageCriteriaInAllowedImagesSettingsResult =
  typeof ReplaceImageCriteriaInAllowedImagesSettingsResult.Type;

export const ReplaceImageInstanceTypeSpecificationResult =
  DeletePublicIpv4PoolResult;

export type ReplaceImageInstanceTypeSpecificationResult =
  typeof ReplaceImageInstanceTypeSpecificationResult.Type;

export const ReplaceNetworkAclAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NewAssociationId: optionalKey(Schema_String),
        }),
        {
          NewAssociationId: "newAssociationId",
        },
      ),
    ),
  );

export type ReplaceNetworkAclAssociationResult =
  typeof ReplaceNetworkAclAssociationResult.Type;

export const ReplaceVpnTunnelResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ReplaceVpnTunnelResult = typeof ReplaceVpnTunnelResult.Type;

export const RequestSpotFleetResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SpotFleetRequestId: optionalKey(Schema_String),
      }),
      {
        SpotFleetRequestId: "spotFleetRequestId",
      },
    ),
  ),
);

export type RequestSpotFleetResponse = typeof RequestSpotFleetResponse.Type;

export const ResetEbsDefaultKmsKeyIdResult = GetEbsDefaultKmsKeyIdResult;

export type ResetEbsDefaultKmsKeyIdResult =
  typeof ResetEbsDefaultKmsKeyIdResult.Type;

export const ResetFpgaImageAttributeResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ResetFpgaImageAttributeResult =
  typeof ResetFpgaImageAttributeResult.Type;

export const RestoreImageFromRecycleBinResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type RestoreImageFromRecycleBinResult =
  typeof RestoreImageFromRecycleBinResult.Type;

export const RestoreSnapshotTierResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SnapshotId: optionalKey(Schema_String),
        RestoreStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RestoreDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
        IsPermanentRestore: optionalKey(Schema_Boolean),
      }),
      {
        SnapshotId: "snapshotId",
        RestoreStartTime: "restoreStartTime",
        RestoreDuration: "restoreDuration",
        IsPermanentRestore: "isPermanentRestore",
      },
    ),
  ),
);

export type RestoreSnapshotTierResult = typeof RestoreSnapshotTierResult.Type;

export const RestoreVolumeFromRecycleBinResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type RestoreVolumeFromRecycleBinResult =
  typeof RestoreVolumeFromRecycleBinResult.Type;

export const RunScheduledInstancesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceIdSet: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }),
        {
          InstanceIdSet: "instanceIdSet",
        },
      ),
    ),
);

export type RunScheduledInstancesResult =
  typeof RunScheduledInstancesResult.Type;

export const StartDeclarativePoliciesReportResult =
  CreateImageUsageReportResult;

export type StartDeclarativePoliciesReportResult =
  typeof StartDeclarativePoliciesReportResult.Type;

export const StartVpcEndpointServicePrivateDnsVerificationResult =
  ModifyVpcEndpointConnectionNotificationResult;

export type StartVpcEndpointServicePrivateDnsVerificationResult =
  typeof StartVpcEndpointServicePrivateDnsVerificationResult.Type;

export const UnassignIpv6AddressesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInterfaceId: optionalKey(Schema_String),
          UnassignedIpv6Addresses: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          UnassignedIpv6Prefixes: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }),
        {
          NetworkInterfaceId: "networkInterfaceId",
          UnassignedIpv6Addresses: "unassignedIpv6Addresses",
          UnassignedIpv6Prefixes: "unassignedIpv6PrefixSet",
        },
      ),
    ),
);

export type UnassignIpv6AddressesResult =
  typeof UnassignIpv6AddressesResult.Type;

export const UnlockSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SnapshotId: optionalKey(Schema_String),
      }),
      {
        SnapshotId: "snapshotId",
      },
    ),
  ),
);

export type UnlockSnapshotResult = typeof UnlockSnapshotResult.Type;

export const UpdateSecurityGroupRuleDescriptionsEgressResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type UpdateSecurityGroupRuleDescriptionsEgressResult =
  typeof UpdateSecurityGroupRuleDescriptionsEgressResult.Type;

export const UpdateSecurityGroupRuleDescriptionsIngressResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type UpdateSecurityGroupRuleDescriptionsIngressResult =
  typeof UpdateSecurityGroupRuleDescriptionsIngressResult.Type;

export const ValidateSecurityGroupQuotasForInterfaceResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Valid: optionalKey(Schema_Boolean),
        }),
        {
          Valid: "valid",
        },
      ),
    ),
  );

export type ValidateSecurityGroupQuotasForInterfaceResult =
  typeof ValidateSecurityGroupQuotasForInterfaceResult.Type;

export const AllocateAddressResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationId: optionalKey(Schema_String),
        PublicIpv4Pool: optionalKey(Schema_String),
        NetworkBorderGroup: optionalKey(Schema_String),
        Domain: optionalKey(DomainType),
        CustomerOwnedIp: optionalKey(Schema_String),
        CustomerOwnedIpv4Pool: optionalKey(Schema_String),
        CarrierIp: optionalKey(Schema_String),
        PublicIp: optionalKey(Schema_String),
      }),
      {
        AllocationId: "allocationId",
        PublicIpv4Pool: "publicIpv4Pool",
        NetworkBorderGroup: "networkBorderGroup",
        Domain: "domain",
        CustomerOwnedIp: "customerOwnedIp",
        CustomerOwnedIpv4Pool: "customerOwnedIpv4Pool",
        CarrierIp: "carrierIp",
        PublicIp: "publicIp",
      },
    ),
  ),
);

export type AllocateAddressResult = typeof AllocateAddressResult.Type;

export const AssignPrivateIpAddressesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInterfaceId: optionalKey(Schema_String),
          AssignedPrivateIpAddresses: optionalKey(
            awsXmlList(Schema_Array(AssignedPrivateIpAddress), "item"),
          ),
          AssignedIpv4Prefixes: optionalKey(
            awsXmlList(Schema_Array(Ipv4PrefixSpecification), "item"),
          ),
        }),
        {
          NetworkInterfaceId: "networkInterfaceId",
          AssignedPrivateIpAddresses: "assignedPrivateIpAddressesSet",
          AssignedIpv4Prefixes: "assignedIpv4PrefixSet",
        },
      ),
    ),
);

export type AssignPrivateIpAddressesResult =
  typeof AssignPrivateIpAddressesResult.Type;

export const AssociateApplicationStatusCheckResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SuccessfulResults: optionalKey(
            awsXmlList(
              Schema_Array(SuccessfulAssociationResponseObject),
              "item",
            ),
          ),
          UnsuccessfulResults: optionalKey(
            awsXmlList(
              Schema_Array(UnsuccessfulAssociationResponseObject),
              "item",
            ),
          ),
        }),
        {
          SuccessfulResults: "successfulResultSet",
          UnsuccessfulResults: "unsuccessfulResultSet",
        },
      ),
    ),
  );

export type AssociateApplicationStatusCheckResult =
  typeof AssociateApplicationStatusCheckResult.Type;

export const DisassociateApplicationStatusCheckResult =
  AssociateApplicationStatusCheckResult;

export type DisassociateApplicationStatusCheckResult =
  typeof DisassociateApplicationStatusCheckResult.Type;

export const DeleteNetworkingFlexCostAllocationPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Successful: optionalKey(
            awsXmlList(
              Schema_Array(
                Schema_String.check(
                  isMinCodePoints(22),
                  isMaxCodePoints(22),
                  schemaPattern,
                ),
              ).check(isMinLength(1), isMaxLength(50)),
              "item",
            ),
          ),
          Failed: optionalKey(
            awsXmlList(
              Schema_Array(FlexCostAllocationOperationFailure),
              "item",
            ),
          ),
        }),
        {
          Successful: "successful",
          Failed: "failed",
        },
      ),
    ),
  );

export type DeleteNetworkingFlexCostAllocationPoliciesResult =
  typeof DeleteNetworkingFlexCostAllocationPoliciesResult.Type;

export const DisassociateNetworkingFlexCostAllocationPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FcaPolicyDisassociations: optionalKey(
            awsXmlList(
              Schema_Array(
                Schema_String.check(
                  isMinCodePoints(27),
                  isMaxCodePoints(27),
                  schemaPattern_2,
                ),
              ).check(isMinLength(1), isMaxLength(1000)),
              "item",
            ),
          ),
          FcaPolicyDisassociationFailures: optionalKey(
            awsXmlList(
              Schema_Array(FlexCostAllocationOperationFailure),
              "item",
            ),
          ),
        }),
        {
          FcaPolicyDisassociations: "fcaPolicyDisassociations",
          FcaPolicyDisassociationFailures: "fcaPolicyDisassociationFailures",
        },
      ),
    ),
  );

export type DisassociateNetworkingFlexCostAllocationPolicyResult =
  typeof DisassociateNetworkingFlexCostAllocationPolicyResult.Type;

export const AssociateSecurityGroupVpcResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(SecurityGroupVpcAssociationState),
        }),
        {
          State: "state",
        },
      ),
    ),
);

export type AssociateSecurityGroupVpcResult =
  typeof AssociateSecurityGroupVpcResult.Type;

export const DisassociateSecurityGroupVpcResult =
  AssociateSecurityGroupVpcResult;

export type DisassociateSecurityGroupVpcResult =
  typeof DisassociateSecurityGroupVpcResult.Type;

export const VolumeAttachment1 = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DeleteOnTermination: optionalKey(Schema_Boolean),
        AssociatedResource: optionalKey(Schema_String),
        InstanceOwningService: optionalKey(Schema_String),
        EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        TrimState: optionalKey(TrimState),
        VolumeId: optionalKey(Schema_String),
        InstanceId: optionalKey(Schema_String),
        Device: optionalKey(Schema_String),
        State: optionalKey(VolumeAttachmentState),
        AttachTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
      {
        DeleteOnTermination: "deleteOnTermination",
        AssociatedResource: "associatedResource",
        InstanceOwningService: "instanceOwningService",
        EbsCardIndex: "ebsCardIndex",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        TrimState: "trimState",
        VolumeId: "volumeId",
        InstanceId: "instanceId",
        Device: "device",
        State: "status",
        AttachTime: "attachTime",
      },
    ),
  ),
);

export type VolumeAttachment1 = typeof VolumeAttachment1.Type;

export const CopySnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SnapshotId: optionalKey(Schema_String),
      }),
      {
        Tags: "tagSet",
        SnapshotId: "snapshotId",
      },
    ),
  ),
);

export type CopySnapshotResult = typeof CopySnapshotResult.Type;

export const KeyPair = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        KeyPairId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        KeyName: optionalKey(Schema_String),
        KeyFingerprint: optionalKey(Schema_String),
        KeyMaterial: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
      }),
      {
        KeyPairId: "keyPairId",
        Tags: "tagSet",
        KeyName: "keyName",
        KeyFingerprint: "keyFingerprint",
        KeyMaterial: "keyMaterial",
      },
    ),
  ),
);

export type KeyPair = typeof KeyPair.Type;

export const CreateSecurityGroupResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SecurityGroupArn: optionalKey(Schema_String),
        MaxRules: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
      {
        GroupId: "groupId",
        Tags: "tagSet",
        SecurityGroupArn: "securityGroupArn",
        MaxRules: "maxRules",
      },
    ),
  ),
);

export type CreateSecurityGroupResult = typeof CreateSecurityGroupResult.Type;

export const ImportKeyPairResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        KeyFingerprint: optionalKey(Schema_String),
        KeyName: optionalKey(Schema_String),
        KeyPairId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }),
      {
        KeyFingerprint: "keyFingerprint",
        KeyName: "keyName",
        KeyPairId: "keyPairId",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ImportKeyPairResult = typeof ImportKeyPairResult.Type;

export const CreateCoipCidrResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CoipCidr: optionalKey(CoipCidr),
      }),
      {
        CoipCidr: "coipCidr",
      },
    ),
  ),
);

export type CreateCoipCidrResult = typeof CreateCoipCidrResult.Type;

export const DeleteCoipCidrResult = CreateCoipCidrResult;

export type DeleteCoipCidrResult = typeof DeleteCoipCidrResult.Type;

export const CreateInterruptibleCapacityReservationAllocationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SourceCapacityReservationId: optionalKey(Schema_String),
          TargetInstanceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          Status: optionalKey(InterruptibleCapacityReservationAllocationStatus),
          InterruptionType: optionalKey(InterruptionType),
        }),
        {
          SourceCapacityReservationId: "sourceCapacityReservationId",
          TargetInstanceCount: "targetInstanceCount",
          Status: "status",
          InterruptionType: "interruptionType",
        },
      ),
    ),
  );

export type CreateInterruptibleCapacityReservationAllocationResult =
  typeof CreateInterruptibleCapacityReservationAllocationResult.Type;

export const UpdateInterruptibleCapacityReservationAllocationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InterruptibleCapacityReservationId: optionalKey(Schema_String),
          SourceCapacityReservationId: optionalKey(Schema_String),
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          TargetInstanceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          Status: optionalKey(InterruptibleCapacityReservationAllocationStatus),
          InterruptionType: optionalKey(InterruptionType),
        }),
        {
          InterruptibleCapacityReservationId:
            "interruptibleCapacityReservationId",
          SourceCapacityReservationId: "sourceCapacityReservationId",
          InstanceCount: "instanceCount",
          TargetInstanceCount: "targetInstanceCount",
          Status: "status",
          InterruptionType: "interruptionType",
        },
      ),
    ),
  );

export type UpdateInterruptibleCapacityReservationAllocationResult =
  typeof UpdateInterruptibleCapacityReservationAllocationResult.Type;

export const GetEbsEncryptionByDefaultResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EbsEncryptionByDefault: optionalKey(Schema_Boolean),
          SseType: optionalKey(SSEType),
        }),
        {
          EbsEncryptionByDefault: "ebsEncryptionByDefault",
          SseType: "sseType",
        },
      ),
    ),
);

export type GetEbsEncryptionByDefaultResult =
  typeof GetEbsEncryptionByDefaultResult.Type;

export const Snapshot1 = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerAlias: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        StorageTier: optionalKey(StorageTier),
        RestoreExpiryTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        SseType: optionalKey(SSEType),
        AvailabilityZone: optionalKey(Schema_String),
        TransferType: optionalKey(TransferType),
        CompletionDurationMinutes: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        CompletionTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        FullSnapshotSizeInBytes: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        AssociatedKmsKeys: optionalKey(
          awsXmlList(Schema_Array(AssociatedKmsKey), "item"),
        ),
        SnapshotId: optionalKey(Schema_String),
        VolumeId: optionalKey(Schema_String),
        State: optionalKey(SnapshotState),
        StateMessage: optionalKey(Schema_String),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Progress: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        Encrypted: optionalKey(Schema_Boolean),
        KmsKeyId: optionalKey(Schema_String),
        DataEncryptionKeyId: optionalKey(Schema_String),
      }),
      {
        OwnerAlias: "ownerAlias",
        OutpostArn: "outpostArn",
        Tags: "tagSet",
        StorageTier: "storageTier",
        RestoreExpiryTime: "restoreExpiryTime",
        SseType: "sseType",
        AvailabilityZone: "availabilityZone",
        TransferType: "transferType",
        CompletionDurationMinutes: "completionDurationMinutes",
        CompletionTime: "completionTime",
        FullSnapshotSizeInBytes: "fullSnapshotSizeInBytes",
        AssociatedKmsKeys: "associatedKmsKeySet",
        SnapshotId: "snapshotId",
        VolumeId: "volumeId",
        State: "status",
        StateMessage: "statusMessage",
        StartTime: "startTime",
        Progress: "progress",
        OwnerId: "ownerId",
        Description: "description",
        VolumeSize: "volumeSize",
        Encrypted: "encrypted",
        KmsKeyId: "kmsKeyId",
        DataEncryptionKeyId: "dataEncryptionKeyId",
      },
    ),
  ),
);

export type Snapshot1 = typeof Snapshot1.Type;

export const RestoreSnapshotFromRecycleBinResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SnapshotId: optionalKey(Schema_String),
          OutpostArn: optionalKey(Schema_String),
          Description: optionalKey(Schema_String),
          Encrypted: optionalKey(Schema_Boolean),
          OwnerId: optionalKey(Schema_String),
          Progress: optionalKey(Schema_String),
          StartTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          State: optionalKey(SnapshotState),
          VolumeId: optionalKey(Schema_String),
          VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
          SseType: optionalKey(SSEType),
        }),
        {
          SnapshotId: "snapshotId",
          OutpostArn: "outpostArn",
          Description: "description",
          Encrypted: "encrypted",
          OwnerId: "ownerId",
          Progress: "progress",
          StartTime: "startTime",
          State: "status",
          VolumeId: "volumeId",
          VolumeSize: "volumeSize",
          SseType: "sseType",
        },
      ),
    ),
  );

export type RestoreSnapshotFromRecycleBinResult =
  typeof RestoreSnapshotFromRecycleBinResult.Type;

export const DeleteClientVpnEndpointAuthorizationPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Status: optionalKey(ClientVpnAuthorizationPolicyStatus),
        }),
        {
          Status: "status",
        },
      ),
    ),
  );

export type DeleteClientVpnEndpointAuthorizationPolicyResult =
  typeof DeleteClientVpnEndpointAuthorizationPolicyResult.Type;

export const ModifyClientVpnEndpointAuthorizationPolicyResult =
  DeleteClientVpnEndpointAuthorizationPolicyResult;

export type ModifyClientVpnEndpointAuthorizationPolicyResult =
  typeof ModifyClientVpnEndpointAuthorizationPolicyResult.Type;

export const DeregisterInstanceEventNotificationAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceTagAttribute: optionalKey(InstanceTagNotificationAttribute),
        }),
        {
          InstanceTagAttribute: "instanceTagAttribute",
        },
      ),
    ),
  );

export type DeregisterInstanceEventNotificationAttributesResult =
  typeof DeregisterInstanceEventNotificationAttributesResult.Type;

export const DescribeInstanceEventNotificationAttributesResult =
  DeregisterInstanceEventNotificationAttributesResult;

export type DescribeInstanceEventNotificationAttributesResult =
  typeof DescribeInstanceEventNotificationAttributesResult.Type;

export const RegisterInstanceEventNotificationAttributesResult =
  DeregisterInstanceEventNotificationAttributesResult;

export type RegisterInstanceEventNotificationAttributesResult =
  typeof RegisterInstanceEventNotificationAttributesResult.Type;

export const DeregisterTransitGatewayMulticastGroupMembersResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DeregisteredMulticastGroupMembers: optionalKey(
            TransitGatewayMulticastDeregisteredGroupMembers,
          ),
        }),
        {
          DeregisteredMulticastGroupMembers:
            "deregisteredMulticastGroupMembers",
        },
      ),
    ),
  );

export type DeregisterTransitGatewayMulticastGroupMembersResult =
  typeof DeregisterTransitGatewayMulticastGroupMembersResult.Type;

export const DeregisterTransitGatewayMulticastGroupSourcesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DeregisteredMulticastGroupSources: optionalKey(
            TransitGatewayMulticastDeregisteredGroupSources,
          ),
        }),
        {
          DeregisteredMulticastGroupSources:
            "deregisteredMulticastGroupSources",
        },
      ),
    ),
  );

export type DeregisterTransitGatewayMulticastGroupSourcesResult =
  typeof DeregisterTransitGatewayMulticastGroupSourcesResult.Type;

export const DescribeAggregateIdFormatResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          UseLongIdsAggregated: optionalKey(Schema_Boolean),
          Statuses: optionalKey(awsXmlList(Schema_Array(IdFormat), "item")),
        }),
        {
          UseLongIdsAggregated: "useLongIdsAggregated",
          Statuses: "statusSet",
        },
      ),
    ),
);

export type DescribeAggregateIdFormatResult =
  typeof DescribeAggregateIdFormatResult.Type;

export const DescribeIdFormatResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Statuses: optionalKey(awsXmlList(Schema_Array(IdFormat), "item")),
      }),
      {
        Statuses: "statusSet",
      },
    ),
  ),
);

export type DescribeIdFormatResult = typeof DescribeIdFormatResult.Type;

export const DescribeIdentityIdFormatResult = DescribeIdFormatResult;

export type DescribeIdentityIdFormatResult =
  typeof DescribeIdentityIdFormatResult.Type;

export const DescribeCapacityReservationTopologyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          CapacityReservations: optionalKey(
            awsXmlList(Schema_Array(CapacityReservationTopology), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          CapacityReservations: "capacityReservationSet",
        },
      ),
    ),
  );

export type DescribeCapacityReservationTopologyResult =
  typeof DescribeCapacityReservationTopologyResult.Type;

export const DescribeImageUsageReportEntriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          ImageUsageReportEntries: optionalKey(
            awsXmlList(Schema_Array(ImageUsageReportEntry), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          ImageUsageReportEntries: "imageUsageReportEntrySet",
        },
      ),
    ),
  );

export type DescribeImageUsageReportEntriesResult =
  typeof DescribeImageUsageReportEntriesResult.Type;

export const DescribeVpcAttributeResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EnableDnsHostnames: optionalKey(AttributeBooleanValue),
        EnableDnsSupport: optionalKey(AttributeBooleanValue),
        EnableNetworkAddressUsageMetrics: optionalKey(AttributeBooleanValue),
        VpcId: optionalKey(Schema_String),
      }),
      {
        EnableDnsHostnames: "enableDnsHostnames",
        EnableDnsSupport: "enableDnsSupport",
        EnableNetworkAddressUsageMetrics: "enableNetworkAddressUsageMetrics",
        VpcId: "vpcId",
      },
    ),
  ),
);

export type DescribeVpcAttributeResult = typeof DescribeVpcAttributeResult.Type;

export const DescribeInstanceCreditSpecificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceCreditSpecifications: optionalKey(
            awsXmlList(Schema_Array(InstanceCreditSpecification), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceCreditSpecifications: "instanceCreditSpecificationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeInstanceCreditSpecificationsResult =
  typeof DescribeInstanceCreditSpecificationsResult.Type;

export const DescribeInstanceTopologyResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Instances: optionalKey(
            awsXmlList(Schema_Array(InstanceTopology), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Instances: "instanceSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeInstanceTopologyResult =
  typeof DescribeInstanceTopologyResult.Type;

export const DescribeMacHostsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MacHosts: optionalKey(awsXmlList(Schema_Array(MacHost), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        MacHosts: "macHostSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeMacHostsResult = typeof DescribeMacHostsResult.Type;

export const DescribePrefixListsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        PrefixLists: optionalKey(awsXmlList(Schema_Array(PrefixList), "item")),
      }),
      {
        NextToken: "nextToken",
        PrefixLists: "prefixListSet",
      },
    ),
  ),
);

export type DescribePrefixListsResult = typeof DescribePrefixListsResult.Type;

export const DescribeSecurityGroupReferencesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecurityGroupReferenceSet: optionalKey(
            awsXmlList(Schema_Array(SecurityGroupReference), "item"),
          ),
        }),
        {
          SecurityGroupReferenceSet: "securityGroupReferenceSet",
        },
      ),
    ),
  );

export type DescribeSecurityGroupReferencesResult =
  typeof DescribeSecurityGroupReferencesResult.Type;

export const DescribeStoreImageTasksResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          StoreImageTaskResults: optionalKey(
            awsXmlList(Schema_Array(StoreImageTaskResult), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          StoreImageTaskResults: "storeImageTaskResultSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeStoreImageTasksResult =
  typeof DescribeStoreImageTasksResult.Type;

export const DescribeVpcClassicLinkDnsSupportResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
          Vpcs: optionalKey(
            awsXmlList(Schema_Array(ClassicLinkDnsSupport), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          Vpcs: "vpcs",
        },
      ),
    ),
  );

export type DescribeVpcClassicLinkDnsSupportResult =
  typeof DescribeVpcClassicLinkDnsSupportResult.Type;

export const DisableAllowedImagesSettingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AllowedImagesSettingsState: optionalKey(
            AllowedImagesSettingsDisabledState,
          ),
        }),
        {
          AllowedImagesSettingsState: "allowedImagesSettingsState",
        },
      ),
    ),
  );

export type DisableAllowedImagesSettingsResult =
  typeof DisableAllowedImagesSettingsResult.Type;

export const DisableApplicationStatusCheckSuppressionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SuccessfulResults: optionalKey(
            awsXmlList(
              Schema_Array(SuccessfulSuppressionResponseObject),
              "item",
            ),
          ),
          UnsuccessfulResults: optionalKey(
            awsXmlList(
              Schema_Array(UnsuccessfulSuppressionResponseObject),
              "item",
            ),
          ),
        }),
        {
          SuccessfulResults: "successfulResultSet",
          UnsuccessfulResults: "unsuccessfulResultSet",
        },
      ),
    ),
  );

export type DisableApplicationStatusCheckSuppressionResult =
  typeof DisableApplicationStatusCheckSuppressionResult.Type;

export const EnableApplicationStatusCheckSuppressionResult =
  DisableApplicationStatusCheckSuppressionResult;

export type EnableApplicationStatusCheckSuppressionResult =
  typeof EnableApplicationStatusCheckSuppressionResult.Type;

export const DisableCapacityManagerResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityManagerStatus: optionalKey(CapacityManagerStatus),
          OrganizationsAccess: optionalKey(Schema_Boolean),
        }),
        {
          CapacityManagerStatus: "capacityManagerStatus",
          OrganizationsAccess: "organizationsAccess",
        },
      ),
    ),
);

export type DisableCapacityManagerResult =
  typeof DisableCapacityManagerResult.Type;

export const EnableCapacityManagerResult = DisableCapacityManagerResult;

export type EnableCapacityManagerResult =
  typeof EnableCapacityManagerResult.Type;

export const UpdateCapacityManagerOrganizationsAccessResult =
  DisableCapacityManagerResult;

export type UpdateCapacityManagerOrganizationsAccessResult =
  typeof UpdateCapacityManagerOrganizationsAccessResult.Type;

export const DisableFastLaunchResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageId: optionalKey(Schema_String),
        ResourceType: optionalKey(FastLaunchResourceType),
        SnapshotConfiguration: optionalKey(
          FastLaunchSnapshotConfigurationResponse,
        ),
        LaunchTemplate: optionalKey(
          FastLaunchLaunchTemplateSpecificationResponse,
        ),
        MaxParallelLaunches: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        OwnerId: optionalKey(Schema_String),
        State: optionalKey(FastLaunchStateCode),
        StateTransitionReason: optionalKey(Schema_String),
        StateTransitionTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
      {
        ImageId: "imageId",
        ResourceType: "resourceType",
        SnapshotConfiguration: "snapshotConfiguration",
        LaunchTemplate: "launchTemplate",
        MaxParallelLaunches: "maxParallelLaunches",
        OwnerId: "ownerId",
        State: "state",
        StateTransitionReason: "stateTransitionReason",
        StateTransitionTime: "stateTransitionTime",
      },
    ),
  ),
);

export type DisableFastLaunchResult = typeof DisableFastLaunchResult.Type;

export const EnableFastLaunchResult = DisableFastLaunchResult;

export type EnableFastLaunchResult = typeof EnableFastLaunchResult.Type;

export const DisableImageBlockPublicAccessResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ImageBlockPublicAccessState: optionalKey(
            ImageBlockPublicAccessDisabledState,
          ),
        }),
        {
          ImageBlockPublicAccessState: "imageBlockPublicAccessState",
        },
      ),
    ),
  );

export type DisableImageBlockPublicAccessResult =
  typeof DisableImageBlockPublicAccessResult.Type;

export const DisableSnapshotBlockPublicAccessResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(SnapshotBlockPublicAccessState),
        }),
        {
          State: "state",
        },
      ),
    ),
  );

export type DisableSnapshotBlockPublicAccessResult =
  typeof DisableSnapshotBlockPublicAccessResult.Type;

export const EnableSnapshotBlockPublicAccessResult =
  DisableSnapshotBlockPublicAccessResult;

export type EnableSnapshotBlockPublicAccessResult =
  typeof EnableSnapshotBlockPublicAccessResult.Type;

export const EnableAllowedImagesSettingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AllowedImagesSettingsState: optionalKey(
            AllowedImagesSettingsEnabledState,
          ),
        }),
        {
          AllowedImagesSettingsState: "allowedImagesSettingsState",
        },
      ),
    ),
  );

export type EnableAllowedImagesSettingsResult =
  typeof EnableAllowedImagesSettingsResult.Type;

export const EnableImageBlockPublicAccessResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ImageBlockPublicAccessState: optionalKey(
            ImageBlockPublicAccessEnabledState,
          ),
        }),
        {
          ImageBlockPublicAccessState: "imageBlockPublicAccessState",
        },
      ),
    ),
  );

export type EnableImageBlockPublicAccessResult =
  typeof EnableImageBlockPublicAccessResult.Type;

export const ExportImageResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        DiskImageFormat: optionalKey(DiskImageFormat),
        ExportImageTaskId: optionalKey(Schema_String),
        ImageId: optionalKey(Schema_String),
        RoleName: optionalKey(Schema_String),
        Progress: optionalKey(Schema_String),
        S3ExportLocation: optionalKey(ExportTaskS3Location),
        Status: optionalKey(Schema_String),
        StatusMessage: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }),
      {
        Description: "description",
        DiskImageFormat: "diskImageFormat",
        ExportImageTaskId: "exportImageTaskId",
        ImageId: "imageId",
        RoleName: "roleName",
        Progress: "progress",
        S3ExportLocation: "s3ExportLocation",
        Status: "status",
        StatusMessage: "statusMessage",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ExportImageResult = typeof ExportImageResult.Type;

export const GetImageBlockPublicAccessStateResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ImageBlockPublicAccessState: optionalKey(Schema_String),
          ManagedBy: optionalKey(ManagedBy),
        }),
        {
          ImageBlockPublicAccessState: "imageBlockPublicAccessState",
          ManagedBy: "managedBy",
        },
      ),
    ),
  );

export type GetImageBlockPublicAccessStateResult =
  typeof GetImageBlockPublicAccessStateResult.Type;

export const GetSerialConsoleAccessStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SerialConsoleAccessEnabled: optionalKey(Schema_Boolean),
          ManagedBy: optionalKey(ManagedBy),
        }),
        {
          SerialConsoleAccessEnabled: "serialConsoleAccessEnabled",
          ManagedBy: "managedBy",
        },
      ),
    ),
  );

export type GetSerialConsoleAccessStatusResult =
  typeof GetSerialConsoleAccessStatusResult.Type;

export const GetSnapshotBlockPublicAccessStateResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(SnapshotBlockPublicAccessState),
          ManagedBy: optionalKey(ManagedBy),
        }),
        {
          State: "state",
          ManagedBy: "managedBy",
        },
      ),
    ),
  );

export type GetSnapshotBlockPublicAccessStateResult =
  typeof GetSnapshotBlockPublicAccessStateResult.Type;

export const GetAssociatedEnclaveCertificateIamRolesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociatedRoles: optionalKey(
            awsXmlList(Schema_Array(AssociatedRole), "item"),
          ),
        }),
        {
          AssociatedRoles: "associatedRoleSet",
        },
      ),
    ),
  );

export type GetAssociatedEnclaveCertificateIamRolesResult =
  typeof GetAssociatedEnclaveCertificateIamRolesResult.Type;

export const GetAssociatedIpv6PoolCidrsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6CidrAssociations: optionalKey(
            awsXmlList(Schema_Array(Ipv6CidrAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Ipv6CidrAssociations: "ipv6CidrAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetAssociatedIpv6PoolCidrsResult =
  typeof GetAssociatedIpv6PoolCidrsResult.Type;

export const GetAwsOrganizationsFeatureStateResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Feature: optionalKey(AwsOrganizationsFeature),
          State: optionalKey(AwsOrganizationsFeatureStateValue),
        }),
        {
          Feature: "feature",
          State: "state",
        },
      ),
    ),
  );

export type GetAwsOrganizationsFeatureStateResult =
  typeof GetAwsOrganizationsFeatureStateResult.Type;

export const GetCapacityManagerAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityManagerStatus: optionalKey(CapacityManagerStatus),
          OrganizationsAccess: optionalKey(Schema_Boolean),
          DataExportCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          IngestionStatus: optionalKey(IngestionStatus),
          IngestionStatusMessage: optionalKey(Schema_String),
          EarliestDatapointTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          LatestDatapointTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }),
        {
          CapacityManagerStatus: "capacityManagerStatus",
          OrganizationsAccess: "organizationsAccess",
          DataExportCount: "dataExportCount",
          IngestionStatus: "ingestionStatus",
          IngestionStatusMessage: "ingestionStatusMessage",
          EarliestDatapointTimestamp: "earliestDatapointTimestamp",
          LatestDatapointTimestamp: "latestDatapointTimestamp",
        },
      ),
    ),
  );

export type GetCapacityManagerAttributesResult =
  typeof GetCapacityManagerAttributesResult.Type;

export const GetClientVpnEndpointAuthorizationPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientVpnEndpointId: optionalKey(Schema_String),
          PolicyDocument: optionalKey(Schema_String),
          Description: optionalKey(Schema_String),
          ShadowMode: optionalKey(ClientVpnAuthorizationPolicyShadowMode),
          Status: optionalKey(ClientVpnAuthorizationPolicyStatus),
        }),
        {
          ClientVpnEndpointId: "clientVpnEndpointId",
          PolicyDocument: "policyDocument",
          Description: "description",
          ShadowMode: "shadowMode",
          Status: "status",
        },
      ),
    ),
  );

export type GetClientVpnEndpointAuthorizationPolicyResult =
  typeof GetClientVpnEndpointAuthorizationPolicyResult.Type;

export const GetCoipPoolUsageResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CoipPoolId: optionalKey(Schema_String),
        CoipAddressUsages: optionalKey(
          awsXmlList(Schema_Array(CoipAddressUsage), "item"),
        ),
        LocalGatewayRouteTableId: optionalKey(Schema_String),
        NextToken: optionalKey(Schema_String),
      }),
      {
        CoipPoolId: "coipPoolId",
        CoipAddressUsages: "coipAddressUsageSet",
        LocalGatewayRouteTableId: "localGatewayRouteTableId",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type GetCoipPoolUsageResult = typeof GetCoipPoolUsageResult.Type;

export const GetEnabledIpamPolicyResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamPolicyEnabled: optionalKey(Schema_Boolean),
        IpamPolicyId: optionalKey(Schema_String),
        ManagedBy: optionalKey(IpamPolicyManagedBy),
      }),
      {
        IpamPolicyEnabled: "ipamPolicyEnabled",
        IpamPolicyId: "ipamPolicyId",
        ManagedBy: "managedBy",
      },
    ),
  ),
);

export type GetEnabledIpamPolicyResult = typeof GetEnabledIpamPolicyResult.Type;

export const GetGroupsForCapacityReservationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          CapacityReservationGroups: optionalKey(
            awsXmlList(Schema_Array(CapacityReservationGroup), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          CapacityReservationGroups: "capacityReservationGroupSet",
        },
      ),
    ),
  );

export type GetGroupsForCapacityReservationResult =
  typeof GetGroupsForCapacityReservationResult.Type;

export const GetImageAncestryResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageAncestryEntries: optionalKey(
          awsXmlList(Schema_Array(ImageAncestryEntry), "item"),
        ),
      }),
      {
        ImageAncestryEntries: "imageAncestryEntrySet",
      },
    ),
  ),
);

export type GetImageAncestryResult = typeof GetImageAncestryResult.Type;

export const GetInstanceTpmEkPubResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        KeyType: optionalKey(EkPubKeyType),
        KeyFormat: optionalKey(EkPubKeyFormat),
        KeyValue: optionalKey(Schema_String.annotate({ format: "password" })),
      }),
      {
        InstanceId: "instanceId",
        KeyType: "keyType",
        KeyFormat: "keyFormat",
        KeyValue: "keyValue",
      },
    ),
  ),
);

export type GetInstanceTpmEkPubResult = typeof GetInstanceTpmEkPubResult.Type;

export const GetInstanceTypesFromInstanceRequirementsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceTypes: optionalKey(
            awsXmlList(
              Schema_Array(InstanceTypeInfoFromInstanceRequirements),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceTypes: "instanceTypeSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetInstanceTypesFromInstanceRequirementsResult =
  typeof GetInstanceTypesFromInstanceRequirementsResult.Type;

export const GetIpamInternetRegistryAssociationAsnsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          IpamInternetRegistryAssociationAsns: optionalKey(
            awsXmlList(
              Schema_Array(IpamInternetRegistryAssociationAsn),
              "item",
            ),
          ),
        }),
        {
          NextToken: "nextToken",
          IpamInternetRegistryAssociationAsns:
            "ipamInternetRegistryAssociationAsnSet",
        },
      ),
    ),
  );

export type GetIpamInternetRegistryAssociationAsnsResult =
  typeof GetIpamInternetRegistryAssociationAsnsResult.Type;

export const GetIpamInternetRegistryAssociationCidrsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          IpamInternetRegistryAssociationCidrs: optionalKey(
            awsXmlList(
              Schema_Array(IpamInternetRegistryAssociationCidr),
              "item",
            ),
          ),
        }),
        {
          NextToken: "nextToken",
          IpamInternetRegistryAssociationCidrs:
            "ipamInternetRegistryAssociationCidrSet",
        },
      ),
    ),
  );

export type GetIpamInternetRegistryAssociationCidrsResult =
  typeof GetIpamInternetRegistryAssociationCidrsResult.Type;

export const GetIpamPolicyOrganizationTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          OrganizationTargets: optionalKey(
            awsXmlList(Schema_Array(IpamPolicyOrganizationTarget), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          OrganizationTargets: "organizationTargetSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamPolicyOrganizationTargetsResult =
  typeof GetIpamPolicyOrganizationTargetsResult.Type;

export const GetIpamPrefixListResolverVersionEntriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Entries: optionalKey(
            awsXmlList(
              Schema_Array(IpamPrefixListResolverVersionEntry),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Entries: "entrySet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamPrefixListResolverVersionEntriesResult =
  typeof GetIpamPrefixListResolverVersionEntriesResult.Type;

export const GetIpamPrefixListResolverVersionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPrefixListResolverVersions: optionalKey(
            awsXmlList(Schema_Array(IpamPrefixListResolverVersion), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamPrefixListResolverVersions: "ipamPrefixListResolverVersionSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamPrefixListResolverVersionsResult =
  typeof GetIpamPrefixListResolverVersionsResult.Type;

export const GetIpamRouteOriginAuthorizationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamRouteOriginAuthorizations: optionalKey(
            awsXmlList(Schema_Array(IpamRouteOriginAuthorizationInfo), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamRouteOriginAuthorizations: "ipamRouteOriginAuthorizationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamRouteOriginAuthorizationsResult =
  typeof GetIpamRouteOriginAuthorizationsResult.Type;

export const GetManagedPrefixListAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PrefixListAssociations: optionalKey(
            awsXmlList(Schema_Array(PrefixListAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          PrefixListAssociations: "prefixListAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetManagedPrefixListAssociationsResult =
  typeof GetManagedPrefixListAssociationsResult.Type;

export const GetManagedPrefixListEntriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Entries: optionalKey(
            awsXmlList(Schema_Array(PrefixListEntry), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Entries: "entrySet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetManagedPrefixListEntriesResult =
  typeof GetManagedPrefixListEntriesResult.Type;

export const GetSpotPlacementScoresResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SpotPlacementScores: optionalKey(
            awsXmlList(Schema_Array(SpotPlacementScore), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SpotPlacementScores: "spotPlacementScoreSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type GetSpotPlacementScoresResult =
  typeof GetSpotPlacementScoresResult.Type;

export const GetVerifiedAccessEndpointTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessEndpointTargets: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessEndpointTarget), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VerifiedAccessEndpointTargets: "verifiedAccessEndpointTargetSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetVerifiedAccessEndpointTargetsResult =
  typeof GetVerifiedAccessEndpointTargetsResult.Type;

export const GetVpcResourcesBlockingEncryptionEnforcementResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NonCompliantResources: optionalKey(
            awsXmlList(Schema_Array(VpcEncryptionNonCompliantResource), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NonCompliantResources: "nonCompliantResourceSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetVpcResourcesBlockingEncryptionEnforcementResult =
  typeof GetVpcResourcesBlockingEncryptionEnforcementResult.Type;

export const GetVpnConnectionDeviceTypesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpnConnectionDeviceTypes: optionalKey(
            awsXmlList(Schema_Array(VpnConnectionDeviceType), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VpnConnectionDeviceTypes: "vpnConnectionDeviceTypeSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetVpnConnectionDeviceTypesResult =
  typeof GetVpnConnectionDeviceTypesResult.Type;

export const GetVpnTunnelReplacementStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpnConnectionId: optionalKey(Schema_String),
          TransitGatewayId: optionalKey(Schema_String),
          CustomerGatewayId: optionalKey(Schema_String),
          VpnGatewayId: optionalKey(Schema_String),
          VpnTunnelOutsideIpAddress: optionalKey(Schema_String),
          MaintenanceDetails: optionalKey(MaintenanceDetails),
        }),
        {
          VpnConnectionId: "vpnConnectionId",
          TransitGatewayId: "transitGatewayId",
          CustomerGatewayId: "customerGatewayId",
          VpnGatewayId: "vpnGatewayId",
          VpnTunnelOutsideIpAddress: "vpnTunnelOutsideIpAddress",
          MaintenanceDetails: "maintenanceDetails",
        },
      ),
    ),
  );

export type GetVpnTunnelReplacementStatusResult =
  typeof GetVpnTunnelReplacementStatusResult.Type;

export const ListImagesInRecycleBinResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Images: optionalKey(
            awsXmlList(Schema_Array(ImageRecycleBinInfo), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Images: "imageSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type ListImagesInRecycleBinResult =
  typeof ListImagesInRecycleBinResult.Type;

export const ListSnapshotsInRecycleBinResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Snapshots: optionalKey(
            awsXmlList(Schema_Array(SnapshotRecycleBinInfo), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Snapshots: "snapshotSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type ListSnapshotsInRecycleBinResult =
  typeof ListSnapshotsInRecycleBinResult.Type;

export const LockSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SnapshotId: optionalKey(Schema_String),
        LockState: optionalKey(LockState),
        LockDuration: optionalKey(Schema_Number.check(Schema_isFinite())),
        CoolOffPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
        CoolOffPeriodExpiresOn: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LockCreatedOn: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LockExpiresOn: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LockDurationStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
      {
        SnapshotId: "snapshotId",
        LockState: "lockState",
        LockDuration: "lockDuration",
        CoolOffPeriod: "coolOffPeriod",
        CoolOffPeriodExpiresOn: "coolOffPeriodExpiresOn",
        LockCreatedOn: "lockCreatedOn",
        LockExpiresOn: "lockExpiresOn",
        LockDurationStartTime: "lockDurationStartTime",
      },
    ),
  ),
);

export type LockSnapshotResult = typeof LockSnapshotResult.Type;

export const ModifyCapacityReservationResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Return: optionalKey(Schema_Boolean),
          AdjustmentStatus: optionalKey(CapacityReservationAdjustmentStatus),
          AdjustmentDetails: optionalKey(CapacityReservationAdjustmentDetails),
        }),
        {
          Return: "return",
          AdjustmentStatus: "adjustmentStatus",
          AdjustmentDetails: "adjustmentDetails",
        },
      ),
    ),
);

export type ModifyCapacityReservationResult =
  typeof ModifyCapacityReservationResult.Type;

export const ModifyInstanceCpuOptionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          CoreCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          ThreadsPerCore: optionalKey(Schema_Number.check(Schema_isFinite())),
          NestedVirtualization: optionalKey(NestedVirtualizationSpecification),
        }),
        {
          InstanceId: "instanceId",
          CoreCount: "coreCount",
          ThreadsPerCore: "threadsPerCore",
          NestedVirtualization: "nestedVirtualization",
        },
      ),
    ),
);

export type ModifyInstanceCpuOptionsResult =
  typeof ModifyInstanceCpuOptionsResult.Type;

export const ModifyInstanceMaintenanceOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          AutoRecovery: optionalKey(InstanceAutoRecoveryState),
          RebootMigration: optionalKey(InstanceRebootMigrationState),
        }),
        {
          InstanceId: "instanceId",
          AutoRecovery: "autoRecovery",
          RebootMigration: "rebootMigration",
        },
      ),
    ),
  );

export type ModifyInstanceMaintenanceOptionsResult =
  typeof ModifyInstanceMaintenanceOptionsResult.Type;

export const ModifyInstanceNetworkPerformanceResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          BandwidthWeighting: optionalKey(InstanceBandwidthWeighting),
        }),
        {
          InstanceId: "instanceId",
          BandwidthWeighting: "bandwidthWeighting",
        },
      ),
    ),
  );

export type ModifyInstanceNetworkPerformanceResult =
  typeof ModifyInstanceNetworkPerformanceResult.Type;

export const ModifyVerifiedAccessEndpointPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PolicyEnabled: optionalKey(Schema_Boolean),
          PolicyDocument: optionalKey(Schema_String),
          SseSpecification: optionalKey(VerifiedAccessSseSpecificationResponse),
        }),
        {
          PolicyEnabled: "policyEnabled",
          PolicyDocument: "policyDocument",
          SseSpecification: "sseSpecification",
        },
      ),
    ),
  );

export type ModifyVerifiedAccessEndpointPolicyResult =
  typeof ModifyVerifiedAccessEndpointPolicyResult.Type;

export const ModifyVerifiedAccessGroupPolicyResult =
  ModifyVerifiedAccessEndpointPolicyResult;

export type ModifyVerifiedAccessGroupPolicyResult =
  typeof ModifyVerifiedAccessGroupPolicyResult.Type;

export const MoveAddressToVpcResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationId: optionalKey(Schema_String),
        Status: optionalKey(Status),
      }),
      {
        AllocationId: "allocationId",
        Status: "status",
      },
    ),
  ),
);

export type MoveAddressToVpcResult = typeof MoveAddressToVpcResult.Type;

export const RestoreAddressToClassicResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PublicIp: optionalKey(Schema_String),
          Status: optionalKey(Status),
        }),
        {
          PublicIp: "publicIp",
          Status: "status",
        },
      ),
    ),
);

export type RestoreAddressToClassicResult =
  typeof RestoreAddressToClassicResult.Type;

export const ProvisionPublicIpv4PoolCidrResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PoolId: optionalKey(Schema_String),
          PoolAddressRange: optionalKey(PublicIpv4PoolRange),
        }),
        {
          PoolId: "poolId",
          PoolAddressRange: "poolAddressRange",
        },
      ),
    ),
  );

export type ProvisionPublicIpv4PoolCidrResult =
  typeof ProvisionPublicIpv4PoolCidrResult.Type;

export const RegisterTransitGatewayMulticastGroupMembersResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RegisteredMulticastGroupMembers: optionalKey(
            TransitGatewayMulticastRegisteredGroupMembers,
          ),
        }),
        {
          RegisteredMulticastGroupMembers: "registeredMulticastGroupMembers",
        },
      ),
    ),
  );

export type RegisterTransitGatewayMulticastGroupMembersResult =
  typeof RegisterTransitGatewayMulticastGroupMembersResult.Type;

export const RegisterTransitGatewayMulticastGroupSourcesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RegisteredMulticastGroupSources: optionalKey(
            TransitGatewayMulticastRegisteredGroupSources,
          ),
        }),
        {
          RegisteredMulticastGroupSources: "registeredMulticastGroupSources",
        },
      ),
    ),
  );

export type RegisterTransitGatewayMulticastGroupSourcesResult =
  typeof RegisterTransitGatewayMulticastGroupSourcesResult.Type;

export const DescribeSecurityGroupVpcAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecurityGroupVpcAssociations: optionalKey(
            awsXmlList(Schema_Array(SecurityGroupVpcAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecurityGroupVpcAssociations: "securityGroupVpcAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSecurityGroupVpcAssociationsResult =
  typeof DescribeSecurityGroupVpcAssociationsResult.Type;

export const CreateCoipPoolResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CoipPool: optionalKey(CoipPool),
      }),
      {
        CoipPool: "coipPool",
      },
    ),
  ),
);

export type CreateCoipPoolResult = typeof CreateCoipPoolResult.Type;

export const DeleteCoipPoolResult = CreateCoipPoolResult;

export type DeleteCoipPoolResult = typeof DeleteCoipPoolResult.Type;

export const DescribeCoipPoolsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CoipPools: optionalKey(awsXmlList(Schema_Array(CoipPool), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        CoipPools: "coipPoolSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeCoipPoolsResult = typeof DescribeCoipPoolsResult.Type;

export const CreateCustomerGatewayResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CustomerGateway: optionalKey(CustomerGateway),
        }),
        {
          CustomerGateway: "customerGateway",
        },
      ),
    ),
);

export type CreateCustomerGatewayResult =
  typeof CreateCustomerGatewayResult.Type;

export const DescribeCustomerGatewaysResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CustomerGateways: optionalKey(
            awsXmlList(Schema_Array(CustomerGateway), "item"),
          ),
        }),
        {
          CustomerGateways: "customerGatewaySet",
        },
      ),
    ),
);

export type DescribeCustomerGatewaysResult =
  typeof DescribeCustomerGatewaysResult.Type;

export const CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociation: optionalKey(
            LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
          ),
        }),
        {
          LocalGatewayRouteTableVirtualInterfaceGroupAssociation:
            "localGatewayRouteTableVirtualInterfaceGroupAssociation",
        },
      ),
    ),
  );

export type CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult =
  typeof CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult.Type;

export const DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult =
  CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult;

export type DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult =
  typeof DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult.Type;

export const DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociations: optionalKey(
            awsXmlList(
              Schema_Array(
                LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
              ),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LocalGatewayRouteTableVirtualInterfaceGroupAssociations:
            "localGatewayRouteTableVirtualInterfaceGroupAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult =
  typeof DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult.Type;

export const CreateLocalGatewayRouteTableVpcAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTableVpcAssociation: optionalKey(
            LocalGatewayRouteTableVpcAssociation,
          ),
        }),
        {
          LocalGatewayRouteTableVpcAssociation:
            "localGatewayRouteTableVpcAssociation",
        },
      ),
    ),
  );

export type CreateLocalGatewayRouteTableVpcAssociationResult =
  typeof CreateLocalGatewayRouteTableVpcAssociationResult.Type;

export const DeleteLocalGatewayRouteTableVpcAssociationResult =
  CreateLocalGatewayRouteTableVpcAssociationResult;

export type DeleteLocalGatewayRouteTableVpcAssociationResult =
  typeof DeleteLocalGatewayRouteTableVpcAssociationResult.Type;

export const DescribeLocalGatewayRouteTableVpcAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTableVpcAssociations: optionalKey(
            awsXmlList(
              Schema_Array(LocalGatewayRouteTableVpcAssociation),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LocalGatewayRouteTableVpcAssociations:
            "localGatewayRouteTableVpcAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeLocalGatewayRouteTableVpcAssociationsResult =
  typeof DescribeLocalGatewayRouteTableVpcAssociationsResult.Type;

export const CreateMetricCategoryResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MetricCategory: optionalKey(MetricCategory),
      }),
      {
        MetricCategory: "metricCategory",
      },
    ),
  ),
);

export type CreateMetricCategoryResult = typeof CreateMetricCategoryResult.Type;

export const DescribeMetricCategoriesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MetricCategories: optionalKey(
            awsXmlList(Schema_Array(MetricCategory), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          MetricCategories: "metricCategorySet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeMetricCategoriesResult =
  typeof DescribeMetricCategoriesResult.Type;

export const ModifyMetricCategoryResult = CreateMetricCategoryResult;

export type ModifyMetricCategoryResult = typeof ModifyMetricCategoryResult.Type;

export const DescribeNetworkInsightsAccessScopesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopes: optionalKey(
            awsXmlList(Schema_Array(NetworkInsightsAccessScope), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsAccessScopes: "networkInsightsAccessScopeSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeNetworkInsightsAccessScopesResult =
  typeof DescribeNetworkInsightsAccessScopesResult.Type;

export const CreateTrafficMirrorSessionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorSession: optionalKey(TrafficMirrorSession),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorSession: "trafficMirrorSession",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateTrafficMirrorSessionResult =
  typeof CreateTrafficMirrorSessionResult.Type;

export const DescribeTrafficMirrorSessionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorSessions: optionalKey(
            awsXmlList(Schema_Array(TrafficMirrorSession), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorSessions: "trafficMirrorSessionSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTrafficMirrorSessionsResult =
  typeof DescribeTrafficMirrorSessionsResult.Type;

export const ModifyTrafficMirrorSessionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorSession: optionalKey(TrafficMirrorSession),
        }),
        {
          TrafficMirrorSession: "trafficMirrorSession",
        },
      ),
    ),
  );

export type ModifyTrafficMirrorSessionResult =
  typeof ModifyTrafficMirrorSessionResult.Type;

export const CreateVpnConcentratorResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpnConcentrator: optionalKey(VpnConcentrator),
        }),
        {
          VpnConcentrator: "vpnConcentrator",
        },
      ),
    ),
);

export type CreateVpnConcentratorResult =
  typeof CreateVpnConcentratorResult.Type;

export const DescribeVpnConcentratorsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpnConcentrators: optionalKey(
            awsXmlList(Schema_Array(VpnConcentrator), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VpnConcentrators: "vpnConcentratorSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeVpnConcentratorsResult =
  typeof DescribeVpnConcentratorsResult.Type;

export const DescribeLocalGatewaysResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGateways: optionalKey(
            awsXmlList(Schema_Array(LocalGateway), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LocalGateways: "localGatewaySet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeLocalGatewaysResult =
  typeof DescribeLocalGatewaysResult.Type;

export const DescribeOutpostLagsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OutpostLags: optionalKey(awsXmlList(Schema_Array(OutpostLag), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        OutpostLags: "outpostLagSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeOutpostLagsResult = typeof DescribeOutpostLagsResult.Type;

export const DescribeVpcClassicLinkResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Vpcs: optionalKey(awsXmlList(Schema_Array(VpcClassicLink), "item")),
        }),
        {
          Vpcs: "vpcSet",
        },
      ),
    ),
);

export type DescribeVpcClassicLinkResult =
  typeof DescribeVpcClassicLinkResult.Type;

export const GetSecurityGroupsForVpcResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          SecurityGroupForVpcs: optionalKey(
            awsXmlList(Schema_Array(SecurityGroupForVpc), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          SecurityGroupForVpcs: "securityGroupForVpcSet",
        },
      ),
    ),
);

export type GetSecurityGroupsForVpcResult =
  typeof GetSecurityGroupsForVpcResult.Type;

export const CreateSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Snapshots: optionalKey(awsXmlList(Schema_Array(SnapshotInfo), "item")),
      }),
      {
        Snapshots: "snapshotSet",
      },
    ),
  ),
);

export type CreateSnapshotsResult = typeof CreateSnapshotsResult.Type;

export const DescribeSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Snapshots: optionalKey(awsXmlList(Schema_Array(Snapshot), "item")),
      }),
      {
        NextToken: "nextToken",
        Snapshots: "snapshotSet",
      },
    ),
  ),
);

export type DescribeSnapshotsResult = typeof DescribeSnapshotsResult.Type;

export const DeleteLaunchTemplateResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplate: optionalKey(LaunchTemplate),
      }),
      {
        LaunchTemplate: "launchTemplate",
      },
    ),
  ),
);

export type DeleteLaunchTemplateResult = typeof DeleteLaunchTemplateResult.Type;

export const DescribeLaunchTemplatesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplates: optionalKey(
            awsXmlList(Schema_Array(LaunchTemplate), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LaunchTemplates: "launchTemplates",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeLaunchTemplatesResult =
  typeof DescribeLaunchTemplatesResult.Type;

export const ModifyLaunchTemplateResult = DeleteLaunchTemplateResult;

export type ModifyLaunchTemplateResult = typeof ModifyLaunchTemplateResult.Type;

export const DescribePrincipalIdFormatResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Principals: optionalKey(
            awsXmlList(Schema_Array(PrincipalIdFormat), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Principals: "principalSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribePrincipalIdFormatResult =
  typeof DescribePrincipalIdFormatResult.Type;

export const DescribeClassicLinkInstancesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Instances: optionalKey(
            awsXmlList(Schema_Array(ClassicLinkInstance), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Instances: "instancesSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeClassicLinkInstancesResult =
  typeof DescribeClassicLinkInstancesResult.Type;

export const DescribeFastLaunchImagesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FastLaunchImages: optionalKey(
            awsXmlList(
              Schema_Array(DescribeFastLaunchImagesSuccessItem),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          FastLaunchImages: "fastLaunchImageSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeFastLaunchImagesResult =
  typeof DescribeFastLaunchImagesResult.Type;

export const DescribeExportImageTasksResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ExportImageTasks: optionalKey(
            awsXmlList(Schema_Array(ExportImageTask), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ExportImageTasks: "exportImageTaskSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeExportImageTasksResult =
  typeof DescribeExportImageTasksResult.Type;

export const GetCapacityManagerSupportabilityScoresResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AggregateScore: optionalKey(SupportabilityScore),
          CapacityManagerSupportabilityScores: optionalKey(
            awsXmlList(
              Schema_Array(CapacityManagerSupportabilityScore),
              "item",
            ),
          ),
        }),
        {
          AggregateScore: "aggregateScore",
          CapacityManagerSupportabilityScores:
            "capacityManagerSupportabilityScoreSet",
        },
      ),
    ),
  );

export type GetCapacityManagerSupportabilityScoresResult =
  typeof GetCapacityManagerSupportabilityScoresResult.Type;

export const DescribeLockedSnapshotsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Snapshots: optionalKey(
            awsXmlList(Schema_Array(LockedSnapshotsInfo), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Snapshots: "snapshotSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeLockedSnapshotsResult =
  typeof DescribeLockedSnapshotsResult.Type;

export const CreateVerifiedAccessGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessGroup: optionalKey(VerifiedAccessGroup),
        }),
        {
          VerifiedAccessGroup: "verifiedAccessGroup",
        },
      ),
    ),
);

export type CreateVerifiedAccessGroupResult =
  typeof CreateVerifiedAccessGroupResult.Type;

export const DeleteVerifiedAccessGroupResult = CreateVerifiedAccessGroupResult;

export type DeleteVerifiedAccessGroupResult =
  typeof DeleteVerifiedAccessGroupResult.Type;

export const DescribeVerifiedAccessGroupsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessGroups: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessGroup), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VerifiedAccessGroups: "verifiedAccessGroupSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVerifiedAccessGroupsResult =
  typeof DescribeVerifiedAccessGroupsResult.Type;

export const ModifyVerifiedAccessGroupResult = CreateVerifiedAccessGroupResult;

export type ModifyVerifiedAccessGroupResult =
  typeof ModifyVerifiedAccessGroupResult.Type;

export const DescribePublicIpv4PoolsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PublicIpv4Pools: optionalKey(
            awsXmlList(Schema_Array(PublicIpv4Pool), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          PublicIpv4Pools: "publicIpv4PoolSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribePublicIpv4PoolsResult =
  typeof DescribePublicIpv4PoolsResult.Type;

export const AcceptAddressTransferResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AddressTransfer: optionalKey(AddressTransfer),
        }),
        {
          AddressTransfer: "addressTransfer",
        },
      ),
    ),
);

export type AcceptAddressTransferResult =
  typeof AcceptAddressTransferResult.Type;

export const DescribeAddressTransfersResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AddressTransfers: optionalKey(
            awsXmlList(Schema_Array(AddressTransfer), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          AddressTransfers: "addressTransferSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeAddressTransfersResult =
  typeof DescribeAddressTransfersResult.Type;

export const DisableAddressTransferResult = AcceptAddressTransferResult;

export type DisableAddressTransferResult =
  typeof DisableAddressTransferResult.Type;

export const EnableAddressTransferResult = AcceptAddressTransferResult;

export type EnableAddressTransferResult =
  typeof EnableAddressTransferResult.Type;

export const AcceptTransitGatewayClientVpnAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayClientVpnAttachment: optionalKey(
            TransitGatewayClientVpnAttachment,
          ),
        }),
        {
          TransitGatewayClientVpnAttachment:
            "transitGatewayClientVpnAttachment",
        },
      ),
    ),
  );

export type AcceptTransitGatewayClientVpnAttachmentResult =
  typeof AcceptTransitGatewayClientVpnAttachmentResult.Type;

export const DeleteTransitGatewayClientVpnAttachmentResult =
  AcceptTransitGatewayClientVpnAttachmentResult;

export type DeleteTransitGatewayClientVpnAttachmentResult =
  typeof DeleteTransitGatewayClientVpnAttachmentResult.Type;

export const RejectTransitGatewayClientVpnAttachmentResult =
  AcceptTransitGatewayClientVpnAttachmentResult;

export type RejectTransitGatewayClientVpnAttachmentResult =
  typeof RejectTransitGatewayClientVpnAttachmentResult.Type;

export const CreateTransitGatewayNetworkFunctionAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayNetworkFunctionAttachment: optionalKey(
            TransitGatewayNetworkFunctionAttachment,
          ),
        }),
        {
          TransitGatewayNetworkFunctionAttachment:
            "transitGatewayNetworkFunctionAttachment",
        },
      ),
    ),
  );

export type CreateTransitGatewayNetworkFunctionAttachmentResult =
  typeof CreateTransitGatewayNetworkFunctionAttachmentResult.Type;

export const DeleteTransitGatewayNetworkFunctionAttachmentResult =
  CreateTransitGatewayNetworkFunctionAttachmentResult;

export type DeleteTransitGatewayNetworkFunctionAttachmentResult =
  typeof DeleteTransitGatewayNetworkFunctionAttachmentResult.Type;

export const DescribeTransitGatewayNetworkFunctionAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayNetworkFunctionAttachments: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayNetworkFunctionAttachment),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayNetworkFunctionAttachments:
            "transitGatewayNetworkFunctionAttachmentSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayNetworkFunctionAttachmentsResult =
  typeof DescribeTransitGatewayNetworkFunctionAttachmentsResult.Type;

export const ModifyTransitGatewayNetworkFunctionAttachmentResult =
  CreateTransitGatewayNetworkFunctionAttachmentResult;

export type ModifyTransitGatewayNetworkFunctionAttachmentResult =
  typeof ModifyTransitGatewayNetworkFunctionAttachmentResult.Type;

export const AcceptVpcEndpointConnectionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Unsuccessful: optionalKey(
            awsXmlList(Schema_Array(UnsuccessfulItem), "item"),
          ),
        }),
        {
          Unsuccessful: "unsuccessful",
        },
      ),
    ),
  );

export type AcceptVpcEndpointConnectionsResult =
  typeof AcceptVpcEndpointConnectionsResult.Type;

export const CreateFlowLogsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientToken: optionalKey(Schema_String),
        FlowLogIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Unsuccessful: optionalKey(
          awsXmlList(Schema_Array(UnsuccessfulItem), "item"),
        ),
      }),
      {
        ClientToken: "clientToken",
        FlowLogIds: "flowLogIdSet",
        Unsuccessful: "unsuccessful",
      },
    ),
  ),
);

export type CreateFlowLogsResult = typeof CreateFlowLogsResult.Type;

export const DeleteFlowLogsResult = AcceptVpcEndpointConnectionsResult;

export type DeleteFlowLogsResult = typeof DeleteFlowLogsResult.Type;

export const DeleteVpcEndpointConnectionNotificationsResult =
  AcceptVpcEndpointConnectionsResult;

export type DeleteVpcEndpointConnectionNotificationsResult =
  typeof DeleteVpcEndpointConnectionNotificationsResult.Type;

export const DeleteVpcEndpointServiceConfigurationsResult =
  AcceptVpcEndpointConnectionsResult;

export type DeleteVpcEndpointServiceConfigurationsResult =
  typeof DeleteVpcEndpointServiceConfigurationsResult.Type;

export const DeleteVpcEndpointsResult = AcceptVpcEndpointConnectionsResult;

export type DeleteVpcEndpointsResult = typeof DeleteVpcEndpointsResult.Type;

export const ModifyHostsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Successful: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Unsuccessful: optionalKey(
          awsXmlList(Schema_Array(UnsuccessfulItem), "item"),
        ),
      }),
      {
        Successful: "successful",
        Unsuccessful: "unsuccessful",
      },
    ),
  ),
);

export type ModifyHostsResult = typeof ModifyHostsResult.Type;

export const RejectVpcEndpointConnectionsResult =
  AcceptVpcEndpointConnectionsResult;

export type RejectVpcEndpointConnectionsResult =
  typeof RejectVpcEndpointConnectionsResult.Type;

export const ReleaseHostsResult = ModifyHostsResult;

export type ReleaseHostsResult = typeof ReleaseHostsResult.Type;

export const AllocateIpamPoolCidrResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamPoolAllocation: optionalKey(IpamPoolAllocation),
      }),
      {
        IpamPoolAllocation: "ipamPoolAllocation",
      },
    ),
  ),
);

export type AllocateIpamPoolCidrResult = typeof AllocateIpamPoolCidrResult.Type;

export const DescribeIpamPoolAllocationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPoolAllocations: optionalKey(
            awsXmlList(Schema_Array(IpamPoolAllocation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamPoolAllocations: "ipamPoolAllocationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeIpamPoolAllocationsResult =
  typeof DescribeIpamPoolAllocationsResult.Type;

export const GetIpamPoolAllocationsResult = DescribeIpamPoolAllocationsResult;

export type GetIpamPoolAllocationsResult =
  typeof GetIpamPoolAllocationsResult.Type;

export const ModifyIpamPoolAllocationResult = AllocateIpamPoolCidrResult;

export type ModifyIpamPoolAllocationResult =
  typeof ModifyIpamPoolAllocationResult.Type;

export const AssignPrivateNatGatewayAddressResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NatGatewayId: optionalKey(Schema_String),
          NatGatewayAddresses: optionalKey(
            awsXmlList(Schema_Array(NatGatewayAddress), "item"),
          ),
        }),
        {
          NatGatewayId: "natGatewayId",
          NatGatewayAddresses: "natGatewayAddressSet",
        },
      ),
    ),
  );

export type AssignPrivateNatGatewayAddressResult =
  typeof AssignPrivateNatGatewayAddressResult.Type;

export const AssociateNatGatewayAddressResult =
  AssignPrivateNatGatewayAddressResult;

export type AssociateNatGatewayAddressResult =
  typeof AssociateNatGatewayAddressResult.Type;

export const DisassociateNatGatewayAddressResult =
  AssignPrivateNatGatewayAddressResult;

export type DisassociateNatGatewayAddressResult =
  typeof DisassociateNatGatewayAddressResult.Type;

export const UnassignPrivateNatGatewayAddressResult =
  AssignPrivateNatGatewayAddressResult;

export type UnassignPrivateNatGatewayAddressResult =
  typeof UnassignPrivateNatGatewayAddressResult.Type;

export const AssociateClientVpnTargetNetworkResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociationId: optionalKey(Schema_String),
          Status: optionalKey(AssociationStatus),
        }),
        {
          AssociationId: "associationId",
          Status: "status",
        },
      ),
    ),
  );

export type AssociateClientVpnTargetNetworkResult =
  typeof AssociateClientVpnTargetNetworkResult.Type;

export const DisassociateClientVpnTargetNetworkResult =
  AssociateClientVpnTargetNetworkResult;

export type DisassociateClientVpnTargetNetworkResult =
  typeof DisassociateClientVpnTargetNetworkResult.Type;

export const AssociateIamInstanceProfileResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IamInstanceProfileAssociation: optionalKey(
            IamInstanceProfileAssociation,
          ),
        }),
        {
          IamInstanceProfileAssociation: "iamInstanceProfileAssociation",
        },
      ),
    ),
  );

export type AssociateIamInstanceProfileResult =
  typeof AssociateIamInstanceProfileResult.Type;

export const DescribeIamInstanceProfileAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IamInstanceProfileAssociations: optionalKey(
            awsXmlList(Schema_Array(IamInstanceProfileAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IamInstanceProfileAssociations: "iamInstanceProfileAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeIamInstanceProfileAssociationsResult =
  typeof DescribeIamInstanceProfileAssociationsResult.Type;

export const DisassociateIamInstanceProfileResult =
  AssociateIamInstanceProfileResult;

export type DisassociateIamInstanceProfileResult =
  typeof DisassociateIamInstanceProfileResult.Type;

export const ReplaceIamInstanceProfileAssociationResult =
  AssociateIamInstanceProfileResult;

export type ReplaceIamInstanceProfileAssociationResult =
  typeof ReplaceIamInstanceProfileAssociationResult.Type;

export const DeleteInstanceEventWindowResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceEventWindowState: optionalKey(InstanceEventWindowStateChange),
        }),
        {
          InstanceEventWindowState: "instanceEventWindowState",
        },
      ),
    ),
);

export type DeleteInstanceEventWindowResult =
  typeof DeleteInstanceEventWindowResult.Type;

export const AssociateIpamByoasnResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AsnAssociation: optionalKey(AsnAssociation),
      }),
      {
        AsnAssociation: "asnAssociation",
      },
    ),
  ),
);

export type AssociateIpamByoasnResult = typeof AssociateIpamByoasnResult.Type;

export const DisassociateIpamByoasnResult = AssociateIpamByoasnResult;

export type DisassociateIpamByoasnResult =
  typeof DisassociateIpamByoasnResult.Type;

export const AssociateIpamResourceDiscoveryResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamResourceDiscoveryAssociation: optionalKey(
            IpamResourceDiscoveryAssociation,
          ),
        }),
        {
          IpamResourceDiscoveryAssociation: "ipamResourceDiscoveryAssociation",
        },
      ),
    ),
  );

export type AssociateIpamResourceDiscoveryResult =
  typeof AssociateIpamResourceDiscoveryResult.Type;

export const DescribeIpamResourceDiscoveryAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamResourceDiscoveryAssociations: optionalKey(
            awsXmlList(Schema_Array(IpamResourceDiscoveryAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamResourceDiscoveryAssociations:
            "ipamResourceDiscoveryAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeIpamResourceDiscoveryAssociationsResult =
  typeof DescribeIpamResourceDiscoveryAssociationsResult.Type;

export const DisassociateIpamResourceDiscoveryResult =
  AssociateIpamResourceDiscoveryResult;

export type DisassociateIpamResourceDiscoveryResult =
  typeof DisassociateIpamResourceDiscoveryResult.Type;

export const AssociateNetworkingFlexCostAllocationPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FcaPolicyAssociations: optionalKey(
            awsXmlList(
              Schema_Array(FlexCostAllocationPolicyAssociationDescription),
              "item",
            ),
          ),
          FcaPolicyAssociationFailures: optionalKey(
            awsXmlList(
              Schema_Array(FlexCostAllocationOperationFailure),
              "item",
            ),
          ),
        }),
        {
          FcaPolicyAssociations: "fcaPolicyAssociations",
          FcaPolicyAssociationFailures: "fcaPolicyAssociationFailures",
        },
      ),
    ),
  );

export type AssociateNetworkingFlexCostAllocationPolicyResult =
  typeof AssociateNetworkingFlexCostAllocationPolicyResult.Type;

export const DescribeNetworkingFlexCostAllocationPolicyAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FcaPolicyAssociations: optionalKey(
            awsXmlList(
              Schema_Array(FlexCostAllocationPolicyAssociationDescription),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          FcaPolicyAssociations: "fcaPolicyAssociations",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeNetworkingFlexCostAllocationPolicyAssociationsResult =
  typeof DescribeNetworkingFlexCostAllocationPolicyAssociationsResult.Type;

export const AssociateRouteServerResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServerAssociation: optionalKey(RouteServerAssociation),
      }),
      {
        RouteServerAssociation: "routeServerAssociation",
      },
    ),
  ),
);

export type AssociateRouteServerResult = typeof AssociateRouteServerResult.Type;

export const DisassociateRouteServerResult = AssociateRouteServerResult;

export type DisassociateRouteServerResult =
  typeof DisassociateRouteServerResult.Type;

export const GetRouteServerAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteServerAssociations: optionalKey(
            awsXmlList(Schema_Array(RouteServerAssociation), "item"),
          ),
        }),
        {
          RouteServerAssociations: "routeServerAssociationSet",
        },
      ),
    ),
  );

export type GetRouteServerAssociationsResult =
  typeof GetRouteServerAssociationsResult.Type;

export const AssociateRouteTableResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AssociationId: optionalKey(Schema_String),
        AssociationState: optionalKey(RouteTableAssociationState),
      }),
      {
        AssociationId: "associationId",
        AssociationState: "associationState",
      },
    ),
  ),
);

export type AssociateRouteTableResult = typeof AssociateRouteTableResult.Type;

export const ReplaceRouteTableAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NewAssociationId: optionalKey(Schema_String),
          AssociationState: optionalKey(RouteTableAssociationState),
        }),
        {
          NewAssociationId: "newAssociationId",
          AssociationState: "associationState",
        },
      ),
    ),
  );

export type ReplaceRouteTableAssociationResult =
  typeof ReplaceRouteTableAssociationResult.Type;

export const AssociateTransitGatewayPolicyTableResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Association: optionalKey(TransitGatewayPolicyTableAssociation),
        }),
        {
          Association: "association",
        },
      ),
    ),
  );

export type AssociateTransitGatewayPolicyTableResult =
  typeof AssociateTransitGatewayPolicyTableResult.Type;

export const DisassociateTransitGatewayPolicyTableResult =
  AssociateTransitGatewayPolicyTableResult;

export type DisassociateTransitGatewayPolicyTableResult =
  typeof DisassociateTransitGatewayPolicyTableResult.Type;

export const GetTransitGatewayPolicyTableAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Associations: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayPolicyTableAssociation),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Associations: "associations",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayPolicyTableAssociationsResult =
  typeof GetTransitGatewayPolicyTableAssociationsResult.Type;

export const AssociateTransitGatewayRouteTableResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Association: optionalKey(TransitGatewayAssociation),
        }),
        {
          Association: "association",
        },
      ),
    ),
  );

export type AssociateTransitGatewayRouteTableResult =
  typeof AssociateTransitGatewayRouteTableResult.Type;

export const DisassociateTransitGatewayRouteTableResult =
  AssociateTransitGatewayRouteTableResult;

export type DisassociateTransitGatewayRouteTableResult =
  typeof DisassociateTransitGatewayRouteTableResult.Type;

export const GetTransitGatewayRouteTableAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Associations: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayRouteTableAssociation),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Associations: "associations",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayRouteTableAssociationsResult =
  typeof GetTransitGatewayRouteTableAssociationsResult.Type;

export const AssociateTrunkInterfaceResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InterfaceAssociation: optionalKey(TrunkInterfaceAssociation),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          InterfaceAssociation: "interfaceAssociation",
          ClientToken: "clientToken",
        },
      ),
    ),
);

export type AssociateTrunkInterfaceResult =
  typeof AssociateTrunkInterfaceResult.Type;

export const DescribeTrunkInterfaceAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InterfaceAssociations: optionalKey(
            awsXmlList(Schema_Array(TrunkInterfaceAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InterfaceAssociations: "interfaceAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTrunkInterfaceAssociationsResult =
  typeof DescribeTrunkInterfaceAssociationsResult.Type;

export const CreateVerifiedAccessTrustProviderResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessTrustProvider: optionalKey(VerifiedAccessTrustProvider),
        }),
        {
          VerifiedAccessTrustProvider: "verifiedAccessTrustProvider",
        },
      ),
    ),
  );

export type CreateVerifiedAccessTrustProviderResult =
  typeof CreateVerifiedAccessTrustProviderResult.Type;

export const DeleteVerifiedAccessTrustProviderResult =
  CreateVerifiedAccessTrustProviderResult;

export type DeleteVerifiedAccessTrustProviderResult =
  typeof DeleteVerifiedAccessTrustProviderResult.Type;

export const DescribeVerifiedAccessTrustProvidersResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessTrustProviders: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessTrustProvider), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VerifiedAccessTrustProviders: "verifiedAccessTrustProviderSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVerifiedAccessTrustProvidersResult =
  typeof DescribeVerifiedAccessTrustProvidersResult.Type;

export const ModifyVerifiedAccessTrustProviderResult =
  CreateVerifiedAccessTrustProviderResult;

export type ModifyVerifiedAccessTrustProviderResult =
  typeof ModifyVerifiedAccessTrustProviderResult.Type;

export const AttachVpnGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpcAttachment: optionalKey(VpcAttachment),
      }),
      {
        VpcAttachment: "attachment",
      },
    ),
  ),
);

export type AttachVpnGatewayResult = typeof AttachVpnGatewayResult.Type;

export const AuthorizeClientVpnIngressResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Status: optionalKey(ClientVpnAuthorizationRuleStatus),
        }),
        {
          Status: "status",
        },
      ),
    ),
);

export type AuthorizeClientVpnIngressResult =
  typeof AuthorizeClientVpnIngressResult.Type;

export const RevokeClientVpnIngressResult = AuthorizeClientVpnIngressResult;

export type RevokeClientVpnIngressResult =
  typeof RevokeClientVpnIngressResult.Type;

export const AuthorizeSecurityGroupEgressResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Return: optionalKey(Schema_Boolean),
          SecurityGroupRules: optionalKey(
            awsXmlList(Schema_Array(SecurityGroupRule), "item"),
          ),
        }),
        {
          Return: "return",
          SecurityGroupRules: "securityGroupRuleSet",
        },
      ),
    ),
  );

export type AuthorizeSecurityGroupEgressResult =
  typeof AuthorizeSecurityGroupEgressResult.Type;

export const AuthorizeSecurityGroupIngressResult =
  AuthorizeSecurityGroupEgressResult;

export type AuthorizeSecurityGroupIngressResult =
  typeof AuthorizeSecurityGroupIngressResult.Type;

export const DescribeSecurityGroupRulesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecurityGroupRules: optionalKey(
            awsXmlList(Schema_Array(SecurityGroupRule), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecurityGroupRules: "securityGroupRuleSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSecurityGroupRulesResult =
  typeof DescribeSecurityGroupRulesResult.Type;

export const BatchModifyIpamRoutingPolicyRegistrationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamRoutingPolicyRegistrationDelta: optionalKey(
            IpamRoutingPolicyRegistrationDelta,
          ),
        }),
        {
          IpamRoutingPolicyRegistrationDelta:
            "ipamRoutingPolicyRegistrationDelta",
        },
      ),
    ),
  );

export type BatchModifyIpamRoutingPolicyRegistrationsResult =
  typeof BatchModifyIpamRoutingPolicyRegistrationsResult.Type;

export const CreateIpamRoutingPolicyRegistrationResult =
  BatchModifyIpamRoutingPolicyRegistrationsResult;

export type CreateIpamRoutingPolicyRegistrationResult =
  typeof CreateIpamRoutingPolicyRegistrationResult.Type;

export const DeleteIpamRoutingPolicyRegistrationResult =
  BatchModifyIpamRoutingPolicyRegistrationsResult;

export type DeleteIpamRoutingPolicyRegistrationResult =
  typeof DeleteIpamRoutingPolicyRegistrationResult.Type;

export const GetIpamRoutingPolicyRegistrationDeltasResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamRoutingPolicyRegistrationDeltas: optionalKey(
            awsXmlList(
              Schema_Array(IpamRoutingPolicyRegistrationDelta),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamRoutingPolicyRegistrationDeltas:
            "ipamRoutingPolicyRegistrationDeltaSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamRoutingPolicyRegistrationDeltasResult =
  typeof GetIpamRoutingPolicyRegistrationDeltasResult.Type;

export const ModifyIpamRoutingPolicyRegistrationResult =
  BatchModifyIpamRoutingPolicyRegistrationsResult;

export type ModifyIpamRoutingPolicyRegistrationResult =
  typeof ModifyIpamRoutingPolicyRegistrationResult.Type;

export const CancelCapacityReservationFleetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SuccessfulFleetCancellations: optionalKey(
            awsXmlList(
              Schema_Array(CapacityReservationFleetCancellationState),
              "item",
            ),
          ),
          FailedFleetCancellations: optionalKey(
            awsXmlList(
              Schema_Array(FailedCapacityReservationFleetCancellationResult),
              "item",
            ),
          ),
        }),
        {
          SuccessfulFleetCancellations: "successfulFleetCancellationSet",
          FailedFleetCancellations: "failedFleetCancellationSet",
        },
      ),
    ),
  );

export type CancelCapacityReservationFleetsResult =
  typeof CancelCapacityReservationFleetsResult.Type;

export const CancelSpotInstanceRequestsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CancelledSpotInstanceRequests: optionalKey(
            awsXmlList(Schema_Array(CancelledSpotInstanceRequest), "item"),
          ),
        }),
        {
          CancelledSpotInstanceRequests: "spotInstanceRequestSet",
        },
      ),
    ),
  );

export type CancelSpotInstanceRequestsResult =
  typeof CancelSpotInstanceRequestsResult.Type;

export const DescribeCapacityBlockExtensionOfferingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityBlockExtensionOfferings: optionalKey(
            awsXmlList(Schema_Array(CapacityBlockExtensionOffering), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityBlockExtensionOfferings: "capacityBlockExtensionOfferingSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityBlockExtensionOfferingsResult =
  typeof DescribeCapacityBlockExtensionOfferingsResult.Type;

export const GetCapacityReservationUsageResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          CapacityReservationId: optionalKey(Schema_String),
          InstanceType: optionalKey(Schema_String),
          TotalInstanceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          AvailableInstanceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          State: optionalKey(CapacityReservationState),
          InstanceUsages: optionalKey(
            awsXmlList(Schema_Array(InstanceUsage), "item"),
          ),
          Interruptible: optionalKey(Schema_Boolean),
          InterruptibleCapacityAllocation: optionalKey(
            InterruptibleCapacityAllocation,
          ),
          InterruptionInfo: optionalKey(InterruptionInfo),
        }),
        {
          NextToken: "nextToken",
          CapacityReservationId: "capacityReservationId",
          InstanceType: "instanceType",
          TotalInstanceCount: "totalInstanceCount",
          AvailableInstanceCount: "availableInstanceCount",
          State: "state",
          InstanceUsages: "instanceUsageSet",
          Interruptible: "interruptible",
          InterruptibleCapacityAllocation: "interruptibleCapacityAllocation",
          InterruptionInfo: "interruptionInfo",
        },
      ),
    ),
  );

export type GetCapacityReservationUsageResult =
  typeof GetCapacityReservationUsageResult.Type;

export const CreateCapacityReservationFleetResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationFleetId: optionalKey(Schema_String),
          State: optionalKey(CapacityReservationFleetState),
          TotalTargetCapacity: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          TotalFulfilledCapacity: optionalKey(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
          InstanceMatchCriteria: optionalKey(FleetInstanceMatchCriteria),
          AllocationStrategy: optionalKey(Schema_String),
          CreateTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
          Tenancy: optionalKey(FleetCapacityReservationTenancy),
          FleetCapacityReservations: optionalKey(
            awsXmlList(Schema_Array(FleetCapacityReservation), "item"),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }),
        {
          CapacityReservationFleetId: "capacityReservationFleetId",
          State: "state",
          TotalTargetCapacity: "totalTargetCapacity",
          TotalFulfilledCapacity: "totalFulfilledCapacity",
          InstanceMatchCriteria: "instanceMatchCriteria",
          AllocationStrategy: "allocationStrategy",
          CreateTime: "createTime",
          EndDate: "endDate",
          Tenancy: "tenancy",
          FleetCapacityReservations: "fleetCapacityReservationSet",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type CreateCapacityReservationFleetResult =
  typeof CreateCapacityReservationFleetResult.Type;

export const CreateCarrierGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CarrierGateway: optionalKey(CarrierGateway),
      }),
      {
        CarrierGateway: "carrierGateway",
      },
    ),
  ),
);

export type CreateCarrierGatewayResult = typeof CreateCarrierGatewayResult.Type;

export const DeleteCarrierGatewayResult = CreateCarrierGatewayResult;

export type DeleteCarrierGatewayResult = typeof DeleteCarrierGatewayResult.Type;

export const DescribeCarrierGatewaysResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CarrierGateways: optionalKey(
            awsXmlList(Schema_Array(CarrierGateway), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CarrierGateways: "carrierGatewaySet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeCarrierGatewaysResult =
  typeof DescribeCarrierGatewaysResult.Type;

export const CreateClientVpnEndpointResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientVpnEndpointId: optionalKey(Schema_String),
          Status: optionalKey(ClientVpnEndpointStatus),
          DnsName: optionalKey(Schema_String),
        }),
        {
          ClientVpnEndpointId: "clientVpnEndpointId",
          Status: "status",
          DnsName: "dnsName",
        },
      ),
    ),
);

export type CreateClientVpnEndpointResult =
  typeof CreateClientVpnEndpointResult.Type;

export const DeleteClientVpnEndpointResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Status: optionalKey(ClientVpnEndpointStatus),
        }),
        {
          Status: "status",
        },
      ),
    ),
);

export type DeleteClientVpnEndpointResult =
  typeof DeleteClientVpnEndpointResult.Type;

export const CreateClientVpnRouteResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Status: optionalKey(ClientVpnRouteStatus),
      }),
      {
        Status: "status",
      },
    ),
  ),
);

export type CreateClientVpnRouteResult = typeof CreateClientVpnRouteResult.Type;

export const DeleteClientVpnRouteResult = CreateClientVpnRouteResult;

export type DeleteClientVpnRouteResult = typeof DeleteClientVpnRouteResult.Type;

export const CreateIpamResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipam: optionalKey(Ipam),
      }),
      {
        Ipam: "ipam",
      },
    ),
  ),
);

export type CreateIpamResult = typeof CreateIpamResult.Type;

export const DeleteIpamResult = CreateIpamResult;

export type DeleteIpamResult = typeof DeleteIpamResult.Type;

export const DescribeIpamsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Ipams: optionalKey(awsXmlList(Schema_Array(Ipam), "item")),
      }),
      {
        NextToken: "nextToken",
        Ipams: "ipamSet",
      },
    ),
  ),
);

export type DescribeIpamsResult = typeof DescribeIpamsResult.Type;

export const ModifyIpamResult = CreateIpamResult;

export type ModifyIpamResult = typeof ModifyIpamResult.Type;

export const CreateIpamExternalResourceVerificationTokenResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamExternalResourceVerificationToken: optionalKey(
            IpamExternalResourceVerificationToken,
          ),
        }),
        {
          IpamExternalResourceVerificationToken:
            "ipamExternalResourceVerificationToken",
        },
      ),
    ),
  );

export type CreateIpamExternalResourceVerificationTokenResult =
  typeof CreateIpamExternalResourceVerificationTokenResult.Type;

export const DeleteIpamExternalResourceVerificationTokenResult =
  CreateIpamExternalResourceVerificationTokenResult;

export type DeleteIpamExternalResourceVerificationTokenResult =
  typeof DeleteIpamExternalResourceVerificationTokenResult.Type;

export const DescribeIpamExternalResourceVerificationTokensResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          IpamExternalResourceVerificationTokens: optionalKey(
            awsXmlList(
              Schema_Array(IpamExternalResourceVerificationToken),
              "item",
            ),
          ),
        }),
        {
          NextToken: "nextToken",
          IpamExternalResourceVerificationTokens:
            "ipamExternalResourceVerificationTokenSet",
        },
      ),
    ),
  );

export type DescribeIpamExternalResourceVerificationTokensResult =
  typeof DescribeIpamExternalResourceVerificationTokensResult.Type;

export const CreateIpamInternetRegistryAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamInternetRegistryAssociation: optionalKey(
            IpamInternetRegistryAssociation,
          ),
        }),
        {
          IpamInternetRegistryAssociation: "ipamInternetRegistryAssociation",
        },
      ),
    ),
  );

export type CreateIpamInternetRegistryAssociationResult =
  typeof CreateIpamInternetRegistryAssociationResult.Type;

export const DeleteIpamInternetRegistryAssociationResult =
  CreateIpamInternetRegistryAssociationResult;

export type DeleteIpamInternetRegistryAssociationResult =
  typeof DeleteIpamInternetRegistryAssociationResult.Type;

export const DescribeIpamInternetRegistryAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          IpamInternetRegistryAssociations: optionalKey(
            awsXmlList(Schema_Array(IpamInternetRegistryAssociation), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          IpamInternetRegistryAssociations:
            "ipamInternetRegistryAssociationSet",
        },
      ),
    ),
  );

export type DescribeIpamInternetRegistryAssociationsResult =
  typeof DescribeIpamInternetRegistryAssociationsResult.Type;

export const EnableIpamInternetRegistryAssociationResult =
  CreateIpamInternetRegistryAssociationResult;

export type EnableIpamInternetRegistryAssociationResult =
  typeof EnableIpamInternetRegistryAssociationResult.Type;

export const CreateIpamPolicyResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamPolicy: optionalKey(IpamPolicy),
      }),
      {
        IpamPolicy: "ipamPolicy",
      },
    ),
  ),
);

export type CreateIpamPolicyResult = typeof CreateIpamPolicyResult.Type;

export const DeleteIpamPolicyResult = CreateIpamPolicyResult;

export type DeleteIpamPolicyResult = typeof DeleteIpamPolicyResult.Type;

export const DescribeIpamPoliciesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        IpamPolicies: optionalKey(awsXmlList(Schema_Array(IpamPolicy), "item")),
      }),
      {
        NextToken: "nextToken",
        IpamPolicies: "ipamPolicySet",
      },
    ),
  ),
);

export type DescribeIpamPoliciesResult = typeof DescribeIpamPoliciesResult.Type;

export const CreateIpamPrefixListResolverResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPrefixListResolver: optionalKey(IpamPrefixListResolver),
        }),
        {
          IpamPrefixListResolver: "ipamPrefixListResolver",
        },
      ),
    ),
  );

export type CreateIpamPrefixListResolverResult =
  typeof CreateIpamPrefixListResolverResult.Type;

export const DeleteIpamPrefixListResolverResult =
  CreateIpamPrefixListResolverResult;

export type DeleteIpamPrefixListResolverResult =
  typeof DeleteIpamPrefixListResolverResult.Type;

export const DescribeIpamPrefixListResolversResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          IpamPrefixListResolvers: optionalKey(
            awsXmlList(Schema_Array(IpamPrefixListResolver), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          IpamPrefixListResolvers: "ipamPrefixListResolverSet",
        },
      ),
    ),
  );

export type DescribeIpamPrefixListResolversResult =
  typeof DescribeIpamPrefixListResolversResult.Type;

export const ModifyIpamPrefixListResolverResult =
  CreateIpamPrefixListResolverResult;

export type ModifyIpamPrefixListResolverResult =
  typeof ModifyIpamPrefixListResolverResult.Type;

export const CreateIpamPrefixListResolverTargetResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPrefixListResolverTarget: optionalKey(
            IpamPrefixListResolverTarget,
          ),
        }),
        {
          IpamPrefixListResolverTarget: "ipamPrefixListResolverTarget",
        },
      ),
    ),
  );

export type CreateIpamPrefixListResolverTargetResult =
  typeof CreateIpamPrefixListResolverTargetResult.Type;

export const DeleteIpamPrefixListResolverTargetResult =
  CreateIpamPrefixListResolverTargetResult;

export type DeleteIpamPrefixListResolverTargetResult =
  typeof DeleteIpamPrefixListResolverTargetResult.Type;

export const DescribeIpamPrefixListResolverTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          IpamPrefixListResolverTargets: optionalKey(
            awsXmlList(Schema_Array(IpamPrefixListResolverTarget), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          IpamPrefixListResolverTargets: "ipamPrefixListResolverTargetSet",
        },
      ),
    ),
  );

export type DescribeIpamPrefixListResolverTargetsResult =
  typeof DescribeIpamPrefixListResolverTargetsResult.Type;

export const ModifyIpamPrefixListResolverTargetResult =
  CreateIpamPrefixListResolverTargetResult;

export type ModifyIpamPrefixListResolverTargetResult =
  typeof ModifyIpamPrefixListResolverTargetResult.Type;

export const CreateIpamResourceDiscoveryResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamResourceDiscovery: optionalKey(IpamResourceDiscovery),
        }),
        {
          IpamResourceDiscovery: "ipamResourceDiscovery",
        },
      ),
    ),
  );

export type CreateIpamResourceDiscoveryResult =
  typeof CreateIpamResourceDiscoveryResult.Type;

export const DeleteIpamResourceDiscoveryResult =
  CreateIpamResourceDiscoveryResult;

export type DeleteIpamResourceDiscoveryResult =
  typeof DeleteIpamResourceDiscoveryResult.Type;

export const DescribeIpamResourceDiscoveriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamResourceDiscoveries: optionalKey(
            awsXmlList(Schema_Array(IpamResourceDiscovery), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamResourceDiscoveries: "ipamResourceDiscoverySet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeIpamResourceDiscoveriesResult =
  typeof DescribeIpamResourceDiscoveriesResult.Type;

export const ModifyIpamResourceDiscoveryResult =
  CreateIpamResourceDiscoveryResult;

export type ModifyIpamResourceDiscoveryResult =
  typeof ModifyIpamResourceDiscoveryResult.Type;

export const CreateLaunchTemplateResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplate: optionalKey(LaunchTemplate),
        Warning: optionalKey(ValidationWarning),
      }),
      {
        LaunchTemplate: "launchTemplate",
        Warning: "warning",
      },
    ),
  ),
);

export type CreateLaunchTemplateResult = typeof CreateLaunchTemplateResult.Type;

export const CreateLocalGatewayRouteResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Route: optionalKey(LocalGatewayRoute),
        }),
        {
          Route: "route",
        },
      ),
    ),
);

export type CreateLocalGatewayRouteResult =
  typeof CreateLocalGatewayRouteResult.Type;

export const DeleteLocalGatewayRouteResult = CreateLocalGatewayRouteResult;

export type DeleteLocalGatewayRouteResult =
  typeof DeleteLocalGatewayRouteResult.Type;

export const ModifyLocalGatewayRouteResult = CreateLocalGatewayRouteResult;

export type ModifyLocalGatewayRouteResult =
  typeof ModifyLocalGatewayRouteResult.Type;

export const SearchLocalGatewayRoutesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Routes: optionalKey(
            awsXmlList(Schema_Array(LocalGatewayRoute), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Routes: "routeSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type SearchLocalGatewayRoutesResult =
  typeof SearchLocalGatewayRoutesResult.Type;

export const CreateLocalGatewayRouteTableResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTable: optionalKey(LocalGatewayRouteTable),
        }),
        {
          LocalGatewayRouteTable: "localGatewayRouteTable",
        },
      ),
    ),
  );

export type CreateLocalGatewayRouteTableResult =
  typeof CreateLocalGatewayRouteTableResult.Type;

export const DeleteLocalGatewayRouteTableResult =
  CreateLocalGatewayRouteTableResult;

export type DeleteLocalGatewayRouteTableResult =
  typeof DeleteLocalGatewayRouteTableResult.Type;

export const DescribeLocalGatewayRouteTablesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTables: optionalKey(
            awsXmlList(Schema_Array(LocalGatewayRouteTable), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LocalGatewayRouteTables: "localGatewayRouteTableSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeLocalGatewayRouteTablesResult =
  typeof DescribeLocalGatewayRouteTablesResult.Type;

export const CreateLocalGatewayVirtualInterfaceResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayVirtualInterface: optionalKey(
            LocalGatewayVirtualInterface,
          ),
        }),
        {
          LocalGatewayVirtualInterface: "localGatewayVirtualInterface",
        },
      ),
    ),
  );

export type CreateLocalGatewayVirtualInterfaceResult =
  typeof CreateLocalGatewayVirtualInterfaceResult.Type;

export const DeleteLocalGatewayVirtualInterfaceResult =
  CreateLocalGatewayVirtualInterfaceResult;

export type DeleteLocalGatewayVirtualInterfaceResult =
  typeof DeleteLocalGatewayVirtualInterfaceResult.Type;

export const DescribeLocalGatewayVirtualInterfacesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayVirtualInterfaces: optionalKey(
            awsXmlList(Schema_Array(LocalGatewayVirtualInterface), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LocalGatewayVirtualInterfaces: "localGatewayVirtualInterfaceSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeLocalGatewayVirtualInterfacesResult =
  typeof DescribeLocalGatewayVirtualInterfacesResult.Type;

export const CreateLocalGatewayVirtualInterfaceGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayVirtualInterfaceGroup: optionalKey(
            LocalGatewayVirtualInterfaceGroup,
          ),
        }),
        {
          LocalGatewayVirtualInterfaceGroup:
            "localGatewayVirtualInterfaceGroup",
        },
      ),
    ),
  );

export type CreateLocalGatewayVirtualInterfaceGroupResult =
  typeof CreateLocalGatewayVirtualInterfaceGroupResult.Type;

export const DeleteLocalGatewayVirtualInterfaceGroupResult =
  CreateLocalGatewayVirtualInterfaceGroupResult;

export type DeleteLocalGatewayVirtualInterfaceGroupResult =
  typeof DeleteLocalGatewayVirtualInterfaceGroupResult.Type;

export const DescribeLocalGatewayVirtualInterfaceGroupsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayVirtualInterfaceGroups: optionalKey(
            awsXmlList(Schema_Array(LocalGatewayVirtualInterfaceGroup), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LocalGatewayVirtualInterfaceGroups:
            "localGatewayVirtualInterfaceGroupSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeLocalGatewayVirtualInterfaceGroupsResult =
  typeof DescribeLocalGatewayVirtualInterfaceGroupsResult.Type;

export const CreateManagedPrefixListResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PrefixList: optionalKey(ManagedPrefixList),
        }),
        {
          PrefixList: "prefixList",
        },
      ),
    ),
);

export type CreateManagedPrefixListResult =
  typeof CreateManagedPrefixListResult.Type;

export const DeleteManagedPrefixListResult = CreateManagedPrefixListResult;

export type DeleteManagedPrefixListResult =
  typeof DeleteManagedPrefixListResult.Type;

export const DescribeManagedPrefixListsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          PrefixLists: optionalKey(
            awsXmlList(Schema_Array(ManagedPrefixList), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          PrefixLists: "prefixListSet",
        },
      ),
    ),
  );

export type DescribeManagedPrefixListsResult =
  typeof DescribeManagedPrefixListsResult.Type;

export const ModifyManagedPrefixListResult = CreateManagedPrefixListResult;

export type ModifyManagedPrefixListResult =
  typeof ModifyManagedPrefixListResult.Type;

export const RestoreManagedPrefixListVersionResult =
  CreateManagedPrefixListResult;

export type RestoreManagedPrefixListVersionResult =
  typeof RestoreManagedPrefixListVersionResult.Type;

export const CreatePlacementGroupResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PlacementGroup: optionalKey(PlacementGroup),
      }),
      {
        PlacementGroup: "placementGroup",
      },
    ),
  ),
);

export type CreatePlacementGroupResult = typeof CreatePlacementGroupResult.Type;

export const DescribePlacementGroupsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PlacementGroups: optionalKey(
            awsXmlList(Schema_Array(PlacementGroup), "item"),
          ),
        }),
        {
          PlacementGroups: "placementGroupSet",
        },
      ),
    ),
);

export type DescribePlacementGroupsResult =
  typeof DescribePlacementGroupsResult.Type;

export const CreateReplaceRootVolumeTaskResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReplaceRootVolumeTask: optionalKey(ReplaceRootVolumeTask),
        }),
        {
          ReplaceRootVolumeTask: "replaceRootVolumeTask",
        },
      ),
    ),
  );

export type CreateReplaceRootVolumeTaskResult =
  typeof CreateReplaceRootVolumeTaskResult.Type;

export const DescribeReplaceRootVolumeTasksResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReplaceRootVolumeTasks: optionalKey(
            awsXmlList(Schema_Array(ReplaceRootVolumeTask), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ReplaceRootVolumeTasks: "replaceRootVolumeTaskSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeReplaceRootVolumeTasksResult =
  typeof DescribeReplaceRootVolumeTasksResult.Type;

export const CreateRouteServerResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServer: optionalKey(RouteServer),
      }),
      {
        RouteServer: "routeServer",
      },
    ),
  ),
);

export type CreateRouteServerResult = typeof CreateRouteServerResult.Type;

export const DeleteRouteServerResult = CreateRouteServerResult;

export type DeleteRouteServerResult = typeof DeleteRouteServerResult.Type;

export const DescribeRouteServersResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServers: optionalKey(
          awsXmlList(Schema_Array(RouteServer), "item"),
        ),
        NextToken: optionalKey(Schema_String),
      }),
      {
        RouteServers: "routeServerSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeRouteServersResult = typeof DescribeRouteServersResult.Type;

export const ModifyRouteServerResult = CreateRouteServerResult;

export type ModifyRouteServerResult = typeof ModifyRouteServerResult.Type;

export const CreateRouteServerEndpointResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteServerEndpoint: optionalKey(RouteServerEndpoint),
        }),
        {
          RouteServerEndpoint: "routeServerEndpoint",
        },
      ),
    ),
);

export type CreateRouteServerEndpointResult =
  typeof CreateRouteServerEndpointResult.Type;

export const DeleteRouteServerEndpointResult = CreateRouteServerEndpointResult;

export type DeleteRouteServerEndpointResult =
  typeof DeleteRouteServerEndpointResult.Type;

export const DescribeRouteServerEndpointsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteServerEndpoints: optionalKey(
            awsXmlList(Schema_Array(RouteServerEndpoint), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          RouteServerEndpoints: "routeServerEndpointSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeRouteServerEndpointsResult =
  typeof DescribeRouteServerEndpointsResult.Type;

export const CreateSecondaryNetworkAclResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworkAcl: optionalKey(SecondaryNetworkAcl),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          SecondaryNetworkAcl: "secondaryNetworkAcl",
          ClientToken: "clientToken",
        },
      ),
    ),
);

export type CreateSecondaryNetworkAclResult =
  typeof CreateSecondaryNetworkAclResult.Type;

export const DeleteSecondaryNetworkAclResult = CreateSecondaryNetworkAclResult;

export type DeleteSecondaryNetworkAclResult =
  typeof DeleteSecondaryNetworkAclResult.Type;

export const DescribeSecondaryNetworkAclsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworkAcls: optionalKey(
            awsXmlList(Schema_Array(SecondaryNetworkAcl), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecondaryNetworkAcls: "secondaryNetworkAclSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSecondaryNetworkAclsResult =
  typeof DescribeSecondaryNetworkAclsResult.Type;

export const CreateSecondaryNetworkAclAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworkAclAssociation: optionalKey(
            SecondaryNetworkAclAssociation,
          ),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          SecondaryNetworkAclAssociation: "secondaryNetworkAclAssociation",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateSecondaryNetworkAclAssociationResult =
  typeof CreateSecondaryNetworkAclAssociationResult.Type;

export const DeleteSecondaryNetworkAclAssociationResult =
  CreateSecondaryNetworkAclAssociationResult;

export type DeleteSecondaryNetworkAclAssociationResult =
  typeof DeleteSecondaryNetworkAclAssociationResult.Type;

export const DescribeSecondaryNetworkAclAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworkAclAssociations: optionalKey(
            awsXmlList(Schema_Array(SecondaryNetworkAclAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecondaryNetworkAclAssociations: "secondaryNetworkAclAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSecondaryNetworkAclAssociationsResult =
  typeof DescribeSecondaryNetworkAclAssociationsResult.Type;

export const CreateSecondaryNetworkAclEntriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworkAclEntries: optionalKey(
            awsXmlList(Schema_Array(SecondaryNetworkAclEntry), "item"),
          ),
        }),
        {
          SecondaryNetworkAclEntries: "secondaryNetworkAclEntrySet",
        },
      ),
    ),
  );

export type CreateSecondaryNetworkAclEntriesResult =
  typeof CreateSecondaryNetworkAclEntriesResult.Type;

export const DeleteSecondaryNetworkAclEntriesResult =
  CreateSecondaryNetworkAclEntriesResult;

export type DeleteSecondaryNetworkAclEntriesResult =
  typeof DeleteSecondaryNetworkAclEntriesResult.Type;

export const DescribeSecondaryNetworkAclEntriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworkAclEntries: optionalKey(
            awsXmlList(Schema_Array(SecondaryNetworkAclEntry), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecondaryNetworkAclEntries: "secondaryNetworkAclEntrySet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSecondaryNetworkAclEntriesResult =
  typeof DescribeSecondaryNetworkAclEntriesResult.Type;

export const CreateSpotDatafeedSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SpotDatafeedSubscription: optionalKey(SpotDatafeedSubscription),
        }),
        {
          SpotDatafeedSubscription: "spotDatafeedSubscription",
        },
      ),
    ),
  );

export type CreateSpotDatafeedSubscriptionResult =
  typeof CreateSpotDatafeedSubscriptionResult.Type;

export const DescribeSpotDatafeedSubscriptionResult =
  CreateSpotDatafeedSubscriptionResult;

export type DescribeSpotDatafeedSubscriptionResult =
  typeof DescribeSpotDatafeedSubscriptionResult.Type;

export const CreateSubnetCidrReservationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SubnetCidrReservation: optionalKey(SubnetCidrReservation),
        }),
        {
          SubnetCidrReservation: "subnetCidrReservation",
        },
      ),
    ),
  );

export type CreateSubnetCidrReservationResult =
  typeof CreateSubnetCidrReservationResult.Type;

export const DeleteSubnetCidrReservationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DeletedSubnetCidrReservation: optionalKey(SubnetCidrReservation),
        }),
        {
          DeletedSubnetCidrReservation: "deletedSubnetCidrReservation",
        },
      ),
    ),
  );

export type DeleteSubnetCidrReservationResult =
  typeof DeleteSubnetCidrReservationResult.Type;

export const GetSubnetCidrReservationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SubnetIpv4CidrReservations: optionalKey(
            awsXmlList(Schema_Array(SubnetCidrReservation), "item"),
          ),
          SubnetIpv6CidrReservations: optionalKey(
            awsXmlList(Schema_Array(SubnetCidrReservation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SubnetIpv4CidrReservations: "subnetIpv4CidrReservationSet",
          SubnetIpv6CidrReservations: "subnetIpv6CidrReservationSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type GetSubnetCidrReservationsResult =
  typeof GetSubnetCidrReservationsResult.Type;

export const CreateTrafficMirrorFilterRuleResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilterRule: optionalKey(TrafficMirrorFilterRule),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorFilterRule: "trafficMirrorFilterRule",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateTrafficMirrorFilterRuleResult =
  typeof CreateTrafficMirrorFilterRuleResult.Type;

export const DescribeTrafficMirrorFilterRulesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilterRules: optionalKey(
            awsXmlList(Schema_Array(TrafficMirrorFilterRule), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorFilterRules: "trafficMirrorFilterRuleSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTrafficMirrorFilterRulesResult =
  typeof DescribeTrafficMirrorFilterRulesResult.Type;

export const ModifyTrafficMirrorFilterRuleResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilterRule: optionalKey(TrafficMirrorFilterRule),
        }),
        {
          TrafficMirrorFilterRule: "trafficMirrorFilterRule",
        },
      ),
    ),
  );

export type ModifyTrafficMirrorFilterRuleResult =
  typeof ModifyTrafficMirrorFilterRuleResult.Type;

export const CreateTrafficMirrorTargetResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorTarget: optionalKey(TrafficMirrorTarget),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorTarget: "trafficMirrorTarget",
          ClientToken: "clientToken",
        },
      ),
    ),
);

export type CreateTrafficMirrorTargetResult =
  typeof CreateTrafficMirrorTargetResult.Type;

export const DescribeTrafficMirrorTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorTargets: optionalKey(
            awsXmlList(Schema_Array(TrafficMirrorTarget), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorTargets: "trafficMirrorTargetSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTrafficMirrorTargetsResult =
  typeof DescribeTrafficMirrorTargetsResult.Type;

export const CreateTransitGatewayMeteringPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMeteringPolicy: optionalKey(
            TransitGatewayMeteringPolicy,
          ),
        }),
        {
          TransitGatewayMeteringPolicy: "transitGatewayMeteringPolicy",
        },
      ),
    ),
  );

export type CreateTransitGatewayMeteringPolicyResult =
  typeof CreateTransitGatewayMeteringPolicyResult.Type;

export const DeleteTransitGatewayMeteringPolicyResult =
  CreateTransitGatewayMeteringPolicyResult;

export type DeleteTransitGatewayMeteringPolicyResult =
  typeof DeleteTransitGatewayMeteringPolicyResult.Type;

export const DescribeTransitGatewayMeteringPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMeteringPolicies: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayMeteringPolicy), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayMeteringPolicies: "transitGatewayMeteringPolicies",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayMeteringPoliciesResult =
  typeof DescribeTransitGatewayMeteringPoliciesResult.Type;

export const ModifyTransitGatewayMeteringPolicyResult =
  CreateTransitGatewayMeteringPolicyResult;

export type ModifyTransitGatewayMeteringPolicyResult =
  typeof ModifyTransitGatewayMeteringPolicyResult.Type;

export const CreateTransitGatewayPolicyTableResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPolicyTable: optionalKey(TransitGatewayPolicyTable),
        }),
        {
          TransitGatewayPolicyTable: "transitGatewayPolicyTable",
        },
      ),
    ),
  );

export type CreateTransitGatewayPolicyTableResult =
  typeof CreateTransitGatewayPolicyTableResult.Type;

export const DeleteTransitGatewayPolicyTableResult =
  CreateTransitGatewayPolicyTableResult;

export type DeleteTransitGatewayPolicyTableResult =
  typeof DeleteTransitGatewayPolicyTableResult.Type;

export const DescribeTransitGatewayPolicyTablesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPolicyTables: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayPolicyTable), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayPolicyTables: "transitGatewayPolicyTables",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayPolicyTablesResult =
  typeof DescribeTransitGatewayPolicyTablesResult.Type;

export const CreateTransitGatewayRouteTableResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTable: optionalKey(TransitGatewayRouteTable),
        }),
        {
          TransitGatewayRouteTable: "transitGatewayRouteTable",
        },
      ),
    ),
  );

export type CreateTransitGatewayRouteTableResult =
  typeof CreateTransitGatewayRouteTableResult.Type;

export const DeleteTransitGatewayRouteTableResult =
  CreateTransitGatewayRouteTableResult;

export type DeleteTransitGatewayRouteTableResult =
  typeof DeleteTransitGatewayRouteTableResult.Type;

export const DescribeTransitGatewayRouteTablesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTables: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayRouteTable), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayRouteTables: "transitGatewayRouteTables",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayRouteTablesResult =
  typeof DescribeTransitGatewayRouteTablesResult.Type;

export const CreateTransitGatewayRouteTableAnnouncementResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTableAnnouncement: optionalKey(
            TransitGatewayRouteTableAnnouncement,
          ),
        }),
        {
          TransitGatewayRouteTableAnnouncement:
            "transitGatewayRouteTableAnnouncement",
        },
      ),
    ),
  );

export type CreateTransitGatewayRouteTableAnnouncementResult =
  typeof CreateTransitGatewayRouteTableAnnouncementResult.Type;

export const DeleteTransitGatewayRouteTableAnnouncementResult =
  CreateTransitGatewayRouteTableAnnouncementResult;

export type DeleteTransitGatewayRouteTableAnnouncementResult =
  typeof DeleteTransitGatewayRouteTableAnnouncementResult.Type;

export const DescribeTransitGatewayRouteTableAnnouncementsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTableAnnouncements: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayRouteTableAnnouncement),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayRouteTableAnnouncements:
            "transitGatewayRouteTableAnnouncements",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayRouteTableAnnouncementsResult =
  typeof DescribeTransitGatewayRouteTableAnnouncementsResult.Type;

export const CreateVirtualEdgeNetworkGatewayResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGateway: optionalKey(VirtualEdgeNetworkGateway),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGateway: "virtualEdgeNetworkGateway",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayResult =
  typeof CreateVirtualEdgeNetworkGatewayResult.Type;

export const DeleteVirtualEdgeNetworkGatewayResult =
  CreateVirtualEdgeNetworkGatewayResult;

export type DeleteVirtualEdgeNetworkGatewayResult =
  typeof DeleteVirtualEdgeNetworkGatewayResult.Type;

export const DescribeVirtualEdgeNetworkGatewaysResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGateways: optionalKey(
            awsXmlList(Schema_Array(VirtualEdgeNetworkGateway), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGateways: "virtualEdgeNetworkGatewaySet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewaysResult =
  typeof DescribeVirtualEdgeNetworkGatewaysResult.Type;

export const CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayAllowedAdvertisement: optionalKey(
            VirtualEdgeNetworkGatewayAllowedAdvertisement,
          ),
        }),
        {
          VirtualEdgeNetworkGatewayAllowedAdvertisement:
            "virtualEdgeNetworkGatewayAllowedAdvertisement",
        },
      ),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult =
  typeof CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult.Type;

export const DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult =
  CreateVirtualEdgeNetworkGatewayAllowedAdvertisementResult;

export type DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult =
  typeof DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult.Type;

export const DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayAllowedAdvertisements: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayAllowedAdvertisement),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayAllowedAdvertisements:
            "virtualEdgeNetworkGatewayAllowedAdvertisementSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult =
  typeof DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult.Type;

export const CreateVirtualEdgeNetworkGatewayRouteTableResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRouteTable: optionalKey(
            VirtualEdgeNetworkGatewayRouteTable,
          ),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayRouteTable:
            "virtualEdgeNetworkGatewayRouteTable",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayRouteTableResult =
  typeof CreateVirtualEdgeNetworkGatewayRouteTableResult.Type;

export const DeleteVirtualEdgeNetworkGatewayRouteTableResult =
  CreateVirtualEdgeNetworkGatewayRouteTableResult;

export type DeleteVirtualEdgeNetworkGatewayRouteTableResult =
  typeof DeleteVirtualEdgeNetworkGatewayRouteTableResult.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTablesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRouteTables: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteTable),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayRouteTables:
            "virtualEdgeNetworkGatewayRouteTableSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRouteTablesResult =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTablesResult.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTableFibResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRoutes: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteFibEntry),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayRoutes: "virtualEdgeNetworkGatewayRouteSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRouteTableFibResult =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTableFibResult.Type;

export const CreateVirtualEdgeNetworkGatewayRoutesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRoutes: optionalKey(
            awsXmlList(Schema_Array(VirtualEdgeNetworkGatewayRoute), "item"),
          ),
        }),
        {
          VirtualEdgeNetworkGatewayRoutes: "virtualEdgeNetworkGatewayRouteSet",
        },
      ),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayRoutesResult =
  typeof CreateVirtualEdgeNetworkGatewayRoutesResult.Type;

export const DeleteVirtualEdgeNetworkGatewayRoutesResult =
  CreateVirtualEdgeNetworkGatewayRoutesResult;

export type DeleteVirtualEdgeNetworkGatewayRoutesResult =
  typeof DeleteVirtualEdgeNetworkGatewayRoutesResult.Type;

export const DescribeVirtualEdgeNetworkGatewayRoutesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRoutes: optionalKey(
            awsXmlList(Schema_Array(VirtualEdgeNetworkGatewayRoute), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayRoutes: "virtualEdgeNetworkGatewayRouteSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRoutesResult =
  typeof DescribeVirtualEdgeNetworkGatewayRoutesResult.Type;

export const Volume1 = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZoneId: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        SourceVolumeId: optionalKey(Schema_String),
        Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VolumeType: optionalKey(VolumeType),
        FastRestored: optionalKey(Schema_Boolean),
        MultiAttachEnabled: optionalKey(Schema_Boolean),
        Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
        SseType: optionalKey(SSEType),
        Operator: optionalKey(OperatorResponse),
        VolumeInitializationRate: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        VolumePlacement: optionalKey(VolumePlacementResponse),
        VolumeArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        MultiAvailabilityZoneConfiguration: optionalKey(
          MultiAvailabilityZoneVolumeConfiguration,
        ),
        TrimOnAttach: optionalKey(TrimOnAttach),
        VolumeId: optionalKey(Schema_String),
        Size: optionalKey(Schema_Number.check(Schema_isFinite())),
        SnapshotId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        State: optionalKey(VolumeState),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Attachments: optionalKey(
          awsXmlList(Schema_Array(VolumeAttachment), "item"),
        ),
        Encrypted: optionalKey(Schema_Boolean),
        KmsKeyId: optionalKey(Schema_String),
      }),
      {
        AvailabilityZoneId: "availabilityZoneId",
        OutpostArn: "outpostArn",
        SourceVolumeId: "sourceVolumeId",
        Iops: "iops",
        Tags: "tagSet",
        VolumeType: "volumeType",
        FastRestored: "fastRestored",
        MultiAttachEnabled: "multiAttachEnabled",
        Throughput: "throughput",
        SseType: "sseType",
        Operator: "operator",
        VolumeInitializationRate: "volumeInitializationRate",
        VolumePlacement: "volumePlacement",
        VolumeArn: "volumeArn",
        OwnerId: "ownerId",
        MultiAvailabilityZoneConfiguration:
          "multiAvailabilityZoneConfiguration",
        TrimOnAttach: "trimOnAttach",
        VolumeId: "volumeId",
        Size: "size",
        SnapshotId: "snapshotId",
        AvailabilityZone: "availabilityZone",
        State: "status",
        CreateTime: "createTime",
        Attachments: "attachmentSet",
        Encrypted: "encrypted",
        KmsKeyId: "kmsKeyId",
      },
    ),
  ),
);

export type Volume1 = typeof Volume1.Type;

export const CreateVpcBlockPublicAccessExclusionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcBlockPublicAccessExclusion: optionalKey(
            VpcBlockPublicAccessExclusion,
          ),
        }),
        {
          VpcBlockPublicAccessExclusion: "vpcBlockPublicAccessExclusion",
        },
      ),
    ),
  );

export type CreateVpcBlockPublicAccessExclusionResult =
  typeof CreateVpcBlockPublicAccessExclusionResult.Type;

export const DeleteVpcBlockPublicAccessExclusionResult =
  CreateVpcBlockPublicAccessExclusionResult;

export type DeleteVpcBlockPublicAccessExclusionResult =
  typeof DeleteVpcBlockPublicAccessExclusionResult.Type;

export const DescribeVpcBlockPublicAccessExclusionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcBlockPublicAccessExclusions: optionalKey(
            awsXmlList(Schema_Array(VpcBlockPublicAccessExclusion), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VpcBlockPublicAccessExclusions: "vpcBlockPublicAccessExclusionSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcBlockPublicAccessExclusionsResult =
  typeof DescribeVpcBlockPublicAccessExclusionsResult.Type;

export const ModifyVpcBlockPublicAccessExclusionResult =
  CreateVpcBlockPublicAccessExclusionResult;

export type ModifyVpcBlockPublicAccessExclusionResult =
  typeof ModifyVpcBlockPublicAccessExclusionResult.Type;

export const DescribeVpcEndpointAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcEndpointAssociations: optionalKey(
            awsXmlList(Schema_Array(VpcEndpointAssociation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VpcEndpointAssociations: "vpcEndpointAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcEndpointAssociationsResult =
  typeof DescribeVpcEndpointAssociationsResult.Type;

export const CreateVpcEndpointConnectionNotificationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ConnectionNotification: optionalKey(ConnectionNotification),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          ConnectionNotification: "connectionNotification",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateVpcEndpointConnectionNotificationResult =
  typeof CreateVpcEndpointConnectionNotificationResult.Type;

export const DescribeVpcEndpointConnectionNotificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ConnectionNotificationSet: optionalKey(
            awsXmlList(Schema_Array(ConnectionNotification), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ConnectionNotificationSet: "connectionNotificationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcEndpointConnectionNotificationsResult =
  typeof DescribeVpcEndpointConnectionNotificationsResult.Type;

export const DeprovisionIpamByoasnResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Byoasn: optionalKey(Byoasn),
        }),
        {
          Byoasn: "byoasn",
        },
      ),
    ),
);

export type DeprovisionIpamByoasnResult =
  typeof DeprovisionIpamByoasnResult.Type;

export const DescribeIpamByoasnResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Byoasns: optionalKey(awsXmlList(Schema_Array(Byoasn), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        Byoasns: "byoasnSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeIpamByoasnResult = typeof DescribeIpamByoasnResult.Type;

export const ProvisionIpamByoasnResult = DeprovisionIpamByoasnResult;

export type ProvisionIpamByoasnResult = typeof ProvisionIpamByoasnResult.Type;

export const DeregisterImageResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Return: optionalKey(Schema_Boolean),
        DeleteSnapshotResults: optionalKey(
          awsXmlList(Schema_Array(DeleteSnapshotReturnCode), "item"),
        ),
      }),
      {
        Return: "return",
        DeleteSnapshotResults: "deleteSnapshotResultSet",
      },
    ),
  ),
);

export type DeregisterImageResult = typeof DeregisterImageResult.Type;

export const DescribeAccountAttributesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AccountAttributes: optionalKey(
            awsXmlList(Schema_Array(AccountAttribute), "item"),
          ),
        }),
        {
          AccountAttributes: "accountAttributeSet",
        },
      ),
    ),
);

export type DescribeAccountAttributesResult =
  typeof DescribeAccountAttributesResult.Type;

export const DescribeAddressesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Addresses: optionalKey(awsXmlList(Schema_Array(Address), "item")),
      }),
      {
        Addresses: "addressesSet",
      },
    ),
  ),
);

export type DescribeAddressesResult = typeof DescribeAddressesResult.Type;

export const DescribeAddressesAttributeResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Addresses: optionalKey(
            awsXmlList(Schema_Array(AddressAttribute), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Addresses: "addressSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeAddressesAttributeResult =
  typeof DescribeAddressesAttributeResult.Type;

export const ModifyAddressAttributeResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Address: optionalKey(AddressAttribute),
        }),
        {
          Address: "address",
        },
      ),
    ),
);

export type ModifyAddressAttributeResult =
  typeof ModifyAddressAttributeResult.Type;

export const ResetAddressAttributeResult = ModifyAddressAttributeResult;

export type ResetAddressAttributeResult =
  typeof ResetAddressAttributeResult.Type;

export const DescribeApplicationStatusCheckAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Associations: optionalKey(
            awsXmlList(
              Schema_Array(ApplicationStatusCheckAssociationObject),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }),
        {
          Associations: "associationSet",
          NextToken: "nextToken",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type DescribeApplicationStatusCheckAssociationsResult =
  typeof DescribeApplicationStatusCheckAssociationsResult.Type;

export const DescribeAvailabilityZonesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AvailabilityZones: optionalKey(
            awsXmlList(Schema_Array(AvailabilityZone), "item"),
          ),
        }),
        {
          AvailabilityZones: "availabilityZoneInfo",
        },
      ),
    ),
);

export type DescribeAvailabilityZonesResult =
  typeof DescribeAvailabilityZonesResult.Type;

export const DescribeAwsNetworkPerformanceMetricSubscriptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          Subscriptions: optionalKey(
            awsXmlList(Schema_Array(Subscription), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          Subscriptions: "subscriptionSet",
        },
      ),
    ),
  );

export type DescribeAwsNetworkPerformanceMetricSubscriptionsResult =
  typeof DescribeAwsNetworkPerformanceMetricSubscriptionsResult.Type;

export const DescribeCapacityBlockExtensionHistoryResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityBlockExtensions: optionalKey(
            awsXmlList(Schema_Array(CapacityBlockExtension), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityBlockExtensions: "capacityBlockExtensionSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityBlockExtensionHistoryResult =
  typeof DescribeCapacityBlockExtensionHistoryResult.Type;

export const PurchaseCapacityBlockExtensionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityBlockExtensions: optionalKey(
            awsXmlList(Schema_Array(CapacityBlockExtension), "item"),
          ),
        }),
        {
          CapacityBlockExtensions: "capacityBlockExtensionSet",
        },
      ),
    ),
  );

export type PurchaseCapacityBlockExtensionResult =
  typeof PurchaseCapacityBlockExtensionResult.Type;

export const DescribeCapacityBlockOfferingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityBlockOfferings: optionalKey(
            awsXmlList(Schema_Array(CapacityBlockOffering), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityBlockOfferings: "capacityBlockOfferingSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityBlockOfferingsResult =
  typeof DescribeCapacityBlockOfferingsResult.Type;

export const DescribeCapacityBlockStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityBlockStatuses: optionalKey(
            awsXmlList(Schema_Array(CapacityBlockStatus), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityBlockStatuses: "capacityBlockStatusSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityBlockStatusResult =
  typeof DescribeCapacityBlockStatusResult.Type;

export const DescribeCapacityBlocksResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityBlocks: optionalKey(
            awsXmlList(Schema_Array(CapacityBlock), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityBlocks: "capacityBlockSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeCapacityBlocksResult =
  typeof DescribeCapacityBlocksResult.Type;

export const DescribeCapacityManagerDataExportsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityManagerDataExports: optionalKey(
            awsXmlList(Schema_Array(CapacityManagerDataExportResponse), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityManagerDataExports: "capacityManagerDataExportSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityManagerDataExportsResult =
  typeof DescribeCapacityManagerDataExportsResult.Type;

export const DescribeDeclarativePoliciesReportsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          Reports: optionalKey(
            awsXmlList(Schema_Array(DeclarativePoliciesReport), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          Reports: "reportSet",
        },
      ),
    ),
  );

export type DescribeDeclarativePoliciesReportsResult =
  typeof DescribeDeclarativePoliciesReportsResult.Type;

export const DescribeFastSnapshotRestoresResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FastSnapshotRestores: optionalKey(
            awsXmlList(
              Schema_Array(DescribeFastSnapshotRestoreSuccessItem),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          FastSnapshotRestores: "fastSnapshotRestoreSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeFastSnapshotRestoresResult =
  typeof DescribeFastSnapshotRestoresResult.Type;

export const DescribeFleetHistoryResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        HistoryRecords: optionalKey(
          awsXmlList(Schema_Array(HistoryRecordEntry), "item"),
        ),
        LastEvaluatedTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        NextToken: optionalKey(Schema_String),
        FleetId: optionalKey(Schema_String),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      }),
      {
        HistoryRecords: "historyRecordSet",
        LastEvaluatedTime: "lastEvaluatedTime",
        NextToken: "nextToken",
        FleetId: "fleetId",
        StartTime: "startTime",
      },
    ),
  ),
);

export type DescribeFleetHistoryResult = typeof DescribeFleetHistoryResult.Type;

export const DescribeFleetInstancesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ActiveInstances: optionalKey(
            awsXmlList(Schema_Array(ActiveInstance), "item"),
          ),
          NextToken: optionalKey(Schema_String),
          FleetId: optionalKey(Schema_String),
        }),
        {
          ActiveInstances: "activeInstanceSet",
          NextToken: "nextToken",
          FleetId: "fleetId",
        },
      ),
    ),
);

export type DescribeFleetInstancesResult =
  typeof DescribeFleetInstancesResult.Type;

export const DescribeSpotFleetInstancesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ActiveInstances: optionalKey(
            awsXmlList(Schema_Array(ActiveInstance), "item"),
          ),
          NextToken: optionalKey(Schema_String),
          SpotFleetRequestId: optionalKey(Schema_String),
        }),
        {
          ActiveInstances: "activeInstanceSet",
          NextToken: "nextToken",
          SpotFleetRequestId: "spotFleetRequestId",
        },
      ),
    ),
  );

export type DescribeSpotFleetInstancesResponse =
  typeof DescribeSpotFleetInstancesResponse.Type;

export const DescribeHostReservationOfferingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          OfferingSet: optionalKey(
            awsXmlList(Schema_Array(HostOffering), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          OfferingSet: "offeringSet",
        },
      ),
    ),
  );

export type DescribeHostReservationOfferingsResult =
  typeof DescribeHostReservationOfferingsResult.Type;

export const GetHostReservationPurchasePreviewResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CurrencyCode: optionalKey(CurrencyCodeValues),
          Purchase: optionalKey(awsXmlList(Schema_Array(Purchase), "item")),
          TotalHourlyPrice: optionalKey(Schema_String),
          TotalUpfrontPrice: optionalKey(Schema_String),
        }),
        {
          CurrencyCode: "currencyCode",
          Purchase: "purchase",
          TotalHourlyPrice: "totalHourlyPrice",
          TotalUpfrontPrice: "totalUpfrontPrice",
        },
      ),
    ),
  );

export type GetHostReservationPurchasePreviewResult =
  typeof GetHostReservationPurchasePreviewResult.Type;

export const PurchaseHostReservationResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientToken: optionalKey(Schema_String),
          CurrencyCode: optionalKey(CurrencyCodeValues),
          Purchase: optionalKey(awsXmlList(Schema_Array(Purchase), "item")),
          TotalHourlyPrice: optionalKey(Schema_String),
          TotalUpfrontPrice: optionalKey(Schema_String),
        }),
        {
          ClientToken: "clientToken",
          CurrencyCode: "currencyCode",
          Purchase: "purchase",
          TotalHourlyPrice: "totalHourlyPrice",
          TotalUpfrontPrice: "totalUpfrontPrice",
        },
      ),
    ),
);

export type PurchaseHostReservationResult =
  typeof PurchaseHostReservationResult.Type;

export const DescribeHostReservationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          HostReservationSet: optionalKey(
            awsXmlList(Schema_Array(HostReservation), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          HostReservationSet: "hostReservationSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeHostReservationsResult =
  typeof DescribeHostReservationsResult.Type;

export const DescribeSnapshotAttributeResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ProductCodes: optionalKey(
            awsXmlList(Schema_Array(ProductCode), "item"),
          ),
          SnapshotId: optionalKey(Schema_String),
          CreateVolumePermissions: optionalKey(
            awsXmlList(Schema_Array(CreateVolumePermission), "item"),
          ),
        }),
        {
          ProductCodes: "productCodes",
          SnapshotId: "snapshotId",
          CreateVolumePermissions: "createVolumePermission",
        },
      ),
    ),
);

export type DescribeSnapshotAttributeResult =
  typeof DescribeSnapshotAttributeResult.Type;

export const DescribeVolumeAttributeResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AutoEnableIO: optionalKey(AttributeBooleanValue),
          ProductCodes: optionalKey(
            awsXmlList(Schema_Array(ProductCode), "item"),
          ),
          VolumeId: optionalKey(Schema_String),
        }),
        {
          AutoEnableIO: "autoEnableIO",
          ProductCodes: "productCodes",
          VolumeId: "volumeId",
        },
      ),
    ),
);

export type DescribeVolumeAttributeResult =
  typeof DescribeVolumeAttributeResult.Type;

export const DescribeImageReferencesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          ImageReferences: optionalKey(
            awsXmlList(Schema_Array(ImageReference), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          ImageReferences: "imageReferenceSet",
        },
      ),
    ),
);

export type DescribeImageReferencesResult =
  typeof DescribeImageReferencesResult.Type;

export const DescribeInstanceSqlHaHistoryStatesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Instances: optionalKey(
            awsXmlList(Schema_Array(RegisteredInstance), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Instances: "instanceSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeInstanceSqlHaHistoryStatesResult =
  typeof DescribeInstanceSqlHaHistoryStatesResult.Type;

export const DescribeInstanceSqlHaStatesResult =
  DescribeInstanceSqlHaHistoryStatesResult;

export type DescribeInstanceSqlHaStatesResult =
  typeof DescribeInstanceSqlHaStatesResult.Type;

export const DisableInstanceSqlHaStandbyDetectionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Instances: optionalKey(
            awsXmlList(Schema_Array(RegisteredInstance), "item"),
          ),
        }),
        {
          Instances: "instanceSet",
        },
      ),
    ),
  );

export type DisableInstanceSqlHaStandbyDetectionsResult =
  typeof DisableInstanceSqlHaStandbyDetectionsResult.Type;

export const EnableInstanceSqlHaStandbyDetectionsResult =
  DisableInstanceSqlHaStandbyDetectionsResult;

export type EnableInstanceSqlHaStandbyDetectionsResult =
  typeof EnableInstanceSqlHaStandbyDetectionsResult.Type;

export const DescribeInstanceTypeOfferingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceTypeOfferings: optionalKey(
            awsXmlList(Schema_Array(InstanceTypeOffering), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceTypeOfferings: "instanceTypeOfferingSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeInstanceTypeOfferingsResult =
  typeof DescribeInstanceTypeOfferingsResult.Type;

export const DescribeIpv6PoolsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv6Pools: optionalKey(awsXmlList(Schema_Array(Ipv6Pool), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        Ipv6Pools: "ipv6PoolSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeIpv6PoolsResult = typeof DescribeIpv6PoolsResult.Type;

export const DescribeKeyPairsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        KeyPairs: optionalKey(awsXmlList(Schema_Array(KeyPairInfo), "item")),
      }),
      {
        KeyPairs: "keySet",
      },
    ),
  ),
);

export type DescribeKeyPairsResult = typeof DescribeKeyPairsResult.Type;

export const DescribeMovingAddressesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MovingAddressStatuses: optionalKey(
            awsXmlList(Schema_Array(MovingAddressStatus), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          MovingAddressStatuses: "movingAddressStatusSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeMovingAddressesResult =
  typeof DescribeMovingAddressesResult.Type;

export const DescribeNetworkInsightsAccessScopeAnalysesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeAnalyses: optionalKey(
            awsXmlList(
              Schema_Array(NetworkInsightsAccessScopeAnalysis),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsAccessScopeAnalyses:
            "networkInsightsAccessScopeAnalysisSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeNetworkInsightsAccessScopeAnalysesResult =
  typeof DescribeNetworkInsightsAccessScopeAnalysesResult.Type;

export const StartNetworkInsightsAccessScopeAnalysisResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeAnalysis: optionalKey(
            NetworkInsightsAccessScopeAnalysis,
          ),
        }),
        {
          NetworkInsightsAccessScopeAnalysis:
            "networkInsightsAccessScopeAnalysis",
        },
      ),
    ),
  );

export type StartNetworkInsightsAccessScopeAnalysisResult =
  typeof StartNetworkInsightsAccessScopeAnalysisResult.Type;

export const DescribeRegionsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Regions: optionalKey(awsXmlList(Schema_Array(Region), "item")),
      }),
      {
        Regions: "regionInfo",
      },
    ),
  ),
);

export type DescribeRegionsResult = typeof DescribeRegionsResult.Type;

export const DescribeSpotPriceHistoryResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          SpotPriceHistory: optionalKey(
            awsXmlList(Schema_Array(SpotPrice), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          SpotPriceHistory: "spotPriceHistorySet",
        },
      ),
    ),
);

export type DescribeSpotPriceHistoryResult =
  typeof DescribeSpotPriceHistoryResult.Type;

export const DescribeScheduledInstanceAvailabilityResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          ScheduledInstanceAvailabilitySet: optionalKey(
            awsXmlList(Schema_Array(ScheduledInstanceAvailability), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          ScheduledInstanceAvailabilitySet: "scheduledInstanceAvailabilitySet",
        },
      ),
    ),
  );

export type DescribeScheduledInstanceAvailabilityResult =
  typeof DescribeScheduledInstanceAvailabilityResult.Type;

export const DescribeScheduledInstancesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          ScheduledInstanceSet: optionalKey(
            awsXmlList(Schema_Array(ScheduledInstance), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          ScheduledInstanceSet: "scheduledInstanceSet",
        },
      ),
    ),
  );

export type DescribeScheduledInstancesResult =
  typeof DescribeScheduledInstancesResult.Type;

export const PurchaseScheduledInstancesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ScheduledInstanceSet: optionalKey(
            awsXmlList(Schema_Array(ScheduledInstance), "item"),
          ),
        }),
        {
          ScheduledInstanceSet: "scheduledInstanceSet",
        },
      ),
    ),
  );

export type PurchaseScheduledInstancesResult =
  typeof PurchaseScheduledInstancesResult.Type;

export const DescribeServiceLinkVirtualInterfacesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ServiceLinkVirtualInterfaces: optionalKey(
            awsXmlList(Schema_Array(ServiceLinkVirtualInterface), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ServiceLinkVirtualInterfaces: "serviceLinkVirtualInterfaceSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeServiceLinkVirtualInterfacesResult =
  typeof DescribeServiceLinkVirtualInterfacesResult.Type;

export const DescribeSnapshotTierStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SnapshotTierStatuses: optionalKey(
            awsXmlList(Schema_Array(SnapshotTierStatus), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SnapshotTierStatuses: "snapshotTierStatusSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSnapshotTierStatusResult =
  typeof DescribeSnapshotTierStatusResult.Type;

export const DescribeSpotFleetRequestHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          HistoryRecords: optionalKey(
            awsXmlList(Schema_Array(HistoryRecord), "item"),
          ),
          LastEvaluatedTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          NextToken: optionalKey(Schema_String),
          SpotFleetRequestId: optionalKey(Schema_String),
          StartTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }),
        {
          HistoryRecords: "historyRecordSet",
          LastEvaluatedTime: "lastEvaluatedTime",
          NextToken: "nextToken",
          SpotFleetRequestId: "spotFleetRequestId",
          StartTime: "startTime",
        },
      ),
    ),
  );

export type DescribeSpotFleetRequestHistoryResponse =
  typeof DescribeSpotFleetRequestHistoryResponse.Type;

export const DescribeTagsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(TagDescription), "item")),
      }),
      {
        NextToken: "nextToken",
        Tags: "tagSet",
      },
    ),
  ),
);

export type DescribeTagsResult = typeof DescribeTagsResult.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTableRibResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRoutes: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteRibEntry),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayRoutes: "virtualEdgeNetworkGatewayRouteSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRouteTableRibResult =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTableRibResult.Type;

export const DescribeVpcBlockPublicAccessOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcBlockPublicAccessOptions: optionalKey(VpcBlockPublicAccessOptions),
        }),
        {
          VpcBlockPublicAccessOptions: "vpcBlockPublicAccessOptions",
        },
      ),
    ),
  );

export type DescribeVpcBlockPublicAccessOptionsResult =
  typeof DescribeVpcBlockPublicAccessOptionsResult.Type;

export const ModifyVpcBlockPublicAccessOptionsResult =
  DescribeVpcBlockPublicAccessOptionsResult;

export type ModifyVpcBlockPublicAccessOptionsResult =
  typeof ModifyVpcBlockPublicAccessOptionsResult.Type;

export const DescribeVpcEndpointServicePermissionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AllowedPrincipals: optionalKey(
            awsXmlList(Schema_Array(AllowedPrincipal), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          AllowedPrincipals: "allowedPrincipals",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcEndpointServicePermissionsResult =
  typeof DescribeVpcEndpointServicePermissionsResult.Type;

export const ModifyVpcEndpointServicePermissionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AddedPrincipals: optionalKey(
            awsXmlList(Schema_Array(AddedPrincipal), "item"),
          ),
          ReturnValue: optionalKey(Schema_Boolean),
        }),
        {
          AddedPrincipals: "addedPrincipalSet",
          ReturnValue: "return",
        },
      ),
    ),
  );

export type ModifyVpcEndpointServicePermissionsResult =
  typeof ModifyVpcEndpointServicePermissionsResult.Type;

export const DisableRouteServerPropagationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteServerPropagation: optionalKey(RouteServerPropagation),
        }),
        {
          RouteServerPropagation: "routeServerPropagation",
        },
      ),
    ),
  );

export type DisableRouteServerPropagationResult =
  typeof DisableRouteServerPropagationResult.Type;

export const EnableRouteServerPropagationResult =
  DisableRouteServerPropagationResult;

export type EnableRouteServerPropagationResult =
  typeof EnableRouteServerPropagationResult.Type;

export const GetRouteServerPropagationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteServerPropagations: optionalKey(
            awsXmlList(Schema_Array(RouteServerPropagation), "item"),
          ),
        }),
        {
          RouteServerPropagations: "routeServerPropagationSet",
        },
      ),
    ),
  );

export type GetRouteServerPropagationsResult =
  typeof GetRouteServerPropagationsResult.Type;

export const DisableTransitGatewayRouteTablePropagationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Propagation: optionalKey(TransitGatewayPropagation),
        }),
        {
          Propagation: "propagation",
        },
      ),
    ),
  );

export type DisableTransitGatewayRouteTablePropagationResult =
  typeof DisableTransitGatewayRouteTablePropagationResult.Type;

export const EnableTransitGatewayRouteTablePropagationResult =
  DisableTransitGatewayRouteTablePropagationResult;

export type EnableTransitGatewayRouteTablePropagationResult =
  typeof EnableTransitGatewayRouteTablePropagationResult.Type;

export const GetTransitGatewayAttachmentPropagationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentPropagations: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayAttachmentPropagation),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayAttachmentPropagations:
            "transitGatewayAttachmentPropagations",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayAttachmentPropagationsResult =
  typeof GetTransitGatewayAttachmentPropagationsResult.Type;

export const GetTransitGatewayRouteTablePropagationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTablePropagations: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayRouteTablePropagation),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayRouteTablePropagations:
            "transitGatewayRouteTablePropagations",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayRouteTablePropagationsResult =
  typeof GetTransitGatewayRouteTablePropagationsResult.Type;

export const ExportClientVpnClientCertificateRevocationListResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CertificateRevocationList: optionalKey(Schema_String),
          Status: optionalKey(ClientCertificateRevocationListStatus),
        }),
        {
          CertificateRevocationList: "certificateRevocationList",
          Status: "status",
        },
      ),
    ),
  );

export type ExportClientVpnClientCertificateRevocationListResult =
  typeof ExportClientVpnClientCertificateRevocationListResult.Type;

export const ExportVerifiedAccessInstanceClientConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Version: optionalKey(Schema_String),
          VerifiedAccessInstanceId: optionalKey(Schema_String),
          Region: optionalKey(Schema_String),
          DeviceTrustProviders: optionalKey(
            awsXmlList(Schema_Array(DeviceTrustProviderType), "item"),
          ),
          UserTrustProvider: optionalKey(
            VerifiedAccessInstanceUserTrustProviderClientConfiguration,
          ),
          OpenVpnConfigurations: optionalKey(
            awsXmlList(
              Schema_Array(VerifiedAccessInstanceOpenVpnClientConfiguration),
              "item",
            ),
          ),
        }),
        {
          Version: "version",
          VerifiedAccessInstanceId: "verifiedAccessInstanceId",
          Region: "region",
          DeviceTrustProviders: "deviceTrustProviderSet",
          UserTrustProvider: "userTrustProvider",
          OpenVpnConfigurations: "openVpnConfigurationSet",
        },
      ),
    ),
  );

export type ExportVerifiedAccessInstanceClientConfigurationResult =
  typeof ExportVerifiedAccessInstanceClientConfigurationResult.Type;

export const FailoverVolumesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VolumeFailovers: optionalKey(
          awsXmlList(
            Schema_Array(VolumeFailoverInfo).check(
              isMinLength(0),
              isMaxLength(64),
            ),
            "item",
          ),
        ),
      }),
      {
        VolumeFailovers: "volumeFailoverSet",
      },
    ),
  ),
);

export type FailoverVolumesResult = typeof FailoverVolumesResult.Type;

export const GetActiveVpnTunnelStatusResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ActiveVpnTunnelStatus: optionalKey(ActiveVpnTunnelStatus),
        }),
        {
          ActiveVpnTunnelStatus: "activeVpnTunnelStatus",
        },
      ),
    ),
);

export type GetActiveVpnTunnelStatusResult =
  typeof GetActiveVpnTunnelStatusResult.Type;

export const GetAwsNetworkPerformanceDataResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DataResponses: optionalKey(
            awsXmlList(Schema_Array(DataResponse), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          DataResponses: "dataResponseSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetAwsNetworkPerformanceDataResult =
  typeof GetAwsNetworkPerformanceDataResult.Type;

export const GetCapacityManagerMetricDimensionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MetricDimensionResults: optionalKey(
            awsXmlList(Schema_Array(CapacityManagerDimension), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          MetricDimensionResults: "metricDimensionResultSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetCapacityManagerMetricDimensionsResult =
  typeof GetCapacityManagerMetricDimensionsResult.Type;

export const GetCapacityManagerMonitoredTagKeysResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityManagerTagKeys: optionalKey(
            awsXmlList(Schema_Array(CapacityManagerMonitoredTagKey), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityManagerTagKeys: "capacityManagerTagKeySet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetCapacityManagerMonitoredTagKeysResult =
  typeof GetCapacityManagerMonitoredTagKeysResult.Type;

export const UpdateCapacityManagerMonitoredTagKeysResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityManagerTagKeys: optionalKey(
            awsXmlList(Schema_Array(CapacityManagerMonitoredTagKey), "item"),
          ),
        }),
        {
          CapacityManagerTagKeys: "capacityManagerTagKeySet",
        },
      ),
    ),
  );

export type UpdateCapacityManagerMonitoredTagKeysResult =
  typeof UpdateCapacityManagerMonitoredTagKeysResult.Type;

export const GetDeclarativePoliciesReportSummaryResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReportId: optionalKey(Schema_String),
          S3Bucket: optionalKey(Schema_String),
          S3Prefix: optionalKey(Schema_String),
          TargetId: optionalKey(Schema_String),
          StartTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
          NumberOfAccounts: optionalKey(Schema_Number.check(Schema_isFinite())),
          NumberOfFailedAccounts: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          AttributeSummaries: optionalKey(
            awsXmlList(Schema_Array(AttributeSummary), "item"),
          ),
        }),
        {
          ReportId: "reportId",
          S3Bucket: "s3Bucket",
          S3Prefix: "s3Prefix",
          TargetId: "targetId",
          StartTime: "startTime",
          EndTime: "endTime",
          NumberOfAccounts: "numberOfAccounts",
          NumberOfFailedAccounts: "numberOfFailedAccounts",
          AttributeSummaries: "attributeSummarySet",
        },
      ),
    ),
  );

export type GetDeclarativePoliciesReportSummaryResult =
  typeof GetDeclarativePoliciesReportSummaryResult.Type;

export const GetDefaultCreditSpecificationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceFamilyCreditSpecification: optionalKey(
            InstanceFamilyCreditSpecification,
          ),
        }),
        {
          InstanceFamilyCreditSpecification:
            "instanceFamilyCreditSpecification",
        },
      ),
    ),
  );

export type GetDefaultCreditSpecificationResult =
  typeof GetDefaultCreditSpecificationResult.Type;

export const ModifyDefaultCreditSpecificationResult =
  GetDefaultCreditSpecificationResult;

export type ModifyDefaultCreditSpecificationResult =
  typeof ModifyDefaultCreditSpecificationResult.Type;

export const GetImageFindingsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageFindings: optionalKey(
          awsXmlList(Schema_Array(ImageFinding), "item"),
        ),
        NextToken: optionalKey(Schema_String),
      }),
      {
        ImageFindings: "imageFindingSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type GetImageFindingsResult = typeof GetImageFindingsResult.Type;

export const GetInstanceMetadataDefaultsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AccountLevel: optionalKey(InstanceMetadataDefaultsResponse),
        }),
        {
          AccountLevel: "accountLevel",
        },
      ),
    ),
  );

export type GetInstanceMetadataDefaultsResult =
  typeof GetInstanceMetadataDefaultsResult.Type;

export const GetIpamAddressHistoryResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          HistoryRecords: optionalKey(
            awsXmlList(Schema_Array(IpamAddressHistoryRecord), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          HistoryRecords: "historyRecordSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type GetIpamAddressHistoryResult =
  typeof GetIpamAddressHistoryResult.Type;

export const GetIpamDiscoveredResourceCidrsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamDiscoveredResourceCidrs: optionalKey(
            awsXmlList(Schema_Array(IpamDiscoveredResourceCidr), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamDiscoveredResourceCidrs: "ipamDiscoveredResourceCidrSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamDiscoveredResourceCidrsResult =
  typeof GetIpamDiscoveredResourceCidrsResult.Type;

export const GetIpamDiscoveredRoutesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamDiscoveredRoutes: optionalKey(
            awsXmlList(Schema_Array(IpamDiscoveredRoute), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamDiscoveredRoutes: "ipamDiscoveredRouteSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type GetIpamDiscoveredRoutesResult =
  typeof GetIpamDiscoveredRoutesResult.Type;

export const GetIpamPolicyAllocationRulesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPolicyDocuments: optionalKey(
            awsXmlList(Schema_Array(IpamPolicyDocument), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamPolicyDocuments: "ipamPolicyDocumentSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamPolicyAllocationRulesResult =
  typeof GetIpamPolicyAllocationRulesResult.Type;

export const ModifyIpamPolicyAllocationRulesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPolicyDocument: optionalKey(IpamPolicyDocument),
        }),
        {
          IpamPolicyDocument: "ipamPolicyDocument",
        },
      ),
    ),
  );

export type ModifyIpamPolicyAllocationRulesResult =
  typeof ModifyIpamPolicyAllocationRulesResult.Type;

export const GetIpamResourceCidrsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        IpamResourceCidrs: optionalKey(
          awsXmlList(Schema_Array(IpamResourceCidr), "item"),
        ),
      }),
      {
        NextToken: "nextToken",
        IpamResourceCidrs: "ipamResourceCidrSet",
      },
    ),
  ),
);

export type GetIpamResourceCidrsResult = typeof GetIpamResourceCidrsResult.Type;

export const ModifyIpamResourceCidrResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamResourceCidr: optionalKey(IpamResourceCidr),
        }),
        {
          IpamResourceCidr: "ipamResourceCidr",
        },
      ),
    ),
);

export type ModifyIpamResourceCidrResult =
  typeof ModifyIpamResourceCidrResult.Type;

export const GetIpamRouteProtectionFindingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamId: optionalKey(Schema_String),
          RouteProtectionFindings: optionalKey(
            awsXmlList(Schema_Array(IpamRouteProtectionFinding), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamId: "ipamId",
          RouteProtectionFindings: "routeProtectionFindingSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamRouteProtectionFindingsResult =
  typeof GetIpamRouteProtectionFindingsResult.Type;

export const GetIpamRoutingPolicyRegistrationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamRoutingPolicyRegistrations: optionalKey(
            awsXmlList(Schema_Array(IpamRoutingPolicyRegistration), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamRoutingPolicyRegistrations: "ipamRoutingPolicyRegistrationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamRoutingPolicyRegistrationsResult =
  typeof GetIpamRoutingPolicyRegistrationsResult.Type;

export const GetManagedResourceVisibilityResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Visibility: optionalKey(ManagedResourceVisibilitySettings),
        }),
        {
          Visibility: "visibility",
        },
      ),
    ),
  );

export type GetManagedResourceVisibilityResult =
  typeof GetManagedResourceVisibilityResult.Type;

export const ModifyManagedResourceVisibilityResult =
  GetManagedResourceVisibilityResult;

export type ModifyManagedResourceVisibilityResult =
  typeof ModifyManagedResourceVisibilityResult.Type;

export const GetReservedInstancesExchangeQuoteResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CurrencyCode: optionalKey(Schema_String),
          IsValidExchange: optionalKey(Schema_Boolean),
          OutputReservedInstancesWillExpireAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          PaymentDue: optionalKey(Schema_String),
          ReservedInstanceValueRollup: optionalKey(ReservationValue),
          ReservedInstanceValueSet: optionalKey(
            awsXmlList(Schema_Array(ReservedInstanceReservationValue), "item"),
          ),
          TargetConfigurationValueRollup: optionalKey(ReservationValue),
          TargetConfigurationValueSet: optionalKey(
            awsXmlList(Schema_Array(TargetReservationValue), "item"),
          ),
          ValidationFailureReason: optionalKey(Schema_String),
        }),
        {
          CurrencyCode: "currencyCode",
          IsValidExchange: "isValidExchange",
          OutputReservedInstancesWillExpireAt:
            "outputReservedInstancesWillExpireAt",
          PaymentDue: "paymentDue",
          ReservedInstanceValueRollup: "reservedInstanceValueRollup",
          ReservedInstanceValueSet: "reservedInstanceValueSet",
          TargetConfigurationValueRollup: "targetConfigurationValueRollup",
          TargetConfigurationValueSet: "targetConfigurationValueSet",
          ValidationFailureReason: "validationFailureReason",
        },
      ),
    ),
  );

export type GetReservedInstancesExchangeQuoteResult =
  typeof GetReservedInstancesExchangeQuoteResult.Type;

export const GetTransitGatewayAttachmentNatConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          NatGatewaySupport: optionalKey(
            TransitGatewayAttachmentNatGatewaySupportState,
          ),
          NatSystemRouteSupport: optionalKey(
            TransitGatewayAttachmentNatSystemRouteSupportValue,
          ),
          NatGatewayRules: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayNatRule).check(
                isMinLength(0),
                isMaxLength(50),
              ),
              "item",
            ),
          ),
        }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          NatGatewaySupport: "natGatewaySupport",
          NatSystemRouteSupport: "natSystemRouteSupport",
          NatGatewayRules: "natGatewayRuleSet",
        },
      ),
    ),
  );

export type GetTransitGatewayAttachmentNatConfigurationResult =
  typeof GetTransitGatewayAttachmentNatConfigurationResult.Type;

export const ModifyTransitGatewayAttachmentNatConfigurationResult =
  GetTransitGatewayAttachmentNatConfigurationResult;

export type ModifyTransitGatewayAttachmentNatConfigurationResult =
  typeof ModifyTransitGatewayAttachmentNatConfigurationResult.Type;

export const ImportImageResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Architecture: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        Encrypted: optionalKey(Schema_Boolean),
        Hypervisor: optionalKey(Schema_String),
        ImageId: optionalKey(Schema_String),
        ImportTaskId: optionalKey(Schema_String),
        KmsKeyId: optionalKey(Schema_String),
        LicenseType: optionalKey(Schema_String),
        Platform: optionalKey(Schema_String),
        Progress: optionalKey(Schema_String),
        SnapshotDetails: optionalKey(
          awsXmlList(Schema_Array(SnapshotDetail), "item"),
        ),
        Status: optionalKey(Schema_String),
        StatusMessage: optionalKey(Schema_String),
        LicenseSpecifications: optionalKey(
          awsXmlList(
            Schema_Array(ImportImageLicenseConfigurationResponse),
            "item",
          ),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        UsageOperation: optionalKey(Schema_String),
      }),
      {
        Architecture: "architecture",
        Description: "description",
        Encrypted: "encrypted",
        Hypervisor: "hypervisor",
        ImageId: "imageId",
        ImportTaskId: "importTaskId",
        KmsKeyId: "kmsKeyId",
        LicenseType: "licenseType",
        Platform: "platform",
        Progress: "progress",
        SnapshotDetails: "snapshotDetailSet",
        Status: "status",
        StatusMessage: "statusMessage",
        LicenseSpecifications: "licenseSpecifications",
        Tags: "tagSet",
        UsageOperation: "usageOperation",
      },
    ),
  ),
);

export type ImportImageResult = typeof ImportImageResult.Type;

export const ImportSnapshotResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        ImportTaskId: optionalKey(Schema_String),
        SnapshotTaskDetail: optionalKey(SnapshotTaskDetail),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }),
      {
        Description: "description",
        ImportTaskId: "importTaskId",
        SnapshotTaskDetail: "snapshotTaskDetail",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ImportSnapshotResult = typeof ImportSnapshotResult.Type;

export const ModifyInstanceEventStartTimeResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Event: optionalKey(InstanceStatusEvent),
        }),
        {
          Event: "event",
        },
      ),
    ),
  );

export type ModifyInstanceEventStartTimeResult =
  typeof ModifyInstanceEventStartTimeResult.Type;

export const ModifyInstanceMetadataOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          InstanceMetadataOptions: optionalKey(InstanceMetadataOptionsResponse),
        }),
        {
          InstanceId: "instanceId",
          InstanceMetadataOptions: "instanceMetadataOptions",
        },
      ),
    ),
  );

export type ModifyInstanceMetadataOptionsResult =
  typeof ModifyInstanceMetadataOptionsResult.Type;

export const ModifySecurityGroupAttributeResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          GroupId: optionalKey(Schema_String),
          MaxRulesUpdate: optionalKey(MaxRulesUpdate),
        }),
        {
          GroupId: "groupId",
          MaxRulesUpdate: "maxRulesUpdate",
        },
      ),
    ),
  );

export type ModifySecurityGroupAttributeResult =
  typeof ModifySecurityGroupAttributeResult.Type;

export const ResetSecurityGroupAttributeResult =
  ModifySecurityGroupAttributeResult;

export type ResetSecurityGroupAttributeResult =
  typeof ResetSecurityGroupAttributeResult.Type;

export const ModifyVpcEndpointPayerResponsibilityResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcEndpointId: optionalKey(Schema_String),
          PayerResponsibilities: optionalKey(
            awsXmlList(Schema_Array(PayerResponsibilityEntry), "item"),
          ),
        }),
        {
          VpcEndpointId: "vpcEndpointId",
          PayerResponsibilities: "payerResponsibilitySet",
        },
      ),
    ),
  );

export type ModifyVpcEndpointPayerResponsibilityResult =
  typeof ModifyVpcEndpointPayerResponsibilityResult.Type;

export const ModifyVpcPeeringConnectionOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AccepterPeeringConnectionOptions: optionalKey(
            PeeringConnectionOptions,
          ),
          RequesterPeeringConnectionOptions: optionalKey(
            PeeringConnectionOptions,
          ),
        }),
        {
          AccepterPeeringConnectionOptions: "accepterPeeringConnectionOptions",
          RequesterPeeringConnectionOptions:
            "requesterPeeringConnectionOptions",
        },
      ),
    ),
  );

export type ModifyVpcPeeringConnectionOptionsResult =
  typeof ModifyVpcPeeringConnectionOptionsResult.Type;

export const RevokeSecurityGroupEgressResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Return: optionalKey(Schema_Boolean),
          UnknownIpPermissions: optionalKey(
            awsXmlList(Schema_Array(IpPermission), "item"),
          ),
          RevokedSecurityGroupRules: optionalKey(
            awsXmlList(Schema_Array(RevokedSecurityGroupRule), "item"),
          ),
        }),
        {
          Return: "return",
          UnknownIpPermissions: "unknownIpPermissionSet",
          RevokedSecurityGroupRules: "revokedSecurityGroupRuleSet",
        },
      ),
    ),
);

export type RevokeSecurityGroupEgressResult =
  typeof RevokeSecurityGroupEgressResult.Type;

export const RevokeSecurityGroupIngressResult = RevokeSecurityGroupEgressResult;

export type RevokeSecurityGroupIngressResult =
  typeof RevokeSecurityGroupIngressResult.Type;

export const SearchTransitGatewayMulticastGroupsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MulticastGroups: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayMulticastGroup), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          MulticastGroups: "multicastGroups",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type SearchTransitGatewayMulticastGroupsResult =
  typeof SearchTransitGatewayMulticastGroupsResult.Type;

export const CreateDhcpOptionsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DhcpOptions: optionalKey(DhcpOptions),
      }),
      {
        DhcpOptions: "dhcpOptions",
      },
    ),
  ),
);

export type CreateDhcpOptionsResult = typeof CreateDhcpOptionsResult.Type;

export const DescribeDhcpOptionsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        DhcpOptions: optionalKey(awsXmlList(Schema_Array(DhcpOptions), "item")),
      }),
      {
        NextToken: "nextToken",
        DhcpOptions: "dhcpOptionsSet",
      },
    ),
  ),
);

export type DescribeDhcpOptionsResult = typeof DescribeDhcpOptionsResult.Type;

export const CreateTransitGatewayMeteringPolicyEntryResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMeteringPolicyEntry: optionalKey(
            TransitGatewayMeteringPolicyEntry,
          ),
        }),
        {
          TransitGatewayMeteringPolicyEntry:
            "transitGatewayMeteringPolicyEntry",
        },
      ),
    ),
  );

export type CreateTransitGatewayMeteringPolicyEntryResult =
  typeof CreateTransitGatewayMeteringPolicyEntryResult.Type;

export const DeleteTransitGatewayMeteringPolicyEntryResult =
  CreateTransitGatewayMeteringPolicyEntryResult;

export type DeleteTransitGatewayMeteringPolicyEntryResult =
  typeof DeleteTransitGatewayMeteringPolicyEntryResult.Type;

export const GetTransitGatewayMeteringPolicyEntriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMeteringPolicyEntries: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayMeteringPolicyEntry), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayMeteringPolicyEntries:
            "transitGatewayMeteringPolicyEntries",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayMeteringPolicyEntriesResult =
  typeof GetTransitGatewayMeteringPolicyEntriesResult.Type;

export const CreateTransitGatewayPrefixListReferenceResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPrefixListReference: optionalKey(
            TransitGatewayPrefixListReference,
          ),
        }),
        {
          TransitGatewayPrefixListReference:
            "transitGatewayPrefixListReference",
        },
      ),
    ),
  );

export type CreateTransitGatewayPrefixListReferenceResult =
  typeof CreateTransitGatewayPrefixListReferenceResult.Type;

export const DeleteTransitGatewayPrefixListReferenceResult =
  CreateTransitGatewayPrefixListReferenceResult;

export type DeleteTransitGatewayPrefixListReferenceResult =
  typeof DeleteTransitGatewayPrefixListReferenceResult.Type;

export const GetTransitGatewayPrefixListReferencesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPrefixListReferences: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayPrefixListReference), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayPrefixListReferences:
            "transitGatewayPrefixListReferenceSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayPrefixListReferencesResult =
  typeof GetTransitGatewayPrefixListReferencesResult.Type;

export const ModifyTransitGatewayPrefixListReferenceResult =
  CreateTransitGatewayPrefixListReferenceResult;

export type ModifyTransitGatewayPrefixListReferenceResult =
  typeof ModifyTransitGatewayPrefixListReferenceResult.Type;

export const CreateTransitGatewayRouteResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Route: optionalKey(TransitGatewayRoute),
        }),
        {
          Route: "route",
        },
      ),
    ),
);

export type CreateTransitGatewayRouteResult =
  typeof CreateTransitGatewayRouteResult.Type;

export const DeleteTransitGatewayRouteResult = CreateTransitGatewayRouteResult;

export type DeleteTransitGatewayRouteResult =
  typeof DeleteTransitGatewayRouteResult.Type;

export const ReplaceTransitGatewayRouteResult = CreateTransitGatewayRouteResult;

export type ReplaceTransitGatewayRouteResult =
  typeof ReplaceTransitGatewayRouteResult.Type;

export const SearchTransitGatewayRoutesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Routes: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayRoute), "item"),
          ),
          AdditionalRoutesAvailable: optionalKey(Schema_Boolean),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Routes: "routeSet",
          AdditionalRoutesAvailable: "additionalRoutesAvailable",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type SearchTransitGatewayRoutesResult =
  typeof SearchTransitGatewayRoutesResult.Type;

export const DescribeClientVpnTargetNetworksResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientVpnTargetNetworks: optionalKey(
            awsXmlList(Schema_Array(TargetNetwork), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ClientVpnTargetNetworks: "clientVpnTargetNetworks",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeClientVpnTargetNetworksResult =
  typeof DescribeClientVpnTargetNetworksResult.Type;

export const AdvertiseByoipCidrResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ByoipCidr: optionalKey(ByoipCidr),
      }),
      {
        ByoipCidr: "byoipCidr",
      },
    ),
  ),
);

export type AdvertiseByoipCidrResult = typeof AdvertiseByoipCidrResult.Type;

export const DeprovisionByoipCidrResult = AdvertiseByoipCidrResult;

export type DeprovisionByoipCidrResult = typeof DeprovisionByoipCidrResult.Type;

export const DescribeByoipCidrsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ByoipCidrs: optionalKey(awsXmlList(Schema_Array(ByoipCidr), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        ByoipCidrs: "byoipCidrSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeByoipCidrsResult = typeof DescribeByoipCidrsResult.Type;

export const MoveByoipCidrToIpamResult = AdvertiseByoipCidrResult;

export type MoveByoipCidrToIpamResult = typeof MoveByoipCidrToIpamResult.Type;

export const ProvisionByoipCidrResult = AdvertiseByoipCidrResult;

export type ProvisionByoipCidrResult = typeof ProvisionByoipCidrResult.Type;

export const WithdrawByoipCidrResult = AdvertiseByoipCidrResult;

export type WithdrawByoipCidrResult = typeof WithdrawByoipCidrResult.Type;

export const AcceptTransitGatewaySseConnectAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachment: optionalKey(TransitGatewayAttachment),
        }),
        {
          TransitGatewayAttachment: "transitGatewayAttachment",
        },
      ),
    ),
  );

export type AcceptTransitGatewaySseConnectAttachmentResult =
  typeof AcceptTransitGatewaySseConnectAttachmentResult.Type;

export const DescribeTransitGatewayAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachments: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayAttachment), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayAttachments: "transitGatewayAttachments",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayAttachmentsResult =
  typeof DescribeTransitGatewayAttachmentsResult.Type;

export const RejectTransitGatewaySseConnectAttachmentResult =
  AcceptTransitGatewaySseConnectAttachmentResult;

export type RejectTransitGatewaySseConnectAttachmentResult =
  typeof RejectTransitGatewaySseConnectAttachmentResult.Type;

export const AttachVerifiedAccessTrustProviderResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessTrustProvider: optionalKey(VerifiedAccessTrustProvider),
          VerifiedAccessInstance: optionalKey(VerifiedAccessInstance),
        }),
        {
          VerifiedAccessTrustProvider: "verifiedAccessTrustProvider",
          VerifiedAccessInstance: "verifiedAccessInstance",
        },
      ),
    ),
  );

export type AttachVerifiedAccessTrustProviderResult =
  typeof AttachVerifiedAccessTrustProviderResult.Type;

export const CreateVerifiedAccessInstanceResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessInstance: optionalKey(VerifiedAccessInstance),
        }),
        {
          VerifiedAccessInstance: "verifiedAccessInstance",
        },
      ),
    ),
  );

export type CreateVerifiedAccessInstanceResult =
  typeof CreateVerifiedAccessInstanceResult.Type;

export const DeleteVerifiedAccessInstanceResult =
  CreateVerifiedAccessInstanceResult;

export type DeleteVerifiedAccessInstanceResult =
  typeof DeleteVerifiedAccessInstanceResult.Type;

export const DescribeVerifiedAccessInstancesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessInstances: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessInstance), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VerifiedAccessInstances: "verifiedAccessInstanceSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVerifiedAccessInstancesResult =
  typeof DescribeVerifiedAccessInstancesResult.Type;

export const DetachVerifiedAccessTrustProviderResult =
  AttachVerifiedAccessTrustProviderResult;

export type DetachVerifiedAccessTrustProviderResult =
  typeof DetachVerifiedAccessTrustProviderResult.Type;

export const ModifyVerifiedAccessInstanceResult =
  CreateVerifiedAccessInstanceResult;

export type ModifyVerifiedAccessInstanceResult =
  typeof ModifyVerifiedAccessInstanceResult.Type;

export const CreateVpnGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpnGateway: optionalKey(VpnGateway),
      }),
      {
        VpnGateway: "vpnGateway",
      },
    ),
  ),
);

export type CreateVpnGatewayResult = typeof CreateVpnGatewayResult.Type;

export const DescribeVpnGatewaysResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpnGateways: optionalKey(awsXmlList(Schema_Array(VpnGateway), "item")),
      }),
      {
        VpnGateways: "vpnGatewaySet",
      },
    ),
  ),
);

export type DescribeVpnGatewaysResult = typeof DescribeVpnGatewaysResult.Type;

export const CreateEgressOnlyInternetGatewayResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientToken: optionalKey(Schema_String),
          EgressOnlyInternetGateway: optionalKey(EgressOnlyInternetGateway),
        }),
        {
          ClientToken: "clientToken",
          EgressOnlyInternetGateway: "egressOnlyInternetGateway",
        },
      ),
    ),
  );

export type CreateEgressOnlyInternetGatewayResult =
  typeof CreateEgressOnlyInternetGatewayResult.Type;

export const DescribeEgressOnlyInternetGatewaysResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EgressOnlyInternetGateways: optionalKey(
            awsXmlList(Schema_Array(EgressOnlyInternetGateway), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          EgressOnlyInternetGateways: "egressOnlyInternetGatewaySet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeEgressOnlyInternetGatewaysResult =
  typeof DescribeEgressOnlyInternetGatewaysResult.Type;

export const CreateInternetGatewayResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InternetGateway: optionalKey(InternetGateway),
        }),
        {
          InternetGateway: "internetGateway",
        },
      ),
    ),
);

export type CreateInternetGatewayResult =
  typeof CreateInternetGatewayResult.Type;

export const DescribeInternetGatewaysResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InternetGateways: optionalKey(
            awsXmlList(Schema_Array(InternetGateway), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InternetGateways: "internetGatewaySet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeInternetGatewaysResult =
  typeof DescribeInternetGatewaysResult.Type;

export const DescribeSecondaryInterfacesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryInterfaces: optionalKey(
            awsXmlList(Schema_Array(SecondaryInterface), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecondaryInterfaces: "secondaryInterfaceSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSecondaryInterfacesResult =
  typeof DescribeSecondaryInterfacesResult.Type;

export const DescribeClientVpnAuthorizationRulesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AuthorizationRules: optionalKey(
            awsXmlList(Schema_Array(AuthorizationRule), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          AuthorizationRules: "authorizationRule",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeClientVpnAuthorizationRulesResult =
  typeof DescribeClientVpnAuthorizationRulesResult.Type;

export const DescribeCapacityReservationBillingRequestsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          CapacityReservationBillingRequests: optionalKey(
            awsXmlList(Schema_Array(CapacityReservationBillingRequest), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          CapacityReservationBillingRequests:
            "capacityReservationBillingRequestSet",
        },
      ),
    ),
  );

export type DescribeCapacityReservationBillingRequestsResult =
  typeof DescribeCapacityReservationBillingRequestsResult.Type;

export const DescribeClientVpnRoutesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Routes: optionalKey(awsXmlList(Schema_Array(ClientVpnRoute), "item")),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Routes: "routes",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeClientVpnRoutesResult =
  typeof DescribeClientVpnRoutesResult.Type;

export const CreateTrafficMirrorFilterResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilter: optionalKey(TrafficMirrorFilter),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorFilter: "trafficMirrorFilter",
          ClientToken: "clientToken",
        },
      ),
    ),
);

export type CreateTrafficMirrorFilterResult =
  typeof CreateTrafficMirrorFilterResult.Type;

export const DescribeTrafficMirrorFiltersResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilters: optionalKey(
            awsXmlList(Schema_Array(TrafficMirrorFilter), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TrafficMirrorFilters: "trafficMirrorFilterSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTrafficMirrorFiltersResult =
  typeof DescribeTrafficMirrorFiltersResult.Type;

export const ModifyTrafficMirrorFilterNetworkServicesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrafficMirrorFilter: optionalKey(TrafficMirrorFilter),
        }),
        {
          TrafficMirrorFilter: "trafficMirrorFilter",
        },
      ),
    ),
  );

export type ModifyTrafficMirrorFilterNetworkServicesResult =
  typeof ModifyTrafficMirrorFilterNetworkServicesResult.Type;

export const CopyVolumesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Volumes: optionalKey(awsXmlList(Schema_Array(Volume), "item")),
      }),
      {
        Volumes: "volumeSet",
      },
    ),
  ),
);

export type CopyVolumesResult = typeof CopyVolumesResult.Type;

export const DescribeVolumesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Volumes: optionalKey(awsXmlList(Schema_Array(Volume), "item")),
      }),
      {
        NextToken: "nextToken",
        Volumes: "volumeSet",
      },
    ),
  ),
);

export type DescribeVolumesResult = typeof DescribeVolumesResult.Type;

export const DescribeVolumesModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          VolumesModifications: optionalKey(
            awsXmlList(Schema_Array(VolumeModification), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          VolumesModifications: "volumeModificationSet",
        },
      ),
    ),
  );

export type DescribeVolumesModificationsResult =
  typeof DescribeVolumesModificationsResult.Type;

export const ModifyVolumeResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VolumeModification: optionalKey(VolumeModification),
      }),
      {
        VolumeModification: "volumeModification",
      },
    ),
  ),
);

export type ModifyVolumeResult = typeof ModifyVolumeResult.Type;

export const ListVolumesInRecycleBinResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Volumes: optionalKey(
            awsXmlList(Schema_Array(VolumeRecycleBinInfo), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Volumes: "volumeSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type ListVolumesInRecycleBinResult =
  typeof ListVolumesInRecycleBinResult.Type;

export const DescribeFpgaImageAttributeResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FpgaImageAttribute: optionalKey(FpgaImageAttribute),
        }),
        {
          FpgaImageAttribute: "fpgaImageAttribute",
        },
      ),
    ),
  );

export type DescribeFpgaImageAttributeResult =
  typeof DescribeFpgaImageAttributeResult.Type;

export const ModifyFpgaImageAttributeResult = DescribeFpgaImageAttributeResult;

export type ModifyFpgaImageAttributeResult =
  typeof ModifyFpgaImageAttributeResult.Type;

export const GetAllowedImagesSettingsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(Schema_String),
          ImageCriteria: optionalKey(
            awsXmlList(Schema_Array(ImageCriterion), "item"),
          ),
          ManagedBy: optionalKey(ManagedBy),
        }),
        {
          State: "state",
          ImageCriteria: "imageCriterionSet",
          ManagedBy: "managedBy",
        },
      ),
    ),
);

export type GetAllowedImagesSettingsResult =
  typeof GetAllowedImagesSettingsResult.Type;

export const DescribeImportImageTasksResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ImportImageTasks: optionalKey(
            awsXmlList(Schema_Array(ImportImageTask), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ImportImageTasks: "importImageTaskSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeImportImageTasksResult =
  typeof DescribeImportImageTasksResult.Type;

export const DescribeImportSnapshotTasksResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ImportSnapshotTasks: optionalKey(
            awsXmlList(Schema_Array(ImportSnapshotTask), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ImportSnapshotTasks: "importSnapshotTaskSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeImportSnapshotTasksResult =
  typeof DescribeImportSnapshotTasksResult.Type;

export const DescribeVpcEndpointConnectionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcEndpointConnections: optionalKey(
            awsXmlList(Schema_Array(VpcEndpointConnection), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VpcEndpointConnections: "vpcEndpointConnectionSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcEndpointConnectionsResult =
  typeof DescribeVpcEndpointConnectionsResult.Type;

export const DescribeStaleSecurityGroupsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          StaleSecurityGroupSet: optionalKey(
            awsXmlList(Schema_Array(StaleSecurityGroup), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          StaleSecurityGroupSet: "staleSecurityGroupSet",
        },
      ),
    ),
  );

export type DescribeStaleSecurityGroupsResult =
  typeof DescribeStaleSecurityGroupsResult.Type;

export const DescribeSecurityGroupsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          SecurityGroups: optionalKey(
            awsXmlList(Schema_Array(SecurityGroup), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          SecurityGroups: "securityGroupInfo",
        },
      ),
    ),
);

export type DescribeSecurityGroupsResult =
  typeof DescribeSecurityGroupsResult.Type;

export const AcceptTransitGatewayMulticastDomainAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Associations: optionalKey(TransitGatewayMulticastDomainAssociations),
        }),
        {
          Associations: "associations",
        },
      ),
    ),
  );

export type AcceptTransitGatewayMulticastDomainAssociationsResult =
  typeof AcceptTransitGatewayMulticastDomainAssociationsResult.Type;

export const AssociateTransitGatewayMulticastDomainResult =
  AcceptTransitGatewayMulticastDomainAssociationsResult;

export type AssociateTransitGatewayMulticastDomainResult =
  typeof AssociateTransitGatewayMulticastDomainResult.Type;

export const DisassociateTransitGatewayMulticastDomainResult =
  AcceptTransitGatewayMulticastDomainAssociationsResult;

export type DisassociateTransitGatewayMulticastDomainResult =
  typeof DisassociateTransitGatewayMulticastDomainResult.Type;

export const RejectTransitGatewayMulticastDomainAssociationsResult =
  AcceptTransitGatewayMulticastDomainAssociationsResult;

export type RejectTransitGatewayMulticastDomainAssociationsResult =
  typeof RejectTransitGatewayMulticastDomainAssociationsResult.Type;

export const GetTransitGatewayMulticastDomainAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MulticastDomainAssociations: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayMulticastDomainAssociation),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          MulticastDomainAssociations: "multicastDomainAssociations",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayMulticastDomainAssociationsResult =
  typeof GetTransitGatewayMulticastDomainAssociationsResult.Type;

export const AcceptTransitGatewayPeeringAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPeeringAttachment: optionalKey(
            TransitGatewayPeeringAttachment,
          ),
        }),
        {
          TransitGatewayPeeringAttachment: "transitGatewayPeeringAttachment",
        },
      ),
    ),
  );

export type AcceptTransitGatewayPeeringAttachmentResult =
  typeof AcceptTransitGatewayPeeringAttachmentResult.Type;

export const CreateTransitGatewayPeeringAttachmentResult =
  AcceptTransitGatewayPeeringAttachmentResult;

export type CreateTransitGatewayPeeringAttachmentResult =
  typeof CreateTransitGatewayPeeringAttachmentResult.Type;

export const DeleteTransitGatewayPeeringAttachmentResult =
  AcceptTransitGatewayPeeringAttachmentResult;

export type DeleteTransitGatewayPeeringAttachmentResult =
  typeof DeleteTransitGatewayPeeringAttachmentResult.Type;

export const DescribeTransitGatewayPeeringAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPeeringAttachments: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayPeeringAttachment), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayPeeringAttachments: "transitGatewayPeeringAttachments",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayPeeringAttachmentsResult =
  typeof DescribeTransitGatewayPeeringAttachmentsResult.Type;

export const ModifyTransitGatewayPeeringAttachmentResult =
  AcceptTransitGatewayPeeringAttachmentResult;

export type ModifyTransitGatewayPeeringAttachmentResult =
  typeof ModifyTransitGatewayPeeringAttachmentResult.Type;

export const RejectTransitGatewayPeeringAttachmentResult =
  AcceptTransitGatewayPeeringAttachmentResult;

export type RejectTransitGatewayPeeringAttachmentResult =
  typeof RejectTransitGatewayPeeringAttachmentResult.Type;

export const AcceptTransitGatewayVpcAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayVpcAttachment: optionalKey(TransitGatewayVpcAttachment),
        }),
        {
          TransitGatewayVpcAttachment: "transitGatewayVpcAttachment",
        },
      ),
    ),
  );

export type AcceptTransitGatewayVpcAttachmentResult =
  typeof AcceptTransitGatewayVpcAttachmentResult.Type;

export const CreateTransitGatewayVpcAttachmentResult =
  AcceptTransitGatewayVpcAttachmentResult;

export type CreateTransitGatewayVpcAttachmentResult =
  typeof CreateTransitGatewayVpcAttachmentResult.Type;

export const DeleteTransitGatewayVpcAttachmentResult =
  AcceptTransitGatewayVpcAttachmentResult;

export type DeleteTransitGatewayVpcAttachmentResult =
  typeof DeleteTransitGatewayVpcAttachmentResult.Type;

export const DescribeTransitGatewayVpcAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayVpcAttachments: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayVpcAttachment), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayVpcAttachments: "transitGatewayVpcAttachments",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayVpcAttachmentsResult =
  typeof DescribeTransitGatewayVpcAttachmentsResult.Type;

export const ModifyTransitGatewayVpcAttachmentResult =
  AcceptTransitGatewayVpcAttachmentResult;

export type ModifyTransitGatewayVpcAttachmentResult =
  typeof ModifyTransitGatewayVpcAttachmentResult.Type;

export const RejectTransitGatewayVpcAttachmentResult =
  AcceptTransitGatewayVpcAttachmentResult;

export type RejectTransitGatewayVpcAttachmentResult =
  typeof RejectTransitGatewayVpcAttachmentResult.Type;

export const AssociateInstanceEventWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceEventWindow: optionalKey(InstanceEventWindow),
        }),
        {
          InstanceEventWindow: "instanceEventWindow",
        },
      ),
    ),
  );

export type AssociateInstanceEventWindowResult =
  typeof AssociateInstanceEventWindowResult.Type;

export const CreateInstanceEventWindowResult =
  AssociateInstanceEventWindowResult;

export type CreateInstanceEventWindowResult =
  typeof CreateInstanceEventWindowResult.Type;

export const DescribeInstanceEventWindowsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceEventWindows: optionalKey(
            awsXmlList(Schema_Array(InstanceEventWindow), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceEventWindows: "instanceEventWindowSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeInstanceEventWindowsResult =
  typeof DescribeInstanceEventWindowsResult.Type;

export const DisassociateInstanceEventWindowResult =
  AssociateInstanceEventWindowResult;

export type DisassociateInstanceEventWindowResult =
  typeof DisassociateInstanceEventWindowResult.Type;

export const ModifyInstanceEventWindowResult =
  AssociateInstanceEventWindowResult;

export type ModifyInstanceEventWindowResult =
  typeof ModifyInstanceEventWindowResult.Type;

export const AssociateSubnetCidrBlockResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6CidrBlockAssociation: optionalKey(SubnetIpv6CidrBlockAssociation),
          SubnetId: optionalKey(Schema_String),
        }),
        {
          Ipv6CidrBlockAssociation: "ipv6CidrBlockAssociation",
          SubnetId: "subnetId",
        },
      ),
    ),
);

export type AssociateSubnetCidrBlockResult =
  typeof AssociateSubnetCidrBlockResult.Type;

export const DisassociateSubnetCidrBlockResult = AssociateSubnetCidrBlockResult;

export type DisassociateSubnetCidrBlockResult =
  typeof DisassociateSubnetCidrBlockResult.Type;

export const AssociateVpcCidrBlockResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6CidrBlockAssociation: optionalKey(VpcIpv6CidrBlockAssociation),
          CidrBlockAssociation: optionalKey(VpcCidrBlockAssociation),
          VpcId: optionalKey(Schema_String),
        }),
        {
          Ipv6CidrBlockAssociation: "ipv6CidrBlockAssociation",
          CidrBlockAssociation: "cidrBlockAssociation",
          VpcId: "vpcId",
        },
      ),
    ),
);

export type AssociateVpcCidrBlockResult =
  typeof AssociateVpcCidrBlockResult.Type;

export const DisassociateVpcCidrBlockResult = AssociateVpcCidrBlockResult;

export type DisassociateVpcCidrBlockResult =
  typeof DisassociateVpcCidrBlockResult.Type;

export const BundleInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        BundleTask: optionalKey(BundleTask),
      }),
      {
        BundleTask: "bundleInstanceTask",
      },
    ),
  ),
);

export type BundleInstanceResult = typeof BundleInstanceResult.Type;

export const CancelBundleTaskResult = BundleInstanceResult;

export type CancelBundleTaskResult = typeof CancelBundleTaskResult.Type;

export const DescribeBundleTasksResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        BundleTasks: optionalKey(awsXmlList(Schema_Array(BundleTask), "item")),
      }),
      {
        BundleTasks: "bundleInstanceTasksSet",
      },
    ),
  ),
);

export type DescribeBundleTasksResult = typeof DescribeBundleTasksResult.Type;

export const CancelReservedInstancesListingResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReservedInstancesListings: optionalKey(
            awsXmlList(Schema_Array(ReservedInstancesListing), "item"),
          ),
        }),
        {
          ReservedInstancesListings: "reservedInstancesListingsSet",
        },
      ),
    ),
  );

export type CancelReservedInstancesListingResult =
  typeof CancelReservedInstancesListingResult.Type;

export const CreateReservedInstancesListingResult =
  CancelReservedInstancesListingResult;

export type CreateReservedInstancesListingResult =
  typeof CreateReservedInstancesListingResult.Type;

export const DescribeReservedInstancesListingsResult =
  CancelReservedInstancesListingResult;

export type DescribeReservedInstancesListingsResult =
  typeof DescribeReservedInstancesListingsResult.Type;

export const CancelSpotFleetRequestsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SuccessfulFleetRequests: optionalKey(
            awsXmlList(
              Schema_Array(CancelSpotFleetRequestsSuccessItem),
              "item",
            ),
          ),
          UnsuccessfulFleetRequests: optionalKey(
            awsXmlList(Schema_Array(CancelSpotFleetRequestsErrorItem), "item"),
          ),
        }),
        {
          SuccessfulFleetRequests: "successfulFleetRequestSet",
          UnsuccessfulFleetRequests: "unsuccessfulFleetRequestSet",
        },
      ),
    ),
);

export type CancelSpotFleetRequestsResponse =
  typeof CancelSpotFleetRequestsResponse.Type;

export const CreateApplicationStatusCheckResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ApplicationStatusCheck: optionalKey(
            ApplicationStatusCheckResponseObject,
          ),
        }),
        {
          ApplicationStatusCheck: "applicationStatusCheck",
        },
      ),
    ),
  );

export type CreateApplicationStatusCheckResult =
  typeof CreateApplicationStatusCheckResult.Type;

export const DeleteApplicationStatusCheckResult =
  CreateApplicationStatusCheckResult;

export type DeleteApplicationStatusCheckResult =
  typeof DeleteApplicationStatusCheckResult.Type;

export const DescribeApplicationStatusChecksResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ApplicationStatusChecks: optionalKey(
            awsXmlList(
              Schema_Array(ApplicationStatusCheckResponseObject),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ApplicationStatusChecks: "applicationStatusCheckSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeApplicationStatusChecksResult =
  typeof DescribeApplicationStatusChecksResult.Type;

export const ModifyApplicationStatusCheckResult =
  CreateApplicationStatusCheckResult;

export type ModifyApplicationStatusCheckResult =
  typeof ModifyApplicationStatusCheckResult.Type;

export const CreateCapacityReservationResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservation: optionalKey(CapacityReservation),
        }),
        {
          CapacityReservation: "capacityReservation",
        },
      ),
    ),
);

export type CreateCapacityReservationResult =
  typeof CreateCapacityReservationResult.Type;

export const CreateCapacityReservationBySplittingResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SourceCapacityReservation: optionalKey(CapacityReservation),
          DestinationCapacityReservation: optionalKey(CapacityReservation),
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        }),
        {
          SourceCapacityReservation: "sourceCapacityReservation",
          DestinationCapacityReservation: "destinationCapacityReservation",
          InstanceCount: "instanceCount",
        },
      ),
    ),
  );

export type CreateCapacityReservationBySplittingResult =
  typeof CreateCapacityReservationBySplittingResult.Type;

export const DescribeCapacityReservationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          CapacityReservations: optionalKey(
            awsXmlList(Schema_Array(CapacityReservation), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          CapacityReservations: "capacityReservationSet",
        },
      ),
    ),
  );

export type DescribeCapacityReservationsResult =
  typeof DescribeCapacityReservationsResult.Type;

export const MoveCapacityReservationInstancesResult =
  CreateCapacityReservationBySplittingResult;

export type MoveCapacityReservationInstancesResult =
  typeof MoveCapacityReservationInstancesResult.Type;

export const PurchaseCapacityBlockResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservation: optionalKey(CapacityReservation),
          CapacityBlocks: optionalKey(
            awsXmlList(Schema_Array(CapacityBlock), "item"),
          ),
          CapacityReservations: optionalKey(
            awsXmlList(Schema_Array(CapacityReservation), "item"),
          ),
        }),
        {
          CapacityReservation: "capacityReservation",
          CapacityBlocks: "capacityBlockSet",
          CapacityReservations: "capacityReservationSet",
        },
      ),
    ),
);

export type PurchaseCapacityBlockResult =
  typeof PurchaseCapacityBlockResult.Type;

export const CreateCapacityReservationCancellationQuoteResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationCancellationQuote: optionalKey(
            CapacityReservationCancellationQuote,
          ),
        }),
        {
          CapacityReservationCancellationQuote:
            "capacityReservationCancellationQuote",
        },
      ),
    ),
  );

export type CreateCapacityReservationCancellationQuoteResult =
  typeof CreateCapacityReservationCancellationQuoteResult.Type;

export const DescribeCapacityReservationCancellationQuotesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationCancellationQuotes: optionalKey(
            awsXmlList(
              Schema_Array(CapacityReservationCancellationQuote),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityReservationCancellationQuotes:
            "capacityReservationCancellationQuoteSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityReservationCancellationQuotesResult =
  typeof DescribeCapacityReservationCancellationQuotesResult.Type;

export const CreateCapacityReservationDateChangeQuoteResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationModificationQuote: optionalKey(
            CapacityReservationModificationQuote,
          ),
        }),
        {
          CapacityReservationModificationQuote:
            "capacityReservationModificationQuote",
        },
      ),
    ),
  );

export type CreateCapacityReservationDateChangeQuoteResult =
  typeof CreateCapacityReservationDateChangeQuoteResult.Type;

export const DescribeCapacityReservationDateChangeQuotesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationModificationQuotes: optionalKey(
            awsXmlList(
              Schema_Array(CapacityReservationModificationQuote),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityReservationModificationQuotes:
            "capacityReservationModificationQuoteSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityReservationDateChangeQuotesResult =
  typeof DescribeCapacityReservationDateChangeQuotesResult.Type;

export const CreateDelegateMacVolumeOwnershipTaskResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MacModificationTask: optionalKey(MacModificationTask),
        }),
        {
          MacModificationTask: "macModificationTask",
        },
      ),
    ),
  );

export type CreateDelegateMacVolumeOwnershipTaskResult =
  typeof CreateDelegateMacVolumeOwnershipTaskResult.Type;

export const CreateMacSystemIntegrityProtectionModificationTaskResult =
  CreateDelegateMacVolumeOwnershipTaskResult;

export type CreateMacSystemIntegrityProtectionModificationTaskResult =
  typeof CreateMacSystemIntegrityProtectionModificationTaskResult.Type;

export const DescribeMacModificationTasksResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MacModificationTasks: optionalKey(
            awsXmlList(Schema_Array(MacModificationTask), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          MacModificationTasks: "macModificationTaskSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeMacModificationTasksResult =
  typeof DescribeMacModificationTasksResult.Type;

export const CreateInstanceConnectEndpointResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceConnectEndpoint: optionalKey(Ec2InstanceConnectEndpoint),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          InstanceConnectEndpoint: "instanceConnectEndpoint",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateInstanceConnectEndpointResult =
  typeof CreateInstanceConnectEndpointResult.Type;

export const DeleteInstanceConnectEndpointResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceConnectEndpoint: optionalKey(Ec2InstanceConnectEndpoint),
        }),
        {
          InstanceConnectEndpoint: "instanceConnectEndpoint",
        },
      ),
    ),
  );

export type DeleteInstanceConnectEndpointResult =
  typeof DeleteInstanceConnectEndpointResult.Type;

export const DescribeInstanceConnectEndpointsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceConnectEndpoints: optionalKey(
            awsXmlList(Schema_Array(Ec2InstanceConnectEndpoint), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceConnectEndpoints: "instanceConnectEndpointSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeInstanceConnectEndpointsResult =
  typeof DescribeInstanceConnectEndpointsResult.Type;

export const CreateInstanceExportTaskResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ExportTask: optionalKey(ExportTask),
        }),
        {
          ExportTask: "exportTask",
        },
      ),
    ),
);

export type CreateInstanceExportTaskResult =
  typeof CreateInstanceExportTaskResult.Type;

export const DescribeExportTasksResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ExportTasks: optionalKey(awsXmlList(Schema_Array(ExportTask), "item")),
      }),
      {
        ExportTasks: "exportTaskSet",
      },
    ),
  ),
);

export type DescribeExportTasksResult = typeof DescribeExportTasksResult.Type;

export const CreateIpamPoolResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamPool: optionalKey(IpamPool),
      }),
      {
        IpamPool: "ipamPool",
      },
    ),
  ),
);

export type CreateIpamPoolResult = typeof CreateIpamPoolResult.Type;

export const DeleteIpamPoolResult = CreateIpamPoolResult;

export type DeleteIpamPoolResult = typeof DeleteIpamPoolResult.Type;

export const DescribeIpamPoolsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        IpamPools: optionalKey(awsXmlList(Schema_Array(IpamPool), "item")),
      }),
      {
        NextToken: "nextToken",
        IpamPools: "ipamPoolSet",
      },
    ),
  ),
);

export type DescribeIpamPoolsResult = typeof DescribeIpamPoolsResult.Type;

export const ModifyIpamPoolResult = CreateIpamPoolResult;

export type ModifyIpamPoolResult = typeof ModifyIpamPoolResult.Type;

export const CreateIpamScopeResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamScope: optionalKey(IpamScope),
      }),
      {
        IpamScope: "ipamScope",
      },
    ),
  ),
);

export type CreateIpamScopeResult = typeof CreateIpamScopeResult.Type;

export const DeleteIpamScopeResult = CreateIpamScopeResult;

export type DeleteIpamScopeResult = typeof DeleteIpamScopeResult.Type;

export const DescribeIpamScopesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        IpamScopes: optionalKey(awsXmlList(Schema_Array(IpamScope), "item")),
      }),
      {
        NextToken: "nextToken",
        IpamScopes: "ipamScopeSet",
      },
    ),
  ),
);

export type DescribeIpamScopesResult = typeof DescribeIpamScopesResult.Type;

export const ModifyIpamScopeResult = CreateIpamScopeResult;

export type ModifyIpamScopeResult = typeof ModifyIpamScopeResult.Type;

export const CreateNatGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientToken: optionalKey(Schema_String),
        NatGateway: optionalKey(NatGateway),
      }),
      {
        ClientToken: "clientToken",
        NatGateway: "natGateway",
      },
    ),
  ),
);

export type CreateNatGatewayResult = typeof CreateNatGatewayResult.Type;

export const DescribeNatGatewaysResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NatGateways: optionalKey(awsXmlList(Schema_Array(NatGateway), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        NatGateways: "natGatewaySet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeNatGatewaysResult = typeof DescribeNatGatewaysResult.Type;

export const CreateNetworkAclResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkAcl: optionalKey(NetworkAcl),
        ClientToken: optionalKey(Schema_String),
      }),
      {
        NetworkAcl: "networkAcl",
        ClientToken: "clientToken",
      },
    ),
  ),
);

export type CreateNetworkAclResult = typeof CreateNetworkAclResult.Type;

export const DescribeNetworkAclsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkAcls: optionalKey(awsXmlList(Schema_Array(NetworkAcl), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        NetworkAcls: "networkAclSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeNetworkAclsResult = typeof DescribeNetworkAclsResult.Type;

export const CreateNetworkInsightsPathResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsPath: optionalKey(NetworkInsightsPath),
        }),
        {
          NetworkInsightsPath: "networkInsightsPath",
        },
      ),
    ),
);

export type CreateNetworkInsightsPathResult =
  typeof CreateNetworkInsightsPathResult.Type;

export const DescribeNetworkInsightsPathsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsPaths: optionalKey(
            awsXmlList(Schema_Array(NetworkInsightsPath), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsPaths: "networkInsightsPathSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeNetworkInsightsPathsResult =
  typeof DescribeNetworkInsightsPathsResult.Type;

export const CreateNetworkInterfacePermissionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InterfacePermission: optionalKey(NetworkInterfacePermission),
        }),
        {
          InterfacePermission: "interfacePermission",
        },
      ),
    ),
  );

export type CreateNetworkInterfacePermissionResult =
  typeof CreateNetworkInterfacePermissionResult.Type;

export const DescribeNetworkInterfacePermissionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInterfacePermissions: optionalKey(
            awsXmlList(Schema_Array(NetworkInterfacePermission), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NetworkInterfacePermissions: "networkInterfacePermissions",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeNetworkInterfacePermissionsResult =
  typeof DescribeNetworkInterfacePermissionsResult.Type;

export const CreateRouteServerPeerResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteServerPeer: optionalKey(RouteServerPeer),
        }),
        {
          RouteServerPeer: "routeServerPeer",
        },
      ),
    ),
);

export type CreateRouteServerPeerResult =
  typeof CreateRouteServerPeerResult.Type;

export const DeleteRouteServerPeerResult = CreateRouteServerPeerResult;

export type DeleteRouteServerPeerResult =
  typeof DeleteRouteServerPeerResult.Type;

export const DescribeRouteServerPeersResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteServerPeers: optionalKey(
            awsXmlList(Schema_Array(RouteServerPeer), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          RouteServerPeers: "routeServerPeerSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeRouteServerPeersResult =
  typeof DescribeRouteServerPeersResult.Type;

export const CreateSecondaryNetworkResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetwork: optionalKey(SecondaryNetwork),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          SecondaryNetwork: "secondaryNetwork",
          ClientToken: "clientToken",
        },
      ),
    ),
);

export type CreateSecondaryNetworkResult =
  typeof CreateSecondaryNetworkResult.Type;

export const DeleteSecondaryNetworkResult = CreateSecondaryNetworkResult;

export type DeleteSecondaryNetworkResult =
  typeof DeleteSecondaryNetworkResult.Type;

export const DescribeSecondaryNetworksResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworks: optionalKey(
            awsXmlList(Schema_Array(SecondaryNetwork), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecondaryNetworks: "secondaryNetworkSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeSecondaryNetworksResult =
  typeof DescribeSecondaryNetworksResult.Type;

export const CreateSecondarySubnetResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondarySubnet: optionalKey(SecondarySubnet),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          SecondarySubnet: "secondarySubnet",
          ClientToken: "clientToken",
        },
      ),
    ),
);

export type CreateSecondarySubnetResult =
  typeof CreateSecondarySubnetResult.Type;

export const DeleteSecondarySubnetResult = CreateSecondarySubnetResult;

export type DeleteSecondarySubnetResult =
  typeof DeleteSecondarySubnetResult.Type;

export const DescribeSecondarySubnetsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondarySubnets: optionalKey(
            awsXmlList(Schema_Array(SecondarySubnet), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SecondarySubnets: "secondarySubnetSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeSecondarySubnetsResult =
  typeof DescribeSecondarySubnetsResult.Type;

export const CreateTransitGatewayConnectResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayConnect: optionalKey(TransitGatewayConnect),
        }),
        {
          TransitGatewayConnect: "transitGatewayConnect",
        },
      ),
    ),
  );

export type CreateTransitGatewayConnectResult =
  typeof CreateTransitGatewayConnectResult.Type;

export const DeleteTransitGatewayConnectResult =
  CreateTransitGatewayConnectResult;

export type DeleteTransitGatewayConnectResult =
  typeof DeleteTransitGatewayConnectResult.Type;

export const DescribeTransitGatewayConnectsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayConnects: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayConnect), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayConnects: "transitGatewayConnectSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayConnectsResult =
  typeof DescribeTransitGatewayConnectsResult.Type;

export const CreateTransitGatewayMulticastDomainResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomain: optionalKey(
            TransitGatewayMulticastDomain,
          ),
        }),
        {
          TransitGatewayMulticastDomain: "transitGatewayMulticastDomain",
        },
      ),
    ),
  );

export type CreateTransitGatewayMulticastDomainResult =
  typeof CreateTransitGatewayMulticastDomainResult.Type;

export const DeleteTransitGatewayMulticastDomainResult =
  CreateTransitGatewayMulticastDomainResult;

export type DeleteTransitGatewayMulticastDomainResult =
  typeof DeleteTransitGatewayMulticastDomainResult.Type;

export const DescribeTransitGatewayMulticastDomainsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomains: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayMulticastDomain), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayMulticastDomains: "transitGatewayMulticastDomains",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayMulticastDomainsResult =
  typeof DescribeTransitGatewayMulticastDomainsResult.Type;

export const CreateTransitGatewayPolicyTableEntryResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPolicyTableEntry: optionalKey(
            TransitGatewayPolicyTableEntry,
          ),
        }),
        {
          TransitGatewayPolicyTableEntry: "transitGatewayPolicyTableEntry",
        },
      ),
    ),
  );

export type CreateTransitGatewayPolicyTableEntryResult =
  typeof CreateTransitGatewayPolicyTableEntryResult.Type;

export const DeleteTransitGatewayPolicyTableEntryResult =
  CreateTransitGatewayPolicyTableEntryResult;

export type DeleteTransitGatewayPolicyTableEntryResult =
  typeof DeleteTransitGatewayPolicyTableEntryResult.Type;

export const GetTransitGatewayPolicyTableEntriesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPolicyTableEntries: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayPolicyTableEntry), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayPolicyTableEntries: "transitGatewayPolicyTableEntries",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetTransitGatewayPolicyTableEntriesResult =
  typeof GetTransitGatewayPolicyTableEntriesResult.Type;

export const ModifyTransitGatewayPolicyTableEntryResult =
  CreateTransitGatewayPolicyTableEntryResult;

export type ModifyTransitGatewayPolicyTableEntryResult =
  typeof ModifyTransitGatewayPolicyTableEntryResult.Type;

export const CreateVerifiedAccessEndpointResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessEndpoint: optionalKey(VerifiedAccessEndpoint),
        }),
        {
          VerifiedAccessEndpoint: "verifiedAccessEndpoint",
        },
      ),
    ),
  );

export type CreateVerifiedAccessEndpointResult =
  typeof CreateVerifiedAccessEndpointResult.Type;

export const DeleteVerifiedAccessEndpointResult =
  CreateVerifiedAccessEndpointResult;

export type DeleteVerifiedAccessEndpointResult =
  typeof DeleteVerifiedAccessEndpointResult.Type;

export const DescribeVerifiedAccessEndpointsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessEndpoints: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessEndpoint), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VerifiedAccessEndpoints: "verifiedAccessEndpointSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVerifiedAccessEndpointsResult =
  typeof DescribeVerifiedAccessEndpointsResult.Type;

export const ModifyVerifiedAccessEndpointResult =
  CreateVerifiedAccessEndpointResult;

export type ModifyVerifiedAccessEndpointResult =
  typeof ModifyVerifiedAccessEndpointResult.Type;

export const CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRouteTableAssociation: optionalKey(
            VirtualEdgeNetworkGatewayRouteTableAssociation,
          ),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayRouteTableAssociation:
            "virtualEdgeNetworkGatewayRouteTableAssociation",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult =
  typeof CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult.Type;

export const DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult =
  CreateVirtualEdgeNetworkGatewayRouteTableAssociationResult;

export type DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult =
  typeof DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult.Type;

export const DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRouteTableAssociations: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteTableAssociation),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkGatewayRouteTableAssociations:
            "virtualEdgeNetworkGatewayRouteTableAssociationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult =
  typeof DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult.Type;

export const CreateVirtualEdgeNetworkRouteServerPeerResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkRouteServerPeer: optionalKey(
            VirtualEdgeNetworkRouteServerPeer,
          ),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkRouteServerPeer:
            "virtualEdgeNetworkRouteServerPeer",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateVirtualEdgeNetworkRouteServerPeerResult =
  typeof CreateVirtualEdgeNetworkRouteServerPeerResult.Type;

export const DeleteVirtualEdgeNetworkRouteServerPeerResult =
  CreateVirtualEdgeNetworkRouteServerPeerResult;

export type DeleteVirtualEdgeNetworkRouteServerPeerResult =
  typeof DeleteVirtualEdgeNetworkRouteServerPeerResult.Type;

export const DescribeVirtualEdgeNetworkRouteServerPeersResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkRouteServerPeers: optionalKey(
            awsXmlList(Schema_Array(VirtualEdgeNetworkRouteServerPeer), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VirtualEdgeNetworkRouteServerPeers:
            "virtualEdgeNetworkRouteServerPeerSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVirtualEdgeNetworkRouteServerPeersResult =
  typeof DescribeVirtualEdgeNetworkRouteServerPeersResult.Type;

export const CreateVpcEndpointResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpcEndpoint: optionalKey(VpcEndpoint),
        ClientToken: optionalKey(Schema_String),
      }),
      {
        VpcEndpoint: "vpcEndpoint",
        ClientToken: "clientToken",
      },
    ),
  ),
);

export type CreateVpcEndpointResult = typeof CreateVpcEndpointResult.Type;

export const DescribeVpcEndpointsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpcEndpoints: optionalKey(
          awsXmlList(Schema_Array(VpcEndpoint), "item"),
        ),
        NextToken: optionalKey(Schema_String),
      }),
      {
        VpcEndpoints: "vpcEndpointSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeVpcEndpointsResult = typeof DescribeVpcEndpointsResult.Type;

export const CreateVpcEndpointServiceConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ServiceConfiguration: optionalKey(ServiceConfiguration),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          ServiceConfiguration: "serviceConfiguration",
          ClientToken: "clientToken",
        },
      ),
    ),
  );

export type CreateVpcEndpointServiceConfigurationResult =
  typeof CreateVpcEndpointServiceConfigurationResult.Type;

export const DescribeVpcEndpointServiceConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ServiceConfigurations: optionalKey(
            awsXmlList(Schema_Array(ServiceConfiguration), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ServiceConfigurations: "serviceConfigurationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcEndpointServiceConfigurationsResult =
  typeof DescribeVpcEndpointServiceConfigurationsResult.Type;

export const DescribeVpcEndpointServicesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ServiceNames: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          ServiceDetails: optionalKey(
            awsXmlList(Schema_Array(ServiceDetail), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ServiceNames: "serviceNameSet",
          ServiceDetails: "serviceDetailSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcEndpointServicesResult =
  typeof DescribeVpcEndpointServicesResult.Type;

export const DeleteFleetsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SuccessfulFleetDeletions: optionalKey(
          awsXmlList(Schema_Array(DeleteFleetSuccessItem), "item"),
        ),
        UnsuccessfulFleetDeletions: optionalKey(
          awsXmlList(Schema_Array(DeleteFleetErrorItem), "item"),
        ),
      }),
      {
        SuccessfulFleetDeletions: "successfulFleetDeletionSet",
        UnsuccessfulFleetDeletions: "unsuccessfulFleetDeletionSet",
      },
    ),
  ),
);

export type DeleteFleetsResult = typeof DeleteFleetsResult.Type;

export const DeleteLaunchTemplateVersionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SuccessfullyDeletedLaunchTemplateVersions: optionalKey(
            awsXmlList(
              Schema_Array(DeleteLaunchTemplateVersionsResponseSuccessItem),
              "item",
            ),
          ),
          UnsuccessfullyDeletedLaunchTemplateVersions: optionalKey(
            awsXmlList(
              Schema_Array(DeleteLaunchTemplateVersionsResponseErrorItem),
              "item",
            ),
          ),
        }),
        {
          SuccessfullyDeletedLaunchTemplateVersions:
            "successfullyDeletedLaunchTemplateVersionSet",
          UnsuccessfullyDeletedLaunchTemplateVersions:
            "unsuccessfullyDeletedLaunchTemplateVersionSet",
        },
      ),
    ),
  );

export type DeleteLaunchTemplateVersionsResult =
  typeof DeleteLaunchTemplateVersionsResult.Type;

export const DeleteQueuedReservedInstancesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SuccessfulQueuedPurchaseDeletions: optionalKey(
            awsXmlList(Schema_Array(SuccessfulQueuedPurchaseDeletion), "item"),
          ),
          FailedQueuedPurchaseDeletions: optionalKey(
            awsXmlList(Schema_Array(FailedQueuedPurchaseDeletion), "item"),
          ),
        }),
        {
          SuccessfulQueuedPurchaseDeletions:
            "successfulQueuedPurchaseDeletionSet",
          FailedQueuedPurchaseDeletions: "failedQueuedPurchaseDeletionSet",
        },
      ),
    ),
  );

export type DeleteQueuedReservedInstancesResult =
  typeof DeleteQueuedReservedInstancesResult.Type;

export const DeprovisionIpamPoolCidrResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPoolCidr: optionalKey(IpamPoolCidr),
        }),
        {
          IpamPoolCidr: "ipamPoolCidr",
        },
      ),
    ),
);

export type DeprovisionIpamPoolCidrResult =
  typeof DeprovisionIpamPoolCidrResult.Type;

export const GetIpamPoolCidrsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamPoolCidrs: optionalKey(
          awsXmlList(Schema_Array(IpamPoolCidr), "item"),
        ),
        NextToken: optionalKey(Schema_String),
      }),
      {
        IpamPoolCidrs: "ipamPoolCidrSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type GetIpamPoolCidrsResult = typeof GetIpamPoolCidrsResult.Type;

export const ProvisionIpamPoolCidrResult = DeprovisionIpamPoolCidrResult;

export type ProvisionIpamPoolCidrResult =
  typeof ProvisionIpamPoolCidrResult.Type;

export const DescribeAccountVpcEncryptionControlResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AccountVpcEncryptionControl: optionalKey(AccountVpcEncryptionControl),
        }),
        {
          AccountVpcEncryptionControl: "accountVpcEncryptionControl",
        },
      ),
    ),
  );

export type DescribeAccountVpcEncryptionControlResult =
  typeof DescribeAccountVpcEncryptionControlResult.Type;

export const ModifyAccountVpcEncryptionControlResult =
  DescribeAccountVpcEncryptionControlResult;

export type ModifyAccountVpcEncryptionControlResult =
  typeof ModifyAccountVpcEncryptionControlResult.Type;

export const DescribeClientVpnConnectionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Connections: optionalKey(
            awsXmlList(Schema_Array(ClientVpnConnection), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Connections: "connections",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeClientVpnConnectionsResult =
  typeof DescribeClientVpnConnectionsResult.Type;

export const TerminateClientVpnConnectionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientVpnEndpointId: optionalKey(Schema_String),
          Username: optionalKey(Schema_String),
          ConnectionStatuses: optionalKey(
            awsXmlList(Schema_Array(TerminateConnectionStatus), "item"),
          ),
        }),
        {
          ClientVpnEndpointId: "clientVpnEndpointId",
          Username: "username",
          ConnectionStatuses: "connectionStatuses",
        },
      ),
    ),
  );

export type TerminateClientVpnConnectionsResult =
  typeof TerminateClientVpnConnectionsResult.Type;

export const DescribeElasticGpusResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ElasticGpuSet: optionalKey(
          awsXmlList(Schema_Array(ElasticGpus), "item"),
        ),
        MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
        NextToken: optionalKey(Schema_String),
      }),
      {
        ElasticGpuSet: "elasticGpuSet",
        MaxResults: "maxResults",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeElasticGpusResult = typeof DescribeElasticGpusResult.Type;

export const DescribeFlowLogsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FlowLogs: optionalKey(awsXmlList(Schema_Array(FlowLog), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        FlowLogs: "flowLogSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeFlowLogsResult = typeof DescribeFlowLogsResult.Type;

export const DescribeFpgaImagesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FpgaImages: optionalKey(awsXmlList(Schema_Array(FpgaImage), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        FpgaImages: "fpgaImageSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeFpgaImagesResult = typeof DescribeFpgaImagesResult.Type;

export const DescribeHostsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Hosts: optionalKey(awsXmlList(Schema_Array(Host), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        Hosts: "hostSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeHostsResult = typeof DescribeHostsResult.Type;

export const DescribeImageUsageReportsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          ImageUsageReports: optionalKey(
            awsXmlList(Schema_Array(ImageUsageReport), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          ImageUsageReports: "imageUsageReportSet",
        },
      ),
    ),
);

export type DescribeImageUsageReportsResult =
  typeof DescribeImageUsageReportsResult.Type;

export const DescribeInstanceImageMetadataResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceImageMetadata: optionalKey(
            awsXmlList(Schema_Array(InstanceImageMetadata), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceImageMetadata: "instanceImageMetadataSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeInstanceImageMetadataResult =
  typeof DescribeInstanceImageMetadataResult.Type;

export const StartInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        StartingInstances: optionalKey(
          awsXmlList(Schema_Array(InstanceStateChange), "item"),
        ),
      }),
      {
        StartingInstances: "instancesSet",
      },
    ),
  ),
);

export type StartInstancesResult = typeof StartInstancesResult.Type;

export const StopInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        StoppingInstances: optionalKey(
          awsXmlList(Schema_Array(InstanceStateChange), "item"),
        ),
      }),
      {
        StoppingInstances: "instancesSet",
      },
    ),
  ),
);

export type StopInstancesResult = typeof StopInstancesResult.Type;

export const TerminateInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TerminatingInstances: optionalKey(
          awsXmlList(Schema_Array(InstanceStateChange), "item"),
        ),
      }),
      {
        TerminatingInstances: "instancesSet",
      },
    ),
  ),
);

export type TerminateInstancesResult = typeof TerminateInstancesResult.Type;

export const DescribeNetworkInterfaceAttributeResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Attachment: optionalKey(NetworkInterfaceAttachment),
          Description: optionalKey(AttributeValue),
          Groups: optionalKey(
            awsXmlList(Schema_Array(GroupIdentifier), "item"),
          ),
          NetworkInterfaceId: optionalKey(Schema_String),
          SourceDestCheck: optionalKey(AttributeBooleanValue),
          AssociatePublicIpAddress: optionalKey(Schema_Boolean),
        }),
        {
          Attachment: "attachment",
          Description: "description",
          Groups: "groupSet",
          NetworkInterfaceId: "networkInterfaceId",
          SourceDestCheck: "sourceDestCheck",
          AssociatePublicIpAddress: "associatePublicIpAddress",
        },
      ),
    ),
  );

export type DescribeNetworkInterfaceAttributeResult =
  typeof DescribeNetworkInterfaceAttributeResult.Type;

export const DescribeReservedInstancesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReservedInstances: optionalKey(
            awsXmlList(Schema_Array(ReservedInstances), "item"),
          ),
        }),
        {
          ReservedInstances: "reservedInstancesSet",
        },
      ),
    ),
);

export type DescribeReservedInstancesResult =
  typeof DescribeReservedInstancesResult.Type;

export const DescribeReservedInstancesOfferingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          ReservedInstancesOfferings: optionalKey(
            awsXmlList(Schema_Array(ReservedInstancesOffering), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          ReservedInstancesOfferings: "reservedInstancesOfferingsSet",
        },
      ),
    ),
  );

export type DescribeReservedInstancesOfferingsResult =
  typeof DescribeReservedInstancesOfferingsResult.Type;

export const DisableFastSnapshotRestoresResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Successful: optionalKey(
            awsXmlList(
              Schema_Array(DisableFastSnapshotRestoreSuccessItem),
              "item",
            ),
          ),
          Unsuccessful: optionalKey(
            awsXmlList(
              Schema_Array(DisableFastSnapshotRestoreErrorItem),
              "item",
            ),
          ),
        }),
        {
          Successful: "successful",
          Unsuccessful: "unsuccessful",
        },
      ),
    ),
  );

export type DisableFastSnapshotRestoresResult =
  typeof DisableFastSnapshotRestoresResult.Type;

export const EnableFastSnapshotRestoresResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Successful: optionalKey(
            awsXmlList(
              Schema_Array(EnableFastSnapshotRestoreSuccessItem),
              "item",
            ),
          ),
          Unsuccessful: optionalKey(
            awsXmlList(
              Schema_Array(EnableFastSnapshotRestoreErrorItem),
              "item",
            ),
          ),
        }),
        {
          Successful: "successful",
          Unsuccessful: "unsuccessful",
        },
      ),
    ),
  );

export type EnableFastSnapshotRestoresResult =
  typeof EnableFastSnapshotRestoresResult.Type;

export const GetCapacityManagerMetricDataResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MetricDataResults: optionalKey(
            awsXmlList(Schema_Array(MetricDataResult), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          MetricDataResults: "metricDataResultSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetCapacityManagerMetricDataResult =
  typeof GetCapacityManagerMetricDataResult.Type;

export const GetIpamDiscoveredAccountsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamDiscoveredAccounts: optionalKey(
            awsXmlList(Schema_Array(IpamDiscoveredAccount), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamDiscoveredAccounts: "ipamDiscoveredAccountSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type GetIpamDiscoveredAccountsResult =
  typeof GetIpamDiscoveredAccountsResult.Type;

export const GetIpamDiscoveredPublicAddressesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamDiscoveredPublicAddresses: optionalKey(
            awsXmlList(Schema_Array(IpamDiscoveredPublicAddress), "item"),
          ),
          OldestSampleTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          IpamDiscoveredPublicAddresses: "ipamDiscoveredPublicAddressSet",
          OldestSampleTime: "oldestSampleTime",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamDiscoveredPublicAddressesResult =
  typeof GetIpamDiscoveredPublicAddressesResult.Type;

export const GetIpamPrefixListResolverRulesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Rules: optionalKey(
            awsXmlList(Schema_Array(IpamPrefixListResolverRule), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          Rules: "ruleSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetIpamPrefixListResolverRulesResult =
  typeof GetIpamPrefixListResolverRulesResult.Type;

export const GetRouteServerRoutingDatabaseResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AreRoutesPersisted: optionalKey(Schema_Boolean),
          Routes: optionalKey(
            awsXmlList(Schema_Array(RouteServerRoute), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          AreRoutesPersisted: "areRoutesPersisted",
          Routes: "routeSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetRouteServerRoutingDatabaseResult =
  typeof GetRouteServerRoutingDatabaseResult.Type;

export const ModifyInstanceCreditSpecificationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SuccessfulInstanceCreditSpecifications: optionalKey(
            awsXmlList(
              Schema_Array(SuccessfulInstanceCreditSpecificationItem),
              "item",
            ),
          ),
          UnsuccessfulInstanceCreditSpecifications: optionalKey(
            awsXmlList(
              Schema_Array(UnsuccessfulInstanceCreditSpecificationItem),
              "item",
            ),
          ),
        }),
        {
          SuccessfulInstanceCreditSpecifications:
            "successfulInstanceCreditSpecificationSet",
          UnsuccessfulInstanceCreditSpecifications:
            "unsuccessfulInstanceCreditSpecificationSet",
        },
      ),
    ),
  );

export type ModifyInstanceCreditSpecificationResult =
  typeof ModifyInstanceCreditSpecificationResult.Type;

export const MonitorInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceMonitorings: optionalKey(
          awsXmlList(Schema_Array(InstanceMonitoring), "item"),
        ),
      }),
      {
        InstanceMonitorings: "instancesSet",
      },
    ),
  ),
);

export type MonitorInstancesResult = typeof MonitorInstancesResult.Type;

export const UnmonitorInstancesResult = MonitorInstancesResult;

export type UnmonitorInstancesResult = typeof UnmonitorInstancesResult.Type;

export const ImageAttribute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(AttributeValue),
        KernelId: optionalKey(AttributeValue),
        RamdiskId: optionalKey(AttributeValue),
        SriovNetSupport: optionalKey(AttributeValue),
        BootMode: optionalKey(AttributeValue),
        TpmSupport: optionalKey(AttributeValue),
        UefiData: optionalKey(AttributeValue),
        LastLaunchedTime: optionalKey(AttributeValue),
        ImdsSupport: optionalKey(AttributeValue),
        DeregistrationProtection: optionalKey(AttributeValue),
        ImageId: optionalKey(Schema_String),
        LaunchPermissions: optionalKey(
          awsXmlList(Schema_Array(LaunchPermission), "item"),
        ),
        ProductCodes: optionalKey(
          awsXmlList(Schema_Array(ProductCode), "item"),
        ),
        BlockDeviceMappings: optionalKey(
          awsXmlList(Schema_Array(BlockDeviceMapping), "item"),
        ),
      }),
      {
        Description: "description",
        KernelId: "kernel",
        RamdiskId: "ramdisk",
        SriovNetSupport: "sriovNetSupport",
        BootMode: "bootMode",
        TpmSupport: "tpmSupport",
        UefiData: "uefiData",
        LastLaunchedTime: "lastLaunchedTime",
        ImdsSupport: "imdsSupport",
        DeregistrationProtection: "deregistrationProtection",
        ImageId: "imageId",
        LaunchPermissions: "launchPermission",
        ProductCodes: "productCodes",
        BlockDeviceMappings: "blockDeviceMapping",
      },
    ),
  ),
);

export type ImageAttribute = typeof ImageAttribute.Type;

export const InstanceAttribute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        BlockDeviceMappings: optionalKey(
          awsXmlList(Schema_Array(InstanceBlockDeviceMapping), "item"),
        ),
        DisableApiTermination: optionalKey(AttributeBooleanValue),
        EnaSupport: optionalKey(AttributeBooleanValue),
        EnclaveOptions: optionalKey(EnclaveOptions),
        EbsOptimized: optionalKey(AttributeBooleanValue),
        InstanceId: optionalKey(Schema_String),
        InstanceInitiatedShutdownBehavior: optionalKey(AttributeValue),
        InstanceType: optionalKey(AttributeValue),
        KernelId: optionalKey(AttributeValue),
        ProductCodes: optionalKey(
          awsXmlList(Schema_Array(ProductCode), "item"),
        ),
        RamdiskId: optionalKey(AttributeValue),
        RootDeviceName: optionalKey(AttributeValue),
        SourceDestCheck: optionalKey(AttributeBooleanValue),
        SriovNetSupport: optionalKey(AttributeValue),
        UserData: optionalKey(AttributeValue),
        DisableApiStop: optionalKey(AttributeBooleanValue),
        Groups: optionalKey(awsXmlList(Schema_Array(GroupIdentifier), "item")),
      }),
      {
        BlockDeviceMappings: "blockDeviceMapping",
        DisableApiTermination: "disableApiTermination",
        EnaSupport: "enaSupport",
        EnclaveOptions: "enclaveOptions",
        EbsOptimized: "ebsOptimized",
        InstanceId: "instanceId",
        InstanceInitiatedShutdownBehavior: "instanceInitiatedShutdownBehavior",
        InstanceType: "instanceType",
        KernelId: "kernel",
        ProductCodes: "productCodes",
        RamdiskId: "ramdisk",
        RootDeviceName: "rootDeviceName",
        SourceDestCheck: "sourceDestCheck",
        SriovNetSupport: "sriovNetSupport",
        UserData: "userData",
        DisableApiStop: "disableApiStop",
        Groups: "groupSet",
      },
    ),
  ),
);

export type InstanceAttribute = typeof InstanceAttribute.Type;

export const DescribeReservedInstancesModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          ReservedInstancesModifications: optionalKey(
            awsXmlList(Schema_Array(ReservedInstancesModification), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          ReservedInstancesModifications: "reservedInstancesModificationsSet",
        },
      ),
    ),
  );

export type DescribeReservedInstancesModificationsResult =
  typeof DescribeReservedInstancesModificationsResult.Type;

export const AcceptVpcPeeringConnectionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcPeeringConnection: optionalKey(VpcPeeringConnection),
        }),
        {
          VpcPeeringConnection: "vpcPeeringConnection",
        },
      ),
    ),
  );

export type AcceptVpcPeeringConnectionResult =
  typeof AcceptVpcPeeringConnectionResult.Type;

export const CreateVpcPeeringConnectionResult =
  AcceptVpcPeeringConnectionResult;

export type CreateVpcPeeringConnectionResult =
  typeof CreateVpcPeeringConnectionResult.Type;

export const DescribeVpcPeeringConnectionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcPeeringConnections: optionalKey(
            awsXmlList(Schema_Array(VpcPeeringConnection), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VpcPeeringConnections: "vpcPeeringConnectionSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcPeeringConnectionsResult =
  typeof DescribeVpcPeeringConnectionsResult.Type;

export const CreateDefaultSubnetResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Subnet: optionalKey(Subnet),
      }),
      {
        Subnet: "subnet",
      },
    ),
  ),
);

export type CreateDefaultSubnetResult = typeof CreateDefaultSubnetResult.Type;

export const CreateSubnetResult = CreateDefaultSubnetResult;

export type CreateSubnetResult = typeof CreateSubnetResult.Type;

export const DescribeSubnetsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Subnets: optionalKey(awsXmlList(Schema_Array(Subnet), "item")),
      }),
      {
        NextToken: "nextToken",
        Subnets: "subnetSet",
      },
    ),
  ),
);

export type DescribeSubnetsResult = typeof DescribeSubnetsResult.Type;

export const CreateRouteTableResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteTable: optionalKey(RouteTable),
        ClientToken: optionalKey(Schema_String),
      }),
      {
        RouteTable: "routeTable",
        ClientToken: "clientToken",
      },
    ),
  ),
);

export type CreateRouteTableResult = typeof CreateRouteTableResult.Type;

export const DescribeRouteTablesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteTables: optionalKey(awsXmlList(Schema_Array(RouteTable), "item")),
        NextToken: optionalKey(Schema_String),
      }),
      {
        RouteTables: "routeTableSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeRouteTablesResult = typeof DescribeRouteTablesResult.Type;

export const CreateVpcEncryptionControlResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcEncryptionControl: optionalKey(VpcEncryptionControl),
        }),
        {
          VpcEncryptionControl: "vpcEncryptionControl",
        },
      ),
    ),
  );

export type CreateVpcEncryptionControlResult =
  typeof CreateVpcEncryptionControlResult.Type;

export const DeleteVpcEncryptionControlResult =
  CreateVpcEncryptionControlResult;

export type DeleteVpcEncryptionControlResult =
  typeof DeleteVpcEncryptionControlResult.Type;

export const DescribeVpcEncryptionControlsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpcEncryptionControls: optionalKey(
            awsXmlList(Schema_Array(VpcEncryptionControl), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          VpcEncryptionControls: "vpcEncryptionControlSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVpcEncryptionControlsResult =
  typeof DescribeVpcEncryptionControlsResult.Type;

export const ModifyVpcEncryptionControlResult =
  CreateVpcEncryptionControlResult;

export type ModifyVpcEncryptionControlResult =
  typeof ModifyVpcEncryptionControlResult.Type;

export const CreateNetworkInterfaceResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInterface: optionalKey(NetworkInterface),
          ClientToken: optionalKey(Schema_String),
        }),
        {
          NetworkInterface: "networkInterface",
          ClientToken: "clientToken",
        },
      ),
    ),
);

export type CreateNetworkInterfaceResult =
  typeof CreateNetworkInterfaceResult.Type;

export const DescribeNetworkInterfacesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInterfaces: optionalKey(
            awsXmlList(Schema_Array(NetworkInterface), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NetworkInterfaces: "networkInterfaceSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeNetworkInterfacesResult =
  typeof DescribeNetworkInterfacesResult.Type;

export const CreateTransitGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGateway: optionalKey(TransitGateway),
      }),
      {
        TransitGateway: "transitGateway",
      },
    ),
  ),
);

export type CreateTransitGatewayResult = typeof CreateTransitGatewayResult.Type;

export const DeleteTransitGatewayResult = CreateTransitGatewayResult;

export type DeleteTransitGatewayResult = typeof DeleteTransitGatewayResult.Type;

export const DescribeTransitGatewaysResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGateways: optionalKey(
            awsXmlList(Schema_Array(TransitGateway), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGateways: "transitGatewaySet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeTransitGatewaysResult =
  typeof DescribeTransitGatewaysResult.Type;

export const ModifyTransitGatewayResult = CreateTransitGatewayResult;

export type ModifyTransitGatewayResult = typeof ModifyTransitGatewayResult.Type;

export const CreateTransitGatewayConnectPeerResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayConnectPeer: optionalKey(TransitGatewayConnectPeer),
        }),
        {
          TransitGatewayConnectPeer: "transitGatewayConnectPeer",
        },
      ),
    ),
  );

export type CreateTransitGatewayConnectPeerResult =
  typeof CreateTransitGatewayConnectPeerResult.Type;

export const DeleteTransitGatewayConnectPeerResult =
  CreateTransitGatewayConnectPeerResult;

export type DeleteTransitGatewayConnectPeerResult =
  typeof DeleteTransitGatewayConnectPeerResult.Type;

export const DescribeTransitGatewayConnectPeersResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayConnectPeers: optionalKey(
            awsXmlList(Schema_Array(TransitGatewayConnectPeer), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          TransitGatewayConnectPeers: "transitGatewayConnectPeerSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeTransitGatewayConnectPeersResult =
  typeof DescribeTransitGatewayConnectPeersResult.Type;

export const DescribeClientVpnEndpointsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientVpnEndpoints: optionalKey(
            awsXmlList(Schema_Array(ClientVpnEndpoint), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ClientVpnEndpoints: "clientVpnEndpoint",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeClientVpnEndpointsResult =
  typeof DescribeClientVpnEndpointsResult.Type;

export const DescribeInstanceStatusResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceStatuses: optionalKey(
            awsXmlList(Schema_Array(InstanceStatus), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceStatuses: "instanceStatusSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeInstanceStatusResult =
  typeof DescribeInstanceStatusResult.Type;

export const DescribeInstanceTypesResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceTypes: optionalKey(
            awsXmlList(Schema_Array(InstanceTypeInfo), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          InstanceTypes: "instanceTypeSet",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeInstanceTypesResult =
  typeof DescribeInstanceTypesResult.Type;

export const DescribeNetworkingFlexCostAllocationPoliciesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FlexCostAllocationPolicies: optionalKey(
            awsXmlList(
              Schema_Array(FlexCostAllocationPolicyDescription),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          FlexCostAllocationPolicies: "flexCostAllocationPolicies",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeNetworkingFlexCostAllocationPoliciesResult =
  typeof DescribeNetworkingFlexCostAllocationPoliciesResult.Type;

export const GetNetworkingFlexCostAllocationPolicyVersionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FcaPolicyVersions: optionalKey(
            awsXmlList(Schema_Array(FlexCostAllocationPolicyVersion), "item"),
          ),
        }),
        {
          FcaPolicyVersions: "fcaPolicyVersions",
        },
      ),
    ),
  );

export type GetNetworkingFlexCostAllocationPolicyVersionsResult =
  typeof GetNetworkingFlexCostAllocationPolicyVersionsResult.Type;

export const DescribeVolumeStatusResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        VolumeStatuses: optionalKey(
          awsXmlList(Schema_Array(VolumeStatusItem), "item"),
        ),
      }),
      {
        NextToken: "nextToken",
        VolumeStatuses: "volumeStatusSet",
      },
    ),
  ),
);

export type DescribeVolumeStatusResult = typeof DescribeVolumeStatusResult.Type;

export const DescribeConversionTasksResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ConversionTasks: optionalKey(
            awsXmlList(Schema_Array(ConversionTask), "item"),
          ),
        }),
        {
          ConversionTasks: "conversionTasks",
        },
      ),
    ),
);

export type DescribeConversionTasksResult =
  typeof DescribeConversionTasksResult.Type;

export const ImportInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ConversionTask: optionalKey(ConversionTask),
      }),
      {
        ConversionTask: "conversionTask",
      },
    ),
  ),
);

export type ImportInstanceResult = typeof ImportInstanceResult.Type;

export const ImportVolumeResult = ImportInstanceResult;

export type ImportVolumeResult = typeof ImportVolumeResult.Type;

export const CreateNetworkInsightsAccessScopeResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScope: optionalKey(NetworkInsightsAccessScope),
          NetworkInsightsAccessScopeContent: optionalKey(
            NetworkInsightsAccessScopeContent,
          ),
        }),
        {
          NetworkInsightsAccessScope: "networkInsightsAccessScope",
          NetworkInsightsAccessScopeContent:
            "networkInsightsAccessScopeContent",
        },
      ),
    ),
  );

export type CreateNetworkInsightsAccessScopeResult =
  typeof CreateNetworkInsightsAccessScopeResult.Type;

export const GetNetworkInsightsAccessScopeContentResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeContent: optionalKey(
            NetworkInsightsAccessScopeContent,
          ),
        }),
        {
          NetworkInsightsAccessScopeContent:
            "networkInsightsAccessScopeContent",
        },
      ),
    ),
  );

export type GetNetworkInsightsAccessScopeContentResult =
  typeof GetNetworkInsightsAccessScopeContentResult.Type;

export const DescribeImagesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Images: optionalKey(awsXmlList(Schema_Array(Image), "item")),
      }),
      {
        NextToken: "nextToken",
        Images: "imagesSet",
      },
    ),
  ),
);

export type DescribeImagesResult = typeof DescribeImagesResult.Type;

export const CreateDefaultVpcResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Vpc: optionalKey(Vpc),
      }),
      {
        Vpc: "vpc",
      },
    ),
  ),
);

export type CreateDefaultVpcResult = typeof CreateDefaultVpcResult.Type;

export const CreateVpcResult = CreateDefaultVpcResult;

export type CreateVpcResult = typeof CreateVpcResult.Type;

export const DescribeVpcsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Vpcs: optionalKey(awsXmlList(Schema_Array(Vpc), "item")),
      }),
      {
        NextToken: "nextToken",
        Vpcs: "vpcSet",
      },
    ),
  ),
);

export type DescribeVpcsResult = typeof DescribeVpcsResult.Type;

export const DescribeNetworkInsightsAnalysesResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAnalyses: optionalKey(
            awsXmlList(Schema_Array(NetworkInsightsAnalysis), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsAnalyses: "networkInsightsAnalysisSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeNetworkInsightsAnalysesResult =
  typeof DescribeNetworkInsightsAnalysesResult.Type;

export const StartNetworkInsightsAnalysisResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAnalysis: optionalKey(NetworkInsightsAnalysis),
        }),
        {
          NetworkInsightsAnalysis: "networkInsightsAnalysis",
        },
      ),
    ),
  );

export type StartNetworkInsightsAnalysisResult =
  typeof StartNetworkInsightsAnalysisResult.Type;

export const GetNetworkInsightsAccessScopeAnalysisFindingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeAnalysisId: optionalKey(Schema_String),
          AnalysisStatus: optionalKey(AnalysisStatus),
          AnalysisFindings: optionalKey(
            awsXmlList(Schema_Array(AccessScopeAnalysisFinding), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          NetworkInsightsAccessScopeAnalysisId:
            "networkInsightsAccessScopeAnalysisId",
          AnalysisStatus: "analysisStatus",
          AnalysisFindings: "analysisFindingSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type GetNetworkInsightsAccessScopeAnalysisFindingsResult =
  typeof GetNetworkInsightsAccessScopeAnalysisFindingsResult.Type;

export const CreateVpnConnectionResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpnConnection: optionalKey(VpnConnection),
      }),
      {
        VpnConnection: "vpnConnection",
      },
    ),
  ),
);

export type CreateVpnConnectionResult = typeof CreateVpnConnectionResult.Type;

export const DescribeVpnConnectionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VpnConnections: optionalKey(
            awsXmlList(Schema_Array(VpnConnection), "item"),
          ),
        }),
        {
          VpnConnections: "vpnConnectionSet",
        },
      ),
    ),
);

export type DescribeVpnConnectionsResult =
  typeof DescribeVpnConnectionsResult.Type;

export const ModifyVpnConnectionResult = CreateVpnConnectionResult;

export type ModifyVpnConnectionResult = typeof ModifyVpnConnectionResult.Type;

export const ModifyVpnConnectionOptionsResult = CreateVpnConnectionResult;

export type ModifyVpnConnectionOptionsResult =
  typeof ModifyVpnConnectionOptionsResult.Type;

export const ModifyVpnTunnelCertificateResult = CreateVpnConnectionResult;

export type ModifyVpnTunnelCertificateResult =
  typeof ModifyVpnTunnelCertificateResult.Type;

export const ModifyVpnTunnelOptionsResult = CreateVpnConnectionResult;

export type ModifyVpnTunnelOptionsResult =
  typeof ModifyVpnTunnelOptionsResult.Type;

export const DescribeApplicationStatusResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ApplicationStatuses: optionalKey(ApplicationStatusesResponseType),
          NextToken: optionalKey(Schema_String),
        }),
        {
          ApplicationStatuses: "applicationStatusesResponseType",
          NextToken: "nextToken",
        },
      ),
    ),
);

export type DescribeApplicationStatusResult =
  typeof DescribeApplicationStatusResult.Type;

export const DescribeCapacityReservationFleetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationFleets: optionalKey(
            awsXmlList(Schema_Array(CapacityReservationFleet), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          CapacityReservationFleets: "capacityReservationFleetSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeCapacityReservationFleetsResult =
  typeof DescribeCapacityReservationFleetsResult.Type;

export const DescribeVerifiedAccessInstanceLoggingConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LoggingConfigurations: optionalKey(
            awsXmlList(
              Schema_Array(VerifiedAccessInstanceLoggingConfiguration),
              "item",
            ),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LoggingConfigurations: "loggingConfigurationSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeVerifiedAccessInstanceLoggingConfigurationsResult =
  typeof DescribeVerifiedAccessInstanceLoggingConfigurationsResult.Type;

export const ModifyVerifiedAccessInstanceLoggingConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LoggingConfiguration: optionalKey(
            VerifiedAccessInstanceLoggingConfiguration,
          ),
        }),
        {
          LoggingConfiguration: "loggingConfiguration",
        },
      ),
    ),
  );

export type ModifyVerifiedAccessInstanceLoggingConfigurationResult =
  typeof ModifyVerifiedAccessInstanceLoggingConfigurationResult.Type;

export const GetLaunchTemplateDataResult = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateData: optionalKey(ResponseLaunchTemplateData),
        }),
        {
          LaunchTemplateData: "launchTemplateData",
        },
      ),
    ),
);

export type GetLaunchTemplateDataResult =
  typeof GetLaunchTemplateDataResult.Type;

export const Reservation1 = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReservationId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        RequesterId: optionalKey(Schema_String),
        Groups: optionalKey(awsXmlList(Schema_Array(GroupIdentifier), "item")),
        Instances: optionalKey(awsXmlList(Schema_Array(Instance), "item")),
      }),
      {
        ReservationId: "reservationId",
        OwnerId: "ownerId",
        RequesterId: "requesterId",
        Groups: "groupSet",
        Instances: "instancesSet",
      },
    ),
  ),
);

export type Reservation1 = typeof Reservation1.Type;

export const DescribeSpotInstanceRequestsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SpotInstanceRequests: optionalKey(
            awsXmlList(Schema_Array(SpotInstanceRequest), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          SpotInstanceRequests: "spotInstanceRequestSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeSpotInstanceRequestsResult =
  typeof DescribeSpotInstanceRequestsResult.Type;

export const RequestSpotInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SpotInstanceRequests: optionalKey(
          awsXmlList(Schema_Array(SpotInstanceRequest), "item"),
        ),
      }),
      {
        SpotInstanceRequests: "spotInstanceRequestSet",
      },
    ),
  ),
);

export type RequestSpotInstancesResult = typeof RequestSpotInstancesResult.Type;

export const CreateLaunchTemplateVersionResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateVersion: optionalKey(LaunchTemplateVersion),
          Warning: optionalKey(ValidationWarning),
        }),
        {
          LaunchTemplateVersion: "launchTemplateVersion",
          Warning: "warning",
        },
      ),
    ),
  );

export type CreateLaunchTemplateVersionResult =
  typeof CreateLaunchTemplateVersionResult.Type;

export const DescribeLaunchTemplateVersionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateVersions: optionalKey(
            awsXmlList(Schema_Array(LaunchTemplateVersion), "item"),
          ),
          NextToken: optionalKey(Schema_String),
        }),
        {
          LaunchTemplateVersions: "launchTemplateVersionSet",
          NextToken: "nextToken",
        },
      ),
    ),
  );

export type DescribeLaunchTemplateVersionsResult =
  typeof DescribeLaunchTemplateVersionsResult.Type;

export const DescribeInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Reservations: optionalKey(
          awsXmlList(Schema_Array(Reservation), "item"),
        ),
      }),
      {
        NextToken: "nextToken",
        Reservations: "reservationSet",
      },
    ),
  ),
);

export type DescribeInstancesResult = typeof DescribeInstancesResult.Type;

export const CreateFleetResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FleetId: optionalKey(Schema_String),
        Errors: optionalKey(awsXmlList(Schema_Array(CreateFleetError), "item")),
        Instances: optionalKey(
          awsXmlList(Schema_Array(CreateFleetInstance), "item"),
        ),
      }),
      {
        FleetId: "fleetId",
        Errors: "errorSet",
        Instances: "fleetInstanceSet",
      },
    ),
  ),
);

export type CreateFleetResult = typeof CreateFleetResult.Type;

export const DescribeFleetsResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        Fleets: optionalKey(awsXmlList(Schema_Array(FleetData), "item")),
      }),
      {
        NextToken: "nextToken",
        Fleets: "fleetSet",
      },
    ),
  ),
);

export type DescribeFleetsResult = typeof DescribeFleetsResult.Type;

export const DescribeSpotFleetRequestsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NextToken: optionalKey(Schema_String),
          SpotFleetRequestConfigs: optionalKey(
            awsXmlList(Schema_Array(SpotFleetRequestConfig), "item"),
          ),
        }),
        {
          NextToken: "nextToken",
          SpotFleetRequestConfigs: "spotFleetRequestConfigSet",
        },
      ),
    ),
  );

export type DescribeSpotFleetRequestsResponse =
  typeof DescribeSpotFleetRequestsResponse.Type;
