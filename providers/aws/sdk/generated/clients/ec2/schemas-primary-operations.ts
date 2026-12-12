// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { Function as Fn } from "effect";
import * as Schema from "effect/Schema";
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
  AssociatedRole,
  AssociationStatus,
  AttributeBooleanValue,
  AttributeSummary,
  AttributeValue,
  AuthorizationRule,
  AvailabilityZone,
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
  MetricDataResult,
  MovingAddressStatus,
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
  Volume,
  VolumeAttachment,
  VolumeAttachmentState,
  VolumeModification,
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Return: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ExchangeId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        HostIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecurityGroupIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AssignedIpv6Addresses: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AssignedIpv6Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AssociationId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CertificateS3BucketName: Schema.optionalKey(Schema.String),
          CertificateS3ObjectKey: Schema.optionalKey(Schema.String),
          EncryptionKmsKeyId: Schema.optionalKey(Schema.String),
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

export const AttachClassicLinkVpcResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type AttachClassicLinkVpcResult = typeof AttachClassicLinkVpcResult.Type;

export const AttachImageWatermarkResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        WatermarkKey: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AttachmentId: Schema.optionalKey(Schema.String),
          NetworkCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImportTaskId: Schema.optionalKey(Schema.String),
        PreviousState: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Return: Schema.optionalKey(Schema.Boolean),
          OwnerId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FpgaImageId: Schema.optionalKey(Schema.String),
      }),
      {
        FpgaImageId: "fpgaImageId",
      },
    ),
  ),
);

export type CopyFpgaImageResult = typeof CopyFpgaImageResult.Type;

export const CopyImageResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityManagerDataExportId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FpgaImageId: Schema.optionalKey(Schema.String),
        FpgaImageGlobalId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReportId: Schema.optionalKey(Schema.String),
        }),
        {
          ReportId: "reportId",
        },
      ),
    ),
);

export type CreateImageUsageReportResult =
  typeof CreateImageUsageReportResult.Type;

export const CreatePublicIpv4PoolResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PoolId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ObjectKey: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReturnCode: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Return: Schema.optionalKey(Schema.Boolean),
        KeyPairId: Schema.optionalKey(Schema.String),
      }),
      {
        Return: "return",
        KeyPairId: "keyPairId",
      },
    ),
  ),
);

export type DeleteKeyPairResult = typeof DeleteKeyPairResult.Type;

export const DeleteNatGatewayResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NatGatewayId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeAnalysisId: Schema.optionalKey(
            Schema.String,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAnalysisId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsPathId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReturnValue: Schema.optionalKey(Schema.Boolean),
      }),
      {
        ReturnValue: "returnValue",
      },
    ),
  ),
);

export type DeletePublicIpv4PoolResult = typeof DeletePublicIpv4PoolResult.Type;

export const DeleteSecurityGroupResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Return: Schema.optionalKey(Schema.Boolean),
        GroupId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilterId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilterRuleId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorSessionId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorTargetId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PoolId: Schema.optionalKey(Schema.String),
          DeprovisionedAddresses: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Output: Schema.optionalKey(Schema.Boolean),
        }),
        {
          Output: "output",
        },
      ),
    ),
  );

export type DisableAwsNetworkPerformanceMetricSubscriptionResult =
  typeof DisableAwsNetworkPerformanceMetricSubscriptionResult.Type;

export const DisableEbsEncryptionByDefaultResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EbsEncryptionByDefault: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Return: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Success: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SerialConsoleAccessEnabled: Schema.optionalKey(Schema.Boolean),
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

export const DisassociateTrunkInterfaceResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Return: Schema.optionalKey(Schema.Boolean),
          ClientToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamPolicyId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientConfiguration: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          S3Location: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        Timestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Output: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageData: Schema.optionalKey(Schema.String),
        InstanceId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          KmsKeyId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Result: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        UefiData: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        Timestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        PasswordData: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PolicyEnabled: Schema.optionalKey(Schema.Boolean),
          PolicyDocument: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpnConnectionDeviceSampleConfiguration: Schema.optionalKey(
            Schema.String.annotate({ format: "password" }),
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

export const ModifyPrivateDnsNameOptionsResult =
  AcceptCapacityReservationBillingOwnershipResult;

export type ModifyPrivateDnsNameOptionsResult =
  typeof ModifyPrivateDnsNameOptionsResult.Type;

export const ModifyPublicIpDnsNameOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Successful: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReservedInstancesModificationId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SnapshotId: Schema.optionalKey(Schema.String),
        TieringStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReturnValue: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReservedInstancesId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NewAssociationId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SpotFleetRequestId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SnapshotId: Schema.optionalKey(Schema.String),
        RestoreStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RestoreDuration: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        IsPermanentRestore: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceIdSet: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          UnassignedIpv6Addresses: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          UnassignedIpv6Prefixes: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SnapshotId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Valid: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        PublicIpv4Pool: Schema.optionalKey(Schema.String),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        Domain: Schema.optionalKey(DomainType),
        CustomerOwnedIp: Schema.optionalKey(Schema.String),
        CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
        CarrierIp: Schema.optionalKey(Schema.String),
        PublicIp: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          AssignedPrivateIpAddresses: Schema.optionalKey(
            awsXmlList(Schema.Array(AssignedPrivateIpAddress), "item"),
          ),
          AssignedIpv4Prefixes: Schema.optionalKey(
            awsXmlList(Schema.Array(Ipv4PrefixSpecification), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SuccessfulResults: Schema.optionalKey(
            awsXmlList(
              Schema.Array(SuccessfulAssociationResponseObject),
              "item",
            ),
          ),
          UnsuccessfulResults: Schema.optionalKey(
            awsXmlList(
              Schema.Array(UnsuccessfulAssociationResponseObject),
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

export const AssociateSecurityGroupVpcResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(SecurityGroupVpcAssociationState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
        AssociatedResource: Schema.optionalKey(Schema.String),
        InstanceOwningService: Schema.optionalKey(Schema.String),
        EbsCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        VolumeId: Schema.optionalKey(Schema.String),
        InstanceId: Schema.optionalKey(Schema.String),
        Device: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(VolumeAttachmentState),
        AttachTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
      }),
      {
        DeleteOnTermination: "deleteOnTermination",
        AssociatedResource: "associatedResource",
        InstanceOwningService: "instanceOwningService",
        EbsCardIndex: "ebsCardIndex",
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SnapshotId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        KeyPairId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        KeyName: Schema.optionalKey(Schema.String),
        KeyFingerprint: Schema.optionalKey(Schema.String),
        KeyMaterial: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SecurityGroupArn: Schema.optionalKey(Schema.String),
      }),
      {
        GroupId: "groupId",
        Tags: "tagSet",
        SecurityGroupArn: "securityGroupArn",
      },
    ),
  ),
);

export type CreateSecurityGroupResult = typeof CreateSecurityGroupResult.Type;

export const ImportKeyPairResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        KeyFingerprint: Schema.optionalKey(Schema.String),
        KeyName: Schema.optionalKey(Schema.String),
        KeyPairId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CoipCidr: Schema.optionalKey(CoipCidr),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SourceCapacityReservationId: Schema.optionalKey(Schema.String),
          TargetInstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Status: Schema.optionalKey(
            InterruptibleCapacityReservationAllocationStatus,
          ),
          InterruptionType: Schema.optionalKey(InterruptionType),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InterruptibleCapacityReservationId: Schema.optionalKey(Schema.String),
          SourceCapacityReservationId: Schema.optionalKey(Schema.String),
          InstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          TargetInstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Status: Schema.optionalKey(
            InterruptibleCapacityReservationAllocationStatus,
          ),
          InterruptionType: Schema.optionalKey(InterruptionType),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EbsEncryptionByDefault: Schema.optionalKey(Schema.Boolean),
          SseType: Schema.optionalKey(SSEType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerAlias: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        StorageTier: Schema.optionalKey(StorageTier),
        RestoreExpiryTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        SseType: Schema.optionalKey(SSEType),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        TransferType: Schema.optionalKey(TransferType),
        CompletionDurationMinutes: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        CompletionTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        FullSnapshotSizeInBytes: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        SnapshotId: Schema.optionalKey(Schema.String),
        VolumeId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(SnapshotState),
        StateMessage: Schema.optionalKey(Schema.String),
        StartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Progress: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Encrypted: Schema.optionalKey(Schema.Boolean),
        KmsKeyId: Schema.optionalKey(Schema.String),
        DataEncryptionKeyId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SnapshotId: Schema.optionalKey(Schema.String),
          OutpostArn: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          Encrypted: Schema.optionalKey(Schema.Boolean),
          OwnerId: Schema.optionalKey(Schema.String),
          Progress: Schema.optionalKey(Schema.String),
          StartTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          State: Schema.optionalKey(SnapshotState),
          VolumeId: Schema.optionalKey(Schema.String),
          VolumeSize: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          SseType: Schema.optionalKey(SSEType),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Status: Schema.optionalKey(ClientVpnAuthorizationPolicyStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceTagAttribute: Schema.optionalKey(
            InstanceTagNotificationAttribute,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DeregisteredMulticastGroupMembers: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DeregisteredMulticastGroupSources: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          UseLongIdsAggregated: Schema.optionalKey(Schema.Boolean),
          Statuses: Schema.optionalKey(
            awsXmlList(Schema.Array(IdFormat), "item"),
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Statuses: Schema.optionalKey(
          awsXmlList(Schema.Array(IdFormat), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          CapacityReservations: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityReservationTopology), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ImageUsageReportEntries: Schema.optionalKey(
            awsXmlList(Schema.Array(ImageUsageReportEntry), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EnableDnsHostnames: Schema.optionalKey(AttributeBooleanValue),
        EnableDnsSupport: Schema.optionalKey(AttributeBooleanValue),
        EnableNetworkAddressUsageMetrics: Schema.optionalKey(
          AttributeBooleanValue,
        ),
        VpcId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceCreditSpecifications: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceCreditSpecification), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Instances: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceTopology), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        MacHosts: Schema.optionalKey(awsXmlList(Schema.Array(MacHost), "item")),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        PrefixLists: Schema.optionalKey(
          awsXmlList(Schema.Array(PrefixList), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecurityGroupReferenceSet: Schema.optionalKey(
            awsXmlList(Schema.Array(SecurityGroupReference), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          StoreImageTaskResults: Schema.optionalKey(
            awsXmlList(Schema.Array(StoreImageTaskResult), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1024),
            ),
          ),
          Vpcs: Schema.optionalKey(
            awsXmlList(Schema.Array(ClassicLinkDnsSupport), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AllowedImagesSettingsState: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SuccessfulResults: Schema.optionalKey(
            awsXmlList(
              Schema.Array(SuccessfulSuppressionResponseObject),
              "item",
            ),
          ),
          UnsuccessfulResults: Schema.optionalKey(
            awsXmlList(
              Schema.Array(UnsuccessfulSuppressionResponseObject),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityManagerStatus: Schema.optionalKey(CapacityManagerStatus),
          OrganizationsAccess: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(FastLaunchResourceType),
        SnapshotConfiguration: Schema.optionalKey(
          FastLaunchSnapshotConfigurationResponse,
        ),
        LaunchTemplate: Schema.optionalKey(
          FastLaunchLaunchTemplateSpecificationResponse,
        ),
        MaxParallelLaunches: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        OwnerId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(FastLaunchStateCode),
        StateTransitionReason: Schema.optionalKey(Schema.String),
        StateTransitionTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ImageBlockPublicAccessState: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(SnapshotBlockPublicAccessState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AllowedImagesSettingsState: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ImageBlockPublicAccessState: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        DiskImageFormat: Schema.optionalKey(DiskImageFormat),
        ExportImageTaskId: Schema.optionalKey(Schema.String),
        ImageId: Schema.optionalKey(Schema.String),
        RoleName: Schema.optionalKey(Schema.String),
        Progress: Schema.optionalKey(Schema.String),
        S3ExportLocation: Schema.optionalKey(ExportTaskS3Location),
        Status: Schema.optionalKey(Schema.String),
        StatusMessage: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ImageBlockPublicAccessState: Schema.optionalKey(Schema.String),
          ManagedBy: Schema.optionalKey(ManagedBy),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SerialConsoleAccessEnabled: Schema.optionalKey(Schema.Boolean),
          ManagedBy: Schema.optionalKey(ManagedBy),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(SnapshotBlockPublicAccessState),
          ManagedBy: Schema.optionalKey(ManagedBy),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociatedRoles: Schema.optionalKey(
            awsXmlList(Schema.Array(AssociatedRole), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv6CidrAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(Ipv6CidrAssociation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const GetCapacityManagerAttributesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityManagerStatus: Schema.optionalKey(CapacityManagerStatus),
          OrganizationsAccess: Schema.optionalKey(Schema.Boolean),
          DataExportCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          IngestionStatus: Schema.optionalKey(IngestionStatus),
          IngestionStatusMessage: Schema.optionalKey(Schema.String),
          EarliestDatapointTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          LatestDatapointTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientVpnEndpointId: Schema.optionalKey(Schema.String),
          PolicyDocument: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          ShadowMode: Schema.optionalKey(
            ClientVpnAuthorizationPolicyShadowMode,
          ),
          Status: Schema.optionalKey(ClientVpnAuthorizationPolicyStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CoipPoolId: Schema.optionalKey(Schema.String),
        CoipAddressUsages: Schema.optionalKey(
          awsXmlList(Schema.Array(CoipAddressUsage), "item"),
        ),
        LocalGatewayRouteTableId: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamPolicyEnabled: Schema.optionalKey(Schema.Boolean),
        IpamPolicyId: Schema.optionalKey(Schema.String),
        ManagedBy: Schema.optionalKey(IpamPolicyManagedBy),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          CapacityReservationGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityReservationGroup), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageAncestryEntries: Schema.optionalKey(
          awsXmlList(Schema.Array(ImageAncestryEntry), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        KeyType: Schema.optionalKey(EkPubKeyType),
        KeyFormat: Schema.optionalKey(EkPubKeyFormat),
        KeyValue: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceTypes: Schema.optionalKey(
            awsXmlList(
              Schema.Array(InstanceTypeInfoFromInstanceRequirements),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          IpamInternetRegistryAssociationAsns: Schema.optionalKey(
            awsXmlList(
              Schema.Array(IpamInternetRegistryAssociationAsn),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          IpamInternetRegistryAssociationCidrs: Schema.optionalKey(
            awsXmlList(
              Schema.Array(IpamInternetRegistryAssociationCidr),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          OrganizationTargets: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPolicyOrganizationTarget), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Entries: Schema.optionalKey(
            awsXmlList(
              Schema.Array(IpamPrefixListResolverVersionEntry),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPrefixListResolverVersions: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPrefixListResolverVersion), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamRouteOriginAuthorizations: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamRouteOriginAuthorizationInfo), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PrefixListAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(PrefixListAssociation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Entries: Schema.optionalKey(
            awsXmlList(Schema.Array(PrefixListEntry), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SpotPlacementScores: Schema.optionalKey(
            awsXmlList(Schema.Array(SpotPlacementScore), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessEndpointTargets: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessEndpointTarget), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NonCompliantResources: Schema.optionalKey(
            awsXmlList(Schema.Array(VpcEncryptionNonCompliantResource), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpnConnectionDeviceTypes: Schema.optionalKey(
            awsXmlList(Schema.Array(VpnConnectionDeviceType), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpnConnectionId: Schema.optionalKey(Schema.String),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          CustomerGatewayId: Schema.optionalKey(Schema.String),
          VpnGatewayId: Schema.optionalKey(Schema.String),
          VpnTunnelOutsideIpAddress: Schema.optionalKey(Schema.String),
          MaintenanceDetails: Schema.optionalKey(MaintenanceDetails),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Images: Schema.optionalKey(
            awsXmlList(Schema.Array(ImageRecycleBinInfo), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Snapshots: Schema.optionalKey(
            awsXmlList(Schema.Array(SnapshotRecycleBinInfo), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SnapshotId: Schema.optionalKey(Schema.String),
        LockState: Schema.optionalKey(LockState),
        LockDuration: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        CoolOffPeriod: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        CoolOffPeriodExpiresOn: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LockCreatedOn: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LockExpiresOn: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LockDurationStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Return: Schema.optionalKey(Schema.Boolean),
          AdjustmentStatus: Schema.optionalKey(
            CapacityReservationAdjustmentStatus,
          ),
          AdjustmentDetails: Schema.optionalKey(
            CapacityReservationAdjustmentDetails,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          CoreCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          ThreadsPerCore: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          NestedVirtualization: Schema.optionalKey(
            NestedVirtualizationSpecification,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          AutoRecovery: Schema.optionalKey(InstanceAutoRecoveryState),
          RebootMigration: Schema.optionalKey(InstanceRebootMigrationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          BandwidthWeighting: Schema.optionalKey(InstanceBandwidthWeighting),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PolicyEnabled: Schema.optionalKey(Schema.Boolean),
          PolicyDocument: Schema.optionalKey(Schema.String),
          SseSpecification: Schema.optionalKey(
            VerifiedAccessSseSpecificationResponse,
          ),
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

export const ModifyVpcPeeringConnectionOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AccepterPeeringConnectionOptions: Schema.optionalKey(
            PeeringConnectionOptions,
          ),
          RequesterPeeringConnectionOptions: Schema.optionalKey(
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

export const MoveAddressToVpcResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(Status),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PublicIp: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(Status),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PoolId: Schema.optionalKey(Schema.String),
          PoolAddressRange: Schema.optionalKey(PublicIpv4PoolRange),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RegisteredMulticastGroupMembers: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RegisteredMulticastGroupSources: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecurityGroupVpcAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(SecurityGroupVpcAssociation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const Volume1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        SourceVolumeId: Schema.optionalKey(Schema.String),
        Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VolumeType: Schema.optionalKey(VolumeType),
        FastRestored: Schema.optionalKey(Schema.Boolean),
        MultiAttachEnabled: Schema.optionalKey(Schema.Boolean),
        Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        SseType: Schema.optionalKey(SSEType),
        Operator: Schema.optionalKey(OperatorResponse),
        VolumeInitializationRate: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        VolumeArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        VolumeId: Schema.optionalKey(Schema.String),
        Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        SnapshotId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(VolumeState),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Attachments: Schema.optionalKey(
          awsXmlList(Schema.Array(VolumeAttachment), "item"),
        ),
        Encrypted: Schema.optionalKey(Schema.Boolean),
        KmsKeyId: Schema.optionalKey(Schema.String),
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
        VolumeArn: "volumeArn",
        OwnerId: "ownerId",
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

export const CreateCoipPoolResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CoipPool: Schema.optionalKey(CoipPool),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CoipPools: Schema.optionalKey(
          awsXmlList(Schema.Array(CoipPool), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CustomerGateway: Schema.optionalKey(CustomerGateway),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CustomerGateways: Schema.optionalKey(
            awsXmlList(Schema.Array(CustomerGateway), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociation:
            Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociations:
            Schema.optionalKey(
              awsXmlList(
                Schema.Array(
                  LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
                ),
                "item",
              ),
            ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTableVpcAssociation: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTableVpcAssociations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(LocalGatewayRouteTableVpcAssociation),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const DescribeNetworkInsightsAccessScopesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopes: Schema.optionalKey(
            awsXmlList(Schema.Array(NetworkInsightsAccessScope), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorSession: Schema.optionalKey(TrafficMirrorSession),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorSessions: Schema.optionalKey(
            awsXmlList(Schema.Array(TrafficMirrorSession), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorSession: Schema.optionalKey(TrafficMirrorSession),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpnConcentrator: Schema.optionalKey(VpnConcentrator),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpnConcentrators: Schema.optionalKey(
            awsXmlList(Schema.Array(VpnConcentrator), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGateways: Schema.optionalKey(
            awsXmlList(Schema.Array(LocalGateway), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OutpostLags: Schema.optionalKey(
          awsXmlList(Schema.Array(OutpostLag), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Vpcs: Schema.optionalKey(
            awsXmlList(Schema.Array(VpcClassicLink), "item"),
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          SecurityGroupForVpcs: Schema.optionalKey(
            awsXmlList(Schema.Array(SecurityGroupForVpc), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Snapshots: Schema.optionalKey(
          awsXmlList(Schema.Array(SnapshotInfo), "item"),
        ),
      }),
      {
        Snapshots: "snapshotSet",
      },
    ),
  ),
);

export type CreateSnapshotsResult = typeof CreateSnapshotsResult.Type;

export const DescribeSnapshotsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Snapshots: Schema.optionalKey(
          awsXmlList(Schema.Array(Snapshot), "item"),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplate: Schema.optionalKey(LaunchTemplate),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplates: Schema.optionalKey(
            awsXmlList(Schema.Array(LaunchTemplate), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const ListVolumesInRecycleBinResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Volumes: Schema.optionalKey(
            awsXmlList(Schema.Array(VolumeRecycleBinInfo), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const DescribePrincipalIdFormatResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Principals: Schema.optionalKey(
            awsXmlList(Schema.Array(PrincipalIdFormat), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Instances: Schema.optionalKey(
            awsXmlList(Schema.Array(ClassicLinkInstance), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          FastLaunchImages: Schema.optionalKey(
            awsXmlList(
              Schema.Array(DescribeFastLaunchImagesSuccessItem),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ExportImageTasks: Schema.optionalKey(
            awsXmlList(Schema.Array(ExportImageTask), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AggregateScore: Schema.optionalKey(SupportabilityScore),
          CapacityManagerSupportabilityScores: Schema.optionalKey(
            awsXmlList(
              Schema.Array(CapacityManagerSupportabilityScore),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Snapshots: Schema.optionalKey(
            awsXmlList(Schema.Array(LockedSnapshotsInfo), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessGroup: Schema.optionalKey(VerifiedAccessGroup),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessGroup), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PublicIpv4Pools: Schema.optionalKey(
            awsXmlList(Schema.Array(PublicIpv4Pool), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AddressTransfer: Schema.optionalKey(AddressTransfer),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AddressTransfers: Schema.optionalKey(
            awsXmlList(Schema.Array(AddressTransfer), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayClientVpnAttachment: Schema.optionalKey(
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

export const AcceptVpcEndpointConnectionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Unsuccessful: Schema.optionalKey(
            awsXmlList(Schema.Array(UnsuccessfulItem), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientToken: Schema.optionalKey(Schema.String),
        FlowLogIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Unsuccessful: Schema.optionalKey(
          awsXmlList(Schema.Array(UnsuccessfulItem), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Successful: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Unsuccessful: Schema.optionalKey(
          awsXmlList(Schema.Array(UnsuccessfulItem), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamPoolAllocation: Schema.optionalKey(IpamPoolAllocation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPoolAllocations: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPoolAllocation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NatGatewayId: Schema.optionalKey(Schema.String),
          NatGatewayAddresses: Schema.optionalKey(
            awsXmlList(Schema.Array(NatGatewayAddress), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociationId: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(AssociationStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IamInstanceProfileAssociation: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IamInstanceProfileAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(IamInstanceProfileAssociation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceEventWindowState: Schema.optionalKey(
            InstanceEventWindowStateChange,
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AsnAssociation: Schema.optionalKey(AsnAssociation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamResourceDiscoveryAssociation: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamResourceDiscoveryAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamResourceDiscoveryAssociation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const AssociateRouteServerResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServerAssociation: Schema.optionalKey(RouteServerAssociation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteServerAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(RouteServerAssociation), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AssociationId: Schema.optionalKey(Schema.String),
        AssociationState: Schema.optionalKey(RouteTableAssociationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NewAssociationId: Schema.optionalKey(Schema.String),
          AssociationState: Schema.optionalKey(RouteTableAssociationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Association: Schema.optionalKey(TransitGatewayPolicyTableAssociation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Associations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayPolicyTableAssociation),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Association: Schema.optionalKey(TransitGatewayAssociation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Associations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayRouteTableAssociation),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InterfaceAssociation: Schema.optionalKey(TrunkInterfaceAssociation),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InterfaceAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(TrunkInterfaceAssociation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessTrustProvider: Schema.optionalKey(
            VerifiedAccessTrustProvider,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessTrustProviders: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessTrustProvider), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcAttachment: Schema.optionalKey(VpcAttachment),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Status: Schema.optionalKey(ClientVpnAuthorizationRuleStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Return: Schema.optionalKey(Schema.Boolean),
          SecurityGroupRules: Schema.optionalKey(
            awsXmlList(Schema.Array(SecurityGroupRule), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecurityGroupRules: Schema.optionalKey(
            awsXmlList(Schema.Array(SecurityGroupRule), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamRoutingPolicyRegistrationDelta: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamRoutingPolicyRegistrationDeltas: Schema.optionalKey(
            awsXmlList(
              Schema.Array(IpamRoutingPolicyRegistrationDelta),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SuccessfulFleetCancellations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(CapacityReservationFleetCancellationState),
              "item",
            ),
          ),
          FailedFleetCancellations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(FailedCapacityReservationFleetCancellationResult),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CancelledSpotInstanceRequests: Schema.optionalKey(
            awsXmlList(Schema.Array(CancelledSpotInstanceRequest), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityBlockExtensionOfferings: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityBlockExtensionOffering), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const DescribeCapacityBlockOfferingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityBlockOfferings: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityBlockOffering), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const GetCapacityReservationUsageResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          CapacityReservationId: Schema.optionalKey(Schema.String),
          InstanceType: Schema.optionalKey(Schema.String),
          TotalInstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          AvailableInstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          State: Schema.optionalKey(CapacityReservationState),
          InstanceUsages: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceUsage), "item"),
          ),
          Interruptible: Schema.optionalKey(Schema.Boolean),
          InterruptibleCapacityAllocation: Schema.optionalKey(
            InterruptibleCapacityAllocation,
          ),
          InterruptionInfo: Schema.optionalKey(InterruptionInfo),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationFleetId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(CapacityReservationFleetState),
          TotalTargetCapacity: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          TotalFulfilledCapacity: Schema.optionalKey(
            Schema.Number.annotate({ format: "double" }).check(
              Schema.isFinite(),
            ),
          ),
          InstanceMatchCriteria: Schema.optionalKey(FleetInstanceMatchCriteria),
          AllocationStrategy: Schema.optionalKey(Schema.String),
          CreateTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Tenancy: Schema.optionalKey(FleetCapacityReservationTenancy),
          FleetCapacityReservations: Schema.optionalKey(
            awsXmlList(Schema.Array(FleetCapacityReservation), "item"),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CarrierGateway: Schema.optionalKey(CarrierGateway),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CarrierGateways: Schema.optionalKey(
            awsXmlList(Schema.Array(CarrierGateway), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientVpnEndpointId: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(ClientVpnEndpointStatus),
          DnsName: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Status: Schema.optionalKey(ClientVpnEndpointStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(ClientVpnRouteStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipam: Schema.optionalKey(Ipam),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Ipams: Schema.optionalKey(awsXmlList(Schema.Array(Ipam), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamExternalResourceVerificationToken: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          IpamExternalResourceVerificationTokens: Schema.optionalKey(
            awsXmlList(
              Schema.Array(IpamExternalResourceVerificationToken),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamInternetRegistryAssociation: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          IpamInternetRegistryAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamInternetRegistryAssociation), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamPolicy: Schema.optionalKey(IpamPolicy),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        IpamPolicies: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamPolicy), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPrefixListResolver: Schema.optionalKey(IpamPrefixListResolver),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          IpamPrefixListResolvers: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPrefixListResolver), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPrefixListResolverTarget: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          IpamPrefixListResolverTargets: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPrefixListResolverTarget), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamResourceDiscovery: Schema.optionalKey(IpamResourceDiscovery),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamResourceDiscoveries: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamResourceDiscovery), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplate: Schema.optionalKey(LaunchTemplate),
        Warning: Schema.optionalKey(ValidationWarning),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Route: Schema.optionalKey(LocalGatewayRoute),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Routes: Schema.optionalKey(
            awsXmlList(Schema.Array(LocalGatewayRoute), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTable: Schema.optionalKey(LocalGatewayRouteTable),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTables: Schema.optionalKey(
            awsXmlList(Schema.Array(LocalGatewayRouteTable), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayVirtualInterface: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayVirtualInterfaces: Schema.optionalKey(
            awsXmlList(Schema.Array(LocalGatewayVirtualInterface), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayVirtualInterfaceGroup: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayVirtualInterfaceGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(LocalGatewayVirtualInterfaceGroup), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PrefixList: Schema.optionalKey(ManagedPrefixList),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          PrefixLists: Schema.optionalKey(
            awsXmlList(Schema.Array(ManagedPrefixList), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PlacementGroup: Schema.optionalKey(PlacementGroup),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PlacementGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(PlacementGroup), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReplaceRootVolumeTask: Schema.optionalKey(ReplaceRootVolumeTask),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReplaceRootVolumeTasks: Schema.optionalKey(
            awsXmlList(Schema.Array(ReplaceRootVolumeTask), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServer: Schema.optionalKey(RouteServer),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServers: Schema.optionalKey(
          awsXmlList(Schema.Array(RouteServer), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteServerEndpoint: Schema.optionalKey(RouteServerEndpoint),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteServerEndpoints: Schema.optionalKey(
            awsXmlList(Schema.Array(RouteServerEndpoint), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const CreateSpotDatafeedSubscriptionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SpotDatafeedSubscription: Schema.optionalKey(
            SpotDatafeedSubscription,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SubnetCidrReservation: Schema.optionalKey(SubnetCidrReservation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DeletedSubnetCidrReservation: Schema.optionalKey(
            SubnetCidrReservation,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SubnetIpv4CidrReservations: Schema.optionalKey(
            awsXmlList(Schema.Array(SubnetCidrReservation), "item"),
          ),
          SubnetIpv6CidrReservations: Schema.optionalKey(
            awsXmlList(Schema.Array(SubnetCidrReservation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilterRule: Schema.optionalKey(TrafficMirrorFilterRule),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilterRules: Schema.optionalKey(
            awsXmlList(Schema.Array(TrafficMirrorFilterRule), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilterRule: Schema.optionalKey(TrafficMirrorFilterRule),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorTarget: Schema.optionalKey(TrafficMirrorTarget),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorTargets: Schema.optionalKey(
            awsXmlList(Schema.Array(TrafficMirrorTarget), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMeteringPolicy: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMeteringPolicies: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayMeteringPolicy), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPolicyTable: Schema.optionalKey(
            TransitGatewayPolicyTable,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPolicyTables: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayPolicyTable), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTable: Schema.optionalKey(
            TransitGatewayRouteTable,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTables: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayRouteTable), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTableAnnouncement: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTableAnnouncements: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayRouteTableAnnouncement),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const CreateVpcBlockPublicAccessExclusionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcBlockPublicAccessExclusion: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcBlockPublicAccessExclusions: Schema.optionalKey(
            awsXmlList(Schema.Array(VpcBlockPublicAccessExclusion), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcEndpointAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(VpcEndpointAssociation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ConnectionNotification: Schema.optionalKey(ConnectionNotification),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ConnectionNotificationSet: Schema.optionalKey(
            awsXmlList(Schema.Array(ConnectionNotification), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Byoasn: Schema.optionalKey(Byoasn),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Byoasns: Schema.optionalKey(awsXmlList(Schema.Array(Byoasn), "item")),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Return: Schema.optionalKey(Schema.Boolean),
        DeleteSnapshotResults: Schema.optionalKey(
          awsXmlList(Schema.Array(DeleteSnapshotReturnCode), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AccountAttributes: Schema.optionalKey(
            awsXmlList(Schema.Array(AccountAttribute), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Addresses: Schema.optionalKey(
          awsXmlList(Schema.Array(Address), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Addresses: Schema.optionalKey(
            awsXmlList(Schema.Array(AddressAttribute), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Address: Schema.optionalKey(AddressAttribute),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Associations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(ApplicationStatusCheckAssociationObject),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AvailabilityZones: Schema.optionalKey(
            awsXmlList(Schema.Array(AvailabilityZone), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          Subscriptions: Schema.optionalKey(
            awsXmlList(Schema.Array(Subscription), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityBlockExtensions: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityBlockExtension), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityBlockExtensions: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityBlockExtension), "item"),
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

export const DescribeCapacityBlockStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityBlockStatuses: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityBlockStatus), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityBlocks: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityBlock), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityManagerDataExports: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityManagerDataExportResponse), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          Reports: Schema.optionalKey(
            awsXmlList(Schema.Array(DeclarativePoliciesReport), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          FastSnapshotRestores: Schema.optionalKey(
            awsXmlList(
              Schema.Array(DescribeFastSnapshotRestoreSuccessItem),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        HistoryRecords: Schema.optionalKey(
          awsXmlList(Schema.Array(HistoryRecordEntry), "item"),
        ),
        LastEvaluatedTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        NextToken: Schema.optionalKey(Schema.String),
        FleetId: Schema.optionalKey(Schema.String),
        StartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ActiveInstances: Schema.optionalKey(
            awsXmlList(Schema.Array(ActiveInstance), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          FleetId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ActiveInstances: Schema.optionalKey(
            awsXmlList(Schema.Array(ActiveInstance), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          SpotFleetRequestId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          OfferingSet: Schema.optionalKey(
            awsXmlList(Schema.Array(HostOffering), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
          Purchase: Schema.optionalKey(
            awsXmlList(Schema.Array(Purchase), "item"),
          ),
          TotalHourlyPrice: Schema.optionalKey(Schema.String),
          TotalUpfrontPrice: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientToken: Schema.optionalKey(Schema.String),
          CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
          Purchase: Schema.optionalKey(
            awsXmlList(Schema.Array(Purchase), "item"),
          ),
          TotalHourlyPrice: Schema.optionalKey(Schema.String),
          TotalUpfrontPrice: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          HostReservationSet: Schema.optionalKey(
            awsXmlList(Schema.Array(HostReservation), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ProductCodes: Schema.optionalKey(
            awsXmlList(Schema.Array(ProductCode), "item"),
          ),
          SnapshotId: Schema.optionalKey(Schema.String),
          CreateVolumePermissions: Schema.optionalKey(
            awsXmlList(Schema.Array(CreateVolumePermission), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AutoEnableIO: Schema.optionalKey(AttributeBooleanValue),
          ProductCodes: Schema.optionalKey(
            awsXmlList(Schema.Array(ProductCode), "item"),
          ),
          VolumeId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ImageReferences: Schema.optionalKey(
            awsXmlList(Schema.Array(ImageReference), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Instances: Schema.optionalKey(
            awsXmlList(Schema.Array(RegisteredInstance), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Instances: Schema.optionalKey(
            awsXmlList(Schema.Array(RegisteredInstance), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceTypeOfferings: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceTypeOffering), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv6Pools: Schema.optionalKey(
          awsXmlList(Schema.Array(Ipv6Pool), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        KeyPairs: Schema.optionalKey(
          awsXmlList(Schema.Array(KeyPairInfo), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MovingAddressStatuses: Schema.optionalKey(
            awsXmlList(Schema.Array(MovingAddressStatus), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeAnalyses: Schema.optionalKey(
            awsXmlList(
              Schema.Array(NetworkInsightsAccessScopeAnalysis),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeAnalysis: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Regions: Schema.optionalKey(awsXmlList(Schema.Array(Region), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          SpotPriceHistory: Schema.optionalKey(
            awsXmlList(Schema.Array(SpotPrice), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ScheduledInstanceAvailabilitySet: Schema.optionalKey(
            awsXmlList(Schema.Array(ScheduledInstanceAvailability), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ScheduledInstanceSet: Schema.optionalKey(
            awsXmlList(Schema.Array(ScheduledInstance), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ScheduledInstanceSet: Schema.optionalKey(
            awsXmlList(Schema.Array(ScheduledInstance), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ServiceLinkVirtualInterfaces: Schema.optionalKey(
            awsXmlList(Schema.Array(ServiceLinkVirtualInterface), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SnapshotTierStatuses: Schema.optionalKey(
            awsXmlList(Schema.Array(SnapshotTierStatus), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          HistoryRecords: Schema.optionalKey(
            awsXmlList(Schema.Array(HistoryRecord), "item"),
          ),
          LastEvaluatedTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          SpotFleetRequestId: Schema.optionalKey(Schema.String),
          StartTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(
          awsXmlList(Schema.Array(TagDescription), "item"),
        ),
      }),
      {
        NextToken: "nextToken",
        Tags: "tagSet",
      },
    ),
  ),
);

export type DescribeTagsResult = typeof DescribeTagsResult.Type;

export const DescribeVolumesModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          VolumesModifications: Schema.optionalKey(
            awsXmlList(Schema.Array(VolumeModification), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VolumeModification: Schema.optionalKey(VolumeModification),
      }),
      {
        VolumeModification: "volumeModification",
      },
    ),
  ),
);

export type ModifyVolumeResult = typeof ModifyVolumeResult.Type;

export const DescribeVpcBlockPublicAccessOptionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcBlockPublicAccessOptions: Schema.optionalKey(
            VpcBlockPublicAccessOptions,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AllowedPrincipals: Schema.optionalKey(
            awsXmlList(Schema.Array(AllowedPrincipal), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AddedPrincipals: Schema.optionalKey(
            awsXmlList(Schema.Array(AddedPrincipal), "item"),
          ),
          ReturnValue: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteServerPropagation: Schema.optionalKey(RouteServerPropagation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteServerPropagations: Schema.optionalKey(
            awsXmlList(Schema.Array(RouteServerPropagation), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Propagation: Schema.optionalKey(TransitGatewayPropagation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentPropagations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayAttachmentPropagation),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTablePropagations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayRouteTablePropagation),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CertificateRevocationList: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(ClientCertificateRevocationListStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Version: Schema.optionalKey(Schema.String),
          VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          DeviceTrustProviders: Schema.optionalKey(
            awsXmlList(Schema.Array(DeviceTrustProviderType), "item"),
          ),
          UserTrustProvider: Schema.optionalKey(
            VerifiedAccessInstanceUserTrustProviderClientConfiguration,
          ),
          OpenVpnConfigurations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(VerifiedAccessInstanceOpenVpnClientConfiguration),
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

export const GetActiveVpnTunnelStatusResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ActiveVpnTunnelStatus: Schema.optionalKey(ActiveVpnTunnelStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DataResponses: Schema.optionalKey(
            awsXmlList(Schema.Array(DataResponse), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MetricDimensionResults: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityManagerDimension), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityManagerTagKeys: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityManagerMonitoredTagKey), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityManagerTagKeys: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityManagerMonitoredTagKey), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReportId: Schema.optionalKey(Schema.String),
          S3Bucket: Schema.optionalKey(Schema.String),
          S3Prefix: Schema.optionalKey(Schema.String),
          TargetId: Schema.optionalKey(Schema.String),
          StartTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EndTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          NumberOfAccounts: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          NumberOfFailedAccounts: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          AttributeSummaries: Schema.optionalKey(
            awsXmlList(Schema.Array(AttributeSummary), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceFamilyCreditSpecification: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageFindings: Schema.optionalKey(
          awsXmlList(Schema.Array(ImageFinding), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AccountLevel: Schema.optionalKey(InstanceMetadataDefaultsResponse),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          HistoryRecords: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamAddressHistoryRecord), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamDiscoveredResourceCidrs: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamDiscoveredResourceCidr), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamDiscoveredRoutes: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamDiscoveredRoute), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPolicyDocuments: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPolicyDocument), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPolicyDocument: Schema.optionalKey(IpamPolicyDocument),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        IpamResourceCidrs: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamResourceCidr), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamResourceCidr: Schema.optionalKey(IpamResourceCidr),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamId: Schema.optionalKey(Schema.String),
          RouteProtectionFindings: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamRouteProtectionFinding), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamRoutingPolicyRegistrations: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamRoutingPolicyRegistration), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Visibility: Schema.optionalKey(ManagedResourceVisibilitySettings),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CurrencyCode: Schema.optionalKey(Schema.String),
          IsValidExchange: Schema.optionalKey(Schema.Boolean),
          OutputReservedInstancesWillExpireAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          PaymentDue: Schema.optionalKey(Schema.String),
          ReservedInstanceValueRollup: Schema.optionalKey(ReservationValue),
          ReservedInstanceValueSet: Schema.optionalKey(
            awsXmlList(Schema.Array(ReservedInstanceReservationValue), "item"),
          ),
          TargetConfigurationValueRollup: Schema.optionalKey(ReservationValue),
          TargetConfigurationValueSet: Schema.optionalKey(
            awsXmlList(Schema.Array(TargetReservationValue), "item"),
          ),
          ValidationFailureReason: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          NatGatewaySupport: Schema.optionalKey(
            TransitGatewayAttachmentNatGatewaySupportState,
          ),
          NatSystemRouteSupport: Schema.optionalKey(
            TransitGatewayAttachmentNatSystemRouteSupportValue,
          ),
          NatGatewayRules: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayNatRule).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(50),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Architecture: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        Encrypted: Schema.optionalKey(Schema.Boolean),
        Hypervisor: Schema.optionalKey(Schema.String),
        ImageId: Schema.optionalKey(Schema.String),
        ImportTaskId: Schema.optionalKey(Schema.String),
        KmsKeyId: Schema.optionalKey(Schema.String),
        LicenseType: Schema.optionalKey(Schema.String),
        Platform: Schema.optionalKey(Schema.String),
        Progress: Schema.optionalKey(Schema.String),
        SnapshotDetails: Schema.optionalKey(
          awsXmlList(Schema.Array(SnapshotDetail), "item"),
        ),
        Status: Schema.optionalKey(Schema.String),
        StatusMessage: Schema.optionalKey(Schema.String),
        LicenseSpecifications: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ImportImageLicenseConfigurationResponse),
            "item",
          ),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        UsageOperation: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        ImportTaskId: Schema.optionalKey(Schema.String),
        SnapshotTaskDetail: Schema.optionalKey(SnapshotTaskDetail),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Event: Schema.optionalKey(InstanceStatusEvent),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          InstanceMetadataOptions: Schema.optionalKey(
            InstanceMetadataOptionsResponse,
          ),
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

export const ModifyVpcEndpointPayerResponsibilityResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcEndpointId: Schema.optionalKey(Schema.String),
          PayerResponsibilities: Schema.optionalKey(
            awsXmlList(Schema.Array(PayerResponsibilityEntry), "item"),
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

export const RevokeSecurityGroupEgressResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Return: Schema.optionalKey(Schema.Boolean),
          UnknownIpPermissions: Schema.optionalKey(
            awsXmlList(Schema.Array(IpPermission), "item"),
          ),
          RevokedSecurityGroupRules: Schema.optionalKey(
            awsXmlList(Schema.Array(RevokedSecurityGroupRule), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MulticastGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayMulticastGroup), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const CopyVolumesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Volumes: Schema.optionalKey(awsXmlList(Schema.Array(Volume), "item")),
      }),
      {
        Volumes: "volumeSet",
      },
    ),
  ),
);

export type CopyVolumesResult = typeof CopyVolumesResult.Type;

export const DescribeVolumesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Volumes: Schema.optionalKey(awsXmlList(Schema.Array(Volume), "item")),
      }),
      {
        NextToken: "nextToken",
        Volumes: "volumeSet",
      },
    ),
  ),
);

export type DescribeVolumesResult = typeof DescribeVolumesResult.Type;

export const ImageAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(AttributeValue),
        KernelId: Schema.optionalKey(AttributeValue),
        RamdiskId: Schema.optionalKey(AttributeValue),
        SriovNetSupport: Schema.optionalKey(AttributeValue),
        BootMode: Schema.optionalKey(AttributeValue),
        TpmSupport: Schema.optionalKey(AttributeValue),
        UefiData: Schema.optionalKey(AttributeValue),
        LastLaunchedTime: Schema.optionalKey(AttributeValue),
        ImdsSupport: Schema.optionalKey(AttributeValue),
        DeregistrationProtection: Schema.optionalKey(AttributeValue),
        ImageId: Schema.optionalKey(Schema.String),
        LaunchPermissions: Schema.optionalKey(
          awsXmlList(Schema.Array(LaunchPermission), "item"),
        ),
        ProductCodes: Schema.optionalKey(
          awsXmlList(Schema.Array(ProductCode), "item"),
        ),
        BlockDeviceMappings: Schema.optionalKey(
          awsXmlList(Schema.Array(BlockDeviceMapping), "item"),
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

export const CreateDhcpOptionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DhcpOptions: Schema.optionalKey(DhcpOptions),
      }),
      {
        DhcpOptions: "dhcpOptions",
      },
    ),
  ),
);

export type CreateDhcpOptionsResult = typeof CreateDhcpOptionsResult.Type;

export const DescribeDhcpOptionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        DhcpOptions: Schema.optionalKey(
          awsXmlList(Schema.Array(DhcpOptions), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMeteringPolicyEntry: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMeteringPolicyEntries: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayMeteringPolicyEntry), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPrefixListReference: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPrefixListReferences: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayPrefixListReference), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Route: Schema.optionalKey(TransitGatewayRoute),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Routes: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayRoute), "item"),
          ),
          AdditionalRoutesAvailable: Schema.optionalKey(Schema.Boolean),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientVpnTargetNetworks: Schema.optionalKey(
            awsXmlList(Schema.Array(TargetNetwork), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ByoipCidr: Schema.optionalKey(ByoipCidr),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ByoipCidrs: Schema.optionalKey(
          awsXmlList(Schema.Array(ByoipCidr), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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

export const DescribeTransitGatewayAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachments: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayAttachment), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const AttachVerifiedAccessTrustProviderResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessTrustProvider: Schema.optionalKey(
            VerifiedAccessTrustProvider,
          ),
          VerifiedAccessInstance: Schema.optionalKey(VerifiedAccessInstance),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessInstance: Schema.optionalKey(VerifiedAccessInstance),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessInstances: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessInstance), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpnGateway: Schema.optionalKey(VpnGateway),
      }),
      {
        VpnGateway: "vpnGateway",
      },
    ),
  ),
);

export type CreateVpnGatewayResult = typeof CreateVpnGatewayResult.Type;

export const DescribeVpnGatewaysResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpnGateways: Schema.optionalKey(
          awsXmlList(Schema.Array(VpnGateway), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientToken: Schema.optionalKey(Schema.String),
          EgressOnlyInternetGateway: Schema.optionalKey(
            EgressOnlyInternetGateway,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EgressOnlyInternetGateways: Schema.optionalKey(
            awsXmlList(Schema.Array(EgressOnlyInternetGateway), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InternetGateway: Schema.optionalKey(InternetGateway),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InternetGateways: Schema.optionalKey(
            awsXmlList(Schema.Array(InternetGateway), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const InstanceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        BlockDeviceMappings: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceBlockDeviceMapping), "item"),
        ),
        DisableApiTermination: Schema.optionalKey(AttributeBooleanValue),
        EnaSupport: Schema.optionalKey(AttributeBooleanValue),
        EnclaveOptions: Schema.optionalKey(EnclaveOptions),
        EbsOptimized: Schema.optionalKey(AttributeBooleanValue),
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceInitiatedShutdownBehavior: Schema.optionalKey(AttributeValue),
        InstanceType: Schema.optionalKey(AttributeValue),
        KernelId: Schema.optionalKey(AttributeValue),
        ProductCodes: Schema.optionalKey(
          awsXmlList(Schema.Array(ProductCode), "item"),
        ),
        RamdiskId: Schema.optionalKey(AttributeValue),
        RootDeviceName: Schema.optionalKey(AttributeValue),
        SourceDestCheck: Schema.optionalKey(AttributeBooleanValue),
        SriovNetSupport: Schema.optionalKey(AttributeValue),
        UserData: Schema.optionalKey(AttributeValue),
        DisableApiStop: Schema.optionalKey(AttributeBooleanValue),
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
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

export const DescribeSecondaryInterfacesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecondaryInterfaces: Schema.optionalKey(
            awsXmlList(Schema.Array(SecondaryInterface), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AuthorizationRules: Schema.optionalKey(
            awsXmlList(Schema.Array(AuthorizationRule), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          CapacityReservationBillingRequests: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityReservationBillingRequest), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Routes: Schema.optionalKey(
            awsXmlList(Schema.Array(ClientVpnRoute), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilter: Schema.optionalKey(TrafficMirrorFilter),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilters: Schema.optionalKey(
            awsXmlList(Schema.Array(TrafficMirrorFilter), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrafficMirrorFilter: Schema.optionalKey(TrafficMirrorFilter),
        }),
        {
          TrafficMirrorFilter: "trafficMirrorFilter",
        },
      ),
    ),
  );

export type ModifyTrafficMirrorFilterNetworkServicesResult =
  typeof ModifyTrafficMirrorFilterNetworkServicesResult.Type;

export const DescribeFpgaImageAttributeResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          FpgaImageAttribute: Schema.optionalKey(FpgaImageAttribute),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(Schema.String),
          ImageCriteria: Schema.optionalKey(
            awsXmlList(Schema.Array(ImageCriterion), "item"),
          ),
          ManagedBy: Schema.optionalKey(ManagedBy),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ImportImageTasks: Schema.optionalKey(
            awsXmlList(Schema.Array(ImportImageTask), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ImportSnapshotTasks: Schema.optionalKey(
            awsXmlList(Schema.Array(ImportSnapshotTask), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcEndpointConnections: Schema.optionalKey(
            awsXmlList(Schema.Array(VpcEndpointConnection), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          StaleSecurityGroupSet: Schema.optionalKey(
            awsXmlList(Schema.Array(StaleSecurityGroup), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          SecurityGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(SecurityGroup), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Associations: Schema.optionalKey(
            TransitGatewayMulticastDomainAssociations,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MulticastDomainAssociations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayMulticastDomainAssociation),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPeeringAttachment: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPeeringAttachments: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayPeeringAttachment), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const RejectTransitGatewayPeeringAttachmentResult =
  AcceptTransitGatewayPeeringAttachmentResult;

export type RejectTransitGatewayPeeringAttachmentResult =
  typeof RejectTransitGatewayPeeringAttachmentResult.Type;

export const AcceptTransitGatewayVpcAttachmentResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayVpcAttachment: Schema.optionalKey(
            TransitGatewayVpcAttachment,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayVpcAttachments: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayVpcAttachment), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const AcceptVpcPeeringConnectionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcPeeringConnection: Schema.optionalKey(VpcPeeringConnection),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcPeeringConnections: Schema.optionalKey(
            awsXmlList(Schema.Array(VpcPeeringConnection), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const AssociateInstanceEventWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceEventWindow: Schema.optionalKey(InstanceEventWindow),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceEventWindows: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceEventWindow), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv6CidrBlockAssociation: Schema.optionalKey(
            SubnetIpv6CidrBlockAssociation,
          ),
          SubnetId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv6CidrBlockAssociation: Schema.optionalKey(
            VpcIpv6CidrBlockAssociation,
          ),
          CidrBlockAssociation: Schema.optionalKey(VpcCidrBlockAssociation),
          VpcId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        BundleTask: Schema.optionalKey(BundleTask),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        BundleTasks: Schema.optionalKey(
          awsXmlList(Schema.Array(BundleTask), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReservedInstancesListings: Schema.optionalKey(
            awsXmlList(Schema.Array(ReservedInstancesListing), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SuccessfulFleetRequests: Schema.optionalKey(
            awsXmlList(
              Schema.Array(CancelSpotFleetRequestsSuccessItem),
              "item",
            ),
          ),
          UnsuccessfulFleetRequests: Schema.optionalKey(
            awsXmlList(Schema.Array(CancelSpotFleetRequestsErrorItem), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ApplicationStatusCheck: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ApplicationStatusChecks: Schema.optionalKey(
            awsXmlList(
              Schema.Array(ApplicationStatusCheckResponseObject),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservation: Schema.optionalKey(CapacityReservation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SourceCapacityReservation: Schema.optionalKey(CapacityReservation),
          DestinationCapacityReservation:
            Schema.optionalKey(CapacityReservation),
          InstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          CapacityReservations: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityReservation), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservation: Schema.optionalKey(CapacityReservation),
          CapacityBlocks: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityBlock), "item"),
          ),
        }),
        {
          CapacityReservation: "capacityReservation",
          CapacityBlocks: "capacityBlockSet",
        },
      ),
    ),
);

export type PurchaseCapacityBlockResult =
  typeof PurchaseCapacityBlockResult.Type;

export const CreateCapacityReservationCancellationQuoteResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationCancellationQuote: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationCancellationQuotes: Schema.optionalKey(
            awsXmlList(
              Schema.Array(CapacityReservationCancellationQuote),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationModificationQuote: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationModificationQuotes: Schema.optionalKey(
            awsXmlList(
              Schema.Array(CapacityReservationModificationQuote),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MacModificationTask: Schema.optionalKey(MacModificationTask),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MacModificationTasks: Schema.optionalKey(
            awsXmlList(Schema.Array(MacModificationTask), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceConnectEndpoint: Schema.optionalKey(
            Ec2InstanceConnectEndpoint,
          ),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceConnectEndpoint: Schema.optionalKey(
            Ec2InstanceConnectEndpoint,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceConnectEndpoints: Schema.optionalKey(
            awsXmlList(Schema.Array(Ec2InstanceConnectEndpoint), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ExportTask: Schema.optionalKey(ExportTask),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ExportTasks: Schema.optionalKey(
          awsXmlList(Schema.Array(ExportTask), "item"),
        ),
      }),
      {
        ExportTasks: "exportTaskSet",
      },
    ),
  ),
);

export type DescribeExportTasksResult = typeof DescribeExportTasksResult.Type;

export const CreateIpamPoolResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamPool: Schema.optionalKey(IpamPool),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        IpamPools: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamPool), "item"),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamScope: Schema.optionalKey(IpamScope),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        IpamScopes: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamScope), "item"),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientToken: Schema.optionalKey(Schema.String),
        NatGateway: Schema.optionalKey(NatGateway),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NatGateways: Schema.optionalKey(
          awsXmlList(Schema.Array(NatGateway), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkAcl: Schema.optionalKey(NetworkAcl),
        ClientToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkAcls: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkAcl), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsPath: Schema.optionalKey(NetworkInsightsPath),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsPaths: Schema.optionalKey(
            awsXmlList(Schema.Array(NetworkInsightsPath), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InterfacePermission: Schema.optionalKey(NetworkInterfacePermission),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInterfacePermissions: Schema.optionalKey(
            awsXmlList(Schema.Array(NetworkInterfacePermission), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteServerPeer: Schema.optionalKey(RouteServerPeer),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteServerPeers: Schema.optionalKey(
            awsXmlList(Schema.Array(RouteServerPeer), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecondaryNetwork: Schema.optionalKey(SecondaryNetwork),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecondaryNetworks: Schema.optionalKey(
            awsXmlList(Schema.Array(SecondaryNetwork), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecondarySubnet: Schema.optionalKey(SecondarySubnet),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SecondarySubnets: Schema.optionalKey(
            awsXmlList(Schema.Array(SecondarySubnet), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayConnect: Schema.optionalKey(TransitGatewayConnect),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayConnects: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayConnect), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomain: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomains: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayMulticastDomain), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPolicyTableEntry: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPolicyTableEntries: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayPolicyTableEntry), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessEndpoint: Schema.optionalKey(VerifiedAccessEndpoint),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessEndpoints: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessEndpoint), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const CreateVpcEndpointResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcEndpoint: Schema.optionalKey(VpcEndpoint),
        ClientToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcEndpoints: Schema.optionalKey(
          awsXmlList(Schema.Array(VpcEndpoint), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ServiceConfiguration: Schema.optionalKey(ServiceConfiguration),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ServiceConfigurations: Schema.optionalKey(
            awsXmlList(Schema.Array(ServiceConfiguration), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ServiceNames: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          ServiceDetails: Schema.optionalKey(
            awsXmlList(Schema.Array(ServiceDetail), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SuccessfulFleetDeletions: Schema.optionalKey(
          awsXmlList(Schema.Array(DeleteFleetSuccessItem), "item"),
        ),
        UnsuccessfulFleetDeletions: Schema.optionalKey(
          awsXmlList(Schema.Array(DeleteFleetErrorItem), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SuccessfullyDeletedLaunchTemplateVersions: Schema.optionalKey(
            awsXmlList(
              Schema.Array(DeleteLaunchTemplateVersionsResponseSuccessItem),
              "item",
            ),
          ),
          UnsuccessfullyDeletedLaunchTemplateVersions: Schema.optionalKey(
            awsXmlList(
              Schema.Array(DeleteLaunchTemplateVersionsResponseErrorItem),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SuccessfulQueuedPurchaseDeletions: Schema.optionalKey(
            awsXmlList(Schema.Array(SuccessfulQueuedPurchaseDeletion), "item"),
          ),
          FailedQueuedPurchaseDeletions: Schema.optionalKey(
            awsXmlList(Schema.Array(FailedQueuedPurchaseDeletion), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPoolCidr: Schema.optionalKey(IpamPoolCidr),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamPoolCidrs: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamPoolCidr), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AccountVpcEncryptionControl: Schema.optionalKey(
            AccountVpcEncryptionControl,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Connections: Schema.optionalKey(
            awsXmlList(Schema.Array(ClientVpnConnection), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientVpnEndpointId: Schema.optionalKey(Schema.String),
          Username: Schema.optionalKey(Schema.String),
          ConnectionStatuses: Schema.optionalKey(
            awsXmlList(Schema.Array(TerminateConnectionStatus), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ElasticGpuSet: Schema.optionalKey(
          awsXmlList(Schema.Array(ElasticGpus), "item"),
        ),
        MaxResults: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FlowLogs: Schema.optionalKey(awsXmlList(Schema.Array(FlowLog), "item")),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FpgaImages: Schema.optionalKey(
          awsXmlList(Schema.Array(FpgaImage), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Hosts: Schema.optionalKey(awsXmlList(Schema.Array(Host), "item")),
        NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ImageUsageReports: Schema.optionalKey(
            awsXmlList(Schema.Array(ImageUsageReport), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceImageMetadata: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceImageMetadata), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        StartingInstances: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceStateChange), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        StoppingInstances: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceStateChange), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TerminatingInstances: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceStateChange), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Attachment: Schema.optionalKey(NetworkInterfaceAttachment),
          Description: Schema.optionalKey(AttributeValue),
          Groups: Schema.optionalKey(
            awsXmlList(Schema.Array(GroupIdentifier), "item"),
          ),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          SourceDestCheck: Schema.optionalKey(AttributeBooleanValue),
          AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReservedInstances: Schema.optionalKey(
            awsXmlList(Schema.Array(ReservedInstances), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ReservedInstancesOfferings: Schema.optionalKey(
            awsXmlList(Schema.Array(ReservedInstancesOffering), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Successful: Schema.optionalKey(
            awsXmlList(
              Schema.Array(DisableFastSnapshotRestoreSuccessItem),
              "item",
            ),
          ),
          Unsuccessful: Schema.optionalKey(
            awsXmlList(
              Schema.Array(DisableFastSnapshotRestoreErrorItem),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Successful: Schema.optionalKey(
            awsXmlList(
              Schema.Array(EnableFastSnapshotRestoreSuccessItem),
              "item",
            ),
          ),
          Unsuccessful: Schema.optionalKey(
            awsXmlList(
              Schema.Array(EnableFastSnapshotRestoreErrorItem),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MetricDataResults: Schema.optionalKey(
            awsXmlList(Schema.Array(MetricDataResult), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamDiscoveredAccounts: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamDiscoveredAccount), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamDiscoveredPublicAddresses: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamDiscoveredPublicAddress), "item"),
          ),
          OldestSampleTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Rules: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPrefixListResolverRule), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AreRoutesPersisted: Schema.optionalKey(Schema.Boolean),
          Routes: Schema.optionalKey(
            awsXmlList(Schema.Array(RouteServerRoute), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SuccessfulInstanceCreditSpecifications: Schema.optionalKey(
            awsXmlList(
              Schema.Array(SuccessfulInstanceCreditSpecificationItem),
              "item",
            ),
          ),
          UnsuccessfulInstanceCreditSpecifications: Schema.optionalKey(
            awsXmlList(
              Schema.Array(UnsuccessfulInstanceCreditSpecificationItem),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceMonitorings: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceMonitoring), "item"),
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

export const DescribeImagesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Images: Schema.optionalKey(awsXmlList(Schema.Array(Image), "item")),
      }),
      {
        NextToken: "nextToken",
        Images: "imagesSet",
      },
    ),
  ),
);

export type DescribeImagesResult = typeof DescribeImagesResult.Type;

export const CreateRouteTableResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteTable: Schema.optionalKey(RouteTable),
        ClientToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteTables: Schema.optionalKey(
          awsXmlList(Schema.Array(RouteTable), "item"),
        ),
        NextToken: Schema.optionalKey(Schema.String),
      }),
      {
        RouteTables: "routeTableSet",
        NextToken: "nextToken",
      },
    ),
  ),
);

export type DescribeRouteTablesResult = typeof DescribeRouteTablesResult.Type;

export const DescribeReservedInstancesModificationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          ReservedInstancesModifications: Schema.optionalKey(
            awsXmlList(Schema.Array(ReservedInstancesModification), "item"),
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

export const CreateDefaultSubnetResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Subnet: Schema.optionalKey(Subnet),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Subnets: Schema.optionalKey(awsXmlList(Schema.Array(Subnet), "item")),
      }),
      {
        NextToken: "nextToken",
        Subnets: "subnetSet",
      },
    ),
  ),
);

export type DescribeSubnetsResult = typeof DescribeSubnetsResult.Type;

export const CreateVpcEncryptionControlResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcEncryptionControl: Schema.optionalKey(VpcEncryptionControl),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpcEncryptionControls: Schema.optionalKey(
            awsXmlList(Schema.Array(VpcEncryptionControl), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInterface: Schema.optionalKey(NetworkInterface),
          ClientToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInterfaces: Schema.optionalKey(
            awsXmlList(Schema.Array(NetworkInterface), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGateway: Schema.optionalKey(TransitGateway),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGateways: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGateway), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayConnectPeer: Schema.optionalKey(
            TransitGatewayConnectPeer,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayConnectPeers: Schema.optionalKey(
            awsXmlList(Schema.Array(TransitGatewayConnectPeer), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientVpnEndpoints: Schema.optionalKey(
            awsXmlList(Schema.Array(ClientVpnEndpoint), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceStatuses: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceStatus), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceTypes: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceTypeInfo), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const DescribeVolumeStatusResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        VolumeStatuses: Schema.optionalKey(
          awsXmlList(Schema.Array(VolumeStatusItem), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ConversionTasks: Schema.optionalKey(
            awsXmlList(Schema.Array(ConversionTask), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ConversionTask: Schema.optionalKey(ConversionTask),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScope: Schema.optionalKey(
            NetworkInsightsAccessScope,
          ),
          NetworkInsightsAccessScopeContent: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeContent: Schema.optionalKey(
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

export const CreateDefaultVpcResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Vpc: Schema.optionalKey(Vpc),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Vpcs: Schema.optionalKey(awsXmlList(Schema.Array(Vpc), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAnalyses: Schema.optionalKey(
            awsXmlList(Schema.Array(NetworkInsightsAnalysis), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAnalysis: Schema.optionalKey(NetworkInsightsAnalysis),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeAnalysisId: Schema.optionalKey(
            Schema.String,
          ),
          AnalysisStatus: Schema.optionalKey(AnalysisStatus),
          AnalysisFindings: Schema.optionalKey(
            awsXmlList(Schema.Array(AccessScopeAnalysisFinding), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpnConnection: Schema.optionalKey(VpnConnection),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VpnConnections: Schema.optionalKey(
            awsXmlList(Schema.Array(VpnConnection), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ApplicationStatuses: Schema.optionalKey(
            ApplicationStatusesResponseType,
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationFleets: Schema.optionalKey(
            awsXmlList(Schema.Array(CapacityReservationFleet), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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

export const DescribeSpotInstanceRequestsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SpotInstanceRequests: Schema.optionalKey(
            awsXmlList(Schema.Array(SpotInstanceRequest), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SpotInstanceRequests: Schema.optionalKey(
          awsXmlList(Schema.Array(SpotInstanceRequest), "item"),
        ),
      }),
      {
        SpotInstanceRequests: "spotInstanceRequestSet",
      },
    ),
  ),
);

export type RequestSpotInstancesResult = typeof RequestSpotInstancesResult.Type;

export const DescribeVerifiedAccessInstanceLoggingConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LoggingConfigurations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(VerifiedAccessInstanceLoggingConfiguration),
              "item",
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LoggingConfiguration: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateData: Schema.optionalKey(ResponseLaunchTemplateData),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReservationId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        RequesterId: Schema.optionalKey(Schema.String),
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
        Instances: Schema.optionalKey(
          awsXmlList(Schema.Array(Instance), "item"),
        ),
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

export const CreateLaunchTemplateVersionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateVersion: Schema.optionalKey(LaunchTemplateVersion),
          Warning: Schema.optionalKey(ValidationWarning),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateVersions: Schema.optionalKey(
            awsXmlList(Schema.Array(LaunchTemplateVersion), "item"),
          ),
          NextToken: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Reservations: Schema.optionalKey(
          awsXmlList(Schema.Array(Reservation), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FleetId: Schema.optionalKey(Schema.String),
        Errors: Schema.optionalKey(
          awsXmlList(Schema.Array(CreateFleetError), "item"),
        ),
        Instances: Schema.optionalKey(
          awsXmlList(Schema.Array(CreateFleetInstance), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        Fleets: Schema.optionalKey(awsXmlList(Schema.Array(FleetData), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          SpotFleetRequestConfigs: Schema.optionalKey(
            awsXmlList(Schema.Array(SpotFleetRequestConfig), "item"),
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
