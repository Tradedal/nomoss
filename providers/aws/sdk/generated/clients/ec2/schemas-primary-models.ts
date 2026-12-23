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
  Literal,
  optionalKey,
  revealCodec,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
  schemaPattern_9,
  schemaPattern_10,
  schemaPattern_11,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const DomainType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("vpc"), Literal("standard")]).annotate({
    identifier: "DomainType",
  }),
);

export type DomainType = typeof DomainType.Type;

export const AssignedPrivateIpAddress = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PrivateIpAddress: optionalKey(Schema_String),
      }).annotate({ identifier: "AssignedPrivateIpAddress" }),
      {
        PrivateIpAddress: "privateIpAddress",
      },
    ),
  ),
);

export type AssignedPrivateIpAddress = typeof AssignedPrivateIpAddress.Type;

export const Ipv4PrefixSpecification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv4Prefix: optionalKey(Schema_String),
      }).annotate({ identifier: "Ipv4PrefixSpecification" }),
      {
        Ipv4Prefix: "ipv4Prefix",
      },
    ),
  ),
);

export type Ipv4PrefixSpecification = typeof Ipv4PrefixSpecification.Type;

export const SuccessfulAssociationResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ApplicationStatusCheckId: optionalKey(Schema_String),
          AssociationType: optionalKey(Schema_String),
          AssociationValue: optionalKey(Schema_String),
        }).annotate({ identifier: "SuccessfulAssociationResponseObject" }),
        {
          ApplicationStatusCheckId: "applicationStatusCheckId",
          AssociationType: "associationType",
          AssociationValue: "associationValue",
        },
      ),
    ),
  );

export type SuccessfulAssociationResponseObject =
  typeof SuccessfulAssociationResponseObject.Type;

export const UnsuccessfulAssociationResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ApplicationStatusCheckId: optionalKey(Schema_String),
          AssociationType: optionalKey(Schema_String),
          AssociationValue: optionalKey(Schema_String),
          Reason: optionalKey(Schema_String),
        }).annotate({ identifier: "UnsuccessfulAssociationResponseObject" }),
        {
          ApplicationStatusCheckId: "applicationStatusCheckId",
          AssociationType: "associationType",
          AssociationValue: "associationValue",
          Reason: "reason",
        },
      ),
    ),
  );

export type UnsuccessfulAssociationResponseObject =
  typeof UnsuccessfulAssociationResponseObject.Type;

export const FlexCostAllocationOperationFailure =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ResourceId: optionalKey(Schema_String),
          FailureCode: optionalKey(Schema_String),
          FailureReason: optionalKey(Schema_String),
        }).annotate({ identifier: "FlexCostAllocationOperationFailure" }),
        {
          ResourceId: "resourceId",
          FailureCode: "failureCode",
          FailureReason: "failureReason",
        },
      ),
    ),
  );

export type FlexCostAllocationOperationFailure =
  typeof FlexCostAllocationOperationFailure.Type;

export const SecurityGroupVpcAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("association-failed"),
      Literal("disassociating"),
      Literal("disassociated"),
      Literal("disassociation-failed"),
    ]).annotate({ identifier: "SecurityGroupVpcAssociationState" }),
  );

export type SecurityGroupVpcAssociationState =
  typeof SecurityGroupVpcAssociationState.Type;

export const TrimState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "TrimState",
  }),
);

export type TrimState = typeof TrimState.Type;

export const VolumeAttachmentState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("attaching"),
    Literal("attached"),
    Literal("detaching"),
    Literal("detached"),
    Literal("busy"),
  ]).annotate({ identifier: "VolumeAttachmentState" }),
);

export type VolumeAttachmentState = typeof VolumeAttachmentState.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Key: optionalKey(Schema_String),
        Value: optionalKey(Schema_String),
      }).annotate({ identifier: "Tag" }),
      {
        Key: "key",
        Value: "value",
      },
    ),
  ),
);

export type Tag = typeof Tag.Type;

export const CapacityReservationFleetState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("submitted"),
      Literal("modifying"),
      Literal("active"),
      Literal("partially_fulfilled"),
      Literal("expiring"),
      Literal("expired"),
      Literal("cancelling"),
      Literal("cancelled"),
      Literal("failed"),
    ]).annotate({ identifier: "CapacityReservationFleetState" }),
);

export type CapacityReservationFleetState =
  typeof CapacityReservationFleetState.Type;

export const FleetInstanceMatchCriteria = /* @__PURE__ */ initializeSchema(() =>
  Literal("open").annotate({ identifier: "FleetInstanceMatchCriteria" }),
);

export type FleetInstanceMatchCriteria = typeof FleetInstanceMatchCriteria.Type;

export const FleetCapacityReservationTenancy = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("default").annotate({
      identifier: "FleetCapacityReservationTenancy",
    }),
);

export type FleetCapacityReservationTenancy =
  typeof FleetCapacityReservationTenancy.Type;

export const CoipCidr = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
        CoipPoolId: optionalKey(Schema_String),
        LocalGatewayRouteTableId: optionalKey(Schema_String),
      }).annotate({ identifier: "CoipCidr" }),
      {
        Cidr: "cidr",
        CoipPoolId: "coipPoolId",
        LocalGatewayRouteTableId: "localGatewayRouteTableId",
      },
    ),
  ),
);

export type CoipCidr = typeof CoipCidr.Type;

export const InterruptibleCapacityReservationAllocationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("active"),
      Literal("updating"),
      Literal("canceling"),
      Literal("canceled"),
      Literal("failed"),
    ]).annotate({
      identifier: "InterruptibleCapacityReservationAllocationStatus",
    }),
  );

export type InterruptibleCapacityReservationAllocationStatus =
  typeof InterruptibleCapacityReservationAllocationStatus.Type;

export const InterruptionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("adhoc").annotate({ identifier: "InterruptionType" }),
);

export type InterruptionType = typeof InterruptionType.Type;

export const StorageTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("archive"), Literal("standard")]).annotate({
    identifier: "StorageTier",
  }),
);

export type StorageTier = typeof StorageTier.Type;

export const SSEType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("sse-ebs"), Literal("sse-kms"), Literal("none")]).annotate({
    identifier: "SSEType",
  }),
);

export type SSEType = typeof SSEType.Type;

export const TransferType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("time-based"), Literal("standard")]).annotate({
    identifier: "TransferType",
  }),
);

export type TransferType = typeof TransferType.Type;

export const AssociatedKmsKey = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        KmsKeyId: optionalKey(Schema_String),
      }).annotate({ identifier: "AssociatedKmsKey" }),
      {
        KmsKeyId: "kmsKeyId",
      },
    ),
  ),
);

export type AssociatedKmsKey = typeof AssociatedKmsKey.Type;

export const SnapshotState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("completed"),
    Literal("error"),
    Literal("recoverable"),
    Literal("recovering"),
  ]).annotate({ identifier: "SnapshotState" }),
);

export type SnapshotState = typeof SnapshotState.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("standard"),
    Literal("io1"),
    Literal("io2"),
    Literal("gp2"),
    Literal("sc1"),
    Literal("st1"),
    Literal("gp3"),
    Literal("gp3a"),
    Literal("io2a"),
  ]).annotate({ identifier: "VolumeType" }),
);

export type VolumeType = typeof VolumeType.Type;

export const OperatorResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Managed: optionalKey(Schema_Boolean),
        Principal: optionalKey(Schema_String),
        HiddenByDefault: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "OperatorResponse" }),
      {
        Managed: "managed",
        Principal: "principal",
        HiddenByDefault: "hiddenByDefault",
      },
    ),
  ),
);

export type OperatorResponse = typeof OperatorResponse.Type;

export const VolumePlacementResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "VolumePlacementResponse" }),
      {
        GroupId: "groupId",
        PartitionNumber: "partitionNumber",
      },
    ),
  ),
);

export type VolumePlacementResponse = typeof VolumePlacementResponse.Type;

export const TrimOnAttach = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "TrimOnAttach",
  }),
);

export type TrimOnAttach = typeof TrimOnAttach.Type;

export const VolumeState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("available"),
    Literal("in-use"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("error"),
  ]).annotate({ identifier: "VolumeState" }),
);

export type VolumeState = typeof VolumeState.Type;

export const ClientVpnAuthorizationPolicyStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("creating"),
      Literal("updating"),
      Literal("active"),
      Literal("failed"),
      Literal("deleting"),
    ]).annotate({ identifier: "ClientVpnAuthorizationPolicyStatus" }),
  );

export type ClientVpnAuthorizationPolicyStatus =
  typeof ClientVpnAuthorizationPolicyStatus.Type;

export const DeleteLaunchTemplateVersionsResponseSuccessItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateId: optionalKey(Schema_String),
          LaunchTemplateName: optionalKey(Schema_String),
          VersionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({
          identifier: "DeleteLaunchTemplateVersionsResponseSuccessItem",
        }),
        {
          LaunchTemplateId: "launchTemplateId",
          LaunchTemplateName: "launchTemplateName",
          VersionNumber: "versionNumber",
        },
      ),
    ),
  );

export type DeleteLaunchTemplateVersionsResponseSuccessItem =
  typeof DeleteLaunchTemplateVersionsResponseSuccessItem.Type;

export const SuccessfulQueuedPurchaseDeletion =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReservedInstancesId: optionalKey(Schema_String),
        }).annotate({ identifier: "SuccessfulQueuedPurchaseDeletion" }),
        {
          ReservedInstancesId: "reservedInstancesId",
        },
      ),
    ),
  );

export type SuccessfulQueuedPurchaseDeletion =
  typeof SuccessfulQueuedPurchaseDeletion.Type;

export const InstanceTagNotificationAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceTagKeys: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          IncludeAllTagsOfInstance: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "InstanceTagNotificationAttribute" }),
        {
          InstanceTagKeys: "instanceTagKeySet",
          IncludeAllTagsOfInstance: "includeAllTagsOfInstance",
        },
      ),
    ),
  );

export type InstanceTagNotificationAttribute =
  typeof InstanceTagNotificationAttribute.Type;

export const TransitGatewayMulticastDeregisteredGroupMembers =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomainId: optionalKey(Schema_String),
          DeregisteredNetworkInterfaceIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          GroupIpAddress: optionalKey(Schema_String),
        }).annotate({
          identifier: "TransitGatewayMulticastDeregisteredGroupMembers",
        }),
        {
          TransitGatewayMulticastDomainId: "transitGatewayMulticastDomainId",
          DeregisteredNetworkInterfaceIds: "deregisteredNetworkInterfaceIds",
          GroupIpAddress: "groupIpAddress",
        },
      ),
    ),
  );

export type TransitGatewayMulticastDeregisteredGroupMembers =
  typeof TransitGatewayMulticastDeregisteredGroupMembers.Type;

export const TransitGatewayMulticastDeregisteredGroupSources =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomainId: optionalKey(Schema_String),
          DeregisteredNetworkInterfaceIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          GroupIpAddress: optionalKey(Schema_String),
        }).annotate({
          identifier: "TransitGatewayMulticastDeregisteredGroupSources",
        }),
        {
          TransitGatewayMulticastDomainId: "transitGatewayMulticastDomainId",
          DeregisteredNetworkInterfaceIds: "deregisteredNetworkInterfaceIds",
          GroupIpAddress: "groupIpAddress",
        },
      ),
    ),
  );

export type TransitGatewayMulticastDeregisteredGroupSources =
  typeof TransitGatewayMulticastDeregisteredGroupSources.Type;

export const IdFormat = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Deadline: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Resource: optionalKey(Schema_String),
        UseLongIds: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "IdFormat" }),
      {
        Deadline: "deadline",
        Resource: "resource",
        UseLongIds: "useLongIds",
      },
    ),
  ),
);

export type IdFormat = typeof IdFormat.Type;

export const CapacityReservationTopology = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationId: optionalKey(Schema_String),
          CapacityBlockId: optionalKey(Schema_String),
          State: optionalKey(Schema_String),
          InstanceType: optionalKey(Schema_String),
          GroupName: optionalKey(Schema_String),
          NetworkNodes: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          AvailabilityZoneId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
        }).annotate({ identifier: "CapacityReservationTopology" }),
        {
          CapacityReservationId: "capacityReservationId",
          CapacityBlockId: "capacityBlockId",
          State: "state",
          InstanceType: "instanceType",
          GroupName: "groupName",
          NetworkNodes: "networkNodeSet",
          AvailabilityZoneId: "availabilityZoneId",
          AvailabilityZone: "availabilityZone",
        },
      ),
    ),
);

export type CapacityReservationTopology =
  typeof CapacityReservationTopology.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Value: optionalKey(Schema_String),
      }).annotate({ identifier: "AttributeValue" }),
      {
        Value: "value",
      },
    ),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const ImageUsageReportEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceType: optionalKey(Schema_String),
        ReportId: optionalKey(Schema_String),
        UsageCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        AccountId: optionalKey(Schema_String),
        ImageId: optionalKey(Schema_String),
        ReportCreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "ImageUsageReportEntry" }),
      {
        ResourceType: "resourceType",
        ReportId: "reportId",
        UsageCount: "usageCount",
        AccountId: "accountId",
        ImageId: "imageId",
        ReportCreationTime: "reportCreationTime",
      },
    ),
  ),
);

export type ImageUsageReportEntry = typeof ImageUsageReportEntry.Type;

export const AttributeBooleanValue = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Value: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "AttributeBooleanValue" }),
      {
        Value: "value",
      },
    ),
  ),
);

export type AttributeBooleanValue = typeof AttributeBooleanValue.Type;

export const EnclaveOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Enabled: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "EnclaveOptions" }),
      {
        Enabled: "enabled",
      },
    ),
  ),
);

export type EnclaveOptions = typeof EnclaveOptions.Type;

export const GroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
      }).annotate({ identifier: "GroupIdentifier" }),
      {
        GroupId: "groupId",
        GroupName: "groupName",
      },
    ),
  ),
);

export type GroupIdentifier = typeof GroupIdentifier.Type;

export const InstanceCreditSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          CpuCredits: optionalKey(Schema_String),
        }).annotate({ identifier: "InstanceCreditSpecification" }),
        {
          InstanceId: "instanceId",
          CpuCredits: "cpuCredits",
        },
      ),
    ),
);

export type InstanceCreditSpecification =
  typeof InstanceCreditSpecification.Type;

export const InstanceTopology = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        InstanceType: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        NetworkNodes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AvailabilityZone: optionalKey(Schema_String),
        ZoneId: optionalKey(Schema_String),
        CapacityBlockId: optionalKey(Schema_String),
      }).annotate({ identifier: "InstanceTopology" }),
      {
        InstanceId: "instanceId",
        InstanceType: "instanceType",
        GroupName: "groupName",
        NetworkNodes: "networkNodeSet",
        AvailabilityZone: "availabilityZone",
        ZoneId: "zoneId",
        CapacityBlockId: "capacityBlockId",
      },
    ),
  ),
);

export type InstanceTopology = typeof InstanceTopology.Type;

export const MacHost = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        HostId: optionalKey(Schema_String),
        MacOSLatestSupportedVersions: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
      }).annotate({ identifier: "MacHost" }),
      {
        HostId: "hostId",
        MacOSLatestSupportedVersions: "macOSLatestSupportedVersionSet",
      },
    ),
  ),
);

export type MacHost = typeof MacHost.Type;

export const PrefixList = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidrs: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        PrefixListId: optionalKey(Schema_String),
        PrefixListName: optionalKey(Schema_String),
      }).annotate({ identifier: "PrefixList" }),
      {
        Cidrs: "cidrSet",
        PrefixListId: "prefixListId",
        PrefixListName: "prefixListName",
      },
    ),
  ),
);

export type PrefixList = typeof PrefixList.Type;

export const SecurityGroupReference = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        ReferencingVpcId: optionalKey(Schema_String),
        VpcPeeringConnectionId: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
      }).annotate({ identifier: "SecurityGroupReference" }),
      {
        GroupId: "groupId",
        ReferencingVpcId: "referencingVpcId",
        VpcPeeringConnectionId: "vpcPeeringConnectionId",
        TransitGatewayId: "transitGatewayId",
      },
    ),
  ),
);

export type SecurityGroupReference = typeof SecurityGroupReference.Type;

export const StoreImageTaskResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AmiId: optionalKey(Schema_String),
        TaskStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Bucket: optionalKey(Schema_String),
        S3objectKey: optionalKey(Schema_String),
        ProgressPercentage: optionalKey(Schema_Number.check(Schema_isFinite())),
        StoreTaskState: optionalKey(Schema_String),
        StoreTaskFailureReason: optionalKey(Schema_String),
      }).annotate({ identifier: "StoreImageTaskResult" }),
      {
        AmiId: "amiId",
        TaskStartTime: "taskStartTime",
        Bucket: "bucket",
        S3objectKey: "s3objectKey",
        ProgressPercentage: "progressPercentage",
        StoreTaskState: "storeTaskState",
        StoreTaskFailureReason: "storeTaskFailureReason",
      },
    ),
  ),
);

export type StoreImageTaskResult = typeof StoreImageTaskResult.Type;

export const ClassicLinkDnsSupport = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClassicLinkDnsSupported: optionalKey(Schema_Boolean),
        VpcId: optionalKey(Schema_String),
      }).annotate({ identifier: "ClassicLinkDnsSupport" }),
      {
        ClassicLinkDnsSupported: "classicLinkDnsSupported",
        VpcId: "vpcId",
      },
    ),
  ),
);

export type ClassicLinkDnsSupport = typeof ClassicLinkDnsSupport.Type;

export const AllowedImagesSettingsDisabledState =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("disabled").annotate({
      identifier: "AllowedImagesSettingsDisabledState",
    }),
  );

export type AllowedImagesSettingsDisabledState =
  typeof AllowedImagesSettingsDisabledState.Type;

export const SuccessfulSuppressionResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          SuppressAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ResumeAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "SuccessfulSuppressionResponseObject" }),
        {
          InstanceId: "instanceId",
          SuppressAt: "suppressAt",
          ResumeAt: "resumeAt",
        },
      ),
    ),
  );

export type SuccessfulSuppressionResponseObject =
  typeof SuccessfulSuppressionResponseObject.Type;

export const UnsuccessfulSuppressionResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          SuppressAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ResumeAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Reason: optionalKey(Schema_String),
        }).annotate({ identifier: "UnsuccessfulSuppressionResponseObject" }),
        {
          InstanceId: "instanceId",
          SuppressAt: "suppressAt",
          ResumeAt: "resumeAt",
          Reason: "reason",
        },
      ),
    ),
  );

export type UnsuccessfulSuppressionResponseObject =
  typeof UnsuccessfulSuppressionResponseObject.Type;

export const CapacityManagerStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "CapacityManagerStatus",
  }),
);

export type CapacityManagerStatus = typeof CapacityManagerStatus.Type;

export const FastLaunchResourceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("snapshot").annotate({ identifier: "FastLaunchResourceType" }),
);

export type FastLaunchResourceType = typeof FastLaunchResourceType.Type;

export const FastLaunchSnapshotConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TargetResourceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "FastLaunchSnapshotConfigurationResponse" }),
        {
          TargetResourceCount: "targetResourceCount",
        },
      ),
    ),
  );

export type FastLaunchSnapshotConfigurationResponse =
  typeof FastLaunchSnapshotConfigurationResponse.Type;

export const FastLaunchLaunchTemplateSpecificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateId: optionalKey(Schema_String),
          LaunchTemplateName: optionalKey(Schema_String),
          Version: optionalKey(Schema_String),
        }).annotate({
          identifier: "FastLaunchLaunchTemplateSpecificationResponse",
        }),
        {
          LaunchTemplateId: "launchTemplateId",
          LaunchTemplateName: "launchTemplateName",
          Version: "version",
        },
      ),
    ),
  );

export type FastLaunchLaunchTemplateSpecificationResponse =
  typeof FastLaunchLaunchTemplateSpecificationResponse.Type;

export const FastLaunchStateCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabling"),
    Literal("enabling-failed"),
    Literal("enabled"),
    Literal("enabled-failed"),
    Literal("disabling"),
    Literal("disabling-failed"),
  ]).annotate({ identifier: "FastLaunchStateCode" }),
);

export type FastLaunchStateCode = typeof FastLaunchStateCode.Type;

export const ImageBlockPublicAccessDisabledState =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("unblocked").annotate({
      identifier: "ImageBlockPublicAccessDisabledState",
    }),
  );

export type ImageBlockPublicAccessDisabledState =
  typeof ImageBlockPublicAccessDisabledState.Type;

export const SnapshotBlockPublicAccessState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("block-all-sharing"),
      Literal("block-new-sharing"),
      Literal("unblocked"),
    ]).annotate({ identifier: "SnapshotBlockPublicAccessState" }),
);

export type SnapshotBlockPublicAccessState =
  typeof SnapshotBlockPublicAccessState.Type;

export const AllowedImagesSettingsEnabledState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("audit-mode")]).annotate({
      identifier: "AllowedImagesSettingsEnabledState",
    }),
  );

export type AllowedImagesSettingsEnabledState =
  typeof AllowedImagesSettingsEnabledState.Type;

export const ImageBlockPublicAccessEnabledState =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("block-new-sharing").annotate({
      identifier: "ImageBlockPublicAccessEnabledState",
    }),
  );

export type ImageBlockPublicAccessEnabledState =
  typeof ImageBlockPublicAccessEnabledState.Type;

export const DiskImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("VMDK"), Literal("RAW"), Literal("VHD")]).annotate({
    identifier: "DiskImageFormat",
  }),
);

export type DiskImageFormat = typeof DiskImageFormat.Type;

export const ExportTaskS3Location = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        S3Bucket: optionalKey(Schema_String),
        S3Prefix: optionalKey(Schema_String),
      }).annotate({ identifier: "ExportTaskS3Location" }),
      {
        S3Bucket: "s3Bucket",
        S3Prefix: "s3Prefix",
      },
    ),
  ),
);

export type ExportTaskS3Location = typeof ExportTaskS3Location.Type;

export const DeviceTrustProviderType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("jamf"),
    Literal("crowdstrike"),
    Literal("jumpcloud"),
  ]).annotate({ identifier: "DeviceTrustProviderType" }),
);

export type DeviceTrustProviderType = typeof DeviceTrustProviderType.Type;

export const ManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("account"), Literal("declarative-policy")]).annotate({
    identifier: "ManagedBy",
  }),
);

export type ManagedBy = typeof ManagedBy.Type;

export const AssociatedRole = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AssociatedRoleArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        CertificateS3BucketName: optionalKey(Schema_String),
        CertificateS3ObjectKey: optionalKey(Schema_String),
        EncryptionKmsKeyId: optionalKey(Schema_String),
      }).annotate({ identifier: "AssociatedRole" }),
      {
        AssociatedRoleArn: "associatedRoleArn",
        CertificateS3BucketName: "certificateS3BucketName",
        CertificateS3ObjectKey: "certificateS3ObjectKey",
        EncryptionKmsKeyId: "encryptionKmsKeyId",
      },
    ),
  ),
);

export type AssociatedRole = typeof AssociatedRole.Type;

export const Ipv6CidrAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv6Cidr: optionalKey(Schema_String),
        AssociatedResource: optionalKey(Schema_String),
      }).annotate({ identifier: "Ipv6CidrAssociation" }),
      {
        Ipv6Cidr: "ipv6Cidr",
        AssociatedResource: "associatedResource",
      },
    ),
  ),
);

export type Ipv6CidrAssociation = typeof Ipv6CidrAssociation.Type;

export const AwsOrganizationsFeature = /* @__PURE__ */ initializeSchema(() =>
  Literal("image-organization-path-stamping").annotate({
    identifier: "AwsOrganizationsFeature",
  }),
);

export type AwsOrganizationsFeature = typeof AwsOrganizationsFeature.Type;

export const AwsOrganizationsFeatureStateValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "AwsOrganizationsFeatureStateValue",
    }),
  );

export type AwsOrganizationsFeatureStateValue =
  typeof AwsOrganizationsFeatureStateValue.Type;

export const IngestionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("initial-ingestion-in-progress"),
    Literal("ingestion-complete"),
    Literal("ingestion-failed"),
  ]).annotate({ identifier: "IngestionStatus" }),
);

export type IngestionStatus = typeof IngestionStatus.Type;

export const SupportabilityScore = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("high"),
    Literal("medium"),
    Literal("low"),
    Literal("unsupported"),
  ]).annotate({ identifier: "SupportabilityScore" }),
);

export type SupportabilityScore = typeof SupportabilityScore.Type;

export const CapacityReservationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("expired"),
    Literal("cancelled"),
    Literal("pending"),
    Literal("failed"),
    Literal("scheduled"),
    Literal("payment-pending"),
    Literal("payment-failed"),
    Literal("assessing"),
    Literal("delayed"),
    Literal("unsupported"),
    Literal("cancelling"),
    Literal("unavailable"),
  ]).annotate({ identifier: "CapacityReservationState" }),
);

export type CapacityReservationState = typeof CapacityReservationState.Type;

export const InstanceUsage = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AccountId: optionalKey(Schema_String),
        UsedInstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "InstanceUsage" }),
      {
        AccountId: "accountId",
        UsedInstanceCount: "usedInstanceCount",
      },
    ),
  ),
);

export type InstanceUsage = typeof InstanceUsage.Type;

export const ClientVpnAuthorizationPolicyShadowMode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "ClientVpnAuthorizationPolicyShadowMode",
    }),
  );

export type ClientVpnAuthorizationPolicyShadowMode =
  typeof ClientVpnAuthorizationPolicyShadowMode.Type;

export const CoipAddressUsage = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationId: optionalKey(Schema_String),
        AwsAccountId: optionalKey(Schema_String),
        AwsService: optionalKey(Schema_String),
        CoIp: optionalKey(Schema_String),
      }).annotate({ identifier: "CoipAddressUsage" }),
      {
        AllocationId: "allocationId",
        AwsAccountId: "awsAccountId",
        AwsService: "awsService",
        CoIp: "coIp",
      },
    ),
  ),
);

export type CoipAddressUsage = typeof CoipAddressUsage.Type;

export const IpamPolicyManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("account"),
    Literal("delegated-administrator-for-ipam"),
  ]).annotate({ identifier: "IpamPolicyManagedBy" }),
);

export type IpamPolicyManagedBy = typeof IpamPolicyManagedBy.Type;

export const CapacityReservationGroup = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
      }).annotate({ identifier: "CapacityReservationGroup" }),
      {
        GroupArn: "groupArn",
        OwnerId: "ownerId",
      },
    ),
  ),
);

export type CapacityReservationGroup = typeof CapacityReservationGroup.Type;

export const CurrencyCodeValues = /* @__PURE__ */ initializeSchema(() =>
  Literal("USD").annotate({ identifier: "CurrencyCodeValues" }),
);

export type CurrencyCodeValues = typeof CurrencyCodeValues.Type;

export const ImageAncestryEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CreationDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ImageId: optionalKey(Schema_String),
        ImageOwnerAlias: optionalKey(Schema_String),
        SourceImageId: optionalKey(Schema_String),
        SourceImageRegion: optionalKey(Schema_String),
      }).annotate({ identifier: "ImageAncestryEntry" }),
      {
        CreationDate: "creationDate",
        ImageId: "imageId",
        ImageOwnerAlias: "imageOwnerAlias",
        SourceImageId: "sourceImageId",
        SourceImageRegion: "sourceImageRegion",
      },
    ),
  ),
);

export type ImageAncestryEntry = typeof ImageAncestryEntry.Type;

export const EkPubKeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("rsa-2048"), Literal("ecc-sec-p384")]).annotate({
    identifier: "EkPubKeyType",
  }),
);

export type EkPubKeyType = typeof EkPubKeyType.Type;

export const EkPubKeyFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("der"), Literal("tpmt")]).annotate({
    identifier: "EkPubKeyFormat",
  }),
);

export type EkPubKeyFormat = typeof EkPubKeyFormat.Type;

export const InstanceTypeInfoFromInstanceRequirements =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceType: optionalKey(Schema_String),
        }).annotate({ identifier: "InstanceTypeInfoFromInstanceRequirements" }),
        {
          InstanceType: "instanceType",
        },
      ),
    ),
  );

export type InstanceTypeInfoFromInstanceRequirements =
  typeof InstanceTypeInfoFromInstanceRequirements.Type;

export const IpamInternetRegistryAssociationAsn =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Asn: optionalKey(Schema_String),
          LastObservedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "IpamInternetRegistryAssociationAsn" }),
        {
          Asn: "asn",
          LastObservedAt: "lastObservedAt",
        },
      ),
    ),
  );

export type IpamInternetRegistryAssociationAsn =
  typeof IpamInternetRegistryAssociationAsn.Type;

export const IpamInternetRegistryAssociationCidr =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Cidr: optionalKey(Schema_String),
          LastObservedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "IpamInternetRegistryAssociationCidr" }),
        {
          Cidr: "cidr",
          LastObservedAt: "lastObservedAt",
        },
      ),
    ),
  );

export type IpamInternetRegistryAssociationCidr =
  typeof IpamInternetRegistryAssociationCidr.Type;

export const IpamPolicyOrganizationTarget = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          OrganizationTargetId: optionalKey(Schema_String),
        }).annotate({ identifier: "IpamPolicyOrganizationTarget" }),
        {
          OrganizationTargetId: "organizationTargetId",
        },
      ),
    ),
);

export type IpamPolicyOrganizationTarget =
  typeof IpamPolicyOrganizationTarget.Type;

export const IpamPrefixListResolverVersionEntry =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Cidr: optionalKey(Schema_String),
        }).annotate({ identifier: "IpamPrefixListResolverVersionEntry" }),
        {
          Cidr: "cidr",
        },
      ),
    ),
  );

export type IpamPrefixListResolverVersionEntry =
  typeof IpamPrefixListResolverVersionEntry.Type;

export const IpamPrefixListResolverVersion = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Version: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "IpamPrefixListResolverVersion" }),
        {
          Version: "version",
        },
      ),
    ),
);

export type IpamPrefixListResolverVersion =
  typeof IpamPrefixListResolverVersion.Type;

export const IpamRouteOriginAuthorizationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Cidr: optionalKey(Schema_String),
          Asn: optionalKey(Schema_String),
          MaxLength: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "IpamRouteOriginAuthorizationInfo" }),
        {
          Cidr: "cidr",
          Asn: "asn",
          MaxLength: "maxLength",
        },
      ),
    ),
  );

export type IpamRouteOriginAuthorizationInfo =
  typeof IpamRouteOriginAuthorizationInfo.Type;

export const PrefixListAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceId: optionalKey(Schema_String),
        ResourceOwner: optionalKey(Schema_String),
      }).annotate({ identifier: "PrefixListAssociation" }),
      {
        ResourceId: "resourceId",
        ResourceOwner: "resourceOwner",
      },
    ),
  ),
);

export type PrefixListAssociation = typeof PrefixListAssociation.Type;

export const PrefixListEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
      }).annotate({ identifier: "PrefixListEntry" }),
      {
        Cidr: "cidr",
        Description: "description",
      },
    ),
  ),
);

export type PrefixListEntry = typeof PrefixListEntry.Type;

export const AnalysisStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("running"), Literal("succeeded"), Literal("failed")]).annotate(
    { identifier: "AnalysisStatus" },
  ),
);

export type AnalysisStatus = typeof AnalysisStatus.Type;

export const ReservationValue = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        HourlyPrice: optionalKey(Schema_String),
        RemainingTotalValue: optionalKey(Schema_String),
        RemainingUpfrontValue: optionalKey(Schema_String),
      }).annotate({ identifier: "ReservationValue" }),
      {
        HourlyPrice: "hourlyPrice",
        RemainingTotalValue: "remainingTotalValue",
        RemainingUpfrontValue: "remainingUpfrontValue",
      },
    ),
  ),
);

export type ReservationValue = typeof ReservationValue.Type;

export const SpotPlacementScore = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Region: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        Score: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "SpotPlacementScore" }),
      {
        Region: "region",
        AvailabilityZoneId: "availabilityZoneId",
        Score: "score",
      },
    ),
  ),
);

export type SpotPlacementScore = typeof SpotPlacementScore.Type;

export const TransitGatewayAttachmentNatGatewaySupportState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("enabled"),
      Literal("disabled"),
      Literal("enabling"),
      Literal("disabling"),
    ]).annotate({
      identifier: "TransitGatewayAttachmentNatGatewaySupportState",
    }),
  );

export type TransitGatewayAttachmentNatGatewaySupportState =
  typeof TransitGatewayAttachmentNatGatewaySupportState.Type;

export const TransitGatewayAttachmentNatSystemRouteSupportValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "TransitGatewayAttachmentNatSystemRouteSupportValue",
    }),
  );

export type TransitGatewayAttachmentNatSystemRouteSupportValue =
  typeof TransitGatewayAttachmentNatSystemRouteSupportValue.Type;

export const VerifiedAccessEndpointTarget = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessEndpointId: optionalKey(Schema_String),
          VerifiedAccessEndpointTargetIpAddress: optionalKey(Schema_String),
          VerifiedAccessEndpointTargetDns: optionalKey(Schema_String),
        }).annotate({ identifier: "VerifiedAccessEndpointTarget" }),
        {
          VerifiedAccessEndpointId: "verifiedAccessEndpointId",
          VerifiedAccessEndpointTargetIpAddress:
            "verifiedAccessEndpointTargetIpAddress",
          VerifiedAccessEndpointTargetDns: "verifiedAccessEndpointTargetDns",
        },
      ),
    ),
);

export type VerifiedAccessEndpointTarget =
  typeof VerifiedAccessEndpointTarget.Type;

export const VpcEncryptionNonCompliantResource =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Id: optionalKey(Schema_String),
          Type: optionalKey(Schema_String),
          Description: optionalKey(Schema_String),
          IsExcludable: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "VpcEncryptionNonCompliantResource" }),
        {
          Id: "id",
          Type: "type",
          Description: "description",
          IsExcludable: "isExcludable",
        },
      ),
    ),
  );

export type VpcEncryptionNonCompliantResource =
  typeof VpcEncryptionNonCompliantResource.Type;

export const VpnConnectionDeviceType = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpnConnectionDeviceTypeId: optionalKey(Schema_String),
        Vendor: optionalKey(Schema_String),
        Platform: optionalKey(Schema_String),
        Software: optionalKey(Schema_String),
      }).annotate({ identifier: "VpnConnectionDeviceType" }),
      {
        VpnConnectionDeviceTypeId: "vpnConnectionDeviceTypeId",
        Vendor: "vendor",
        Platform: "platform",
        Software: "software",
      },
    ),
  ),
);

export type VpnConnectionDeviceType = typeof VpnConnectionDeviceType.Type;

export const MaintenanceDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PendingMaintenance: optionalKey(Schema_String),
        MaintenanceAutoAppliedAfter: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LastMaintenanceApplied: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "MaintenanceDetails" }),
      {
        PendingMaintenance: "pendingMaintenance",
        MaintenanceAutoAppliedAfter: "maintenanceAutoAppliedAfter",
        LastMaintenanceApplied: "lastMaintenanceApplied",
      },
    ),
  ),
);

export type MaintenanceDetails = typeof MaintenanceDetails.Type;

export const ImportImageLicenseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LicenseConfigurationArn: optionalKey(Schema_String),
        }).annotate({ identifier: "ImportImageLicenseConfigurationResponse" }),
        {
          LicenseConfigurationArn: "licenseConfigurationArn",
        },
      ),
    ),
  );

export type ImportImageLicenseConfigurationResponse =
  typeof ImportImageLicenseConfigurationResponse.Type;

export const ImageRecycleBinInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageId: optionalKey(Schema_String),
        Name: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        RecycleBinEnterTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RecycleBinExitTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "ImageRecycleBinInfo" }),
      {
        ImageId: "imageId",
        Name: "name",
        Description: "description",
        RecycleBinEnterTime: "recycleBinEnterTime",
        RecycleBinExitTime: "recycleBinExitTime",
      },
    ),
  ),
);

export type ImageRecycleBinInfo = typeof ImageRecycleBinInfo.Type;

export const SnapshotRecycleBinInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SnapshotId: optionalKey(Schema_String),
        RecycleBinEnterTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RecycleBinExitTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Description: optionalKey(Schema_String),
        VolumeId: optionalKey(Schema_String),
      }).annotate({ identifier: "SnapshotRecycleBinInfo" }),
      {
        SnapshotId: "snapshotId",
        RecycleBinEnterTime: "recycleBinEnterTime",
        RecycleBinExitTime: "recycleBinExitTime",
        Description: "description",
        VolumeId: "volumeId",
      },
    ),
  ),
);

export type SnapshotRecycleBinInfo = typeof SnapshotRecycleBinInfo.Type;

export const LockState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("compliance"),
    Literal("governance"),
    Literal("compliance-cooloff"),
    Literal("expired"),
  ]).annotate({ identifier: "LockState" }),
);

export type LockState = typeof LockState.Type;

export const CapacityReservationAdjustmentStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("requested"),
      Literal("applied"),
      Literal("rejected"),
    ]).annotate({ identifier: "CapacityReservationAdjustmentStatus" }),
  );

export type CapacityReservationAdjustmentStatus =
  typeof CapacityReservationAdjustmentStatus.Type;

export const CapacityReservationAdjustmentDetails =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          StartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
          CommitmentEndDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EndDateType: optionalKey(Schema_String),
          CommitmentDuration: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "CapacityReservationAdjustmentDetails" }),
        {
          StartDate: "startDate",
          EndDate: "endDate",
          CommitmentEndDate: "commitmentEndDate",
          EndDateType: "endDateType",
          CommitmentDuration: "commitmentDuration",
        },
      ),
    ),
  );

export type CapacityReservationAdjustmentDetails =
  typeof CapacityReservationAdjustmentDetails.Type;

export const NestedVirtualizationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "NestedVirtualizationSpecification",
    }),
  );

export type NestedVirtualizationSpecification =
  typeof NestedVirtualizationSpecification.Type;

export const SuccessfulInstanceCreditSpecificationItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
        }).annotate({
          identifier: "SuccessfulInstanceCreditSpecificationItem",
        }),
        {
          InstanceId: "instanceId",
        },
      ),
    ),
  );

export type SuccessfulInstanceCreditSpecificationItem =
  typeof SuccessfulInstanceCreditSpecificationItem.Type;

export const InstanceAutoRecoveryState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("disabled"), Literal("default")]).annotate({
    identifier: "InstanceAutoRecoveryState",
  }),
);

export type InstanceAutoRecoveryState = typeof InstanceAutoRecoveryState.Type;

export const InstanceRebootMigrationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("disabled"), Literal("default")]).annotate({
      identifier: "InstanceRebootMigrationState",
    }),
);

export type InstanceRebootMigrationState =
  typeof InstanceRebootMigrationState.Type;

export const InstanceBandwidthWeighting = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("vpc-1"), Literal("ebs-1")]).annotate({
    identifier: "InstanceBandwidthWeighting",
  }),
);

export type InstanceBandwidthWeighting = typeof InstanceBandwidthWeighting.Type;

export const VerifiedAccessSseSpecificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CustomerManagedKeyEnabled: optionalKey(Schema_Boolean),
          KmsKeyArn: optionalKey(Schema_String),
        }).annotate({ identifier: "VerifiedAccessSseSpecificationResponse" }),
        {
          CustomerManagedKeyEnabled: "customerManagedKeyEnabled",
          KmsKeyArn: "kmsKeyArn",
        },
      ),
    ),
  );

export type VerifiedAccessSseSpecificationResponse =
  typeof VerifiedAccessSseSpecificationResponse.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MoveInProgress"),
    Literal("InVpc"),
    Literal("InClassic"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const PublicIpv4PoolRange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FirstAddress: optionalKey(Schema_String),
        LastAddress: optionalKey(Schema_String),
        AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        AvailableAddressCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "PublicIpv4PoolRange" }),
      {
        FirstAddress: "firstAddress",
        LastAddress: "lastAddress",
        AddressCount: "addressCount",
        AvailableAddressCount: "availableAddressCount",
      },
    ),
  ),
);

export type PublicIpv4PoolRange = typeof PublicIpv4PoolRange.Type;

export const TransitGatewayMulticastRegisteredGroupMembers =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomainId: optionalKey(Schema_String),
          RegisteredNetworkInterfaceIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          GroupIpAddress: optionalKey(Schema_String),
        }).annotate({
          identifier: "TransitGatewayMulticastRegisteredGroupMembers",
        }),
        {
          TransitGatewayMulticastDomainId: "transitGatewayMulticastDomainId",
          RegisteredNetworkInterfaceIds: "registeredNetworkInterfaceIds",
          GroupIpAddress: "groupIpAddress",
        },
      ),
    ),
  );

export type TransitGatewayMulticastRegisteredGroupMembers =
  typeof TransitGatewayMulticastRegisteredGroupMembers.Type;

export const TransitGatewayMulticastRegisteredGroupSources =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomainId: optionalKey(Schema_String),
          RegisteredNetworkInterfaceIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          GroupIpAddress: optionalKey(Schema_String),
        }).annotate({
          identifier: "TransitGatewayMulticastRegisteredGroupSources",
        }),
        {
          TransitGatewayMulticastDomainId: "transitGatewayMulticastDomainId",
          RegisteredNetworkInterfaceIds: "registeredNetworkInterfaceIds",
          GroupIpAddress: "groupIpAddress",
        },
      ),
    ),
  );

export type TransitGatewayMulticastRegisteredGroupSources =
  typeof TransitGatewayMulticastRegisteredGroupSources.Type;

export const RevokedSecurityGroupRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SecurityGroupRuleId: optionalKey(Schema_String),
        GroupId: optionalKey(Schema_String),
        IsEgress: optionalKey(Schema_Boolean),
        IpProtocol: optionalKey(Schema_String),
        FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        CidrIpv4: optionalKey(Schema_String),
        CidrIpv6: optionalKey(Schema_String),
        PrefixListId: optionalKey(Schema_String),
        ReferencedGroupId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
      }).annotate({ identifier: "RevokedSecurityGroupRule" }),
      {
        SecurityGroupRuleId: "securityGroupRuleId",
        GroupId: "groupId",
        IsEgress: "isEgress",
        IpProtocol: "ipProtocol",
        FromPort: "fromPort",
        ToPort: "toPort",
        CidrIpv4: "cidrIpv4",
        CidrIpv6: "cidrIpv6",
        PrefixListId: "prefixListId",
        ReferencedGroupId: "referencedGroupId",
        Description: "description",
      },
    ),
  ),
);

export type RevokedSecurityGroupRule = typeof RevokedSecurityGroupRule.Type;

export const AddressTransferStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("disabled"),
    Literal("accepted"),
  ]).annotate({ identifier: "AddressTransferStatus" }),
);

export type AddressTransferStatus = typeof AddressTransferStatus.Type;

export const TransitGatewayAttachmentStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending-acceptance"),
      Literal("pending"),
      Literal("rejected"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayAttachmentStatusType" }),
  );

export type TransitGatewayAttachmentStatusType =
  typeof TransitGatewayAttachmentStatusType.Type;

export const TransitGatewayAttachmentResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("vpc"),
      Literal("vpn"),
      Literal("vpn-concentrator"),
      Literal("direct-connect-gateway"),
      Literal("connect"),
      Literal("peering"),
      Literal("tgw-peering"),
      Literal("network-function"),
      Literal("client-vpn"),
      Literal("sse-connect"),
    ]).annotate({ identifier: "TransitGatewayAttachmentResourceType" }),
  );

export type TransitGatewayAttachmentResourceType =
  typeof TransitGatewayAttachmentResourceType.Type;

export const PeeringTgwInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayId: optionalKey(Schema_String),
        CoreNetworkId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        Region: optionalKey(Schema_String),
      }).annotate({ identifier: "PeeringTgwInfo" }),
      {
        TransitGatewayId: "transitGatewayId",
        CoreNetworkId: "coreNetworkId",
        OwnerId: "ownerId",
        Region: "region",
      },
    ),
  ),
);

export type PeeringTgwInfo = typeof PeeringTgwInfo.Type;

export const PeeringAttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "PeeringAttachmentStatus" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type PeeringAttachmentStatus = typeof PeeringAttachmentStatus.Type;

export const TransitGatewayAttachmentState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("initiating"),
      Literal("initiatingRequest"),
      Literal("pendingAcceptance"),
      Literal("rollingBack"),
      Literal("pending"),
      Literal("available"),
      Literal("modifying"),
      Literal("deleting"),
      Literal("deleted"),
      Literal("failed"),
      Literal("rejected"),
      Literal("rejecting"),
      Literal("failing"),
    ]).annotate({ identifier: "TransitGatewayAttachmentState" }),
);

export type TransitGatewayAttachmentState =
  typeof TransitGatewayAttachmentState.Type;

export const UnsuccessfulItemError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "UnsuccessfulItemError" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type UnsuccessfulItemError = typeof UnsuccessfulItemError.Type;

export const MultipathResilienceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("pending"), Literal("enabled"), Literal("disabled")]).annotate(
    { identifier: "MultipathResilienceStatus" },
  ),
);

export type MultipathResilienceStatus = typeof MultipathResilienceStatus.Type;

export const ByoipCidrState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("advertised"),
    Literal("deprovisioned"),
    Literal("failed-deprovision"),
    Literal("failed-provision"),
    Literal("pending-advertising"),
    Literal("pending-deprovision"),
    Literal("pending-provision"),
    Literal("pending-withdrawal"),
    Literal("provisioned"),
    Literal("provisioned-not-publicly-advertisable"),
  ]).annotate({ identifier: "ByoipCidrState" }),
);

export type ByoipCidrState = typeof ByoipCidrState.Type;

export const IpamPoolAllocationResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ipam-pool"),
      Literal("vpc"),
      Literal("ec2-public-ipv4-pool"),
      Literal("custom"),
      Literal("subnet"),
      Literal("eip"),
      Literal("anycast-ip-list"),
      Literal("virtual-edge-network-gateway-allowed-advertisement"),
    ]).annotate({ identifier: "IpamPoolAllocationResourceType" }),
);

export type IpamPoolAllocationResourceType =
  typeof IpamPoolAllocationResourceType.Type;

export const NatGatewayAddressStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("assigning"),
    Literal("unassigning"),
    Literal("associating"),
    Literal("disassociating"),
    Literal("succeeded"),
    Literal("failed"),
  ]).annotate({ identifier: "NatGatewayAddressStatus" }),
);

export type NatGatewayAddressStatus = typeof NatGatewayAddressStatus.Type;

export const AssociationStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("associating"),
    Literal("associated"),
    Literal("association-failed"),
    Literal("disassociating"),
    Literal("disassociated"),
  ]).annotate({ identifier: "AssociationStatusCode" }),
);

export type AssociationStatusCode = typeof AssociationStatusCode.Type;

export const IamInstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Arn: optionalKey(Schema_String),
        Id: optionalKey(Schema_String),
      }).annotate({ identifier: "IamInstanceProfile" }),
      {
        Arn: "arn",
        Id: "id",
      },
    ),
  ),
);

export type IamInstanceProfile = typeof IamInstanceProfile.Type;

export const IamInstanceProfileAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("disassociating"),
      Literal("disassociated"),
    ]).annotate({ identifier: "IamInstanceProfileAssociationState" }),
  );

export type IamInstanceProfileAssociationState =
  typeof IamInstanceProfileAssociationState.Type;

export const InstanceEventWindowState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("deleting"),
    Literal("active"),
    Literal("deleted"),
  ]).annotate({ identifier: "InstanceEventWindowState" }),
);

export type InstanceEventWindowState = typeof InstanceEventWindowState.Type;

export const AsnAssociationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("disassociated"),
    Literal("failed-disassociation"),
    Literal("failed-association"),
    Literal("pending-disassociation"),
    Literal("pending-association"),
    Literal("associated"),
  ]).annotate({ identifier: "AsnAssociationState" }),
);

export type AsnAssociationState = typeof AsnAssociationState.Type;

export const IpamAssociatedResourceDiscoveryStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("active"), Literal("not-found")]).annotate({
      identifier: "IpamAssociatedResourceDiscoveryStatus",
    }),
  );

export type IpamAssociatedResourceDiscoveryStatus =
  typeof IpamAssociatedResourceDiscoveryStatus.Type;

export const IpamResourceDiscoveryAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("associate-in-progress"),
      Literal("associate-complete"),
      Literal("associate-failed"),
      Literal("disassociate-in-progress"),
      Literal("disassociate-complete"),
      Literal("disassociate-failed"),
      Literal("isolate-in-progress"),
      Literal("isolate-complete"),
      Literal("restore-in-progress"),
    ]).annotate({ identifier: "IpamResourceDiscoveryAssociationState" }),
  );

export type IpamResourceDiscoveryAssociationState =
  typeof IpamResourceDiscoveryAssociationState.Type;

export const FlexCostAllocationAssociationMode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("direct"), Literal("scope")]).annotate({
      identifier: "FlexCostAllocationAssociationMode",
    }),
  );

export type FlexCostAllocationAssociationMode =
  typeof FlexCostAllocationAssociationMode.Type;

export const RouteServerAssociationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("disassociating"),
    ]).annotate({ identifier: "RouteServerAssociationState" }),
);

export type RouteServerAssociationState =
  typeof RouteServerAssociationState.Type;

export const RouteTableAssociationStateCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("disassociating"),
      Literal("disassociated"),
      Literal("failed"),
    ]).annotate({ identifier: "RouteTableAssociationStateCode" }),
);

export type RouteTableAssociationStateCode =
  typeof RouteTableAssociationStateCode.Type;

export const Ipv6AddressAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("public"), Literal("private")]).annotate({
    identifier: "Ipv6AddressAttribute",
  }),
);

export type Ipv6AddressAttribute = typeof Ipv6AddressAttribute.Type;

export const IpSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("amazon"), Literal("byoip"), Literal("none")]).annotate({
    identifier: "IpSource",
  }),
);

export type IpSource = typeof IpSource.Type;

export const TransitGatewayAssociationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("disassociating"),
      Literal("disassociated"),
    ]).annotate({ identifier: "TransitGatewayAssociationState" }),
);

export type TransitGatewayAssociationState =
  typeof TransitGatewayAssociationState.Type;

export const InterfaceProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("VLAN"), Literal("GRE")]).annotate({
    identifier: "InterfaceProtocolType",
  }),
);

export type InterfaceProtocolType = typeof InterfaceProtocolType.Type;

export const TrustProviderType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("user"), Literal("device")]).annotate({
    identifier: "TrustProviderType",
  }),
);

export type TrustProviderType = typeof TrustProviderType.Type;

export const UserTrustProviderType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("iam-identity-center"), Literal("oidc")]).annotate({
    identifier: "UserTrustProviderType",
  }),
);

export type UserTrustProviderType = typeof UserTrustProviderType.Type;

export const OidcOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Issuer: optionalKey(Schema_String),
        AuthorizationEndpoint: optionalKey(Schema_String),
        TokenEndpoint: optionalKey(Schema_String),
        UserInfoEndpoint: optionalKey(Schema_String),
        ClientId: optionalKey(Schema_String),
        ClientSecret: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        Scope: optionalKey(Schema_String),
      }).annotate({ identifier: "OidcOptions" }),
      {
        Issuer: "issuer",
        AuthorizationEndpoint: "authorizationEndpoint",
        TokenEndpoint: "tokenEndpoint",
        UserInfoEndpoint: "userInfoEndpoint",
        ClientId: "clientId",
        ClientSecret: "clientSecret",
        Scope: "scope",
      },
    ),
  ),
);

export type OidcOptions = typeof OidcOptions.Type;

export const DeviceOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TenantId: optionalKey(Schema_String),
        PublicSigningKeyUrl: optionalKey(Schema_String),
      }).annotate({ identifier: "DeviceOptions" }),
      {
        TenantId: "tenantId",
        PublicSigningKeyUrl: "publicSigningKeyUrl",
      },
    ),
  ),
);

export type DeviceOptions = typeof DeviceOptions.Type;

export const NativeApplicationOidcOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PublicSigningKeyEndpoint: optionalKey(Schema_String),
          Issuer: optionalKey(Schema_String),
          AuthorizationEndpoint: optionalKey(Schema_String),
          TokenEndpoint: optionalKey(Schema_String),
          UserInfoEndpoint: optionalKey(Schema_String),
          ClientId: optionalKey(Schema_String),
          Scope: optionalKey(Schema_String),
        }).annotate({ identifier: "NativeApplicationOidcOptions" }),
        {
          PublicSigningKeyEndpoint: "publicSigningKeyEndpoint",
          Issuer: "issuer",
          AuthorizationEndpoint: "authorizationEndpoint",
          TokenEndpoint: "tokenEndpoint",
          UserInfoEndpoint: "userInfoEndpoint",
          ClientId: "clientId",
          Scope: "scope",
        },
      ),
    ),
);

export type NativeApplicationOidcOptions =
  typeof NativeApplicationOidcOptions.Type;

export const VerifiedAccessInstanceCustomSubDomain =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SubDomain: optionalKey(Schema_String),
          Nameservers: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }).annotate({ identifier: "VerifiedAccessInstanceCustomSubDomain" }),
        {
          SubDomain: "subDomain",
          Nameservers: "nameserverSet",
        },
      ),
    ),
  );

export type VerifiedAccessInstanceCustomSubDomain =
  typeof VerifiedAccessInstanceCustomSubDomain.Type;

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("attaching"),
    Literal("attached"),
    Literal("detaching"),
    Literal("detached"),
    Literal("available"),
  ]).annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const ClientVpnAuthorizationRuleStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("authorizing"),
      Literal("active"),
      Literal("failed"),
      Literal("revoking"),
    ]).annotate({ identifier: "ClientVpnAuthorizationRuleStatusCode" }),
  );

export type ClientVpnAuthorizationRuleStatusCode =
  typeof ClientVpnAuthorizationRuleStatusCode.Type;

export const ReferencedSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        PeeringStatus: optionalKey(Schema_String),
        UserId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        VpcPeeringConnectionId: optionalKey(Schema_String),
      }).annotate({ identifier: "ReferencedSecurityGroup" }),
      {
        GroupId: "groupId",
        PeeringStatus: "peeringStatus",
        UserId: "userId",
        VpcId: "vpcId",
        VpcPeeringConnectionId: "vpcPeeringConnectionId",
      },
    ),
  ),
);

export type ReferencedSecurityGroup = typeof ReferencedSecurityGroup.Type;

export const IpamRoutingPolicyRegistrationDeltaState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("published"),
      Literal("failed"),
    ]).annotate({ identifier: "IpamRoutingPolicyRegistrationDeltaState" }),
  );

export type IpamRoutingPolicyRegistrationDeltaState =
  typeof IpamRoutingPolicyRegistrationDeltaState.Type;

export const BundleTaskState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("waiting-for-shutdown"),
    Literal("bundling"),
    Literal("storing"),
    Literal("cancelling"),
    Literal("complete"),
    Literal("failed"),
  ]).annotate({ identifier: "BundleTaskState" }),
);

export type BundleTaskState = typeof BundleTaskState.Type;

export const BundleTaskError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "BundleTaskError" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type BundleTaskError = typeof BundleTaskError.Type;

export const CancelCapacityReservationFleetError =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(Schema_String),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "CancelCapacityReservationFleetError" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type CancelCapacityReservationFleetError =
  typeof CancelCapacityReservationFleetError.Type;

export const ListingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("pending"),
    Literal("cancelled"),
    Literal("closed"),
  ]).annotate({ identifier: "ListingStatus" }),
);

export type ListingStatus = typeof ListingStatus.Type;

export const BatchState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("submitted"),
    Literal("active"),
    Literal("cancelled"),
    Literal("failed"),
    Literal("cancelled_running"),
    Literal("cancelled_terminating"),
    Literal("modifying"),
  ]).annotate({ identifier: "BatchState" }),
);

export type BatchState = typeof BatchState.Type;

export const CancelSpotInstanceRequestState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("active"),
      Literal("open"),
      Literal("closed"),
      Literal("cancelled"),
      Literal("completed"),
    ]).annotate({ identifier: "CancelSpotInstanceRequestState" }),
);

export type CancelSpotInstanceRequestState =
  typeof CancelSpotInstanceRequestState.Type;

export const AggregationStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("included"), Literal("excluded")]).annotate({
    identifier: "AggregationStatusEnum",
  }),
);

export type AggregationStatusEnum = typeof AggregationStatusEnum.Type;

export const NetworkProtocolEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("http"), Literal("https")]).annotate({
    identifier: "NetworkProtocolEnum",
  }),
);

export type NetworkProtocolEnum = typeof NetworkProtocolEnum.Type;

export const IpVersionEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "IpVersionEnum",
  }),
);

export type IpVersionEnum = typeof IpVersionEnum.Type;

export const IpScopeEnum = /* @__PURE__ */ initializeSchema(() =>
  Literal("private").annotate({ identifier: "IpScopeEnum" }),
);

export type IpScopeEnum = typeof IpScopeEnum.Type;

export const CustomTagKeyValueResponsePair = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Key: optionalKey(Schema_String),
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "CustomTagKeyValueResponsePair" }),
        {
          Key: "key",
          Value: "value",
        },
      ),
    ),
);

export type CustomTagKeyValueResponsePair =
  typeof CustomTagKeyValueResponsePair.Type;

export const CapacityReservationInstancePlatform =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("Linux/UNIX"),
      Literal("Red Hat Enterprise Linux"),
      Literal("SUSE Linux"),
      Literal("Windows"),
      Literal("Windows with SQL Server"),
      Literal("Windows with SQL Server Enterprise"),
      Literal("Windows with SQL Server Standard"),
      Literal("Windows with SQL Server Web"),
      Literal("Linux with SQL Server Standard"),
      Literal("Linux with SQL Server Web"),
      Literal("Linux with SQL Server Enterprise"),
      Literal("RHEL with SQL Server Standard"),
      Literal("RHEL with SQL Server Enterprise"),
      Literal("RHEL with SQL Server Web"),
      Literal("RHEL with HA"),
      Literal("RHEL with HA and SQL Server Standard"),
      Literal("RHEL with HA and SQL Server Enterprise"),
      Literal("Ubuntu Pro"),
    ]).annotate({ identifier: "CapacityReservationInstancePlatform" }),
  );

export type CapacityReservationInstancePlatform =
  typeof CapacityReservationInstancePlatform.Type;

export const CapacityReservationTenancy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("dedicated")]).annotate({
    identifier: "CapacityReservationTenancy",
  }),
);

export type CapacityReservationTenancy = typeof CapacityReservationTenancy.Type;

export const EndDateType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unlimited"), Literal("limited")]).annotate({
    identifier: "EndDateType",
  }),
);

export type EndDateType = typeof EndDateType.Type;

export const InstanceMatchCriteria = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("open"), Literal("targeted")]).annotate({
    identifier: "InstanceMatchCriteria",
  }),
);

export type InstanceMatchCriteria = typeof InstanceMatchCriteria.Type;

export const CapacityReservationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("capacity-block")]).annotate({
    identifier: "CapacityReservationType",
  }),
);

export type CapacityReservationType = typeof CapacityReservationType.Type;

export const CapacityReservationCommitmentInfo =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CommittedInstanceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          CommitmentEndDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          CommitmentDuration: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "CapacityReservationCommitmentInfo" }),
        {
          CommittedInstanceCount: "committedInstanceCount",
          CommitmentEndDate: "commitmentEndDate",
          CommitmentDuration: "commitmentDuration",
        },
      ),
    ),
  );

export type CapacityReservationCommitmentInfo =
  typeof CapacityReservationCommitmentInfo.Type;

export const CapacityReservationDeliveryPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("fixed"), Literal("incremental")]).annotate({
      identifier: "CapacityReservationDeliveryPreference",
    }),
  );

export type CapacityReservationDeliveryPreference =
  typeof CapacityReservationDeliveryPreference.Type;

export const ZeroSizePreference = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("retain"), Literal("default")]).annotate({
    identifier: "ZeroSizePreference",
  }),
);

export type ZeroSizePreference = typeof ZeroSizePreference.Type;

export const CapacityReservationLaunchStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("launchable"), Literal("unlaunchable")]).annotate({
      identifier: "CapacityReservationLaunchStatus",
    }),
);

export type CapacityReservationLaunchStatus =
  typeof CapacityReservationLaunchStatus.Type;

export const CapacityReservationCancellationQuoteState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("pending"), Literal("active"), Literal("expired")]).annotate(
      { identifier: "CapacityReservationCancellationQuoteState" },
    ),
  );

export type CapacityReservationCancellationQuoteState =
  typeof CapacityReservationCancellationQuoteState.Type;

export const CapacityReservationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          ReservationState: optionalKey(Schema_String),
        }).annotate({ identifier: "CapacityReservationConfiguration" }),
        {
          InstanceCount: "instanceCount",
          ReservationState: "reservationState",
        },
      ),
    ),
  );

export type CapacityReservationConfiguration =
  typeof CapacityReservationConfiguration.Type;

export const CapacityReservationModificationQuoteState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("active"), Literal("expired")]).annotate({
      identifier: "CapacityReservationModificationQuoteState",
    }),
  );

export type CapacityReservationModificationQuoteState =
  typeof CapacityReservationModificationQuoteState.Type;

export const ModificationQuoteCurrentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          ReservationState: optionalKey(Schema_String),
          StartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          OriginalStartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "ModificationQuoteCurrentConfiguration" }),
        {
          InstanceCount: "instanceCount",
          ReservationState: "reservationState",
          StartDate: "startDate",
          OriginalStartDate: "originalStartDate",
        },
      ),
    ),
  );

export type ModificationQuoteCurrentConfiguration =
  typeof ModificationQuoteCurrentConfiguration.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("a1.medium"),
    Literal("a1.large"),
    Literal("a1.xlarge"),
    Literal("a1.2xlarge"),
    Literal("a1.4xlarge"),
    Literal("a1.metal"),
    Literal("c1.medium"),
    Literal("c1.xlarge"),
    Literal("c3.large"),
    Literal("c3.xlarge"),
    Literal("c3.2xlarge"),
    Literal("c3.4xlarge"),
    Literal("c3.8xlarge"),
    Literal("c4.large"),
    Literal("c4.xlarge"),
    Literal("c4.2xlarge"),
    Literal("c4.4xlarge"),
    Literal("c4.8xlarge"),
    Literal("c5.large"),
    Literal("c5.xlarge"),
    Literal("c5.2xlarge"),
    Literal("c5.4xlarge"),
    Literal("c5.9xlarge"),
    Literal("c5.12xlarge"),
    Literal("c5.18xlarge"),
    Literal("c5.24xlarge"),
    Literal("c5.metal"),
    Literal("c5a.large"),
    Literal("c5a.xlarge"),
    Literal("c5a.2xlarge"),
    Literal("c5a.4xlarge"),
    Literal("c5a.8xlarge"),
    Literal("c5a.12xlarge"),
    Literal("c5a.16xlarge"),
    Literal("c5a.24xlarge"),
    Literal("c5ad.large"),
    Literal("c5ad.xlarge"),
    Literal("c5ad.2xlarge"),
    Literal("c5ad.4xlarge"),
    Literal("c5ad.8xlarge"),
    Literal("c5ad.12xlarge"),
    Literal("c5ad.16xlarge"),
    Literal("c5ad.24xlarge"),
    Literal("c5d.large"),
    Literal("c5d.xlarge"),
    Literal("c5d.2xlarge"),
    Literal("c5d.4xlarge"),
    Literal("c5d.9xlarge"),
    Literal("c5d.12xlarge"),
    Literal("c5d.18xlarge"),
    Literal("c5d.24xlarge"),
    Literal("c5d.metal"),
    Literal("c5n.large"),
    Literal("c5n.xlarge"),
    Literal("c5n.2xlarge"),
    Literal("c5n.4xlarge"),
    Literal("c5n.9xlarge"),
    Literal("c5n.18xlarge"),
    Literal("c5n.metal"),
    Literal("c6g.medium"),
    Literal("c6g.large"),
    Literal("c6g.xlarge"),
    Literal("c6g.2xlarge"),
    Literal("c6g.4xlarge"),
    Literal("c6g.8xlarge"),
    Literal("c6g.12xlarge"),
    Literal("c6g.16xlarge"),
    Literal("c6g.metal"),
    Literal("c6gd.medium"),
    Literal("c6gd.large"),
    Literal("c6gd.xlarge"),
    Literal("c6gd.2xlarge"),
    Literal("c6gd.4xlarge"),
    Literal("c6gd.8xlarge"),
    Literal("c6gd.12xlarge"),
    Literal("c6gd.16xlarge"),
    Literal("c6gd.metal"),
    Literal("c6gn.medium"),
    Literal("c6gn.large"),
    Literal("c6gn.xlarge"),
    Literal("c6gn.2xlarge"),
    Literal("c6gn.4xlarge"),
    Literal("c6gn.8xlarge"),
    Literal("c6gn.12xlarge"),
    Literal("c6gn.16xlarge"),
    Literal("c6i.large"),
    Literal("c6i.xlarge"),
    Literal("c6i.2xlarge"),
    Literal("c6i.4xlarge"),
    Literal("c6i.8xlarge"),
    Literal("c6i.12xlarge"),
    Literal("c6i.16xlarge"),
    Literal("c6i.24xlarge"),
    Literal("c6i.32xlarge"),
    Literal("c6i.metal"),
    Literal("cc1.4xlarge"),
    Literal("cc2.8xlarge"),
    Literal("cg1.4xlarge"),
    Literal("cr1.8xlarge"),
    Literal("d2.xlarge"),
    Literal("d2.2xlarge"),
    Literal("d2.4xlarge"),
    Literal("d2.8xlarge"),
    Literal("d3.xlarge"),
    Literal("d3.2xlarge"),
    Literal("d3.4xlarge"),
    Literal("d3.8xlarge"),
    Literal("d3en.xlarge"),
    Literal("d3en.2xlarge"),
    Literal("d3en.4xlarge"),
    Literal("d3en.6xlarge"),
    Literal("d3en.8xlarge"),
    Literal("d3en.12xlarge"),
    Literal("dl1.24xlarge"),
    Literal("f1.2xlarge"),
    Literal("f1.4xlarge"),
    Literal("f1.16xlarge"),
    Literal("g2.2xlarge"),
    Literal("g2.8xlarge"),
    Literal("g3.4xlarge"),
    Literal("g3.8xlarge"),
    Literal("g3.16xlarge"),
    Literal("g3s.xlarge"),
    Literal("g4ad.xlarge"),
    Literal("g4ad.2xlarge"),
    Literal("g4ad.4xlarge"),
    Literal("g4ad.8xlarge"),
    Literal("g4ad.16xlarge"),
    Literal("g4dn.xlarge"),
    Literal("g4dn.2xlarge"),
    Literal("g4dn.4xlarge"),
    Literal("g4dn.8xlarge"),
    Literal("g4dn.12xlarge"),
    Literal("g4dn.16xlarge"),
    Literal("g4dn.metal"),
    Literal("g5.xlarge"),
    Literal("g5.2xlarge"),
    Literal("g5.4xlarge"),
    Literal("g5.8xlarge"),
    Literal("g5.12xlarge"),
    Literal("g5.16xlarge"),
    Literal("g5.24xlarge"),
    Literal("g5.48xlarge"),
    Literal("g5g.xlarge"),
    Literal("g5g.2xlarge"),
    Literal("g5g.4xlarge"),
    Literal("g5g.8xlarge"),
    Literal("g5g.16xlarge"),
    Literal("g5g.metal"),
    Literal("hi1.4xlarge"),
    Literal("hpc6a.48xlarge"),
    Literal("hs1.8xlarge"),
    Literal("h1.2xlarge"),
    Literal("h1.4xlarge"),
    Literal("h1.8xlarge"),
    Literal("h1.16xlarge"),
    Literal("i2.xlarge"),
    Literal("i2.2xlarge"),
    Literal("i2.4xlarge"),
    Literal("i2.8xlarge"),
    Literal("i3.large"),
    Literal("i3.xlarge"),
    Literal("i3.2xlarge"),
    Literal("i3.4xlarge"),
    Literal("i3.8xlarge"),
    Literal("i3.16xlarge"),
    Literal("i3.metal"),
    Literal("i3en.large"),
    Literal("i3en.xlarge"),
    Literal("i3en.2xlarge"),
    Literal("i3en.3xlarge"),
    Literal("i3en.6xlarge"),
    Literal("i3en.12xlarge"),
    Literal("i3en.24xlarge"),
    Literal("i3en.metal"),
    Literal("im4gn.large"),
    Literal("im4gn.xlarge"),
    Literal("im4gn.2xlarge"),
    Literal("im4gn.4xlarge"),
    Literal("im4gn.8xlarge"),
    Literal("im4gn.16xlarge"),
    Literal("inf1.xlarge"),
    Literal("inf1.2xlarge"),
    Literal("inf1.6xlarge"),
    Literal("inf1.24xlarge"),
    Literal("is4gen.medium"),
    Literal("is4gen.large"),
    Literal("is4gen.xlarge"),
    Literal("is4gen.2xlarge"),
    Literal("is4gen.4xlarge"),
    Literal("is4gen.8xlarge"),
    Literal("m1.small"),
    Literal("m1.medium"),
    Literal("m1.large"),
    Literal("m1.xlarge"),
    Literal("m2.xlarge"),
    Literal("m2.2xlarge"),
    Literal("m2.4xlarge"),
    Literal("m3.medium"),
    Literal("m3.large"),
    Literal("m3.xlarge"),
    Literal("m3.2xlarge"),
    Literal("m4.large"),
    Literal("m4.xlarge"),
    Literal("m4.2xlarge"),
    Literal("m4.4xlarge"),
    Literal("m4.10xlarge"),
    Literal("m4.16xlarge"),
    Literal("m5.large"),
    Literal("m5.xlarge"),
    Literal("m5.2xlarge"),
    Literal("m5.4xlarge"),
    Literal("m5.8xlarge"),
    Literal("m5.12xlarge"),
    Literal("m5.16xlarge"),
    Literal("m5.24xlarge"),
    Literal("m5.metal"),
    Literal("m5a.large"),
    Literal("m5a.xlarge"),
    Literal("m5a.2xlarge"),
    Literal("m5a.4xlarge"),
    Literal("m5a.8xlarge"),
    Literal("m5a.12xlarge"),
    Literal("m5a.16xlarge"),
    Literal("m5a.24xlarge"),
    Literal("m5ad.large"),
    Literal("m5ad.xlarge"),
    Literal("m5ad.2xlarge"),
    Literal("m5ad.4xlarge"),
    Literal("m5ad.8xlarge"),
    Literal("m5ad.12xlarge"),
    Literal("m5ad.16xlarge"),
    Literal("m5ad.24xlarge"),
    Literal("m5d.large"),
    Literal("m5d.xlarge"),
    Literal("m5d.2xlarge"),
    Literal("m5d.4xlarge"),
    Literal("m5d.8xlarge"),
    Literal("m5d.12xlarge"),
    Literal("m5d.16xlarge"),
    Literal("m5d.24xlarge"),
    Literal("m5d.metal"),
    Literal("m5dn.large"),
    Literal("m5dn.xlarge"),
    Literal("m5dn.2xlarge"),
    Literal("m5dn.4xlarge"),
    Literal("m5dn.8xlarge"),
    Literal("m5dn.12xlarge"),
    Literal("m5dn.16xlarge"),
    Literal("m5dn.24xlarge"),
    Literal("m5dn.metal"),
    Literal("m5n.large"),
    Literal("m5n.xlarge"),
    Literal("m5n.2xlarge"),
    Literal("m5n.4xlarge"),
    Literal("m5n.8xlarge"),
    Literal("m5n.12xlarge"),
    Literal("m5n.16xlarge"),
    Literal("m5n.24xlarge"),
    Literal("m5n.metal"),
    Literal("m5zn.large"),
    Literal("m5zn.xlarge"),
    Literal("m5zn.2xlarge"),
    Literal("m5zn.3xlarge"),
    Literal("m5zn.6xlarge"),
    Literal("m5zn.12xlarge"),
    Literal("m5zn.metal"),
    Literal("m6a.large"),
    Literal("m6a.xlarge"),
    Literal("m6a.2xlarge"),
    Literal("m6a.4xlarge"),
    Literal("m6a.8xlarge"),
    Literal("m6a.12xlarge"),
    Literal("m6a.16xlarge"),
    Literal("m6a.24xlarge"),
    Literal("m6a.32xlarge"),
    Literal("m6a.48xlarge"),
    Literal("m6g.metal"),
    Literal("m6g.medium"),
    Literal("m6g.large"),
    Literal("m6g.xlarge"),
    Literal("m6g.2xlarge"),
    Literal("m6g.4xlarge"),
    Literal("m6g.8xlarge"),
    Literal("m6g.12xlarge"),
    Literal("m6g.16xlarge"),
    Literal("m6gd.metal"),
    Literal("m6gd.medium"),
    Literal("m6gd.large"),
    Literal("m6gd.xlarge"),
    Literal("m6gd.2xlarge"),
    Literal("m6gd.4xlarge"),
    Literal("m6gd.8xlarge"),
    Literal("m6gd.12xlarge"),
    Literal("m6gd.16xlarge"),
    Literal("m6i.large"),
    Literal("m6i.xlarge"),
    Literal("m6i.2xlarge"),
    Literal("m6i.4xlarge"),
    Literal("m6i.8xlarge"),
    Literal("m6i.12xlarge"),
    Literal("m6i.16xlarge"),
    Literal("m6i.24xlarge"),
    Literal("m6i.32xlarge"),
    Literal("m6i.metal"),
    Literal("mac1.metal"),
    Literal("p2.xlarge"),
    Literal("p2.8xlarge"),
    Literal("p2.16xlarge"),
    Literal("p3.2xlarge"),
    Literal("p3.8xlarge"),
    Literal("p3.16xlarge"),
    Literal("p3dn.24xlarge"),
    Literal("p4d.24xlarge"),
    Literal("r3.large"),
    Literal("r3.xlarge"),
    Literal("r3.2xlarge"),
    Literal("r3.4xlarge"),
    Literal("r3.8xlarge"),
    Literal("r4.large"),
    Literal("r4.xlarge"),
    Literal("r4.2xlarge"),
    Literal("r4.4xlarge"),
    Literal("r4.8xlarge"),
    Literal("r4.16xlarge"),
    Literal("r5.large"),
    Literal("r5.xlarge"),
    Literal("r5.2xlarge"),
    Literal("r5.4xlarge"),
    Literal("r5.8xlarge"),
    Literal("r5.12xlarge"),
    Literal("r5.16xlarge"),
    Literal("r5.24xlarge"),
    Literal("r5.metal"),
    Literal("r5a.large"),
    Literal("r5a.xlarge"),
    Literal("r5a.2xlarge"),
    Literal("r5a.4xlarge"),
    Literal("r5a.8xlarge"),
    Literal("r5a.12xlarge"),
    Literal("r5a.16xlarge"),
    Literal("r5a.24xlarge"),
    Literal("r5ad.large"),
    Literal("r5ad.xlarge"),
    Literal("r5ad.2xlarge"),
    Literal("r5ad.4xlarge"),
    Literal("r5ad.8xlarge"),
    Literal("r5ad.12xlarge"),
    Literal("r5ad.16xlarge"),
    Literal("r5ad.24xlarge"),
    Literal("r5b.large"),
    Literal("r5b.xlarge"),
    Literal("r5b.2xlarge"),
    Literal("r5b.4xlarge"),
    Literal("r5b.8xlarge"),
    Literal("r5b.12xlarge"),
    Literal("r5b.16xlarge"),
    Literal("r5b.24xlarge"),
    Literal("r5b.metal"),
    Literal("r5d.large"),
    Literal("r5d.xlarge"),
    Literal("r5d.2xlarge"),
    Literal("r5d.4xlarge"),
    Literal("r5d.8xlarge"),
    Literal("r5d.12xlarge"),
    Literal("r5d.16xlarge"),
    Literal("r5d.24xlarge"),
    Literal("r5d.metal"),
    Literal("r5dn.large"),
    Literal("r5dn.xlarge"),
    Literal("r5dn.2xlarge"),
    Literal("r5dn.4xlarge"),
    Literal("r5dn.8xlarge"),
    Literal("r5dn.12xlarge"),
    Literal("r5dn.16xlarge"),
    Literal("r5dn.24xlarge"),
    Literal("r5dn.metal"),
    Literal("r5n.large"),
    Literal("r5n.xlarge"),
    Literal("r5n.2xlarge"),
    Literal("r5n.4xlarge"),
    Literal("r5n.8xlarge"),
    Literal("r5n.12xlarge"),
    Literal("r5n.16xlarge"),
    Literal("r5n.24xlarge"),
    Literal("r5n.metal"),
    Literal("r6g.medium"),
    Literal("r6g.large"),
    Literal("r6g.xlarge"),
    Literal("r6g.2xlarge"),
    Literal("r6g.4xlarge"),
    Literal("r6g.8xlarge"),
    Literal("r6g.12xlarge"),
    Literal("r6g.16xlarge"),
    Literal("r6g.metal"),
    Literal("r6gd.medium"),
    Literal("r6gd.large"),
    Literal("r6gd.xlarge"),
    Literal("r6gd.2xlarge"),
    Literal("r6gd.4xlarge"),
    Literal("r6gd.8xlarge"),
    Literal("r6gd.12xlarge"),
    Literal("r6gd.16xlarge"),
    Literal("r6gd.metal"),
    Literal("r6i.large"),
    Literal("r6i.xlarge"),
    Literal("r6i.2xlarge"),
    Literal("r6i.4xlarge"),
    Literal("r6i.8xlarge"),
    Literal("r6i.12xlarge"),
    Literal("r6i.16xlarge"),
    Literal("r6i.24xlarge"),
    Literal("r6i.32xlarge"),
    Literal("r6i.metal"),
    Literal("t1.micro"),
    Literal("t2.nano"),
    Literal("t2.micro"),
    Literal("t2.small"),
    Literal("t2.medium"),
    Literal("t2.large"),
    Literal("t2.xlarge"),
    Literal("t2.2xlarge"),
    Literal("t3.nano"),
    Literal("t3.micro"),
    Literal("t3.small"),
    Literal("t3.medium"),
    Literal("t3.large"),
    Literal("t3.xlarge"),
    Literal("t3.2xlarge"),
    Literal("t3a.nano"),
    Literal("t3a.micro"),
    Literal("t3a.small"),
    Literal("t3a.medium"),
    Literal("t3a.large"),
    Literal("t3a.xlarge"),
    Literal("t3a.2xlarge"),
    Literal("t4g.nano"),
    Literal("t4g.micro"),
    Literal("t4g.small"),
    Literal("t4g.medium"),
    Literal("t4g.large"),
    Literal("t4g.xlarge"),
    Literal("t4g.2xlarge"),
    Literal("u-6tb1.56xlarge"),
    Literal("u-6tb1.112xlarge"),
    Literal("u-9tb1.112xlarge"),
    Literal("u-12tb1.112xlarge"),
    Literal("u-6tb1.metal"),
    Literal("u-9tb1.metal"),
    Literal("u-12tb1.metal"),
    Literal("u-18tb1.metal"),
    Literal("u-24tb1.metal"),
    Literal("vt1.3xlarge"),
    Literal("vt1.6xlarge"),
    Literal("vt1.24xlarge"),
    Literal("x1.16xlarge"),
    Literal("x1.32xlarge"),
    Literal("x1e.xlarge"),
    Literal("x1e.2xlarge"),
    Literal("x1e.4xlarge"),
    Literal("x1e.8xlarge"),
    Literal("x1e.16xlarge"),
    Literal("x1e.32xlarge"),
    Literal("x2iezn.2xlarge"),
    Literal("x2iezn.4xlarge"),
    Literal("x2iezn.6xlarge"),
    Literal("x2iezn.8xlarge"),
    Literal("x2iezn.12xlarge"),
    Literal("x2iezn.metal"),
    Literal("x2gd.medium"),
    Literal("x2gd.large"),
    Literal("x2gd.xlarge"),
    Literal("x2gd.2xlarge"),
    Literal("x2gd.4xlarge"),
    Literal("x2gd.8xlarge"),
    Literal("x2gd.12xlarge"),
    Literal("x2gd.16xlarge"),
    Literal("x2gd.metal"),
    Literal("z1d.large"),
    Literal("z1d.xlarge"),
    Literal("z1d.2xlarge"),
    Literal("z1d.3xlarge"),
    Literal("z1d.6xlarge"),
    Literal("z1d.12xlarge"),
    Literal("z1d.metal"),
    Literal("x2idn.16xlarge"),
    Literal("x2idn.24xlarge"),
    Literal("x2idn.32xlarge"),
    Literal("x2iedn.xlarge"),
    Literal("x2iedn.2xlarge"),
    Literal("x2iedn.4xlarge"),
    Literal("x2iedn.8xlarge"),
    Literal("x2iedn.16xlarge"),
    Literal("x2iedn.24xlarge"),
    Literal("x2iedn.32xlarge"),
    Literal("c6a.large"),
    Literal("c6a.xlarge"),
    Literal("c6a.2xlarge"),
    Literal("c6a.4xlarge"),
    Literal("c6a.8xlarge"),
    Literal("c6a.12xlarge"),
    Literal("c6a.16xlarge"),
    Literal("c6a.24xlarge"),
    Literal("c6a.32xlarge"),
    Literal("c6a.48xlarge"),
    Literal("c6a.metal"),
    Literal("m6a.metal"),
    Literal("i4i.large"),
    Literal("i4i.xlarge"),
    Literal("i4i.2xlarge"),
    Literal("i4i.4xlarge"),
    Literal("i4i.8xlarge"),
    Literal("i4i.16xlarge"),
    Literal("i4i.32xlarge"),
    Literal("i4i.metal"),
    Literal("x2idn.metal"),
    Literal("x2iedn.metal"),
    Literal("c7g.medium"),
    Literal("c7g.large"),
    Literal("c7g.xlarge"),
    Literal("c7g.2xlarge"),
    Literal("c7g.4xlarge"),
    Literal("c7g.8xlarge"),
    Literal("c7g.12xlarge"),
    Literal("c7g.16xlarge"),
    Literal("mac2.metal"),
    Literal("c6id.large"),
    Literal("c6id.xlarge"),
    Literal("c6id.2xlarge"),
    Literal("c6id.4xlarge"),
    Literal("c6id.8xlarge"),
    Literal("c6id.12xlarge"),
    Literal("c6id.16xlarge"),
    Literal("c6id.24xlarge"),
    Literal("c6id.32xlarge"),
    Literal("c6id.metal"),
    Literal("m6id.large"),
    Literal("m6id.xlarge"),
    Literal("m6id.2xlarge"),
    Literal("m6id.4xlarge"),
    Literal("m6id.8xlarge"),
    Literal("m6id.12xlarge"),
    Literal("m6id.16xlarge"),
    Literal("m6id.24xlarge"),
    Literal("m6id.32xlarge"),
    Literal("m6id.metal"),
    Literal("r6id.large"),
    Literal("r6id.xlarge"),
    Literal("r6id.2xlarge"),
    Literal("r6id.4xlarge"),
    Literal("r6id.8xlarge"),
    Literal("r6id.12xlarge"),
    Literal("r6id.16xlarge"),
    Literal("r6id.24xlarge"),
    Literal("r6id.32xlarge"),
    Literal("r6id.metal"),
    Literal("r6a.large"),
    Literal("r6a.xlarge"),
    Literal("r6a.2xlarge"),
    Literal("r6a.4xlarge"),
    Literal("r6a.8xlarge"),
    Literal("r6a.12xlarge"),
    Literal("r6a.16xlarge"),
    Literal("r6a.24xlarge"),
    Literal("r6a.32xlarge"),
    Literal("r6a.48xlarge"),
    Literal("r6a.metal"),
    Literal("p4de.24xlarge"),
    Literal("u-3tb1.56xlarge"),
    Literal("u-18tb1.112xlarge"),
    Literal("u-24tb1.112xlarge"),
    Literal("trn1.2xlarge"),
    Literal("trn1.32xlarge"),
    Literal("hpc6id.32xlarge"),
    Literal("c6in.large"),
    Literal("c6in.xlarge"),
    Literal("c6in.2xlarge"),
    Literal("c6in.4xlarge"),
    Literal("c6in.8xlarge"),
    Literal("c6in.12xlarge"),
    Literal("c6in.16xlarge"),
    Literal("c6in.24xlarge"),
    Literal("c6in.32xlarge"),
    Literal("m6in.large"),
    Literal("m6in.xlarge"),
    Literal("m6in.2xlarge"),
    Literal("m6in.4xlarge"),
    Literal("m6in.8xlarge"),
    Literal("m6in.12xlarge"),
    Literal("m6in.16xlarge"),
    Literal("m6in.24xlarge"),
    Literal("m6in.32xlarge"),
    Literal("m6idn.large"),
    Literal("m6idn.xlarge"),
    Literal("m6idn.2xlarge"),
    Literal("m6idn.4xlarge"),
    Literal("m6idn.8xlarge"),
    Literal("m6idn.12xlarge"),
    Literal("m6idn.16xlarge"),
    Literal("m6idn.24xlarge"),
    Literal("m6idn.32xlarge"),
    Literal("r6in.large"),
    Literal("r6in.xlarge"),
    Literal("r6in.2xlarge"),
    Literal("r6in.4xlarge"),
    Literal("r6in.8xlarge"),
    Literal("r6in.12xlarge"),
    Literal("r6in.16xlarge"),
    Literal("r6in.24xlarge"),
    Literal("r6in.32xlarge"),
    Literal("r6idn.large"),
    Literal("r6idn.xlarge"),
    Literal("r6idn.2xlarge"),
    Literal("r6idn.4xlarge"),
    Literal("r6idn.8xlarge"),
    Literal("r6idn.12xlarge"),
    Literal("r6idn.16xlarge"),
    Literal("r6idn.24xlarge"),
    Literal("r6idn.32xlarge"),
    Literal("c7g.metal"),
    Literal("m7g.medium"),
    Literal("m7g.large"),
    Literal("m7g.xlarge"),
    Literal("m7g.2xlarge"),
    Literal("m7g.4xlarge"),
    Literal("m7g.8xlarge"),
    Literal("m7g.12xlarge"),
    Literal("m7g.16xlarge"),
    Literal("m7g.metal"),
    Literal("r7g.medium"),
    Literal("r7g.large"),
    Literal("r7g.xlarge"),
    Literal("r7g.2xlarge"),
    Literal("r7g.4xlarge"),
    Literal("r7g.8xlarge"),
    Literal("r7g.12xlarge"),
    Literal("r7g.16xlarge"),
    Literal("r7g.metal"),
    Literal("c6in.metal"),
    Literal("m6in.metal"),
    Literal("m6idn.metal"),
    Literal("r6in.metal"),
    Literal("r6idn.metal"),
    Literal("inf2.xlarge"),
    Literal("inf2.8xlarge"),
    Literal("inf2.24xlarge"),
    Literal("inf2.48xlarge"),
    Literal("trn1n.32xlarge"),
    Literal("i4g.large"),
    Literal("i4g.xlarge"),
    Literal("i4g.2xlarge"),
    Literal("i4g.4xlarge"),
    Literal("i4g.8xlarge"),
    Literal("i4g.16xlarge"),
    Literal("hpc7g.4xlarge"),
    Literal("hpc7g.8xlarge"),
    Literal("hpc7g.16xlarge"),
    Literal("c7gn.medium"),
    Literal("c7gn.large"),
    Literal("c7gn.xlarge"),
    Literal("c7gn.2xlarge"),
    Literal("c7gn.4xlarge"),
    Literal("c7gn.8xlarge"),
    Literal("c7gn.12xlarge"),
    Literal("c7gn.16xlarge"),
    Literal("p5.48xlarge"),
    Literal("m7i.large"),
    Literal("m7i.xlarge"),
    Literal("m7i.2xlarge"),
    Literal("m7i.4xlarge"),
    Literal("m7i.8xlarge"),
    Literal("m7i.12xlarge"),
    Literal("m7i.16xlarge"),
    Literal("m7i.24xlarge"),
    Literal("m7i.48xlarge"),
    Literal("m7i-flex.large"),
    Literal("m7i-flex.xlarge"),
    Literal("m7i-flex.2xlarge"),
    Literal("m7i-flex.4xlarge"),
    Literal("m7i-flex.8xlarge"),
    Literal("m7a.medium"),
    Literal("m7a.large"),
    Literal("m7a.xlarge"),
    Literal("m7a.2xlarge"),
    Literal("m7a.4xlarge"),
    Literal("m7a.8xlarge"),
    Literal("m7a.12xlarge"),
    Literal("m7a.16xlarge"),
    Literal("m7a.24xlarge"),
    Literal("m7a.32xlarge"),
    Literal("m7a.48xlarge"),
    Literal("m7a.metal-48xl"),
    Literal("hpc7a.12xlarge"),
    Literal("hpc7a.24xlarge"),
    Literal("hpc7a.48xlarge"),
    Literal("hpc7a.96xlarge"),
    Literal("c7gd.medium"),
    Literal("c7gd.large"),
    Literal("c7gd.xlarge"),
    Literal("c7gd.2xlarge"),
    Literal("c7gd.4xlarge"),
    Literal("c7gd.8xlarge"),
    Literal("c7gd.12xlarge"),
    Literal("c7gd.16xlarge"),
    Literal("m7gd.medium"),
    Literal("m7gd.large"),
    Literal("m7gd.xlarge"),
    Literal("m7gd.2xlarge"),
    Literal("m7gd.4xlarge"),
    Literal("m7gd.8xlarge"),
    Literal("m7gd.12xlarge"),
    Literal("m7gd.16xlarge"),
    Literal("r7gd.medium"),
    Literal("r7gd.large"),
    Literal("r7gd.xlarge"),
    Literal("r7gd.2xlarge"),
    Literal("r7gd.4xlarge"),
    Literal("r7gd.8xlarge"),
    Literal("r7gd.12xlarge"),
    Literal("r7gd.16xlarge"),
    Literal("r7a.medium"),
    Literal("r7a.large"),
    Literal("r7a.xlarge"),
    Literal("r7a.2xlarge"),
    Literal("r7a.4xlarge"),
    Literal("r7a.8xlarge"),
    Literal("r7a.12xlarge"),
    Literal("r7a.16xlarge"),
    Literal("r7a.24xlarge"),
    Literal("r7a.32xlarge"),
    Literal("r7a.48xlarge"),
    Literal("c7i.large"),
    Literal("c7i.xlarge"),
    Literal("c7i.2xlarge"),
    Literal("c7i.4xlarge"),
    Literal("c7i.8xlarge"),
    Literal("c7i.12xlarge"),
    Literal("c7i.16xlarge"),
    Literal("c7i.24xlarge"),
    Literal("c7i.48xlarge"),
    Literal("mac2-m2pro.metal"),
    Literal("r7iz.large"),
    Literal("r7iz.xlarge"),
    Literal("r7iz.2xlarge"),
    Literal("r7iz.4xlarge"),
    Literal("r7iz.8xlarge"),
    Literal("r7iz.12xlarge"),
    Literal("r7iz.16xlarge"),
    Literal("r7iz.32xlarge"),
    Literal("c7a.medium"),
    Literal("c7a.large"),
    Literal("c7a.xlarge"),
    Literal("c7a.2xlarge"),
    Literal("c7a.4xlarge"),
    Literal("c7a.8xlarge"),
    Literal("c7a.12xlarge"),
    Literal("c7a.16xlarge"),
    Literal("c7a.24xlarge"),
    Literal("c7a.32xlarge"),
    Literal("c7a.48xlarge"),
    Literal("c7a.metal-48xl"),
    Literal("r7a.metal-48xl"),
    Literal("r7i.large"),
    Literal("r7i.xlarge"),
    Literal("r7i.2xlarge"),
    Literal("r7i.4xlarge"),
    Literal("r7i.8xlarge"),
    Literal("r7i.12xlarge"),
    Literal("r7i.16xlarge"),
    Literal("r7i.24xlarge"),
    Literal("r7i.48xlarge"),
    Literal("dl2q.24xlarge"),
    Literal("mac2-m2.metal"),
    Literal("i4i.12xlarge"),
    Literal("i4i.24xlarge"),
    Literal("c7i.metal-24xl"),
    Literal("c7i.metal-48xl"),
    Literal("m7i.metal-24xl"),
    Literal("m7i.metal-48xl"),
    Literal("r7i.metal-24xl"),
    Literal("r7i.metal-48xl"),
    Literal("r7iz.metal-16xl"),
    Literal("r7iz.metal-32xl"),
    Literal("c7gd.metal"),
    Literal("m7gd.metal"),
    Literal("r7gd.metal"),
    Literal("g6.xlarge"),
    Literal("g6.2xlarge"),
    Literal("g6.4xlarge"),
    Literal("g6.8xlarge"),
    Literal("g6.12xlarge"),
    Literal("g6.16xlarge"),
    Literal("g6.24xlarge"),
    Literal("g6.48xlarge"),
    Literal("gr6.4xlarge"),
    Literal("gr6.8xlarge"),
    Literal("c7i-flex.large"),
    Literal("c7i-flex.xlarge"),
    Literal("c7i-flex.2xlarge"),
    Literal("c7i-flex.4xlarge"),
    Literal("c7i-flex.8xlarge"),
    Literal("u7i-12tb.224xlarge"),
    Literal("u7in-16tb.224xlarge"),
    Literal("u7in-24tb.224xlarge"),
    Literal("u7in-32tb.224xlarge"),
    Literal("u7ib-12tb.224xlarge"),
    Literal("c7gn.metal"),
    Literal("r8g.medium"),
    Literal("r8g.large"),
    Literal("r8g.xlarge"),
    Literal("r8g.2xlarge"),
    Literal("r8g.4xlarge"),
    Literal("r8g.8xlarge"),
    Literal("r8g.12xlarge"),
    Literal("r8g.16xlarge"),
    Literal("r8g.24xlarge"),
    Literal("r8g.48xlarge"),
    Literal("r8g.metal-24xl"),
    Literal("r8g.metal-48xl"),
    Literal("mac2-m1ultra.metal"),
    Literal("g6e.xlarge"),
    Literal("g6e.2xlarge"),
    Literal("g6e.4xlarge"),
    Literal("g6e.8xlarge"),
    Literal("g6e.12xlarge"),
    Literal("g6e.16xlarge"),
    Literal("g6e.24xlarge"),
    Literal("g6e.48xlarge"),
    Literal("c8g.medium"),
    Literal("c8g.large"),
    Literal("c8g.xlarge"),
    Literal("c8g.2xlarge"),
    Literal("c8g.4xlarge"),
    Literal("c8g.8xlarge"),
    Literal("c8g.12xlarge"),
    Literal("c8g.16xlarge"),
    Literal("c8g.24xlarge"),
    Literal("c8g.48xlarge"),
    Literal("c8g.metal-24xl"),
    Literal("c8g.metal-48xl"),
    Literal("m8g.medium"),
    Literal("m8g.large"),
    Literal("m8g.xlarge"),
    Literal("m8g.2xlarge"),
    Literal("m8g.4xlarge"),
    Literal("m8g.8xlarge"),
    Literal("m8g.12xlarge"),
    Literal("m8g.16xlarge"),
    Literal("m8g.24xlarge"),
    Literal("m8g.48xlarge"),
    Literal("m8g.metal-24xl"),
    Literal("m8g.metal-48xl"),
    Literal("x8g.medium"),
    Literal("x8g.large"),
    Literal("x8g.xlarge"),
    Literal("x8g.2xlarge"),
    Literal("x8g.4xlarge"),
    Literal("x8g.8xlarge"),
    Literal("x8g.12xlarge"),
    Literal("x8g.16xlarge"),
    Literal("x8g.24xlarge"),
    Literal("x8g.48xlarge"),
    Literal("x8g.metal-24xl"),
    Literal("x8g.metal-48xl"),
    Literal("i7ie.large"),
    Literal("i7ie.xlarge"),
    Literal("i7ie.2xlarge"),
    Literal("i7ie.3xlarge"),
    Literal("i7ie.6xlarge"),
    Literal("i7ie.12xlarge"),
    Literal("i7ie.18xlarge"),
    Literal("i7ie.24xlarge"),
    Literal("i7ie.48xlarge"),
    Literal("i8g.large"),
    Literal("i8g.xlarge"),
    Literal("i8g.2xlarge"),
    Literal("i8g.4xlarge"),
    Literal("i8g.8xlarge"),
    Literal("i8g.12xlarge"),
    Literal("i8g.16xlarge"),
    Literal("i8g.24xlarge"),
    Literal("i8g.metal-24xl"),
    Literal("u7i-6tb.112xlarge"),
    Literal("u7i-8tb.112xlarge"),
    Literal("u7inh-32tb.480xlarge"),
    Literal("p5e.48xlarge"),
    Literal("p5en.48xlarge"),
    Literal("f2.12xlarge"),
    Literal("f2.48xlarge"),
    Literal("trn2.48xlarge"),
    Literal("c7i-flex.12xlarge"),
    Literal("c7i-flex.16xlarge"),
    Literal("m7i-flex.12xlarge"),
    Literal("m7i-flex.16xlarge"),
    Literal("i7ie.metal-24xl"),
    Literal("i7ie.metal-48xl"),
    Literal("i8g.48xlarge"),
    Literal("c8gd.medium"),
    Literal("c8gd.large"),
    Literal("c8gd.xlarge"),
    Literal("c8gd.2xlarge"),
    Literal("c8gd.4xlarge"),
    Literal("c8gd.8xlarge"),
    Literal("c8gd.12xlarge"),
    Literal("c8gd.16xlarge"),
    Literal("c8gd.24xlarge"),
    Literal("c8gd.48xlarge"),
    Literal("c8gd.metal-24xl"),
    Literal("c8gd.metal-48xl"),
    Literal("i7i.large"),
    Literal("i7i.xlarge"),
    Literal("i7i.2xlarge"),
    Literal("i7i.4xlarge"),
    Literal("i7i.8xlarge"),
    Literal("i7i.12xlarge"),
    Literal("i7i.16xlarge"),
    Literal("i7i.24xlarge"),
    Literal("i7i.48xlarge"),
    Literal("i7i.metal-24xl"),
    Literal("i7i.metal-48xl"),
    Literal("p6-b200.48xlarge"),
    Literal("m8gd.medium"),
    Literal("m8gd.large"),
    Literal("m8gd.xlarge"),
    Literal("m8gd.2xlarge"),
    Literal("m8gd.4xlarge"),
    Literal("m8gd.8xlarge"),
    Literal("m8gd.12xlarge"),
    Literal("m8gd.16xlarge"),
    Literal("m8gd.24xlarge"),
    Literal("m8gd.48xlarge"),
    Literal("m8gd.metal-24xl"),
    Literal("m8gd.metal-48xl"),
    Literal("r8gd.medium"),
    Literal("r8gd.large"),
    Literal("r8gd.xlarge"),
    Literal("r8gd.2xlarge"),
    Literal("r8gd.4xlarge"),
    Literal("r8gd.8xlarge"),
    Literal("r8gd.12xlarge"),
    Literal("r8gd.16xlarge"),
    Literal("r8gd.24xlarge"),
    Literal("r8gd.48xlarge"),
    Literal("r8gd.metal-24xl"),
    Literal("r8gd.metal-48xl"),
    Literal("c8gn.medium"),
    Literal("c8gn.large"),
    Literal("c8gn.xlarge"),
    Literal("c8gn.2xlarge"),
    Literal("c8gn.4xlarge"),
    Literal("c8gn.8xlarge"),
    Literal("c8gn.12xlarge"),
    Literal("c8gn.16xlarge"),
    Literal("c8gn.24xlarge"),
    Literal("c8gn.48xlarge"),
    Literal("c8gn.metal-24xl"),
    Literal("c8gn.metal-48xl"),
    Literal("f2.6xlarge"),
    Literal("p6e-gb200.36xlarge"),
    Literal("g6f.large"),
    Literal("g6f.xlarge"),
    Literal("g6f.2xlarge"),
    Literal("g6f.4xlarge"),
    Literal("gr6f.4xlarge"),
    Literal("p5.4xlarge"),
    Literal("r8i.large"),
    Literal("r8i.xlarge"),
    Literal("r8i.2xlarge"),
    Literal("r8i.4xlarge"),
    Literal("r8i.8xlarge"),
    Literal("r8i.12xlarge"),
    Literal("r8i.16xlarge"),
    Literal("r8i.24xlarge"),
    Literal("r8i.32xlarge"),
    Literal("r8i.48xlarge"),
    Literal("r8i.96xlarge"),
    Literal("r8i.metal-48xl"),
    Literal("r8i.metal-96xl"),
    Literal("r8i-flex.large"),
    Literal("r8i-flex.xlarge"),
    Literal("r8i-flex.2xlarge"),
    Literal("r8i-flex.4xlarge"),
    Literal("r8i-flex.8xlarge"),
    Literal("r8i-flex.12xlarge"),
    Literal("r8i-flex.16xlarge"),
    Literal("m8i.large"),
    Literal("m8i.xlarge"),
    Literal("m8i.2xlarge"),
    Literal("m8i.4xlarge"),
    Literal("m8i.8xlarge"),
    Literal("m8i.12xlarge"),
    Literal("m8i.16xlarge"),
    Literal("m8i.24xlarge"),
    Literal("m8i.32xlarge"),
    Literal("m8i.48xlarge"),
    Literal("m8i.96xlarge"),
    Literal("m8i.metal-48xl"),
    Literal("m8i.metal-96xl"),
    Literal("m8i-flex.large"),
    Literal("m8i-flex.xlarge"),
    Literal("m8i-flex.2xlarge"),
    Literal("m8i-flex.4xlarge"),
    Literal("m8i-flex.8xlarge"),
    Literal("m8i-flex.12xlarge"),
    Literal("m8i-flex.16xlarge"),
    Literal("i8ge.large"),
    Literal("i8ge.xlarge"),
    Literal("i8ge.2xlarge"),
    Literal("i8ge.3xlarge"),
    Literal("i8ge.6xlarge"),
    Literal("i8ge.12xlarge"),
    Literal("i8ge.18xlarge"),
    Literal("i8ge.24xlarge"),
    Literal("i8ge.48xlarge"),
    Literal("i8ge.metal-24xl"),
    Literal("i8ge.metal-48xl"),
    Literal("mac-m4.metal"),
    Literal("mac-m4pro.metal"),
    Literal("r8gn.medium"),
    Literal("r8gn.large"),
    Literal("r8gn.xlarge"),
    Literal("r8gn.2xlarge"),
    Literal("r8gn.4xlarge"),
    Literal("r8gn.8xlarge"),
    Literal("r8gn.12xlarge"),
    Literal("r8gn.16xlarge"),
    Literal("r8gn.24xlarge"),
    Literal("r8gn.48xlarge"),
    Literal("r8gn.metal-24xl"),
    Literal("r8gn.metal-48xl"),
    Literal("c8i.large"),
    Literal("c8i.xlarge"),
    Literal("c8i.2xlarge"),
    Literal("c8i.4xlarge"),
    Literal("c8i.8xlarge"),
    Literal("c8i.12xlarge"),
    Literal("c8i.16xlarge"),
    Literal("c8i.24xlarge"),
    Literal("c8i.32xlarge"),
    Literal("c8i.48xlarge"),
    Literal("c8i.96xlarge"),
    Literal("c8i.metal-48xl"),
    Literal("c8i.metal-96xl"),
    Literal("c8i-flex.large"),
    Literal("c8i-flex.xlarge"),
    Literal("c8i-flex.2xlarge"),
    Literal("c8i-flex.4xlarge"),
    Literal("c8i-flex.8xlarge"),
    Literal("c8i-flex.12xlarge"),
    Literal("c8i-flex.16xlarge"),
    Literal("r8gb.medium"),
    Literal("r8gb.large"),
    Literal("r8gb.xlarge"),
    Literal("r8gb.2xlarge"),
    Literal("r8gb.4xlarge"),
    Literal("r8gb.8xlarge"),
    Literal("r8gb.12xlarge"),
    Literal("r8gb.16xlarge"),
    Literal("r8gb.24xlarge"),
    Literal("r8gb.metal-24xl"),
    Literal("m8a.medium"),
    Literal("m8a.large"),
    Literal("m8a.xlarge"),
    Literal("m8a.2xlarge"),
    Literal("m8a.4xlarge"),
    Literal("m8a.8xlarge"),
    Literal("m8a.12xlarge"),
    Literal("m8a.16xlarge"),
    Literal("m8a.24xlarge"),
    Literal("m8a.48xlarge"),
    Literal("m8a.metal-24xl"),
    Literal("m8a.metal-48xl"),
    Literal("trn2.3xlarge"),
    Literal("r8a.medium"),
    Literal("r8a.large"),
    Literal("r8a.xlarge"),
    Literal("r8a.2xlarge"),
    Literal("r8a.4xlarge"),
    Literal("r8a.8xlarge"),
    Literal("r8a.12xlarge"),
    Literal("r8a.16xlarge"),
    Literal("r8a.24xlarge"),
    Literal("r8a.48xlarge"),
    Literal("r8a.metal-24xl"),
    Literal("r8a.metal-48xl"),
    Literal("p6-b300.48xlarge"),
    Literal("c8a.medium"),
    Literal("c8a.large"),
    Literal("c8a.xlarge"),
    Literal("c8a.2xlarge"),
    Literal("c8a.4xlarge"),
    Literal("c8a.8xlarge"),
    Literal("c8a.12xlarge"),
    Literal("c8a.16xlarge"),
    Literal("c8a.24xlarge"),
    Literal("c8a.48xlarge"),
    Literal("c8a.metal-24xl"),
    Literal("c8a.metal-48xl"),
    Literal("c8gb.12xlarge"),
    Literal("c8gb.16xlarge"),
    Literal("c8gb.24xlarge"),
    Literal("c8gb.2xlarge"),
    Literal("c8gb.4xlarge"),
    Literal("c8gb.8xlarge"),
    Literal("c8gb.large"),
    Literal("c8gb.medium"),
    Literal("c8gb.metal-24xl"),
    Literal("c8gb.xlarge"),
    Literal("c8gb.48xlarge"),
    Literal("c8gb.metal-48xl"),
    Literal("m8gb.12xlarge"),
    Literal("m8gb.16xlarge"),
    Literal("m8gb.24xlarge"),
    Literal("m8gb.2xlarge"),
    Literal("m8gb.4xlarge"),
    Literal("m8gb.8xlarge"),
    Literal("m8gb.large"),
    Literal("m8gb.medium"),
    Literal("m8gb.xlarge"),
    Literal("m8gb.48xlarge"),
    Literal("m8gb.metal-24xl"),
    Literal("m8gb.metal-48xl"),
    Literal("m8gn.12xlarge"),
    Literal("m8gn.16xlarge"),
    Literal("m8gn.24xlarge"),
    Literal("m8gn.2xlarge"),
    Literal("m8gn.48xlarge"),
    Literal("m8gn.4xlarge"),
    Literal("m8gn.8xlarge"),
    Literal("m8gn.large"),
    Literal("m8gn.medium"),
    Literal("m8gn.xlarge"),
    Literal("m8gn.metal-24xl"),
    Literal("m8gn.metal-48xl"),
    Literal("x8aedz.12xlarge"),
    Literal("x8aedz.24xlarge"),
    Literal("x8aedz.3xlarge"),
    Literal("x8aedz.6xlarge"),
    Literal("x8aedz.large"),
    Literal("x8aedz.metal-12xl"),
    Literal("x8aedz.metal-24xl"),
    Literal("x8aedz.xlarge"),
    Literal("m8azn.medium"),
    Literal("m8azn.large"),
    Literal("m8azn.xlarge"),
    Literal("m8azn.3xlarge"),
    Literal("m8azn.6xlarge"),
    Literal("m8azn.12xlarge"),
    Literal("m8azn.24xlarge"),
    Literal("m8azn.metal-12xl"),
    Literal("m8azn.metal-24xl"),
    Literal("x8i.large"),
    Literal("x8i.xlarge"),
    Literal("x8i.2xlarge"),
    Literal("x8i.4xlarge"),
    Literal("x8i.8xlarge"),
    Literal("x8i.12xlarge"),
    Literal("x8i.16xlarge"),
    Literal("x8i.24xlarge"),
    Literal("x8i.32xlarge"),
    Literal("x8i.48xlarge"),
    Literal("x8i.64xlarge"),
    Literal("x8i.96xlarge"),
    Literal("x8i.metal-48xl"),
    Literal("x8i.metal-96xl"),
    Literal("mac-m4max.metal"),
    Literal("g7e.2xlarge"),
    Literal("g7e.4xlarge"),
    Literal("g7e.8xlarge"),
    Literal("g7e.12xlarge"),
    Literal("g7e.24xlarge"),
    Literal("g7e.48xlarge"),
    Literal("r8id.large"),
    Literal("r8id.xlarge"),
    Literal("r8id.2xlarge"),
    Literal("r8id.4xlarge"),
    Literal("r8id.8xlarge"),
    Literal("r8id.12xlarge"),
    Literal("r8id.16xlarge"),
    Literal("r8id.24xlarge"),
    Literal("r8id.32xlarge"),
    Literal("r8id.48xlarge"),
    Literal("r8id.96xlarge"),
    Literal("r8id.metal-48xl"),
    Literal("r8id.metal-96xl"),
    Literal("c8id.large"),
    Literal("c8id.xlarge"),
    Literal("c8id.2xlarge"),
    Literal("c8id.4xlarge"),
    Literal("c8id.8xlarge"),
    Literal("c8id.12xlarge"),
    Literal("c8id.16xlarge"),
    Literal("c8id.24xlarge"),
    Literal("c8id.32xlarge"),
    Literal("c8id.48xlarge"),
    Literal("c8id.96xlarge"),
    Literal("c8id.metal-48xl"),
    Literal("c8id.metal-96xl"),
    Literal("m8id.large"),
    Literal("m8id.xlarge"),
    Literal("m8id.2xlarge"),
    Literal("m8id.4xlarge"),
    Literal("m8id.8xlarge"),
    Literal("m8id.12xlarge"),
    Literal("m8id.16xlarge"),
    Literal("m8id.24xlarge"),
    Literal("m8id.32xlarge"),
    Literal("m8id.48xlarge"),
    Literal("m8id.96xlarge"),
    Literal("m8id.metal-48xl"),
    Literal("m8id.metal-96xl"),
    Literal("hpc8a.96xlarge"),
    Literal("c8in.large"),
    Literal("c8in.xlarge"),
    Literal("c8in.2xlarge"),
    Literal("c8in.4xlarge"),
    Literal("c8in.8xlarge"),
    Literal("c8in.12xlarge"),
    Literal("c8in.16xlarge"),
    Literal("c8in.24xlarge"),
    Literal("c8in.32xlarge"),
    Literal("c8in.48xlarge"),
    Literal("c8in.96xlarge"),
    Literal("c8in.metal-48xl"),
    Literal("c8in.metal-96xl"),
    Literal("c8ib.large"),
    Literal("c8ib.xlarge"),
    Literal("c8ib.2xlarge"),
    Literal("c8ib.4xlarge"),
    Literal("c8ib.8xlarge"),
    Literal("c8ib.12xlarge"),
    Literal("c8ib.16xlarge"),
    Literal("c8ib.24xlarge"),
    Literal("c8ib.32xlarge"),
    Literal("c8ib.48xlarge"),
    Literal("c8ib.96xlarge"),
    Literal("c8ib.metal-48xl"),
    Literal("c8ib.metal-96xl"),
    Literal("r8in.large"),
    Literal("r8in.xlarge"),
    Literal("r8in.2xlarge"),
    Literal("r8in.4xlarge"),
    Literal("r8in.8xlarge"),
    Literal("r8in.12xlarge"),
    Literal("r8in.16xlarge"),
    Literal("r8in.24xlarge"),
    Literal("r8in.32xlarge"),
    Literal("r8in.48xlarge"),
    Literal("r8in.96xlarge"),
    Literal("r8ib.large"),
    Literal("r8ib.xlarge"),
    Literal("r8ib.2xlarge"),
    Literal("r8ib.4xlarge"),
    Literal("r8ib.8xlarge"),
    Literal("r8ib.12xlarge"),
    Literal("r8ib.16xlarge"),
    Literal("r8ib.24xlarge"),
    Literal("r8ib.32xlarge"),
    Literal("r8ib.48xlarge"),
    Literal("r8ib.96xlarge"),
    Literal("m8in.large"),
    Literal("m8in.xlarge"),
    Literal("m8in.2xlarge"),
    Literal("m8in.4xlarge"),
    Literal("m8in.8xlarge"),
    Literal("m8in.12xlarge"),
    Literal("m8in.16xlarge"),
    Literal("m8in.24xlarge"),
    Literal("m8in.32xlarge"),
    Literal("m8in.48xlarge"),
    Literal("m8in.96xlarge"),
    Literal("m8ib.large"),
    Literal("m8ib.xlarge"),
    Literal("m8ib.2xlarge"),
    Literal("m8ib.4xlarge"),
    Literal("m8ib.8xlarge"),
    Literal("m8ib.12xlarge"),
    Literal("m8ib.16xlarge"),
    Literal("m8ib.24xlarge"),
    Literal("m8ib.32xlarge"),
    Literal("m8ib.48xlarge"),
    Literal("m8ib.96xlarge"),
    Literal("m8ine.large"),
    Literal("m8ine.xlarge"),
    Literal("m8ine.2xlarge"),
    Literal("m8ine.4xlarge"),
    Literal("m8ine.8xlarge"),
    Literal("m8ine.12xlarge"),
    Literal("c8ine.large"),
    Literal("c8ine.xlarge"),
    Literal("c8ine.2xlarge"),
    Literal("c8ine.4xlarge"),
    Literal("c8ine.8xlarge"),
    Literal("c8ine.12xlarge"),
    Literal("m8idn.large"),
    Literal("m8idn.xlarge"),
    Literal("m8idn.2xlarge"),
    Literal("m8idn.4xlarge"),
    Literal("m8idn.8xlarge"),
    Literal("m8idn.12xlarge"),
    Literal("m8idn.16xlarge"),
    Literal("m8idn.24xlarge"),
    Literal("m8idn.32xlarge"),
    Literal("m8idn.48xlarge"),
    Literal("m8idn.96xlarge"),
    Literal("r8idn.large"),
    Literal("r8idn.xlarge"),
    Literal("r8idn.2xlarge"),
    Literal("r8idn.4xlarge"),
    Literal("r8idn.8xlarge"),
    Literal("r8idn.12xlarge"),
    Literal("r8idn.16xlarge"),
    Literal("r8idn.24xlarge"),
    Literal("r8idn.32xlarge"),
    Literal("r8idn.48xlarge"),
    Literal("r8idn.96xlarge"),
    Literal("m8idb.large"),
    Literal("m8idb.xlarge"),
    Literal("m8idb.2xlarge"),
    Literal("m8idb.4xlarge"),
    Literal("m8idb.8xlarge"),
    Literal("m8idb.12xlarge"),
    Literal("m8idb.16xlarge"),
    Literal("m8idb.24xlarge"),
    Literal("m8idb.32xlarge"),
    Literal("m8idb.48xlarge"),
    Literal("m8idb.96xlarge"),
    Literal("r8idb.large"),
    Literal("r8idb.xlarge"),
    Literal("r8idb.2xlarge"),
    Literal("r8idb.4xlarge"),
    Literal("r8idb.8xlarge"),
    Literal("r8idb.12xlarge"),
    Literal("r8idb.16xlarge"),
    Literal("r8idb.24xlarge"),
    Literal("r8idb.32xlarge"),
    Literal("r8idb.48xlarge"),
    Literal("r8idb.96xlarge"),
    Literal("mac-m3ultra.metal"),
    Literal("m9g.large"),
    Literal("m9g.xlarge"),
    Literal("m9g.2xlarge"),
    Literal("m9g.4xlarge"),
    Literal("m9g.8xlarge"),
    Literal("m9g.12xlarge"),
    Literal("m9g.16xlarge"),
    Literal("m9g.24xlarge"),
    Literal("m9g.48xlarge"),
    Literal("m9g.metal-24xl"),
    Literal("m9g.metal-48xl"),
    Literal("m9gd.large"),
    Literal("m9gd.xlarge"),
    Literal("m9gd.2xlarge"),
    Literal("m9gd.4xlarge"),
    Literal("m9gd.8xlarge"),
    Literal("m9gd.12xlarge"),
    Literal("m9gd.16xlarge"),
    Literal("m9gd.24xlarge"),
    Literal("m9gd.48xlarge"),
    Literal("m9gd.metal-24xl"),
    Literal("m9gd.metal-48xl"),
    Literal("r8in.metal-48xl"),
    Literal("r8in.metal-96xl"),
    Literal("r8ib.metal-48xl"),
    Literal("r8ib.metal-96xl"),
    Literal("r8idn.metal-48xl"),
    Literal("r8idn.metal-96xl"),
    Literal("r8idb.metal-48xl"),
    Literal("r8idb.metal-96xl"),
    Literal("m8in.metal-48xl"),
    Literal("m8in.metal-96xl"),
    Literal("m8ib.metal-48xl"),
    Literal("m8ib.metal-96xl"),
    Literal("m8idn.metal-48xl"),
    Literal("m8idn.metal-96xl"),
    Literal("m8idb.metal-48xl"),
    Literal("m8idb.metal-96xl"),
    Literal("g7.2xlarge"),
    Literal("g7.4xlarge"),
    Literal("g7.8xlarge"),
    Literal("g7.12xlarge"),
    Literal("g7.24xlarge"),
    Literal("g7.48xlarge"),
    Literal("c9g.medium"),
    Literal("c9g.large"),
    Literal("c9g.xlarge"),
    Literal("c9g.2xlarge"),
    Literal("c9g.4xlarge"),
    Literal("c9g.8xlarge"),
    Literal("c9g.12xlarge"),
    Literal("c9g.16xlarge"),
    Literal("c9g.24xlarge"),
    Literal("c9g.48xlarge"),
    Literal("c9g.metal-48xl"),
    Literal("c9gd.medium"),
    Literal("c9gd.large"),
    Literal("c9gd.xlarge"),
    Literal("c9gd.2xlarge"),
    Literal("c9gd.4xlarge"),
    Literal("c9gd.8xlarge"),
    Literal("c9gd.12xlarge"),
    Literal("c9gd.16xlarge"),
    Literal("c9gd.24xlarge"),
    Literal("c9gd.48xlarge"),
    Literal("c9gd.metal-48xl"),
    Literal("r9g.medium"),
    Literal("r9g.large"),
    Literal("r9g.xlarge"),
    Literal("r9g.2xlarge"),
    Literal("r9g.4xlarge"),
    Literal("r9g.8xlarge"),
    Literal("r9g.12xlarge"),
    Literal("r9g.16xlarge"),
    Literal("r9g.24xlarge"),
    Literal("r9g.48xlarge"),
    Literal("r9g.metal-48xl"),
    Literal("r9gd.medium"),
    Literal("r9gd.large"),
    Literal("r9gd.xlarge"),
    Literal("r9gd.2xlarge"),
    Literal("r9gd.4xlarge"),
    Literal("r9gd.8xlarge"),
    Literal("r9gd.12xlarge"),
    Literal("r9gd.16xlarge"),
    Literal("r9gd.24xlarge"),
    Literal("r9gd.48xlarge"),
    Literal("r9gd.metal-48xl"),
    Literal("m9g.medium"),
    Literal("t8i.nano"),
    Literal("t8i.micro"),
    Literal("t8i.small"),
    Literal("t8i.medium"),
    Literal("i8g.metal-48xl"),
    Literal("r8gb.48xlarge"),
    Literal("r8gb.metal-48xl"),
    Literal("m9gd.medium"),
    Literal("trn2u.48xlarge"),
    Literal("t9g.nano"),
    Literal("t9g.micro"),
    Literal("t9g.small"),
    Literal("t9g.medium"),
    Literal("g7.metal"),
    Literal("trn3.48xlarge"),
    Literal("i9g.large"),
    Literal("i9g.xlarge"),
    Literal("i9g.2xlarge"),
    Literal("i9g.4xlarge"),
    Literal("i9g.8xlarge"),
    Literal("i9g.12xlarge"),
    Literal("i9g.16xlarge"),
    Literal("i9g.24xlarge"),
    Literal("i9g.48xlarge"),
    Literal("i9g.metal-48xl"),
    Literal("i9ge.large"),
    Literal("i9ge.xlarge"),
    Literal("i9ge.2xlarge"),
    Literal("i9ge.3xlarge"),
    Literal("i9ge.6xlarge"),
    Literal("i9ge.12xlarge"),
    Literal("i9ge.18xlarge"),
    Literal("i9ge.24xlarge"),
    Literal("i9ge.48xlarge"),
    Literal("i9ge.metal-48xl"),
    Literal("x9g.medium"),
    Literal("x9g.large"),
    Literal("x9g.xlarge"),
    Literal("x9g.2xlarge"),
    Literal("x9g.4xlarge"),
    Literal("x9g.12xlarge"),
    Literal("x9g.24xlarge"),
    Literal("x9g.48xlarge"),
    Literal("x9g.metal-48xl"),
    Literal("x9gd.medium"),
    Literal("x9gd.large"),
    Literal("x9gd.xlarge"),
    Literal("x9gd.2xlarge"),
    Literal("x9gd.4xlarge"),
    Literal("x9gd.12xlarge"),
    Literal("x9gd.24xlarge"),
    Literal("x9gd.48xlarge"),
    Literal("x9gd.metal-48xl"),
    Literal("p7-verarubin.88xlarge"),
    Literal("p7-rubin.48xlarge"),
  ]).annotate({ identifier: "InstanceType" }),
);

export type InstanceType = typeof InstanceType.Type;

export const CarrierGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "CarrierGatewayState" }),
);

export type CarrierGatewayState = typeof CarrierGatewayState.Type;

export const ClientVpnEndpointStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("pending-associate"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
      Literal("pending"),
    ]).annotate({ identifier: "ClientVpnEndpointStatusCode" }),
);

export type ClientVpnEndpointStatusCode =
  typeof ClientVpnEndpointStatusCode.Type;

export const ClientVpnRouteStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("active"),
    Literal("failed"),
    Literal("deleting"),
  ]).annotate({ identifier: "ClientVpnRouteStatusCode" }),
);

export type ClientVpnRouteStatusCode = typeof ClientVpnRouteStatusCode.Type;

export const NetworkFirewallConnectivityType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("flexible"),
      Literal("outbound-only"),
      Literal("bidirectional"),
      Literal("exclude"),
      Literal("az-unsupported"),
    ]).annotate({ identifier: "NetworkFirewallConnectivityType" }),
);

export type NetworkFirewallConnectivityType =
  typeof NetworkFirewallConnectivityType.Type;

export const SubnetState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("unavailable"),
    Literal("failed"),
    Literal("failed-insufficient-capacity"),
  ]).annotate({ identifier: "SubnetState" }),
);

export type SubnetState = typeof SubnetState.Type;

export const Tenancy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("dedicated"), Literal("host")]).annotate({
    identifier: "Tenancy",
  }),
);

export type Tenancy = typeof Tenancy.Type;

export const VpcState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
  ]).annotate({ identifier: "VpcState" }),
);

export type VpcState = typeof VpcState.Type;

export const MacModificationTaskState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("successful"),
    Literal("failed"),
    Literal("in-progress"),
    Literal("pending"),
  ]).annotate({ identifier: "MacModificationTaskState" }),
);

export type MacModificationTaskState = typeof MacModificationTaskState.Type;

export const MacModificationTaskType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("sip-modification"),
    Literal("volume-ownership-delegation"),
  ]).annotate({ identifier: "MacModificationTaskType" }),
);

export type MacModificationTaskType = typeof MacModificationTaskType.Type;

export const InstanceLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spot"),
    Literal("on-demand"),
    Literal("interruptible-capacity-reservation"),
    Literal("capacity-block"),
  ]).annotate({ identifier: "InstanceLifecycle" }),
);

export type InstanceLifecycle = typeof InstanceLifecycle.Type;

export const PlatformValues = /* @__PURE__ */ initializeSchema(() =>
  Literal("Windows").annotate({ identifier: "PlatformValues" }),
);

export type PlatformValues = typeof PlatformValues.Type;

export const Ec2InstanceConnectEndpointState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
      Literal("update-in-progress"),
      Literal("update-complete"),
      Literal("update-failed"),
    ]).annotate({ identifier: "Ec2InstanceConnectEndpointState" }),
);

export type Ec2InstanceConnectEndpointState =
  typeof Ec2InstanceConnectEndpointState.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("dualstack"), Literal("ipv6")]).annotate({
    identifier: "IpAddressType",
  }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const ExportTaskState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("cancelling"),
    Literal("cancelled"),
    Literal("completed"),
  ]).annotate({ identifier: "ExportTaskState" }),
);

export type ExportTaskState = typeof ExportTaskState.Type;

export const IpamOperatingRegion = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RegionName: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamOperatingRegion" }),
      {
        RegionName: "regionName",
      },
    ),
  ),
);

export type IpamOperatingRegion = typeof IpamOperatingRegion.Type;

export const IpamState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("modify-in-progress"),
    Literal("modify-complete"),
    Literal("modify-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
    Literal("isolate-in-progress"),
    Literal("isolate-complete"),
    Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamState" }),
);

export type IpamState = typeof IpamState.Type;

export const IpamTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("free"), Literal("advanced")]).annotate({
    identifier: "IpamTier",
  }),
);

export type IpamTier = typeof IpamTier.Type;

export const IpamMeteredAccount = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipam-owner"), Literal("resource-owner")]).annotate({
    identifier: "IpamMeteredAccount",
  }),
);

export type IpamMeteredAccount = typeof IpamMeteredAccount.Type;

export const TokenState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("valid"), Literal("expired")]).annotate({
    identifier: "TokenState",
  }),
);

export type TokenState = typeof TokenState.Type;

export const IpamExternalResourceVerificationTokenState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({ identifier: "IpamExternalResourceVerificationTokenState" }),
  );

export type IpamExternalResourceVerificationTokenState =
  typeof IpamExternalResourceVerificationTokenState.Type;

export const Rir = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ripe"),
    Literal("apnic"),
    Literal("arin"),
    Literal("lacnic"),
    Literal("nicbr"),
  ]).annotate({ identifier: "Rir" }),
);

export type Rir = typeof Rir.Type;

export const IpamInternetRegistryAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending-enable"),
      Literal("create-in-progress"),
      Literal("create-failed"),
      Literal("enable-in-progress"),
      Literal("enable-complete"),
      Literal("enable-failed"),
      Literal("disable-in-progress"),
      Literal("disable-complete"),
      Literal("disable-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({ identifier: "IpamInternetRegistryAssociationState" }),
  );

export type IpamInternetRegistryAssociationState =
  typeof IpamInternetRegistryAssociationState.Type;

export const IpamPolicyState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("modify-in-progress"),
    Literal("modify-complete"),
    Literal("modify-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
    Literal("isolate-in-progress"),
    Literal("isolate-complete"),
    Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamPolicyState" }),
);

export type IpamPolicyState = typeof IpamPolicyState.Type;

export const IpamScopeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("public"), Literal("private")]).annotate({
    identifier: "IpamScopeType",
  }),
);

export type IpamScopeType = typeof IpamScopeType.Type;

export const IpamPoolState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("modify-in-progress"),
    Literal("modify-complete"),
    Literal("modify-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
    Literal("isolate-in-progress"),
    Literal("isolate-complete"),
    Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamPoolState" }),
);

export type IpamPoolState = typeof IpamPoolState.Type;

export const AddressFamily = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "AddressFamily",
  }),
);

export type AddressFamily = typeof AddressFamily.Type;

export const IpamResourceTag = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Key: optionalKey(Schema_String),
        Value: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamResourceTag" }),
      {
        Key: "key",
        Value: "value",
      },
    ),
  ),
);

export type IpamResourceTag = typeof IpamResourceTag.Type;

export const IpamPoolAwsService = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ec2"),
    Literal("global-services"),
    Literal("virtual-edge-network"),
  ]).annotate({ identifier: "IpamPoolAwsService" }),
);

export type IpamPoolAwsService = typeof IpamPoolAwsService.Type;

export const IpamPoolPublicIpSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("amazon"), Literal("byoip")]).annotate({
    identifier: "IpamPoolPublicIpSource",
  }),
);

export type IpamPoolPublicIpSource = typeof IpamPoolPublicIpSource.Type;

export const IpamPrefixListResolverState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("modify-in-progress"),
      Literal("modify-complete"),
      Literal("modify-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
      Literal("isolate-in-progress"),
      Literal("isolate-complete"),
      Literal("restore-in-progress"),
    ]).annotate({ identifier: "IpamPrefixListResolverState" }),
);

export type IpamPrefixListResolverState =
  typeof IpamPrefixListResolverState.Type;

export const IpamPrefixListResolverVersionCreationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("success"),
      Literal("failure"),
    ]).annotate({ identifier: "IpamPrefixListResolverVersionCreationStatus" }),
  );

export type IpamPrefixListResolverVersionCreationStatus =
  typeof IpamPrefixListResolverVersionCreationStatus.Type;

export const IpamPrefixListResolverTargetState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("modify-in-progress"),
      Literal("modify-complete"),
      Literal("modify-failed"),
      Literal("sync-in-progress"),
      Literal("sync-complete"),
      Literal("sync-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
      Literal("isolate-in-progress"),
      Literal("isolate-complete"),
      Literal("restore-in-progress"),
    ]).annotate({ identifier: "IpamPrefixListResolverTargetState" }),
  );

export type IpamPrefixListResolverTargetState =
  typeof IpamPrefixListResolverTargetState.Type;

export const IpamResourceDiscoveryState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("modify-in-progress"),
    Literal("modify-complete"),
    Literal("modify-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
    Literal("isolate-in-progress"),
    Literal("isolate-complete"),
    Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamResourceDiscoveryState" }),
);

export type IpamResourceDiscoveryState = typeof IpamResourceDiscoveryState.Type;

export const IpamOrganizationalUnitExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          OrganizationsEntityPath: optionalKey(Schema_String),
        }).annotate({ identifier: "IpamOrganizationalUnitExclusion" }),
        {
          OrganizationsEntityPath: "organizationsEntityPath",
        },
      ),
    ),
);

export type IpamOrganizationalUnitExclusion =
  typeof IpamOrganizationalUnitExclusion.Type;

export const IpamScopeState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("modify-in-progress"),
    Literal("modify-complete"),
    Literal("modify-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
    Literal("isolate-in-progress"),
    Literal("isolate-complete"),
    Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamScopeState" }),
);

export type IpamScopeState = typeof IpamScopeState.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "ValidationError" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type ValidationError = typeof ValidationError.Type;

export const LocalGatewayRouteType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("static"), Literal("propagated")]).annotate({
    identifier: "LocalGatewayRouteType",
  }),
);

export type LocalGatewayRouteType = typeof LocalGatewayRouteType.Type;

export const LocalGatewayRouteState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("active"),
    Literal("blackhole"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "LocalGatewayRouteState" }),
);

export type LocalGatewayRouteState = typeof LocalGatewayRouteState.Type;

export const LocalGatewayRouteTableMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("direct-vpc-routing"), Literal("coip")]).annotate({
    identifier: "LocalGatewayRouteTableMode",
  }),
);

export type LocalGatewayRouteTableMode = typeof LocalGatewayRouteTableMode.Type;

export const StateReason = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "StateReason" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type StateReason = typeof StateReason.Type;

export const LocalGatewayVirtualInterfaceConfigurationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({
      identifier: "LocalGatewayVirtualInterfaceConfigurationState",
    }),
  );

export type LocalGatewayVirtualInterfaceConfigurationState =
  typeof LocalGatewayVirtualInterfaceConfigurationState.Type;

export const LocalGatewayVirtualInterfaceGroupConfigurationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("incomplete"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({
      identifier: "LocalGatewayVirtualInterfaceGroupConfigurationState",
    }),
  );

export type LocalGatewayVirtualInterfaceGroupConfigurationState =
  typeof LocalGatewayVirtualInterfaceGroupConfigurationState.Type;

export const PrefixListState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("modify-in-progress"),
    Literal("modify-complete"),
    Literal("modify-failed"),
    Literal("restore-in-progress"),
    Literal("restore-complete"),
    Literal("restore-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
  ]).annotate({ identifier: "PrefixListState" }),
);

export type PrefixListState = typeof PrefixListState.Type;

export const ProvisionedBandwidth = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ProvisionTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Provisioned: optionalKey(Schema_String),
        RequestTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Requested: optionalKey(Schema_String),
        Status: optionalKey(Schema_String),
      }).annotate({ identifier: "ProvisionedBandwidth" }),
      {
        ProvisionTime: "provisionTime",
        Provisioned: "provisioned",
        RequestTime: "requestTime",
        Requested: "requested",
        Status: "status",
      },
    ),
  ),
);

export type ProvisionedBandwidth = typeof ProvisionedBandwidth.Type;

export const NatGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("failed"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "NatGatewayState" }),
);

export type NatGatewayState = typeof NatGatewayState.Type;

export const ConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("private"), Literal("public")]).annotate({
    identifier: "ConnectivityType",
  }),
);

export type ConnectivityType = typeof ConnectivityType.Type;

export const AvailabilityMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("zonal"), Literal("regional")]).annotate({
    identifier: "AvailabilityMode",
  }),
);

export type AvailabilityMode = typeof AvailabilityMode.Type;

export const AutoScalingIpsState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "AutoScalingIpsState",
  }),
);

export type AutoScalingIpsState = typeof AutoScalingIpsState.Type;

export const AutoProvisionZonesState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "AutoProvisionZonesState",
  }),
);

export type AutoProvisionZonesState = typeof AutoProvisionZonesState.Type;

export const NetworkAclAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkAclAssociationId: optionalKey(Schema_String),
        NetworkAclId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
      }).annotate({ identifier: "NetworkAclAssociation" }),
      {
        NetworkAclAssociationId: "networkAclAssociationId",
        NetworkAclId: "networkAclId",
        SubnetId: "subnetId",
      },
    ),
  ),
);

export type NetworkAclAssociation = typeof NetworkAclAssociation.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("tcp"), Literal("udp")]).annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const NetworkInterfaceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AllocationId: optionalKey(Schema_String),
          AssociationId: optionalKey(Schema_String),
          IpOwnerId: optionalKey(Schema_String),
          PublicDnsName: optionalKey(Schema_String),
          PublicIp: optionalKey(Schema_String),
          CustomerOwnedIp: optionalKey(Schema_String),
          CarrierIp: optionalKey(Schema_String),
        }).annotate({ identifier: "NetworkInterfaceAssociation" }),
        {
          AllocationId: "allocationId",
          AssociationId: "associationId",
          IpOwnerId: "ipOwnerId",
          PublicDnsName: "publicDnsName",
          PublicIp: "publicIp",
          CustomerOwnedIp: "customerOwnedIp",
          CarrierIp: "carrierIp",
        },
      ),
    ),
);

export type NetworkInterfaceAssociation =
  typeof NetworkInterfaceAssociation.Type;

export const ConnectionTrackingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TcpEstablishedTimeout: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          UdpStreamTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
          UdpTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "ConnectionTrackingConfiguration" }),
        {
          TcpEstablishedTimeout: "tcpEstablishedTimeout",
          UdpStreamTimeout: "udpStreamTimeout",
          UdpTimeout: "udpTimeout",
        },
      ),
    ),
);

export type ConnectionTrackingConfiguration =
  typeof ConnectionTrackingConfiguration.Type;

export const NetworkInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("interface"),
    Literal("natGateway"),
    Literal("efa"),
    Literal("efa-only"),
    Literal("trunk"),
    Literal("load_balancer"),
    Literal("network_load_balancer"),
    Literal("vpc_endpoint"),
    Literal("branch"),
    Literal("transit_gateway"),
    Literal("lambda"),
    Literal("quicksight"),
    Literal("global_accelerator_managed"),
    Literal("api_gateway_managed"),
    Literal("gateway_load_balancer"),
    Literal("gateway_load_balancer_endpoint"),
    Literal("iot_rules_managed"),
    Literal("aws_codestar_connections_managed"),
  ]).annotate({ identifier: "NetworkInterfaceType" }),
);

export type NetworkInterfaceType = typeof NetworkInterfaceType.Type;

export const NetworkInterfaceIpv6Address = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6Address: optionalKey(Schema_String),
          PublicIpv6DnsName: optionalKey(Schema_String),
          IsPrimaryIpv6: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "NetworkInterfaceIpv6Address" }),
        {
          Ipv6Address: "ipv6Address",
          PublicIpv6DnsName: "publicIpv6DnsName",
          IsPrimaryIpv6: "isPrimaryIpv6",
        },
      ),
    ),
);

export type NetworkInterfaceIpv6Address =
  typeof NetworkInterfaceIpv6Address.Type;

export const PublicIpDnsNameOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DnsHostnameType: optionalKey(Schema_String),
        PublicIpv4DnsName: optionalKey(Schema_String),
        PublicIpv6DnsName: optionalKey(Schema_String),
        PublicDualStackDnsName: optionalKey(Schema_String),
      }).annotate({ identifier: "PublicIpDnsNameOptions" }),
      {
        DnsHostnameType: "dnsHostnameType",
        PublicIpv4DnsName: "publicIpv4DnsName",
        PublicIpv6DnsName: "publicIpv6DnsName",
        PublicDualStackDnsName: "publicDualStackDnsName",
      },
    ),
  ),
);

export type PublicIpDnsNameOptions = typeof PublicIpDnsNameOptions.Type;

export const Ipv6PrefixSpecification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv6Prefix: optionalKey(Schema_String),
      }).annotate({ identifier: "Ipv6PrefixSpecification" }),
      {
        Ipv6Prefix: "ipv6Prefix",
      },
    ),
  ),
);

export type Ipv6PrefixSpecification = typeof Ipv6PrefixSpecification.Type;

export const NetworkInterfaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("associated"),
    Literal("attaching"),
    Literal("in-use"),
    Literal("detaching"),
  ]).annotate({ identifier: "NetworkInterfaceStatus" }),
);

export type NetworkInterfaceStatus = typeof NetworkInterfaceStatus.Type;

export const InterfacePermissionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INSTANCE-ATTACH"), Literal("EIP-ASSOCIATE")]).annotate({
    identifier: "InterfacePermissionType",
  }),
);

export type InterfacePermissionType = typeof InterfacePermissionType.Type;

export const PlacementGroupState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "PlacementGroupState" }),
);

export type PlacementGroupState = typeof PlacementGroupState.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("cluster"),
    Literal("spread"),
    Literal("partition"),
    Literal("precision-time"),
  ]).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const SpreadLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("host"), Literal("rack")]).annotate({
    identifier: "SpreadLevel",
  }),
);

export type SpreadLevel = typeof SpreadLevel.Type;

export const ReplaceRootVolumeTaskState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("in-progress"),
    Literal("failing"),
    Literal("succeeded"),
    Literal("failed"),
    Literal("failed-detached"),
  ]).annotate({ identifier: "ReplaceRootVolumeTaskState" }),
);

export type ReplaceRootVolumeTaskState = typeof ReplaceRootVolumeTaskState.Type;

export const RouteServerState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("modifying"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "RouteServerState" }),
);

export type RouteServerState = typeof RouteServerState.Type;

export const RouteServerPersistRoutesState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("enabling"),
      Literal("enabled"),
      Literal("resetting"),
      Literal("disabling"),
      Literal("disabled"),
      Literal("modifying"),
    ]).annotate({ identifier: "RouteServerPersistRoutesState" }),
);

export type RouteServerPersistRoutesState =
  typeof RouteServerPersistRoutesState.Type;

export const RouteServerEndpointState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("failing"),
    Literal("failed"),
    Literal("delete-failed"),
  ]).annotate({ identifier: "RouteServerEndpointState" }),
);

export type RouteServerEndpointState = typeof RouteServerEndpointState.Type;

export const RouteServerPeerState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("failing"),
    Literal("failed"),
  ]).annotate({ identifier: "RouteServerPeerState" }),
);

export type RouteServerPeerState = typeof RouteServerPeerState.Type;

export const PropagatingVgw = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GatewayId: optionalKey(Schema_String),
      }).annotate({ identifier: "PropagatingVgw" }),
      {
        GatewayId: "gatewayId",
      },
    ),
  ),
);

export type PropagatingVgw = typeof PropagatingVgw.Type;

export const SecondaryNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("rdma"), Literal("virtual-edge")]).annotate({
    identifier: "SecondaryNetworkType",
  }),
);

export type SecondaryNetworkType = typeof SecondaryNetworkType.Type;

export const SecondaryNetworkVlanMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("access").annotate({ identifier: "SecondaryNetworkVlanMode" }),
);

export type SecondaryNetworkVlanMode = typeof SecondaryNetworkVlanMode.Type;

export const SecondaryNetworkState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
  ]).annotate({ identifier: "SecondaryNetworkState" }),
);

export type SecondaryNetworkState = typeof SecondaryNetworkState.Type;

export const SecondaryNetworkAclAddressType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ipv4"), Literal("ipv6")]).annotate({
      identifier: "SecondaryNetworkAclAddressType",
    }),
);

export type SecondaryNetworkAclAddressType =
  typeof SecondaryNetworkAclAddressType.Type;

export const SecondaryNetworkAclState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("update-in-progress"),
    Literal("update-complete"),
    Literal("update-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
  ]).annotate({ identifier: "SecondaryNetworkAclState" }),
);

export type SecondaryNetworkAclState = typeof SecondaryNetworkAclState.Type;

export const SecondaryNetworkAclAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("update-in-progress"),
      Literal("update-complete"),
      Literal("update-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({ identifier: "SecondaryNetworkAclAssociationState" }),
  );

export type SecondaryNetworkAclAssociationState =
  typeof SecondaryNetworkAclAssociationState.Type;

export const SecondaryNetworkAclEntryPortRange =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          From: optionalKey(Schema_Number.check(Schema_isFinite())),
          To: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "SecondaryNetworkAclEntryPortRange" }),
        {
          From: "from",
          To: "to",
        },
      ),
    ),
  );

export type SecondaryNetworkAclEntryPortRange =
  typeof SecondaryNetworkAclEntryPortRange.Type;

export const SecondaryNetworkAclEntryIcmpTypeCode =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(Schema_Number.check(Schema_isFinite())),
          Type: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "SecondaryNetworkAclEntryIcmpTypeCode" }),
        {
          Code: "code",
          Type: "type",
        },
      ),
    ),
  );

export type SecondaryNetworkAclEntryIcmpTypeCode =
  typeof SecondaryNetworkAclEntryIcmpTypeCode.Type;

export const SecondaryNetworkAclEntryDirection =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ingress"), Literal("egress")]).annotate({
      identifier: "SecondaryNetworkAclEntryDirection",
    }),
  );

export type SecondaryNetworkAclEntryDirection =
  typeof SecondaryNetworkAclEntryDirection.Type;

export const SecondaryNetworkAclEntryAction = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("allow"), Literal("deny")]).annotate({
      identifier: "SecondaryNetworkAclEntryAction",
    }),
);

export type SecondaryNetworkAclEntryAction =
  typeof SecondaryNetworkAclEntryAction.Type;

export const SecondarySubnetState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("create-in-progress"),
    Literal("create-complete"),
    Literal("create-failed"),
    Literal("delete-in-progress"),
    Literal("delete-complete"),
    Literal("delete-failed"),
  ]).annotate({ identifier: "SecondarySubnetState" }),
);

export type SecondarySubnetState = typeof SecondarySubnetState.Type;

export const SpotInstanceStateFault = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "SpotInstanceStateFault" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type SpotInstanceStateFault = typeof SpotInstanceStateFault.Type;

export const DatafeedSubscriptionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("Inactive")]).annotate({
    identifier: "DatafeedSubscriptionState",
  }),
);

export type DatafeedSubscriptionState = typeof DatafeedSubscriptionState.Type;

export const SubnetCidrReservationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("prefix"), Literal("explicit")]).annotate({
    identifier: "SubnetCidrReservationType",
  }),
);

export type SubnetCidrReservationType = typeof SubnetCidrReservationType.Type;

export const TrafficMirrorNetworkService = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("amazon-dns").annotate({
      identifier: "TrafficMirrorNetworkService",
    }),
);

export type TrafficMirrorNetworkService =
  typeof TrafficMirrorNetworkService.Type;

export const TrafficDirection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ingress"), Literal("egress")]).annotate({
    identifier: "TrafficDirection",
  }),
);

export type TrafficDirection = typeof TrafficDirection.Type;

export const TrafficMirrorRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("accept"), Literal("reject")]).annotate({
    identifier: "TrafficMirrorRuleAction",
  }),
);

export type TrafficMirrorRuleAction = typeof TrafficMirrorRuleAction.Type;

export const TrafficMirrorPortRange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "TrafficMirrorPortRange" }),
      {
        FromPort: "fromPort",
        ToPort: "toPort",
      },
    ),
  ),
);

export type TrafficMirrorPortRange = typeof TrafficMirrorPortRange.Type;

export const TrafficMirrorTargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("network-interface"),
    Literal("network-load-balancer"),
    Literal("gateway-load-balancer-endpoint"),
  ]).annotate({ identifier: "TrafficMirrorTargetType" }),
);

export type TrafficMirrorTargetType = typeof TrafficMirrorTargetType.Type;

export const TransitGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("modifying"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "TransitGatewayState" }),
);

export type TransitGatewayState = typeof TransitGatewayState.Type;

export const TransitGatewayConnectPeerState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayConnectPeerState" }),
);

export type TransitGatewayConnectPeerState =
  typeof TransitGatewayConnectPeerState.Type;

export const TransitGatewayMeteringPolicyState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("available"),
      Literal("deleted"),
      Literal("pending"),
      Literal("modifying"),
      Literal("deleting"),
    ]).annotate({ identifier: "TransitGatewayMeteringPolicyState" }),
  );

export type TransitGatewayMeteringPolicyState =
  typeof TransitGatewayMeteringPolicyState.Type;

export const TransitGatewayMeteringPayerType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("source-attachment-owner"),
      Literal("destination-attachment-owner"),
      Literal("transit-gateway-owner"),
    ]).annotate({ identifier: "TransitGatewayMeteringPayerType" }),
);

export type TransitGatewayMeteringPayerType =
  typeof TransitGatewayMeteringPayerType.Type;

export const TransitGatewayMeteringPolicyEntryState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("available"), Literal("deleted")]).annotate({
      identifier: "TransitGatewayMeteringPolicyEntryState",
    }),
  );

export type TransitGatewayMeteringPolicyEntryState =
  typeof TransitGatewayMeteringPolicyEntryState.Type;

export const TransitGatewayMulticastDomainState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayMulticastDomainState" }),
  );

export type TransitGatewayMulticastDomainState =
  typeof TransitGatewayMulticastDomainState.Type;

export const TransitGatewayPolicyTableState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayPolicyTableState" }),
);

export type TransitGatewayPolicyTableState =
  typeof TransitGatewayPolicyTableState.Type;

export const TransitGatewayPolicyTableEntryState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("active"), Literal("deleted")]).annotate({
      identifier: "TransitGatewayPolicyTableEntryState",
    }),
  );

export type TransitGatewayPolicyTableEntryState =
  typeof TransitGatewayPolicyTableEntryState.Type;

export const TransitGatewayPrefixListReferenceState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("modifying"),
      Literal("deleting"),
    ]).annotate({ identifier: "TransitGatewayPrefixListReferenceState" }),
  );

export type TransitGatewayPrefixListReferenceState =
  typeof TransitGatewayPrefixListReferenceState.Type;

export const TransitGatewayRouteType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("static"), Literal("propagated"), Literal("system")]).annotate(
    { identifier: "TransitGatewayRouteType" },
  ),
);

export type TransitGatewayRouteType = typeof TransitGatewayRouteType.Type;

export const TransitGatewayRouteState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("active"),
    Literal("blackhole"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "TransitGatewayRouteState" }),
);

export type TransitGatewayRouteState = typeof TransitGatewayRouteState.Type;

export const TransitGatewayRouteTableState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayRouteTableState" }),
);

export type TransitGatewayRouteTableState =
  typeof TransitGatewayRouteTableState.Type;

export const TransitGatewayRouteTableAnnouncementDirection =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("outgoing"), Literal("incoming")]).annotate({
      identifier: "TransitGatewayRouteTableAnnouncementDirection",
    }),
  );

export type TransitGatewayRouteTableAnnouncementDirection =
  typeof TransitGatewayRouteTableAnnouncementDirection.Type;

export const TransitGatewayRouteTableAnnouncementState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("available"),
      Literal("pending"),
      Literal("failing"),
      Literal("failed"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayRouteTableAnnouncementState" }),
  );

export type TransitGatewayRouteTableAnnouncementState =
  typeof TransitGatewayRouteTableAnnouncementState.Type;

export const VerifiedAccessEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("load-balancer"),
    Literal("network-interface"),
    Literal("rds"),
    Literal("cidr"),
  ]).annotate({ identifier: "VerifiedAccessEndpointType" }),
);

export type VerifiedAccessEndpointType = typeof VerifiedAccessEndpointType.Type;

export const VerifiedAccessEndpointAttachmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("vpc").annotate({
      identifier: "VerifiedAccessEndpointAttachmentType",
    }),
  );

export type VerifiedAccessEndpointAttachmentType =
  typeof VerifiedAccessEndpointAttachmentType.Type;

export const VirtualEdgeNetworkGatewayState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("update-in-progress"),
      Literal("update-complete"),
      Literal("update-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({ identifier: "VirtualEdgeNetworkGatewayState" }),
);

export type VirtualEdgeNetworkGatewayState =
  typeof VirtualEdgeNetworkGatewayState.Type;

export const VirtualEdgeNetworkGatewayAllowedAdvertisementState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({
      identifier: "VirtualEdgeNetworkGatewayAllowedAdvertisementState",
    }),
  );

export type VirtualEdgeNetworkGatewayAllowedAdvertisementState =
  typeof VirtualEdgeNetworkGatewayAllowedAdvertisementState.Type;

export const VirtualEdgeNetworkGatewayAllowedAdvertisementType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("internet"), Literal("aws-global-network")]).annotate({
      identifier: "VirtualEdgeNetworkGatewayAllowedAdvertisementType",
    }),
  );

export type VirtualEdgeNetworkGatewayAllowedAdvertisementType =
  typeof VirtualEdgeNetworkGatewayAllowedAdvertisementType.Type;

export const VirtualEdgeNetworkGatewayRouteTableAddressType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ipv4"), Literal("ipv6")]).annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteTableAddressType",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteTableAddressType =
  typeof VirtualEdgeNetworkGatewayRouteTableAddressType.Type;

export const VirtualEdgeNetworkGatewayRouteTableState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("update-in-progress"),
      Literal("update-complete"),
      Literal("update-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteTableState" }),
  );

export type VirtualEdgeNetworkGatewayRouteTableState =
  typeof VirtualEdgeNetworkGatewayRouteTableState.Type;

export const VirtualEdgeNetworkGatewayRouteTableAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("update-in-progress"),
      Literal("update-complete"),
      Literal("update-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteTableAssociationState",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteTableAssociationState =
  typeof VirtualEdgeNetworkGatewayRouteTableAssociationState.Type;

export const VirtualEdgeNetworkGatewayRouteTargetType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("blackhole"),
      Literal("internet"),
      Literal("subnet"),
    ]).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteTargetType" }),
  );

export type VirtualEdgeNetworkGatewayRouteTargetType =
  typeof VirtualEdgeNetworkGatewayRouteTargetType.Type;

export const VirtualEdgeNetworkGatewayRouteTarget =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondarySubnetId: optionalKey(Schema_String),
          SecondaryInterfaceId: optionalKey(Schema_String),
          Ipv4Address: optionalKey(Schema_String),
          Ipv6Address: optionalKey(Schema_String),
          Weight: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteTarget" }),
        {
          SecondarySubnetId: "secondarySubnetId",
          SecondaryInterfaceId: "secondaryInterfaceId",
          Ipv4Address: "ipv4Address",
          Ipv6Address: "ipv6Address",
          Weight: "weight",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayRouteTarget =
  typeof VirtualEdgeNetworkGatewayRouteTarget.Type;

export const VirtualEdgeNetworkGatewayRouteReachabilityScope =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("internet"), Literal("aws-global-network")]).annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteReachabilityScope",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteReachabilityScope =
  typeof VirtualEdgeNetworkGatewayRouteReachabilityScope.Type;

export const VirtualEdgeNetworkRouteServerPeerState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("delete-failed"),
    ]).annotate({ identifier: "VirtualEdgeNetworkRouteServerPeerState" }),
  );

export type VirtualEdgeNetworkRouteServerPeerState =
  typeof VirtualEdgeNetworkRouteServerPeerState.Type;

export const VirtualEdgeNetworkRouteServerPeerEndpoint =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("endpoint-1"), Literal("endpoint-2")]).annotate({
      identifier: "VirtualEdgeNetworkRouteServerPeerEndpoint",
    }),
  );

export type VirtualEdgeNetworkRouteServerPeerEndpoint =
  typeof VirtualEdgeNetworkRouteServerPeerEndpoint.Type;

export const MultiAzConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("multi-az-1").annotate({ identifier: "MultiAzConfigurationType" }),
);

export type MultiAzConfigurationType = typeof MultiAzConfigurationType.Type;

export const StandbyVolumeAvailabilityZone = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
        }).annotate({ identifier: "StandbyVolumeAvailabilityZone" }),
        {
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
        },
      ),
    ),
);

export type StandbyVolumeAvailabilityZone =
  typeof StandbyVolumeAvailabilityZone.Type;

export const InternetGatewayExclusionMode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("allow-bidirectional"), Literal("allow-egress")]).annotate({
      identifier: "InternetGatewayExclusionMode",
    }),
);

export type InternetGatewayExclusionMode =
  typeof InternetGatewayExclusionMode.Type;

export const VpcBlockPublicAccessExclusionState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("create-failed"),
      Literal("update-in-progress"),
      Literal("update-complete"),
      Literal("update-failed"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("disable-in-progress"),
      Literal("disable-complete"),
    ]).annotate({ identifier: "VpcBlockPublicAccessExclusionState" }),
  );

export type VpcBlockPublicAccessExclusionState =
  typeof VpcBlockPublicAccessExclusionState.Type;

export const VpcEncryptionControlMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("monitor"), Literal("enforce")]).annotate({
    identifier: "VpcEncryptionControlMode",
  }),
);

export type VpcEncryptionControlMode = typeof VpcEncryptionControlMode.Type;

export const VpcEncryptionControlState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enforce-in-progress"),
    Literal("monitor-in-progress"),
    Literal("enforce-failed"),
    Literal("monitor-failed"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("available"),
    Literal("creating"),
    Literal("delete-failed"),
  ]).annotate({ identifier: "VpcEncryptionControlState" }),
);

export type VpcEncryptionControlState = typeof VpcEncryptionControlState.Type;

export const VpcEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Interface"),
    Literal("Gateway"),
    Literal("GatewayLoadBalancer"),
    Literal("Resource"),
    Literal("ServiceNetwork"),
    Literal("Tunnel"),
  ]).annotate({ identifier: "VpcEndpointType" }),
);

export type VpcEndpointType = typeof VpcEndpointType.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pendingAcceptance"),
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("rejected"),
    Literal("failed"),
    Literal("expired"),
    Literal("partial"),
  ]).annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const SecurityGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
      }).annotate({ identifier: "SecurityGroupIdentifier" }),
      {
        GroupId: "groupId",
        GroupName: "groupName",
      },
    ),
  ),
);

export type SecurityGroupIdentifier = typeof SecurityGroupIdentifier.Type;

export const DnsEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DnsName: optionalKey(Schema_String),
        HostedZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "DnsEntry" }),
      {
        DnsName: "dnsName",
        HostedZoneId: "hostedZoneId",
      },
    ),
  ),
);

export type DnsEntry = typeof DnsEntry.Type;

export const LastError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Message: optionalKey(Schema_String),
        Code: optionalKey(Schema_String),
      }).annotate({ identifier: "LastError" }),
      {
        Message: "message",
        Code: "code",
      },
    ),
  ),
);

export type LastError = typeof LastError.Type;

export const SubnetIpPrefixes = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SubnetId: optionalKey(Schema_String),
        IpPrefixes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
      }).annotate({ identifier: "SubnetIpPrefixes" }),
      {
        SubnetId: "subnetId",
        IpPrefixes: "ipPrefixSet",
      },
    ),
  ),
);

export type SubnetIpPrefixes = typeof SubnetIpPrefixes.Type;

export const ConnectionNotificationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Topic").annotate({ identifier: "ConnectionNotificationType" }),
);

export type ConnectionNotificationType = typeof ConnectionNotificationType.Type;

export const ConnectionNotificationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "ConnectionNotificationState",
    }),
);

export type ConnectionNotificationState =
  typeof ConnectionNotificationState.Type;

export const ServiceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("Available"),
    Literal("Deleting"),
    Literal("Deleted"),
    Literal("Failed"),
  ]).annotate({ identifier: "ServiceState" }),
);

export type ServiceState = typeof ServiceState.Type;

export const ServiceConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "ServiceConnectivityType",
  }),
);

export type ServiceConnectivityType = typeof ServiceConnectivityType.Type;

export const PayerResponsibility = /* @__PURE__ */ initializeSchema(() =>
  Literal("ServiceOwner").annotate({ identifier: "PayerResponsibility" }),
);

export type PayerResponsibility = typeof PayerResponsibility.Type;

export const SupportedRegionDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Region: optionalKey(Schema_String),
        ServiceState: optionalKey(Schema_String),
      }).annotate({ identifier: "SupportedRegionDetail" }),
      {
        Region: "region",
        ServiceState: "serviceState",
      },
    ),
  ),
);

export type SupportedRegionDetail = typeof SupportedRegionDetail.Type;

export const GatewayAssociationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("associated"),
    Literal("not-associated"),
    Literal("associating"),
    Literal("disassociating"),
  ]).annotate({ identifier: "GatewayAssociationState" }),
);

export type GatewayAssociationState = typeof GatewayAssociationState.Type;

export const VpnState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "VpnState" }),
);

export type VpnState = typeof VpnState.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Literal("ipsec.1").annotate({ identifier: "GatewayType" }),
);

export type GatewayType = typeof GatewayType.Type;

export const FleetStateCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("submitted"),
    Literal("active"),
    Literal("deleted"),
    Literal("failed"),
    Literal("deleted_running"),
    Literal("deleted_terminating"),
    Literal("modifying"),
  ]).annotate({ identifier: "FleetStateCode" }),
);

export type FleetStateCode = typeof FleetStateCode.Type;

export const AsnState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("deprovisioned"),
    Literal("failed-deprovision"),
    Literal("failed-provision"),
    Literal("pending-deprovision"),
    Literal("pending-provision"),
    Literal("provisioned"),
  ]).annotate({ identifier: "AsnState" }),
);

export type AsnState = typeof AsnState.Type;

export const IpamPoolCidrState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending-provision"),
    Literal("provisioned"),
    Literal("failed-provision"),
    Literal("pending-deprovision"),
    Literal("deprovisioned"),
    Literal("failed-deprovision"),
    Literal("pending-import"),
    Literal("failed-import"),
  ]).annotate({ identifier: "IpamPoolCidrState" }),
);

export type IpamPoolCidrState = typeof IpamPoolCidrState.Type;

export const SnapshotReturnCodes = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("success"),
    Literal("skipped"),
    Literal("missing-permissions"),
    Literal("internal-error"),
    Literal("client-error"),
  ]).annotate({ identifier: "SnapshotReturnCodes" }),
);

export type SnapshotReturnCodes = typeof SnapshotReturnCodes.Type;

export const AccountAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AttributeValue: optionalKey(Schema_String),
      }).annotate({ identifier: "AccountAttributeValue" }),
      {
        AttributeValue: "attributeValue",
      },
    ),
  ),
);

export type AccountAttributeValue = typeof AccountAttributeValue.Type;

export const AccountVpcEncryptionControlState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("default-state"),
      Literal("transitions-in-progress"),
      Literal("transitions-partially-successful"),
      Literal("transitions-successful"),
      Literal("transitions-failed"),
    ]).annotate({ identifier: "AccountVpcEncryptionControlState" }),
  );

export type AccountVpcEncryptionControlState =
  typeof AccountVpcEncryptionControlState.Type;

export const AccountVpcEncryptionControlMode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("unmanaged"),
      Literal("attempt-monitor"),
      Literal("attempt-enforce"),
    ]).annotate({ identifier: "AccountVpcEncryptionControlMode" }),
);

export type AccountVpcEncryptionControlMode =
  typeof AccountVpcEncryptionControlMode.Type;

export const ServiceManaged = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("alb"),
    Literal("nlb"),
    Literal("rnat"),
    Literal("rds"),
    Literal("lambda-network-connector"),
    Literal("igw-firewall"),
  ]).annotate({ identifier: "ServiceManaged" }),
);

export type ServiceManaged = typeof ServiceManaged.Type;

export const PtrUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Value: optionalKey(Schema_String),
        Status: optionalKey(Schema_String),
        Reason: optionalKey(Schema_String),
      }).annotate({ identifier: "PtrUpdateStatus" }),
      {
        Value: "value",
        Status: "status",
        Reason: "reason",
      },
    ),
  ),
);

export type PtrUpdateStatus = typeof PtrUpdateStatus.Type;

export const AssociationTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("tag"), Literal("instance-id")]).annotate({
    identifier: "AssociationTypeEnum",
  }),
);

export type AssociationTypeEnum = typeof AssociationTypeEnum.Type;

export const AvailabilityZoneOptInStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("opt-in-not-required"),
      Literal("opted-in"),
      Literal("not-opted-in"),
    ]).annotate({ identifier: "AvailabilityZoneOptInStatus" }),
);

export type AvailabilityZoneOptInStatus =
  typeof AvailabilityZoneOptInStatus.Type;

export const AvailabilityZoneMessage = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "AvailabilityZoneMessage" }),
      {
        Message: "message",
      },
    ),
  ),
);

export type AvailabilityZoneMessage = typeof AvailabilityZoneMessage.Type;

export const AvailabilityZoneGeography = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Name: optionalKey(Schema_String),
      }).annotate({ identifier: "AvailabilityZoneGeography" }),
      {
        Name: "name",
      },
    ),
  ),
);

export type AvailabilityZoneGeography = typeof AvailabilityZoneGeography.Type;

export const AvailabilityZoneSubGeography = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Name: optionalKey(Schema_String),
        }).annotate({ identifier: "AvailabilityZoneSubGeography" }),
        {
          Name: "name",
        },
      ),
    ),
);

export type AvailabilityZoneSubGeography =
  typeof AvailabilityZoneSubGeography.Type;

export const AvailabilityZoneState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("information"),
    Literal("impaired"),
    Literal("unavailable"),
    Literal("constrained"),
  ]).annotate({ identifier: "AvailabilityZoneState" }),
);

export type AvailabilityZoneState = typeof AvailabilityZoneState.Type;

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Literal("aggregate-latency").annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const StatisticType = /* @__PURE__ */ initializeSchema(() =>
  Literal("p50").annotate({ identifier: "StatisticType" }),
);

export type StatisticType = typeof StatisticType.Type;

export const PeriodType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("five-minutes"),
    Literal("fifteen-minutes"),
    Literal("one-hour"),
    Literal("three-hours"),
    Literal("one-day"),
    Literal("one-week"),
  ]).annotate({ identifier: "PeriodType" }),
);

export type PeriodType = typeof PeriodType.Type;

export const CapacityBlockExtensionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("payment-pending"),
      Literal("payment-failed"),
      Literal("payment-succeeded"),
    ]).annotate({ identifier: "CapacityBlockExtensionStatus" }),
);

export type CapacityBlockExtensionStatus =
  typeof CapacityBlockExtensionStatus.Type;

export const CapacityBlockOfferingSegment = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceType: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          StartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
          CapacityBlockDurationHours: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          CapacityBlockDurationMinutes: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          UpfrontFee: optionalKey(Schema_String),
          CurrencyCode: optionalKey(Schema_String),
          ZoneType: optionalKey(Schema_String),
        }).annotate({ identifier: "CapacityBlockOfferingSegment" }),
        {
          InstanceType: "instanceType",
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          InstanceCount: "instanceCount",
          StartDate: "startDate",
          EndDate: "endDate",
          CapacityBlockDurationHours: "capacityBlockDurationHours",
          CapacityBlockDurationMinutes: "capacityBlockDurationMinutes",
          UpfrontFee: "upfrontFee",
          CurrencyCode: "currencyCode",
          ZoneType: "zoneType",
        },
      ),
    ),
);

export type CapacityBlockOfferingSegment =
  typeof CapacityBlockOfferingSegment.Type;

export const CapacityBlockInterconnectStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ok"),
      Literal("impaired"),
      Literal("insufficient-data"),
    ]).annotate({ identifier: "CapacityBlockInterconnectStatus" }),
);

export type CapacityBlockInterconnectStatus =
  typeof CapacityBlockInterconnectStatus.Type;

export const CapacityReservationStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityReservationId: optionalKey(Schema_String),
        TotalCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
        TotalAvailableCapacity: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        TotalUnavailableCapacity: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "CapacityReservationStatus" }),
      {
        CapacityReservationId: "capacityReservationId",
        TotalCapacity: "totalCapacity",
        TotalAvailableCapacity: "totalAvailableCapacity",
        TotalUnavailableCapacity: "totalUnavailableCapacity",
      },
    ),
  ),
);

export type CapacityReservationStatus = typeof CapacityReservationStatus.Type;

export const CapacityBlockResourceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("expired"),
    Literal("unavailable"),
    Literal("cancelled"),
    Literal("failed"),
    Literal("scheduled"),
    Literal("payment-pending"),
    Literal("payment-failed"),
  ]).annotate({ identifier: "CapacityBlockResourceState" }),
);

export type CapacityBlockResourceState = typeof CapacityBlockResourceState.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Literal("hourly").annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("csv"), Literal("parquet")]).annotate({
    identifier: "OutputFormat",
  }),
);

export type OutputFormat = typeof OutputFormat.Type;

export const CapacityManagerDataExportStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("pending"),
      Literal("in-progress"),
      Literal("delivered"),
      Literal("failed"),
    ]).annotate({ identifier: "CapacityManagerDataExportStatus" }),
);

export type CapacityManagerDataExportStatus =
  typeof CapacityManagerDataExportStatus.Type;

export const CapacityReservationBillingRequestStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("accepted"),
      Literal("rejected"),
      Literal("cancelled"),
      Literal("revoked"),
      Literal("expired"),
    ]).annotate({ identifier: "CapacityReservationBillingRequestStatus" }),
  );

export type CapacityReservationBillingRequestStatus =
  typeof CapacityReservationBillingRequestStatus.Type;

export const VpnProtocol = /* @__PURE__ */ initializeSchema(() =>
  Literal("openvpn").annotate({ identifier: "VpnProtocol" }),
);

export type VpnProtocol = typeof VpnProtocol.Type;

export const TransportProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("tcp"), Literal("udp")]).annotate({
    identifier: "TransportProtocol",
  }),
);

export type TransportProtocol = typeof TransportProtocol.Type;

export const ConnectionLogResponseOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enabled: optionalKey(Schema_Boolean),
          CloudwatchLogGroup: optionalKey(Schema_String),
          CloudwatchLogStream: optionalKey(Schema_String),
          IncludeAuthorizationPolicyContext: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "ConnectionLogResponseOptions" }),
      ),
    ),
);

export type ConnectionLogResponseOptions =
  typeof ConnectionLogResponseOptions.Type;

export const ClientLoginBannerResponseOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enabled: optionalKey(Schema_Boolean),
          BannerText: optionalKey(Schema_String),
        }).annotate({ identifier: "ClientLoginBannerResponseOptions" }),
        {
          Enabled: "enabled",
          BannerText: "bannerText",
        },
      ),
    ),
  );

export type ClientLoginBannerResponseOptions =
  typeof ClientLoginBannerResponseOptions.Type;

export const ClientRouteEnforcementResponseOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enforced: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "ClientRouteEnforcementResponseOptions" }),
        {
          Enforced: "enforced",
        },
      ),
    ),
  );

export type ClientRouteEnforcementResponseOptions =
  typeof ClientRouteEnforcementResponseOptions.Type;

export const EndpointIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6"), Literal("dual-stack")]).annotate({
    identifier: "EndpointIpAddressType",
  }),
);

export type EndpointIpAddressType = typeof EndpointIpAddressType.Type;

export const TrafficIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6"), Literal("dual-stack")]).annotate({
    identifier: "TrafficIpAddressType",
  }),
);

export type TrafficIpAddressType = typeof TrafficIpAddressType.Type;

export const TransitGatewayConfigurationDescribeEndpointStructure =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayId: optionalKey(Schema_String),
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          AvailabilityZones: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          AvailabilityZoneIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }).annotate({
          identifier: "TransitGatewayConfigurationDescribeEndpointStructure",
        }),
        {
          TransitGatewayId: "transitGatewayId",
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          AvailabilityZones: "availabilityZoneSet",
          AvailabilityZoneIds: "availabilityZoneIdSet",
        },
      ),
    ),
  );

export type TransitGatewayConfigurationDescribeEndpointStructure =
  typeof TransitGatewayConfigurationDescribeEndpointStructure.Type;

export const ConversionTaskState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("cancelling"),
    Literal("cancelled"),
    Literal("completed"),
  ]).annotate({ identifier: "ConversionTaskState" }),
);

export type ConversionTaskState = typeof ConversionTaskState.Type;

export const ReportState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("running"),
    Literal("cancelled"),
    Literal("complete"),
    Literal("error"),
  ]).annotate({ identifier: "ReportState" }),
);

export type ReportState = typeof ReportState.Type;

export const ElasticGpuState = /* @__PURE__ */ initializeSchema(() =>
  Literal("ATTACHED").annotate({ identifier: "ElasticGpuState" }),
);

export type ElasticGpuState = typeof ElasticGpuState.Type;

export const FastSnapshotRestoreStateCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("enabling"),
      Literal("optimizing"),
      Literal("enabled"),
      Literal("disabling"),
      Literal("disabled"),
    ]).annotate({ identifier: "FastSnapshotRestoreStateCode" }),
);

export type FastSnapshotRestoreStateCode =
  typeof FastSnapshotRestoreStateCode.Type;

export const EventInformation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EventDescription: optionalKey(Schema_String),
        EventSubType: optionalKey(Schema_String),
        InstanceId: optionalKey(Schema_String),
      }).annotate({ identifier: "EventInformation" }),
      {
        EventDescription: "eventDescription",
        EventSubType: "eventSubType",
        InstanceId: "instanceId",
      },
    ),
  ),
);

export type EventInformation = typeof EventInformation.Type;

export const FleetEventType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instance-change"),
    Literal("fleet-change"),
    Literal("service-error"),
  ]).annotate({ identifier: "FleetEventType" }),
);

export type FleetEventType = typeof FleetEventType.Type;

export const InstanceHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("healthy"), Literal("unhealthy")]).annotate({
    identifier: "InstanceHealthStatus",
  }),
);

export type InstanceHealthStatus = typeof InstanceHealthStatus.Type;

export const FleetActivityStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("error"),
    Literal("pending_fulfillment"),
    Literal("pending_termination"),
    Literal("fulfilled"),
  ]).annotate({ identifier: "FleetActivityStatus" }),
);

export type FleetActivityStatus = typeof FleetActivityStatus.Type;

export const FleetExcessCapacityTerminationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("no-termination"), Literal("termination")]).annotate({
      identifier: "FleetExcessCapacityTerminationPolicy",
    }),
  );

export type FleetExcessCapacityTerminationPolicy =
  typeof FleetExcessCapacityTerminationPolicy.Type;

export const FleetType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("request"), Literal("maintain"), Literal("instant")]).annotate(
    { identifier: "FleetType" },
  ),
);

export type FleetType = typeof FleetType.Type;

export const TrafficType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCEPT"), Literal("REJECT"), Literal("ALL")]).annotate({
    identifier: "TrafficType",
  }),
);

export type TrafficType = typeof TrafficType.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("cloud-watch-logs"),
    Literal("s3"),
    Literal("kinesis-data-firehose"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const PciId = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DeviceId: optionalKey(Schema_String),
        VendorId: optionalKey(Schema_String),
        SubsystemId: optionalKey(Schema_String),
        SubsystemVendorId: optionalKey(Schema_String),
      }).annotate({ identifier: "PciId" }),
    ),
  ),
);

export type PciId = typeof PciId.Type;

export const PaymentOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AllUpfront"),
    Literal("PartialUpfront"),
    Literal("NoUpfront"),
  ]).annotate({ identifier: "PaymentOption" }),
);

export type PaymentOption = typeof PaymentOption.Type;

export const ReservationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("expired"),
    Literal("cancelled"),
    Literal("scheduled"),
    Literal("pending"),
    Literal("failed"),
    Literal("delayed"),
    Literal("unsupported"),
    Literal("payment-pending"),
    Literal("payment-failed"),
    Literal("retired"),
  ]).annotate({ identifier: "ReservationState" }),
);

export type ReservationState = typeof ReservationState.Type;

export const AutoPlacement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("on"), Literal("off")]).annotate({
    identifier: "AutoPlacement",
  }),
);

export type AutoPlacement = typeof AutoPlacement.Type;

export const HostProperties = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cores: optionalKey(Schema_Number.check(Schema_isFinite())),
        InstanceType: optionalKey(Schema_String),
        InstanceFamily: optionalKey(Schema_String),
        Sockets: optionalKey(Schema_Number.check(Schema_isFinite())),
        TotalVCpus: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "HostProperties" }),
      {
        Cores: "cores",
        InstanceType: "instanceType",
        InstanceFamily: "instanceFamily",
        Sockets: "sockets",
        TotalVCpus: "totalVCpus",
      },
    ),
  ),
);

export type HostProperties = typeof HostProperties.Type;

export const HostInstance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        InstanceType: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
      }).annotate({ identifier: "HostInstance" }),
      {
        InstanceId: "instanceId",
        InstanceType: "instanceType",
        OwnerId: "ownerId",
      },
    ),
  ),
);

export type HostInstance = typeof HostInstance.Type;

export const AllocationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("under-assessment"),
    Literal("permanent-failure"),
    Literal("released"),
    Literal("released-permanent-failure"),
    Literal("pending"),
    Literal("configuring"),
  ]).annotate({ identifier: "AllocationState" }),
);

export type AllocationState = typeof AllocationState.Type;

export const HostRecovery = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("on"), Literal("off")]).annotate({
    identifier: "HostRecovery",
  }),
);

export type HostRecovery = typeof HostRecovery.Type;

export const AllowsMultipleInstanceTypes = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("on"), Literal("off")]).annotate({
      identifier: "AllowsMultipleInstanceTypes",
    }),
);

export type AllowsMultipleInstanceTypes =
  typeof AllowsMultipleInstanceTypes.Type;

export const HostMaintenance = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("on"), Literal("off")]).annotate({
    identifier: "HostMaintenance",
  }),
);

export type HostMaintenance = typeof HostMaintenance.Type;

export const PermissionGroup = /* @__PURE__ */ initializeSchema(() =>
  Literal("all").annotate({ identifier: "PermissionGroup" }),
);

export type PermissionGroup = typeof PermissionGroup.Type;

export const ProductCodeValues = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("devpay"), Literal("marketplace")]).annotate({
    identifier: "ProductCodeValues",
  }),
);

export type ProductCodeValues = typeof ProductCodeValues.Type;

export const ImageReferenceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ec2:Instance"),
    Literal("ec2:LaunchTemplate"),
    Literal("ssm:Parameter"),
    Literal("imagebuilder:ImageRecipe"),
    Literal("imagebuilder:ContainerRecipe"),
  ]).annotate({ identifier: "ImageReferenceResourceType" }),
);

export type ImageReferenceResourceType = typeof ImageReferenceResourceType.Type;

export const HypervisorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ovm"), Literal("xen")]).annotate({
    identifier: "HypervisorType",
  }),
);

export type HypervisorType = typeof HypervisorType.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ebs"), Literal("instance-store")]).annotate({
    identifier: "DeviceType",
  }),
);

export type DeviceType = typeof DeviceType.Type;

export const VirtualizationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("hvm"), Literal("paravirtual")]).annotate({
    identifier: "VirtualizationType",
  }),
);

export type VirtualizationType = typeof VirtualizationType.Type;

export const BootModeValues = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("legacy-bios"),
    Literal("uefi"),
    Literal("uefi-preferred"),
  ]).annotate({ identifier: "BootModeValues" }),
);

export type BootModeValues = typeof BootModeValues.Type;

export const TpmSupportValues = /* @__PURE__ */ initializeSchema(() =>
  Literal("v2.0").annotate({ identifier: "TpmSupportValues" }),
);

export type TpmSupportValues = typeof TpmSupportValues.Type;

export const ImdsSupportValues = /* @__PURE__ */ initializeSchema(() =>
  Literal("v2.0").annotate({ identifier: "ImdsSupportValues" }),
);

export type ImdsSupportValues = typeof ImdsSupportValues.Type;

export const ImageWatermark = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        WatermarkKey: optionalKey(Schema_String),
        SourceImageRegion: optionalKey(Schema_String),
        SourceImageId: optionalKey(Schema_String),
        SourceImageCreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        WatermarkCreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "ImageWatermark" }),
      {
        WatermarkKey: "watermarkKey",
        SourceImageRegion: "sourceImageRegion",
        SourceImageId: "sourceImageId",
        SourceImageCreationTime: "sourceImageCreationTime",
        WatermarkCreationTime: "watermarkCreationTime",
      },
    ),
  ),
);

export type ImageWatermark = typeof ImageWatermark.Type;

export const OwnerOrganizationPath = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Path: optionalKey(Schema_String),
      }).annotate({ identifier: "OwnerOrganizationPath" }),
      {
        Path: "path",
      },
    ),
  ),
);

export type OwnerOrganizationPath = typeof OwnerOrganizationPath.Type;

export const ImageState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("invalid"),
    Literal("deregistered"),
    Literal("transient"),
    Literal("failed"),
    Literal("error"),
    Literal("disabled"),
  ]).annotate({ identifier: "ImageState" }),
);

export type ImageState = typeof ImageState.Type;

export const ArchitectureValues = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("i386"),
    Literal("x86_64"),
    Literal("arm64"),
    Literal("x86_64_mac"),
    Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureValues" }),
);

export type ArchitectureValues = typeof ArchitectureValues.Type;

export const ImageTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("machine"), Literal("kernel"), Literal("ramdisk")]).annotate({
    identifier: "ImageTypeValues",
  }),
);

export type ImageTypeValues = typeof ImageTypeValues.Type;

export const SqlServerLicenseUsage = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("full"), Literal("waived")]).annotate({
    identifier: "SqlServerLicenseUsage",
  }),
);

export type SqlServerLicenseUsage = typeof SqlServerLicenseUsage.Type;

export const HaStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("processing"),
    Literal("active"),
    Literal("standby"),
    Literal("invalid"),
  ]).annotate({ identifier: "HaStatus" }),
);

export type HaStatus = typeof HaStatus.Type;

export const LocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("region"),
    Literal("availability-zone"),
    Literal("availability-zone-id"),
    Literal("outpost"),
  ]).annotate({ identifier: "LocationType" }),
);

export type LocationType = typeof LocationType.Type;

export const UsageClassType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spot"),
    Literal("on-demand"),
    Literal("capacity-block"),
  ]).annotate({ identifier: "UsageClassType" }),
);

export type UsageClassType = typeof UsageClassType.Type;

export const RootDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ebs"), Literal("instance-store")]).annotate({
    identifier: "RootDeviceType",
  }),
);

export type RootDeviceType = typeof RootDeviceType.Type;

export const InstanceTypeHypervisor = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("nitro"), Literal("xen")]).annotate({
    identifier: "InstanceTypeHypervisor",
  }),
);

export type InstanceTypeHypervisor = typeof InstanceTypeHypervisor.Type;

export const VCpuInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DefaultVCpus: optionalKey(Schema_Number.check(Schema_isFinite())),
        DefaultCores: optionalKey(Schema_Number.check(Schema_isFinite())),
        DefaultThreadsPerCore: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ValidCores: optionalKey(
          awsXmlList(
            Schema_Array(Schema_Number.check(Schema_isFinite())),
            "item",
          ),
        ),
        ValidThreadsPerCore: optionalKey(
          awsXmlList(
            Schema_Array(Schema_Number.check(Schema_isFinite())),
            "item",
          ),
        ),
      }).annotate({ identifier: "VCpuInfo" }),
      {
        DefaultVCpus: "defaultVCpus",
        DefaultCores: "defaultCores",
        DefaultThreadsPerCore: "defaultThreadsPerCore",
        ValidCores: "validCores",
        ValidThreadsPerCore: "validThreadsPerCore",
      },
    ),
  ),
);

export type VCpuInfo = typeof VCpuInfo.Type;

export const MemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SizeInMiB: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "MemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type MemoryInfo = typeof MemoryInfo.Type;

export const BootModeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("legacy-bios"), Literal("uefi")]).annotate({
    identifier: "BootModeType",
  }),
);

export type BootModeType = typeof BootModeType.Type;

export const NitroEnclavesSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unsupported"), Literal("supported")]).annotate({
    identifier: "NitroEnclavesSupport",
  }),
);

export type NitroEnclavesSupport = typeof NitroEnclavesSupport.Type;

export const NitroTpmSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unsupported"), Literal("supported")]).annotate({
    identifier: "NitroTpmSupport",
  }),
);

export type NitroTpmSupport = typeof NitroTpmSupport.Type;

export const NitroTpmInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SupportedVersions: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
      }).annotate({ identifier: "NitroTpmInfo" }),
      {
        SupportedVersions: "supportedVersions",
      },
    ),
  ),
);

export type NitroTpmInfo = typeof NitroTpmInfo.Type;

export const PhcSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unsupported"), Literal("supported")]).annotate({
    identifier: "PhcSupport",
  }),
);

export type PhcSupport = typeof PhcSupport.Type;

export const RebootMigrationSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unsupported"), Literal("supported")]).annotate({
    identifier: "RebootMigrationSupport",
  }),
);

export type RebootMigrationSupport = typeof RebootMigrationSupport.Type;

export const PoolCidrBlock = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
      }).annotate({ identifier: "PoolCidrBlock" }),
      {
        Cidr: "poolCidrBlock",
      },
    ),
  ),
);

export type PoolCidrBlock = typeof PoolCidrBlock.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("rsa"), Literal("ed25519")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType = typeof KeyType.Type;

export const MoveStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("movingToVpc"), Literal("restoringToClassic")]).annotate({
    identifier: "MoveStatus",
  }),
);

export type MoveStatus = typeof MoveStatus.Type;

export const FindingsFound = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("true"), Literal("false"), Literal("unknown")]).annotate({
    identifier: "FindingsFound",
  }),
);

export type FindingsFound = typeof FindingsFound.Type;

export const AlternatePathHint = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ComponentId: optionalKey(Schema_String),
        ComponentArn: optionalKey(Schema_String),
      }).annotate({ identifier: "AlternatePathHint" }),
      {
        ComponentId: "componentId",
        ComponentArn: "componentArn",
      },
    ),
  ),
);

export type AlternatePathHint = typeof AlternatePathHint.Type;

export const FlexCostAllocationNetworkResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("natgw"), Literal("pcx"), Literal("ec2")]).annotate({
      identifier: "FlexCostAllocationNetworkResourceType",
    }),
  );

export type FlexCostAllocationNetworkResourceType =
  typeof FlexCostAllocationNetworkResourceType.Type;

export const RegionGeography = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Name: optionalKey(Schema_String),
      }).annotate({ identifier: "RegionGeography" }),
      {
        Name: "name",
      },
    ),
  ),
);

export type RegionGeography = typeof RegionGeography.Type;

export const OfferingClassType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("standard"), Literal("convertible")]).annotate({
    identifier: "OfferingClassType",
  }),
);

export type OfferingClassType = typeof OfferingClassType.Type;

export const OfferingTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Heavy Utilization"),
    Literal("Medium Utilization"),
    Literal("Light Utilization"),
    Literal("No Upfront"),
    Literal("Partial Upfront"),
    Literal("All Upfront"),
  ]).annotate({ identifier: "OfferingTypeValues" }),
);

export type OfferingTypeValues = typeof OfferingTypeValues.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Availability Zone"), Literal("Region")]).annotate({
    identifier: "scope",
  }),
);

export type Scope = typeof Scope.Type;

export const RIProductDescription = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Linux/UNIX"),
    Literal("Linux/UNIX (Amazon VPC)"),
    Literal("Windows"),
    Literal("Windows (Amazon VPC)"),
  ]).annotate({ identifier: "RIProductDescription" }),
);

export type RIProductDescription = typeof RIProductDescription.Type;

export const ReservedInstanceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("payment-pending"),
    Literal("active"),
    Literal("payment-failed"),
    Literal("retired"),
    Literal("queued"),
    Literal("queued-deleted"),
  ]).annotate({ identifier: "ReservedInstanceState" }),
);

export type ReservedInstanceState = typeof ReservedInstanceState.Type;

export const ReservedInstancesId = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReservedInstancesId: optionalKey(Schema_String),
      }).annotate({ identifier: "ReservedInstancesId" }),
      {
        ReservedInstancesId: "reservedInstancesId",
      },
    ),
  ),
);

export type ReservedInstancesId = typeof ReservedInstancesId.Type;

export const PricingDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        Price: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "PricingDetail" }),
      {
        Count: "count",
        Price: "price",
      },
    ),
  ),
);

export type PricingDetail = typeof PricingDetail.Type;

export const ScheduledInstanceRecurrence = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Frequency: optionalKey(Schema_String),
          Interval: optionalKey(Schema_Number.check(Schema_isFinite())),
          OccurrenceDaySet: optionalKey(
            awsXmlList(
              Schema_Array(Schema_Number.check(Schema_isFinite())),
              "item",
            ),
          ),
          OccurrenceRelativeToEnd: optionalKey(Schema_Boolean),
          OccurrenceUnit: optionalKey(Schema_String),
        }).annotate({ identifier: "ScheduledInstanceRecurrence" }),
        {
          Frequency: "frequency",
          Interval: "interval",
          OccurrenceDaySet: "occurrenceDaySet",
          OccurrenceRelativeToEnd: "occurrenceRelativeToEnd",
          OccurrenceUnit: "occurrenceUnit",
        },
      ),
    ),
);

export type ScheduledInstanceRecurrence =
  typeof ScheduledInstanceRecurrence.Type;

export const SecondaryInterfaceIpv4Address = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PrivateIpAddress: optionalKey(Schema_String),
        }).annotate({ identifier: "SecondaryInterfaceIpv4Address" }),
        {
          PrivateIpAddress: "privateIpAddress",
        },
      ),
    ),
);

export type SecondaryInterfaceIpv4Address =
  typeof SecondaryInterfaceIpv4Address.Type;

export const SecondaryInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("secondary").annotate({ identifier: "SecondaryInterfaceType" }),
);

export type SecondaryInterfaceType = typeof SecondaryInterfaceType.Type;

export const SecondaryInterfaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("available"), Literal("in-use")]).annotate({
    identifier: "SecondaryInterfaceStatus",
  }),
);

export type SecondaryInterfaceStatus = typeof SecondaryInterfaceStatus.Type;

export const SecondaryInterfaceIpv6Address = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6Address: optionalKey(Schema_String),
        }).annotate({ identifier: "SecondaryInterfaceIpv6Address" }),
        {
          Ipv6Address: "ipv6Address",
        },
      ),
    ),
);

export type SecondaryInterfaceIpv6Address =
  typeof SecondaryInterfaceIpv6Address.Type;

export const SecondaryInterfaceVlanMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("access").annotate({ identifier: "SecondaryInterfaceVlanMode" }),
);

export type SecondaryInterfaceVlanMode = typeof SecondaryInterfaceVlanMode.Type;

export const ServiceLinkVirtualInterfaceConfigurationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({
      identifier: "ServiceLinkVirtualInterfaceConfigurationState",
    }),
  );

export type ServiceLinkVirtualInterfaceConfigurationState =
  typeof ServiceLinkVirtualInterfaceConfigurationState.Type;

export const TieringOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("archival-in-progress"),
    Literal("archival-completed"),
    Literal("archival-failed"),
    Literal("temporary-restore-in-progress"),
    Literal("temporary-restore-completed"),
    Literal("temporary-restore-failed"),
    Literal("permanent-restore-in-progress"),
    Literal("permanent-restore-completed"),
    Literal("permanent-restore-failed"),
  ]).annotate({ identifier: "TieringOperationStatus" }),
);

export type TieringOperationStatus = typeof TieringOperationStatus.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instanceChange"),
    Literal("fleetRequestChange"),
    Literal("error"),
    Literal("information"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const ActivityStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("error"),
    Literal("pending_fulfillment"),
    Literal("pending_termination"),
    Literal("fulfilled"),
  ]).annotate({ identifier: "ActivityStatus" }),
);

export type ActivityStatus = typeof ActivityStatus.Type;

export const SpotInstanceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("open"),
    Literal("active"),
    Literal("closed"),
    Literal("cancelled"),
    Literal("failed"),
    Literal("disabled"),
  ]).annotate({ identifier: "SpotInstanceState" }),
);

export type SpotInstanceState = typeof SpotInstanceState.Type;

export const SpotInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Message: optionalKey(Schema_String),
        UpdateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "SpotInstanceStatus" }),
      {
        Code: "code",
        Message: "message",
        UpdateTime: "updateTime",
      },
    ),
  ),
);

export type SpotInstanceStatus = typeof SpotInstanceStatus.Type;

export const SpotInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("one-time"), Literal("persistent")]).annotate({
    identifier: "SpotInstanceType",
  }),
);

export type SpotInstanceType = typeof SpotInstanceType.Type;

export const InstanceInterruptionBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("hibernate"),
      Literal("stop"),
      Literal("terminate"),
    ]).annotate({ identifier: "InstanceInterruptionBehavior" }),
);

export type InstanceInterruptionBehavior =
  typeof InstanceInterruptionBehavior.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("capacity-reservation"),
    Literal("client-vpn-endpoint"),
    Literal("customer-gateway"),
    Literal("carrier-gateway"),
    Literal("coip-pool"),
    Literal("declarative-policies-report"),
    Literal("dedicated-host"),
    Literal("dhcp-options"),
    Literal("egress-only-internet-gateway"),
    Literal("elastic-ip"),
    Literal("elastic-gpu"),
    Literal("export-image-task"),
    Literal("export-instance-task"),
    Literal("fca-policy"),
    Literal("fleet"),
    Literal("fpga-image"),
    Literal("host-reservation"),
    Literal("image"),
    Literal("image-usage-report"),
    Literal("import-image-task"),
    Literal("import-snapshot-task"),
    Literal("instance"),
    Literal("instance-event-window"),
    Literal("internet-gateway"),
    Literal("ipam"),
    Literal("ipam-pool"),
    Literal("ipam-scope"),
    Literal("ipv4pool-ec2"),
    Literal("ipv6pool-ec2"),
    Literal("key-pair"),
    Literal("launch-template"),
    Literal("local-gateway"),
    Literal("local-gateway-route-table"),
    Literal("local-gateway-virtual-interface"),
    Literal("local-gateway-virtual-interface-group"),
    Literal("local-gateway-route-table-vpc-association"),
    Literal("local-gateway-route-table-virtual-interface-group-association"),
    Literal("natgateway"),
    Literal("network-acl"),
    Literal("network-interface"),
    Literal("network-insights-analysis"),
    Literal("network-insights-path"),
    Literal("network-insights-access-scope"),
    Literal("network-insights-access-scope-analysis"),
    Literal("outpost-lag"),
    Literal("placement-group"),
    Literal("prefix-list"),
    Literal("replace-root-volume-task"),
    Literal("reserved-instances"),
    Literal("route-table"),
    Literal("security-group"),
    Literal("security-group-rule"),
    Literal("service-link-virtual-interface"),
    Literal("snapshot"),
    Literal("spot-fleet-request"),
    Literal("spot-instances-request"),
    Literal("subnet"),
    Literal("subnet-cidr-reservation"),
    Literal("traffic-mirror-filter"),
    Literal("traffic-mirror-session"),
    Literal("traffic-mirror-target"),
    Literal("transit-gateway"),
    Literal("transit-gateway-attachment"),
    Literal("transit-gateway-connect-peer"),
    Literal("transit-gateway-multicast-domain"),
    Literal("transit-gateway-policy-table"),
    Literal("transit-gateway-metering-policy"),
    Literal("transit-gateway-route-table"),
    Literal("transit-gateway-route-table-announcement"),
    Literal("volume"),
    Literal("vpc"),
    Literal("vpc-endpoint"),
    Literal("vpc-endpoint-connection"),
    Literal("vpc-endpoint-service"),
    Literal("vpc-endpoint-service-permission"),
    Literal("vpc-peering-connection"),
    Literal("vpn-connection"),
    Literal("vpn-gateway"),
    Literal("vpc-flow-log"),
    Literal("capacity-reservation-fleet"),
    Literal("traffic-mirror-filter-rule"),
    Literal("vpc-endpoint-connection-device-type"),
    Literal("verified-access-instance"),
    Literal("verified-access-group"),
    Literal("verified-access-endpoint"),
    Literal("verified-access-policy"),
    Literal("verified-access-trust-provider"),
    Literal("vpn-connection-device-type"),
    Literal("vpc-block-public-access-exclusion"),
    Literal("vpc-encryption-control"),
    Literal("route-server"),
    Literal("route-server-endpoint"),
    Literal("route-server-peer"),
    Literal("ipam-resource-discovery"),
    Literal("ipam-resource-discovery-association"),
    Literal("instance-connect-endpoint"),
    Literal("verified-access-endpoint-target"),
    Literal("ipam-external-resource-verification-token"),
    Literal("capacity-block"),
    Literal("mac-modification-task"),
    Literal("ipam-prefix-list-resolver"),
    Literal("ipam-policy"),
    Literal("ipam-prefix-list-resolver-target"),
    Literal("ipam-internet-registry-association"),
    Literal("secondary-interface"),
    Literal("secondary-network"),
    Literal("secondary-subnet"),
    Literal("capacity-manager-data-export"),
    Literal("vpn-concentrator"),
    Literal("ipam-pool-allocation"),
    Literal("capacity-reservation-cancellation-quote"),
    Literal("application-status-check"),
    Literal("capacity-reservation-modification-quote"),
    Literal("secondary-network-acl"),
    Literal("secondary-network-acl-association"),
    Literal("metric-category"),
    Literal("virtual-edge-network-gateway"),
    Literal("virtual-edge-network-gateway-route-table"),
    Literal("virtual-edge-network-gateway-route-table-association"),
    Literal("virtual-edge-network-route-server-peer"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const VirtualEdgeNetworkGatewayRouteAnnouncementTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("local"),
      Literal("aws-global-network"),
      Literal("internet"),
    ]).annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteAnnouncementTarget",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteAnnouncementTarget =
  typeof VirtualEdgeNetworkGatewayRouteAnnouncementTarget.Type;

export const VirtualEdgeNetworkGatewayRouteBorderScope =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("region"),
      Literal("continental"),
      Literal("global"),
    ]).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteBorderScope" }),
  );

export type VirtualEdgeNetworkGatewayRouteBorderScope =
  typeof VirtualEdgeNetworkGatewayRouteBorderScope.Type;

export const VirtualEdgeNetworkGatewayRouteInternetScope =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("city").annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteInternetScope",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteInternetScope =
  typeof VirtualEdgeNetworkGatewayRouteInternetScope.Type;

export const VirtualEdgeNetworkGatewayRouteOrigin =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("create-virtual-edge-network-gateway-route"),
      Literal("route-server-peer-endpoint-1"),
      Literal("route-server-peer-endpoint-2"),
    ]).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteOrigin" }),
  );

export type VirtualEdgeNetworkGatewayRouteOrigin =
  typeof VirtualEdgeNetworkGatewayRouteOrigin.Type;

export const VirtualEdgeNetworkGatewayRouteStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("active"), Literal("mismatch")]).annotate({
      identifier: "VirtualEdgeNetworkGatewayRouteStatus",
    }),
  );

export type VirtualEdgeNetworkGatewayRouteStatus =
  typeof VirtualEdgeNetworkGatewayRouteStatus.Type;

export const VirtualEdgeNetworkGatewayRouteFilteredReason =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("route-propagation-disabled"),
      Literal("prefix-not-allowed"),
      Literal("bogon-or-martian"),
      Literal("prefix-length-exceeded"),
      Literal("prefix-limit-exceeded"),
      Literal("transit-violation"),
      Literal("dampened"),
      Literal("another-route-preferred"),
      Literal("private-prefix-requires-community"),
      Literal("invalid-prepend-value"),
      Literal("invalid-scope-community-value"),
      Literal("internal-error"),
    ]).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteFilteredReason" }),
  );

export type VirtualEdgeNetworkGatewayRouteFilteredReason =
  typeof VirtualEdgeNetworkGatewayRouteFilteredReason.Type;

export const VolumeStatusAction = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        EventId: optionalKey(Schema_String),
        EventType: optionalKey(Schema_String),
      }).annotate({ identifier: "VolumeStatusAction" }),
      {
        Code: "code",
        Description: "description",
        EventId: "eventId",
        EventType: "eventType",
      },
    ),
  ),
);

export type VolumeStatusAction = typeof VolumeStatusAction.Type;

export const VolumeStatusEvent = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        EventId: optionalKey(Schema_String),
        EventType: optionalKey(Schema_String),
        NotAfter: optionalKey(Schema_String.annotate({ format: "date-time" })),
        NotBefore: optionalKey(Schema_String.annotate({ format: "date-time" })),
        InstanceId: optionalKey(Schema_String),
      }).annotate({ identifier: "VolumeStatusEvent" }),
      {
        Description: "description",
        EventId: "eventId",
        EventType: "eventType",
        NotAfter: "notAfter",
        NotBefore: "notBefore",
        InstanceId: "instanceId",
      },
    ),
  ),
);

export type VolumeStatusEvent = typeof VolumeStatusEvent.Type;

export const VolumeStatusAttachmentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IoPerformance: optionalKey(Schema_String),
          InstanceId: optionalKey(Schema_String),
        }).annotate({ identifier: "VolumeStatusAttachmentStatus" }),
        {
          IoPerformance: "ioPerformance",
          InstanceId: "instanceId",
        },
      ),
    ),
);

export type VolumeStatusAttachmentStatus =
  typeof VolumeStatusAttachmentStatus.Type;

export const VolumeModificationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("modifying"),
    Literal("optimizing"),
    Literal("completed"),
    Literal("failed"),
  ]).annotate({ identifier: "VolumeModificationState" }),
);

export type VolumeModificationState = typeof VolumeModificationState.Type;

export const VpcBlockPublicAccessState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("default-state"),
    Literal("update-in-progress"),
    Literal("update-complete"),
  ]).annotate({ identifier: "VpcBlockPublicAccessState" }),
);

export type VpcBlockPublicAccessState = typeof VpcBlockPublicAccessState.Type;

export const InternetGatewayBlockMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("off"),
    Literal("block-bidirectional"),
    Literal("block-ingress"),
  ]).annotate({ identifier: "InternetGatewayBlockMode" }),
);

export type InternetGatewayBlockMode = typeof InternetGatewayBlockMode.Type;

export const VpcBlockPublicAccessExclusionsAllowed =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("allowed"), Literal("not-allowed")]).annotate({
      identifier: "VpcBlockPublicAccessExclusionsAllowed",
    }),
  );

export type VpcBlockPublicAccessExclusionsAllowed =
  typeof VpcBlockPublicAccessExclusionsAllowed.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("All"),
    Literal("Service"),
    Literal("OrganizationUnit"),
    Literal("Account"),
    Literal("User"),
    Literal("Role"),
  ]).annotate({ identifier: "PrincipalType" }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc-endpoint"),
    Literal("transit-gateway-attachment"),
  ]).annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const PrivateDnsDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PrivateDnsName: optionalKey(Schema_String),
      }).annotate({ identifier: "PrivateDnsDetails" }),
      {
        PrivateDnsName: "privateDnsName",
      },
    ),
  ),
);

export type PrivateDnsDetails = typeof PrivateDnsDetails.Type;

export const DnsNameState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pendingVerification"),
    Literal("verified"),
    Literal("failed"),
  ]).annotate({ identifier: "DnsNameState" }),
);

export type DnsNameState = typeof DnsNameState.Type;

export const RouteServerPropagationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("pending"),
      Literal("available"),
      Literal("deleting"),
    ]).annotate({ identifier: "RouteServerPropagationState" }),
);

export type RouteServerPropagationState =
  typeof RouteServerPropagationState.Type;

export const TransitGatewayPropagationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("enabling"),
      Literal("enabled"),
      Literal("disabling"),
      Literal("disabled"),
    ]).annotate({ identifier: "TransitGatewayPropagationState" }),
);

export type TransitGatewayPropagationState =
  typeof TransitGatewayPropagationState.Type;

export const ClientCertificateRevocationListStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("pending"), Literal("active")]).annotate({
      identifier: "ClientCertificateRevocationListStatusCode",
    }),
  );

export type ClientCertificateRevocationListStatusCode =
  typeof ClientCertificateRevocationListStatusCode.Type;

export const VerifiedAccessInstanceOpenVpnClientConfigurationRoute =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Cidr: optionalKey(Schema_String),
        }).annotate({
          identifier: "VerifiedAccessInstanceOpenVpnClientConfigurationRoute",
        }),
        {
          Cidr: "cidr",
        },
      ),
    ),
  );

export type VerifiedAccessInstanceOpenVpnClientConfigurationRoute =
  typeof VerifiedAccessInstanceOpenVpnClientConfigurationRoute.Type;

export const FailoverAvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "FailoverAvailabilityZone" }),
      {
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type FailoverAvailabilityZone = typeof FailoverAvailabilityZone.Type;

export const VpnTunnelProvisioningStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("available"),
      Literal("pending"),
      Literal("failed"),
    ]).annotate({ identifier: "VpnTunnelProvisioningStatus" }),
);

export type VpnTunnelProvisioningStatus =
  typeof VpnTunnelProvisioningStatus.Type;

export const ActiveVpnTunnelAdditionalKeyExchange =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AdditionalKeyExchangeRound: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          KeyExchangeMethod: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "ActiveVpnTunnelAdditionalKeyExchange" }),
        {
          AdditionalKeyExchangeRound: "additionalKeyExchangeRound",
          KeyExchangeMethod: "keyExchangeMethod",
        },
      ),
    ),
  );

export type ActiveVpnTunnelAdditionalKeyExchange =
  typeof ActiveVpnTunnelAdditionalKeyExchange.Type;

export const DeprecationTimeCondition = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MaximumDaysSinceDeprecated: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      }).annotate({ identifier: "DeprecationTimeCondition" }),
      {
        MaximumDaysSinceDeprecated: "maximumDaysSinceDeprecated",
      },
    ),
  ),
);

export type DeprecationTimeCondition = typeof DeprecationTimeCondition.Type;

export const CreationDateCondition = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MaximumDaysSinceCreated: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      }).annotate({ identifier: "CreationDateCondition" }),
      {
        MaximumDaysSinceCreated: "maximumDaysSinceCreated",
      },
    ),
  ),
);

export type CreationDateCondition = typeof CreationDateCondition.Type;

export const ImageWatermarkFilterResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          WatermarkKey: optionalKey(Schema_String),
          SourceImageRegion: optionalKey(Schema_String),
          MaximumDaysSinceSourceImageCreated: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          MaximumDaysSinceWatermarkCreated: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "ImageWatermarkFilterResponse" }),
        {
          WatermarkKey: "watermarkKey",
          SourceImageRegion: "sourceImageRegion",
          MaximumDaysSinceSourceImageCreated:
            "maximumDaysSinceSourceImageCreated",
          MaximumDaysSinceWatermarkCreated: "maximumDaysSinceWatermarkCreated",
        },
      ),
    ),
);

export type ImageWatermarkFilterResponse =
  typeof ImageWatermarkFilterResponse.Type;

export const MetricPoint = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Value: optionalKey(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
        Status: optionalKey(Schema_String),
      }).annotate({ identifier: "MetricPoint" }),
      {
        StartDate: "startDate",
        EndDate: "endDate",
        Value: "value",
        Status: "status",
      },
    ),
  ),
);

export type MetricPoint = typeof MetricPoint.Type;

export const ReservationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("capacity-block"), Literal("odcr")]).annotate({
    identifier: "ReservationType",
  }),
);

export type ReservationType = typeof ReservationType.Type;

export const ReservationEndDateType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("limited"), Literal("unlimited")]).annotate({
    identifier: "ReservationEndDateType",
  }),
);

export type ReservationEndDateType = typeof ReservationEndDateType.Type;

export const CapacityTenancy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("dedicated")]).annotate({
    identifier: "CapacityTenancy",
  }),
);

export type CapacityTenancy = typeof CapacityTenancy.Type;

export const CapacityManagerTagDimension = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Key: optionalKey(Schema_String),
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "CapacityManagerTagDimension" }),
        {
          Key: "key",
          Value: "value",
        },
      ),
    ),
);

export type CapacityManagerTagDimension =
  typeof CapacityManagerTagDimension.Type;

export const CapacityManagerMonitoredTagKeyStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("activating"),
      Literal("activated"),
      Literal("deactivating"),
      Literal("suspended"),
    ]).annotate({ identifier: "CapacityManagerMonitoredTagKeyStatus" }),
  );

export type CapacityManagerMonitoredTagKeyStatus =
  typeof CapacityManagerMonitoredTagKeyStatus.Type;

export const RegionalSummary = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RegionName: optionalKey(Schema_String),
        NumberOfMatchedAccounts: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        NumberOfUnmatchedAccounts: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "RegionalSummary" }),
      {
        RegionName: "regionName",
        NumberOfMatchedAccounts: "numberOfMatchedAccounts",
        NumberOfUnmatchedAccounts: "numberOfUnmatchedAccounts",
      },
    ),
  ),
);

export type RegionalSummary = typeof RegionalSummary.Type;

export const UnlimitedSupportedInstanceFamily =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("t2"),
      Literal("t3"),
      Literal("t3a"),
      Literal("t4g"),
      Literal("t8i"),
      Literal("t9g"),
    ]).annotate({ identifier: "UnlimitedSupportedInstanceFamily" }),
  );

export type UnlimitedSupportedInstanceFamily =
  typeof UnlimitedSupportedInstanceFamily.Type;

export const SeverityLabel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("informational"),
    Literal("low"),
    Literal("medium"),
    Literal("high"),
    Literal("critical"),
  ]).annotate({ identifier: "SeverityLabel" }),
);

export type SeverityLabel = typeof SeverityLabel.Type;

export const HttpTokensState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("optional"), Literal("required")]).annotate({
    identifier: "HttpTokensState",
  }),
);

export type HttpTokensState = typeof HttpTokensState.Type;

export const InstanceMetadataEndpointState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "InstanceMetadataEndpointState",
    }),
);

export type InstanceMetadataEndpointState =
  typeof InstanceMetadataEndpointState.Type;

export const InstanceMetadataTagsState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("disabled"), Literal("enabled")]).annotate({
    identifier: "InstanceMetadataTagsState",
  }),
);

export type InstanceMetadataTagsState = typeof InstanceMetadataTagsState.Type;

export const HttpTokensEnforcedState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("disabled"), Literal("enabled")]).annotate({
    identifier: "HttpTokensEnforcedState",
  }),
);

export type HttpTokensEnforcedState = typeof HttpTokensEnforcedState.Type;

export const IpamAddressHistoryResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("eip"),
      Literal("vpc"),
      Literal("subnet"),
      Literal("network-interface"),
      Literal("instance"),
    ]).annotate({ identifier: "IpamAddressHistoryResourceType" }),
);

export type IpamAddressHistoryResourceType =
  typeof IpamAddressHistoryResourceType.Type;

export const IpamComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("compliant"),
    Literal("noncompliant"),
    Literal("unmanaged"),
    Literal("ignored"),
  ]).annotate({ identifier: "IpamComplianceStatus" }),
);

export type IpamComplianceStatus = typeof IpamComplianceStatus.Type;

export const IpamOverlapStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("overlapping"),
    Literal("nonoverlapping"),
    Literal("ignored"),
  ]).annotate({ identifier: "IpamOverlapStatus" }),
);

export type IpamOverlapStatus = typeof IpamOverlapStatus.Type;

export const IpamPublicAddressAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("associated"), Literal("disassociated")]).annotate({
      identifier: "IpamPublicAddressAssociationStatus",
    }),
  );

export type IpamPublicAddressAssociationStatus =
  typeof IpamPublicAddressAssociationStatus.Type;

export const IpamPublicAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("service-managed-ip"),
    Literal("service-managed-byoip"),
    Literal("amazon-owned-eip"),
    Literal("amazon-owned-contig"),
    Literal("byoip"),
    Literal("ec2-public-ip"),
    Literal("anycast-ip-list-ip"),
  ]).annotate({ identifier: "IpamPublicAddressType" }),
);

export type IpamPublicAddressType = typeof IpamPublicAddressType.Type;

export const IpamPublicAddressAwsService = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("nat-gateway"),
      Literal("database-migration-service"),
      Literal("redshift"),
      Literal("elastic-container-service"),
      Literal("relational-database-service"),
      Literal("site-to-site-vpn"),
      Literal("load-balancer"),
      Literal("global-accelerator"),
      Literal("cloudfront"),
      Literal("other"),
    ]).annotate({ identifier: "IpamPublicAddressAwsService" }),
);

export type IpamPublicAddressAwsService =
  typeof IpamPublicAddressAwsService.Type;

export const IpamPublicAddressSecurityGroup = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          GroupName: optionalKey(Schema_String),
          GroupId: optionalKey(Schema_String),
        }).annotate({ identifier: "IpamPublicAddressSecurityGroup" }),
        {
          GroupName: "groupName",
          GroupId: "groupId",
        },
      ),
    ),
);

export type IpamPublicAddressSecurityGroup =
  typeof IpamPublicAddressSecurityGroup.Type;

export const IpamResourceCidrIpSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("amazon"), Literal("byoip"), Literal("none")]).annotate({
    identifier: "IpamResourceCidrIpSource",
  }),
);

export type IpamResourceCidrIpSource = typeof IpamResourceCidrIpSource.Type;

export const IpamResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc"),
    Literal("subnet"),
    Literal("eip"),
    Literal("public-ipv4-pool"),
    Literal("ipv6-pool"),
    Literal("eni"),
    Literal("anycast-ip-list"),
  ]).annotate({ identifier: "IpamResourceType" }),
);

export type IpamResourceType = typeof IpamResourceType.Type;

export const IpamNetworkInterfaceAttachmentStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("available"), Literal("in-use")]).annotate({
      identifier: "IpamNetworkInterfaceAttachmentStatus",
    }),
  );

export type IpamNetworkInterfaceAttachmentStatus =
  typeof IpamNetworkInterfaceAttachmentStatus.Type;

export const IpamByoipCidrState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("advertised"),
    Literal("deprovisioned"),
    Literal("failed-deprovision"),
    Literal("failed-provision"),
    Literal("pending-advertising"),
    Literal("pending-deprovision"),
    Literal("pending-provision"),
    Literal("pending-withdrawal"),
    Literal("provisioned"),
    Literal("provisioned-not-publicly-advertisable"),
  ]).annotate({ identifier: "IpamByoipCidrState" }),
);

export type IpamByoipCidrState = typeof IpamByoipCidrState.Type;

export const IpamByoipAdvertisementType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("regional"), Literal("global")]).annotate({
    identifier: "IpamByoipAdvertisementType",
  }),
);

export type IpamByoipAdvertisementType = typeof IpamByoipAdvertisementType.Type;

export const IpamPolicyResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("alb"),
    Literal("eip"),
    Literal("rds"),
    Literal("rnat"),
    Literal("lambda-network-connector"),
    Literal("igw-firewall"),
    Literal("nlb"),
  ]).annotate({ identifier: "IpamPolicyResourceType" }),
);

export type IpamPolicyResourceType = typeof IpamPolicyResourceType.Type;

export const IpamPolicyAllocationRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SourceIpamPoolId: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamPolicyAllocationRule" }),
      {
        SourceIpamPoolId: "sourceIpamPoolId",
      },
    ),
  ),
);

export type IpamPolicyAllocationRule = typeof IpamPolicyAllocationRule.Type;

export const IpamPrefixListResolverRuleType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("static-cidr"),
      Literal("ipam-resource-cidr"),
      Literal("ipam-pool-cidr"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleType" }),
);

export type IpamPrefixListResolverRuleType =
  typeof IpamPrefixListResolverRuleType.Type;

export const IpamManagementState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("managed"),
    Literal("unmanaged"),
    Literal("ignored"),
  ]).annotate({ identifier: "IpamManagementState" }),
);

export type IpamManagementState = typeof IpamManagementState.Type;

export const IpamRpkiStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("valid"), Literal("invalid"), Literal("unknown")]).annotate({
    identifier: "IpamRpkiStatus",
  }),
);

export type IpamRpkiStatus = typeof IpamRpkiStatus.Type;

export const IpamRpkiStrength = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("strict"), Literal("permissive")]).annotate({
    identifier: "IpamRpkiStrength",
  }),
);

export type IpamRpkiStrength = typeof IpamRpkiStrength.Type;

export const IpamRouteOriginAuthorization = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Asn: optionalKey(Schema_String),
          Prefix: optionalKey(Schema_String),
          MaxLength: optionalKey(Schema_Number.check(Schema_isFinite())),
          Match: optionalKey(Schema_Boolean),
          Expiration: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "IpamRouteOriginAuthorization" }),
        {
          Asn: "asn",
          Prefix: "prefix",
          MaxLength: "maxLength",
          Match: "match",
          Expiration: "expiration",
        },
      ),
    ),
);

export type IpamRouteOriginAuthorization =
  typeof IpamRouteOriginAuthorization.Type;

export const IpamRouteOverlap = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Prefix: optionalKey(Schema_String),
        Asn: optionalKey(Schema_String),
        DetectedAt: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "IpamRouteOverlap" }),
      {
        Prefix: "prefix",
        Asn: "asn",
        DetectedAt: "detectedAt",
      },
    ),
  ),
);

export type IpamRouteOverlap = typeof IpamRouteOverlap.Type;

export const IpamRoutingPolicyRegistrationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending-activate"),
      Literal("activate-failed"),
      Literal("create-in-progress"),
      Literal("create-complete"),
      Literal("update-in-progress"),
      Literal("update-complete"),
      Literal("delete-in-progress"),
      Literal("delete-complete"),
      Literal("disable-complete"),
    ]).annotate({ identifier: "IpamRoutingPolicyRegistrationState" }),
  );

export type IpamRoutingPolicyRegistrationState =
  typeof IpamRoutingPolicyRegistrationState.Type;

export const LaunchTemplateIamInstanceProfileSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Arn: optionalKey(Schema_String),
          Name: optionalKey(Schema_String),
        }).annotate({
          identifier: "LaunchTemplateIamInstanceProfileSpecification",
        }),
        {
          Arn: "arn",
          Name: "name",
        },
      ),
    ),
  );

export type LaunchTemplateIamInstanceProfileSpecification =
  typeof LaunchTemplateIamInstanceProfileSpecification.Type;

export const LaunchTemplatesMonitoring = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Enabled: optionalKey(Schema_Boolean),
        MetricCategoryIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
      }).annotate({ identifier: "LaunchTemplatesMonitoring" }),
      {
        Enabled: "enabled",
        MetricCategoryIds: "metricCategoryIdSet",
      },
    ),
  ),
);

export type LaunchTemplatesMonitoring = typeof LaunchTemplatesMonitoring.Type;

export const ShutdownBehavior = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("stop"), Literal("terminate")]).annotate({
    identifier: "ShutdownBehavior",
  }),
);

export type ShutdownBehavior = typeof ShutdownBehavior.Type;

export const ElasticGpuSpecificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Type: optionalKey(Schema_String),
        }).annotate({ identifier: "ElasticGpuSpecificationResponse" }),
        {
          Type: "type",
        },
      ),
    ),
);

export type ElasticGpuSpecificationResponse =
  typeof ElasticGpuSpecificationResponse.Type;

export const LaunchTemplateElasticInferenceAcceleratorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Type: optionalKey(Schema_String),
          Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({
          identifier: "LaunchTemplateElasticInferenceAcceleratorResponse",
        }),
        {
          Type: "type",
          Count: "count",
        },
      ),
    ),
  );

export type LaunchTemplateElasticInferenceAcceleratorResponse =
  typeof LaunchTemplateElasticInferenceAcceleratorResponse.Type;

export const CreditSpecification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CpuCredits: optionalKey(Schema_String),
      }).annotate({ identifier: "CreditSpecification" }),
      {
        CpuCredits: "cpuCredits",
      },
    ),
  ),
);

export type CreditSpecification = typeof CreditSpecification.Type;

export const LaunchTemplateLicenseConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LicenseConfigurationArn: optionalKey(Schema_String),
        }).annotate({ identifier: "LaunchTemplateLicenseConfiguration" }),
        {
          LicenseConfigurationArn: "licenseConfigurationArn",
        },
      ),
    ),
  );

export type LaunchTemplateLicenseConfiguration =
  typeof LaunchTemplateLicenseConfiguration.Type;

export const LaunchTemplateHibernationOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Configured: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "LaunchTemplateHibernationOptions" }),
        {
          Configured: "configured",
        },
      ),
    ),
  );

export type LaunchTemplateHibernationOptions =
  typeof LaunchTemplateHibernationOptions.Type;

export const LaunchTemplateEnclaveOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enabled: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "LaunchTemplateEnclaveOptions" }),
        {
          Enabled: "enabled",
        },
      ),
    ),
);

export type LaunchTemplateEnclaveOptions =
  typeof LaunchTemplateEnclaveOptions.Type;

export const ManagedResourceDefaultVisibility =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("hidden"), Literal("visible")]).annotate({
      identifier: "ManagedResourceDefaultVisibility",
    }),
  );

export type ManagedResourceDefaultVisibility =
  typeof ManagedResourceDefaultVisibility.Type;

export const TargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        OfferingId: optionalKey(Schema_String),
      }).annotate({ identifier: "TargetConfiguration" }),
      {
        InstanceCount: "instanceCount",
        OfferingId: "offeringId",
      },
    ),
  ),
);

export type TargetConfiguration = typeof TargetConfiguration.Type;

export const RouteServerRouteStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("in-rib"), Literal("in-fib")]).annotate({
    identifier: "RouteServerRouteStatus",
  }),
);

export type RouteServerRouteStatus = typeof RouteServerRouteStatus.Type;

export const TransitGatewayNatRuleState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("activated"),
    Literal("deactivated"),
    Literal("deleting"),
  ]).annotate({ identifier: "TransitGatewayNatRuleState" }),
);

export type TransitGatewayNatRuleState = typeof TransitGatewayNatRuleState.Type;

export const UserBucketDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        S3Bucket: optionalKey(Schema_String),
        S3Key: optionalKey(Schema_String),
      }).annotate({ identifier: "UserBucketDetails" }),
      {
        S3Bucket: "s3Bucket",
        S3Key: "s3Key",
      },
    ),
  ),
);

export type UserBucketDetails = typeof UserBucketDetails.Type;

export const EventCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instance-reboot"),
    Literal("system-reboot"),
    Literal("system-maintenance"),
    Literal("instance-retirement"),
    Literal("instance-stop"),
  ]).annotate({ identifier: "EventCode" }),
);

export type EventCode = typeof EventCode.Type;

export const InstanceMetadataOptionsState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("pending"), Literal("applied")]).annotate({
      identifier: "InstanceMetadataOptionsState",
    }),
);

export type InstanceMetadataOptionsState =
  typeof InstanceMetadataOptionsState.Type;

export const InstanceMetadataProtocolState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "InstanceMetadataProtocolState",
    }),
);

export type InstanceMetadataProtocolState =
  typeof InstanceMetadataProtocolState.Type;

export const MaxRulesUpdateStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("modify-in-progress"),
    Literal("modify-complete"),
    Literal("modify-failed"),
  ]).annotate({ identifier: "MaxRulesUpdateStatusCode" }),
);

export type MaxRulesUpdateStatusCode = typeof MaxRulesUpdateStatusCode.Type;

export const PayerResponsibilityScope = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc-endpoint-charges"),
    Literal("resource-gateway-charges"),
  ]).annotate({ identifier: "PayerResponsibilityScope" }),
);

export type PayerResponsibilityScope = typeof PayerResponsibilityScope.Type;

export const PayerResponsibilityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vpc-endpoint-account"),
    Literal("resource-gateway-account"),
    Literal("vpc-endpoint-service-account"),
  ]).annotate({ identifier: "PayerResponsibilityType" }),
);

export type PayerResponsibilityType = typeof PayerResponsibilityType.Type;

export const MultipathResilienceMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("always-on").annotate({ identifier: "MultipathResilienceMode" }),
);

export type MultipathResilienceMode = typeof MultipathResilienceMode.Type;

export const UserIdGroupPair = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        UserId: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        GroupId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        VpcPeeringConnectionId: optionalKey(Schema_String),
        PeeringStatus: optionalKey(Schema_String),
      }).annotate({ identifier: "UserIdGroupPair" }),
      {
        Description: "description",
        UserId: "userId",
        GroupName: "groupName",
        GroupId: "groupId",
        VpcId: "vpcId",
        VpcPeeringConnectionId: "vpcPeeringConnectionId",
        PeeringStatus: "peeringStatus",
      },
    ),
  ),
);

export type UserIdGroupPair = typeof UserIdGroupPair.Type;

export const IpRange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        CidrIp: optionalKey(Schema_String),
      }).annotate({ identifier: "IpRange" }),
      {
        Description: "description",
        CidrIp: "cidrIp",
      },
    ),
  ),
);

export type IpRange = typeof IpRange.Type;

export const Ipv6Range = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        CidrIpv6: optionalKey(Schema_String),
      }).annotate({ identifier: "Ipv6Range" }),
      {
        Description: "description",
        CidrIpv6: "cidrIpv6",
      },
    ),
  ),
);

export type Ipv6Range = typeof Ipv6Range.Type;

export const PrefixListId = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        PrefixListId: optionalKey(Schema_String),
      }).annotate({ identifier: "PrefixListId" }),
      {
        Description: "description",
        PrefixListId: "prefixListId",
      },
    ),
  ),
);

export type PrefixListId = typeof PrefixListId.Type;

export const InstanceLifecycleType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spot"),
    Literal("scheduled"),
    Literal("capacity-block"),
    Literal("interruptible-capacity-reservation"),
  ]).annotate({ identifier: "InstanceLifecycleType" }),
);

export type InstanceLifecycleType = typeof InstanceLifecycleType.Type;

export const ElasticGpuAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ElasticGpuId: optionalKey(Schema_String),
        ElasticGpuAssociationId: optionalKey(Schema_String),
        ElasticGpuAssociationState: optionalKey(Schema_String),
        ElasticGpuAssociationTime: optionalKey(Schema_String),
      }).annotate({ identifier: "ElasticGpuAssociation" }),
      {
        ElasticGpuId: "elasticGpuId",
        ElasticGpuAssociationId: "elasticGpuAssociationId",
        ElasticGpuAssociationState: "elasticGpuAssociationState",
        ElasticGpuAssociationTime: "elasticGpuAssociationTime",
      },
    ),
  ),
);

export type ElasticGpuAssociation = typeof ElasticGpuAssociation.Type;

export const ElasticInferenceAcceleratorAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ElasticInferenceAcceleratorArn: optionalKey(Schema_String),
          ElasticInferenceAcceleratorAssociationId: optionalKey(Schema_String),
          ElasticInferenceAcceleratorAssociationState:
            optionalKey(Schema_String),
          ElasticInferenceAcceleratorAssociationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "ElasticInferenceAcceleratorAssociation" }),
        {
          ElasticInferenceAcceleratorArn: "elasticInferenceAcceleratorArn",
          ElasticInferenceAcceleratorAssociationId:
            "elasticInferenceAcceleratorAssociationId",
          ElasticInferenceAcceleratorAssociationState:
            "elasticInferenceAcceleratorAssociationState",
          ElasticInferenceAcceleratorAssociationTime:
            "elasticInferenceAcceleratorAssociationTime",
        },
      ),
    ),
  );

export type ElasticInferenceAcceleratorAssociation =
  typeof ElasticInferenceAcceleratorAssociation.Type;

export const HibernationOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Configured: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "HibernationOptions" }),
      {
        Configured: "configured",
      },
    ),
  ),
);

export type HibernationOptions = typeof HibernationOptions.Type;

export const LicenseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LicenseConfigurationArn: optionalKey(Schema_String),
      }).annotate({ identifier: "LicenseConfiguration" }),
      {
        LicenseConfigurationArn: "licenseConfigurationArn",
      },
    ),
  ),
);

export type LicenseConfiguration = typeof LicenseConfiguration.Type;

export const InstanceBootModeValues = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("legacy-bios"), Literal("uefi")]).annotate({
    identifier: "InstanceBootModeValues",
  }),
);

export type InstanceBootModeValues = typeof InstanceBootModeValues.Type;

export const MembershipType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("static"), Literal("igmp")]).annotate({
    identifier: "MembershipType",
  }),
);

export type MembershipType = typeof MembershipType.Type;

export const TransitGatewayMulitcastDomainAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pendingAcceptance"),
      Literal("associating"),
      Literal("associated"),
      Literal("disassociating"),
      Literal("disassociated"),
      Literal("rejected"),
      Literal("failed"),
    ]).annotate({
      identifier: "TransitGatewayMulitcastDomainAssociationState",
    }),
  );

export type TransitGatewayMulitcastDomainAssociationState =
  typeof TransitGatewayMulitcastDomainAssociationState.Type;

export const DynamicRoutingValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "DynamicRoutingValue",
  }),
);

export type DynamicRoutingValue = typeof DynamicRoutingValue.Type;

export const TransitGatewayPeeringAttachmentMultipathResilienceMode =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("always-on").annotate({
      identifier: "TransitGatewayPeeringAttachmentMultipathResilienceMode",
    }),
  );

export type TransitGatewayPeeringAttachmentMultipathResilienceMode =
  typeof TransitGatewayPeeringAttachmentMultipathResilienceMode.Type;

export const TransitGatewayPeeringAttachmentMultipathResilienceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("enabled"),
      Literal("disabled"),
    ]).annotate({
      identifier: "TransitGatewayPeeringAttachmentMultipathResilienceStatus",
    }),
  );

export type TransitGatewayPeeringAttachmentMultipathResilienceStatus =
  typeof TransitGatewayPeeringAttachmentMultipathResilienceStatus.Type;

export const DnsSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "DnsSupportValue",
  }),
);

export type DnsSupportValue = typeof DnsSupportValue.Type;

export const SecurityGroupReferencingSupportValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "SecurityGroupReferencingSupportValue",
    }),
  );

export type SecurityGroupReferencingSupportValue =
  typeof SecurityGroupReferencingSupportValue.Type;

export const Ipv6SupportValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "Ipv6SupportValue",
  }),
);

export type Ipv6SupportValue = typeof Ipv6SupportValue.Type;

export const ApplianceModeSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "ApplianceModeSupportValue",
  }),
);

export type ApplianceModeSupportValue = typeof ApplianceModeSupportValue.Type;

export const Ipv6CidrBlock = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv6CidrBlock: optionalKey(Schema_String),
      }).annotate({ identifier: "Ipv6CidrBlock" }),
      {
        Ipv6CidrBlock: "ipv6CidrBlock",
      },
    ),
  ),
);

export type Ipv6CidrBlock = typeof Ipv6CidrBlock.Type;

export const CidrBlock = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CidrBlock: optionalKey(Schema_String),
      }).annotate({ identifier: "CidrBlock" }),
      {
        CidrBlock: "cidrBlock",
      },
    ),
  ),
);

export type CidrBlock = typeof CidrBlock.Type;

export const VpcPeeringConnectionStateReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("initiating-request"),
      Literal("pending-acceptance"),
      Literal("active"),
      Literal("deleted"),
      Literal("rejected"),
      Literal("failed"),
      Literal("expired"),
      Literal("provisioning"),
      Literal("deleting"),
    ]).annotate({ identifier: "VpcPeeringConnectionStateReasonCode" }),
  );

export type VpcPeeringConnectionStateReasonCode =
  typeof VpcPeeringConnectionStateReasonCode.Type;

export const WeekDay = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("sunday"),
    Literal("monday"),
    Literal("tuesday"),
    Literal("wednesday"),
    Literal("thursday"),
    Literal("friday"),
    Literal("saturday"),
  ]).annotate({ identifier: "WeekDay" }),
);

export type WeekDay = typeof WeekDay.Type;

export const SubnetCidrBlockStateCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("associating"),
    Literal("associated"),
    Literal("disassociating"),
    Literal("disassociated"),
    Literal("failing"),
    Literal("failed"),
  ]).annotate({ identifier: "SubnetCidrBlockStateCode" }),
);

export type SubnetCidrBlockStateCode = typeof SubnetCidrBlockStateCode.Type;

export const VpcCidrBlockStateCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("associating"),
    Literal("associated"),
    Literal("disassociating"),
    Literal("disassociated"),
    Literal("failing"),
    Literal("failed"),
  ]).annotate({ identifier: "VpcCidrBlockStateCode" }),
);

export type VpcCidrBlockStateCode = typeof VpcCidrBlockStateCode.Type;

export const S3Storage = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AWSAccessKeyId: optionalKey(Schema_String),
        Bucket: optionalKey(Schema_String),
        Prefix: optionalKey(Schema_String),
        UploadPolicy: optionalKey(Schema_String),
        UploadPolicySignature: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
      }).annotate({ identifier: "S3Storage" }),
      {
        Bucket: "bucket",
        Prefix: "prefix",
        UploadPolicy: "uploadPolicy",
        UploadPolicySignature: "uploadPolicySignature",
      },
    ),
  ),
);

export type S3Storage = typeof S3Storage.Type;

export const ListingState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("sold"),
    Literal("cancelled"),
    Literal("pending"),
  ]).annotate({ identifier: "ListingState" }),
);

export type ListingState = typeof ListingState.Type;

export const CancelBatchErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("fleetRequestIdDoesNotExist"),
    Literal("fleetRequestIdMalformed"),
    Literal("fleetRequestNotInCancellableState"),
    Literal("unexpectedError"),
  ]).annotate({ identifier: "CancelBatchErrorCode" }),
);

export type CancelBatchErrorCode = typeof CancelBatchErrorCode.Type;

export const HealthCheckPathSourceResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SubnetId: optionalKey(Schema_String),
          SecurityGroupId: optionalKey(Schema_String),
        }).annotate({ identifier: "HealthCheckPathSourceResponseObject" }),
        {
          SubnetId: "subnetId",
          SecurityGroupId: "securityGroupId",
        },
      ),
    ),
  );

export type HealthCheckPathSourceResponseObject =
  typeof HealthCheckPathSourceResponseObject.Type;

export const HealthCheckPathDestinationResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SubnetId: optionalKey(Schema_String),
          SecurityGroupId: optionalKey(Schema_String),
        }).annotate({ identifier: "HealthCheckPathDestinationResponseObject" }),
        {
          SubnetId: "subnetId",
          SecurityGroupId: "securityGroupId",
        },
      ),
    ),
  );

export type HealthCheckPathDestinationResponseObject =
  typeof HealthCheckPathDestinationResponseObject.Type;

export const AllocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("used"), Literal("future"), Literal("cancelling")]).annotate({
    identifier: "AllocationType",
  }),
);

export type AllocationType = typeof AllocationType.Type;

export const CapacityAllocationMetadataEntry = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Key: optionalKey(Schema_String),
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "CapacityAllocationMetadataEntry" }),
        {
          Key: "key",
          Value: "value",
        },
      ),
    ),
);

export type CapacityAllocationMetadataEntry =
  typeof CapacityAllocationMetadataEntry.Type;

export const ApplyCancellationCharges = /* @__PURE__ */ initializeSchema(() =>
  Literal("commitment-wind-down").annotate({
    identifier: "ApplyCancellationCharges",
  }),
);

export type ApplyCancellationCharges = typeof ApplyCancellationCharges.Type;

export const ModificationReservationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NewCommitmentEndDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          NewStartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          NewCommitmentDuration: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "ModificationReservationUpdate" }),
        {
          NewCommitmentEndDate: "newCommitmentEndDate",
          NewStartDate: "newStartDate",
          NewCommitmentDuration: "newCommitmentDuration",
        },
      ),
    ),
);

export type ModificationReservationUpdate =
  typeof ModificationReservationUpdate.Type;

export const HostnameType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ip-name"), Literal("resource-name")]).annotate({
    identifier: "HostnameType",
  }),
);

export type HostnameType = typeof HostnameType.Type;

export const BlockPublicAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("off"),
    Literal("block-bidirectional"),
    Literal("block-ingress"),
  ]).annotate({ identifier: "BlockPublicAccessMode" }),
);

export type BlockPublicAccessMode = typeof BlockPublicAccessMode.Type;

export const FirewallOnboardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("pending"), Literal("active"), Literal("disabling")]).annotate(
    { identifier: "FirewallOnboardingStatus" },
  ),
);

export type FirewallOnboardingStatus = typeof FirewallOnboardingStatus.Type;

export const FirewallMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("monitor"), Literal("enforce")]).annotate({
    identifier: "FirewallMode",
  }),
);

export type FirewallMode = typeof FirewallMode.Type;

export const MacSystemIntegrityProtectionSettingStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enabled"), Literal("disabled")]).annotate({
      identifier: "MacSystemIntegrityProtectionSettingStatus",
    }),
  );

export type MacSystemIntegrityProtectionSettingStatus =
  typeof MacSystemIntegrityProtectionSettingStatus.Type;

export const FleetLaunchTemplateSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateId: optionalKey(Schema_String),
          LaunchTemplateName: optionalKey(
            Schema_String.check(
              isMinCodePoints(3),
              isMaxCodePoints(128),
              schemaPattern_6,
            ),
          ),
          Version: optionalKey(Schema_String),
        }).annotate({ identifier: "FleetLaunchTemplateSpecification" }),
        {
          LaunchTemplateId: "launchTemplateId",
          LaunchTemplateName: "launchTemplateName",
          Version: "version",
        },
      ),
    ),
  );

export type FleetLaunchTemplateSpecification =
  typeof FleetLaunchTemplateSpecification.Type;

export const InstanceConnectEndpointDnsNames = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DnsName: optionalKey(Schema_String),
          FipsDnsName: optionalKey(Schema_String),
        }).annotate({ identifier: "InstanceConnectEndpointDnsNames" }),
        {
          DnsName: "dnsName",
          FipsDnsName: "fipsDnsName",
        },
      ),
    ),
);

export type InstanceConnectEndpointDnsNames =
  typeof InstanceConnectEndpointDnsNames.Type;

export const ContainerFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("ova").annotate({ identifier: "ContainerFormat" }),
);

export type ContainerFormat = typeof ContainerFormat.Type;

export const ExportEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("citrix"), Literal("vmware"), Literal("microsoft")]).annotate({
    identifier: "ExportEnvironment",
  }),
);

export type ExportEnvironment = typeof ExportEnvironment.Type;

export const IpamPoolSourceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("vpc").annotate({ identifier: "IpamPoolSourceResourceType" }),
);

export type IpamPoolSourceResourceType = typeof IpamPoolSourceResourceType.Type;

export const IpamScopeExternalAuthorityType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("infoblox").annotate({
      identifier: "IpamScopeExternalAuthorityType",
    }),
);

export type IpamScopeExternalAuthorityType =
  typeof IpamScopeExternalAuthorityType.Type;

export const NatGatewayApplianceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("network-firewall-proxy").annotate({
    identifier: "NatGatewayApplianceType",
  }),
);

export type NatGatewayApplianceType = typeof NatGatewayApplianceType.Type;

export const NatGatewayApplianceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("attaching"),
    Literal("attached"),
    Literal("detaching"),
    Literal("detached"),
    Literal("attach-failed"),
    Literal("detach-failed"),
  ]).annotate({ identifier: "NatGatewayApplianceState" }),
);

export type NatGatewayApplianceState = typeof NatGatewayApplianceState.Type;

export const NatGatewayApplianceModifyState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("modifying"),
      Literal("completed"),
      Literal("failed"),
    ]).annotate({ identifier: "NatGatewayApplianceModifyState" }),
);

export type NatGatewayApplianceModifyState =
  typeof NatGatewayApplianceModifyState.Type;

export const IcmpTypeCode = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_Number.check(Schema_isFinite())),
        Type: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "IcmpTypeCode" }),
      {
        Code: "code",
        Type: "type",
      },
    ),
  ),
);

export type IcmpTypeCode = typeof IcmpTypeCode.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        From: optionalKey(Schema_Number.check(Schema_isFinite())),
        To: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "PortRange" }),
      {
        From: "from",
        To: "to",
      },
    ),
  ),
);

export type PortRange = typeof PortRange.Type;

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("allow"), Literal("deny")]).annotate({
    identifier: "RuleAction",
  }),
);

export type RuleAction = typeof RuleAction.Type;

export const FilterPortRange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FromPort: optionalKey(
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
        ToPort: optionalKey(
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
      }).annotate({ identifier: "FilterPortRange" }),
      {
        FromPort: "fromPort",
        ToPort: "toPort",
      },
    ),
  ),
);

export type FilterPortRange = typeof FilterPortRange.Type;

export const NetworkInterfacePermissionStateCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("granted"),
      Literal("revoking"),
      Literal("revoked"),
    ]).annotate({ identifier: "NetworkInterfacePermissionStateCode" }),
  );

export type NetworkInterfacePermissionStateCode =
  typeof NetworkInterfacePermissionStateCode.Type;

export const RouteServerPeerLivenessMode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("bfd"), Literal("bgp-keepalive")]).annotate({
      identifier: "RouteServerPeerLivenessMode",
    }),
);

export type RouteServerPeerLivenessMode =
  typeof RouteServerPeerLivenessMode.Type;

export const RouteServerBgpState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("up"), Literal("down")]).annotate({
    identifier: "RouteServerBgpState",
  }),
);

export type RouteServerBgpState = typeof RouteServerBgpState.Type;

export const RouteServerBfdState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("up"), Literal("down")]).annotate({
    identifier: "RouteServerBfdState",
  }),
);

export type RouteServerBfdState = typeof RouteServerBfdState.Type;

export const RouteOrigin = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreateRouteTable"),
    Literal("CreateRoute"),
    Literal("EnableVgwRoutePropagation"),
    Literal("Advertisement"),
  ]).annotate({ identifier: "RouteOrigin" }),
);

export type RouteOrigin = typeof RouteOrigin.Type;

export const RouteState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("blackhole"),
    Literal("filtered"),
  ]).annotate({ identifier: "RouteState" }),
);

export type RouteState = typeof RouteState.Type;

export const SecondaryNetworkCidrBlockAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("association-failed"),
      Literal("disassociating"),
      Literal("disassociated"),
      Literal("disassociation-failed"),
    ]).annotate({ identifier: "SecondaryNetworkCidrBlockAssociationState" }),
  );

export type SecondaryNetworkCidrBlockAssociationState =
  typeof SecondaryNetworkCidrBlockAssociationState.Type;

export const SecondarySubnetCidrBlockAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("association-failed"),
      Literal("disassociating"),
      Literal("disassociated"),
      Literal("disassociation-failed"),
    ]).annotate({ identifier: "SecondarySubnetCidrBlockAssociationState" }),
  );

export type SecondarySubnetCidrBlockAssociationState =
  typeof SecondarySubnetCidrBlockAssociationState.Type;

export const AutoAcceptSharedAttachmentsValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "AutoAcceptSharedAttachmentsValue",
    }),
  );

export type AutoAcceptSharedAttachmentsValue =
  typeof AutoAcceptSharedAttachmentsValue.Type;

export const DefaultRouteTableAssociationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "DefaultRouteTableAssociationValue",
    }),
  );

export type DefaultRouteTableAssociationValue =
  typeof DefaultRouteTableAssociationValue.Type;

export const DefaultRouteTablePropagationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "DefaultRouteTablePropagationValue",
    }),
  );

export type DefaultRouteTablePropagationValue =
  typeof DefaultRouteTablePropagationValue.Type;

export const VpnEcmpSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "VpnEcmpSupportValue",
  }),
);

export type VpnEcmpSupportValue = typeof VpnEcmpSupportValue.Type;

export const MulticastSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "MulticastSupportValue",
  }),
);

export type MulticastSupportValue = typeof MulticastSupportValue.Type;

export const ProtocolValue = /* @__PURE__ */ initializeSchema(() =>
  Literal("gre").annotate({ identifier: "ProtocolValue" }),
);

export type ProtocolValue = typeof ProtocolValue.Type;

export const Igmpv2SupportValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "Igmpv2SupportValue",
  }),
);

export type Igmpv2SupportValue = typeof Igmpv2SupportValue.Type;

export const StaticSourcesSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enable"), Literal("disable")]).annotate({
    identifier: "StaticSourcesSupportValue",
  }),
);

export type StaticSourcesSupportValue = typeof StaticSourcesSupportValue.Type;

export const AutoAcceptSharedAssociationsValue =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("enable"), Literal("disable")]).annotate({
      identifier: "AutoAcceptSharedAssociationsValue",
    }),
  );

export type AutoAcceptSharedAssociationsValue =
  typeof AutoAcceptSharedAssociationsValue.Type;

export const TransitGatewayPolicyRuleMetaData =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MetaDataKey: optionalKey(Schema_String),
          MetaDataValue: optionalKey(Schema_String),
        }).annotate({ identifier: "TransitGatewayPolicyRuleMetaData" }),
        {
          MetaDataKey: "metaDataKey",
          MetaDataValue: "metaDataValue",
        },
      ),
    ),
  );

export type TransitGatewayPolicyRuleMetaData =
  typeof TransitGatewayPolicyRuleMetaData.Type;

export const VerifiedAccessEndpointProtocol = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("http"), Literal("https"), Literal("tcp")]).annotate({
      identifier: "VerifiedAccessEndpointProtocol",
    }),
);

export type VerifiedAccessEndpointProtocol =
  typeof VerifiedAccessEndpointProtocol.Type;

export const VerifiedAccessEndpointPortRange = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FromPort: optionalKey(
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
          ToPort: optionalKey(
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
        }).annotate({ identifier: "VerifiedAccessEndpointPortRange" }),
        {
          FromPort: "fromPort",
          ToPort: "toPort",
        },
      ),
    ),
);

export type VerifiedAccessEndpointPortRange =
  typeof VerifiedAccessEndpointPortRange.Type;

export const VerifiedAccessEndpointStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("pending"),
      Literal("active"),
      Literal("updating"),
      Literal("deleting"),
      Literal("deleted"),
    ]).annotate({ identifier: "VerifiedAccessEndpointStatusCode" }),
  );

export type VerifiedAccessEndpointStatusCode =
  typeof VerifiedAccessEndpointStatusCode.Type;

export const VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MaxPrefixLength: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({
          identifier:
            "VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter",
        }),
        {
          MaxPrefixLength: "maxPrefixLength",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter =
  typeof VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter.Type;

export const VirtualEdgeNetworkRouteServerPeerLivenessDetection =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("bgp-keepalive"), Literal("bfd")]).annotate({
      identifier: "VirtualEdgeNetworkRouteServerPeerLivenessDetection",
    }),
  );

export type VirtualEdgeNetworkRouteServerPeerLivenessDetection =
  typeof VirtualEdgeNetworkRouteServerPeerLivenessDetection.Type;

export const VirtualEdgeNetworkRouteServerPeerBfdConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
          Multiplier: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({
          identifier: "VirtualEdgeNetworkRouteServerPeerBfdConfiguration",
        }),
        {
          Duration: "duration",
          Multiplier: "multiplier",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkRouteServerPeerBfdConfiguration =
  typeof VirtualEdgeNetworkRouteServerPeerBfdConfiguration.Type;

export const DnsRecordIpType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ipv4"),
    Literal("dualstack"),
    Literal("ipv6"),
    Literal("service-defined"),
  ]).annotate({ identifier: "DnsRecordIpType" }),
);

export type DnsRecordIpType = typeof DnsRecordIpType.Type;

export const ServiceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Interface"),
    Literal("Gateway"),
    Literal("GatewayLoadBalancer"),
  ]).annotate({ identifier: "ServiceType" }),
);

export type ServiceType = typeof ServiceType.Type;

export const TunnelInsideIpVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "TunnelInsideIpVersion",
  }),
);

export type TunnelInsideIpVersion = typeof TunnelInsideIpVersion.Type;

export const VpnTunnelBandwidth = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("standard"), Literal("large")]).annotate({
    identifier: "VpnTunnelBandwidth",
  }),
);

export type VpnTunnelBandwidth = typeof VpnTunnelBandwidth.Type;

export const VpnStaticRouteSource = /* @__PURE__ */ initializeSchema(() =>
  Literal("Static").annotate({ identifier: "VpnStaticRouteSource" }),
);

export type VpnStaticRouteSource = typeof VpnStaticRouteSource.Type;

export const TelemetryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UP"), Literal("DOWN")]).annotate({
    identifier: "TelemetryStatus",
  }),
);

export type TelemetryStatus = typeof TelemetryStatus.Type;

export const DeleteFleetErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("fleetIdDoesNotExist"),
    Literal("fleetIdMalformed"),
    Literal("fleetNotInDeletableState"),
    Literal("unexpectedError"),
  ]).annotate({ identifier: "DeleteFleetErrorCode" }),
);

export type DeleteFleetErrorCode = typeof DeleteFleetErrorCode.Type;

export const LaunchTemplateErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("launchTemplateIdDoesNotExist"),
    Literal("launchTemplateIdMalformed"),
    Literal("launchTemplateNameDoesNotExist"),
    Literal("launchTemplateNameMalformed"),
    Literal("launchTemplateVersionDoesNotExist"),
    Literal("unexpectedError"),
  ]).annotate({ identifier: "LaunchTemplateErrorCode" }),
);

export type LaunchTemplateErrorCode = typeof LaunchTemplateErrorCode.Type;

export const DeleteQueuedReservedInstancesErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("reserved-instances-id-invalid"),
      Literal("reserved-instances-not-in-queued-state"),
      Literal("unexpected-error"),
    ]).annotate({ identifier: "DeleteQueuedReservedInstancesErrorCode" }),
  );

export type DeleteQueuedReservedInstancesErrorCode =
  typeof DeleteQueuedReservedInstancesErrorCode.Type;

export const IpamPoolCidrFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("cidr-not-available"), Literal("limit-exceeded")]).annotate({
    identifier: "IpamPoolCidrFailureCode",
  }),
);

export type IpamPoolCidrFailureCode = typeof IpamPoolCidrFailureCode.Type;

export const VpcEncryptionControlExclusionState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("enabling"),
      Literal("enabled"),
      Literal("disabling"),
      Literal("disabled"),
    ]).annotate({ identifier: "VpcEncryptionControlExclusionState" }),
  );

export type VpcEncryptionControlExclusionState =
  typeof VpcEncryptionControlExclusionState.Type;

export const VCpuCountRangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: Schema_Number.check(Schema_isFinite()),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "VCpuCountRangeRequest" }),
);

export type VCpuCountRangeRequest = typeof VCpuCountRangeRequest.Type;

export const MemoryMiBRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Min: Schema_Number.check(Schema_isFinite()),
    Max: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest = typeof MemoryMiBRequest.Type;

export const CpuManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("intel"),
    Literal("amd"),
    Literal("amazon-web-services"),
    Literal("apple"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer = typeof CpuManufacturer.Type;

export const MemoryGiBPerVCpuRequest = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Max: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
    ),
  ),
);

export type MemoryGiBPerVCpuRequest = typeof MemoryGiBPerVCpuRequest.Type;

export const InstanceGeneration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("current"), Literal("previous")]).annotate({
    identifier: "InstanceGeneration",
  }),
);

export type InstanceGeneration = typeof InstanceGeneration.Type;

export const BareMetal = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal = typeof BareMetal.Type;

export const BurstablePerformance = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance = typeof BurstablePerformance.Type;

export const NetworkInterfaceCountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Min: optionalKey(Schema_Number.check(Schema_isFinite())),
          Max: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
      ),
    ),
);

export type NetworkInterfaceCountRequest =
  typeof NetworkInterfaceCountRequest.Type;

export const LocalStorage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("included"),
    Literal("required"),
    Literal("excluded"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage = typeof LocalStorage.Type;

export const LocalStorageType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("hdd"), Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType = typeof LocalStorageType.Type;

export const TotalLocalStorageGBRequest = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Max: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
    ),
  ),
);

export type TotalLocalStorageGBRequest = typeof TotalLocalStorageGBRequest.Type;

export const BaselineEbsBandwidthMbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Min: optionalKey(Schema_Number.check(Schema_isFinite())),
          Max: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
      ),
    ),
);

export type BaselineEbsBandwidthMbpsRequest =
  typeof BaselineEbsBandwidthMbpsRequest.Type;

export const AcceleratorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("gpu"),
    Literal("fpga"),
    Literal("inference"),
    Literal("media"),
  ]).annotate({ identifier: "AcceleratorType" }),
);

export type AcceleratorType = typeof AcceleratorType.Type;

export const AcceleratorCountRequest = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(Schema_Number.check(Schema_isFinite())),
        Max: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "AcceleratorCountRequest" }),
    ),
  ),
);

export type AcceleratorCountRequest = typeof AcceleratorCountRequest.Type;

export const AcceleratorManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("amazon-web-services"),
    Literal("amd"),
    Literal("nvidia"),
    Literal("xilinx"),
    Literal("habana"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer = typeof AcceleratorManufacturer.Type;

export const AcceleratorName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("a100"),
    Literal("inferentia"),
    Literal("k520"),
    Literal("k80"),
    Literal("m60"),
    Literal("radeon-pro-v520"),
    Literal("t4"),
    Literal("vu9p"),
    Literal("v100"),
    Literal("a10g"),
    Literal("h100"),
    Literal("t4g"),
    Literal("l40s"),
    Literal("l4"),
    Literal("gaudi-hl-205"),
    Literal("inferentia2"),
    Literal("trainium"),
    Literal("trainium2"),
    Literal("u30"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName = typeof AcceleratorName.Type;

export const AcceleratorTotalMemoryMiBRequest =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Min: optionalKey(Schema_Number.check(Schema_isFinite())),
          Max: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
      ),
    ),
  );

export type AcceleratorTotalMemoryMiBRequest =
  typeof AcceleratorTotalMemoryMiBRequest.Type;

export const NetworkBandwidthGbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Min: optionalKey(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
          Max: optionalKey(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        }).annotate({ identifier: "NetworkBandwidthGbpsRequest" }),
      ),
    ),
);

export type NetworkBandwidthGbpsRequest =
  typeof NetworkBandwidthGbpsRequest.Type;

export const ClientVpnConnectionStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("active"),
      Literal("failed-to-terminate"),
      Literal("terminating"),
      Literal("terminated"),
    ]).annotate({ identifier: "ClientVpnConnectionStatusCode" }),
);

export type ClientVpnConnectionStatusCode =
  typeof ClientVpnConnectionStatusCode.Type;

export const AssociatedNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Literal("vpc").annotate({ identifier: "AssociatedNetworkType" }),
);

export type AssociatedNetworkType = typeof AssociatedNetworkType.Type;

export const ClientVpnAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("certificate-authentication"),
      Literal("directory-service-authentication"),
      Literal("federated-authentication"),
    ]).annotate({ identifier: "ClientVpnAuthenticationType" }),
);

export type ClientVpnAuthenticationType =
  typeof ClientVpnAuthenticationType.Type;

export const DirectoryServiceAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DirectoryId: optionalKey(Schema_String),
        }).annotate({ identifier: "DirectoryServiceAuthentication" }),
        {
          DirectoryId: "directoryId",
        },
      ),
    ),
);

export type DirectoryServiceAuthentication =
  typeof DirectoryServiceAuthentication.Type;

export const CertificateAuthentication = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientRootCertificateChain: optionalKey(Schema_String),
      }).annotate({ identifier: "CertificateAuthentication" }),
      {
        ClientRootCertificateChain: "clientRootCertificateChain",
      },
    ),
  ),
);

export type CertificateAuthentication = typeof CertificateAuthentication.Type;

export const FederatedAuthentication = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SamlProviderArn: optionalKey(Schema_String),
        SelfServiceSamlProviderArn: optionalKey(Schema_String),
      }).annotate({ identifier: "FederatedAuthentication" }),
      {
        SamlProviderArn: "samlProviderArn",
        SelfServiceSamlProviderArn: "selfServiceSamlProviderArn",
      },
    ),
  ),
);

export type FederatedAuthentication = typeof FederatedAuthentication.Type;

export const DiskImageVolumeDescription = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Id: optionalKey(Schema_String),
        Size: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "DiskImageVolumeDescription" }),
      {
        Id: "id",
        Size: "size",
      },
    ),
  ),
);

export type DiskImageVolumeDescription = typeof DiskImageVolumeDescription.Type;

export const ElasticGpuStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OK"), Literal("IMPAIRED")]).annotate({
    identifier: "ElasticGpuStatus",
  }),
);

export type ElasticGpuStatus = typeof ElasticGpuStatus.Type;

export const DefaultTargetCapacityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spot"),
    Literal("on-demand"),
    Literal("capacity-block"),
    Literal("reserved-capacity"),
  ]).annotate({ identifier: "DefaultTargetCapacityType" }),
);

export type DefaultTargetCapacityType = typeof DefaultTargetCapacityType.Type;

export const TargetCapacityUnitType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("vcpu"), Literal("memory-mib"), Literal("units")]).annotate({
    identifier: "TargetCapacityUnitType",
  }),
);

export type TargetCapacityUnitType = typeof TargetCapacityUnitType.Type;

export const SpotAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("lowest-price"),
    Literal("diversified"),
    Literal("capacity-optimized"),
    Literal("capacity-optimized-prioritized"),
    Literal("price-capacity-optimized"),
  ]).annotate({ identifier: "SpotAllocationStrategy" }),
);

export type SpotAllocationStrategy = typeof SpotAllocationStrategy.Type;

export const SpotInstanceInterruptionBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("hibernate"),
      Literal("stop"),
      Literal("terminate"),
    ]).annotate({ identifier: "SpotInstanceInterruptionBehavior" }),
  );

export type SpotInstanceInterruptionBehavior =
  typeof SpotInstanceInterruptionBehavior.Type;

export const FleetOnDemandAllocationStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("lowest-price"), Literal("prioritized")]).annotate({
      identifier: "FleetOnDemandAllocationStrategy",
    }),
);

export type FleetOnDemandAllocationStrategy =
  typeof FleetOnDemandAllocationStrategy.Type;

export const ReservedCapacityAllocationStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("prioritized").annotate({
      identifier: "ReservedCapacityAllocationStrategy",
    }),
  );

export type ReservedCapacityAllocationStrategy =
  typeof ReservedCapacityAllocationStrategy.Type;

export const FleetReservationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("on-demand-capacity-reservation"),
    Literal("capacity-block"),
    Literal("interruptible-capacity-reservation"),
  ]).annotate({ identifier: "FleetReservationType" }),
);

export type FleetReservationType = typeof FleetReservationType.Type;

export const DestinationFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("plain-text"), Literal("parquet")]).annotate({
    identifier: "DestinationFileFormat",
  }),
);

export type DestinationFileFormat = typeof DestinationFileFormat.Type;

export const TaggableResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("network-interface"),
    Literal("instance"),
    Literal("auto-scaling-group"),
  ]).annotate({ identifier: "TaggableResourceType" }),
);

export type TaggableResourceType = typeof TaggableResourceType.Type;

export const FpgaImageStateCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("failed"),
    Literal("available"),
    Literal("unavailable"),
  ]).annotate({ identifier: "FpgaImageStateCode" }),
);

export type FpgaImageStateCode = typeof FpgaImageStateCode.Type;

export const InstanceCapacity = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailableCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
        InstanceType: optionalKey(Schema_String),
        TotalCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "InstanceCapacity" }),
      {
        AvailableCapacity: "availableCapacity",
        InstanceType: "instanceType",
        TotalCapacity: "totalCapacity",
      },
    ),
  ),
);

export type InstanceCapacity = typeof InstanceCapacity.Type;

export const AmdSevSnp = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "AmdSevSnp",
  }),
);

export type AmdSevSnp = typeof AmdSevSnp.Type;

export const VolumePlacement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "VolumePlacement" }),
    ),
  ),
);

export type VolumePlacement = typeof VolumePlacement.Type;

export const ImageUsageResourceTypeOption = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          OptionName: optionalKey(Schema_String),
          OptionValues: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }).annotate({ identifier: "ImageUsageResourceTypeOption" }),
        {
          OptionName: "optionName",
          OptionValues: "optionValueSet",
        },
      ),
    ),
);

export type ImageUsageResourceTypeOption =
  typeof ImageUsageResourceTypeOption.Type;

export const InstanceTypeItem = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceType: optionalKey(Schema_String),
      }).annotate({ identifier: "InstanceTypeItem" }),
      {
        InstanceType: "instanceType",
      },
    ),
  ),
);

export type InstanceTypeItem = typeof InstanceTypeItem.Type;

export const InstanceStateName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("running"),
    Literal("shutting-down"),
    Literal("terminated"),
    Literal("stopping"),
    Literal("stopped"),
  ]).annotate({ identifier: "InstanceStateName" }),
);

export type InstanceStateName = typeof InstanceStateName.Type;

export const SummaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ok"),
    Literal("impaired"),
    Literal("insufficient-data"),
    Literal("not-applicable"),
    Literal("initializing"),
  ]).annotate({ identifier: "SummaryStatus" }),
);

export type SummaryStatus = typeof SummaryStatus.Type;

export const ArchitectureType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("i386"),
    Literal("x86_64"),
    Literal("arm64"),
    Literal("x86_64_mac"),
    Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureType" }),
);

export type ArchitectureType = typeof ArchitectureType.Type;

export const SupportedAdditionalProcessorFeature =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("amd-sev-snp"), Literal("nested-virtualization")]).annotate({
      identifier: "SupportedAdditionalProcessorFeature",
    }),
  );

export type SupportedAdditionalProcessorFeature =
  typeof SupportedAdditionalProcessorFeature.Type;

export const EphemeralNvmeSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unsupported"),
    Literal("supported"),
    Literal("required"),
  ]).annotate({ identifier: "EphemeralNvmeSupport" }),
);

export type EphemeralNvmeSupport = typeof EphemeralNvmeSupport.Type;

export const InstanceStorageEncryptionSupport =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("unsupported"), Literal("required")]).annotate({
      identifier: "InstanceStorageEncryptionSupport",
    }),
  );

export type InstanceStorageEncryptionSupport =
  typeof InstanceStorageEncryptionSupport.Type;

export const EbsOptimizedSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unsupported"),
    Literal("supported"),
    Literal("default"),
  ]).annotate({ identifier: "EbsOptimizedSupport" }),
);

export type EbsOptimizedSupport = typeof EbsOptimizedSupport.Type;

export const EbsEncryptionSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unsupported"), Literal("supported")]).annotate({
    identifier: "EbsEncryptionSupport",
  }),
);

export type EbsEncryptionSupport = typeof EbsEncryptionSupport.Type;

export const EbsOptimizedInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        BaselineBandwidthInMbps: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        BaselineThroughputInMBps: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        BaselineIops: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaximumBandwidthInMbps: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaximumThroughputInMBps: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaximumIops: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "EbsOptimizedInfo" }),
      {
        BaselineBandwidthInMbps: "baselineBandwidthInMbps",
        BaselineThroughputInMBps: "baselineThroughputInMBps",
        BaselineIops: "baselineIops",
        MaximumBandwidthInMbps: "maximumBandwidthInMbps",
        MaximumThroughputInMBps: "maximumThroughputInMBps",
        MaximumIops: "maximumIops",
      },
    ),
  ),
);

export type EbsOptimizedInfo = typeof EbsOptimizedInfo.Type;

export const EbsNvmeSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unsupported"),
    Literal("supported"),
    Literal("required"),
  ]).annotate({ identifier: "EbsNvmeSupport" }),
);

export type EbsNvmeSupport = typeof EbsNvmeSupport.Type;

export const AttachmentLimitType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("shared"), Literal("dedicated")]).annotate({
    identifier: "AttachmentLimitType",
  }),
);

export type AttachmentLimitType = typeof AttachmentLimitType.Type;

export const EbsCardInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        BaselineBandwidthInMbps: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        BaselineThroughputInMBps: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        BaselineIops: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaximumBandwidthInMbps: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaximumThroughputInMBps: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        MaximumIops: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "EbsCardInfo" }),
      {
        EbsCardIndex: "ebsCardIndex",
        BaselineBandwidthInMbps: "baselineBandwidthInMbps",
        BaselineThroughputInMBps: "baselineThroughputInMBps",
        BaselineIops: "baselineIops",
        MaximumBandwidthInMbps: "maximumBandwidthInMbps",
        MaximumThroughputInMBps: "maximumThroughputInMBps",
        MaximumIops: "maximumIops",
      },
    ),
  ),
);

export type EbsCardInfo = typeof EbsCardInfo.Type;

export const EnaSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unsupported"),
    Literal("supported"),
    Literal("required"),
  ]).annotate({ identifier: "EnaSupport" }),
);

export type EnaSupport = typeof EnaSupport.Type;

export const EfaInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MaximumEfaInterfaces: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "EfaInfo" }),
      {
        MaximumEfaInterfaces: "maximumEfaInterfaces",
      },
    ),
  ),
);

export type EfaInfo = typeof EfaInfo.Type;

export const BandwidthWeightingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("default"), Literal("vpc-1"), Literal("ebs-1")]).annotate({
    identifier: "BandwidthWeightingType",
  }),
);

export type BandwidthWeightingType = typeof BandwidthWeightingType.Type;

export const FlexibleEnaQueuesSupport = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unsupported"), Literal("supported")]).annotate({
    identifier: "FlexibleEnaQueuesSupport",
  }),
);

export type FlexibleEnaQueuesSupport = typeof FlexibleEnaQueuesSupport.Type;

export const DefaultConnectionTrackingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DefaultTcpEstablishedTimeout: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          DefaultUdpTimeout: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          DefaultUdpStreamTimeout: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "DefaultConnectionTrackingConfiguration" }),
        {
          DefaultTcpEstablishedTimeout: "defaultTcpEstablishedTimeout",
          DefaultUdpTimeout: "defaultUdpTimeout",
          DefaultUdpStreamTimeout: "defaultUdpStreamTimeout",
        },
      ),
    ),
  );

export type DefaultConnectionTrackingConfiguration =
  typeof DefaultConnectionTrackingConfiguration.Type;

export const PlacementGroupStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("cluster"), Literal("partition"), Literal("spread")]).annotate(
    { identifier: "PlacementGroupStrategy" },
  ),
);

export type PlacementGroupStrategy = typeof PlacementGroupStrategy.Type;

export const AnalysisComponent = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Id: optionalKey(Schema_String),
        Arn: optionalKey(Schema_String),
        Name: optionalKey(Schema_String),
      }).annotate({ identifier: "AnalysisComponent" }),
      {
        Id: "id",
        Arn: "arn",
        Name: "name",
      },
    ),
  ),
);

export type AnalysisComponent = typeof AnalysisComponent.Type;

export const AnalysisRouteTableRoute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DestinationCidr: optionalKey(Schema_String),
        DestinationPrefixListId: optionalKey(Schema_String),
        EgressOnlyInternetGatewayId: optionalKey(Schema_String),
        GatewayId: optionalKey(Schema_String),
        InstanceId: optionalKey(Schema_String),
        NatGatewayId: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        Origin: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        VpcPeeringConnectionId: optionalKey(Schema_String),
        State: optionalKey(Schema_String),
        CarrierGatewayId: optionalKey(Schema_String),
        CoreNetworkArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        LocalGatewayId: optionalKey(Schema_String),
      }).annotate({ identifier: "AnalysisRouteTableRoute" }),
      {
        DestinationCidr: "destinationCidr",
        DestinationPrefixListId: "destinationPrefixListId",
        EgressOnlyInternetGatewayId: "egressOnlyInternetGatewayId",
        GatewayId: "gatewayId",
        InstanceId: "instanceId",
        NatGatewayId: "natGatewayId",
        NetworkInterfaceId: "networkInterfaceId",
        Origin: "origin",
        TransitGatewayId: "transitGatewayId",
        VpcPeeringConnectionId: "vpcPeeringConnectionId",
        State: "state",
        CarrierGatewayId: "carrierGatewayId",
        CoreNetworkArn: "coreNetworkArn",
        LocalGatewayId: "localGatewayId",
      },
    ),
  ),
);

export type AnalysisRouteTableRoute = typeof AnalysisRouteTableRoute.Type;

export const TransitGatewayRouteTableRoute = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DestinationCidr: optionalKey(Schema_String),
          State: optionalKey(Schema_String),
          RouteOrigin: optionalKey(Schema_String),
          PrefixListId: optionalKey(Schema_String),
          AttachmentId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceType: optionalKey(Schema_String),
        }).annotate({ identifier: "TransitGatewayRouteTableRoute" }),
        {
          DestinationCidr: "destinationCidr",
          State: "state",
          RouteOrigin: "routeOrigin",
          PrefixListId: "prefixListId",
          AttachmentId: "attachmentId",
          ResourceId: "resourceId",
          ResourceType: "resourceType",
        },
      ),
    ),
);

export type TransitGatewayRouteTableRoute =
  typeof TransitGatewayRouteTableRoute.Type;

export const AnalysisLoadBalancerListener = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LoadBalancerPort: optionalKey(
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
          InstancePort: optionalKey(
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
        }).annotate({ identifier: "AnalysisLoadBalancerListener" }),
        {
          LoadBalancerPort: "loadBalancerPort",
          InstancePort: "instancePort",
        },
      ),
    ),
);

export type AnalysisLoadBalancerListener =
  typeof AnalysisLoadBalancerListener.Type;

export const AttachmentEnaSrdUdpSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EnaSrdUdpEnabled: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "AttachmentEnaSrdUdpSpecification" }),
        {
          EnaSrdUdpEnabled: "enaSrdUdpEnabled",
        },
      ),
    ),
  );

export type AttachmentEnaSrdUdpSpecification =
  typeof AttachmentEnaSrdUdpSpecification.Type;

export const FlexCostAllocationReportingGranularity =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("eni"),
      Literal("ec2"),
      Literal("subnet"),
      Literal("vpc"),
      Literal("account"),
      Literal("peering-id"),
      Literal("cidr"),
    ]).annotate({ identifier: "FlexCostAllocationReportingGranularity" }),
  );

export type FlexCostAllocationReportingGranularity =
  typeof FlexCostAllocationReportingGranularity.Type;

export const FlexCostAllocationCostDimension = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("data-transfer"), Literal("data-processing")]).annotate({
      identifier: "FlexCostAllocationCostDimension",
    }),
);

export type FlexCostAllocationCostDimension =
  typeof FlexCostAllocationCostDimension.Type;

export const RecurringChargeFrequency = /* @__PURE__ */ initializeSchema(() =>
  Literal("Hourly").annotate({ identifier: "RecurringChargeFrequency" }),
);

export type RecurringChargeFrequency = typeof RecurringChargeFrequency.Type;

export const AllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("lowestPrice"),
    Literal("diversified"),
    Literal("capacityOptimized"),
    Literal("capacityOptimizedPrioritized"),
    Literal("priceCapacityOptimized"),
  ]).annotate({ identifier: "AllocationStrategy" }),
);

export type AllocationStrategy = typeof AllocationStrategy.Type;

export const OnDemandAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("lowestPrice"), Literal("prioritized")]).annotate({
    identifier: "OnDemandAllocationStrategy",
  }),
);

export type OnDemandAllocationStrategy = typeof OnDemandAllocationStrategy.Type;

export const ExcessCapacityTerminationPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("noTermination"), Literal("default")]).annotate({
      identifier: "ExcessCapacityTerminationPolicy",
    }),
);

export type ExcessCapacityTerminationPolicy =
  typeof ExcessCapacityTerminationPolicy.Type;

export const IamInstanceProfileSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Arn: optionalKey(Schema_String),
          Name: optionalKey(Schema_String),
        }).annotate({ identifier: "IamInstanceProfileSpecification" }),
        {
          Arn: "arn",
          Name: "name",
        },
      ),
    ),
);

export type IamInstanceProfileSpecification =
  typeof IamInstanceProfileSpecification.Type;

export const RunInstancesMonitoringEnabled = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MetricCategoryIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          Enabled: Schema_Boolean,
        }).annotate({ identifier: "RunInstancesMonitoringEnabled" }),
        {
          MetricCategoryIds: "MetricCategoryId",
          Enabled: "enabled",
        },
      ),
    ),
);

export type RunInstancesMonitoringEnabled =
  typeof RunInstancesMonitoringEnabled.Type;

export const VolumeStatusInfoStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ok"),
    Literal("impaired"),
    Literal("insufficient-data"),
    Literal("warning"),
  ]).annotate({ identifier: "VolumeStatusInfoStatus" }),
);

export type VolumeStatusInfoStatus = typeof VolumeStatusInfoStatus.Type;

export const InitializationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("default"),
    Literal("provisioned-rate"),
    Literal("volume-copy"),
  ]).annotate({ identifier: "InitializationType" }),
);

export type InitializationType = typeof InitializationType.Type;

export const ReplicationDataState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("in-sync"),
    Literal("out-of-sync"),
    Literal("catching-up"),
    Literal("insufficient-data"),
  ]).annotate({ identifier: "ReplicationDataState" }),
);

export type ReplicationDataState = typeof ReplicationDataState.Type;

export const FailoverReadiness = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ready"),
    Literal("not-ready"),
    Literal("insufficient-data"),
  ]).annotate({ identifier: "FailoverReadiness" }),
);

export type FailoverReadiness = typeof FailoverReadiness.Type;

export const DisableFastSnapshotRestoreStateError =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(Schema_String),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "DisableFastSnapshotRestoreStateError" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type DisableFastSnapshotRestoreStateError =
  typeof DisableFastSnapshotRestoreStateError.Type;

export const EnableFastSnapshotRestoreStateError =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(Schema_String),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "EnableFastSnapshotRestoreStateError" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type EnableFastSnapshotRestoreStateError =
  typeof EnableFastSnapshotRestoreStateError.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("reservation-total-capacity-hrs-vcpu"),
    Literal("reservation-total-capacity-hrs-inst"),
    Literal("reservation-max-size-vcpu"),
    Literal("reservation-max-size-inst"),
    Literal("reservation-min-size-vcpu"),
    Literal("reservation-min-size-inst"),
    Literal("reservation-unused-total-capacity-hrs-vcpu"),
    Literal("reservation-unused-total-capacity-hrs-inst"),
    Literal("reservation-unused-total-estimated-cost"),
    Literal("reservation-max-unused-size-vcpu"),
    Literal("reservation-max-unused-size-inst"),
    Literal("reservation-min-unused-size-vcpu"),
    Literal("reservation-min-unused-size-inst"),
    Literal("reservation-max-utilization"),
    Literal("reservation-min-utilization"),
    Literal("reservation-avg-utilization-vcpu"),
    Literal("reservation-avg-utilization-inst"),
    Literal("reservation-total-count"),
    Literal("reservation-total-estimated-cost"),
    Literal("reservation-avg-future-size-vcpu"),
    Literal("reservation-avg-future-size-inst"),
    Literal("reservation-min-future-size-vcpu"),
    Literal("reservation-min-future-size-inst"),
    Literal("reservation-max-future-size-vcpu"),
    Literal("reservation-max-future-size-inst"),
    Literal("reservation-avg-committed-size-vcpu"),
    Literal("reservation-avg-committed-size-inst"),
    Literal("reservation-max-committed-size-vcpu"),
    Literal("reservation-max-committed-size-inst"),
    Literal("reservation-min-committed-size-vcpu"),
    Literal("reservation-min-committed-size-inst"),
    Literal("reserved-total-usage-hrs-vcpu"),
    Literal("reserved-total-usage-hrs-inst"),
    Literal("reserved-total-estimated-cost"),
    Literal("unreserved-total-usage-hrs-vcpu"),
    Literal("unreserved-total-usage-hrs-inst"),
    Literal("unreserved-total-estimated-cost"),
    Literal("spot-total-usage-hrs-vcpu"),
    Literal("spot-total-usage-hrs-inst"),
    Literal("spot-total-estimated-cost"),
    Literal("spot-avg-run-time-before-interruption-inst"),
    Literal("spot-max-run-time-before-interruption-inst"),
    Literal("spot-min-run-time-before-interruption-inst"),
    Literal("spot-total-interruptions-inst"),
    Literal("spot-total-interruptions-vcpu"),
    Literal("spot-total-count-inst"),
    Literal("spot-total-count-vcpu"),
    Literal("spot-interruption-rate-inst"),
    Literal("spot-interruption-rate-vcpu"),
    Literal("capacity-total-requested-vcpu"),
    Literal("capacity-total-fulfilled-vcpu"),
    Literal("spot-capacity-total-requested-vcpu"),
    Literal("spot-capacity-total-fulfilled-vcpu"),
    Literal("capacity-request-fulfillment-rate"),
    Literal("avg-inst-az-count-per-requested-vcpu"),
    Literal("inst-az-fulfillment-rate"),
    Literal("spot-capacity-request-fulfillment-rate"),
    Literal("spot-avg-inst-az-count-per-requested-vcpu"),
    Literal("spot-inst-az-fulfillment-rate"),
  ]).annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const IpamDiscoveryFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("assume-role-failure"),
    Literal("throttling-failure"),
    Literal("unauthorized-failure"),
  ]).annotate({ identifier: "IpamDiscoveryFailureCode" }),
);

export type IpamDiscoveryFailureCode = typeof IpamDiscoveryFailureCode.Type;

export const IpamPublicAddressTag = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Key: optionalKey(Schema_String),
        Value: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamPublicAddressTag" }),
      {
        Key: "key",
        Value: "value",
      },
    ),
  ),
);

export type IpamPublicAddressTag = typeof IpamPublicAddressTag.Type;

export const IpamPrefixListResolverRuleConditionOperation =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("equals"),
      Literal("not-equals"),
      Literal("subnet-of"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleConditionOperation" }),
  );

export type IpamPrefixListResolverRuleConditionOperation =
  typeof IpamPrefixListResolverRuleConditionOperation.Type;

export const InstanceIpv6Address = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv6Address: optionalKey(Schema_String),
        IsPrimaryIpv6: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "InstanceIpv6Address" }),
      {
        Ipv6Address: "ipv6Address",
        IsPrimaryIpv6: "isPrimaryIpv6",
      },
    ),
  ),
);

export type InstanceIpv6Address = typeof InstanceIpv6Address.Type;

export const PrivateIpAddressSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Primary: optionalKey(Schema_Boolean),
          PrivateIpAddress: optionalKey(Schema_String),
        }).annotate({ identifier: "PrivateIpAddressSpecification" }),
        {
          Primary: "primary",
          PrivateIpAddress: "privateIpAddress",
        },
      ),
    ),
);

export type PrivateIpAddressSpecification =
  typeof PrivateIpAddressSpecification.Type;

export const Ipv4PrefixSpecificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv4Prefix: optionalKey(Schema_String),
        }).annotate({ identifier: "Ipv4PrefixSpecificationResponse" }),
        {
          Ipv4Prefix: "ipv4Prefix",
        },
      ),
    ),
);

export type Ipv4PrefixSpecificationResponse =
  typeof Ipv4PrefixSpecificationResponse.Type;

export const Ipv6PrefixSpecificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6Prefix: optionalKey(Schema_String),
        }).annotate({ identifier: "Ipv6PrefixSpecificationResponse" }),
        {
          Ipv6Prefix: "ipv6Prefix",
        },
      ),
    ),
);

export type Ipv6PrefixSpecificationResponse =
  typeof Ipv6PrefixSpecificationResponse.Type;

export const ConnectionTrackingSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TcpEstablishedTimeout: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          UdpTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
          UdpStreamTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "ConnectionTrackingSpecification" }),
        {
          TcpEstablishedTimeout: "tcpEstablishedTimeout",
          UdpTimeout: "udpTimeout",
          UdpStreamTimeout: "udpStreamTimeout",
        },
      ),
    ),
);

export type ConnectionTrackingSpecification =
  typeof ConnectionTrackingSpecification.Type;

export const MarketType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spot"),
    Literal("capacity-block"),
    Literal("interruptible-capacity-reservation"),
    Literal("on-demand"),
  ]).annotate({ identifier: "MarketType" }),
);

export type MarketType = typeof MarketType.Type;

export const AmdSevSnpSpecification = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled")]).annotate({
    identifier: "AmdSevSnpSpecification",
  }),
);

export type AmdSevSnpSpecification = typeof AmdSevSnpSpecification.Type;

export const CapacityReservationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("capacity-reservations-only"),
      Literal("open"),
      Literal("none"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference =
  typeof CapacityReservationPreference.Type;

export const CapacityReservationTargetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationId: optionalKey(Schema_String),
          CapacityReservationResourceGroupArn: optionalKey(Schema_String),
        }).annotate({ identifier: "CapacityReservationTargetResponse" }),
        {
          CapacityReservationId: "capacityReservationId",
          CapacityReservationResourceGroupArn:
            "capacityReservationResourceGroupArn",
        },
      ),
    ),
  );

export type CapacityReservationTargetResponse =
  typeof CapacityReservationTargetResponse.Type;

export const LaunchTemplateInstanceMetadataOptionsState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("pending"), Literal("applied")]).annotate({
      identifier: "LaunchTemplateInstanceMetadataOptionsState",
    }),
  );

export type LaunchTemplateInstanceMetadataOptionsState =
  typeof LaunchTemplateInstanceMetadataOptionsState.Type;

export const LaunchTemplateHttpTokensState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("optional"), Literal("required")]).annotate({
      identifier: "LaunchTemplateHttpTokensState",
    }),
);

export type LaunchTemplateHttpTokensState =
  typeof LaunchTemplateHttpTokensState.Type;

export const LaunchTemplateInstanceMetadataEndpointState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "LaunchTemplateInstanceMetadataEndpointState",
    }),
  );

export type LaunchTemplateInstanceMetadataEndpointState =
  typeof LaunchTemplateInstanceMetadataEndpointState.Type;

export const LaunchTemplateInstanceMetadataProtocolIpv6 =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "LaunchTemplateInstanceMetadataProtocolIpv6",
    }),
  );

export type LaunchTemplateInstanceMetadataProtocolIpv6 =
  typeof LaunchTemplateInstanceMetadataProtocolIpv6.Type;

export const LaunchTemplateInstanceMetadataTagsState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("disabled"), Literal("enabled")]).annotate({
      identifier: "LaunchTemplateInstanceMetadataTagsState",
    }),
  );

export type LaunchTemplateInstanceMetadataTagsState =
  typeof LaunchTemplateInstanceMetadataTagsState.Type;

export const VCpuCountRange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(Schema_Number.check(Schema_isFinite())),
        Max: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "VCpuCountRange" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type VCpuCountRange = typeof VCpuCountRange.Type;

export const MemoryMiB = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(Schema_Number.check(Schema_isFinite())),
        Max: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "MemoryMiB" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type MemoryMiB = typeof MemoryMiB.Type;

export const MemoryGiBPerVCpu = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Max: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "MemoryGiBPerVCpu" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type MemoryGiBPerVCpu = typeof MemoryGiBPerVCpu.Type;

export const NetworkInterfaceCount = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(Schema_Number.check(Schema_isFinite())),
        Max: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "NetworkInterfaceCount" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type NetworkInterfaceCount = typeof NetworkInterfaceCount.Type;

export const TotalLocalStorageGB = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Max: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "TotalLocalStorageGB" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type TotalLocalStorageGB = typeof TotalLocalStorageGB.Type;

export const BaselineEbsBandwidthMbps = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(Schema_Number.check(Schema_isFinite())),
        Max: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "BaselineEbsBandwidthMbps" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type BaselineEbsBandwidthMbps = typeof BaselineEbsBandwidthMbps.Type;

export const AcceleratorCount = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(Schema_Number.check(Schema_isFinite())),
        Max: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "AcceleratorCount" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type AcceleratorCount = typeof AcceleratorCount.Type;

export const AcceleratorTotalMemoryMiB = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(Schema_Number.check(Schema_isFinite())),
        Max: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "AcceleratorTotalMemoryMiB" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type AcceleratorTotalMemoryMiB = typeof AcceleratorTotalMemoryMiB.Type;

export const NetworkBandwidthGbps = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Min: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Max: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "NetworkBandwidthGbps" }),
      {
        Min: "min",
        Max: "max",
      },
    ),
  ),
);

export type NetworkBandwidthGbps = typeof NetworkBandwidthGbps.Type;

export const LaunchTemplateAutoRecoveryState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("default"), Literal("disabled")]).annotate({
      identifier: "LaunchTemplateAutoRecoveryState",
    }),
);

export type LaunchTemplateAutoRecoveryState =
  typeof LaunchTemplateAutoRecoveryState.Type;

export const SecondaryInterfacePrivateIpAddressSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PrivateIpAddress: optionalKey(Schema_String),
        }).annotate({
          identifier: "SecondaryInterfacePrivateIpAddressSpecification",
        }),
        {
          PrivateIpAddress: "privateIpAddress",
        },
      ),
    ),
  );

export type SecondaryInterfacePrivateIpAddressSpecification =
  typeof SecondaryInterfacePrivateIpAddressSpecification.Type;

export const LaunchTemplateSecondaryInterfaceIpv6Address =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6Address: optionalKey(Schema_String),
        }).annotate({
          identifier: "LaunchTemplateSecondaryInterfaceIpv6Address",
        }),
        {
          Ipv6Address: "ipv6Address",
        },
      ),
    ),
  );

export type LaunchTemplateSecondaryInterfaceIpv6Address =
  typeof LaunchTemplateSecondaryInterfaceIpv6Address.Type;

export const RouteServerRouteInstallationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("installed"), Literal("rejected")]).annotate({
      identifier: "RouteServerRouteInstallationStatus",
    }),
  );

export type RouteServerRouteInstallationStatus =
  typeof RouteServerRouteInstallationStatus.Type;

export const UnsuccessfulInstanceCreditSpecificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("InvalidInstanceID.Malformed"),
      Literal("InvalidInstanceID.NotFound"),
      Literal("IncorrectInstanceState"),
      Literal("InstanceCreditSpecification.NotSupported"),
    ]).annotate({
      identifier: "UnsuccessfulInstanceCreditSpecificationErrorCode",
    }),
  );

export type UnsuccessfulInstanceCreditSpecificationErrorCode =
  typeof UnsuccessfulInstanceCreditSpecificationErrorCode.Type;

export const MonitoringState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("disabled"),
    Literal("disabling"),
    Literal("enabled"),
    Literal("pending"),
  ]).annotate({ identifier: "MonitoringState" }),
);

export type MonitoringState = typeof MonitoringState.Type;

export const InstanceNetworkInterfaceAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CarrierIp: optionalKey(Schema_String),
          CustomerOwnedIp: optionalKey(Schema_String),
          IpOwnerId: optionalKey(Schema_String),
          PublicDnsName: optionalKey(Schema_String),
          PublicIp: optionalKey(Schema_String),
        }).annotate({ identifier: "InstanceNetworkInterfaceAssociation" }),
        {
          CarrierIp: "carrierIp",
          CustomerOwnedIp: "customerOwnedIp",
          IpOwnerId: "ipOwnerId",
          PublicDnsName: "publicDnsName",
          PublicIp: "publicIp",
        },
      ),
    ),
  );

export type InstanceNetworkInterfaceAssociation =
  typeof InstanceNetworkInterfaceAssociation.Type;

export const InstanceIpv4Prefix = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv4Prefix: optionalKey(Schema_String),
      }).annotate({ identifier: "InstanceIpv4Prefix" }),
      {
        Ipv4Prefix: "ipv4Prefix",
      },
    ),
  ),
);

export type InstanceIpv4Prefix = typeof InstanceIpv4Prefix.Type;

export const InstanceIpv6Prefix = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ipv6Prefix: optionalKey(Schema_String),
      }).annotate({ identifier: "InstanceIpv6Prefix" }),
      {
        Ipv6Prefix: "ipv6Prefix",
      },
    ),
  ),
);

export type InstanceIpv6Prefix = typeof InstanceIpv6Prefix.Type;

export const ConnectionTrackingSpecificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TcpEstablishedTimeout: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          UdpStreamTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
          UdpTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "ConnectionTrackingSpecificationResponse" }),
        {
          TcpEstablishedTimeout: "tcpEstablishedTimeout",
          UdpStreamTimeout: "udpStreamTimeout",
          UdpTimeout: "udpTimeout",
        },
      ),
    ),
  );

export type ConnectionTrackingSpecificationResponse =
  typeof ConnectionTrackingSpecificationResponse.Type;

export const InstanceSecondaryInterfacePrivateIpAddress =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PrivateIpAddress: optionalKey(Schema_String),
        }).annotate({
          identifier: "InstanceSecondaryInterfacePrivateIpAddress",
        }),
        {
          PrivateIpAddress: "privateIpAddress",
        },
      ),
    ),
  );

export type InstanceSecondaryInterfacePrivateIpAddress =
  typeof InstanceSecondaryInterfacePrivateIpAddress.Type;

export const InstanceSecondaryInterfaceIpv6Address =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6Address: optionalKey(Schema_String),
        }).annotate({ identifier: "InstanceSecondaryInterfaceIpv6Address" }),
        {
          Ipv6Address: "ipv6Address",
        },
      ),
    ),
  );

export type InstanceSecondaryInterfaceIpv6Address =
  typeof InstanceSecondaryInterfaceIpv6Address.Type;

export const PlacementResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupName: optionalKey(Schema_String),
      }).annotate({ identifier: "PlacementResponse" }),
      {
        GroupName: "groupName",
      },
    ),
  ),
);

export type PlacementResponse = typeof PlacementResponse.Type;

export const ResourceStatement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Resources: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        ResourceTypes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
      }).annotate({ identifier: "ResourceStatement" }),
      {
        Resources: "resourceSet",
        ResourceTypes: "resourceTypeSet",
      },
    ),
  ),
);

export type ResourceStatement = typeof ResourceStatement.Type;

export const EncryptionStateValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabling"),
    Literal("enabled"),
    Literal("disabling"),
    Literal("disabled"),
  ]).annotate({ identifier: "EncryptionStateValue" }),
);

export type EncryptionStateValue = typeof EncryptionStateValue.Type;

export const BgpStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("up"), Literal("down")]).annotate({ identifier: "BgpStatus" }),
);

export type BgpStatus = typeof BgpStatus.Type;

export const Phase1EncryptionAlgorithmsListValue =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "Phase1EncryptionAlgorithmsListValue" }),
        {
          Value: "value",
        },
      ),
    ),
  );

export type Phase1EncryptionAlgorithmsListValue =
  typeof Phase1EncryptionAlgorithmsListValue.Type;

export const Phase2EncryptionAlgorithmsListValue =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "Phase2EncryptionAlgorithmsListValue" }),
        {
          Value: "value",
        },
      ),
    ),
  );

export type Phase2EncryptionAlgorithmsListValue =
  typeof Phase2EncryptionAlgorithmsListValue.Type;

export const Phase1IntegrityAlgorithmsListValue =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "Phase1IntegrityAlgorithmsListValue" }),
        {
          Value: "value",
        },
      ),
    ),
  );

export type Phase1IntegrityAlgorithmsListValue =
  typeof Phase1IntegrityAlgorithmsListValue.Type;

export const Phase2IntegrityAlgorithmsListValue =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "Phase2IntegrityAlgorithmsListValue" }),
        {
          Value: "value",
        },
      ),
    ),
  );

export type Phase2IntegrityAlgorithmsListValue =
  typeof Phase2IntegrityAlgorithmsListValue.Type;

export const Phase1DHGroupNumbersListValue = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Value: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "Phase1DHGroupNumbersListValue" }),
        {
          Value: "value",
        },
      ),
    ),
);

export type Phase1DHGroupNumbersListValue =
  typeof Phase1DHGroupNumbersListValue.Type;

export const Phase2DHGroupNumbersListValue = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Value: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "Phase2DHGroupNumbersListValue" }),
        {
          Value: "value",
        },
      ),
    ),
);

export type Phase2DHGroupNumbersListValue =
  typeof Phase2DHGroupNumbersListValue.Type;

export const IKEVersionsListValue = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Value: optionalKey(Schema_String),
      }).annotate({ identifier: "IKEVersionsListValue" }),
      {
        Value: "value",
      },
    ),
  ),
);

export type IKEVersionsListValue = typeof IKEVersionsListValue.Type;

export const ApplicationStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ok"),
    Literal("impaired"),
    Literal("initializing"),
    Literal("insufficient-data"),
    Literal("not-applicable"),
    Literal("suppressed"),
  ]).annotate({ identifier: "ApplicationStatusEnum" }),
);

export type ApplicationStatusEnum = typeof ApplicationStatusEnum.Type;

export const ClientVpnEndpointAttributeStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("applying"), Literal("applied")]).annotate({
      identifier: "ClientVpnEndpointAttributeStatusCode",
    }),
  );

export type ClientVpnEndpointAttributeStatusCode =
  typeof ClientVpnEndpointAttributeStatusCode.Type;

export const ClientVpnDeviceTrustProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("crowdstrike"),
      Literal("jamf"),
      Literal("jumpcloud"),
    ]).annotate({ identifier: "ClientVpnDeviceTrustProviderType" }),
  );

export type ClientVpnDeviceTrustProviderType =
  typeof ClientVpnDeviceTrustProviderType.Type;

export const FleetCapacityReservationUsageStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("use-capacity-reservations-first").annotate({
      identifier: "FleetCapacityReservationUsageStrategy",
    }),
  );

export type FleetCapacityReservationUsageStrategy =
  typeof FleetCapacityReservationUsageStrategy.Type;

export const ReservedCapacityFallbackMarketType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("on-demand").annotate({
      identifier: "ReservedCapacityFallbackMarketType",
    }),
  );

export type ReservedCapacityFallbackMarketType =
  typeof ReservedCapacityFallbackMarketType.Type;

export const StatusName = /* @__PURE__ */ initializeSchema(() =>
  Literal("reachability").annotate({ identifier: "StatusName" }),
);

export type StatusName = typeof StatusName.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("passed"),
    Literal("failed"),
    Literal("insufficient-data"),
    Literal("initializing"),
  ]).annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const DiskType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("hdd"), Literal("ssd")]).annotate({ identifier: "DiskType" }),
);

export type DiskType = typeof DiskType.Type;

export const NetworkCardInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("interface"),
    Literal("efa"),
    Literal("efa-only"),
    Literal("secondary"),
  ]).annotate({ identifier: "NetworkCardInterfaceType" }),
);

export type NetworkCardInterfaceType = typeof NetworkCardInterfaceType.Type;

export const GpuDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SizeInMiB: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "GpuDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type GpuDeviceMemoryInfo = typeof GpuDeviceMemoryInfo.Type;

export const FpgaDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SizeInMiB: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "FpgaDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type FpgaDeviceMemoryInfo = typeof FpgaDeviceMemoryInfo.Type;

export const InferenceDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SizeInMiB: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "InferenceDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type InferenceDeviceMemoryInfo = typeof InferenceDeviceMemoryInfo.Type;

export const MediaDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SizeInMiB: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "MediaDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type MediaDeviceMemoryInfo = typeof MediaDeviceMemoryInfo.Type;

export const NeuronDeviceCoreInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        Version: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "NeuronDeviceCoreInfo" }),
      {
        Count: "count",
        Version: "version",
      },
    ),
  ),
);

export type NeuronDeviceCoreInfo = typeof NeuronDeviceCoreInfo.Type;

export const NeuronDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SizeInMiB: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "NeuronDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type NeuronDeviceMemoryInfo = typeof NeuronDeviceMemoryInfo.Type;

export const RuleOption = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Keyword: optionalKey(Schema_String),
        Settings: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
      }).annotate({ identifier: "RuleOption" }),
      {
        Keyword: "keyword",
        Settings: "settingSet",
      },
    ),
  ),
);

export type RuleOption = typeof RuleOption.Type;

export const RuleGroupTypePair = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RuleGroupArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        RuleGroupType: optionalKey(Schema_String),
      }).annotate({ identifier: "RuleGroupTypePair" }),
      {
        RuleGroupArn: "ruleGroupArn",
        RuleGroupType: "ruleGroupType",
      },
    ),
  ),
);

export type RuleGroupTypePair = typeof RuleGroupTypePair.Type;

export const FlexCostAllocationCidrMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CidrRange: Schema_String.check(isMinLength(1), isMaxCodePoints(43)),
      CidrLabel: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "FlexCostAllocationCidrMapping" }),
);

export type FlexCostAllocationCidrMapping =
  typeof FlexCostAllocationCidrMapping.Type;

export const SpotFleetMonitoring = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Enabled: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "SpotFleetMonitoring" }),
      {
        Enabled: "enabled",
      },
    ),
  ),
);

export type SpotFleetMonitoring = typeof SpotFleetMonitoring.Type;

export const Ipv4PrefixSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv4Prefix: optionalKey(Schema_String),
        }).annotate({ identifier: "Ipv4PrefixSpecificationRequest" }),
      ),
    ),
);

export type Ipv4PrefixSpecificationRequest =
  typeof Ipv4PrefixSpecificationRequest.Type;

export const Ipv6PrefixSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv6Prefix: optionalKey(Schema_String),
        }).annotate({ identifier: "Ipv6PrefixSpecificationRequest" }),
      ),
    ),
);

export type Ipv6PrefixSpecificationRequest =
  typeof Ipv6PrefixSpecificationRequest.Type;

export const ConnectionTrackingSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TcpEstablishedTimeout: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          UdpStreamTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
          UdpTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "ConnectionTrackingSpecificationRequest" }),
      ),
    ),
  );

export type ConnectionTrackingSpecificationRequest =
  typeof ConnectionTrackingSpecificationRequest.Type;

export const VolumeStatusName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("io-enabled"),
    Literal("io-performance"),
    Literal("initialization-state"),
  ]).annotate({ identifier: "VolumeStatusName" }),
);

export type VolumeStatusName = typeof VolumeStatusName.Type;

export const LaunchTemplateEnaSrdUdpSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EnaSrdUdpEnabled: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "LaunchTemplateEnaSrdUdpSpecification" }),
        {
          EnaSrdUdpEnabled: "enaSrdUdpEnabled",
        },
      ),
    ),
  );

export type LaunchTemplateEnaSrdUdpSpecification =
  typeof LaunchTemplateEnaSrdUdpSpecification.Type;

export const CloudWatchLogOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LogEnabled: optionalKey(Schema_Boolean),
        LogGroupArn: optionalKey(Schema_String),
        LogOutputFormat: optionalKey(Schema_String),
        BgpLogEnabled: optionalKey(Schema_Boolean),
        BgpLogGroupArn: optionalKey(Schema_String),
        BgpLogOutputFormat: optionalKey(Schema_String),
      }).annotate({ identifier: "CloudWatchLogOptions" }),
      {
        LogEnabled: "logEnabled",
        LogGroupArn: "logGroupArn",
        LogOutputFormat: "logOutputFormat",
        BgpLogEnabled: "bgpLogEnabled",
        BgpLogGroupArn: "bgpLogGroupArn",
        BgpLogOutputFormat: "bgpLogOutputFormat",
      },
    ),
  ),
);

export type CloudWatchLogOptions = typeof CloudWatchLogOptions.Type;

export const AdditionalKeyExchangeMethodsListValue =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Value: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "AdditionalKeyExchangeMethodsListValue" }),
        {
          Value: "value",
        },
      ),
    ),
  );

export type AdditionalKeyExchangeMethodsListValue =
  typeof AdditionalKeyExchangeMethodsListValue.Type;

export const AdditionalKeyExchangeRequirement =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("required"), Literal("optional")]).annotate({
      identifier: "AdditionalKeyExchangeRequirement",
    }),
  );

export type AdditionalKeyExchangeRequirement =
  typeof AdditionalKeyExchangeRequirement.Type;

export const ApplicationStatusCheckEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("passed"),
    Literal("failed"),
    Literal("initializing"),
    Literal("insufficient-data"),
    Literal("not-applicable"),
  ]).annotate({ identifier: "ApplicationStatusCheckEnum" }),
);

export type ApplicationStatusCheckEnum = typeof ApplicationStatusCheckEnum.Type;

export const ApplicationStatusReason = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_String),
        StatusCode: optionalKey(Schema_Number.check(Schema_isFinite())),
        Protocol: optionalKey(Schema_String),
      }).annotate({ identifier: "ApplicationStatusReason" }),
      {
        Code: "code",
        StatusCode: "statusCode",
        Protocol: "protocol",
      },
    ),
  ),
);

export type ApplicationStatusReason = typeof ApplicationStatusReason.Type;

export const PerformanceFactorReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceFamily: optionalKey(Schema_String),
        }).annotate({ identifier: "PerformanceFactorReferenceRequest" }),
      ),
    ),
  );

export type PerformanceFactorReferenceRequest =
  typeof PerformanceFactorReferenceRequest.Type;

export const FleetReplacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("launch"), Literal("launch-before-terminate")]).annotate({
    identifier: "FleetReplacementStrategy",
  }),
);

export type FleetReplacementStrategy = typeof FleetReplacementStrategy.Type;

export const ReplacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("launch"), Literal("launch-before-terminate")]).annotate({
    identifier: "ReplacementStrategy",
  }),
);

export type ReplacementStrategy = typeof ReplacementStrategy.Type;

export const ClassicLoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Name: optionalKey(Schema_String),
      }).annotate({ identifier: "ClassicLoadBalancer" }),
      {
        Name: "name",
      },
    ),
  ),
);

export type ClassicLoadBalancer = typeof ClassicLoadBalancer.Type;

export const TargetGroup = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Arn: optionalKey(Schema_String),
      }).annotate({ identifier: "TargetGroup" }),
      {
        Arn: "arn",
      },
    ),
  ),
);

export type TargetGroup = typeof TargetGroup.Type;

export const EnaSrdUdpSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EnaSrdUdpEnabled: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "EnaSrdUdpSpecificationRequest" }),
      ),
    ),
);

export type EnaSrdUdpSpecificationRequest =
  typeof EnaSrdUdpSpecificationRequest.Type;

export const VerifiedAccessLogDeliveryStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("success"), Literal("failed")]).annotate({
      identifier: "VerifiedAccessLogDeliveryStatusCode",
    }),
  );

export type VerifiedAccessLogDeliveryStatusCode =
  typeof VerifiedAccessLogDeliveryStatusCode.Type;

export const PerformanceFactorReference = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceFamily: optionalKey(Schema_String),
      }).annotate({ identifier: "PerformanceFactorReference" }),
      {
        InstanceFamily: "instanceFamily",
      },
    ),
  ),
);

export type PerformanceFactorReference = typeof PerformanceFactorReference.Type;

export const InstanceAttachmentEnaSrdUdpSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EnaSrdUdpEnabled: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "InstanceAttachmentEnaSrdUdpSpecification" }),
        {
          EnaSrdUdpEnabled: "enaSrdUdpEnabled",
        },
      ),
    ),
  );

export type InstanceAttachmentEnaSrdUdpSpecification =
  typeof InstanceAttachmentEnaSrdUdpSpecification.Type;

export const SecurityGroupVpcAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          GroupId: optionalKey(Schema_String),
          VpcId: optionalKey(Schema_String),
          VpcOwnerId: optionalKey(Schema_String),
          State: optionalKey(SecurityGroupVpcAssociationState),
          StateReason: optionalKey(Schema_String),
          GroupOwnerId: optionalKey(Schema_String),
        }).annotate({ identifier: "SecurityGroupVpcAssociation" }),
        {
          GroupId: "groupId",
          VpcId: "vpcId",
          VpcOwnerId: "vpcOwnerId",
          State: "state",
          StateReason: "stateReason",
          GroupOwnerId: "groupOwnerId",
        },
      ),
    ),
);

export type SecurityGroupVpcAssociation =
  typeof SecurityGroupVpcAssociation.Type;

export const VolumeAttachment = /* @__PURE__ */ initializeSchema(() =>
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
      }).annotate({ identifier: "VolumeAttachment" }),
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

export type VolumeAttachment = typeof VolumeAttachment.Type;

export const CoipPool = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PoolId: optionalKey(Schema_String),
        PoolCidrs: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        LocalGatewayRouteTableId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        PoolArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
      }).annotate({ identifier: "CoipPool" }),
      {
        PoolId: "poolId",
        PoolCidrs: "poolCidrSet",
        LocalGatewayRouteTableId: "localGatewayRouteTableId",
        Tags: "tagSet",
        PoolArn: "poolArn",
      },
    ),
  ),
);

export type CoipPool = typeof CoipPool.Type;

export const CustomerGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CertificateArn: optionalKey(Schema_String),
        DeviceName: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        BgpAsnExtended: optionalKey(Schema_String),
        CustomerGatewayId: optionalKey(Schema_String),
        State: optionalKey(Schema_String),
        Type: optionalKey(Schema_String),
        IpAddress: optionalKey(Schema_String),
        BgpAsn: optionalKey(Schema_String),
      }).annotate({ identifier: "CustomerGateway" }),
      {
        CertificateArn: "certificateArn",
        DeviceName: "deviceName",
        Tags: "tagSet",
        BgpAsnExtended: "bgpAsnExtended",
        CustomerGatewayId: "customerGatewayId",
        State: "state",
        Type: "type",
        IpAddress: "ipAddress",
        BgpAsn: "bgpAsn",
      },
    ),
  ),
);

export type CustomerGateway = typeof CustomerGateway.Type;

export const LocalGatewayRouteTableVirtualInterfaceGroupAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationId:
            optionalKey(Schema_String),
          LocalGatewayVirtualInterfaceGroupId: optionalKey(Schema_String),
          LocalGatewayId: optionalKey(Schema_String),
          LocalGatewayRouteTableId: optionalKey(Schema_String),
          LocalGatewayRouteTableArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          OwnerId: optionalKey(Schema_String),
          State: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({
          identifier: "LocalGatewayRouteTableVirtualInterfaceGroupAssociation",
        }),
        {
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationId:
            "localGatewayRouteTableVirtualInterfaceGroupAssociationId",
          LocalGatewayVirtualInterfaceGroupId:
            "localGatewayVirtualInterfaceGroupId",
          LocalGatewayId: "localGatewayId",
          LocalGatewayRouteTableId: "localGatewayRouteTableId",
          LocalGatewayRouteTableArn: "localGatewayRouteTableArn",
          OwnerId: "ownerId",
          State: "state",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type LocalGatewayRouteTableVirtualInterfaceGroupAssociation =
  typeof LocalGatewayRouteTableVirtualInterfaceGroupAssociation.Type;

export const LocalGatewayRouteTableVpcAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayRouteTableVpcAssociationId: optionalKey(Schema_String),
          LocalGatewayRouteTableId: optionalKey(Schema_String),
          LocalGatewayRouteTableArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          LocalGatewayId: optionalKey(Schema_String),
          VpcId: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          State: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "LocalGatewayRouteTableVpcAssociation" }),
        {
          LocalGatewayRouteTableVpcAssociationId:
            "localGatewayRouteTableVpcAssociationId",
          LocalGatewayRouteTableId: "localGatewayRouteTableId",
          LocalGatewayRouteTableArn: "localGatewayRouteTableArn",
          LocalGatewayId: "localGatewayId",
          VpcId: "vpcId",
          OwnerId: "ownerId",
          State: "state",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type LocalGatewayRouteTableVpcAssociation =
  typeof LocalGatewayRouteTableVpcAssociation.Type;

export const MetricCategory = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MetricCategoryId: optionalKey(Schema_String),
        Metrics: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "MetricCategory" }),
      {
        MetricCategoryId: "metricCategoryId",
        Metrics: "metricSet",
        Tags: "tagSet",
      },
    ),
  ),
);

export type MetricCategory = typeof MetricCategory.Type;

export const NetworkInsightsAccessScope = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkInsightsAccessScopeId: optionalKey(Schema_String),
        NetworkInsightsAccessScopeArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        CreatedDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        UpdatedDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "NetworkInsightsAccessScope" }),
      {
        NetworkInsightsAccessScopeId: "networkInsightsAccessScopeId",
        NetworkInsightsAccessScopeArn: "networkInsightsAccessScopeArn",
        CreatedDate: "createdDate",
        UpdatedDate: "updatedDate",
        Tags: "tagSet",
      },
    ),
  ),
);

export type NetworkInsightsAccessScope = typeof NetworkInsightsAccessScope.Type;

export const TrafficMirrorSession = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TrafficMirrorSessionId: optionalKey(Schema_String),
        TrafficMirrorTargetId: optionalKey(Schema_String),
        TrafficMirrorFilterId: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        PacketLength: optionalKey(Schema_Number.check(Schema_isFinite())),
        SessionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        VirtualNetworkId: optionalKey(Schema_Number.check(Schema_isFinite())),
        Description: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TrafficMirrorSession" }),
      {
        TrafficMirrorSessionId: "trafficMirrorSessionId",
        TrafficMirrorTargetId: "trafficMirrorTargetId",
        TrafficMirrorFilterId: "trafficMirrorFilterId",
        NetworkInterfaceId: "networkInterfaceId",
        OwnerId: "ownerId",
        PacketLength: "packetLength",
        SessionNumber: "sessionNumber",
        VirtualNetworkId: "virtualNetworkId",
        Description: "description",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TrafficMirrorSession = typeof TrafficMirrorSession.Type;

export const VpnConcentrator = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpnConcentratorId: optionalKey(Schema_String),
        State: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        TransitGatewayAttachmentId: optionalKey(Schema_String),
        Type: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "VpnConcentrator" }),
      {
        VpnConcentratorId: "vpnConcentratorId",
        State: "state",
        TransitGatewayId: "transitGatewayId",
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
        Type: "type",
        Tags: "tagSet",
      },
    ),
  ),
);

export type VpnConcentrator = typeof VpnConcentrator.Type;

export const LocalGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LocalGatewayId: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        State: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "LocalGateway" }),
      {
        LocalGatewayId: "localGatewayId",
        OutpostArn: "outpostArn",
        OwnerId: "ownerId",
        State: "state",
        Tags: "tagSet",
      },
    ),
  ),
);

export type LocalGateway = typeof LocalGateway.Type;

export const OutpostLag = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OutpostArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        State: optionalKey(Schema_String),
        OutpostLagId: optionalKey(Schema_String),
        LocalGatewayVirtualInterfaceIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        ServiceLinkVirtualInterfaceIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "OutpostLag" }),
      {
        OutpostArn: "outpostArn",
        OwnerId: "ownerId",
        State: "state",
        OutpostLagId: "outpostLagId",
        LocalGatewayVirtualInterfaceIds: "localGatewayVirtualInterfaceIdSet",
        ServiceLinkVirtualInterfaceIds: "serviceLinkVirtualInterfaceIdSet",
        Tags: "tagSet",
      },
    ),
  ),
);

export type OutpostLag = typeof OutpostLag.Type;

export const VpcClassicLink = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClassicLinkEnabled: optionalKey(Schema_Boolean),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcId: optionalKey(Schema_String),
      }).annotate({ identifier: "VpcClassicLink" }),
      {
        ClassicLinkEnabled: "classicLinkEnabled",
        Tags: "tagSet",
        VpcId: "vpcId",
      },
    ),
  ),
);

export type VpcClassicLink = typeof VpcClassicLink.Type;

export const SecurityGroupForVpc = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        GroupId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        PrimaryVpcId: optionalKey(Schema_String),
        MaxRules: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "SecurityGroupForVpc" }),
      {
        Description: "description",
        GroupName: "groupName",
        OwnerId: "ownerId",
        GroupId: "groupId",
        Tags: "tagSet",
        PrimaryVpcId: "primaryVpcId",
        MaxRules: "maxRules",
      },
    ),
  ),
);

export type SecurityGroupForVpc = typeof SecurityGroupForVpc.Type;

export const InstanceEventWindowAssociationTarget =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          DedicatedHostIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }).annotate({ identifier: "InstanceEventWindowAssociationTarget" }),
        {
          InstanceIds: "instanceIdSet",
          Tags: "tagSet",
          DedicatedHostIds: "dedicatedHostIdSet",
        },
      ),
    ),
  );

export type InstanceEventWindowAssociationTarget =
  typeof InstanceEventWindowAssociationTarget.Type;

export const CapacityReservationFleetCancellationState =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CurrentFleetState: optionalKey(CapacityReservationFleetState),
          PreviousFleetState: optionalKey(CapacityReservationFleetState),
          CapacityReservationFleetId: optionalKey(Schema_String),
        }).annotate({
          identifier: "CapacityReservationFleetCancellationState",
        }),
        {
          CurrentFleetState: "currentFleetState",
          PreviousFleetState: "previousFleetState",
          CapacityReservationFleetId: "capacityReservationFleetId",
        },
      ),
    ),
  );

export type CapacityReservationFleetCancellationState =
  typeof CapacityReservationFleetCancellationState.Type;

export const InterruptionInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SourceCapacityReservationId: optionalKey(Schema_String),
        InterruptionType: optionalKey(InterruptionType),
      }).annotate({ identifier: "InterruptionInfo" }),
      {
        SourceCapacityReservationId: "sourceCapacityReservationId",
        InterruptionType: "interruptionType",
      },
    ),
  ),
);

export type InterruptionInfo = typeof InterruptionInfo.Type;

export const SnapshotInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Encrypted: optionalKey(Schema_Boolean),
        VolumeId: optionalKey(Schema_String),
        State: optionalKey(SnapshotState),
        VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Progress: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        SnapshotId: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        SseType: optionalKey(SSEType),
        AvailabilityZone: optionalKey(Schema_String),
      }).annotate({ identifier: "SnapshotInfo" }),
      {
        Description: "description",
        Tags: "tagSet",
        Encrypted: "encrypted",
        VolumeId: "volumeId",
        State: "state",
        VolumeSize: "volumeSize",
        StartTime: "startTime",
        Progress: "progress",
        OwnerId: "ownerId",
        SnapshotId: "snapshotId",
        OutpostArn: "outpostArn",
        SseType: "sseType",
        AvailabilityZone: "availabilityZone",
      },
    ),
  ),
);

export type SnapshotInfo = typeof SnapshotInfo.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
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
      }).annotate({ identifier: "Snapshot" }),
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

export type Snapshot = typeof Snapshot.Type;

export const LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateId: optionalKey(Schema_String),
        LaunchTemplateName: optionalKey(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        CreatedBy: optionalKey(Schema_String),
        DefaultVersionNumber: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        LatestVersionNumber: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Operator: optionalKey(OperatorResponse),
      }).annotate({ identifier: "LaunchTemplate" }),
      {
        LaunchTemplateId: "launchTemplateId",
        LaunchTemplateName: "launchTemplateName",
        CreateTime: "createTime",
        CreatedBy: "createdBy",
        DefaultVersionNumber: "defaultVersionNumber",
        LatestVersionNumber: "latestVersionNumber",
        Tags: "tagSet",
        Operator: "operator",
      },
    ),
  ),
);

export type LaunchTemplate = typeof LaunchTemplate.Type;

export const PrincipalIdFormat = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Arn: optionalKey(Schema_String),
        Statuses: optionalKey(awsXmlList(Schema_Array(IdFormat), "item")),
      }).annotate({ identifier: "PrincipalIdFormat" }),
      {
        Arn: "arn",
        Statuses: "statusSet",
      },
    ),
  ),
);

export type PrincipalIdFormat = typeof PrincipalIdFormat.Type;

export const DhcpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Key: optionalKey(Schema_String),
        Values: optionalKey(awsXmlList(Schema_Array(AttributeValue), "item")),
      }).annotate({ identifier: "DhcpConfiguration" }),
      {
        Key: "key",
        Values: "valueSet",
      },
    ),
  ),
);

export type DhcpConfiguration = typeof DhcpConfiguration.Type;

export const ClassicLinkInstance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Groups: optionalKey(awsXmlList(Schema_Array(GroupIdentifier), "item")),
        InstanceId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcId: optionalKey(Schema_String),
      }).annotate({ identifier: "ClassicLinkInstance" }),
      {
        Groups: "groupSet",
        InstanceId: "instanceId",
        Tags: "tagSet",
        VpcId: "vpcId",
      },
    ),
  ),
);

export type ClassicLinkInstance = typeof ClassicLinkInstance.Type;

export const DescribeFastLaunchImagesSuccessItem =
  /* @__PURE__ */ initializeSchema(() =>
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
        }).annotate({ identifier: "DescribeFastLaunchImagesSuccessItem" }),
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

export type DescribeFastLaunchImagesSuccessItem =
  typeof DescribeFastLaunchImagesSuccessItem.Type;

export const DiskImageDescription = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Checksum: optionalKey(Schema_String),
        Format: optionalKey(DiskImageFormat),
        ImportManifestUrl: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        Size: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "DiskImageDescription" }),
      {
        Checksum: "checksum",
        Format: "format",
        ImportManifestUrl: "importManifestUrl",
        Size: "size",
      },
    ),
  ),
);

export type DiskImageDescription = typeof DiskImageDescription.Type;

export const ExportImageTask = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        ExportImageTaskId: optionalKey(Schema_String),
        ImageId: optionalKey(Schema_String),
        Progress: optionalKey(Schema_String),
        S3ExportLocation: optionalKey(ExportTaskS3Location),
        Status: optionalKey(Schema_String),
        StatusMessage: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "ExportImageTask" }),
      {
        Description: "description",
        ExportImageTaskId: "exportImageTaskId",
        ImageId: "imageId",
        Progress: "progress",
        S3ExportLocation: "s3ExportLocation",
        Status: "status",
        StatusMessage: "statusMessage",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ExportImageTask = typeof ExportImageTask.Type;

export const CapacityManagerSupportabilityScore =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceType: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          Score: optionalKey(SupportabilityScore),
        }).annotate({ identifier: "CapacityManagerSupportabilityScore" }),
        {
          InstanceType: "instanceType",
          AvailabilityZoneId: "availabilityZoneId",
          Score: "score",
        },
      ),
    ),
  );

export type CapacityManagerSupportabilityScore =
  typeof CapacityManagerSupportabilityScore.Type;

export const PriceSchedule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Active: optionalKey(Schema_Boolean),
        CurrencyCode: optionalKey(CurrencyCodeValues),
        Price: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Term: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "PriceSchedule" }),
      {
        Active: "active",
        CurrencyCode: "currencyCode",
        Price: "price",
        Term: "term",
      },
    ),
  ),
);

export type PriceSchedule = typeof PriceSchedule.Type;

export const ReservedInstanceReservationValue =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReservationValue: optionalKey(ReservationValue),
          ReservedInstanceId: optionalKey(Schema_String),
        }).annotate({ identifier: "ReservedInstanceReservationValue" }),
        {
          ReservationValue: "reservationValue",
          ReservedInstanceId: "reservedInstanceId",
        },
      ),
    ),
  );

export type ReservedInstanceReservationValue =
  typeof ReservedInstanceReservationValue.Type;

export const LockedSnapshotsInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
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
        LockDurationStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LockExpiresOn: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "LockedSnapshotsInfo" }),
      {
        OwnerId: "ownerId",
        SnapshotId: "snapshotId",
        LockState: "lockState",
        LockDuration: "lockDuration",
        CoolOffPeriod: "coolOffPeriod",
        CoolOffPeriodExpiresOn: "coolOffPeriodExpiresOn",
        LockCreatedOn: "lockCreatedOn",
        LockDurationStartTime: "lockDurationStartTime",
        LockExpiresOn: "lockExpiresOn",
      },
    ),
  ),
);

export type LockedSnapshotsInfo = typeof LockedSnapshotsInfo.Type;

export const InstanceMaintenanceOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AutoRecovery: optionalKey(InstanceAutoRecoveryState),
        RebootMigration: optionalKey(InstanceRebootMigrationState),
      }).annotate({ identifier: "InstanceMaintenanceOptions" }),
      {
        AutoRecovery: "autoRecovery",
        RebootMigration: "rebootMigration",
      },
    ),
  ),
);

export type InstanceMaintenanceOptions = typeof InstanceMaintenanceOptions.Type;

export const LaunchTemplateNetworkPerformanceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          BandwidthWeighting: optionalKey(InstanceBandwidthWeighting),
        }).annotate({ identifier: "LaunchTemplateNetworkPerformanceOptions" }),
        {
          BandwidthWeighting: "bandwidthWeighting",
        },
      ),
    ),
  );

export type LaunchTemplateNetworkPerformanceOptions =
  typeof LaunchTemplateNetworkPerformanceOptions.Type;

export const InstanceNetworkPerformanceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          BandwidthWeighting: optionalKey(InstanceBandwidthWeighting),
        }).annotate({ identifier: "InstanceNetworkPerformanceOptions" }),
        {
          BandwidthWeighting: "bandwidthWeighting",
        },
      ),
    ),
  );

export type InstanceNetworkPerformanceOptions =
  typeof InstanceNetworkPerformanceOptions.Type;

export const VerifiedAccessGroup = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VerifiedAccessGroupId: optionalKey(Schema_String),
        VerifiedAccessInstanceId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        Owner: optionalKey(Schema_String),
        VerifiedAccessGroupArn: optionalKey(Schema_String),
        CreationTime: optionalKey(Schema_String),
        LastUpdatedTime: optionalKey(Schema_String),
        DeletionTime: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SseSpecification: optionalKey(VerifiedAccessSseSpecificationResponse),
      }).annotate({ identifier: "VerifiedAccessGroup" }),
      {
        VerifiedAccessGroupId: "verifiedAccessGroupId",
        VerifiedAccessInstanceId: "verifiedAccessInstanceId",
        Description: "description",
        Owner: "owner",
        VerifiedAccessGroupArn: "verifiedAccessGroupArn",
        CreationTime: "creationTime",
        LastUpdatedTime: "lastUpdatedTime",
        DeletionTime: "deletionTime",
        Tags: "tagSet",
        SseSpecification: "sseSpecification",
      },
    ),
  ),
);

export type VerifiedAccessGroup = typeof VerifiedAccessGroup.Type;

export const PublicIpv4Pool = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PoolId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        PoolAddressRanges: optionalKey(
          awsXmlList(Schema_Array(PublicIpv4PoolRange), "item"),
        ),
        TotalAddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        TotalAvailableAddressCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        NetworkBorderGroup: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "PublicIpv4Pool" }),
      {
        PoolId: "poolId",
        Description: "description",
        PoolAddressRanges: "poolAddressRangeSet",
        TotalAddressCount: "totalAddressCount",
        TotalAvailableAddressCount: "totalAvailableAddressCount",
        NetworkBorderGroup: "networkBorderGroup",
        Tags: "tagSet",
      },
    ),
  ),
);

export type PublicIpv4Pool = typeof PublicIpv4Pool.Type;

export const AddressTransfer = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PublicIp: optionalKey(Schema_String),
        AllocationId: optionalKey(Schema_String),
        TransferAccountId: optionalKey(Schema_String),
        TransferOfferExpirationTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        TransferOfferAcceptedTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        AddressTransferStatus: optionalKey(AddressTransferStatus),
      }).annotate({ identifier: "AddressTransfer" }),
      {
        PublicIp: "publicIp",
        AllocationId: "allocationId",
        TransferAccountId: "transferAccountId",
        TransferOfferExpirationTimestamp: "transferOfferExpirationTimestamp",
        TransferOfferAcceptedTimestamp: "transferOfferAcceptedTimestamp",
        AddressTransferStatus: "addressTransferStatus",
      },
    ),
  ),
);

export type AddressTransfer = typeof AddressTransfer.Type;

export const TransitGatewayClientVpnAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          TransitGatewayId: optionalKey(Schema_String),
          ClientVpnEndpointId: optionalKey(Schema_String),
          ClientVpnOwnerId: optionalKey(Schema_String),
          State: optionalKey(TransitGatewayAttachmentStatusType),
          CreationTime: optionalKey(Schema_String),
        }).annotate({ identifier: "TransitGatewayClientVpnAttachment" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          TransitGatewayId: "transitGatewayId",
          ClientVpnEndpointId: "clientVpnEndpointId",
          ClientVpnOwnerId: "clientVpnOwnerId",
          State: "state",
          CreationTime: "creationTime",
        },
      ),
    ),
  );

export type TransitGatewayClientVpnAttachment =
  typeof TransitGatewayClientVpnAttachment.Type;

export const TransitGatewayMeteringPolicyRule =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SourceTransitGatewayAttachmentId: optionalKey(Schema_String),
          SourceTransitGatewayAttachmentType: optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          SourceCidrBlock: optionalKey(Schema_String),
          SourcePortRange: optionalKey(Schema_String),
          DestinationTransitGatewayAttachmentId: optionalKey(Schema_String),
          DestinationTransitGatewayAttachmentType: optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          DestinationCidrBlock: optionalKey(Schema_String),
          DestinationPortRange: optionalKey(Schema_String),
          Protocol: optionalKey(Schema_String),
        }).annotate({ identifier: "TransitGatewayMeteringPolicyRule" }),
        {
          SourceTransitGatewayAttachmentId: "sourceTransitGatewayAttachmentId",
          SourceTransitGatewayAttachmentType:
            "sourceTransitGatewayAttachmentType",
          SourceCidrBlock: "sourceCidrBlock",
          SourcePortRange: "sourcePortRange",
          DestinationTransitGatewayAttachmentId:
            "destinationTransitGatewayAttachmentId",
          DestinationTransitGatewayAttachmentType:
            "destinationTransitGatewayAttachmentType",
          DestinationCidrBlock: "destinationCidrBlock",
          DestinationPortRange: "destinationPortRange",
          Protocol: "protocol",
        },
      ),
    ),
  );

export type TransitGatewayMeteringPolicyRule =
  typeof TransitGatewayMeteringPolicyRule.Type;

export const TransitGatewayPrefixListAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
          ResourceId: optionalKey(Schema_String),
        }).annotate({ identifier: "TransitGatewayPrefixListAttachment" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          ResourceType: "resourceType",
          ResourceId: "resourceId",
        },
      ),
    ),
  );

export type TransitGatewayPrefixListAttachment =
  typeof TransitGatewayPrefixListAttachment.Type;

export const TransitGatewayRouteAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ResourceId: optionalKey(Schema_String),
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
        }).annotate({ identifier: "TransitGatewayRouteAttachment" }),
        {
          ResourceId: "resourceId",
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          ResourceType: "resourceType",
        },
      ),
    ),
);

export type TransitGatewayRouteAttachment =
  typeof TransitGatewayRouteAttachment.Type;

export const TransitGatewayNetworkFunctionAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          TransitGatewayId: optionalKey(Schema_String),
          TransitGatewayOwnerId: optionalKey(Schema_String),
          ResourceOwnerId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          AvailabilityZones: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          AvailabilityZoneIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          State: optionalKey(TransitGatewayAttachmentState),
          CreationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "TransitGatewayNetworkFunctionAttachment" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          TransitGatewayId: "transitGatewayId",
          TransitGatewayOwnerId: "transitGatewayOwnerId",
          ResourceOwnerId: "resourceOwnerId",
          ResourceId: "resourceId",
          AvailabilityZones: "availabilityZoneSet",
          AvailabilityZoneIds: "availabilityZoneIdSet",
          State: "state",
          CreationTime: "creationTime",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type TransitGatewayNetworkFunctionAttachment =
  typeof TransitGatewayNetworkFunctionAttachment.Type;

export const UnsuccessfulItem = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Error: optionalKey(UnsuccessfulItemError),
        ResourceId: optionalKey(Schema_String),
      }).annotate({ identifier: "UnsuccessfulItem" }),
      {
        Error: "error",
        ResourceId: "resourceId",
      },
    ),
  ),
);

export type UnsuccessfulItem = typeof UnsuccessfulItem.Type;

export const IpamPoolAllocation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
        IpamPoolAllocationId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        ResourceId: optionalKey(Schema_String),
        ResourceType: optionalKey(IpamPoolAllocationResourceType),
        ResourceRegion: optionalKey(Schema_String),
        ResourceOwner: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "IpamPoolAllocation" }),
      {
        Cidr: "cidr",
        IpamPoolAllocationId: "ipamPoolAllocationId",
        Description: "description",
        ResourceId: "resourceId",
        ResourceType: "resourceType",
        ResourceRegion: "resourceRegion",
        ResourceOwner: "resourceOwner",
        Tags: "tagSet",
      },
    ),
  ),
);

export type IpamPoolAllocation = typeof IpamPoolAllocation.Type;

export const NatGatewayAddress = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationId: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        PrivateIp: optionalKey(Schema_String),
        PublicIp: optionalKey(Schema_String),
        AssociationId: optionalKey(Schema_String),
        IsPrimary: optionalKey(Schema_Boolean),
        FailureMessage: optionalKey(Schema_String),
        Status: optionalKey(NatGatewayAddressStatus),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "NatGatewayAddress" }),
      {
        AllocationId: "allocationId",
        NetworkInterfaceId: "networkInterfaceId",
        PrivateIp: "privateIp",
        PublicIp: "publicIp",
        AssociationId: "associationId",
        IsPrimary: "isPrimary",
        FailureMessage: "failureMessage",
        Status: "status",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type NatGatewayAddress = typeof NatGatewayAddress.Type;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(AssociationStatusCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "AssociationStatus" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type AssociationStatus = typeof AssociationStatus.Type;

export const IamInstanceProfileAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociationId: optionalKey(Schema_String),
          InstanceId: optionalKey(Schema_String),
          IamInstanceProfile: optionalKey(IamInstanceProfile),
          State: optionalKey(IamInstanceProfileAssociationState),
          Timestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "IamInstanceProfileAssociation" }),
        {
          AssociationId: "associationId",
          InstanceId: "instanceId",
          IamInstanceProfile: "iamInstanceProfile",
          State: "state",
          Timestamp: "timestamp",
        },
      ),
    ),
);

export type IamInstanceProfileAssociation =
  typeof IamInstanceProfileAssociation.Type;

export const InstanceEventWindowStateChange = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceEventWindowId: optionalKey(Schema_String),
          State: optionalKey(InstanceEventWindowState),
        }).annotate({ identifier: "InstanceEventWindowStateChange" }),
        {
          InstanceEventWindowId: "instanceEventWindowId",
          State: "state",
        },
      ),
    ),
);

export type InstanceEventWindowStateChange =
  typeof InstanceEventWindowStateChange.Type;

export const AsnAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Asn: optionalKey(Schema_String),
        Cidr: optionalKey(Schema_String),
        StatusMessage: optionalKey(Schema_String),
        State: optionalKey(AsnAssociationState),
      }).annotate({ identifier: "AsnAssociation" }),
      {
        Asn: "asn",
        Cidr: "cidr",
        StatusMessage: "statusMessage",
        State: "state",
      },
    ),
  ),
);

export type AsnAssociation = typeof AsnAssociation.Type;

export const IpamResourceDiscoveryAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          OwnerId: optionalKey(Schema_String),
          IpamResourceDiscoveryAssociationId: optionalKey(Schema_String),
          IpamResourceDiscoveryAssociationArn: optionalKey(Schema_String),
          IpamResourceDiscoveryId: optionalKey(Schema_String),
          IpamId: optionalKey(Schema_String),
          IpamArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          IpamRegion: optionalKey(Schema_String),
          IsDefault: optionalKey(Schema_Boolean),
          ResourceDiscoveryStatus: optionalKey(
            IpamAssociatedResourceDiscoveryStatus,
          ),
          State: optionalKey(IpamResourceDiscoveryAssociationState),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "IpamResourceDiscoveryAssociation" }),
        {
          OwnerId: "ownerId",
          IpamResourceDiscoveryAssociationId:
            "ipamResourceDiscoveryAssociationId",
          IpamResourceDiscoveryAssociationArn:
            "ipamResourceDiscoveryAssociationArn",
          IpamResourceDiscoveryId: "ipamResourceDiscoveryId",
          IpamId: "ipamId",
          IpamArn: "ipamArn",
          IpamRegion: "ipamRegion",
          IsDefault: "isDefault",
          ResourceDiscoveryStatus: "resourceDiscoveryStatus",
          State: "state",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type IpamResourceDiscoveryAssociation =
  typeof IpamResourceDiscoveryAssociation.Type;

export const FlexCostAllocationPolicyAssociationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          FcaPolicyAssociationId: optionalKey(
            Schema_String.check(
              isMinCodePoints(27),
              isMaxCodePoints(27),
              schemaPattern_2,
            ),
          ),
          FcaPolicyId: optionalKey(
            Schema_String.check(
              isMinCodePoints(22),
              isMaxCodePoints(22),
              schemaPattern,
            ),
          ),
          NetworkResourceId: optionalKey(Schema_String),
          OwnerAccount: optionalKey(Schema_String),
          AssociatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ExpectedEffectiveAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          AssociationMode: optionalKey(FlexCostAllocationAssociationMode),
          ManagedBy: optionalKey(ManagedBy),
        }).annotate({
          identifier: "FlexCostAllocationPolicyAssociationDescription",
        }),
        {
          FcaPolicyAssociationId: "fcaPolicyAssociationId",
          FcaPolicyId: "fcaPolicyId",
          NetworkResourceId: "networkResourceId",
          OwnerAccount: "ownerAccount",
          AssociatedAt: "associatedAt",
          ExpectedEffectiveAt: "expectedEffectiveAt",
          AssociationMode: "associationMode",
          ManagedBy: "managedBy",
        },
      ),
    ),
  );

export type FlexCostAllocationPolicyAssociationDescription =
  typeof FlexCostAllocationPolicyAssociationDescription.Type;

export const RouteServerAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServerId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        State: optionalKey(RouteServerAssociationState),
      }).annotate({ identifier: "RouteServerAssociation" }),
      {
        RouteServerId: "routeServerId",
        VpcId: "vpcId",
        State: "state",
      },
    ),
  ),
);

export type RouteServerAssociation = typeof RouteServerAssociation.Type;

export const RouteTableAssociationState = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        State: optionalKey(RouteTableAssociationStateCode),
        StatusMessage: optionalKey(Schema_String),
      }).annotate({ identifier: "RouteTableAssociationState" }),
      {
        State: "state",
        StatusMessage: "statusMessage",
      },
    ),
  ),
);

export type RouteTableAssociationState = typeof RouteTableAssociationState.Type;

export const TransitGatewayPolicyTableAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayPolicyTableId: optionalKey(Schema_String),
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
          State: optionalKey(TransitGatewayAssociationState),
        }).annotate({ identifier: "TransitGatewayPolicyTableAssociation" }),
        {
          TransitGatewayPolicyTableId: "transitGatewayPolicyTableId",
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          ResourceId: "resourceId",
          ResourceType: "resourceType",
          State: "state",
        },
      ),
    ),
  );

export type TransitGatewayPolicyTableAssociation =
  typeof TransitGatewayPolicyTableAssociation.Type;

export const TransitGatewayAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayRouteTableId: optionalKey(Schema_String),
        TransitGatewayAttachmentId: optionalKey(Schema_String),
        ResourceId: optionalKey(Schema_String),
        ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
        State: optionalKey(TransitGatewayAssociationState),
      }).annotate({ identifier: "TransitGatewayAssociation" }),
      {
        TransitGatewayRouteTableId: "transitGatewayRouteTableId",
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
        ResourceId: "resourceId",
        ResourceType: "resourceType",
        State: "state",
      },
    ),
  ),
);

export type TransitGatewayAssociation = typeof TransitGatewayAssociation.Type;

export const TransitGatewayRouteTableAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
          State: optionalKey(TransitGatewayAssociationState),
        }).annotate({ identifier: "TransitGatewayRouteTableAssociation" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          ResourceId: "resourceId",
          ResourceType: "resourceType",
          State: "state",
        },
      ),
    ),
  );

export type TransitGatewayRouteTableAssociation =
  typeof TransitGatewayRouteTableAssociation.Type;

export const TransitGatewayAttachmentAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTableId: optionalKey(Schema_String),
          TransitGatewayPolicyTableId: optionalKey(Schema_String),
          State: optionalKey(TransitGatewayAssociationState),
        }).annotate({ identifier: "TransitGatewayAttachmentAssociation" }),
        {
          TransitGatewayRouteTableId: "transitGatewayRouteTableId",
          TransitGatewayPolicyTableId: "transitGatewayPolicyTableId",
          State: "state",
        },
      ),
    ),
  );

export type TransitGatewayAttachmentAssociation =
  typeof TransitGatewayAttachmentAssociation.Type;

export const TrunkInterfaceAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AssociationId: optionalKey(Schema_String),
        BranchInterfaceId: optionalKey(Schema_String),
        TrunkInterfaceId: optionalKey(Schema_String),
        InterfaceProtocol: optionalKey(InterfaceProtocolType),
        VlanId: optionalKey(Schema_Number.check(Schema_isFinite())),
        GreKey: optionalKey(Schema_Number.check(Schema_isFinite())),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TrunkInterfaceAssociation" }),
      {
        AssociationId: "associationId",
        BranchInterfaceId: "branchInterfaceId",
        TrunkInterfaceId: "trunkInterfaceId",
        InterfaceProtocol: "interfaceProtocol",
        VlanId: "vlanId",
        GreKey: "greKey",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TrunkInterfaceAssociation = typeof TrunkInterfaceAssociation.Type;

export const VerifiedAccessInstanceUserTrustProviderClientConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Type: optionalKey(UserTrustProviderType),
          Scopes: optionalKey(Schema_String),
          Issuer: optionalKey(Schema_String),
          AuthorizationEndpoint: optionalKey(Schema_String),
          PublicSigningKeyEndpoint: optionalKey(Schema_String),
          TokenEndpoint: optionalKey(Schema_String),
          UserInfoEndpoint: optionalKey(Schema_String),
          ClientId: optionalKey(Schema_String),
          ClientSecret: optionalKey(
            Schema_String.annotate({ format: "password" }),
          ),
          PkceEnabled: optionalKey(Schema_Boolean),
        }).annotate({
          identifier:
            "VerifiedAccessInstanceUserTrustProviderClientConfiguration",
        }),
        {
          Type: "type",
          Scopes: "scopes",
          Issuer: "issuer",
          AuthorizationEndpoint: "authorizationEndpoint",
          PublicSigningKeyEndpoint: "publicSigningKeyEndpoint",
          TokenEndpoint: "tokenEndpoint",
          UserInfoEndpoint: "userInfoEndpoint",
          ClientId: "clientId",
          ClientSecret: "clientSecret",
          PkceEnabled: "pkceEnabled",
        },
      ),
    ),
  );

export type VerifiedAccessInstanceUserTrustProviderClientConfiguration =
  typeof VerifiedAccessInstanceUserTrustProviderClientConfiguration.Type;

export const VerifiedAccessTrustProviderCondensed =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessTrustProviderId: optionalKey(Schema_String),
          Description: optionalKey(Schema_String),
          TrustProviderType: optionalKey(TrustProviderType),
          UserTrustProviderType: optionalKey(UserTrustProviderType),
          DeviceTrustProviderType: optionalKey(DeviceTrustProviderType),
        }).annotate({ identifier: "VerifiedAccessTrustProviderCondensed" }),
        {
          VerifiedAccessTrustProviderId: "verifiedAccessTrustProviderId",
          Description: "description",
          TrustProviderType: "trustProviderType",
          UserTrustProviderType: "userTrustProviderType",
          DeviceTrustProviderType: "deviceTrustProviderType",
        },
      ),
    ),
  );

export type VerifiedAccessTrustProviderCondensed =
  typeof VerifiedAccessTrustProviderCondensed.Type;

export const VerifiedAccessTrustProvider = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessTrustProviderId: optionalKey(Schema_String),
          Description: optionalKey(Schema_String),
          TrustProviderType: optionalKey(TrustProviderType),
          UserTrustProviderType: optionalKey(UserTrustProviderType),
          DeviceTrustProviderType: optionalKey(DeviceTrustProviderType),
          OidcOptions: optionalKey(OidcOptions),
          DeviceOptions: optionalKey(DeviceOptions),
          PolicyReferenceName: optionalKey(Schema_String),
          CreationTime: optionalKey(Schema_String),
          LastUpdatedTime: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          SseSpecification: optionalKey(VerifiedAccessSseSpecificationResponse),
          NativeApplicationOidcOptions: optionalKey(
            NativeApplicationOidcOptions,
          ),
        }).annotate({ identifier: "VerifiedAccessTrustProvider" }),
        {
          VerifiedAccessTrustProviderId: "verifiedAccessTrustProviderId",
          Description: "description",
          TrustProviderType: "trustProviderType",
          UserTrustProviderType: "userTrustProviderType",
          DeviceTrustProviderType: "deviceTrustProviderType",
          OidcOptions: "oidcOptions",
          DeviceOptions: "deviceOptions",
          PolicyReferenceName: "policyReferenceName",
          CreationTime: "creationTime",
          LastUpdatedTime: "lastUpdatedTime",
          Tags: "tagSet",
          SseSpecification: "sseSpecification",
          NativeApplicationOidcOptions: "nativeApplicationOidcOptions",
        },
      ),
    ),
);

export type VerifiedAccessTrustProvider =
  typeof VerifiedAccessTrustProvider.Type;

export const VpcAttachment = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpcId: optionalKey(Schema_String),
        State: optionalKey(AttachmentStatus),
      }).annotate({ identifier: "VpcAttachment" }),
      {
        VpcId: "vpcId",
        State: "state",
      },
    ),
  ),
);

export type VpcAttachment = typeof VpcAttachment.Type;

export const InternetGatewayAttachment = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        State: optionalKey(AttachmentStatus),
        VpcId: optionalKey(Schema_String),
      }).annotate({ identifier: "InternetGatewayAttachment" }),
      {
        State: "state",
        VpcId: "vpcId",
      },
    ),
  ),
);

export type InternetGatewayAttachment = typeof InternetGatewayAttachment.Type;

export const SecondaryInterfaceAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AttachmentId: optionalKey(Schema_String),
          AttachTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DeleteOnTermination: optionalKey(Schema_Boolean),
          DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          InstanceId: optionalKey(Schema_String),
          InstanceOwnerId: optionalKey(Schema_String),
          NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Status: optionalKey(AttachmentStatus),
        }).annotate({ identifier: "SecondaryInterfaceAttachment" }),
        {
          AttachmentId: "attachmentId",
          AttachTime: "attachTime",
          DeleteOnTermination: "deleteOnTermination",
          DeviceIndex: "deviceIndex",
          EnaQueueCount: "enaQueueCount",
          InstanceId: "instanceId",
          InstanceOwnerId: "instanceOwnerId",
          NetworkCardIndex: "networkCardIndex",
          Status: "status",
        },
      ),
    ),
);

export type SecondaryInterfaceAttachment =
  typeof SecondaryInterfaceAttachment.Type;

export const InstanceSecondaryInterfaceAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AttachTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          AttachmentId: optionalKey(Schema_String),
          DeleteOnTermination: optionalKey(Schema_Boolean),
          DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Status: optionalKey(AttachmentStatus),
          NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "InstanceSecondaryInterfaceAttachment" }),
        {
          AttachTime: "attachTime",
          AttachmentId: "attachmentId",
          DeleteOnTermination: "deleteOnTermination",
          DeviceIndex: "deviceIndex",
          Status: "status",
          NetworkCardIndex: "networkCardIndex",
          EnaQueueCount: "enaQueueCount",
        },
      ),
    ),
  );

export type InstanceSecondaryInterfaceAttachment =
  typeof InstanceSecondaryInterfaceAttachment.Type;

export const ClientVpnAuthorizationRuleStatus =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(ClientVpnAuthorizationRuleStatusCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "ClientVpnAuthorizationRuleStatus" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type ClientVpnAuthorizationRuleStatus =
  typeof ClientVpnAuthorizationRuleStatus.Type;

export const SecurityGroupRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SecurityGroupRuleId: optionalKey(Schema_String),
        GroupId: optionalKey(Schema_String),
        GroupOwnerId: optionalKey(Schema_String),
        IsEgress: optionalKey(Schema_Boolean),
        IpProtocol: optionalKey(Schema_String),
        FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        CidrIpv4: optionalKey(Schema_String),
        CidrIpv6: optionalKey(Schema_String),
        PrefixListId: optionalKey(Schema_String),
        ReferencedGroupInfo: optionalKey(ReferencedSecurityGroup),
        Description: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SecurityGroupRuleArn: optionalKey(Schema_String),
      }).annotate({ identifier: "SecurityGroupRule" }),
      {
        SecurityGroupRuleId: "securityGroupRuleId",
        GroupId: "groupId",
        GroupOwnerId: "groupOwnerId",
        IsEgress: "isEgress",
        IpProtocol: "ipProtocol",
        FromPort: "fromPort",
        ToPort: "toPort",
        CidrIpv4: "cidrIpv4",
        CidrIpv6: "cidrIpv6",
        PrefixListId: "prefixListId",
        ReferencedGroupInfo: "referencedGroupInfo",
        Description: "description",
        Tags: "tagSet",
        SecurityGroupRuleArn: "securityGroupRuleArn",
      },
    ),
  ),
);

export type SecurityGroupRule = typeof SecurityGroupRule.Type;

export const IpamRoutingPolicyRegistrationDelta =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DeltaId: optionalKey(Schema_String),
          DeltaJson: optionalKey(Schema_String),
          State: optionalKey(IpamRoutingPolicyRegistrationDeltaState),
          StateMessage: optionalKey(Schema_String),
        }).annotate({ identifier: "IpamRoutingPolicyRegistrationDelta" }),
        {
          DeltaId: "deltaId",
          DeltaJson: "deltaJson",
          State: "state",
          StateMessage: "stateMessage",
        },
      ),
    ),
  );

export type IpamRoutingPolicyRegistrationDelta =
  typeof IpamRoutingPolicyRegistrationDelta.Type;

export const FailedCapacityReservationFleetCancellationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationFleetId: optionalKey(Schema_String),
          CancelCapacityReservationFleetError: optionalKey(
            CancelCapacityReservationFleetError,
          ),
        }).annotate({
          identifier: "FailedCapacityReservationFleetCancellationResult",
        }),
        {
          CapacityReservationFleetId: "capacityReservationFleetId",
          CancelCapacityReservationFleetError:
            "cancelCapacityReservationFleetError",
        },
      ),
    ),
  );

export type FailedCapacityReservationFleetCancellationResult =
  typeof FailedCapacityReservationFleetCancellationResult.Type;

export const CancelSpotFleetRequestsSuccessItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CurrentSpotFleetRequestState: optionalKey(BatchState),
          PreviousSpotFleetRequestState: optionalKey(BatchState),
          SpotFleetRequestId: optionalKey(Schema_String),
        }).annotate({ identifier: "CancelSpotFleetRequestsSuccessItem" }),
        {
          CurrentSpotFleetRequestState: "currentSpotFleetRequestState",
          PreviousSpotFleetRequestState: "previousSpotFleetRequestState",
          SpotFleetRequestId: "spotFleetRequestId",
        },
      ),
    ),
  );

export type CancelSpotFleetRequestsSuccessItem =
  typeof CancelSpotFleetRequestsSuccessItem.Type;

export const CancelledSpotInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SpotInstanceRequestId: optionalKey(Schema_String),
          State: optionalKey(CancelSpotInstanceRequestState),
        }).annotate({ identifier: "CancelledSpotInstanceRequest" }),
        {
          SpotInstanceRequestId: "spotInstanceRequestId",
          State: "state",
        },
      ),
    ),
);

export type CancelledSpotInstanceRequest =
  typeof CancelledSpotInstanceRequest.Type;

export const CapacityBlockExtensionOffering = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityBlockExtensionOfferingId: optionalKey(Schema_String),
          InstanceType: optionalKey(Schema_String),
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          StartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          CapacityBlockExtensionStartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          CapacityBlockExtensionEndDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          CapacityBlockExtensionDurationHours: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          UpfrontFee: optionalKey(Schema_String),
          CurrencyCode: optionalKey(Schema_String),
          Tenancy: optionalKey(CapacityReservationTenancy),
          ZoneType: optionalKey(Schema_String),
        }).annotate({ identifier: "CapacityBlockExtensionOffering" }),
        {
          CapacityBlockExtensionOfferingId: "capacityBlockExtensionOfferingId",
          InstanceType: "instanceType",
          InstanceCount: "instanceCount",
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          StartDate: "startDate",
          CapacityBlockExtensionStartDate: "capacityBlockExtensionStartDate",
          CapacityBlockExtensionEndDate: "capacityBlockExtensionEndDate",
          CapacityBlockExtensionDurationHours:
            "capacityBlockExtensionDurationHours",
          UpfrontFee: "upfrontFee",
          CurrencyCode: "currencyCode",
          Tenancy: "tenancy",
          ZoneType: "zoneType",
        },
      ),
    ),
);

export type CapacityBlockExtensionOffering =
  typeof CapacityBlockExtensionOffering.Type;

export const CapacityReservationInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceType: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        Tenancy: optionalKey(CapacityReservationTenancy),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "CapacityReservationInfo" }),
      {
        InstanceType: "instanceType",
        AvailabilityZone: "availabilityZone",
        Tenancy: "tenancy",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type CapacityReservationInfo = typeof CapacityReservationInfo.Type;

export const InterruptibleCapacityAllocation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          TargetInstanceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          Status: optionalKey(InterruptibleCapacityReservationAllocationStatus),
          InterruptibleCapacityReservationId: optionalKey(Schema_String),
          InterruptionType: optionalKey(InterruptionType),
          ZeroSizePreference: optionalKey(ZeroSizePreference),
        }).annotate({ identifier: "InterruptibleCapacityAllocation" }),
        {
          InstanceCount: "instanceCount",
          TargetInstanceCount: "targetInstanceCount",
          Status: "status",
          InterruptibleCapacityReservationId:
            "interruptibleCapacityReservationId",
          InterruptionType: "interruptionType",
          ZeroSizePreference: "zeroSizePreference",
        },
      ),
    ),
);

export type InterruptibleCapacityAllocation =
  typeof InterruptibleCapacityAllocation.Type;

export const FleetCapacityReservation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityReservationId: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        InstanceType: optionalKey(InstanceType),
        InstancePlatform: optionalKey(CapacityReservationInstancePlatform),
        AvailabilityZone: optionalKey(Schema_String),
        TotalInstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        FulfilledCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        EbsOptimized: optionalKey(Schema_Boolean),
        CreateDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Weight: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0.001).annotate({
              expected: "a value greater than or equal to 0.001",
            }),
            isLessThanOrEqualTo(99.999).annotate({
              expected: "a value less than or equal to 99.999",
            }),
          ),
        ),
        Priority: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "FleetCapacityReservation" }),
      {
        CapacityReservationId: "capacityReservationId",
        AvailabilityZoneId: "availabilityZoneId",
        InstanceType: "instanceType",
        InstancePlatform: "instancePlatform",
        AvailabilityZone: "availabilityZone",
        TotalInstanceCount: "totalInstanceCount",
        FulfilledCapacity: "fulfilledCapacity",
        EbsOptimized: "ebsOptimized",
        CreateDate: "createDate",
        Weight: "weight",
        Priority: "priority",
      },
    ),
  ),
);

export type FleetCapacityReservation = typeof FleetCapacityReservation.Type;

export const CarrierGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CarrierGatewayId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        State: optionalKey(CarrierGatewayState),
        OwnerId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "CarrierGateway" }),
      {
        CarrierGatewayId: "carrierGatewayId",
        VpcId: "vpcId",
        State: "state",
        OwnerId: "ownerId",
        Tags: "tagSet",
      },
    ),
  ),
);

export type CarrierGateway = typeof CarrierGateway.Type;

export const ClientVpnEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(ClientVpnEndpointStatusCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "ClientVpnEndpointStatus" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type ClientVpnEndpointStatus = typeof ClientVpnEndpointStatus.Type;

export const ClientVpnRouteStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(ClientVpnRouteStatusCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "ClientVpnRouteStatus" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type ClientVpnRouteStatus = typeof ClientVpnRouteStatus.Type;

export const LaunchTemplatePlacement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        Affinity: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        HostId: optionalKey(Schema_String),
        Tenancy: optionalKey(Tenancy),
        SpreadDomain: optionalKey(Schema_String),
        HostResourceGroupArn: optionalKey(Schema_String),
        PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        GroupId: optionalKey(Schema_String),
      }).annotate({ identifier: "LaunchTemplatePlacement" }),
      {
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        Affinity: "affinity",
        GroupName: "groupName",
        HostId: "hostId",
        Tenancy: "tenancy",
        SpreadDomain: "spreadDomain",
        HostResourceGroupArn: "hostResourceGroupArn",
        PartitionNumber: "partitionNumber",
        GroupId: "groupId",
      },
    ),
  ),
);

export type LaunchTemplatePlacement = typeof LaunchTemplatePlacement.Type;

export const Placement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZoneId: optionalKey(Schema_String),
        Affinity: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        PartitionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        HostId: optionalKey(Schema_String),
        Tenancy: optionalKey(Tenancy),
        SpreadDomain: optionalKey(Schema_String),
        HostResourceGroupArn: optionalKey(Schema_String),
        GroupId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
      }).annotate({ identifier: "Placement" }),
      {
        AvailabilityZoneId: "availabilityZoneId",
        Affinity: "affinity",
        GroupName: "groupName",
        PartitionNumber: "partitionNumber",
        HostId: "hostId",
        Tenancy: "tenancy",
        SpreadDomain: "spreadDomain",
        HostResourceGroupArn: "hostResourceGroupArn",
        GroupId: "groupId",
        AvailabilityZone: "availabilityZone",
      },
    ),
  ),
);

export type Placement = typeof Placement.Type;

export const SpotPlacement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        Tenancy: optionalKey(Tenancy),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "SpotPlacement" }),
      {
        AvailabilityZone: "availabilityZone",
        GroupName: "groupName",
        Tenancy: "tenancy",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type SpotPlacement = typeof SpotPlacement.Type;

export const Ipam = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        IpamId: optionalKey(Schema_String),
        IpamArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamRegion: optionalKey(Schema_String),
        PublicDefaultScopeId: optionalKey(Schema_String),
        PrivateDefaultScopeId: optionalKey(Schema_String),
        ScopeCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        Description: optionalKey(Schema_String),
        OperatingRegions: optionalKey(
          awsXmlList(Schema_Array(IpamOperatingRegion), "item"),
        ),
        State: optionalKey(IpamState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        DefaultResourceDiscoveryId: optionalKey(Schema_String),
        DefaultResourceDiscoveryAssociationId: optionalKey(Schema_String),
        ResourceDiscoveryAssociationCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        StateMessage: optionalKey(Schema_String),
        Tier: optionalKey(IpamTier),
        EnablePrivateGua: optionalKey(Schema_Boolean),
        MeteredAccount: optionalKey(IpamMeteredAccount),
      }).annotate({ identifier: "Ipam" }),
      {
        OwnerId: "ownerId",
        IpamId: "ipamId",
        IpamArn: "ipamArn",
        IpamRegion: "ipamRegion",
        PublicDefaultScopeId: "publicDefaultScopeId",
        PrivateDefaultScopeId: "privateDefaultScopeId",
        ScopeCount: "scopeCount",
        Description: "description",
        OperatingRegions: "operatingRegionSet",
        State: "state",
        Tags: "tagSet",
        DefaultResourceDiscoveryId: "defaultResourceDiscoveryId",
        DefaultResourceDiscoveryAssociationId:
          "defaultResourceDiscoveryAssociationId",
        ResourceDiscoveryAssociationCount: "resourceDiscoveryAssociationCount",
        StateMessage: "stateMessage",
        Tier: "tier",
        EnablePrivateGua: "enablePrivateGua",
        MeteredAccount: "meteredAccount",
      },
    ),
  ),
);

export type Ipam = typeof Ipam.Type;

export const IpamExternalResourceVerificationToken =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamExternalResourceVerificationTokenId: optionalKey(Schema_String),
          IpamExternalResourceVerificationTokenArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          IpamId: optionalKey(Schema_String),
          IpamArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          IpamRegion: optionalKey(Schema_String),
          TokenValue: optionalKey(Schema_String),
          TokenName: optionalKey(Schema_String),
          NotAfter: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Status: optionalKey(TokenState),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          State: optionalKey(IpamExternalResourceVerificationTokenState),
        }).annotate({ identifier: "IpamExternalResourceVerificationToken" }),
        {
          IpamExternalResourceVerificationTokenId:
            "ipamExternalResourceVerificationTokenId",
          IpamExternalResourceVerificationTokenArn:
            "ipamExternalResourceVerificationTokenArn",
          IpamId: "ipamId",
          IpamArn: "ipamArn",
          IpamRegion: "ipamRegion",
          TokenValue: "tokenValue",
          TokenName: "tokenName",
          NotAfter: "notAfter",
          Status: "status",
          Tags: "tagSet",
          State: "state",
        },
      ),
    ),
  );

export type IpamExternalResourceVerificationToken =
  typeof IpamExternalResourceVerificationToken.Type;

export const IpamInternetRegistryAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          OwnerId: optionalKey(Schema_String),
          IpamInternetRegistryAssociationId: optionalKey(Schema_String),
          IpamInternetRegistryAssociationArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          IpamId: optionalKey(Schema_String),
          IpamRegion: optionalKey(Schema_String),
          Rir: optionalKey(Rir),
          OrganizationHandle: optionalKey(Schema_String),
          Description: optionalKey(Schema_String),
          State: optionalKey(IpamInternetRegistryAssociationState),
          StateMessage: optionalKey(Schema_String),
          ChildRequestXml: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "IpamInternetRegistryAssociation" }),
        {
          OwnerId: "ownerId",
          IpamInternetRegistryAssociationId:
            "ipamInternetRegistryAssociationId",
          IpamInternetRegistryAssociationArn:
            "ipamInternetRegistryAssociationArn",
          IpamId: "ipamId",
          IpamRegion: "ipamRegion",
          Rir: "rir",
          OrganizationHandle: "organizationHandle",
          Description: "description",
          State: "state",
          StateMessage: "stateMessage",
          ChildRequestXml: "childRequestXml",
          Tags: "tagSet",
        },
      ),
    ),
);

export type IpamInternetRegistryAssociation =
  typeof IpamInternetRegistryAssociation.Type;

export const IpamPolicy = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        IpamPolicyId: optionalKey(Schema_String),
        IpamPolicyArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamPolicyRegion: optionalKey(Schema_String),
        State: optionalKey(IpamPolicyState),
        StateMessage: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        IpamId: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamPolicy" }),
      {
        OwnerId: "ownerId",
        IpamPolicyId: "ipamPolicyId",
        IpamPolicyArn: "ipamPolicyArn",
        IpamPolicyRegion: "ipamPolicyRegion",
        State: "state",
        StateMessage: "stateMessage",
        Tags: "tagSet",
        IpamId: "ipamId",
      },
    ),
  ),
);

export type IpamPolicy = typeof IpamPolicy.Type;

export const IpamPrefixListResolver = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        IpamPrefixListResolverId: optionalKey(Schema_String),
        IpamPrefixListResolverArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamRegion: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        AddressFamily: optionalKey(AddressFamily),
        State: optionalKey(IpamPrefixListResolverState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        LastVersionCreationStatus: optionalKey(
          IpamPrefixListResolverVersionCreationStatus,
        ),
        LastVersionCreationStatusMessage: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamPrefixListResolver" }),
      {
        OwnerId: "ownerId",
        IpamPrefixListResolverId: "ipamPrefixListResolverId",
        IpamPrefixListResolverArn: "ipamPrefixListResolverArn",
        IpamArn: "ipamArn",
        IpamRegion: "ipamRegion",
        Description: "description",
        AddressFamily: "addressFamily",
        State: "state",
        Tags: "tagSet",
        LastVersionCreationStatus: "lastVersionCreationStatus",
        LastVersionCreationStatusMessage: "lastVersionCreationStatusMessage",
      },
    ),
  ),
);

export type IpamPrefixListResolver = typeof IpamPrefixListResolver.Type;

export const IpamPrefixListResolverTarget = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamPrefixListResolverTargetId: optionalKey(Schema_String),
          IpamPrefixListResolverTargetArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          IpamPrefixListResolverId: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          PrefixListId: optionalKey(Schema_String),
          PrefixListRegion: optionalKey(Schema_String),
          DesiredVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
          LastSyncedVersion: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          TrackLatestVersion: optionalKey(Schema_Boolean),
          StateMessage: optionalKey(Schema_String),
          State: optionalKey(IpamPrefixListResolverTargetState),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "IpamPrefixListResolverTarget" }),
        {
          IpamPrefixListResolverTargetId: "ipamPrefixListResolverTargetId",
          IpamPrefixListResolverTargetArn: "ipamPrefixListResolverTargetArn",
          IpamPrefixListResolverId: "ipamPrefixListResolverId",
          OwnerId: "ownerId",
          PrefixListId: "prefixListId",
          PrefixListRegion: "prefixListRegion",
          DesiredVersion: "desiredVersion",
          LastSyncedVersion: "lastSyncedVersion",
          TrackLatestVersion: "trackLatestVersion",
          StateMessage: "stateMessage",
          State: "state",
          Tags: "tagSet",
        },
      ),
    ),
);

export type IpamPrefixListResolverTarget =
  typeof IpamPrefixListResolverTarget.Type;

export const IpamResourceDiscovery = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        IpamResourceDiscoveryId: optionalKey(Schema_String),
        IpamResourceDiscoveryArn: optionalKey(Schema_String),
        IpamResourceDiscoveryRegion: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        OperatingRegions: optionalKey(
          awsXmlList(Schema_Array(IpamOperatingRegion), "item"),
        ),
        IsDefault: optionalKey(Schema_Boolean),
        State: optionalKey(IpamResourceDiscoveryState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        OrganizationalUnitExclusions: optionalKey(
          awsXmlList(Schema_Array(IpamOrganizationalUnitExclusion), "item"),
        ),
      }).annotate({ identifier: "IpamResourceDiscovery" }),
      {
        OwnerId: "ownerId",
        IpamResourceDiscoveryId: "ipamResourceDiscoveryId",
        IpamResourceDiscoveryArn: "ipamResourceDiscoveryArn",
        IpamResourceDiscoveryRegion: "ipamResourceDiscoveryRegion",
        Description: "description",
        OperatingRegions: "operatingRegionSet",
        IsDefault: "isDefault",
        State: "state",
        Tags: "tagSet",
        OrganizationalUnitExclusions: "organizationalUnitExclusionSet",
      },
    ),
  ),
);

export type IpamResourceDiscovery = typeof IpamResourceDiscovery.Type;

export const ValidationWarning = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Errors: optionalKey(awsXmlList(Schema_Array(ValidationError), "item")),
      }).annotate({ identifier: "ValidationWarning" }),
      {
        Errors: "errorSet",
      },
    ),
  ),
);

export type ValidationWarning = typeof ValidationWarning.Type;

export const LocalGatewayRoute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DestinationCidrBlock: optionalKey(Schema_String),
        LocalGatewayVirtualInterfaceGroupId: optionalKey(Schema_String),
        Type: optionalKey(LocalGatewayRouteType),
        State: optionalKey(LocalGatewayRouteState),
        LocalGatewayRouteTableId: optionalKey(Schema_String),
        LocalGatewayRouteTableArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        OwnerId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        CoipPoolId: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        DestinationPrefixListId: optionalKey(Schema_String),
      }).annotate({ identifier: "LocalGatewayRoute" }),
      {
        DestinationCidrBlock: "destinationCidrBlock",
        LocalGatewayVirtualInterfaceGroupId:
          "localGatewayVirtualInterfaceGroupId",
        Type: "type",
        State: "state",
        LocalGatewayRouteTableId: "localGatewayRouteTableId",
        LocalGatewayRouteTableArn: "localGatewayRouteTableArn",
        OwnerId: "ownerId",
        SubnetId: "subnetId",
        CoipPoolId: "coipPoolId",
        NetworkInterfaceId: "networkInterfaceId",
        DestinationPrefixListId: "destinationPrefixListId",
      },
    ),
  ),
);

export type LocalGatewayRoute = typeof LocalGatewayRoute.Type;

export const LocalGatewayRouteTable = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LocalGatewayRouteTableId: optionalKey(Schema_String),
        LocalGatewayRouteTableArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        LocalGatewayId: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        State: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Mode: optionalKey(LocalGatewayRouteTableMode),
        StateReason: optionalKey(StateReason),
      }).annotate({ identifier: "LocalGatewayRouteTable" }),
      {
        LocalGatewayRouteTableId: "localGatewayRouteTableId",
        LocalGatewayRouteTableArn: "localGatewayRouteTableArn",
        LocalGatewayId: "localGatewayId",
        OutpostArn: "outpostArn",
        OwnerId: "ownerId",
        State: "state",
        Tags: "tagSet",
        Mode: "mode",
        StateReason: "stateReason",
      },
    ),
  ),
);

export type LocalGatewayRouteTable = typeof LocalGatewayRouteTable.Type;

export const LocalGatewayVirtualInterface = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayVirtualInterfaceId: optionalKey(Schema_String),
          LocalGatewayId: optionalKey(Schema_String),
          LocalGatewayVirtualInterfaceGroupId: optionalKey(Schema_String),
          LocalGatewayVirtualInterfaceArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          OutpostLagId: optionalKey(Schema_String),
          Vlan: optionalKey(Schema_Number.check(Schema_isFinite())),
          LocalAddress: optionalKey(Schema_String),
          PeerAddress: optionalKey(Schema_String),
          LocalBgpAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
          PeerBgpAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
          PeerBgpAsnExtended: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          OwnerId: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          ConfigurationState: optionalKey(
            LocalGatewayVirtualInterfaceConfigurationState,
          ),
        }).annotate({ identifier: "LocalGatewayVirtualInterface" }),
        {
          LocalGatewayVirtualInterfaceId: "localGatewayVirtualInterfaceId",
          LocalGatewayId: "localGatewayId",
          LocalGatewayVirtualInterfaceGroupId:
            "localGatewayVirtualInterfaceGroupId",
          LocalGatewayVirtualInterfaceArn: "localGatewayVirtualInterfaceArn",
          OutpostLagId: "outpostLagId",
          Vlan: "vlan",
          LocalAddress: "localAddress",
          PeerAddress: "peerAddress",
          LocalBgpAsn: "localBgpAsn",
          PeerBgpAsn: "peerBgpAsn",
          PeerBgpAsnExtended: "peerBgpAsnExtended",
          OwnerId: "ownerId",
          Tags: "tagSet",
          ConfigurationState: "configurationState",
        },
      ),
    ),
);

export type LocalGatewayVirtualInterface =
  typeof LocalGatewayVirtualInterface.Type;

export const LocalGatewayVirtualInterfaceGroup =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LocalGatewayVirtualInterfaceGroupId: optionalKey(Schema_String),
          LocalGatewayVirtualInterfaceIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          LocalGatewayId: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          LocalBgpAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
          LocalBgpAsnExtended: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          LocalGatewayVirtualInterfaceGroupArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          ConfigurationState: optionalKey(
            LocalGatewayVirtualInterfaceGroupConfigurationState,
          ),
        }).annotate({ identifier: "LocalGatewayVirtualInterfaceGroup" }),
        {
          LocalGatewayVirtualInterfaceGroupId:
            "localGatewayVirtualInterfaceGroupId",
          LocalGatewayVirtualInterfaceIds: "localGatewayVirtualInterfaceIdSet",
          LocalGatewayId: "localGatewayId",
          OwnerId: "ownerId",
          LocalBgpAsn: "localBgpAsn",
          LocalBgpAsnExtended: "localBgpAsnExtended",
          LocalGatewayVirtualInterfaceGroupArn:
            "localGatewayVirtualInterfaceGroupArn",
          Tags: "tagSet",
          ConfigurationState: "configurationState",
        },
      ),
    ),
  );

export type LocalGatewayVirtualInterfaceGroup =
  typeof LocalGatewayVirtualInterfaceGroup.Type;

export const ManagedPrefixList = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PrefixListId: optionalKey(Schema_String),
        AddressFamily: optionalKey(Schema_String),
        State: optionalKey(PrefixListState),
        StateMessage: optionalKey(Schema_String),
        PrefixListArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        PrefixListName: optionalKey(Schema_String),
        MaxEntries: optionalKey(Schema_Number.check(Schema_isFinite())),
        Version: optionalKey(Schema_Number.check(Schema_isFinite())),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        OwnerId: optionalKey(Schema_String),
        IpamPrefixListResolverTargetId: optionalKey(Schema_String),
        IpamPrefixListResolverSyncEnabled: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ManagedPrefixList" }),
      {
        PrefixListId: "prefixListId",
        AddressFamily: "addressFamily",
        State: "state",
        StateMessage: "stateMessage",
        PrefixListArn: "prefixListArn",
        PrefixListName: "prefixListName",
        MaxEntries: "maxEntries",
        Version: "version",
        Tags: "tagSet",
        OwnerId: "ownerId",
        IpamPrefixListResolverTargetId: "ipamPrefixListResolverTargetId",
        IpamPrefixListResolverSyncEnabled: "ipamPrefixListResolverSyncEnabled",
      },
    ),
  ),
);

export type ManagedPrefixList = typeof ManagedPrefixList.Type;

export const PacketHeaderStatement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SourceAddresses: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        DestinationAddresses: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SourcePorts: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        DestinationPorts: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SourcePrefixLists: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        DestinationPrefixLists: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Protocols: optionalKey(awsXmlList(Schema_Array(Protocol), "item")),
      }).annotate({ identifier: "PacketHeaderStatement" }),
      {
        SourceAddresses: "sourceAddressSet",
        DestinationAddresses: "destinationAddressSet",
        SourcePorts: "sourcePortSet",
        DestinationPorts: "destinationPortSet",
        SourcePrefixLists: "sourcePrefixListSet",
        DestinationPrefixLists: "destinationPrefixListSet",
        Protocols: "protocolSet",
      },
    ),
  ),
);

export type PacketHeaderStatement = typeof PacketHeaderStatement.Type;

export const NetworkInterfacePrivateIpAddress =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Association: optionalKey(NetworkInterfaceAssociation),
          Primary: optionalKey(Schema_Boolean),
          PrivateDnsName: optionalKey(Schema_String),
          PrivateIpAddress: optionalKey(Schema_String),
        }).annotate({ identifier: "NetworkInterfacePrivateIpAddress" }),
        {
          Association: "association",
          Primary: "primary",
          PrivateDnsName: "privateDnsName",
          PrivateIpAddress: "privateIpAddress",
        },
      ),
    ),
  );

export type NetworkInterfacePrivateIpAddress =
  typeof NetworkInterfacePrivateIpAddress.Type;

export const PlacementGroup = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupName: optionalKey(Schema_String),
        State: optionalKey(PlacementGroupState),
        Strategy: optionalKey(PlacementStrategy),
        PartitionCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        GroupId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        GroupArn: optionalKey(Schema_String),
        SpreadLevel: optionalKey(SpreadLevel),
        LinkedGroupId: optionalKey(Schema_String),
        Operator: optionalKey(OperatorResponse),
        ParentGroupId: optionalKey(Schema_String),
      }).annotate({ identifier: "PlacementGroup" }),
      {
        GroupName: "groupName",
        State: "state",
        Strategy: "strategy",
        PartitionCount: "partitionCount",
        GroupId: "groupId",
        Tags: "tagSet",
        GroupArn: "groupArn",
        SpreadLevel: "spreadLevel",
        LinkedGroupId: "linkedGroupId",
        Operator: "operator",
        ParentGroupId: "parentGroupId",
      },
    ),
  ),
);

export type PlacementGroup = typeof PlacementGroup.Type;

export const ReplaceRootVolumeTask = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReplaceRootVolumeTaskId: optionalKey(Schema_String),
        InstanceId: optionalKey(Schema_String),
        TaskState: optionalKey(ReplaceRootVolumeTaskState),
        StartTime: optionalKey(Schema_String),
        CompleteTime: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        ImageId: optionalKey(Schema_String),
        SnapshotId: optionalKey(Schema_String),
        DeleteReplacedRootVolume: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ReplaceRootVolumeTask" }),
      {
        ReplaceRootVolumeTaskId: "replaceRootVolumeTaskId",
        InstanceId: "instanceId",
        TaskState: "taskState",
        StartTime: "startTime",
        CompleteTime: "completeTime",
        Tags: "tagSet",
        ImageId: "imageId",
        SnapshotId: "snapshotId",
        DeleteReplacedRootVolume: "deleteReplacedRootVolume",
      },
    ),
  ),
);

export type ReplaceRootVolumeTask = typeof ReplaceRootVolumeTask.Type;

export const RouteServer = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServerId: optionalKey(Schema_String),
        AmazonSideAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
        State: optionalKey(RouteServerState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        PersistRoutesState: optionalKey(RouteServerPersistRoutesState),
        PersistRoutesDuration: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        SnsNotificationsEnabled: optionalKey(Schema_Boolean),
        SnsTopicArn: optionalKey(Schema_String),
      }).annotate({ identifier: "RouteServer" }),
      {
        RouteServerId: "routeServerId",
        AmazonSideAsn: "amazonSideAsn",
        State: "state",
        Tags: "tagSet",
        PersistRoutesState: "persistRoutesState",
        PersistRoutesDuration: "persistRoutesDuration",
        SnsNotificationsEnabled: "snsNotificationsEnabled",
        SnsTopicArn: "snsTopicArn",
      },
    ),
  ),
);

export type RouteServer = typeof RouteServer.Type;

export const RouteServerEndpoint = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServerId: optionalKey(Schema_String),
        RouteServerEndpointId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        EniId: optionalKey(Schema_String),
        EniAddress: optionalKey(Schema_String),
        State: optionalKey(RouteServerEndpointState),
        FailureReason: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "RouteServerEndpoint" }),
      {
        RouteServerId: "routeServerId",
        RouteServerEndpointId: "routeServerEndpointId",
        VpcId: "vpcId",
        SubnetId: "subnetId",
        EniId: "eniId",
        EniAddress: "eniAddress",
        State: "state",
        FailureReason: "failureReason",
        Tags: "tagSet",
      },
    ),
  ),
);

export type RouteServerEndpoint = typeof RouteServerEndpoint.Type;

export const SecondaryNetworkAcl = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SecondaryNetworkAclId: optionalKey(Schema_String),
        SecondaryNetworkAclArn: optionalKey(Schema_String),
        SecondaryNetworkId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        AddressType: optionalKey(SecondaryNetworkAclAddressType),
        State: optionalKey(SecondaryNetworkAclState),
        StateReason: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "SecondaryNetworkAcl" }),
      {
        SecondaryNetworkAclId: "secondaryNetworkAclId",
        SecondaryNetworkAclArn: "secondaryNetworkAclArn",
        SecondaryNetworkId: "secondaryNetworkId",
        OwnerId: "ownerId",
        AvailabilityZoneId: "availabilityZoneId",
        AvailabilityZone: "availabilityZone",
        AddressType: "addressType",
        State: "state",
        StateReason: "stateReason",
        Tags: "tagSet",
      },
    ),
  ),
);

export type SecondaryNetworkAcl = typeof SecondaryNetworkAcl.Type;

export const SecondaryNetworkAclAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SecondaryNetworkAclAssociationId: optionalKey(Schema_String),
          SecondaryNetworkAclAssociationArn: optionalKey(Schema_String),
          SecondaryNetworkAclId: optionalKey(Schema_String),
          SecondarySubnetId: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          State: optionalKey(SecondaryNetworkAclAssociationState),
          StateReason: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "SecondaryNetworkAclAssociation" }),
        {
          SecondaryNetworkAclAssociationId: "secondaryNetworkAclAssociationId",
          SecondaryNetworkAclAssociationArn:
            "secondaryNetworkAclAssociationArn",
          SecondaryNetworkAclId: "secondaryNetworkAclId",
          SecondarySubnetId: "secondarySubnetId",
          OwnerId: "ownerId",
          AvailabilityZoneId: "availabilityZoneId",
          AvailabilityZone: "availabilityZone",
          State: "state",
          StateReason: "stateReason",
          Tags: "tagSet",
        },
      ),
    ),
);

export type SecondaryNetworkAclAssociation =
  typeof SecondaryNetworkAclAssociation.Type;

export const SecondaryNetworkAclEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SecondaryNetworkAclId: optionalKey(Schema_String),
        RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        Protocol: optionalKey(Schema_Number.check(Schema_isFinite())),
        PortRange: optionalKey(SecondaryNetworkAclEntryPortRange),
        IcmpTypeCode: optionalKey(SecondaryNetworkAclEntryIcmpTypeCode),
        Ipv4CidrBlock: optionalKey(Schema_String),
        Ipv6CidrBlock: optionalKey(Schema_String),
        Direction: optionalKey(SecondaryNetworkAclEntryDirection),
        Action: optionalKey(SecondaryNetworkAclEntryAction),
        OwnerId: optionalKey(Schema_String),
      }).annotate({ identifier: "SecondaryNetworkAclEntry" }),
      {
        SecondaryNetworkAclId: "secondaryNetworkAclId",
        RuleNumber: "ruleNumber",
        Protocol: "protocol",
        PortRange: "portRange",
        IcmpTypeCode: "icmpTypeCode",
        Ipv4CidrBlock: "ipv4CidrBlock",
        Ipv6CidrBlock: "ipv6CidrBlock",
        Direction: "direction",
        Action: "action",
        OwnerId: "ownerId",
      },
    ),
  ),
);

export type SecondaryNetworkAclEntry = typeof SecondaryNetworkAclEntry.Type;

export const SpotDatafeedSubscription = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Bucket: optionalKey(Schema_String),
        Fault: optionalKey(SpotInstanceStateFault),
        OwnerId: optionalKey(Schema_String),
        Prefix: optionalKey(Schema_String),
        State: optionalKey(DatafeedSubscriptionState),
      }).annotate({ identifier: "SpotDatafeedSubscription" }),
      {
        Bucket: "bucket",
        Fault: "fault",
        OwnerId: "ownerId",
        Prefix: "prefix",
        State: "state",
      },
    ),
  ),
);

export type SpotDatafeedSubscription = typeof SpotDatafeedSubscription.Type;

export const SubnetCidrReservation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SubnetCidrReservationId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        Cidr: optionalKey(Schema_String),
        ReservationType: optionalKey(SubnetCidrReservationType),
        OwnerId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "SubnetCidrReservation" }),
      {
        SubnetCidrReservationId: "subnetCidrReservationId",
        SubnetId: "subnetId",
        Cidr: "cidr",
        ReservationType: "reservationType",
        OwnerId: "ownerId",
        Description: "description",
        Tags: "tagSet",
      },
    ),
  ),
);

export type SubnetCidrReservation = typeof SubnetCidrReservation.Type;

export const TrafficMirrorFilterRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TrafficMirrorFilterRuleId: optionalKey(Schema_String),
        TrafficMirrorFilterId: optionalKey(Schema_String),
        TrafficDirection: optionalKey(TrafficDirection),
        RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        RuleAction: optionalKey(TrafficMirrorRuleAction),
        Protocol: optionalKey(Schema_Number.check(Schema_isFinite())),
        DestinationPortRange: optionalKey(TrafficMirrorPortRange),
        SourcePortRange: optionalKey(TrafficMirrorPortRange),
        DestinationCidrBlock: optionalKey(Schema_String),
        SourceCidrBlock: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TrafficMirrorFilterRule" }),
      {
        TrafficMirrorFilterRuleId: "trafficMirrorFilterRuleId",
        TrafficMirrorFilterId: "trafficMirrorFilterId",
        TrafficDirection: "trafficDirection",
        RuleNumber: "ruleNumber",
        RuleAction: "ruleAction",
        Protocol: "protocol",
        DestinationPortRange: "destinationPortRange",
        SourcePortRange: "sourcePortRange",
        DestinationCidrBlock: "destinationCidrBlock",
        SourceCidrBlock: "sourceCidrBlock",
        Description: "description",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TrafficMirrorFilterRule = typeof TrafficMirrorFilterRule.Type;

export const TrafficMirrorTarget = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TrafficMirrorTargetId: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        NetworkLoadBalancerArn: optionalKey(Schema_String),
        Type: optionalKey(TrafficMirrorTargetType),
        Description: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        GatewayLoadBalancerEndpointId: optionalKey(Schema_String),
      }).annotate({ identifier: "TrafficMirrorTarget" }),
      {
        TrafficMirrorTargetId: "trafficMirrorTargetId",
        NetworkInterfaceId: "networkInterfaceId",
        NetworkLoadBalancerArn: "networkLoadBalancerArn",
        Type: "type",
        Description: "description",
        OwnerId: "ownerId",
        Tags: "tagSet",
        GatewayLoadBalancerEndpointId: "gatewayLoadBalancerEndpointId",
      },
    ),
  ),
);

export type TrafficMirrorTarget = typeof TrafficMirrorTarget.Type;

export const TransitGatewayMeteringPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMeteringPolicyId: optionalKey(Schema_String),
          TransitGatewayId: optionalKey(Schema_String),
          MiddleboxAttachmentIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          State: optionalKey(TransitGatewayMeteringPolicyState),
          UpdateEffectiveAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "TransitGatewayMeteringPolicy" }),
        {
          TransitGatewayMeteringPolicyId: "transitGatewayMeteringPolicyId",
          TransitGatewayId: "transitGatewayId",
          MiddleboxAttachmentIds: "middleboxAttachmentIdSet",
          State: "state",
          UpdateEffectiveAt: "updateEffectiveAt",
          Tags: "tagSet",
        },
      ),
    ),
);

export type TransitGatewayMeteringPolicy =
  typeof TransitGatewayMeteringPolicy.Type;

export const TransitGatewayPolicyTable = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayPolicyTableId: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayPolicyTableState),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TransitGatewayPolicyTable" }),
      {
        TransitGatewayPolicyTableId: "transitGatewayPolicyTableId",
        TransitGatewayId: "transitGatewayId",
        State: "state",
        CreationTime: "creationTime",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TransitGatewayPolicyTable = typeof TransitGatewayPolicyTable.Type;

export const TransitGatewayRouteTable = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayRouteTableId: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayRouteTableState),
        DefaultAssociationRouteTable: optionalKey(Schema_Boolean),
        DefaultPropagationRouteTable: optionalKey(Schema_Boolean),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TransitGatewayRouteTable" }),
      {
        TransitGatewayRouteTableId: "transitGatewayRouteTableId",
        TransitGatewayId: "transitGatewayId",
        State: "state",
        DefaultAssociationRouteTable: "defaultAssociationRouteTable",
        DefaultPropagationRouteTable: "defaultPropagationRouteTable",
        CreationTime: "creationTime",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TransitGatewayRouteTable = typeof TransitGatewayRouteTable.Type;

export const TransitGatewayRouteTableAnnouncement =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTableAnnouncementId: optionalKey(Schema_String),
          TransitGatewayId: optionalKey(Schema_String),
          CoreNetworkId: optionalKey(Schema_String),
          PeerTransitGatewayId: optionalKey(Schema_String),
          PeerCoreNetworkId: optionalKey(Schema_String),
          PeeringAttachmentId: optionalKey(Schema_String),
          AnnouncementDirection: optionalKey(
            TransitGatewayRouteTableAnnouncementDirection,
          ),
          TransitGatewayRouteTableId: optionalKey(Schema_String),
          State: optionalKey(TransitGatewayRouteTableAnnouncementState),
          CreationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "TransitGatewayRouteTableAnnouncement" }),
        {
          TransitGatewayRouteTableAnnouncementId:
            "transitGatewayRouteTableAnnouncementId",
          TransitGatewayId: "transitGatewayId",
          CoreNetworkId: "coreNetworkId",
          PeerTransitGatewayId: "peerTransitGatewayId",
          PeerCoreNetworkId: "peerCoreNetworkId",
          PeeringAttachmentId: "peeringAttachmentId",
          AnnouncementDirection: "announcementDirection",
          TransitGatewayRouteTableId: "transitGatewayRouteTableId",
          State: "state",
          CreationTime: "creationTime",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type TransitGatewayRouteTableAnnouncement =
  typeof TransitGatewayRouteTableAnnouncement.Type;

export const VirtualEdgeNetworkGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VirtualEdgeNetworkGatewayId: optionalKey(Schema_String),
        VirtualEdgeNetworkGatewayArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        SecondaryNetworkId: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        State: optionalKey(VirtualEdgeNetworkGatewayState),
        StateReason: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "VirtualEdgeNetworkGateway" }),
      {
        VirtualEdgeNetworkGatewayId: "virtualEdgeNetworkGatewayId",
        VirtualEdgeNetworkGatewayArn: "virtualEdgeNetworkGatewayArn",
        OwnerId: "ownerId",
        SecondaryNetworkId: "secondaryNetworkId",
        AvailabilityZoneId: "availabilityZoneId",
        AvailabilityZone: "availabilityZone",
        State: "state",
        StateReason: "stateReason",
        Tags: "tagSet",
      },
    ),
  ),
);

export type VirtualEdgeNetworkGateway = typeof VirtualEdgeNetworkGateway.Type;

export const VirtualEdgeNetworkGatewayAllowedAdvertisement =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayId: optionalKey(Schema_String),
          IpamPoolId: optionalKey(Schema_String),
          Ipv4CidrBlock: optionalKey(Schema_String),
          Ipv6CidrBlock: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          State: optionalKey(
            VirtualEdgeNetworkGatewayAllowedAdvertisementState,
          ),
          StateReason: optionalKey(Schema_String),
          Types: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayAllowedAdvertisementType),
              "item",
            ),
          ),
        }).annotate({
          identifier: "VirtualEdgeNetworkGatewayAllowedAdvertisement",
        }),
        {
          VirtualEdgeNetworkGatewayId: "virtualEdgeNetworkGatewayId",
          IpamPoolId: "ipamPoolId",
          Ipv4CidrBlock: "ipv4CidrBlock",
          Ipv6CidrBlock: "ipv6CidrBlock",
          OwnerId: "ownerId",
          State: "state",
          StateReason: "stateReason",
          Types: "typeSet",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayAllowedAdvertisement =
  typeof VirtualEdgeNetworkGatewayAllowedAdvertisement.Type;

export const VirtualEdgeNetworkGatewayRouteTable =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRouteTableId: optionalKey(Schema_String),
          VirtualEdgeNetworkGatewayRouteTableArn: optionalKey(Schema_String),
          VirtualEdgeNetworkGatewayId: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          AddressType: optionalKey(
            VirtualEdgeNetworkGatewayRouteTableAddressType,
          ),
          AvailabilityZoneId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          State: optionalKey(VirtualEdgeNetworkGatewayRouteTableState),
          StateReason: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteTable" }),
        {
          VirtualEdgeNetworkGatewayRouteTableId:
            "virtualEdgeNetworkGatewayRouteTableId",
          VirtualEdgeNetworkGatewayRouteTableArn:
            "virtualEdgeNetworkGatewayRouteTableArn",
          VirtualEdgeNetworkGatewayId: "virtualEdgeNetworkGatewayId",
          OwnerId: "ownerId",
          AddressType: "addressType",
          AvailabilityZoneId: "availabilityZoneId",
          AvailabilityZone: "availabilityZone",
          State: "state",
          StateReason: "stateReason",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayRouteTable =
  typeof VirtualEdgeNetworkGatewayRouteTable.Type;

export const VirtualEdgeNetworkGatewayRouteFibEntry =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv4DestinationCidrBlock: optionalKey(Schema_String),
          Ipv6DestinationCidrBlock: optionalKey(Schema_String),
          TargetType: optionalKey(VirtualEdgeNetworkGatewayRouteTargetType),
          Targets: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteTarget),
              "item",
            ),
          ),
          Mtu: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteFibEntry" }),
        {
          Ipv4DestinationCidrBlock: "ipv4DestinationCidrBlock",
          Ipv6DestinationCidrBlock: "ipv6DestinationCidrBlock",
          TargetType: "targetType",
          Targets: "targetSet",
          Mtu: "mtu",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayRouteFibEntry =
  typeof VirtualEdgeNetworkGatewayRouteFibEntry.Type;

export const VirtualEdgeNetworkGatewayRoute = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRouteTableId: optionalKey(Schema_String),
          Ipv4DestinationCidrBlock: optionalKey(Schema_String),
          Ipv6DestinationCidrBlock: optionalKey(Schema_String),
          TargetType: optionalKey(VirtualEdgeNetworkGatewayRouteTargetType),
          Targets: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteTarget),
              "item",
            ),
          ),
          ReachabilityScopes: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteReachabilityScope),
              "item",
            ),
          ),
          RoutePreference: optionalKey(Schema_Number.check(Schema_isFinite())),
          Mtu: optionalKey(Schema_Number.check(Schema_isFinite())),
          OwnerId: optionalKey(Schema_String),
        }).annotate({ identifier: "VirtualEdgeNetworkGatewayRoute" }),
        {
          VirtualEdgeNetworkGatewayRouteTableId:
            "virtualEdgeNetworkGatewayRouteTableId",
          Ipv4DestinationCidrBlock: "ipv4DestinationCidrBlock",
          Ipv6DestinationCidrBlock: "ipv6DestinationCidrBlock",
          TargetType: "targetType",
          Targets: "targetSet",
          ReachabilityScopes: "reachabilityScopeSet",
          RoutePreference: "routePreference",
          Mtu: "mtu",
          OwnerId: "ownerId",
        },
      ),
    ),
);

export type VirtualEdgeNetworkGatewayRoute =
  typeof VirtualEdgeNetworkGatewayRoute.Type;

export const MultiAvailabilityZoneVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ConfigurationType: optionalKey(MultiAzConfigurationType),
          StandbyAvailabilityZones: optionalKey(
            awsXmlList(Schema_Array(StandbyVolumeAvailabilityZone), "item"),
          ),
        }).annotate({ identifier: "MultiAvailabilityZoneVolumeConfiguration" }),
        {
          ConfigurationType: "configurationType",
          StandbyAvailabilityZones: "standbyAvailabilityZoneSet",
        },
      ),
    ),
  );

export type MultiAvailabilityZoneVolumeConfiguration =
  typeof MultiAvailabilityZoneVolumeConfiguration.Type;

export const VpcBlockPublicAccessExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ExclusionId: optionalKey(Schema_String),
          InternetGatewayExclusionMode: optionalKey(
            InternetGatewayExclusionMode,
          ),
          ResourceArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          State: optionalKey(VpcBlockPublicAccessExclusionState),
          Reason: optionalKey(Schema_String),
          CreationTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          LastUpdateTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DeletionTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "VpcBlockPublicAccessExclusion" }),
        {
          ExclusionId: "exclusionId",
          InternetGatewayExclusionMode: "internetGatewayExclusionMode",
          ResourceArn: "resourceArn",
          State: "state",
          Reason: "reason",
          CreationTimestamp: "creationTimestamp",
          LastUpdateTimestamp: "lastUpdateTimestamp",
          DeletionTimestamp: "deletionTimestamp",
          Tags: "tagSet",
        },
      ),
    ),
);

export type VpcBlockPublicAccessExclusion =
  typeof VpcBlockPublicAccessExclusion.Type;

export const VpcEndpointAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Id: optionalKey(Schema_String),
        VpcEndpointId: optionalKey(Schema_String),
        ServiceNetworkArn: optionalKey(Schema_String),
        ServiceNetworkName: optionalKey(Schema_String),
        AssociatedResourceAccessibility: optionalKey(Schema_String),
        FailureReason: optionalKey(Schema_String),
        FailureCode: optionalKey(Schema_String),
        DnsEntry: optionalKey(DnsEntry),
        PrivateDnsEntry: optionalKey(DnsEntry),
        AssociatedResourceArn: optionalKey(Schema_String),
        ResourceConfigurationGroupArn: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "VpcEndpointAssociation" }),
      {
        Id: "id",
        VpcEndpointId: "vpcEndpointId",
        ServiceNetworkArn: "serviceNetworkArn",
        ServiceNetworkName: "serviceNetworkName",
        AssociatedResourceAccessibility: "associatedResourceAccessibility",
        FailureReason: "failureReason",
        FailureCode: "failureCode",
        DnsEntry: "dnsEntry",
        PrivateDnsEntry: "privateDnsEntry",
        AssociatedResourceArn: "associatedResourceArn",
        ResourceConfigurationGroupArn: "resourceConfigurationGroupArn",
        Tags: "tagSet",
      },
    ),
  ),
);

export type VpcEndpointAssociation = typeof VpcEndpointAssociation.Type;

export const ConnectionNotification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ConnectionNotificationId: optionalKey(Schema_String),
        ServiceId: optionalKey(Schema_String),
        VpcEndpointId: optionalKey(Schema_String),
        ConnectionNotificationType: optionalKey(ConnectionNotificationType),
        ConnectionNotificationArn: optionalKey(Schema_String),
        ConnectionEvents: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        ConnectionNotificationState: optionalKey(ConnectionNotificationState),
        ServiceRegion: optionalKey(Schema_String),
      }).annotate({ identifier: "ConnectionNotification" }),
      {
        ConnectionNotificationId: "connectionNotificationId",
        ServiceId: "serviceId",
        VpcEndpointId: "vpcEndpointId",
        ConnectionNotificationType: "connectionNotificationType",
        ConnectionNotificationArn: "connectionNotificationArn",
        ConnectionEvents: "connectionEvents",
        ConnectionNotificationState: "connectionNotificationState",
        ServiceRegion: "serviceRegion",
      },
    ),
  ),
);

export type ConnectionNotification = typeof ConnectionNotification.Type;

export const DeleteFleetSuccessItem = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CurrentFleetState: optionalKey(FleetStateCode),
        PreviousFleetState: optionalKey(FleetStateCode),
        FleetId: optionalKey(Schema_String),
      }).annotate({ identifier: "DeleteFleetSuccessItem" }),
      {
        CurrentFleetState: "currentFleetState",
        PreviousFleetState: "previousFleetState",
        FleetId: "fleetId",
      },
    ),
  ),
);

export type DeleteFleetSuccessItem = typeof DeleteFleetSuccessItem.Type;

export const Byoasn = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Asn: optionalKey(Schema_String),
        IpamId: optionalKey(Schema_String),
        StatusMessage: optionalKey(Schema_String),
        State: optionalKey(AsnState),
      }).annotate({ identifier: "Byoasn" }),
      {
        Asn: "asn",
        IpamId: "ipamId",
        StatusMessage: "statusMessage",
        State: "state",
      },
    ),
  ),
);

export type Byoasn = typeof Byoasn.Type;

export const DeleteSnapshotReturnCode = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SnapshotId: optionalKey(Schema_String),
        ReturnCode: optionalKey(SnapshotReturnCodes),
      }).annotate({ identifier: "DeleteSnapshotReturnCode" }),
      {
        SnapshotId: "snapshotId",
        ReturnCode: "returnCode",
      },
    ),
  ),
);

export type DeleteSnapshotReturnCode = typeof DeleteSnapshotReturnCode.Type;

export const AccountAttribute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AttributeName: optionalKey(Schema_String),
        AttributeValues: optionalKey(
          awsXmlList(Schema_Array(AccountAttributeValue), "item"),
        ),
      }).annotate({ identifier: "AccountAttribute" }),
      {
        AttributeName: "attributeName",
        AttributeValues: "attributeValueSet",
      },
    ),
  ),
);

export type AccountAttribute = typeof AccountAttribute.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationId: optionalKey(Schema_String),
        AssociationId: optionalKey(Schema_String),
        Domain: optionalKey(DomainType),
        NetworkInterfaceId: optionalKey(Schema_String),
        NetworkInterfaceOwnerId: optionalKey(Schema_String),
        PrivateIpAddress: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        PublicIpv4Pool: optionalKey(Schema_String),
        NetworkBorderGroup: optionalKey(Schema_String),
        CustomerOwnedIp: optionalKey(Schema_String),
        CustomerOwnedIpv4Pool: optionalKey(Schema_String),
        CarrierIp: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        ServiceManaged: optionalKey(ServiceManaged),
        InstanceId: optionalKey(Schema_String),
        PublicIp: optionalKey(Schema_String),
      }).annotate({ identifier: "Address" }),
      {
        AllocationId: "allocationId",
        AssociationId: "associationId",
        Domain: "domain",
        NetworkInterfaceId: "networkInterfaceId",
        NetworkInterfaceOwnerId: "networkInterfaceOwnerId",
        PrivateIpAddress: "privateIpAddress",
        Tags: "tagSet",
        PublicIpv4Pool: "publicIpv4Pool",
        NetworkBorderGroup: "networkBorderGroup",
        CustomerOwnedIp: "customerOwnedIp",
        CustomerOwnedIpv4Pool: "customerOwnedIpv4Pool",
        CarrierIp: "carrierIp",
        SubnetId: "subnetId",
        ServiceManaged: "serviceManaged",
        InstanceId: "instanceId",
        PublicIp: "publicIp",
      },
    ),
  ),
);

export type Address = typeof Address.Type;

export const AddressAttribute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PublicIp: optionalKey(Schema_String),
        AllocationId: optionalKey(Schema_String),
        PtrRecord: optionalKey(Schema_String),
        PtrRecordUpdate: optionalKey(PtrUpdateStatus),
      }).annotate({ identifier: "AddressAttribute" }),
      {
        PublicIp: "publicIp",
        AllocationId: "allocationId",
        PtrRecord: "ptrRecord",
        PtrRecordUpdate: "ptrRecordUpdate",
      },
    ),
  ),
);

export type AddressAttribute = typeof AddressAttribute.Type;

export const ApplicationStatusCheckAssociationObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ApplicationStatusCheckId: optionalKey(Schema_String),
          AssociationType: optionalKey(AssociationTypeEnum),
          Key: optionalKey(Schema_String),
          Value: optionalKey(Schema_String),
        }).annotate({ identifier: "ApplicationStatusCheckAssociationObject" }),
        {
          ApplicationStatusCheckId: "applicationStatusCheckId",
          AssociationType: "associationType",
          Key: "key",
          Value: "value",
        },
      ),
    ),
  );

export type ApplicationStatusCheckAssociationObject =
  typeof ApplicationStatusCheckAssociationObject.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OptInStatus: optionalKey(AvailabilityZoneOptInStatus),
        Messages: optionalKey(
          awsXmlList(Schema_Array(AvailabilityZoneMessage), "item"),
        ),
        RegionName: optionalKey(Schema_String),
        ZoneName: optionalKey(Schema_String),
        ZoneId: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        NetworkBorderGroup: optionalKey(Schema_String),
        ZoneType: optionalKey(Schema_String),
        ParentZoneName: optionalKey(Schema_String),
        ParentZoneId: optionalKey(Schema_String),
        GroupLongName: optionalKey(Schema_String),
        Geography: optionalKey(
          awsXmlList(Schema_Array(AvailabilityZoneGeography), "item"),
        ),
        SubGeography: optionalKey(
          awsXmlList(Schema_Array(AvailabilityZoneSubGeography), "item"),
        ),
        State: optionalKey(AvailabilityZoneState),
      }).annotate({ identifier: "AvailabilityZone" }),
      {
        OptInStatus: "optInStatus",
        Messages: "messageSet",
        RegionName: "regionName",
        ZoneName: "zoneName",
        ZoneId: "zoneId",
        GroupName: "groupName",
        NetworkBorderGroup: "networkBorderGroup",
        ZoneType: "zoneType",
        ParentZoneName: "parentZoneName",
        ParentZoneId: "parentZoneId",
        GroupLongName: "groupLongName",
        Geography: "geographySet",
        SubGeography: "subGeographySet",
        State: "zoneState",
      },
    ),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Source: optionalKey(Schema_String),
        Destination: optionalKey(Schema_String),
        Metric: optionalKey(MetricType),
        Statistic: optionalKey(StatisticType),
        Period: optionalKey(PeriodType),
      }).annotate({ identifier: "Subscription" }),
      {
        Source: "source",
        Destination: "destination",
        Metric: "metric",
        Statistic: "statistic",
        Period: "period",
      },
    ),
  ),
);

export type Subscription = typeof Subscription.Type;

export const CapacityBlockExtension = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityReservationId: optionalKey(Schema_String),
        InstanceType: optionalKey(Schema_String),
        InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        CapacityBlockExtensionOfferingId: optionalKey(Schema_String),
        CapacityBlockExtensionDurationHours: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        CapacityBlockExtensionStatus: optionalKey(CapacityBlockExtensionStatus),
        CapacityBlockExtensionPurchaseDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        CapacityBlockExtensionStartDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        CapacityBlockExtensionEndDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        UpfrontFee: optionalKey(Schema_String),
        CurrencyCode: optionalKey(Schema_String),
        ZoneType: optionalKey(Schema_String),
      }).annotate({ identifier: "CapacityBlockExtension" }),
      {
        CapacityReservationId: "capacityReservationId",
        InstanceType: "instanceType",
        InstanceCount: "instanceCount",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        CapacityBlockExtensionOfferingId: "capacityBlockExtensionOfferingId",
        CapacityBlockExtensionDurationHours:
          "capacityBlockExtensionDurationHours",
        CapacityBlockExtensionStatus: "capacityBlockExtensionStatus",
        CapacityBlockExtensionPurchaseDate:
          "capacityBlockExtensionPurchaseDate",
        CapacityBlockExtensionStartDate: "capacityBlockExtensionStartDate",
        CapacityBlockExtensionEndDate: "capacityBlockExtensionEndDate",
        UpfrontFee: "upfrontFee",
        CurrencyCode: "currencyCode",
        ZoneType: "zoneType",
      },
    ),
  ),
);

export type CapacityBlockExtension = typeof CapacityBlockExtension.Type;

export const CapacityBlockOffering = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityBlockOfferingId: optionalKey(Schema_String),
        InstanceType: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        CapacityBlockDurationHours: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        UpfrontFee: optionalKey(Schema_String),
        CurrencyCode: optionalKey(Schema_String),
        Tenancy: optionalKey(CapacityReservationTenancy),
        UltraserverType: optionalKey(Schema_String),
        UltraserverCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        CapacityBlockDurationMinutes: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ZoneType: optionalKey(Schema_String),
        CapacityBlockOfferingSegments: optionalKey(
          awsXmlList(
            Schema_Array(CapacityBlockOfferingSegment).check(
              isMinLength(0),
              isMaxLength(10),
            ),
            "item",
          ),
        ),
      }).annotate({ identifier: "CapacityBlockOffering" }),
      {
        CapacityBlockOfferingId: "capacityBlockOfferingId",
        InstanceType: "instanceType",
        AvailabilityZone: "availabilityZone",
        InstanceCount: "instanceCount",
        StartDate: "startDate",
        EndDate: "endDate",
        CapacityBlockDurationHours: "capacityBlockDurationHours",
        UpfrontFee: "upfrontFee",
        CurrencyCode: "currencyCode",
        Tenancy: "tenancy",
        UltraserverType: "ultraserverType",
        UltraserverCount: "ultraserverCount",
        CapacityBlockDurationMinutes: "capacityBlockDurationMinutes",
        ZoneType: "zoneType",
        CapacityBlockOfferingSegments: "capacityBlockOfferingSegmentSet",
      },
    ),
  ),
);

export type CapacityBlockOffering = typeof CapacityBlockOffering.Type;

export const CapacityBlockStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityBlockId: optionalKey(Schema_String),
        InterconnectStatus: optionalKey(CapacityBlockInterconnectStatus),
        TotalCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
        TotalAvailableCapacity: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        TotalUnavailableCapacity: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        CapacityReservationStatuses: optionalKey(
          awsXmlList(Schema_Array(CapacityReservationStatus), "item"),
        ),
      }).annotate({ identifier: "CapacityBlockStatus" }),
      {
        CapacityBlockId: "capacityBlockId",
        InterconnectStatus: "interconnectStatus",
        TotalCapacity: "totalCapacity",
        TotalAvailableCapacity: "totalAvailableCapacity",
        TotalUnavailableCapacity: "totalUnavailableCapacity",
        CapacityReservationStatuses: "capacityReservationStatusSet",
      },
    ),
  ),
);

export type CapacityBlockStatus = typeof CapacityBlockStatus.Type;

export const CapacityBlock = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityBlockId: optionalKey(Schema_String),
        UltraserverType: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        CapacityReservationIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        CreateDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        State: optionalKey(CapacityBlockResourceState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "CapacityBlock" }),
      {
        CapacityBlockId: "capacityBlockId",
        UltraserverType: "ultraserverType",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        CapacityReservationIds: "capacityReservationIdSet",
        StartDate: "startDate",
        EndDate: "endDate",
        CreateDate: "createDate",
        State: "state",
        Tags: "tagSet",
      },
    ),
  ),
);

export type CapacityBlock = typeof CapacityBlock.Type;

export const CapacityManagerDataExportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityManagerDataExportId: optionalKey(Schema_String),
          S3BucketName: optionalKey(Schema_String),
          S3BucketPrefix: optionalKey(Schema_String),
          Schedule: optionalKey(Schedule),
          OutputFormat: optionalKey(OutputFormat),
          CreateTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          LatestDeliveryStatus: optionalKey(CapacityManagerDataExportStatus),
          LatestDeliveryStatusMessage: optionalKey(Schema_String),
          LatestDeliveryS3LocationUri: optionalKey(Schema_String),
          LatestDeliveryTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "CapacityManagerDataExportResponse" }),
        {
          CapacityManagerDataExportId: "capacityManagerDataExportId",
          S3BucketName: "s3BucketName",
          S3BucketPrefix: "s3BucketPrefix",
          Schedule: "schedule",
          OutputFormat: "outputFormat",
          CreateTime: "createTime",
          LatestDeliveryStatus: "latestDeliveryStatus",
          LatestDeliveryStatusMessage: "latestDeliveryStatusMessage",
          LatestDeliveryS3LocationUri: "latestDeliveryS3LocationUri",
          LatestDeliveryTime: "latestDeliveryTime",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type CapacityManagerDataExportResponse =
  typeof CapacityManagerDataExportResponse.Type;

export const DeclarativePoliciesReport = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReportId: optionalKey(Schema_String),
        S3Bucket: optionalKey(Schema_String),
        S3Prefix: optionalKey(Schema_String),
        TargetId: optionalKey(Schema_String),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Status: optionalKey(ReportState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "DeclarativePoliciesReport" }),
      {
        ReportId: "reportId",
        S3Bucket: "s3Bucket",
        S3Prefix: "s3Prefix",
        TargetId: "targetId",
        StartTime: "startTime",
        EndTime: "endTime",
        Status: "status",
        Tags: "tagSet",
      },
    ),
  ),
);

export type DeclarativePoliciesReport = typeof DeclarativePoliciesReport.Type;

export const DescribeFastSnapshotRestoreSuccessItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SnapshotId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          State: optionalKey(FastSnapshotRestoreStateCode),
          StateTransitionReason: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          OwnerAlias: optionalKey(Schema_String),
          EnablingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          OptimizingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EnabledTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DisablingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DisabledTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "DescribeFastSnapshotRestoreSuccessItem" }),
        {
          SnapshotId: "snapshotId",
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          State: "state",
          StateTransitionReason: "stateTransitionReason",
          OwnerId: "ownerId",
          OwnerAlias: "ownerAlias",
          EnablingTime: "enablingTime",
          OptimizingTime: "optimizingTime",
          EnabledTime: "enabledTime",
          DisablingTime: "disablingTime",
          DisabledTime: "disabledTime",
        },
      ),
    ),
  );

export type DescribeFastSnapshotRestoreSuccessItem =
  typeof DescribeFastSnapshotRestoreSuccessItem.Type;

export const DisableFastSnapshotRestoreSuccessItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SnapshotId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          State: optionalKey(FastSnapshotRestoreStateCode),
          StateTransitionReason: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          OwnerAlias: optionalKey(Schema_String),
          EnablingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          OptimizingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EnabledTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DisablingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DisabledTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "DisableFastSnapshotRestoreSuccessItem" }),
        {
          SnapshotId: "snapshotId",
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          State: "state",
          StateTransitionReason: "stateTransitionReason",
          OwnerId: "ownerId",
          OwnerAlias: "ownerAlias",
          EnablingTime: "enablingTime",
          OptimizingTime: "optimizingTime",
          EnabledTime: "enabledTime",
          DisablingTime: "disablingTime",
          DisabledTime: "disabledTime",
        },
      ),
    ),
  );

export type DisableFastSnapshotRestoreSuccessItem =
  typeof DisableFastSnapshotRestoreSuccessItem.Type;

export const EnableFastSnapshotRestoreSuccessItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SnapshotId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          State: optionalKey(FastSnapshotRestoreStateCode),
          StateTransitionReason: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          OwnerAlias: optionalKey(Schema_String),
          EnablingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          OptimizingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EnabledTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DisablingTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DisabledTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "EnableFastSnapshotRestoreSuccessItem" }),
        {
          SnapshotId: "snapshotId",
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          State: "state",
          StateTransitionReason: "stateTransitionReason",
          OwnerId: "ownerId",
          OwnerAlias: "ownerAlias",
          EnablingTime: "enablingTime",
          OptimizingTime: "optimizingTime",
          EnabledTime: "enabledTime",
          DisablingTime: "disablingTime",
          DisabledTime: "disabledTime",
        },
      ),
    ),
  );

export type EnableFastSnapshotRestoreSuccessItem =
  typeof EnableFastSnapshotRestoreSuccessItem.Type;

export const HistoryRecordEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EventInformation: optionalKey(EventInformation),
        EventType: optionalKey(FleetEventType),
        Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
      }).annotate({ identifier: "HistoryRecordEntry" }),
      {
        EventInformation: "eventInformation",
        EventType: "eventType",
        Timestamp: "timestamp",
      },
    ),
  ),
);

export type HistoryRecordEntry = typeof HistoryRecordEntry.Type;

export const ActiveInstance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        InstanceType: optionalKey(Schema_String),
        SpotInstanceRequestId: optionalKey(Schema_String),
        InstanceHealth: optionalKey(InstanceHealthStatus),
      }).annotate({ identifier: "ActiveInstance" }),
      {
        InstanceId: "instanceId",
        InstanceType: "instanceType",
        SpotInstanceRequestId: "spotInstanceRequestId",
        InstanceHealth: "instanceHealth",
      },
    ),
  ),
);

export type ActiveInstance = typeof ActiveInstance.Type;

export const HostOffering = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CurrencyCode: optionalKey(CurrencyCodeValues),
        Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
        HourlyPrice: optionalKey(Schema_String),
        InstanceFamily: optionalKey(Schema_String),
        OfferingId: optionalKey(Schema_String),
        PaymentOption: optionalKey(PaymentOption),
        UpfrontPrice: optionalKey(Schema_String),
      }).annotate({ identifier: "HostOffering" }),
      {
        CurrencyCode: "currencyCode",
        Duration: "duration",
        HourlyPrice: "hourlyPrice",
        InstanceFamily: "instanceFamily",
        OfferingId: "offeringId",
        PaymentOption: "paymentOption",
        UpfrontPrice: "upfrontPrice",
      },
    ),
  ),
);

export type HostOffering = typeof HostOffering.Type;

export const Purchase = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CurrencyCode: optionalKey(CurrencyCodeValues),
        Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
        HostIdSet: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        HostReservationId: optionalKey(Schema_String),
        HourlyPrice: optionalKey(Schema_String),
        InstanceFamily: optionalKey(Schema_String),
        PaymentOption: optionalKey(PaymentOption),
        UpfrontPrice: optionalKey(Schema_String),
      }).annotate({ identifier: "Purchase" }),
      {
        CurrencyCode: "currencyCode",
        Duration: "duration",
        HostIdSet: "hostIdSet",
        HostReservationId: "hostReservationId",
        HourlyPrice: "hourlyPrice",
        InstanceFamily: "instanceFamily",
        PaymentOption: "paymentOption",
        UpfrontPrice: "upfrontPrice",
      },
    ),
  ),
);

export type Purchase = typeof Purchase.Type;

export const HostReservation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        CurrencyCode: optionalKey(CurrencyCodeValues),
        Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
        End: optionalKey(Schema_String.annotate({ format: "date-time" })),
        HostIdSet: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        HostReservationId: optionalKey(Schema_String),
        HourlyPrice: optionalKey(Schema_String),
        InstanceFamily: optionalKey(Schema_String),
        OfferingId: optionalKey(Schema_String),
        PaymentOption: optionalKey(PaymentOption),
        Start: optionalKey(Schema_String.annotate({ format: "date-time" })),
        State: optionalKey(ReservationState),
        UpfrontPrice: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "HostReservation" }),
      {
        Count: "count",
        CurrencyCode: "currencyCode",
        Duration: "duration",
        End: "end",
        HostIdSet: "hostIdSet",
        HostReservationId: "hostReservationId",
        HourlyPrice: "hourlyPrice",
        InstanceFamily: "instanceFamily",
        OfferingId: "offeringId",
        PaymentOption: "paymentOption",
        Start: "start",
        State: "state",
        UpfrontPrice: "upfrontPrice",
        Tags: "tagSet",
      },
    ),
  ),
);

export type HostReservation = typeof HostReservation.Type;

export const LaunchPermission = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OrganizationArn: optionalKey(Schema_String),
        OrganizationalUnitArn: optionalKey(Schema_String),
        UserId: optionalKey(Schema_String),
        Group: optionalKey(PermissionGroup),
      }).annotate({ identifier: "LaunchPermission" }),
      {
        OrganizationArn: "organizationArn",
        OrganizationalUnitArn: "organizationalUnitArn",
        UserId: "userId",
        Group: "group",
      },
    ),
  ),
);

export type LaunchPermission = typeof LaunchPermission.Type;

export const CreateVolumePermission = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        UserId: optionalKey(Schema_String),
        Group: optionalKey(PermissionGroup),
      }).annotate({ identifier: "CreateVolumePermission" }),
      {
        UserId: "userId",
        Group: "group",
      },
    ),
  ),
);

export type CreateVolumePermission = typeof CreateVolumePermission.Type;

export const LoadPermission = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        UserId: optionalKey(Schema_String),
        Group: optionalKey(PermissionGroup),
      }).annotate({ identifier: "LoadPermission" }),
      {
        UserId: "userId",
        Group: "group",
      },
    ),
  ),
);

export type LoadPermission = typeof LoadPermission.Type;

export const ProductCode = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ProductCodeId: optionalKey(Schema_String),
        ProductCodeType: optionalKey(ProductCodeValues),
      }).annotate({ identifier: "ProductCode" }),
      {
        ProductCodeId: "productCode",
        ProductCodeType: "type",
      },
    ),
  ),
);

export type ProductCode = typeof ProductCode.Type;

export const ImageReference = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageId: optionalKey(Schema_String),
        ResourceType: optionalKey(ImageReferenceResourceType),
        Arn: optionalKey(Schema_String),
      }).annotate({ identifier: "ImageReference" }),
      {
        ImageId: "imageId",
        ResourceType: "resourceType",
        Arn: "arn",
      },
    ),
  ),
);

export type ImageReference = typeof ImageReference.Type;

export const ImageMetadata = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageId: optionalKey(Schema_String),
        Name: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        State: optionalKey(ImageState),
        ImageOwnerAlias: optionalKey(Schema_String),
        CreationDate: optionalKey(Schema_String),
        DeprecationTime: optionalKey(Schema_String),
        ImageAllowed: optionalKey(Schema_Boolean),
        IsPublic: optionalKey(Schema_Boolean),
        ImageWatermarks: optionalKey(
          awsXmlList(Schema_Array(ImageWatermark), "item"),
        ),
      }).annotate({ identifier: "ImageMetadata" }),
      {
        ImageId: "imageId",
        Name: "name",
        OwnerId: "imageOwnerId",
        State: "imageState",
        ImageOwnerAlias: "imageOwnerAlias",
        CreationDate: "creationDate",
        DeprecationTime: "deprecationTime",
        ImageAllowed: "imageAllowed",
        IsPublic: "isPublic",
        ImageWatermarks: "imageWatermarkSet",
      },
    ),
  ),
);

export type ImageMetadata = typeof ImageMetadata.Type;

export const RegisteredInstance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        SqlServerLicenseUsage: optionalKey(SqlServerLicenseUsage),
        HaStatus: optionalKey(HaStatus),
        ProcessingStatus: optionalKey(Schema_String),
        LastUpdatedTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        SqlServerCredentials: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "RegisteredInstance" }),
      {
        InstanceId: "instanceId",
        SqlServerLicenseUsage: "sqlServerLicenseUsage",
        HaStatus: "haStatus",
        ProcessingStatus: "processingStatus",
        LastUpdatedTime: "lastUpdatedTime",
        SqlServerCredentials: "sqlServerCredentials",
        Tags: "tagSet",
      },
    ),
  ),
);

export type RegisteredInstance = typeof RegisteredInstance.Type;

export const InstanceTypeOffering = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceType: optionalKey(InstanceType),
        LocationType: optionalKey(LocationType),
        Location: optionalKey(Schema_String),
      }).annotate({ identifier: "InstanceTypeOffering" }),
      {
        InstanceType: "instanceType",
        LocationType: "locationType",
        Location: "location",
      },
    ),
  ),
);

export type InstanceTypeOffering = typeof InstanceTypeOffering.Type;

export const Ipv6Pool = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PoolId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        PoolCidrBlocks: optionalKey(
          awsXmlList(Schema_Array(PoolCidrBlock), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "Ipv6Pool" }),
      {
        PoolId: "poolId",
        Description: "description",
        PoolCidrBlocks: "poolCidrBlockSet",
        Tags: "tagSet",
      },
    ),
  ),
);

export type Ipv6Pool = typeof Ipv6Pool.Type;

export const KeyPairInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        KeyPairId: optionalKey(Schema_String),
        KeyType: optionalKey(KeyType),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        PublicKey: optionalKey(Schema_String),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        KeyName: optionalKey(Schema_String),
        KeyFingerprint: optionalKey(Schema_String),
      }).annotate({ identifier: "KeyPairInfo" }),
      {
        KeyPairId: "keyPairId",
        KeyType: "keyType",
        Tags: "tagSet",
        PublicKey: "publicKey",
        CreateTime: "createTime",
        KeyName: "keyName",
        KeyFingerprint: "keyFingerprint",
      },
    ),
  ),
);

export type KeyPairInfo = typeof KeyPairInfo.Type;

export const MovingAddressStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MoveStatus: optionalKey(MoveStatus),
        PublicIp: optionalKey(Schema_String),
      }).annotate({ identifier: "MovingAddressStatus" }),
      {
        MoveStatus: "moveStatus",
        PublicIp: "publicIp",
      },
    ),
  ),
);

export type MovingAddressStatus = typeof MovingAddressStatus.Type;

export const NetworkInsightsAccessScopeAnalysis =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeAnalysisId: optionalKey(Schema_String),
          NetworkInsightsAccessScopeAnalysisArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          NetworkInsightsAccessScopeId: optionalKey(Schema_String),
          Status: optionalKey(AnalysisStatus),
          StatusMessage: optionalKey(Schema_String),
          WarningMessage: optionalKey(Schema_String),
          StartDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
          FindingsFound: optionalKey(FindingsFound),
          AnalyzedEniCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "NetworkInsightsAccessScopeAnalysis" }),
        {
          NetworkInsightsAccessScopeAnalysisId:
            "networkInsightsAccessScopeAnalysisId",
          NetworkInsightsAccessScopeAnalysisArn:
            "networkInsightsAccessScopeAnalysisArn",
          NetworkInsightsAccessScopeId: "networkInsightsAccessScopeId",
          Status: "status",
          StatusMessage: "statusMessage",
          WarningMessage: "warningMessage",
          StartDate: "startDate",
          EndDate: "endDate",
          FindingsFound: "findingsFound",
          AnalyzedEniCount: "analyzedEniCount",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type NetworkInsightsAccessScopeAnalysis =
  typeof NetworkInsightsAccessScopeAnalysis.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OptInStatus: optionalKey(Schema_String),
        Geography: optionalKey(
          awsXmlList(Schema_Array(RegionGeography), "item"),
        ),
        RegionName: optionalKey(Schema_String),
        Endpoint: optionalKey(Schema_String),
      }).annotate({ identifier: "Region" }),
      {
        OptInStatus: "optInStatus",
        Geography: "geographySet",
        RegionName: "regionName",
        Endpoint: "regionEndpoint",
      },
    ),
  ),
);

export type Region = typeof Region.Type;

export const ReservedInstancesConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AvailabilityZone: optionalKey(Schema_String),
          InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          InstanceType: optionalKey(InstanceType),
          Platform: optionalKey(Schema_String),
          Scope: optionalKey(Scope),
          AvailabilityZoneId: optionalKey(Schema_String),
        }).annotate({ identifier: "ReservedInstancesConfiguration" }),
        {
          AvailabilityZone: "availabilityZone",
          InstanceCount: "instanceCount",
          InstanceType: "instanceType",
          Platform: "platform",
          Scope: "scope",
          AvailabilityZoneId: "availabilityZoneId",
        },
      ),
    ),
);

export type ReservedInstancesConfiguration =
  typeof ReservedInstancesConfiguration.Type;

export const SpotPrice = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        InstanceType: optionalKey(InstanceType),
        ProductDescription: optionalKey(RIProductDescription),
        SpotPrice: optionalKey(Schema_String),
        Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
      }).annotate({ identifier: "SpotPrice" }),
      {
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        InstanceType: "instanceType",
        ProductDescription: "productDescription",
        SpotPrice: "spotPrice",
        Timestamp: "timestamp",
      },
    ),
  ),
);

export type SpotPrice = typeof SpotPrice.Type;

export const ScheduledInstanceAvailability = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AvailabilityZone: optionalKey(Schema_String),
          AvailableInstanceCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          FirstSlotStartTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          HourlyPrice: optionalKey(Schema_String),
          InstanceType: optionalKey(Schema_String),
          MaxTermDurationInDays: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          MinTermDurationInDays: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          NetworkPlatform: optionalKey(Schema_String),
          Platform: optionalKey(Schema_String),
          PurchaseToken: optionalKey(Schema_String),
          Recurrence: optionalKey(ScheduledInstanceRecurrence),
          SlotDurationInHours: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          TotalScheduledInstanceHours: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "ScheduledInstanceAvailability" }),
        {
          AvailabilityZone: "availabilityZone",
          AvailableInstanceCount: "availableInstanceCount",
          FirstSlotStartTime: "firstSlotStartTime",
          HourlyPrice: "hourlyPrice",
          InstanceType: "instanceType",
          MaxTermDurationInDays: "maxTermDurationInDays",
          MinTermDurationInDays: "minTermDurationInDays",
          NetworkPlatform: "networkPlatform",
          Platform: "platform",
          PurchaseToken: "purchaseToken",
          Recurrence: "recurrence",
          SlotDurationInHours: "slotDurationInHours",
          TotalScheduledInstanceHours: "totalScheduledInstanceHours",
        },
      ),
    ),
);

export type ScheduledInstanceAvailability =
  typeof ScheduledInstanceAvailability.Type;

export const ScheduledInstance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        CreateDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        HourlyPrice: optionalKey(Schema_String),
        InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        InstanceType: optionalKey(Schema_String),
        NetworkPlatform: optionalKey(Schema_String),
        NextSlotStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Platform: optionalKey(Schema_String),
        PreviousSlotEndTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Recurrence: optionalKey(ScheduledInstanceRecurrence),
        ScheduledInstanceId: optionalKey(Schema_String),
        SlotDurationInHours: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        TermEndDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        TermStartDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        TotalScheduledInstanceHours: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ScheduledInstance" }),
      {
        AvailabilityZone: "availabilityZone",
        CreateDate: "createDate",
        HourlyPrice: "hourlyPrice",
        InstanceCount: "instanceCount",
        InstanceType: "instanceType",
        NetworkPlatform: "networkPlatform",
        NextSlotStartTime: "nextSlotStartTime",
        Platform: "platform",
        PreviousSlotEndTime: "previousSlotEndTime",
        Recurrence: "recurrence",
        ScheduledInstanceId: "scheduledInstanceId",
        SlotDurationInHours: "slotDurationInHours",
        TermEndDate: "termEndDate",
        TermStartDate: "termStartDate",
        TotalScheduledInstanceHours: "totalScheduledInstanceHours",
      },
    ),
  ),
);

export type ScheduledInstance = typeof ScheduledInstance.Type;

export const ServiceLinkVirtualInterface = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ServiceLinkVirtualInterfaceId: optionalKey(Schema_String),
          ServiceLinkVirtualInterfaceArn: optionalKey(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
          ),
          OutpostId: optionalKey(Schema_String),
          OutpostArn: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          LocalAddress: optionalKey(Schema_String),
          PeerAddress: optionalKey(Schema_String),
          PeerBgpAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
          Vlan: optionalKey(Schema_Number.check(Schema_isFinite())),
          OutpostLagId: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          ConfigurationState: optionalKey(
            ServiceLinkVirtualInterfaceConfigurationState,
          ),
        }).annotate({ identifier: "ServiceLinkVirtualInterface" }),
        {
          ServiceLinkVirtualInterfaceId: "serviceLinkVirtualInterfaceId",
          ServiceLinkVirtualInterfaceArn: "serviceLinkVirtualInterfaceArn",
          OutpostId: "outpostId",
          OutpostArn: "outpostArn",
          OwnerId: "ownerId",
          LocalAddress: "localAddress",
          PeerAddress: "peerAddress",
          PeerBgpAsn: "peerBgpAsn",
          Vlan: "vlan",
          OutpostLagId: "outpostLagId",
          Tags: "tagSet",
          ConfigurationState: "configurationState",
        },
      ),
    ),
);

export type ServiceLinkVirtualInterface =
  typeof ServiceLinkVirtualInterface.Type;

export const SnapshotTierStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SnapshotId: optionalKey(Schema_String),
        VolumeId: optionalKey(Schema_String),
        Status: optionalKey(SnapshotState),
        OwnerId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        StorageTier: optionalKey(StorageTier),
        LastTieringStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LastTieringProgress: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        LastTieringOperationStatus: optionalKey(TieringOperationStatus),
        LastTieringOperationStatusDetail: optionalKey(Schema_String),
        ArchivalCompleteTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RestoreExpiryTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "SnapshotTierStatus" }),
      {
        SnapshotId: "snapshotId",
        VolumeId: "volumeId",
        Status: "status",
        OwnerId: "ownerId",
        Tags: "tagSet",
        StorageTier: "storageTier",
        LastTieringStartTime: "lastTieringStartTime",
        LastTieringProgress: "lastTieringProgress",
        LastTieringOperationStatus: "lastTieringOperationStatus",
        LastTieringOperationStatusDetail: "lastTieringOperationStatusDetail",
        ArchivalCompleteTime: "archivalCompleteTime",
        RestoreExpiryTime: "restoreExpiryTime",
      },
    ),
  ),
);

export type SnapshotTierStatus = typeof SnapshotTierStatus.Type;

export const HistoryRecord = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EventInformation: optionalKey(EventInformation),
        EventType: optionalKey(EventType),
        Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
      }).annotate({ identifier: "HistoryRecord" }),
      {
        EventInformation: "eventInformation",
        EventType: "eventType",
        Timestamp: "timestamp",
      },
    ),
  ),
);

export type HistoryRecord = typeof HistoryRecord.Type;

export const LaunchTemplateSpotMarketOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MaxPrice: optionalKey(Schema_String),
          SpotInstanceType: optionalKey(SpotInstanceType),
          BlockDurationMinutes: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          ValidUntil: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          InstanceInterruptionBehavior: optionalKey(
            InstanceInterruptionBehavior,
          ),
        }).annotate({ identifier: "LaunchTemplateSpotMarketOptions" }),
        {
          MaxPrice: "maxPrice",
          SpotInstanceType: "spotInstanceType",
          BlockDurationMinutes: "blockDurationMinutes",
          ValidUntil: "validUntil",
          InstanceInterruptionBehavior: "instanceInterruptionBehavior",
        },
      ),
    ),
);

export type LaunchTemplateSpotMarketOptions =
  typeof LaunchTemplateSpotMarketOptions.Type;

export const TagDescription = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Key: optionalKey(Schema_String),
        ResourceId: optionalKey(Schema_String),
        ResourceType: optionalKey(ResourceType),
        Value: optionalKey(Schema_String),
      }).annotate({ identifier: "TagDescription" }),
      {
        Key: "key",
        ResourceId: "resourceId",
        ResourceType: "resourceType",
        Value: "value",
      },
    ),
  ),
);

export type TagDescription = typeof TagDescription.Type;

export const LaunchTemplateTagSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ResourceType: optionalKey(ResourceType),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "LaunchTemplateTagSpecification" }),
        {
          ResourceType: "resourceType",
          Tags: "tagSet",
        },
      ),
    ),
);

export type LaunchTemplateTagSpecification =
  typeof LaunchTemplateTagSpecification.Type;

export const TagSpecification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceType: optionalKey(ResourceType),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TagSpecification" }),
      {
        ResourceType: "resourceType",
        Tags: "Tag",
      },
    ),
  ),
);

export type TagSpecification = typeof TagSpecification.Type;

export const SpotFleetTagSpecification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceType: optionalKey(ResourceType),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "SpotFleetTagSpecification" }),
      {
        ResourceType: "resourceType",
        Tags: "tag",
      },
    ),
  ),
);

export type SpotFleetTagSpecification = typeof SpotFleetTagSpecification.Type;

export const VirtualEdgeNetworkGatewayRouteRibEntry =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv4DestinationCidrBlock: optionalKey(Schema_String),
          Ipv6DestinationCidrBlock: optionalKey(Schema_String),
          TargetType: optionalKey(VirtualEdgeNetworkGatewayRouteTargetType),
          Targets: optionalKey(
            awsXmlList(
              Schema_Array(VirtualEdgeNetworkGatewayRouteTarget),
              "item",
            ),
          ),
          AnnouncementTarget: optionalKey(
            VirtualEdgeNetworkGatewayRouteAnnouncementTarget,
          ),
          BorderScope: optionalKey(VirtualEdgeNetworkGatewayRouteBorderScope),
          InternetScope: optionalKey(
            VirtualEdgeNetworkGatewayRouteInternetScope,
          ),
          PrependCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          RoutePreference: optionalKey(Schema_Number.check(Schema_isFinite())),
          Origin: optionalKey(VirtualEdgeNetworkGatewayRouteOrigin),
          Status: optionalKey(VirtualEdgeNetworkGatewayRouteStatus),
          AsPathLength: optionalKey(Schema_Number.check(Schema_isFinite())),
          Med: optionalKey(Schema_Number.check(Schema_isFinite())),
          LocalPref: optionalKey(Schema_Number.check(Schema_isFinite())),
          Mtu: optionalKey(Schema_Number.check(Schema_isFinite())),
          Filtered: optionalKey(Schema_Boolean),
          FilteredReason: optionalKey(
            VirtualEdgeNetworkGatewayRouteFilteredReason,
          ),
        }).annotate({ identifier: "VirtualEdgeNetworkGatewayRouteRibEntry" }),
        {
          Ipv4DestinationCidrBlock: "ipv4DestinationCidrBlock",
          Ipv6DestinationCidrBlock: "ipv6DestinationCidrBlock",
          TargetType: "targetType",
          Targets: "targetSet",
          AnnouncementTarget: "announcementTarget",
          BorderScope: "borderScope",
          InternetScope: "internetScope",
          PrependCount: "prependCount",
          RoutePreference: "routePreference",
          Origin: "origin",
          Status: "status",
          AsPathLength: "asPathLength",
          Med: "med",
          LocalPref: "localPref",
          Mtu: "mtu",
          Filtered: "filtered",
          FilteredReason: "filteredReason",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayRouteRibEntry =
  typeof VirtualEdgeNetworkGatewayRouteRibEntry.Type;

export const VpcBlockPublicAccessOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AwsAccountId: optionalKey(Schema_String),
          AwsRegion: optionalKey(Schema_String),
          State: optionalKey(VpcBlockPublicAccessState),
          InternetGatewayBlockMode: optionalKey(InternetGatewayBlockMode),
          Reason: optionalKey(Schema_String),
          LastUpdateTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ManagedBy: optionalKey(ManagedBy),
          ExclusionsAllowed: optionalKey(VpcBlockPublicAccessExclusionsAllowed),
        }).annotate({ identifier: "VpcBlockPublicAccessOptions" }),
        {
          AwsAccountId: "awsAccountId",
          AwsRegion: "awsRegion",
          State: "state",
          InternetGatewayBlockMode: "internetGatewayBlockMode",
          Reason: "reason",
          LastUpdateTimestamp: "lastUpdateTimestamp",
          ManagedBy: "managedBy",
          ExclusionsAllowed: "exclusionsAllowed",
        },
      ),
    ),
);

export type VpcBlockPublicAccessOptions =
  typeof VpcBlockPublicAccessOptions.Type;

export const AllowedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PrincipalType: optionalKey(PrincipalType),
        Principal: optionalKey(Schema_String),
        ServicePermissionId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        ServiceId: optionalKey(Schema_String),
        PermissionType: optionalKey(PermissionType),
      }).annotate({ identifier: "AllowedPrincipal" }),
      {
        PrincipalType: "principalType",
        Principal: "principal",
        ServicePermissionId: "servicePermissionId",
        Tags: "tagSet",
        ServiceId: "serviceId",
        PermissionType: "permissionType",
      },
    ),
  ),
);

export type AllowedPrincipal = typeof AllowedPrincipal.Type;

export const AddedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PrincipalType: optionalKey(PrincipalType),
        Principal: optionalKey(Schema_String),
        ServicePermissionId: optionalKey(Schema_String),
        ServiceId: optionalKey(Schema_String),
        PermissionType: optionalKey(PermissionType),
      }).annotate({ identifier: "AddedPrincipal" }),
      {
        PrincipalType: "principalType",
        Principal: "principal",
        ServicePermissionId: "servicePermissionId",
        ServiceId: "serviceId",
        PermissionType: "permissionType",
      },
    ),
  ),
);

export type AddedPrincipal = typeof AddedPrincipal.Type;

export const PrivateDnsNameConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(DnsNameState),
          Type: optionalKey(Schema_String),
          Value: optionalKey(Schema_String),
          Name: optionalKey(Schema_String),
        }).annotate({ identifier: "PrivateDnsNameConfiguration" }),
        {
          State: "state",
          Type: "type",
          Value: "value",
          Name: "name",
        },
      ),
    ),
);

export type PrivateDnsNameConfiguration =
  typeof PrivateDnsNameConfiguration.Type;

export const RouteServerPropagation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServerId: optionalKey(Schema_String),
        RouteTableId: optionalKey(Schema_String),
        State: optionalKey(RouteServerPropagationState),
      }).annotate({ identifier: "RouteServerPropagation" }),
      {
        RouteServerId: "routeServerId",
        RouteTableId: "routeTableId",
        State: "state",
      },
    ),
  ),
);

export type RouteServerPropagation = typeof RouteServerPropagation.Type;

export const TransitGatewayPropagation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayAttachmentId: optionalKey(Schema_String),
        ResourceId: optionalKey(Schema_String),
        ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
        TransitGatewayRouteTableId: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayPropagationState),
        TransitGatewayRouteTableAnnouncementId: optionalKey(Schema_String),
      }).annotate({ identifier: "TransitGatewayPropagation" }),
      {
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
        ResourceId: "resourceId",
        ResourceType: "resourceType",
        TransitGatewayRouteTableId: "transitGatewayRouteTableId",
        State: "state",
        TransitGatewayRouteTableAnnouncementId:
          "transitGatewayRouteTableAnnouncementId",
      },
    ),
  ),
);

export type TransitGatewayPropagation = typeof TransitGatewayPropagation.Type;

export const TransitGatewayAttachmentPropagation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTableId: optionalKey(Schema_String),
          State: optionalKey(TransitGatewayPropagationState),
        }).annotate({ identifier: "TransitGatewayAttachmentPropagation" }),
        {
          TransitGatewayRouteTableId: "transitGatewayRouteTableId",
          State: "state",
        },
      ),
    ),
  );

export type TransitGatewayAttachmentPropagation =
  typeof TransitGatewayAttachmentPropagation.Type;

export const TransitGatewayRouteTablePropagation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
          State: optionalKey(TransitGatewayPropagationState),
          TransitGatewayRouteTableAnnouncementId: optionalKey(Schema_String),
        }).annotate({ identifier: "TransitGatewayRouteTablePropagation" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          ResourceId: "resourceId",
          ResourceType: "resourceType",
          State: "state",
          TransitGatewayRouteTableAnnouncementId:
            "transitGatewayRouteTableAnnouncementId",
        },
      ),
    ),
  );

export type TransitGatewayRouteTablePropagation =
  typeof TransitGatewayRouteTablePropagation.Type;

export const ClientCertificateRevocationListStatus =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(ClientCertificateRevocationListStatusCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "ClientCertificateRevocationListStatus" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type ClientCertificateRevocationListStatus =
  typeof ClientCertificateRevocationListStatus.Type;

export const VerifiedAccessInstanceOpenVpnClientConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Config: optionalKey(Schema_String),
          Routes: optionalKey(
            awsXmlList(
              Schema_Array(
                VerifiedAccessInstanceOpenVpnClientConfigurationRoute,
              ),
              "item",
            ),
          ),
        }).annotate({
          identifier: "VerifiedAccessInstanceOpenVpnClientConfiguration",
        }),
        {
          Config: "config",
          Routes: "routeSet",
        },
      ),
    ),
  );

export type VerifiedAccessInstanceOpenVpnClientConfiguration =
  typeof VerifiedAccessInstanceOpenVpnClientConfiguration.Type;

export const VolumeFailoverInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VolumeId: optionalKey(Schema_String),
        SourceActiveAvailabilityZone: optionalKey(Schema_String),
        SourceActiveAvailabilityZoneId: optionalKey(Schema_String),
        SourceStandbyAvailabilityZones: optionalKey(
          awsXmlList(Schema_Array(FailoverAvailabilityZone), "item"),
        ),
        TargetActiveAvailabilityZone: optionalKey(Schema_String),
        TargetActiveAvailabilityZoneId: optionalKey(Schema_String),
        TargetStandbyAvailabilityZones: optionalKey(
          awsXmlList(Schema_Array(FailoverAvailabilityZone), "item"),
        ),
      }).annotate({ identifier: "VolumeFailoverInfo" }),
      {
        VolumeId: "volumeId",
        SourceActiveAvailabilityZone: "sourceActiveAvailabilityZone",
        SourceActiveAvailabilityZoneId: "sourceActiveAvailabilityZoneId",
        SourceStandbyAvailabilityZones: "sourceStandbyAvailabilityZoneSet",
        TargetActiveAvailabilityZone: "targetActiveAvailabilityZone",
        TargetActiveAvailabilityZoneId: "targetActiveAvailabilityZoneId",
        TargetStandbyAvailabilityZones: "targetStandbyAvailabilityZoneSet",
      },
    ),
  ),
);

export type VolumeFailoverInfo = typeof VolumeFailoverInfo.Type;

export const ActiveVpnTunnelStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Phase1EncryptionAlgorithm: optionalKey(Schema_String),
        Phase2EncryptionAlgorithm: optionalKey(Schema_String),
        Phase1IntegrityAlgorithm: optionalKey(Schema_String),
        Phase2IntegrityAlgorithm: optionalKey(Schema_String),
        Phase1DHGroup: optionalKey(Schema_Number.check(Schema_isFinite())),
        Phase2DHGroup: optionalKey(Schema_Number.check(Schema_isFinite())),
        IkeVersion: optionalKey(Schema_String),
        ProvisioningStatus: optionalKey(VpnTunnelProvisioningStatus),
        ProvisioningStatusReason: optionalKey(Schema_String),
        Phase1AdditionalKeyExchanges: optionalKey(
          awsXmlList(
            Schema_Array(ActiveVpnTunnelAdditionalKeyExchange),
            "item",
          ),
        ),
        Phase2AdditionalKeyExchanges: optionalKey(
          awsXmlList(
            Schema_Array(ActiveVpnTunnelAdditionalKeyExchange),
            "item",
          ),
        ),
      }).annotate({ identifier: "ActiveVpnTunnelStatus" }),
      {
        Phase1EncryptionAlgorithm: "phase1EncryptionAlgorithm",
        Phase2EncryptionAlgorithm: "phase2EncryptionAlgorithm",
        Phase1IntegrityAlgorithm: "phase1IntegrityAlgorithm",
        Phase2IntegrityAlgorithm: "phase2IntegrityAlgorithm",
        Phase1DHGroup: "phase1DHGroup",
        Phase2DHGroup: "phase2DHGroup",
        IkeVersion: "ikeVersion",
        ProvisioningStatus: "provisioningStatus",
        ProvisioningStatusReason: "provisioningStatusReason",
        Phase1AdditionalKeyExchanges: "phase1AdditionalKeyExchangeSet",
        Phase2AdditionalKeyExchanges: "phase2AdditionalKeyExchangeSet",
      },
    ),
  ),
);

export type ActiveVpnTunnelStatus = typeof ActiveVpnTunnelStatus.Type;

export const DataResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Id: optionalKey(Schema_String),
        Source: optionalKey(Schema_String),
        Destination: optionalKey(Schema_String),
        Metric: optionalKey(MetricType),
        Statistic: optionalKey(StatisticType),
        Period: optionalKey(PeriodType),
        MetricPoints: optionalKey(
          awsXmlList(Schema_Array(MetricPoint), "item"),
        ),
      }).annotate({ identifier: "DataResponse" }),
      {
        Id: "id",
        Source: "source",
        Destination: "destination",
        Metric: "metric",
        Statistic: "statistic",
        Period: "period",
        MetricPoints: "metricPointSet",
      },
    ),
  ),
);

export type DataResponse = typeof DataResponse.Type;

export const CapacityManagerDimension = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceRegion: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        AccountId: optionalKey(Schema_String),
        AccountName: optionalKey(Schema_String),
        InstanceFamily: optionalKey(Schema_String),
        InstanceType: optionalKey(Schema_String),
        InstancePlatform: optionalKey(Schema_String),
        ReservationArn: optionalKey(Schema_String),
        ReservationId: optionalKey(Schema_String),
        ReservationType: optionalKey(ReservationType),
        ReservationCreateTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ReservationStartTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ReservationEndTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ReservationEndDateType: optionalKey(ReservationEndDateType),
        Tenancy: optionalKey(CapacityTenancy),
        ReservationState: optionalKey(ReservationState),
        ReservationInstanceMatchCriteria: optionalKey(Schema_String),
        ReservationUnusedFinancialOwner: optionalKey(Schema_String),
        Tags: optionalKey(
          awsXmlList(Schema_Array(CapacityManagerTagDimension), "item"),
        ),
      }).annotate({ identifier: "CapacityManagerDimension" }),
      {
        ResourceRegion: "resourceRegion",
        AvailabilityZoneId: "availabilityZoneId",
        AccountId: "accountId",
        AccountName: "accountName",
        InstanceFamily: "instanceFamily",
        InstanceType: "instanceType",
        InstancePlatform: "instancePlatform",
        ReservationArn: "reservationArn",
        ReservationId: "reservationId",
        ReservationType: "reservationType",
        ReservationCreateTimestamp: "reservationCreateTimestamp",
        ReservationStartTimestamp: "reservationStartTimestamp",
        ReservationEndTimestamp: "reservationEndTimestamp",
        ReservationEndDateType: "reservationEndDateType",
        Tenancy: "tenancy",
        ReservationState: "reservationState",
        ReservationInstanceMatchCriteria: "reservationInstanceMatchCriteria",
        ReservationUnusedFinancialOwner: "reservationUnusedFinancialOwner",
        Tags: "tagSet",
      },
    ),
  ),
);

export type CapacityManagerDimension = typeof CapacityManagerDimension.Type;

export const CapacityManagerMonitoredTagKey = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TagKey: optionalKey(Schema_String),
          Status: optionalKey(CapacityManagerMonitoredTagKeyStatus),
          StatusMessage: optionalKey(Schema_String),
          CapacityManagerProvided: optionalKey(Schema_Boolean),
          EarliestDatapointTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "CapacityManagerMonitoredTagKey" }),
        {
          TagKey: "tagKey",
          Status: "status",
          StatusMessage: "statusMessage",
          CapacityManagerProvided: "capacityManagerProvided",
          EarliestDatapointTimestamp: "earliestDatapointTimestamp",
        },
      ),
    ),
);

export type CapacityManagerMonitoredTagKey =
  typeof CapacityManagerMonitoredTagKey.Type;

export const AttributeSummary = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AttributeName: optionalKey(Schema_String),
        MostFrequentValue: optionalKey(Schema_String),
        NumberOfMatchedAccounts: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        NumberOfUnmatchedAccounts: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        RegionalSummaries: optionalKey(
          awsXmlList(Schema_Array(RegionalSummary), "item"),
        ),
      }).annotate({ identifier: "AttributeSummary" }),
      {
        AttributeName: "attributeName",
        MostFrequentValue: "mostFrequentValue",
        NumberOfMatchedAccounts: "numberOfMatchedAccounts",
        NumberOfUnmatchedAccounts: "numberOfUnmatchedAccounts",
        RegionalSummaries: "regionalSummarySet",
      },
    ),
  ),
);

export type AttributeSummary = typeof AttributeSummary.Type;

export const InstanceFamilyCreditSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceFamily: optionalKey(UnlimitedSupportedInstanceFamily),
          CpuCredits: optionalKey(Schema_String),
        }).annotate({ identifier: "InstanceFamilyCreditSpecification" }),
        {
          InstanceFamily: "instanceFamily",
          CpuCredits: "cpuCredits",
        },
      ),
    ),
  );

export type InstanceFamilyCreditSpecification =
  typeof InstanceFamilyCreditSpecification.Type;

export const ImageFinding = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FixAvailable: optionalKey(Schema_Boolean),
        Score: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        FirstObservedAt: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        UpdatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Title: optionalKey(Schema_String),
        Paths: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        SeverityLabel: optionalKey(SeverityLabel),
        SnapshotId: optionalKey(Schema_String),
      }).annotate({ identifier: "ImageFinding" }),
      {
        FixAvailable: "fixAvailable",
        Score: "score",
        FirstObservedAt: "firstObservedAt",
        UpdatedAt: "updatedAt",
        Title: "title",
        Paths: "pathSet",
        SeverityLabel: "severityLabel",
        SnapshotId: "snapshotId",
      },
    ),
  ),
);

export type ImageFinding = typeof ImageFinding.Type;

export const ScanResults = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        HighestFindingSeverityLabel: optionalKey(SeverityLabel),
        FindingScanDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        InformationalFixAvailableSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LowFixAvailableSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        MediumFixAvailableSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        HighFixAvailableSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        CriticalFixAvailableSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "ScanResults" }),
      {
        HighestFindingSeverityLabel: "highestFindingSeverityLabel",
        FindingScanDate: "findingScanDate",
        InformationalFixAvailableSince: "informationalFixAvailableSince",
        LowFixAvailableSince: "lowFixAvailableSince",
        MediumFixAvailableSince: "mediumFixAvailableSince",
        HighFixAvailableSince: "highFixAvailableSince",
        CriticalFixAvailableSince: "criticalFixAvailableSince",
      },
    ),
  ),
);

export type ScanResults = typeof ScanResults.Type;

export const ScanResultCondition = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MaxDaysSinceLastFindingScan: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaximumSeverityLabel: optionalKey(SeverityLabel),
        MaxDaysSinceInformationalFixAvailable: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceLowFixAvailable: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceMediumFixAvailable: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceHighFixAvailable: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceCriticalFixAvailable: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      }).annotate({ identifier: "ScanResultCondition" }),
      {
        MaxDaysSinceLastFindingScan: "maxDaysSinceLastFindingScan",
        MaximumSeverityLabel: "maximumSeverityLabel",
        MaxDaysSinceInformationalFixAvailable:
          "maxDaysSinceInformationalFixAvailable",
        MaxDaysSinceLowFixAvailable: "maxDaysSinceLowFixAvailable",
        MaxDaysSinceMediumFixAvailable: "maxDaysSinceMediumFixAvailable",
        MaxDaysSinceHighFixAvailable: "maxDaysSinceHighFixAvailable",
        MaxDaysSinceCriticalFixAvailable: "maxDaysSinceCriticalFixAvailable",
      },
    ),
  ),
);

export type ScanResultCondition = typeof ScanResultCondition.Type;

export const InstanceMetadataDefaultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          HttpTokens: optionalKey(HttpTokensState),
          HttpPutResponseHopLimit: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          HttpEndpoint: optionalKey(InstanceMetadataEndpointState),
          InstanceMetadataTags: optionalKey(InstanceMetadataTagsState),
          ManagedBy: optionalKey(ManagedBy),
          ManagedExceptionMessage: optionalKey(Schema_String),
          HttpTokensEnforced: optionalKey(HttpTokensEnforcedState),
        }).annotate({ identifier: "InstanceMetadataDefaultsResponse" }),
        {
          HttpTokens: "httpTokens",
          HttpPutResponseHopLimit: "httpPutResponseHopLimit",
          HttpEndpoint: "httpEndpoint",
          InstanceMetadataTags: "instanceMetadataTags",
          ManagedBy: "managedBy",
          ManagedExceptionMessage: "managedExceptionMessage",
          HttpTokensEnforced: "httpTokensEnforced",
        },
      ),
    ),
  );

export type InstanceMetadataDefaultsResponse =
  typeof InstanceMetadataDefaultsResponse.Type;

export const IpamAddressHistoryRecord = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceOwnerId: optionalKey(Schema_String),
        ResourceRegion: optionalKey(Schema_String),
        ResourceType: optionalKey(IpamAddressHistoryResourceType),
        ResourceId: optionalKey(Schema_String),
        ResourceCidr: optionalKey(Schema_String),
        ResourceName: optionalKey(Schema_String),
        ResourceComplianceStatus: optionalKey(IpamComplianceStatus),
        ResourceOverlapStatus: optionalKey(IpamOverlapStatus),
        VpcId: optionalKey(Schema_String),
        SampledStartTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        SampledEndTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "IpamAddressHistoryRecord" }),
      {
        ResourceOwnerId: "resourceOwnerId",
        ResourceRegion: "resourceRegion",
        ResourceType: "resourceType",
        ResourceId: "resourceId",
        ResourceCidr: "resourceCidr",
        ResourceName: "resourceName",
        ResourceComplianceStatus: "resourceComplianceStatus",
        ResourceOverlapStatus: "resourceOverlapStatus",
        VpcId: "vpcId",
        SampledStartTime: "sampledStartTime",
        SampledEndTime: "sampledEndTime",
      },
    ),
  ),
);

export type IpamAddressHistoryRecord = typeof IpamAddressHistoryRecord.Type;

export const IpamDiscoveredResourceCidr = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamResourceDiscoveryId: optionalKey(Schema_String),
        ResourceRegion: optionalKey(Schema_String),
        ResourceId: optionalKey(Schema_String),
        ResourceOwnerId: optionalKey(Schema_String),
        ResourceCidr: optionalKey(Schema_String),
        IpSource: optionalKey(IpamResourceCidrIpSource),
        ResourceType: optionalKey(IpamResourceType),
        ResourceTags: optionalKey(
          awsXmlList(Schema_Array(IpamResourceTag), "item"),
        ),
        IpUsage: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        VpcId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        NetworkInterfaceAttachmentStatus: optionalKey(
          IpamNetworkInterfaceAttachmentStatus,
        ),
        SampleTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamDiscoveredResourceCidr" }),
      {
        IpamResourceDiscoveryId: "ipamResourceDiscoveryId",
        ResourceRegion: "resourceRegion",
        ResourceId: "resourceId",
        ResourceOwnerId: "resourceOwnerId",
        ResourceCidr: "resourceCidr",
        IpSource: "ipSource",
        ResourceType: "resourceType",
        ResourceTags: "resourceTagSet",
        IpUsage: "ipUsage",
        VpcId: "vpcId",
        SubnetId: "subnetId",
        NetworkInterfaceAttachmentStatus: "networkInterfaceAttachmentStatus",
        SampleTime: "sampleTime",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type IpamDiscoveredResourceCidr = typeof IpamDiscoveredResourceCidr.Type;

export const IpamDiscoveredRoute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamResourceDiscoveryId: optionalKey(Schema_String),
        ResourceRegion: optionalKey(Schema_String),
        ResourceOwnerId: optionalKey(Schema_String),
        Cidr: optionalKey(Schema_String),
        Asn: optionalKey(Schema_String),
        State: optionalKey(IpamByoipCidrState),
        AdvertisementType: optionalKey(IpamByoipAdvertisementType),
        NetworkBorderGroup: optionalKey(Schema_String),
        PoolId: optionalKey(Schema_String),
        IpamPoolId: optionalKey(Schema_String),
        SampleTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "IpamDiscoveredRoute" }),
      {
        IpamResourceDiscoveryId: "ipamResourceDiscoveryId",
        ResourceRegion: "resourceRegion",
        ResourceOwnerId: "resourceOwnerId",
        Cidr: "cidr",
        Asn: "asn",
        State: "state",
        AdvertisementType: "advertisementType",
        NetworkBorderGroup: "networkBorderGroup",
        PoolId: "poolId",
        IpamPoolId: "ipamPoolId",
        SampleTime: "sampleTime",
      },
    ),
  ),
);

export type IpamDiscoveredRoute = typeof IpamDiscoveredRoute.Type;

export const IpamPolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamPolicyId: optionalKey(Schema_String),
        Locale: optionalKey(Schema_String),
        ResourceType: optionalKey(IpamPolicyResourceType),
        AllocationRules: optionalKey(
          awsXmlList(Schema_Array(IpamPolicyAllocationRule), "item"),
        ),
      }).annotate({ identifier: "IpamPolicyDocument" }),
      {
        IpamPolicyId: "ipamPolicyId",
        Locale: "locale",
        ResourceType: "resourceType",
        AllocationRules: "allocationRuleSet",
      },
    ),
  ),
);

export type IpamPolicyDocument = typeof IpamPolicyDocument.Type;

export const IpamResourceCidr = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpamId: optionalKey(Schema_String),
        IpamScopeId: optionalKey(Schema_String),
        IpamPoolId: optionalKey(Schema_String),
        ResourceRegion: optionalKey(Schema_String),
        ResourceOwnerId: optionalKey(Schema_String),
        ResourceId: optionalKey(Schema_String),
        ResourceName: optionalKey(Schema_String),
        ResourceCidr: optionalKey(Schema_String),
        ResourceType: optionalKey(IpamResourceType),
        ResourceTags: optionalKey(
          awsXmlList(Schema_Array(IpamResourceTag), "item"),
        ),
        IpUsage: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        ComplianceStatus: optionalKey(IpamComplianceStatus),
        ManagementState: optionalKey(IpamManagementState),
        OverlapStatus: optionalKey(IpamOverlapStatus),
        VpcId: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamResourceCidr" }),
      {
        IpamId: "ipamId",
        IpamScopeId: "ipamScopeId",
        IpamPoolId: "ipamPoolId",
        ResourceRegion: "resourceRegion",
        ResourceOwnerId: "resourceOwnerId",
        ResourceId: "resourceId",
        ResourceName: "resourceName",
        ResourceCidr: "resourceCidr",
        ResourceType: "resourceType",
        ResourceTags: "resourceTagSet",
        IpUsage: "ipUsage",
        ComplianceStatus: "complianceStatus",
        ManagementState: "managementState",
        OverlapStatus: "overlapStatus",
        VpcId: "vpcId",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type IpamResourceCidr = typeof IpamResourceCidr.Type;

export const IpamRouteProtectionFinding = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceOwnerId: optionalKey(Schema_String),
        ResourceRegion: optionalKey(Schema_String),
        IpamPoolId: optionalKey(Schema_String),
        Cidr: optionalKey(Schema_String),
        State: optionalKey(IpamByoipCidrState),
        AdvertisementType: optionalKey(IpamByoipAdvertisementType),
        NetworkBorderGroup: optionalKey(Schema_String),
        PoolId: optionalKey(Schema_String),
        Asn: optionalKey(Schema_String),
        RpkiStatus: optionalKey(IpamRpkiStatus),
        RpkiStrength: optionalKey(IpamRpkiStrength),
        Roas: optionalKey(
          awsXmlList(Schema_Array(IpamRouteOriginAuthorization), "item"),
        ),
        RouteOverlaps: optionalKey(
          awsXmlList(
            Schema_Array(IpamRouteOverlap).check(
              isMinLength(0),
              isMaxLength(100),
            ),
            "item",
          ),
        ),
        SampleTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RoaSampleTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "IpamRouteProtectionFinding" }),
      {
        ResourceOwnerId: "resourceOwnerId",
        ResourceRegion: "resourceRegion",
        IpamPoolId: "ipamPoolId",
        Cidr: "cidr",
        State: "state",
        AdvertisementType: "advertisementType",
        NetworkBorderGroup: "networkBorderGroup",
        PoolId: "poolId",
        Asn: "asn",
        RpkiStatus: "rpkiStatus",
        RpkiStrength: "rpkiStrength",
        Roas: "roaSet",
        RouteOverlaps: "routeOverlapSet",
        SampleTime: "sampleTime",
        RoaSampleTime: "roaSampleTime",
      },
    ),
  ),
);

export type IpamRouteProtectionFinding = typeof IpamRouteProtectionFinding.Type;

export const IpamRoutingPolicyRegistration = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Cidr: optionalKey(Schema_String),
          Asns: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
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
          LatestDeltaId: optionalKey(Schema_String),
          State: optionalKey(IpamRoutingPolicyRegistrationState),
        }).annotate({ identifier: "IpamRoutingPolicyRegistration" }),
        {
          Cidr: "cidr",
          Asns: "asnSet",
          PermitMoreSpecificAnnouncements: "permitMoreSpecificAnnouncements",
          MaxLength: "maxLength",
          Description: "description",
          LatestDeltaId: "latestDeltaId",
          State: "state",
        },
      ),
    ),
);

export type IpamRoutingPolicyRegistration =
  typeof IpamRoutingPolicyRegistration.Type;

export const ManagedResourceVisibilitySettings =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DefaultVisibility: optionalKey(ManagedResourceDefaultVisibility),
        }).annotate({ identifier: "ManagedResourceVisibilitySettings" }),
        {
          DefaultVisibility: "defaultVisibility",
        },
      ),
    ),
  );

export type ManagedResourceVisibilitySettings =
  typeof ManagedResourceVisibilitySettings.Type;

export const TargetReservationValue = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReservationValue: optionalKey(ReservationValue),
        TargetConfiguration: optionalKey(TargetConfiguration),
      }).annotate({ identifier: "TargetReservationValue" }),
      {
        ReservationValue: "reservationValue",
        TargetConfiguration: "targetConfiguration",
      },
    ),
  ),
);

export type TargetReservationValue = typeof TargetReservationValue.Type;

export const TransitGatewayNatRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        MatchSourceCidr: optionalKey(Schema_String),
        NatCidr: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayNatRuleState),
      }).annotate({ identifier: "TransitGatewayNatRule" }),
      {
        RuleNumber: "ruleNumber",
        MatchSourceCidr: "matchSourceCidr",
        NatCidr: "natCidr",
        State: "state",
      },
    ),
  ),
);

export type TransitGatewayNatRule = typeof TransitGatewayNatRule.Type;

export const SnapshotDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        DeviceName: optionalKey(Schema_String),
        DiskImageSize: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Format: optionalKey(Schema_String),
        Progress: optionalKey(Schema_String),
        SnapshotId: optionalKey(Schema_String),
        Status: optionalKey(Schema_String),
        StatusMessage: optionalKey(Schema_String),
        Url: optionalKey(Schema_String.annotate({ format: "password" })),
        UserBucket: optionalKey(UserBucketDetails),
      }).annotate({ identifier: "SnapshotDetail" }),
      {
        Description: "description",
        DeviceName: "deviceName",
        DiskImageSize: "diskImageSize",
        Format: "format",
        Progress: "progress",
        SnapshotId: "snapshotId",
        Status: "status",
        StatusMessage: "statusMessage",
        Url: "url",
        UserBucket: "userBucket",
      },
    ),
  ),
);

export type SnapshotDetail = typeof SnapshotDetail.Type;

export const SnapshotTaskDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        DiskImageSize: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Encrypted: optionalKey(Schema_Boolean),
        Format: optionalKey(Schema_String),
        KmsKeyId: optionalKey(Schema_String),
        Progress: optionalKey(Schema_String),
        SnapshotId: optionalKey(Schema_String),
        Status: optionalKey(Schema_String),
        StatusMessage: optionalKey(Schema_String),
        Url: optionalKey(Schema_String.annotate({ format: "password" })),
        UserBucket: optionalKey(UserBucketDetails),
      }).annotate({ identifier: "SnapshotTaskDetail" }),
      {
        Description: "description",
        DiskImageSize: "diskImageSize",
        Encrypted: "encrypted",
        Format: "format",
        KmsKeyId: "kmsKeyId",
        Progress: "progress",
        SnapshotId: "snapshotId",
        Status: "status",
        StatusMessage: "statusMessage",
        Url: "url",
        UserBucket: "userBucket",
      },
    ),
  ),
);

export type SnapshotTaskDetail = typeof SnapshotTaskDetail.Type;

export const InstanceStatusEvent = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceEventId: optionalKey(Schema_String),
        Code: optionalKey(EventCode),
        Description: optionalKey(Schema_String),
        NotAfter: optionalKey(Schema_String.annotate({ format: "date-time" })),
        NotBefore: optionalKey(Schema_String.annotate({ format: "date-time" })),
        NotBeforeDeadline: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "InstanceStatusEvent" }),
      {
        InstanceEventId: "instanceEventId",
        Code: "code",
        Description: "description",
        NotAfter: "notAfter",
        NotBefore: "notBefore",
        NotBeforeDeadline: "notBeforeDeadline",
      },
    ),
  ),
);

export type InstanceStatusEvent = typeof InstanceStatusEvent.Type;

export const InstanceMetadataOptionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(InstanceMetadataOptionsState),
          HttpTokens: optionalKey(HttpTokensState),
          HttpPutResponseHopLimit: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          HttpEndpoint: optionalKey(InstanceMetadataEndpointState),
          HttpProtocolIpv6: optionalKey(InstanceMetadataProtocolState),
          InstanceMetadataTags: optionalKey(InstanceMetadataTagsState),
        }).annotate({ identifier: "InstanceMetadataOptionsResponse" }),
        {
          State: "state",
          HttpTokens: "httpTokens",
          HttpPutResponseHopLimit: "httpPutResponseHopLimit",
          HttpEndpoint: "httpEndpoint",
          HttpProtocolIpv6: "httpProtocolIpv6",
          InstanceMetadataTags: "instanceMetadataTags",
        },
      ),
    ),
);

export type InstanceMetadataOptionsResponse =
  typeof InstanceMetadataOptionsResponse.Type;

export const MaxRulesUpdate = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Value: optionalKey(Schema_Number.check(Schema_isFinite())),
        Status: optionalKey(MaxRulesUpdateStatusCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "MaxRulesUpdate" }),
      {
        Value: "value",
        Status: "status",
        Message: "message",
      },
    ),
  ),
);

export type MaxRulesUpdate = typeof MaxRulesUpdate.Type;

export const PayerResponsibilityEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Scope: optionalKey(PayerResponsibilityScope),
        PayerResponsibilityType: optionalKey(PayerResponsibilityType),
      }).annotate({ identifier: "PayerResponsibilityEntry" }),
      {
        Scope: "scope",
        PayerResponsibilityType: "payerResponsibilityType",
      },
    ),
  ),
);

export type PayerResponsibilityEntry = typeof PayerResponsibilityEntry.Type;

export const PeeringConnectionOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllowDnsResolutionFromRemoteVpc: optionalKey(Schema_Boolean),
        AllowEgressFromLocalClassicLinkToRemoteVpc: optionalKey(Schema_Boolean),
        AllowEgressFromLocalVpcToRemoteClassicLink: optionalKey(Schema_Boolean),
        AllowMultipathResilience: optionalKey(Schema_Boolean),
        MultipathResilienceMode: optionalKey(MultipathResilienceMode),
      }).annotate({ identifier: "PeeringConnectionOptions" }),
      {
        AllowDnsResolutionFromRemoteVpc: "allowDnsResolutionFromRemoteVpc",
        AllowEgressFromLocalClassicLinkToRemoteVpc:
          "allowEgressFromLocalClassicLinkToRemoteVpc",
        AllowEgressFromLocalVpcToRemoteClassicLink:
          "allowEgressFromLocalVpcToRemoteClassicLink",
        AllowMultipathResilience: "allowMultipathResilience",
        MultipathResilienceMode: "multipathResilienceMode",
      },
    ),
  ),
);

export type PeeringConnectionOptions = typeof PeeringConnectionOptions.Type;

export const VpcPeeringConnectionOptionsDescription =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AllowDnsResolutionFromRemoteVpc: optionalKey(Schema_Boolean),
          AllowEgressFromLocalClassicLinkToRemoteVpc:
            optionalKey(Schema_Boolean),
          AllowEgressFromLocalVpcToRemoteClassicLink:
            optionalKey(Schema_Boolean),
          AllowMultipathResilience: optionalKey(Schema_Boolean),
          MultipathResilienceMode: optionalKey(MultipathResilienceMode),
        }).annotate({ identifier: "VpcPeeringConnectionOptionsDescription" }),
        {
          AllowDnsResolutionFromRemoteVpc: "allowDnsResolutionFromRemoteVpc",
          AllowEgressFromLocalClassicLinkToRemoteVpc:
            "allowEgressFromLocalClassicLinkToRemoteVpc",
          AllowEgressFromLocalVpcToRemoteClassicLink:
            "allowEgressFromLocalVpcToRemoteClassicLink",
          AllowMultipathResilience: "allowMultipathResilience",
          MultipathResilienceMode: "multipathResilienceMode",
        },
      ),
    ),
  );

export type VpcPeeringConnectionOptionsDescription =
  typeof VpcPeeringConnectionOptionsDescription.Type;

export const StaleIpPermission = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        IpProtocol: optionalKey(Schema_String),
        IpRanges: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        PrefixListIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        UserIdGroupPairs: optionalKey(
          awsXmlList(Schema_Array(UserIdGroupPair), "item"),
        ),
      }).annotate({ identifier: "StaleIpPermission" }),
      {
        FromPort: "fromPort",
        IpProtocol: "ipProtocol",
        IpRanges: "ipRanges",
        PrefixListIds: "prefixListIds",
        ToPort: "toPort",
        UserIdGroupPairs: "groups",
      },
    ),
  ),
);

export type StaleIpPermission = typeof StaleIpPermission.Type;

export const IpPermission = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        IpProtocol: optionalKey(Schema_String),
        FromPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        ToPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        UserIdGroupPairs: optionalKey(
          awsXmlList(Schema_Array(UserIdGroupPair), "item"),
        ),
        IpRanges: optionalKey(awsXmlList(Schema_Array(IpRange), "item")),
        Ipv6Ranges: optionalKey(awsXmlList(Schema_Array(Ipv6Range), "item")),
        PrefixListIds: optionalKey(
          awsXmlList(Schema_Array(PrefixListId), "item"),
        ),
      }).annotate({ identifier: "IpPermission" }),
      {
        IpProtocol: "ipProtocol",
        FromPort: "fromPort",
        ToPort: "toPort",
        UserIdGroupPairs: "groups",
        IpRanges: "ipRanges",
        Ipv6Ranges: "ipv6Ranges",
        PrefixListIds: "prefixListIds",
      },
    ),
  ),
);

export type IpPermission = typeof IpPermission.Type;

export const TransitGatewayMulticastGroup = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          GroupIpAddress: optionalKey(Schema_String),
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          SubnetId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
          ResourceOwnerId: optionalKey(Schema_String),
          NetworkInterfaceId: optionalKey(Schema_String),
          GroupMember: optionalKey(Schema_Boolean),
          GroupSource: optionalKey(Schema_Boolean),
          MemberType: optionalKey(MembershipType),
          SourceType: optionalKey(MembershipType),
        }).annotate({ identifier: "TransitGatewayMulticastGroup" }),
        {
          GroupIpAddress: "groupIpAddress",
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          SubnetId: "subnetId",
          ResourceId: "resourceId",
          ResourceType: "resourceType",
          ResourceOwnerId: "resourceOwnerId",
          NetworkInterfaceId: "networkInterfaceId",
          GroupMember: "groupMember",
          GroupSource: "groupSource",
          MemberType: "memberType",
          SourceType: "sourceType",
        },
      ),
    ),
);

export type TransitGatewayMulticastGroup =
  typeof TransitGatewayMulticastGroup.Type;

export const SubnetAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SubnetId: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayMulitcastDomainAssociationState),
      }).annotate({ identifier: "SubnetAssociation" }),
      {
        SubnetId: "subnetId",
        State: "state",
      },
    ),
  ),
);

export type SubnetAssociation = typeof SubnetAssociation.Type;

export const TransitGatewayPeeringAttachmentOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DynamicRouting: optionalKey(DynamicRoutingValue),
          RequesterAllowMultipathResilience: optionalKey(Schema_Boolean),
          RequesterMultipathResilienceMode: optionalKey(
            TransitGatewayPeeringAttachmentMultipathResilienceMode,
          ),
          AccepterAllowMultipathResilience: optionalKey(Schema_Boolean),
          AccepterMultipathResilienceMode: optionalKey(
            TransitGatewayPeeringAttachmentMultipathResilienceMode,
          ),
          MultipathResilienceStatus: optionalKey(
            TransitGatewayPeeringAttachmentMultipathResilienceStatus,
          ),
        }).annotate({ identifier: "TransitGatewayPeeringAttachmentOptions" }),
        {
          DynamicRouting: "dynamicRouting",
          RequesterAllowMultipathResilience:
            "requesterAllowMultipathResilience",
          RequesterMultipathResilienceMode: "requesterMultipathResilienceMode",
          AccepterAllowMultipathResilience: "accepterAllowMultipathResilience",
          AccepterMultipathResilienceMode: "accepterMultipathResilienceMode",
          MultipathResilienceStatus: "multipathResilienceStatus",
        },
      ),
    ),
  );

export type TransitGatewayPeeringAttachmentOptions =
  typeof TransitGatewayPeeringAttachmentOptions.Type;

export const TransitGatewayVpcAttachmentOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DnsSupport: optionalKey(DnsSupportValue),
          SecurityGroupReferencingSupport: optionalKey(
            SecurityGroupReferencingSupportValue,
          ),
          Ipv6Support: optionalKey(Ipv6SupportValue),
          ApplianceModeSupport: optionalKey(ApplianceModeSupportValue),
        }).annotate({ identifier: "TransitGatewayVpcAttachmentOptions" }),
        {
          DnsSupport: "dnsSupport",
          SecurityGroupReferencingSupport: "securityGroupReferencingSupport",
          Ipv6Support: "ipv6Support",
          ApplianceModeSupport: "applianceModeSupport",
        },
      ),
    ),
  );

export type TransitGatewayVpcAttachmentOptions =
  typeof TransitGatewayVpcAttachmentOptions.Type;

export const VpcPeeringConnectionStateReason = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(VpcPeeringConnectionStateReasonCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "VpcPeeringConnectionStateReason" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
);

export type VpcPeeringConnectionStateReason =
  typeof VpcPeeringConnectionStateReason.Type;

export const InstanceEventWindowTimeRange = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          StartWeekDay: optionalKey(WeekDay),
          StartHour: optionalKey(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(23).annotate({
                expected: "a value less than or equal to 23",
              }),
            ),
          ),
          EndWeekDay: optionalKey(WeekDay),
          EndHour: optionalKey(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(23).annotate({
                expected: "a value less than or equal to 23",
              }),
            ),
          ),
        }).annotate({ identifier: "InstanceEventWindowTimeRange" }),
        {
          StartWeekDay: "startWeekDay",
          StartHour: "startHour",
          EndWeekDay: "endWeekDay",
          EndHour: "endHour",
        },
      ),
    ),
);

export type InstanceEventWindowTimeRange =
  typeof InstanceEventWindowTimeRange.Type;

export const SubnetCidrBlockState = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        State: optionalKey(SubnetCidrBlockStateCode),
        StatusMessage: optionalKey(Schema_String),
      }).annotate({ identifier: "SubnetCidrBlockState" }),
      {
        State: "state",
        StatusMessage: "statusMessage",
      },
    ),
  ),
);

export type SubnetCidrBlockState = typeof SubnetCidrBlockState.Type;

export const VpcCidrBlockState = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        State: optionalKey(VpcCidrBlockStateCode),
        StatusMessage: optionalKey(Schema_String),
      }).annotate({ identifier: "VpcCidrBlockState" }),
      {
        State: "state",
        StatusMessage: "statusMessage",
      },
    ),
  ),
);

export type VpcCidrBlockState = typeof VpcCidrBlockState.Type;

export const Storage = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        S3: optionalKey(S3Storage),
      }).annotate({ identifier: "Storage" }),
    ),
  ),
);

export type Storage = typeof Storage.Type;

export const InstanceCount = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        State: optionalKey(ListingState),
      }).annotate({ identifier: "InstanceCount" }),
      {
        InstanceCount: "instanceCount",
        State: "state",
      },
    ),
  ),
);

export type InstanceCount = typeof InstanceCount.Type;

export const CancelSpotFleetRequestsError = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(CancelBatchErrorCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "CancelSpotFleetRequestsError" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
);

export type CancelSpotFleetRequestsError =
  typeof CancelSpotFleetRequestsError.Type;

export const HealthCheckPathResponseObject = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Source: optionalKey(HealthCheckPathSourceResponseObject),
          Destinations: optionalKey(
            awsXmlList(
              Schema_Array(HealthCheckPathDestinationResponseObject),
              "item",
            ),
          ),
        }).annotate({ identifier: "HealthCheckPathResponseObject" }),
        {
          Source: "source",
          Destinations: "destinationSet",
        },
      ),
    ),
);

export type HealthCheckPathResponseObject =
  typeof HealthCheckPathResponseObject.Type;

export const CapacityAllocation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationType: optionalKey(AllocationType),
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        AllocationMetadata: optionalKey(
          awsXmlList(Schema_Array(CapacityAllocationMetadataEntry), "item"),
        ),
      }).annotate({ identifier: "CapacityAllocation" }),
      {
        AllocationType: "allocationType",
        Count: "count",
        AllocationMetadata: "allocationMetadataList",
      },
    ),
  ),
);

export type CapacityAllocation = typeof CapacityAllocation.Type;

export const CancellationTerms = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CancellationType: optionalKey(ApplyCancellationCharges),
        ReservationState: optionalKey(Schema_String),
        CommittedInstanceCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ChargeCommitmentDurationHours: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ChargeEndDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "CancellationTerms" }),
      {
        CancellationType: "cancellationType",
        ReservationState: "reservationState",
        CommittedInstanceCount: "committedInstanceCount",
        ChargeCommitmentDurationHours: "chargeCommitmentDurationHours",
        ChargeEndDate: "chargeEndDate",
      },
    ),
  ),
);

export type CancellationTerms = typeof CancellationTerms.Type;

export const ModificationTerms = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReservationUpdate: optionalKey(ModificationReservationUpdate),
      }).annotate({ identifier: "ModificationTerms" }),
      {
        ReservationUpdate: "reservationUpdate",
      },
    ),
  ),
);

export type ModificationTerms = typeof ModificationTerms.Type;

export const PrivateDnsNameOptionsOnLaunch = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          HostnameType: optionalKey(HostnameType),
          EnableResourceNameDnsARecord: optionalKey(Schema_Boolean),
          EnableResourceNameDnsAAAARecord: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "PrivateDnsNameOptionsOnLaunch" }),
        {
          HostnameType: "hostnameType",
          EnableResourceNameDnsARecord: "enableResourceNameDnsARecord",
          EnableResourceNameDnsAAAARecord: "enableResourceNameDnsAAAARecord",
        },
      ),
    ),
);

export type PrivateDnsNameOptionsOnLaunch =
  typeof PrivateDnsNameOptionsOnLaunch.Type;

export const LaunchTemplatePrivateDnsNameOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          HostnameType: optionalKey(HostnameType),
          EnableResourceNameDnsARecord: optionalKey(Schema_Boolean),
          EnableResourceNameDnsAAAARecord: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "LaunchTemplatePrivateDnsNameOptions" }),
        {
          HostnameType: "hostnameType",
          EnableResourceNameDnsARecord: "enableResourceNameDnsARecord",
          EnableResourceNameDnsAAAARecord: "enableResourceNameDnsAAAARecord",
        },
      ),
    ),
  );

export type LaunchTemplatePrivateDnsNameOptions =
  typeof LaunchTemplatePrivateDnsNameOptions.Type;

export const PrivateDnsNameOptionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          HostnameType: optionalKey(HostnameType),
          EnableResourceNameDnsARecord: optionalKey(Schema_Boolean),
          EnableResourceNameDnsAAAARecord: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "PrivateDnsNameOptionsResponse" }),
        {
          HostnameType: "hostnameType",
          EnableResourceNameDnsARecord: "enableResourceNameDnsARecord",
          EnableResourceNameDnsAAAARecord: "enableResourceNameDnsAAAARecord",
        },
      ),
    ),
);

export type PrivateDnsNameOptionsResponse =
  typeof PrivateDnsNameOptionsResponse.Type;

export const BlockPublicAccessStates = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InternetGatewayBlockMode: optionalKey(BlockPublicAccessMode),
      }).annotate({ identifier: "BlockPublicAccessStates" }),
      {
        InternetGatewayBlockMode: "internetGatewayBlockMode",
      },
    ),
  ),
);

export type BlockPublicAccessStates = typeof BlockPublicAccessStates.Type;

export const IgwFirewall = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FirewallArn: optionalKey(Schema_String),
        Status: optionalKey(FirewallOnboardingStatus),
      }).annotate({ identifier: "IgwFirewall" }),
      {
        FirewallArn: "firewallArn",
        Status: "status",
      },
    ),
  ),
);

export type IgwFirewall = typeof IgwFirewall.Type;

export const NetworkFirewallAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FirewallArn: optionalKey(Schema_String),
        FirewallOnboardingStatus: optionalKey(FirewallOnboardingStatus),
        FirewallMode: optionalKey(FirewallMode),
      }).annotate({ identifier: "NetworkFirewallAssociation" }),
      {
        FirewallArn: "firewallArn",
        FirewallOnboardingStatus: "firewallOnboardingStatus",
        FirewallMode: "firewallMode",
      },
    ),
  ),
);

export type NetworkFirewallAssociation = typeof NetworkFirewallAssociation.Type;

export const MacSystemIntegrityProtectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AppleInternal: optionalKey(MacSystemIntegrityProtectionSettingStatus),
          BaseSystem: optionalKey(MacSystemIntegrityProtectionSettingStatus),
          DebuggingRestrictions: optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          DTraceRestrictions: optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          FilesystemProtections: optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          KextSigning: optionalKey(MacSystemIntegrityProtectionSettingStatus),
          NvramProtections: optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          Status: optionalKey(MacSystemIntegrityProtectionSettingStatus),
        }).annotate({
          identifier: "MacSystemIntegrityProtectionConfiguration",
        }),
        {
          AppleInternal: "appleInternal",
          BaseSystem: "baseSystem",
          DebuggingRestrictions: "debuggingRestrictions",
          DTraceRestrictions: "dTraceRestrictions",
          FilesystemProtections: "filesystemProtections",
          KextSigning: "kextSigning",
          NvramProtections: "nvramProtections",
          Status: "status",
        },
      ),
    ),
  );

export type MacSystemIntegrityProtectionConfiguration =
  typeof MacSystemIntegrityProtectionConfiguration.Type;

export const InstanceConnectEndpointPublicDnsNames =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Ipv4: optionalKey(InstanceConnectEndpointDnsNames),
          Dualstack: optionalKey(InstanceConnectEndpointDnsNames),
        }).annotate({ identifier: "InstanceConnectEndpointPublicDnsNames" }),
        {
          Ipv4: "ipv4",
          Dualstack: "dualstack",
        },
      ),
    ),
  );

export type InstanceConnectEndpointPublicDnsNames =
  typeof InstanceConnectEndpointPublicDnsNames.Type;

export const ExportToS3Task = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ContainerFormat: optionalKey(ContainerFormat),
        DiskImageFormat: optionalKey(DiskImageFormat),
        S3Bucket: optionalKey(Schema_String),
        S3Key: optionalKey(Schema_String),
      }).annotate({ identifier: "ExportToS3Task" }),
      {
        ContainerFormat: "containerFormat",
        DiskImageFormat: "diskImageFormat",
        S3Bucket: "s3Bucket",
        S3Key: "s3Key",
      },
    ),
  ),
);

export type ExportToS3Task = typeof ExportToS3Task.Type;

export const InstanceExportDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        TargetEnvironment: optionalKey(ExportEnvironment),
      }).annotate({ identifier: "InstanceExportDetails" }),
      {
        InstanceId: "instanceId",
        TargetEnvironment: "targetEnvironment",
      },
    ),
  ),
);

export type InstanceExportDetails = typeof InstanceExportDetails.Type;

export const IpamPoolSourceResource = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceId: optionalKey(Schema_String),
        ResourceType: optionalKey(IpamPoolSourceResourceType),
        ResourceRegion: optionalKey(Schema_String),
        ResourceOwner: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamPoolSourceResource" }),
      {
        ResourceId: "resourceId",
        ResourceType: "resourceType",
        ResourceRegion: "resourceRegion",
        ResourceOwner: "resourceOwner",
      },
    ),
  ),
);

export type IpamPoolSourceResource = typeof IpamPoolSourceResource.Type;

export const IpamScopeExternalAuthorityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Type: optionalKey(IpamScopeExternalAuthorityType),
          ExternalResourceIdentifier: optionalKey(Schema_String),
        }).annotate({ identifier: "IpamScopeExternalAuthorityConfiguration" }),
        {
          Type: "type",
          ExternalResourceIdentifier: "externalResourceIdentifier",
        },
      ),
    ),
  );

export type IpamScopeExternalAuthorityConfiguration =
  typeof IpamScopeExternalAuthorityConfiguration.Type;

export const NatGatewayAttachedAppliance = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Type: optionalKey(NatGatewayApplianceType),
          ApplianceArn: optionalKey(Schema_String),
          VpcEndpointId: optionalKey(Schema_String),
          AttachmentState: optionalKey(NatGatewayApplianceState),
          ModificationState: optionalKey(NatGatewayApplianceModifyState),
          FailureCode: optionalKey(Schema_String),
          FailureMessage: optionalKey(Schema_String),
        }).annotate({ identifier: "NatGatewayAttachedAppliance" }),
        {
          Type: "type",
          ApplianceArn: "applianceArn",
          VpcEndpointId: "vpcEndpointId",
          AttachmentState: "attachmentState",
          ModificationState: "modificationState",
          FailureCode: "failureCode",
          FailureMessage: "failureMessage",
        },
      ),
    ),
);

export type NatGatewayAttachedAppliance =
  typeof NatGatewayAttachedAppliance.Type;

export const AnalysisAclRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
        Egress: optionalKey(Schema_Boolean),
        PortRange: optionalKey(PortRange),
        Protocol: optionalKey(Schema_String),
        RuleAction: optionalKey(Schema_String),
        RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "AnalysisAclRule" }),
      {
        Cidr: "cidr",
        Egress: "egress",
        PortRange: "portRange",
        Protocol: "protocol",
        RuleAction: "ruleAction",
        RuleNumber: "ruleNumber",
      },
    ),
  ),
);

export type AnalysisAclRule = typeof AnalysisAclRule.Type;

export const AnalysisPacketHeader = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DestinationAddresses: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(
                isMinCodePoints(0),
                isMaxCodePoints(15),
                schemaPattern_7,
              ),
            ),
            "item",
          ),
        ),
        DestinationPortRanges: optionalKey(
          awsXmlList(Schema_Array(PortRange), "item"),
        ),
        Protocol: optionalKey(Schema_String),
        SourceAddresses: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(
                isMinCodePoints(0),
                isMaxCodePoints(15),
                schemaPattern_7,
              ),
            ),
            "item",
          ),
        ),
        SourcePortRanges: optionalKey(
          awsXmlList(Schema_Array(PortRange), "item"),
        ),
      }).annotate({ identifier: "AnalysisPacketHeader" }),
      {
        DestinationAddresses: "destinationAddressSet",
        DestinationPortRanges: "destinationPortRangeSet",
        Protocol: "protocol",
        SourceAddresses: "sourceAddressSet",
        SourcePortRanges: "sourcePortRangeSet",
      },
    ),
  ),
);

export type AnalysisPacketHeader = typeof AnalysisPacketHeader.Type;

export const AnalysisSecurityGroupRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
        Direction: optionalKey(Schema_String),
        SecurityGroupId: optionalKey(Schema_String),
        PortRange: optionalKey(PortRange),
        PrefixListId: optionalKey(Schema_String),
        Protocol: optionalKey(Schema_String),
      }).annotate({ identifier: "AnalysisSecurityGroupRule" }),
      {
        Cidr: "cidr",
        Direction: "direction",
        SecurityGroupId: "securityGroupId",
        PortRange: "portRange",
        PrefixListId: "prefixListId",
        Protocol: "protocol",
      },
    ),
  ),
);

export type AnalysisSecurityGroupRule = typeof AnalysisSecurityGroupRule.Type;

export const AnalysisTransitGatewayPolicyTableEntry =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
          Protocol: optionalKey(Schema_String),
          SourceCidr: optionalKey(Schema_String),
          DestinationCidr: optionalKey(Schema_String),
          SourcePortRange: optionalKey(PortRange),
          DestinationPortRange: optionalKey(PortRange),
          TargetRouteTableId: optionalKey(Schema_String),
        }).annotate({ identifier: "AnalysisTransitGatewayPolicyTableEntry" }),
        {
          RuleNumber: "ruleNumber",
          Protocol: "protocol",
          SourceCidr: "sourceCidr",
          DestinationCidr: "destinationCidr",
          SourcePortRange: "sourcePortRange",
          DestinationPortRange: "destinationPortRange",
          TargetRouteTableId: "targetRouteTableId",
        },
      ),
    ),
  );

export type AnalysisTransitGatewayPolicyTableEntry =
  typeof AnalysisTransitGatewayPolicyTableEntry.Type;

export const FirewallStatelessRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RuleGroupArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        Sources: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        Destinations: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SourcePorts: optionalKey(awsXmlList(Schema_Array(PortRange), "item")),
        DestinationPorts: optionalKey(
          awsXmlList(Schema_Array(PortRange), "item"),
        ),
        Protocols: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_Number.check(
                Schema_isFinite(),
                isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
                isLessThanOrEqualTo(255).annotate({
                  expected: "a value less than or equal to 255",
                }),
              ),
            ),
            "item",
          ),
        ),
        RuleAction: optionalKey(Schema_String),
        Priority: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ),
      }).annotate({ identifier: "FirewallStatelessRule" }),
      {
        RuleGroupArn: "ruleGroupArn",
        Sources: "sourceSet",
        Destinations: "destinationSet",
        SourcePorts: "sourcePortSet",
        DestinationPorts: "destinationPortSet",
        Protocols: "protocolSet",
        RuleAction: "ruleAction",
        Priority: "priority",
      },
    ),
  ),
);

export type FirewallStatelessRule = typeof FirewallStatelessRule.Type;

export const FirewallStatefulRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RuleGroupArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        Sources: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        Destinations: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SourcePorts: optionalKey(awsXmlList(Schema_Array(PortRange), "item")),
        DestinationPorts: optionalKey(
          awsXmlList(Schema_Array(PortRange), "item"),
        ),
        Protocol: optionalKey(Schema_String),
        RuleAction: optionalKey(Schema_String),
        Direction: optionalKey(Schema_String),
      }).annotate({ identifier: "FirewallStatefulRule" }),
      {
        RuleGroupArn: "ruleGroupArn",
        Sources: "sourceSet",
        Destinations: "destinationSet",
        SourcePorts: "sourcePortSet",
        DestinationPorts: "destinationPortSet",
        Protocol: "protocol",
        RuleAction: "ruleAction",
        Direction: "direction",
      },
    ),
  ),
);

export type FirewallStatefulRule = typeof FirewallStatefulRule.Type;

export const NetworkAclEntry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CidrBlock: optionalKey(Schema_String),
        Egress: optionalKey(Schema_Boolean),
        IcmpTypeCode: optionalKey(IcmpTypeCode),
        Ipv6CidrBlock: optionalKey(Schema_String),
        PortRange: optionalKey(PortRange),
        Protocol: optionalKey(Schema_String),
        RuleAction: optionalKey(RuleAction),
        RuleNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "NetworkAclEntry" }),
      {
        CidrBlock: "cidrBlock",
        Egress: "egress",
        IcmpTypeCode: "icmpTypeCode",
        Ipv6CidrBlock: "ipv6CidrBlock",
        PortRange: "portRange",
        Protocol: "protocol",
        RuleAction: "ruleAction",
        RuleNumber: "ruleNumber",
      },
    ),
  ),
);

export type NetworkAclEntry = typeof NetworkAclEntry.Type;

export const PathFilter = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SourceAddress: optionalKey(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(15),
            schemaPattern_7,
          ),
        ),
        SourcePortRange: optionalKey(FilterPortRange),
        DestinationAddress: optionalKey(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(15),
            schemaPattern_7,
          ),
        ),
        DestinationPortRange: optionalKey(FilterPortRange),
      }).annotate({ identifier: "PathFilter" }),
      {
        SourceAddress: "sourceAddress",
        SourcePortRange: "sourcePortRange",
        DestinationAddress: "destinationAddress",
        DestinationPortRange: "destinationPortRange",
      },
    ),
  ),
);

export type PathFilter = typeof PathFilter.Type;

export const NetworkInterfacePermissionState = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(NetworkInterfacePermissionStateCode),
          StatusMessage: optionalKey(Schema_String),
        }).annotate({ identifier: "NetworkInterfacePermissionState" }),
        {
          State: "state",
          StatusMessage: "statusMessage",
        },
      ),
    ),
);

export type NetworkInterfacePermissionState =
  typeof NetworkInterfacePermissionState.Type;

export const RouteServerBgpOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PeerAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
        PeerLivenessDetection: optionalKey(RouteServerPeerLivenessMode),
      }).annotate({ identifier: "RouteServerBgpOptions" }),
      {
        PeerAsn: "peerAsn",
        PeerLivenessDetection: "peerLivenessDetection",
      },
    ),
  ),
);

export type RouteServerBgpOptions = typeof RouteServerBgpOptions.Type;

export const RouteServerBgpStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Status: optionalKey(RouteServerBgpState),
      }).annotate({ identifier: "RouteServerBgpStatus" }),
      {
        Status: "status",
      },
    ),
  ),
);

export type RouteServerBgpStatus = typeof RouteServerBgpStatus.Type;

export const RouteServerBfdStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Status: optionalKey(RouteServerBfdState),
      }).annotate({ identifier: "RouteServerBfdStatus" }),
      {
        Status: "status",
      },
    ),
  ),
);

export type RouteServerBfdStatus = typeof RouteServerBfdStatus.Type;

export const SecondaryNetworkIpv4CidrBlockAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociationId: optionalKey(Schema_String),
          CidrBlock: optionalKey(Schema_String),
          State: optionalKey(SecondaryNetworkCidrBlockAssociationState),
          StateReason: optionalKey(Schema_String),
        }).annotate({ identifier: "SecondaryNetworkIpv4CidrBlockAssociation" }),
        {
          AssociationId: "associationId",
          CidrBlock: "cidrBlock",
          State: "state",
          StateReason: "stateReason",
        },
      ),
    ),
  );

export type SecondaryNetworkIpv4CidrBlockAssociation =
  typeof SecondaryNetworkIpv4CidrBlockAssociation.Type;

export const SecondarySubnetIpv4CidrBlockAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociationId: optionalKey(Schema_String),
          CidrBlock: optionalKey(Schema_String),
          State: optionalKey(SecondarySubnetCidrBlockAssociationState),
          StateReason: optionalKey(Schema_String),
        }).annotate({ identifier: "SecondarySubnetIpv4CidrBlockAssociation" }),
        {
          AssociationId: "associationId",
          CidrBlock: "cidrBlock",
          State: "state",
          StateReason: "stateReason",
        },
      ),
    ),
  );

export type SecondarySubnetIpv4CidrBlockAssociation =
  typeof SecondarySubnetIpv4CidrBlockAssociation.Type;

export const SecondarySubnetIpv6CidrBlockAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociationId: optionalKey(Schema_String),
          Ipv6CidrBlock: optionalKey(Schema_String),
          State: optionalKey(SecondarySubnetCidrBlockAssociationState),
          StateReason: optionalKey(Schema_String),
        }).annotate({ identifier: "SecondarySubnetIpv6CidrBlockAssociation" }),
        {
          AssociationId: "associationId",
          Ipv6CidrBlock: "ipv6CidrBlock",
          State: "state",
          StateReason: "stateReason",
        },
      ),
    ),
  );

export type SecondarySubnetIpv6CidrBlockAssociation =
  typeof SecondarySubnetIpv6CidrBlockAssociation.Type;

export const TransitGatewayConnectOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Protocol: optionalKey(ProtocolValue),
        }).annotate({ identifier: "TransitGatewayConnectOptions" }),
        {
          Protocol: "protocol",
        },
      ),
    ),
);

export type TransitGatewayConnectOptions =
  typeof TransitGatewayConnectOptions.Type;

export const TransitGatewayMulticastDomainOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Igmpv2Support: optionalKey(Igmpv2SupportValue),
          StaticSourcesSupport: optionalKey(StaticSourcesSupportValue),
          AutoAcceptSharedAssociations: optionalKey(
            AutoAcceptSharedAssociationsValue,
          ),
        }).annotate({ identifier: "TransitGatewayMulticastDomainOptions" }),
        {
          Igmpv2Support: "igmpv2Support",
          StaticSourcesSupport: "staticSourcesSupport",
          AutoAcceptSharedAssociations: "autoAcceptSharedAssociations",
        },
      ),
    ),
  );

export type TransitGatewayMulticastDomainOptions =
  typeof TransitGatewayMulticastDomainOptions.Type;

export const TransitGatewayPolicyRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SourceCidrBlock: optionalKey(Schema_String),
        SourcePortRange: optionalKey(Schema_String),
        DestinationCidrBlock: optionalKey(Schema_String),
        DestinationPortRange: optionalKey(Schema_String),
        Protocol: optionalKey(Schema_String),
        MetaData: optionalKey(TransitGatewayPolicyRuleMetaData),
      }).annotate({ identifier: "TransitGatewayPolicyRule" }),
      {
        SourceCidrBlock: "sourceCidrBlock",
        SourcePortRange: "sourcePortRange",
        DestinationCidrBlock: "destinationCidrBlock",
        DestinationPortRange: "destinationPortRange",
        Protocol: "protocol",
        MetaData: "metaData",
      },
    ),
  ),
);

export type TransitGatewayPolicyRule = typeof TransitGatewayPolicyRule.Type;

export const VerifiedAccessEndpointRdsOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Protocol: optionalKey(VerifiedAccessEndpointProtocol),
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
          RdsDbInstanceArn: optionalKey(Schema_String),
          RdsDbClusterArn: optionalKey(Schema_String),
          RdsDbProxyArn: optionalKey(Schema_String),
          RdsEndpoint: optionalKey(Schema_String),
          SubnetIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }).annotate({ identifier: "VerifiedAccessEndpointRdsOptions" }),
        {
          Protocol: "protocol",
          Port: "port",
          RdsDbInstanceArn: "rdsDbInstanceArn",
          RdsDbClusterArn: "rdsDbClusterArn",
          RdsDbProxyArn: "rdsDbProxyArn",
          RdsEndpoint: "rdsEndpoint",
          SubnetIds: "subnetIdSet",
        },
      ),
    ),
  );

export type VerifiedAccessEndpointRdsOptions =
  typeof VerifiedAccessEndpointRdsOptions.Type;

export const VerifiedAccessEndpointLoadBalancerOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Protocol: optionalKey(VerifiedAccessEndpointProtocol),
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
          LoadBalancerArn: optionalKey(Schema_String),
          SubnetIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          PortRanges: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessEndpointPortRange), "item"),
          ),
        }).annotate({
          identifier: "VerifiedAccessEndpointLoadBalancerOptions",
        }),
        {
          Protocol: "protocol",
          Port: "port",
          LoadBalancerArn: "loadBalancerArn",
          SubnetIds: "subnetIdSet",
          PortRanges: "portRangeSet",
        },
      ),
    ),
  );

export type VerifiedAccessEndpointLoadBalancerOptions =
  typeof VerifiedAccessEndpointLoadBalancerOptions.Type;

export const VerifiedAccessEndpointEniOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInterfaceId: optionalKey(Schema_String),
          Protocol: optionalKey(VerifiedAccessEndpointProtocol),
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
          PortRanges: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessEndpointPortRange), "item"),
          ),
        }).annotate({ identifier: "VerifiedAccessEndpointEniOptions" }),
        {
          NetworkInterfaceId: "networkInterfaceId",
          Protocol: "protocol",
          Port: "port",
          PortRanges: "portRangeSet",
        },
      ),
    ),
  );

export type VerifiedAccessEndpointEniOptions =
  typeof VerifiedAccessEndpointEniOptions.Type;

export const VerifiedAccessEndpointCidrOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Cidr: optionalKey(Schema_String),
          PortRanges: optionalKey(
            awsXmlList(Schema_Array(VerifiedAccessEndpointPortRange), "item"),
          ),
          Protocol: optionalKey(VerifiedAccessEndpointProtocol),
          SubnetIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
        }).annotate({ identifier: "VerifiedAccessEndpointCidrOptions" }),
        {
          Cidr: "cidr",
          PortRanges: "portRangeSet",
          Protocol: "protocol",
          SubnetIds: "subnetIdSet",
        },
      ),
    ),
  );

export type VerifiedAccessEndpointCidrOptions =
  typeof VerifiedAccessEndpointCidrOptions.Type;

export const VerifiedAccessEndpointStatus = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(VerifiedAccessEndpointStatusCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "VerifiedAccessEndpointStatus" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
);

export type VerifiedAccessEndpointStatus =
  typeof VerifiedAccessEndpointStatus.Type;

export const VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RoutePropagationEnabled: optionalKey(Schema_Boolean),
          RouteFilter: optionalKey(
            VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter,
          ),
        }).annotate({
          identifier:
            "VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions",
        }),
        {
          RoutePropagationEnabled: "routePropagationEnabled",
          RouteFilter: "routeFilter",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions =
  typeof VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions.Type;

export const VirtualEdgeNetworkRouteServerPeerBgpOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PeerAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
          PeerLivenessDetection: optionalKey(
            VirtualEdgeNetworkRouteServerPeerLivenessDetection,
          ),
          BfdConfiguration: optionalKey(
            VirtualEdgeNetworkRouteServerPeerBfdConfiguration,
          ),
        }).annotate({
          identifier: "VirtualEdgeNetworkRouteServerPeerBgpOptions",
        }),
        {
          PeerAsn: "peerAsn",
          PeerLivenessDetection: "peerLivenessDetection",
          BfdConfiguration: "bfdConfiguration",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkRouteServerPeerBgpOptions =
  typeof VirtualEdgeNetworkRouteServerPeerBgpOptions.Type;

export const DnsOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DnsRecordIpType: optionalKey(DnsRecordIpType),
        PrivateDnsOnlyForInboundResolverEndpoint: optionalKey(Schema_Boolean),
        PrivateDnsPreference: optionalKey(Schema_String),
        PrivateDnsSpecifiedDomains: optionalKey(
          awsXmlList(
            Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
            "item",
          ),
        ),
      }).annotate({ identifier: "DnsOptions" }),
      {
        DnsRecordIpType: "dnsRecordIpType",
        PrivateDnsOnlyForInboundResolverEndpoint:
          "privateDnsOnlyForInboundResolverEndpoint",
        PrivateDnsPreference: "privateDnsPreference",
        PrivateDnsSpecifiedDomains: "privateDnsSpecifiedDomainSet",
      },
    ),
  ),
);

export type DnsOptions = typeof DnsOptions.Type;

export const ServiceTypeDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ServiceType: optionalKey(ServiceType),
      }).annotate({ identifier: "ServiceTypeDetail" }),
      {
        ServiceType: "serviceType",
      },
    ),
  ),
);

export type ServiceTypeDetail = typeof ServiceTypeDetail.Type;

export const VpnStaticRoute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DestinationCidrBlock: optionalKey(Schema_String),
        Source: optionalKey(VpnStaticRouteSource),
        State: optionalKey(VpnState),
      }).annotate({ identifier: "VpnStaticRoute" }),
      {
        DestinationCidrBlock: "destinationCidrBlock",
        Source: "source",
        State: "state",
      },
    ),
  ),
);

export type VpnStaticRoute = typeof VpnStaticRoute.Type;

export const VgwTelemetry = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AcceptedRouteCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        LastStatusChange: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        OutsideIpAddress: optionalKey(Schema_String),
        Status: optionalKey(TelemetryStatus),
        StatusMessage: optionalKey(Schema_String),
        CertificateArn: optionalKey(Schema_String),
      }).annotate({ identifier: "VgwTelemetry" }),
      {
        AcceptedRouteCount: "acceptedRouteCount",
        LastStatusChange: "lastStatusChange",
        OutsideIpAddress: "outsideIpAddress",
        Status: "status",
        StatusMessage: "statusMessage",
        CertificateArn: "certificateArn",
      },
    ),
  ),
);

export type VgwTelemetry = typeof VgwTelemetry.Type;

export const DeleteFleetError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(DeleteFleetErrorCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "DeleteFleetError" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type DeleteFleetError = typeof DeleteFleetError.Type;

export const ResponseError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(LaunchTemplateErrorCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "ResponseError" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type ResponseError = typeof ResponseError.Type;

export const DeleteQueuedReservedInstancesError =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(DeleteQueuedReservedInstancesErrorCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "DeleteQueuedReservedInstancesError" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type DeleteQueuedReservedInstancesError =
  typeof DeleteQueuedReservedInstancesError.Type;

export const IpamPoolCidrFailureReason = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(IpamPoolCidrFailureCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamPoolCidrFailureReason" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type IpamPoolCidrFailureReason = typeof IpamPoolCidrFailureReason.Type;

export const AccountVpcEncryptionControlExclusions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InternetGateway: optionalKey(VpcEncryptionControlExclusionState),
          EgressOnlyInternetGateway: optionalKey(
            VpcEncryptionControlExclusionState,
          ),
          NatGateway: optionalKey(VpcEncryptionControlExclusionState),
          VirtualPrivateGateway: optionalKey(
            VpcEncryptionControlExclusionState,
          ),
          VpcPeering: optionalKey(VpcEncryptionControlExclusionState),
          Lambda: optionalKey(VpcEncryptionControlExclusionState),
          VpcLattice: optionalKey(VpcEncryptionControlExclusionState),
          ElasticFileSystem: optionalKey(VpcEncryptionControlExclusionState),
          GlobalAccelerator: optionalKey(VpcEncryptionControlExclusionState),
          ApiGatewayV2: optionalKey(VpcEncryptionControlExclusionState),
        }).annotate({ identifier: "AccountVpcEncryptionControlExclusions" }),
        {
          InternetGateway: "internetGateway",
          EgressOnlyInternetGateway: "egressOnlyInternetGateway",
          NatGateway: "natGateway",
          VirtualPrivateGateway: "virtualPrivateGateway",
          VpcPeering: "vpcPeering",
          Lambda: "lambda",
          VpcLattice: "vpcLattice",
          ElasticFileSystem: "elasticFileSystem",
          GlobalAccelerator: "globalAccelerator",
          ApiGatewayV2: "apiGatewayV2",
        },
      ),
    ),
  );

export type AccountVpcEncryptionControlExclusions =
  typeof AccountVpcEncryptionControlExclusions.Type;

export const VpcEncryptionControlExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(VpcEncryptionControlExclusionState),
          StateMessage: optionalKey(Schema_String),
        }).annotate({ identifier: "VpcEncryptionControlExclusion" }),
        {
          State: "state",
          StateMessage: "stateMessage",
        },
      ),
    ),
);

export type VpcEncryptionControlExclusion =
  typeof VpcEncryptionControlExclusion.Type;

export const ClientVpnConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(ClientVpnConnectionStatusCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "ClientVpnConnectionStatus" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type ClientVpnConnectionStatus = typeof ClientVpnConnectionStatus.Type;

export const AssociatedTargetNetwork = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkId: optionalKey(Schema_String),
        NetworkType: optionalKey(AssociatedNetworkType),
      }).annotate({ identifier: "AssociatedTargetNetwork" }),
      {
        NetworkId: "networkId",
        NetworkType: "networkType",
      },
    ),
  ),
);

export type AssociatedTargetNetwork = typeof AssociatedTargetNetwork.Type;

export const ClientVpnAuthentication = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Type: optionalKey(ClientVpnAuthenticationType),
        ActiveDirectory: optionalKey(DirectoryServiceAuthentication),
        MutualAuthentication: optionalKey(CertificateAuthentication),
        FederatedAuthentication: optionalKey(FederatedAuthentication),
      }).annotate({ identifier: "ClientVpnAuthentication" }),
      {
        Type: "type",
        ActiveDirectory: "activeDirectory",
        MutualAuthentication: "mutualAuthentication",
        FederatedAuthentication: "federatedAuthentication",
      },
    ),
  ),
);

export type ClientVpnAuthentication = typeof ClientVpnAuthentication.Type;

export const ElasticGpuHealth = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Status: optionalKey(ElasticGpuStatus),
      }).annotate({ identifier: "ElasticGpuHealth" }),
      {
        Status: "status",
      },
    ),
  ),
);

export type ElasticGpuHealth = typeof ElasticGpuHealth.Type;

export const TargetCapacitySpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TotalTargetCapacity: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          OnDemandTargetCapacity: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          SpotTargetCapacity: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          DefaultTargetCapacityType: optionalKey(DefaultTargetCapacityType),
          TargetCapacityUnitType: optionalKey(TargetCapacityUnitType),
        }).annotate({ identifier: "TargetCapacitySpecification" }),
        {
          TotalTargetCapacity: "totalTargetCapacity",
          OnDemandTargetCapacity: "onDemandTargetCapacity",
          SpotTargetCapacity: "spotTargetCapacity",
          DefaultTargetCapacityType: "defaultTargetCapacityType",
          TargetCapacityUnitType: "targetCapacityUnitType",
        },
      ),
    ),
);

export type TargetCapacitySpecification =
  typeof TargetCapacitySpecification.Type;

export const DestinationOptionsResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FileFormat: optionalKey(DestinationFileFormat),
        HiveCompatiblePartitions: optionalKey(Schema_Boolean),
        PerHourPartition: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "DestinationOptionsResponse" }),
      {
        FileFormat: "fileFormat",
        HiveCompatiblePartitions: "hiveCompatiblePartitions",
        PerHourPartition: "perHourPartition",
      },
    ),
  ),
);

export type DestinationOptionsResponse = typeof DestinationOptionsResponse.Type;

export const TagFieldSpecificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ResourceType: optionalKey(TaggableResourceType),
          TagKeys: optionalKey(
            awsXmlList(
              Schema_Array(
                Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
              ).check(isMinLength(1), isMaxLength(2)),
              "item",
            ),
          ),
        }).annotate({ identifier: "TagFieldSpecificationResponse" }),
        {
          ResourceType: "resourceType",
          TagKeys: "tagKeySet",
        },
      ),
    ),
);

export type TagFieldSpecificationResponse =
  typeof TagFieldSpecificationResponse.Type;

export const FpgaImageState = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(FpgaImageStateCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "FpgaImageState" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type FpgaImageState = typeof FpgaImageState.Type;

export const AvailableCapacity = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailableInstanceCapacity: optionalKey(
          awsXmlList(Schema_Array(InstanceCapacity), "item"),
        ),
        AvailableVCpus: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "AvailableCapacity" }),
      {
        AvailableInstanceCapacity: "availableInstanceCapacity",
        AvailableVCpus: "availableVCpus",
      },
    ),
  ),
);

export type AvailableCapacity = typeof AvailableCapacity.Type;

export const HostCpuOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AmdSevSnp: optionalKey(AmdSevSnp),
      }).annotate({ identifier: "HostCpuOptions" }),
      {
        AmdSevSnp: "amdSevSnp",
      },
    ),
  ),
);

export type HostCpuOptions = typeof HostCpuOptions.Type;

export const ImageUsageResourceType = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceType: optionalKey(Schema_String),
        ResourceTypeOptions: optionalKey(
          awsXmlList(Schema_Array(ImageUsageResourceTypeOption), "item"),
        ),
      }).annotate({ identifier: "ImageUsageResourceType" }),
      {
        ResourceType: "resourceType",
        ResourceTypeOptions: "resourceTypeOptionSet",
      },
    ),
  ),
);

export type ImageUsageResourceType = typeof ImageUsageResourceType.Type;

export const InstanceTypeSpecification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SupportedInstanceTypes: optionalKey(
          awsXmlList(Schema_Array(InstanceTypeItem), "item"),
        ),
        UnsupportedInstanceTypes: optionalKey(
          awsXmlList(Schema_Array(InstanceTypeItem), "item"),
        ),
      }).annotate({ identifier: "InstanceTypeSpecification" }),
      {
        SupportedInstanceTypes: "supportedInstanceTypeSet",
        UnsupportedInstanceTypes: "unsupportedInstanceTypeSet",
      },
    ),
  ),
);

export type InstanceTypeSpecification = typeof InstanceTypeSpecification.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(Schema_Number.check(Schema_isFinite())),
        Name: optionalKey(InstanceStateName),
      }).annotate({ identifier: "InstanceState" }),
      {
        Code: "code",
        Name: "name",
      },
    ),
  ),
);

export type InstanceState = typeof InstanceState.Type;

export const ApplicationStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Status: optionalKey(SummaryStatus),
        ImpairedSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "ApplicationStatusSummary" }),
      {
        Status: "status",
        ImpairedSince: "impairedSince",
      },
    ),
  ),
);

export type ApplicationStatusSummary = typeof ApplicationStatusSummary.Type;

export const PerformanceStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Status: optionalKey(SummaryStatus),
        ImpairedSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Remediation: optionalKey(Schema_String),
      }).annotate({ identifier: "PerformanceStatusSummary" }),
      {
        Status: "status",
        ImpairedSince: "impairedSince",
        Remediation: "remediation",
      },
    ),
  ),
);

export type PerformanceStatusSummary = typeof PerformanceStatusSummary.Type;

export const ProcessorInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SupportedArchitectures: optionalKey(
          awsXmlList(Schema_Array(ArchitectureType), "item"),
        ),
        SustainedClockSpeedInGhz: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        SupportedFeatures: optionalKey(
          awsXmlList(Schema_Array(SupportedAdditionalProcessorFeature), "item"),
        ),
        Manufacturer: optionalKey(Schema_String),
      }).annotate({ identifier: "ProcessorInfo" }),
      {
        SupportedArchitectures: "supportedArchitectures",
        SustainedClockSpeedInGhz: "sustainedClockSpeedInGhz",
        SupportedFeatures: "supportedFeatures",
        Manufacturer: "manufacturer",
      },
    ),
  ),
);

export type ProcessorInfo = typeof ProcessorInfo.Type;

export const EbsInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EbsOptimizedSupport: optionalKey(EbsOptimizedSupport),
        EncryptionSupport: optionalKey(EbsEncryptionSupport),
        EbsOptimizedInfo: optionalKey(EbsOptimizedInfo),
        NvmeSupport: optionalKey(EbsNvmeSupport),
        MaximumEbsAttachments: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        AttachmentLimitType: optionalKey(AttachmentLimitType),
        MaximumEbsCards: optionalKey(Schema_Number.check(Schema_isFinite())),
        EbsCards: optionalKey(awsXmlList(Schema_Array(EbsCardInfo), "item")),
      }).annotate({ identifier: "EbsInfo" }),
      {
        EbsOptimizedSupport: "ebsOptimizedSupport",
        EncryptionSupport: "encryptionSupport",
        EbsOptimizedInfo: "ebsOptimizedInfo",
        NvmeSupport: "nvmeSupport",
        MaximumEbsAttachments: "maximumEbsAttachments",
        AttachmentLimitType: "attachmentLimitType",
        MaximumEbsCards: "maximumEbsCards",
        EbsCards: "ebsCardSet",
      },
    ),
  ),
);

export type EbsInfo = typeof EbsInfo.Type;

export const PlacementGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SupportedStrategies: optionalKey(
          awsXmlList(Schema_Array(PlacementGroupStrategy), "item"),
        ),
      }).annotate({ identifier: "PlacementGroupInfo" }),
      {
        SupportedStrategies: "supportedStrategies",
      },
    ),
  ),
);

export type PlacementGroupInfo = typeof PlacementGroupInfo.Type;

export const AnalysisLoadBalancerTarget = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Address: optionalKey(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(15),
            schemaPattern_7,
          ),
        ),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        Instance: optionalKey(AnalysisComponent),
        Port: optionalKey(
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
      }).annotate({ identifier: "AnalysisLoadBalancerTarget" }),
      {
        Address: "address",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        Instance: "instance",
        Port: "port",
      },
    ),
  ),
);

export type AnalysisLoadBalancerTarget = typeof AnalysisLoadBalancerTarget.Type;

export const AttachmentEnaSrdSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EnaSrdEnabled: optionalKey(Schema_Boolean),
          EnaSrdUdpSpecification: optionalKey(AttachmentEnaSrdUdpSpecification),
        }).annotate({ identifier: "AttachmentEnaSrdSpecification" }),
        {
          EnaSrdEnabled: "enaSrdEnabled",
          EnaSrdUdpSpecification: "enaSrdUdpSpecification",
        },
      ),
    ),
);

export type AttachmentEnaSrdSpecification =
  typeof AttachmentEnaSrdSpecification.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Amount: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Frequency: optionalKey(RecurringChargeFrequency),
      }).annotate({ identifier: "RecurringCharge" }),
      {
        Amount: "amount",
        Frequency: "frequency",
      },
    ),
  ),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const InitializationStatusDetails = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InitializationType: optionalKey(InitializationType),
          Progress: optionalKey(Schema_Number.check(Schema_isFinite())),
          EstimatedTimeToCompleteInSeconds: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "InitializationStatusDetails" }),
        {
          InitializationType: "initializationType",
          Progress: "progress",
          EstimatedTimeToCompleteInSeconds: "estimatedTimeToCompleteInSeconds",
        },
      ),
    ),
);

export type InitializationStatusDetails =
  typeof InitializationStatusDetails.Type;

export const MultiAvailabilityZoneStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReplicationDataState: optionalKey(ReplicationDataState),
          FailoverReadiness: optionalKey(FailoverReadiness),
          CatchupProgress: optionalKey(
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
          CatchupTotalBytes: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
        }).annotate({ identifier: "MultiAvailabilityZoneStatusDetails" }),
        {
          ReplicationDataState: "replicationDataState",
          FailoverReadiness: "failoverReadiness",
          CatchupProgress: "catchupProgress",
          CatchupTotalBytes: "catchupTotalBytes",
        },
      ),
    ),
  );

export type MultiAvailabilityZoneStatusDetails =
  typeof MultiAvailabilityZoneStatusDetails.Type;

export const DisableFastSnapshotRestoreStateErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          Error: optionalKey(DisableFastSnapshotRestoreStateError),
        }).annotate({ identifier: "DisableFastSnapshotRestoreStateErrorItem" }),
        {
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          Error: "error",
        },
      ),
    ),
  );

export type DisableFastSnapshotRestoreStateErrorItem =
  typeof DisableFastSnapshotRestoreStateErrorItem.Type;

export const EnableFastSnapshotRestoreStateErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          Error: optionalKey(EnableFastSnapshotRestoreStateError),
        }).annotate({ identifier: "EnableFastSnapshotRestoreStateErrorItem" }),
        {
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          Error: "error",
        },
      ),
    ),
  );

export type EnableFastSnapshotRestoreStateErrorItem =
  typeof EnableFastSnapshotRestoreStateErrorItem.Type;

export const MetricValue = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Metric: optionalKey(Metric),
        Value: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "MetricValue" }),
      {
        Metric: "metric",
        Value: "value",
      },
    ),
  ),
);

export type MetricValue = typeof MetricValue.Type;

export const IpamDiscoveryFailureReason = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Code: optionalKey(IpamDiscoveryFailureCode),
        Message: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamDiscoveryFailureReason" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type IpamDiscoveryFailureReason = typeof IpamDiscoveryFailureReason.Type;

export const IpamPublicAddressTags = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EipTags: optionalKey(
          awsXmlList(Schema_Array(IpamPublicAddressTag), "item"),
        ),
      }).annotate({ identifier: "IpamPublicAddressTags" }),
      {
        EipTags: "eipTagSet",
      },
    ),
  ),
);

export type IpamPublicAddressTags = typeof IpamPublicAddressTags.Type;

export const IpamPrefixListResolverRuleCondition =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Operation: optionalKey(IpamPrefixListResolverRuleConditionOperation),
          IpamPoolId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceOwner: optionalKey(Schema_String),
          ResourceRegion: optionalKey(Schema_String),
          ResourceTag: optionalKey(IpamResourceTag),
          Cidr: optionalKey(Schema_String),
        }).annotate({ identifier: "IpamPrefixListResolverRuleCondition" }),
        {
          Operation: "operation",
          IpamPoolId: "ipamPoolId",
          ResourceId: "resourceId",
          ResourceOwner: "resourceOwner",
          ResourceRegion: "resourceRegion",
          ResourceTag: "resourceTag",
          Cidr: "cidr",
        },
      ),
    ),
  );

export type IpamPrefixListResolverRuleCondition =
  typeof IpamPrefixListResolverRuleCondition.Type;

export const LaunchTemplateCpuOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CoreCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        ThreadsPerCore: optionalKey(Schema_Number.check(Schema_isFinite())),
        AmdSevSnp: optionalKey(AmdSevSnpSpecification),
        NestedVirtualization: optionalKey(NestedVirtualizationSpecification),
      }).annotate({ identifier: "LaunchTemplateCpuOptions" }),
      {
        CoreCount: "coreCount",
        ThreadsPerCore: "threadsPerCore",
        AmdSevSnp: "amdSevSnp",
        NestedVirtualization: "nestedVirtualization",
      },
    ),
  ),
);

export type LaunchTemplateCpuOptions = typeof LaunchTemplateCpuOptions.Type;

export const CpuOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CoreCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        ThreadsPerCore: optionalKey(Schema_Number.check(Schema_isFinite())),
        AmdSevSnp: optionalKey(AmdSevSnpSpecification),
        NestedVirtualization: optionalKey(NestedVirtualizationSpecification),
      }).annotate({ identifier: "CpuOptions" }),
      {
        CoreCount: "coreCount",
        ThreadsPerCore: "threadsPerCore",
        AmdSevSnp: "amdSevSnp",
        NestedVirtualization: "nestedVirtualization",
      },
    ),
  ),
);

export type CpuOptions = typeof CpuOptions.Type;

export const LaunchTemplateCapacityReservationSpecificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationPreference: optionalKey(
            CapacityReservationPreference,
          ),
          CapacityReservationTarget: optionalKey(
            CapacityReservationTargetResponse,
          ),
        }).annotate({
          identifier: "LaunchTemplateCapacityReservationSpecificationResponse",
        }),
        {
          CapacityReservationPreference: "capacityReservationPreference",
          CapacityReservationTarget: "capacityReservationTarget",
        },
      ),
    ),
  );

export type LaunchTemplateCapacityReservationSpecificationResponse =
  typeof LaunchTemplateCapacityReservationSpecificationResponse.Type;

export const CapacityReservationSpecificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationPreference: optionalKey(
            CapacityReservationPreference,
          ),
          CapacityReservationTarget: optionalKey(
            CapacityReservationTargetResponse,
          ),
        }).annotate({ identifier: "CapacityReservationSpecificationResponse" }),
        {
          CapacityReservationPreference: "capacityReservationPreference",
          CapacityReservationTarget: "capacityReservationTarget",
        },
      ),
    ),
  );

export type CapacityReservationSpecificationResponse =
  typeof CapacityReservationSpecificationResponse.Type;

export const LaunchTemplateInstanceMetadataOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(LaunchTemplateInstanceMetadataOptionsState),
          HttpTokens: optionalKey(LaunchTemplateHttpTokensState),
          HttpPutResponseHopLimit: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          HttpEndpoint: optionalKey(
            LaunchTemplateInstanceMetadataEndpointState,
          ),
          HttpProtocolIpv6: optionalKey(
            LaunchTemplateInstanceMetadataProtocolIpv6,
          ),
          InstanceMetadataTags: optionalKey(
            LaunchTemplateInstanceMetadataTagsState,
          ),
        }).annotate({ identifier: "LaunchTemplateInstanceMetadataOptions" }),
        {
          State: "state",
          HttpTokens: "httpTokens",
          HttpPutResponseHopLimit: "httpPutResponseHopLimit",
          HttpEndpoint: "httpEndpoint",
          HttpProtocolIpv6: "httpProtocolIpv6",
          InstanceMetadataTags: "instanceMetadataTags",
        },
      ),
    ),
  );

export type LaunchTemplateInstanceMetadataOptions =
  typeof LaunchTemplateInstanceMetadataOptions.Type;

export const LaunchTemplateInstanceMaintenanceOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AutoRecovery: optionalKey(LaunchTemplateAutoRecoveryState),
        }).annotate({ identifier: "LaunchTemplateInstanceMaintenanceOptions" }),
        {
          AutoRecovery: "autoRecovery",
        },
      ),
    ),
  );

export type LaunchTemplateInstanceMaintenanceOptions =
  typeof LaunchTemplateInstanceMaintenanceOptions.Type;

export const LaunchTemplateInstanceSecondaryInterfaceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DeleteOnTermination: optionalKey(Schema_Boolean),
          DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          PrivateIpAddresses: optionalKey(
            awsXmlList(
              Schema_Array(SecondaryInterfacePrivateIpAddressSpecification),
              "item",
            ),
          ),
          PrivateIpAddressCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          SecondarySubnetId: optionalKey(Schema_String),
          InterfaceType: optionalKey(SecondaryInterfaceType),
          NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv6Addresses: optionalKey(
            awsXmlList(
              Schema_Array(LaunchTemplateSecondaryInterfaceIpv6Address),
              "item",
            ),
          ),
          Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          VlanMode: optionalKey(SecondaryInterfaceVlanMode),
        }).annotate({
          identifier: "LaunchTemplateInstanceSecondaryInterfaceSpecification",
        }),
        {
          DeleteOnTermination: "deleteOnTermination",
          DeviceIndex: "deviceIndex",
          PrivateIpAddresses: "privateIpAddressesSet",
          PrivateIpAddressCount: "privateIpAddressCount",
          SecondarySubnetId: "secondarySubnetId",
          InterfaceType: "interfaceType",
          NetworkCardIndex: "networkCardIndex",
          Ipv6Addresses: "ipv6AddressSet",
          Ipv6AddressCount: "ipv6AddressCount",
          EnaQueueCount: "enaQueueCount",
          VlanMode: "vlanMode",
        },
      ),
    ),
  );

export type LaunchTemplateInstanceSecondaryInterfaceSpecification =
  typeof LaunchTemplateInstanceSecondaryInterfaceSpecification.Type;

export const RouteServerRouteInstallationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          RouteTableId: optionalKey(Schema_String),
          RouteInstallationStatus: optionalKey(
            RouteServerRouteInstallationStatus,
          ),
          RouteInstallationStatusReason: optionalKey(Schema_String),
        }).annotate({ identifier: "RouteServerRouteInstallationDetail" }),
        {
          RouteTableId: "routeTableId",
          RouteInstallationStatus: "routeInstallationStatus",
          RouteInstallationStatusReason: "routeInstallationStatusReason",
        },
      ),
    ),
  );

export type RouteServerRouteInstallationDetail =
  typeof RouteServerRouteInstallationDetail.Type;

export const UnsuccessfulInstanceCreditSpecificationItemError =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(UnsuccessfulInstanceCreditSpecificationErrorCode),
          Message: optionalKey(Schema_String),
        }).annotate({
          identifier: "UnsuccessfulInstanceCreditSpecificationItemError",
        }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type UnsuccessfulInstanceCreditSpecificationItemError =
  typeof UnsuccessfulInstanceCreditSpecificationItemError.Type;

export const Monitoring = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        MetricCategoryIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        State: optionalKey(MonitoringState),
      }).annotate({ identifier: "Monitoring" }),
      {
        MetricCategoryIds: "metricCategoryIdSet",
        State: "state",
      },
    ),
  ),
);

export type Monitoring = typeof Monitoring.Type;

export const InstancePrivateIpAddress = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Association: optionalKey(InstanceNetworkInterfaceAssociation),
        Primary: optionalKey(Schema_Boolean),
        PrivateDnsName: optionalKey(Schema_String),
        PrivateIpAddress: optionalKey(Schema_String),
      }).annotate({ identifier: "InstancePrivateIpAddress" }),
      {
        Association: "association",
        Primary: "primary",
        PrivateDnsName: "privateDnsName",
        PrivateIpAddress: "privateIpAddress",
      },
    ),
  ),
);

export type InstancePrivateIpAddress = typeof InstancePrivateIpAddress.Type;

export const ThroughResourcesStatement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ResourceStatement: optionalKey(ResourceStatement),
      }).annotate({ identifier: "ThroughResourcesStatement" }),
      {
        ResourceStatement: "resourceStatement",
      },
    ),
  ),
);

export type ThroughResourcesStatement = typeof ThroughResourcesStatement.Type;

export const EncryptionSupport = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EncryptionState: optionalKey(EncryptionStateValue),
        StateMessage: optionalKey(Schema_String),
      }).annotate({ identifier: "EncryptionSupport" }),
      {
        EncryptionState: "encryptionState",
        StateMessage: "stateMessage",
      },
    ),
  ),
);

export type EncryptionSupport = typeof EncryptionSupport.Type;

export const TransitGatewayAttachmentBgpConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAsn: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          PeerAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
          TransitGatewayAddress: optionalKey(Schema_String),
          PeerAddress: optionalKey(Schema_String),
          BgpStatus: optionalKey(BgpStatus),
        }).annotate({ identifier: "TransitGatewayAttachmentBgpConfiguration" }),
        {
          TransitGatewayAsn: "transitGatewayAsn",
          PeerAsn: "peerAsn",
          TransitGatewayAddress: "transitGatewayAddress",
          PeerAddress: "peerAddress",
          BgpStatus: "bgpStatus",
        },
      ),
    ),
  );

export type TransitGatewayAttachmentBgpConfiguration =
  typeof TransitGatewayAttachmentBgpConfiguration.Type;

export const ClientVpnEndpointAttributeStatus =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(ClientVpnEndpointAttributeStatusCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "ClientVpnEndpointAttributeStatus" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
  );

export type ClientVpnEndpointAttributeStatus =
  typeof ClientVpnEndpointAttributeStatus.Type;

export const ClientVpnTrustProvider = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TrustProviderType: optionalKey(ClientVpnDeviceTrustProviderType),
        TenantId: optionalKey(Schema_String),
        PublicSigningKeyUrl: optionalKey(Schema_String),
      }).annotate({ identifier: "ClientVpnTrustProvider" }),
      {
        TrustProviderType: "trustProviderType",
        TenantId: "tenantId",
        PublicSigningKeyUrl: "publicSigningKeyUrl",
      },
    ),
  ),
);

export type ClientVpnTrustProvider = typeof ClientVpnTrustProvider.Type;

export const CapacityReservationOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        UsageStrategy: optionalKey(FleetCapacityReservationUsageStrategy),
      }).annotate({ identifier: "CapacityReservationOptions" }),
      {
        UsageStrategy: "usageStrategy",
      },
    ),
  ),
);

export type CapacityReservationOptions = typeof CapacityReservationOptions.Type;

export const ReservedCapacityFallbackOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MarketTypes: optionalKey(
            awsXmlList(
              Schema_Array(ReservedCapacityFallbackMarketType),
              "item",
            ),
          ),
        }).annotate({ identifier: "ReservedCapacityFallbackOptions" }),
        {
          MarketTypes: "marketTypeSet",
        },
      ),
    ),
);

export type ReservedCapacityFallbackOptions =
  typeof ReservedCapacityFallbackOptions.Type;

export const InstanceStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImpairedSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Name: optionalKey(StatusName),
        Status: optionalKey(StatusType),
      }).annotate({ identifier: "InstanceStatusDetails" }),
      {
        ImpairedSince: "impairedSince",
        Name: "name",
        Status: "status",
      },
    ),
  ),
);

export type InstanceStatusDetails = typeof InstanceStatusDetails.Type;

export const EbsStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImpairedSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Name: optionalKey(StatusName),
        Status: optionalKey(StatusType),
      }).annotate({ identifier: "EbsStatusDetails" }),
      {
        ImpairedSince: "impairedSince",
        Name: "name",
        Status: "status",
      },
    ),
  ),
);

export type EbsStatusDetails = typeof EbsStatusDetails.Type;

export const DiskInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SizeInGB: optionalKey(Schema_Number.check(Schema_isFinite())),
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        Type: optionalKey(DiskType),
      }).annotate({ identifier: "DiskInfo" }),
      {
        SizeInGB: "sizeInGB",
        Count: "count",
        Type: "type",
      },
    ),
  ),
);

export type DiskInfo = typeof DiskInfo.Type;

export const NetworkCardInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        NetworkPerformance: optionalKey(Schema_String),
        MaximumNetworkInterfaces: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        AdditionalFlexibleNetworkInterfaces: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        BaselineBandwidthInGbps: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        PeakBandwidthInGbps: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        DefaultEnaQueueCountPerInterface: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaximumEnaQueueCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaximumEnaQueueCountPerInterface: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        InterfaceTypes: optionalKey(
          awsXmlList(Schema_Array(NetworkCardInterfaceType), "item"),
        ),
      }).annotate({ identifier: "NetworkCardInfo" }),
      {
        NetworkCardIndex: "networkCardIndex",
        NetworkPerformance: "networkPerformance",
        MaximumNetworkInterfaces: "maximumNetworkInterfaces",
        AdditionalFlexibleNetworkInterfaces:
          "additionalFlexibleNetworkInterfaces",
        BaselineBandwidthInGbps: "baselineBandwidthInGbps",
        PeakBandwidthInGbps: "peakBandwidthInGbps",
        DefaultEnaQueueCountPerInterface: "defaultEnaQueueCountPerInterface",
        MaximumEnaQueueCount: "maximumEnaQueueCount",
        MaximumEnaQueueCountPerInterface: "maximumEnaQueueCountPerInterface",
        InterfaceTypes: "interfaceTypeSet",
      },
    ),
  ),
);

export type NetworkCardInfo = typeof NetworkCardInfo.Type;

export const GpuDeviceInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Name: optionalKey(Schema_String),
        Manufacturer: optionalKey(Schema_String),
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        LogicalGpuCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        GpuPartitionSize: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Workloads: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        MemoryInfo: optionalKey(GpuDeviceMemoryInfo),
      }).annotate({ identifier: "GpuDeviceInfo" }),
      {
        Name: "name",
        Manufacturer: "manufacturer",
        Count: "count",
        LogicalGpuCount: "logicalGpuCount",
        GpuPartitionSize: "gpuPartitionSize",
        Workloads: "workloadSet",
        MemoryInfo: "memoryInfo",
      },
    ),
  ),
);

export type GpuDeviceInfo = typeof GpuDeviceInfo.Type;

export const FpgaDeviceInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Name: optionalKey(Schema_String),
        Manufacturer: optionalKey(Schema_String),
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        MemoryInfo: optionalKey(FpgaDeviceMemoryInfo),
      }).annotate({ identifier: "FpgaDeviceInfo" }),
      {
        Name: "name",
        Manufacturer: "manufacturer",
        Count: "count",
        MemoryInfo: "memoryInfo",
      },
    ),
  ),
);

export type FpgaDeviceInfo = typeof FpgaDeviceInfo.Type;

export const InferenceDeviceInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        Name: optionalKey(Schema_String),
        Manufacturer: optionalKey(Schema_String),
        MemoryInfo: optionalKey(InferenceDeviceMemoryInfo),
      }).annotate({ identifier: "InferenceDeviceInfo" }),
      {
        Count: "count",
        Name: "name",
        Manufacturer: "manufacturer",
        MemoryInfo: "memoryInfo",
      },
    ),
  ),
);

export type InferenceDeviceInfo = typeof InferenceDeviceInfo.Type;

export const MediaDeviceInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        Name: optionalKey(Schema_String),
        Manufacturer: optionalKey(Schema_String),
        MemoryInfo: optionalKey(MediaDeviceMemoryInfo),
      }).annotate({ identifier: "MediaDeviceInfo" }),
      {
        Count: "count",
        Name: "name",
        Manufacturer: "manufacturer",
        MemoryInfo: "memoryInfo",
      },
    ),
  ),
);

export type MediaDeviceInfo = typeof MediaDeviceInfo.Type;

export const NeuronDeviceInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Count: optionalKey(Schema_Number.check(Schema_isFinite())),
        Name: optionalKey(Schema_String),
        CoreInfo: optionalKey(NeuronDeviceCoreInfo),
        MemoryInfo: optionalKey(NeuronDeviceMemoryInfo),
      }).annotate({ identifier: "NeuronDeviceInfo" }),
      {
        Count: "count",
        Name: "name",
        CoreInfo: "coreInfo",
        MemoryInfo: "memoryInfo",
      },
    ),
  ),
);

export type NeuronDeviceInfo = typeof NeuronDeviceInfo.Type;

export const RuleGroupRuleOptionsPair = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RuleGroupArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        RuleOptions: optionalKey(awsXmlList(Schema_Array(RuleOption), "item")),
      }).annotate({ identifier: "RuleGroupRuleOptionsPair" }),
      {
        RuleGroupArn: "ruleGroupArn",
        RuleOptions: "ruleOptionSet",
      },
    ),
  ),
);

export type RuleGroupRuleOptionsPair = typeof RuleGroupRuleOptionsPair.Type;

export const FlexCostAllocationCidrRangeSpecifications =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrefixesType: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      Prefixes: awsXmlList(
        Schema_Array(FlexCostAllocationCidrMapping).check(
          isMinLength(1),
          isMaxLength(100),
        ),
        "item",
      ),
    }).annotate({ identifier: "FlexCostAllocationCidrRangeSpecifications" }),
  );

export type FlexCostAllocationCidrRangeSpecifications =
  typeof FlexCostAllocationCidrRangeSpecifications.Type;

export const VolumeStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Name: optionalKey(VolumeStatusName),
        Status: optionalKey(Schema_String),
      }).annotate({ identifier: "VolumeStatusDetails" }),
      {
        Name: "name",
        Status: "status",
      },
    ),
  ),
);

export type VolumeStatusDetails = typeof VolumeStatusDetails.Type;

export const LaunchTemplateEnaSrdSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EnaSrdEnabled: optionalKey(Schema_Boolean),
          EnaSrdUdpSpecification: optionalKey(
            LaunchTemplateEnaSrdUdpSpecification,
          ),
        }).annotate({ identifier: "LaunchTemplateEnaSrdSpecification" }),
        {
          EnaSrdEnabled: "enaSrdEnabled",
          EnaSrdUdpSpecification: "enaSrdUdpSpecification",
        },
      ),
    ),
  );

export type LaunchTemplateEnaSrdSpecification =
  typeof LaunchTemplateEnaSrdSpecification.Type;

export const VpnTunnelLogOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CloudWatchLogOptions: optionalKey(CloudWatchLogOptions),
      }).annotate({ identifier: "VpnTunnelLogOptions" }),
      {
        CloudWatchLogOptions: "cloudWatchLogOptions",
      },
    ),
  ),
);

export type VpnTunnelLogOptions = typeof VpnTunnelLogOptions.Type;

export const VpnAdditionalKeyExchange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AdditionalKeyExchangeRound: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        KeyExchangeMethods: optionalKey(
          awsXmlList(
            Schema_Array(AdditionalKeyExchangeMethodsListValue),
            "item",
          ),
        ),
        Requirement: optionalKey(AdditionalKeyExchangeRequirement),
      }).annotate({ identifier: "VpnAdditionalKeyExchange" }),
      {
        AdditionalKeyExchangeRound: "additionalKeyExchangeRound",
        KeyExchangeMethods: "keyExchangeMethodSet",
        Requirement: "requirement",
      },
    ),
  ),
);

export type VpnAdditionalKeyExchange = typeof VpnAdditionalKeyExchange.Type;

export const ApplicationStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ApplicationStatusCheckId: optionalKey(Schema_String),
        CheckUpdateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Aggregation: optionalKey(AggregationStatusEnum),
        Status: optionalKey(ApplicationStatusCheckEnum),
        StatusTimeStamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        StatusSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Reason: optionalKey(ApplicationStatusReason),
      }).annotate({ identifier: "ApplicationStatusDetail" }),
      {
        ApplicationStatusCheckId: "applicationStatusCheckId",
        CheckUpdateTime: "checkUpdateTime",
        Aggregation: "aggregation",
        Status: "status",
        StatusTimeStamp: "statusTimeStamp",
        StatusSince: "statusSince",
        Reason: "reason",
      },
    ),
  ),
);

export type ApplicationStatusDetail = typeof ApplicationStatusDetail.Type;

export const CpuPerformanceFactorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          References: optionalKey(
            awsXmlList(Schema_Array(PerformanceFactorReferenceRequest), "item"),
          ),
        }).annotate({ identifier: "CpuPerformanceFactorRequest" }),
        {
          References: "Reference",
        },
      ),
    ),
);

export type CpuPerformanceFactorRequest =
  typeof CpuPerformanceFactorRequest.Type;

export const FleetSpotCapacityRebalance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReplacementStrategy: optionalKey(FleetReplacementStrategy),
        TerminationDelay: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "FleetSpotCapacityRebalance" }),
      {
        ReplacementStrategy: "replacementStrategy",
        TerminationDelay: "terminationDelay",
      },
    ),
  ),
);

export type FleetSpotCapacityRebalance = typeof FleetSpotCapacityRebalance.Type;

export const SpotCapacityRebalance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReplacementStrategy: optionalKey(ReplacementStrategy),
        TerminationDelay: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "SpotCapacityRebalance" }),
      {
        ReplacementStrategy: "replacementStrategy",
        TerminationDelay: "terminationDelay",
      },
    ),
  ),
);

export type SpotCapacityRebalance = typeof SpotCapacityRebalance.Type;

export const ClassicLoadBalancersConfig = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClassicLoadBalancers: optionalKey(
          awsXmlList(
            Schema_Array(ClassicLoadBalancer).check(
              isMinLength(1),
              isMaxLength(5),
            ),
            "item",
          ),
        ),
      }).annotate({ identifier: "ClassicLoadBalancersConfig" }),
      {
        ClassicLoadBalancers: "classicLoadBalancers",
      },
    ),
  ),
);

export type ClassicLoadBalancersConfig = typeof ClassicLoadBalancersConfig.Type;

export const TargetGroupsConfig = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TargetGroups: optionalKey(
          awsXmlList(
            Schema_Array(TargetGroup).check(isMinLength(1), isMaxLength(5)),
            "item",
          ),
        ),
      }).annotate({ identifier: "TargetGroupsConfig" }),
      {
        TargetGroups: "targetGroups",
      },
    ),
  ),
);

export type TargetGroupsConfig = typeof TargetGroupsConfig.Type;

export const EnaSrdSpecificationRequest = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EnaSrdEnabled: optionalKey(Schema_Boolean),
        EnaSrdUdpSpecification: optionalKey(EnaSrdUdpSpecificationRequest),
      }).annotate({ identifier: "EnaSrdSpecificationRequest" }),
    ),
  ),
);

export type EnaSrdSpecificationRequest = typeof EnaSrdSpecificationRequest.Type;

export const VerifiedAccessLogDeliveryStatus = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Code: optionalKey(VerifiedAccessLogDeliveryStatusCode),
          Message: optionalKey(Schema_String),
        }).annotate({ identifier: "VerifiedAccessLogDeliveryStatus" }),
        {
          Code: "code",
          Message: "message",
        },
      ),
    ),
);

export type VerifiedAccessLogDeliveryStatus =
  typeof VerifiedAccessLogDeliveryStatus.Type;

export const CpuPerformanceFactor = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        References: optionalKey(
          awsXmlList(Schema_Array(PerformanceFactorReference), "item"),
        ),
      }).annotate({ identifier: "CpuPerformanceFactor" }),
      {
        References: "referenceSet",
      },
    ),
  ),
);

export type CpuPerformanceFactor = typeof CpuPerformanceFactor.Type;

export const InstanceAttachmentEnaSrdSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          EnaSrdEnabled: optionalKey(Schema_Boolean),
          EnaSrdUdpSpecification: optionalKey(
            InstanceAttachmentEnaSrdUdpSpecification,
          ),
        }).annotate({ identifier: "InstanceAttachmentEnaSrdSpecification" }),
        {
          EnaSrdEnabled: "enaSrdEnabled",
          EnaSrdUdpSpecification: "enaSrdUdpSpecification",
        },
      ),
    ),
  );

export type InstanceAttachmentEnaSrdSpecification =
  typeof InstanceAttachmentEnaSrdSpecification.Type;

export const DhcpOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        DhcpOptionsId: optionalKey(Schema_String),
        DhcpConfigurations: optionalKey(
          awsXmlList(Schema_Array(DhcpConfiguration), "item"),
        ),
      }).annotate({ identifier: "DhcpOptions" }),
      {
        OwnerId: "ownerId",
        Tags: "tagSet",
        DhcpOptionsId: "dhcpOptionsId",
        DhcpConfigurations: "dhcpConfigurationSet",
      },
    ),
  ),
);

export type DhcpOptions = typeof DhcpOptions.Type;

export const ImportVolumeTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        BytesConverted: optionalKey(Schema_Number.check(Schema_isFinite())),
        Description: optionalKey(Schema_String),
        Image: optionalKey(DiskImageDescription),
        Volume: optionalKey(DiskImageVolumeDescription),
      }).annotate({ identifier: "ImportVolumeTaskDetails" }),
      {
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        BytesConverted: "bytesConverted",
        Description: "description",
        Image: "image",
        Volume: "volume",
      },
    ),
  ),
);

export type ImportVolumeTaskDetails = typeof ImportVolumeTaskDetails.Type;

export const ImportInstanceVolumeDetailItem = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AvailabilityZone: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          BytesConverted: optionalKey(Schema_Number.check(Schema_isFinite())),
          Description: optionalKey(Schema_String),
          Image: optionalKey(DiskImageDescription),
          Status: optionalKey(Schema_String),
          StatusMessage: optionalKey(Schema_String),
          Volume: optionalKey(DiskImageVolumeDescription),
        }).annotate({ identifier: "ImportInstanceVolumeDetailItem" }),
        {
          AvailabilityZone: "availabilityZone",
          AvailabilityZoneId: "availabilityZoneId",
          BytesConverted: "bytesConverted",
          Description: "description",
          Image: "image",
          Status: "status",
          StatusMessage: "statusMessage",
          Volume: "volume",
        },
      ),
    ),
);

export type ImportInstanceVolumeDetailItem =
  typeof ImportInstanceVolumeDetailItem.Type;

export const TransitGatewayMeteringPolicyEntry =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PolicyRuleNumber: optionalKey(Schema_String),
          MeteredAccount: optionalKey(TransitGatewayMeteringPayerType),
          State: optionalKey(TransitGatewayMeteringPolicyEntryState),
          UpdatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          UpdateEffectiveAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          MeteringPolicyRule: optionalKey(TransitGatewayMeteringPolicyRule),
        }).annotate({ identifier: "TransitGatewayMeteringPolicyEntry" }),
        {
          PolicyRuleNumber: "policyRuleNumber",
          MeteredAccount: "meteredAccount",
          State: "state",
          UpdatedAt: "updatedAt",
          UpdateEffectiveAt: "updateEffectiveAt",
          MeteringPolicyRule: "meteringPolicyRule",
        },
      ),
    ),
  );

export type TransitGatewayMeteringPolicyEntry =
  typeof TransitGatewayMeteringPolicyEntry.Type;

export const TransitGatewayPrefixListReference =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayRouteTableId: optionalKey(Schema_String),
          PrefixListId: optionalKey(Schema_String),
          PrefixListOwnerId: optionalKey(Schema_String),
          State: optionalKey(TransitGatewayPrefixListReferenceState),
          Blackhole: optionalKey(Schema_Boolean),
          TransitGatewayAttachment: optionalKey(
            TransitGatewayPrefixListAttachment,
          ),
        }).annotate({ identifier: "TransitGatewayPrefixListReference" }),
        {
          TransitGatewayRouteTableId: "transitGatewayRouteTableId",
          PrefixListId: "prefixListId",
          PrefixListOwnerId: "prefixListOwnerId",
          State: "state",
          Blackhole: "blackhole",
          TransitGatewayAttachment: "transitGatewayAttachment",
        },
      ),
    ),
  );

export type TransitGatewayPrefixListReference =
  typeof TransitGatewayPrefixListReference.Type;

export const TransitGatewayRoute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DestinationCidrBlock: optionalKey(Schema_String),
        PrefixListId: optionalKey(Schema_String),
        TransitGatewayRouteTableAnnouncementId: optionalKey(Schema_String),
        TransitGatewayAttachments: optionalKey(
          awsXmlList(Schema_Array(TransitGatewayRouteAttachment), "item"),
        ),
        Type: optionalKey(TransitGatewayRouteType),
        State: optionalKey(TransitGatewayRouteState),
      }).annotate({ identifier: "TransitGatewayRoute" }),
      {
        DestinationCidrBlock: "destinationCidrBlock",
        PrefixListId: "prefixListId",
        TransitGatewayRouteTableAnnouncementId:
          "transitGatewayRouteTableAnnouncementId",
        TransitGatewayAttachments: "transitGatewayAttachments",
        Type: "type",
        State: "state",
      },
    ),
  ),
);

export type TransitGatewayRoute = typeof TransitGatewayRoute.Type;

export const TargetNetwork = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AssociationId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        TargetNetworkId: optionalKey(Schema_String),
        ClientVpnEndpointId: optionalKey(Schema_String),
        Status: optionalKey(AssociationStatus),
        SecurityGroups: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AvailabilityZones: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AvailabilityZoneIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
      }).annotate({ identifier: "TargetNetwork" }),
      {
        AssociationId: "associationId",
        VpcId: "vpcId",
        TargetNetworkId: "targetNetworkId",
        ClientVpnEndpointId: "clientVpnEndpointId",
        Status: "status",
        SecurityGroups: "securityGroups",
        AvailabilityZones: "availabilityZoneSet",
        AvailabilityZoneIds: "availabilityZoneIdSet",
      },
    ),
  ),
);

export type TargetNetwork = typeof TargetNetwork.Type;

export const ByoipCidr = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        AsnAssociations: optionalKey(
          awsXmlList(Schema_Array(AsnAssociation), "item"),
        ),
        StatusMessage: optionalKey(Schema_String),
        State: optionalKey(ByoipCidrState),
        NetworkBorderGroup: optionalKey(Schema_String),
        AdvertisementType: optionalKey(Schema_String),
        PoolId: optionalKey(Schema_String),
        IpamPoolId: optionalKey(Schema_String),
      }).annotate({ identifier: "ByoipCidr" }),
      {
        Cidr: "cidr",
        Description: "description",
        AsnAssociations: "asnAssociationSet",
        StatusMessage: "statusMessage",
        State: "state",
        NetworkBorderGroup: "networkBorderGroup",
        AdvertisementType: "advertisementType",
        PoolId: "poolId",
        IpamPoolId: "ipamPoolId",
      },
    ),
  ),
);

export type ByoipCidr = typeof ByoipCidr.Type;

export const RouteTableAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Main: optionalKey(Schema_Boolean),
        RouteTableAssociationId: optionalKey(Schema_String),
        RouteTableId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        GatewayId: optionalKey(Schema_String),
        PublicIpv4Pool: optionalKey(Schema_String),
        AssociationState: optionalKey(RouteTableAssociationState),
      }).annotate({ identifier: "RouteTableAssociation" }),
      {
        Main: "main",
        RouteTableAssociationId: "routeTableAssociationId",
        RouteTableId: "routeTableId",
        SubnetId: "subnetId",
        GatewayId: "gatewayId",
        PublicIpv4Pool: "publicIpv4Pool",
        AssociationState: "associationState",
      },
    ),
  ),
);

export type RouteTableAssociation = typeof RouteTableAssociation.Type;

export const TransitGatewayAttachment = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayAttachmentId: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        TransitGatewayOwnerId: optionalKey(Schema_String),
        ResourceOwnerId: optionalKey(Schema_String),
        ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
        ResourceId: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayAttachmentState),
        Association: optionalKey(TransitGatewayAttachmentAssociation),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        NatGatewaySupport: optionalKey(
          TransitGatewayAttachmentNatGatewaySupportState,
        ),
      }).annotate({ identifier: "TransitGatewayAttachment" }),
      {
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
        TransitGatewayId: "transitGatewayId",
        TransitGatewayOwnerId: "transitGatewayOwnerId",
        ResourceOwnerId: "resourceOwnerId",
        ResourceType: "resourceType",
        ResourceId: "resourceId",
        State: "state",
        Association: "association",
        CreationTime: "creationTime",
        Tags: "tagSet",
        NatGatewaySupport: "natGatewaySupport",
      },
    ),
  ),
);

export type TransitGatewayAttachment = typeof TransitGatewayAttachment.Type;

export const VerifiedAccessInstance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VerifiedAccessInstanceId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        VerifiedAccessTrustProviders: optionalKey(
          awsXmlList(
            Schema_Array(VerifiedAccessTrustProviderCondensed),
            "item",
          ),
        ),
        CreationTime: optionalKey(Schema_String),
        LastUpdatedTime: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        FipsEnabled: optionalKey(Schema_Boolean),
        CidrEndpointsCustomSubDomain: optionalKey(
          VerifiedAccessInstanceCustomSubDomain,
        ),
      }).annotate({ identifier: "VerifiedAccessInstance" }),
      {
        VerifiedAccessInstanceId: "verifiedAccessInstanceId",
        Description: "description",
        VerifiedAccessTrustProviders: "verifiedAccessTrustProviderSet",
        CreationTime: "creationTime",
        LastUpdatedTime: "lastUpdatedTime",
        Tags: "tagSet",
        FipsEnabled: "fipsEnabled",
        CidrEndpointsCustomSubDomain: "cidrEndpointsCustomSubDomain",
      },
    ),
  ),
);

export type VerifiedAccessInstance = typeof VerifiedAccessInstance.Type;

export const VpnGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AmazonSideAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpnGatewayId: optionalKey(Schema_String),
        State: optionalKey(VpnState),
        Type: optionalKey(GatewayType),
        AvailabilityZone: optionalKey(Schema_String),
        VpcAttachments: optionalKey(
          awsXmlList(Schema_Array(VpcAttachment), "item"),
        ),
      }).annotate({ identifier: "VpnGateway" }),
      {
        AmazonSideAsn: "amazonSideAsn",
        Tags: "tagSet",
        VpnGatewayId: "vpnGatewayId",
        State: "state",
        Type: "type",
        AvailabilityZone: "availabilityZone",
        VpcAttachments: "attachments",
      },
    ),
  ),
);

export type VpnGateway = typeof VpnGateway.Type;

export const EgressOnlyInternetGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Attachments: optionalKey(
          awsXmlList(Schema_Array(InternetGatewayAttachment), "item"),
        ),
        EgressOnlyInternetGatewayId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "EgressOnlyInternetGateway" }),
      {
        Attachments: "attachmentSet",
        EgressOnlyInternetGatewayId: "egressOnlyInternetGatewayId",
        Tags: "tagSet",
      },
    ),
  ),
);

export type EgressOnlyInternetGateway = typeof EgressOnlyInternetGateway.Type;

export const InternetGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Attachments: optionalKey(
          awsXmlList(Schema_Array(InternetGatewayAttachment), "item"),
        ),
        InternetGatewayId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "InternetGateway" }),
      {
        Attachments: "attachmentSet",
        InternetGatewayId: "internetGatewayId",
        OwnerId: "ownerId",
        Tags: "tagSet",
      },
    ),
  ),
);

export type InternetGateway = typeof InternetGateway.Type;

export const SecondaryInterface = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        Attachment: optionalKey(SecondaryInterfaceAttachment),
        MacAddress: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        PrivateIpv4Addresses: optionalKey(
          awsXmlList(Schema_Array(SecondaryInterfaceIpv4Address), "item"),
        ),
        SecondaryInterfaceId: optionalKey(Schema_String),
        SecondaryInterfaceArn: optionalKey(Schema_String),
        SecondaryInterfaceType: optionalKey(SecondaryInterfaceType),
        SecondarySubnetId: optionalKey(Schema_String),
        SecondaryNetworkId: optionalKey(Schema_String),
        SecondaryNetworkType: optionalKey(SecondaryNetworkType),
        SourceDestCheck: optionalKey(Schema_Boolean),
        Status: optionalKey(SecondaryInterfaceStatus),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Ipv6Addresses: optionalKey(
          awsXmlList(Schema_Array(SecondaryInterfaceIpv6Address), "item"),
        ),
        VlanMode: optionalKey(SecondaryInterfaceVlanMode),
      }).annotate({ identifier: "SecondaryInterface" }),
      {
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        Attachment: "attachment",
        MacAddress: "macAddress",
        OwnerId: "ownerId",
        PrivateIpv4Addresses: "privateIpv4AddressSet",
        SecondaryInterfaceId: "secondaryInterfaceId",
        SecondaryInterfaceArn: "secondaryInterfaceArn",
        SecondaryInterfaceType: "secondaryInterfaceType",
        SecondarySubnetId: "secondarySubnetId",
        SecondaryNetworkId: "secondaryNetworkId",
        SecondaryNetworkType: "secondaryNetworkType",
        SourceDestCheck: "sourceDestCheck",
        Status: "status",
        Tags: "tagSet",
        Ipv6Addresses: "ipv6AddressSet",
        VlanMode: "vlanMode",
      },
    ),
  ),
);

export type SecondaryInterface = typeof SecondaryInterface.Type;

export const InstanceSecondaryInterface = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Attachment: optionalKey(InstanceSecondaryInterfaceAttachment),
        MacAddress: optionalKey(Schema_String),
        SecondaryInterfaceId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        PrivateIpAddresses: optionalKey(
          awsXmlList(
            Schema_Array(InstanceSecondaryInterfacePrivateIpAddress),
            "item",
          ),
        ),
        SourceDestCheck: optionalKey(Schema_Boolean),
        Status: optionalKey(SecondaryInterfaceStatus),
        SecondarySubnetId: optionalKey(Schema_String),
        SecondaryNetworkId: optionalKey(Schema_String),
        InterfaceType: optionalKey(SecondaryInterfaceType),
        Ipv6Addresses: optionalKey(
          awsXmlList(
            Schema_Array(InstanceSecondaryInterfaceIpv6Address),
            "item",
          ),
        ),
        VlanMode: optionalKey(SecondaryInterfaceVlanMode),
      }).annotate({ identifier: "InstanceSecondaryInterface" }),
      {
        Attachment: "attachment",
        MacAddress: "macAddress",
        SecondaryInterfaceId: "secondaryInterfaceId",
        OwnerId: "ownerId",
        PrivateIpAddresses: "privateIpAddressSet",
        SourceDestCheck: "sourceDestCheck",
        Status: "status",
        SecondarySubnetId: "secondarySubnetId",
        SecondaryNetworkId: "secondaryNetworkId",
        InterfaceType: "interfaceType",
        Ipv6Addresses: "ipv6AddressSet",
        VlanMode: "vlanMode",
      },
    ),
  ),
);

export type InstanceSecondaryInterface = typeof InstanceSecondaryInterface.Type;

export const AuthorizationRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientVpnEndpointId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        GroupId: optionalKey(Schema_String),
        AccessAll: optionalKey(Schema_Boolean),
        DestinationCidr: optionalKey(Schema_String),
        Status: optionalKey(ClientVpnAuthorizationRuleStatus),
      }).annotate({ identifier: "AuthorizationRule" }),
      {
        ClientVpnEndpointId: "clientVpnEndpointId",
        Description: "description",
        GroupId: "groupId",
        AccessAll: "accessAll",
        DestinationCidr: "destinationCidr",
        Status: "status",
      },
    ),
  ),
);

export type AuthorizationRule = typeof AuthorizationRule.Type;

export const CapacityReservationBillingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationId: optionalKey(Schema_String),
          RequestedBy: optionalKey(Schema_String),
          UnusedReservationBillingOwnerId: optionalKey(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_5,
            ),
          ),
          LastUpdateTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Status: optionalKey(CapacityReservationBillingRequestStatus),
          StatusMessage: optionalKey(Schema_String),
          CapacityReservationInfo: optionalKey(CapacityReservationInfo),
        }).annotate({ identifier: "CapacityReservationBillingRequest" }),
        {
          CapacityReservationId: "capacityReservationId",
          RequestedBy: "requestedBy",
          UnusedReservationBillingOwnerId: "unusedReservationBillingOwnerId",
          LastUpdateTime: "lastUpdateTime",
          Status: "status",
          StatusMessage: "statusMessage",
          CapacityReservationInfo: "capacityReservationInfo",
        },
      ),
    ),
  );

export type CapacityReservationBillingRequest =
  typeof CapacityReservationBillingRequest.Type;

export const ClientVpnRoute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientVpnEndpointId: optionalKey(Schema_String),
        DestinationCidr: optionalKey(Schema_String),
        TargetSubnet: optionalKey(Schema_String),
        Type: optionalKey(Schema_String),
        Origin: optionalKey(Schema_String),
        Status: optionalKey(ClientVpnRouteStatus),
        Description: optionalKey(Schema_String),
        TransitGatewayAttachmentId: optionalKey(Schema_String),
      }).annotate({ identifier: "ClientVpnRoute" }),
      {
        ClientVpnEndpointId: "clientVpnEndpointId",
        DestinationCidr: "destinationCidr",
        TargetSubnet: "targetSubnet",
        Type: "type",
        Origin: "origin",
        Status: "status",
        Description: "description",
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
      },
    ),
  ),
);

export type ClientVpnRoute = typeof ClientVpnRoute.Type;

export const PathStatement = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PacketHeaderStatement: optionalKey(PacketHeaderStatement),
        ResourceStatement: optionalKey(ResourceStatement),
      }).annotate({ identifier: "PathStatement" }),
      {
        PacketHeaderStatement: "packetHeaderStatement",
        ResourceStatement: "resourceStatement",
      },
    ),
  ),
);

export type PathStatement = typeof PathStatement.Type;

export const TrafficMirrorFilter = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TrafficMirrorFilterId: optionalKey(Schema_String),
        IngressFilterRules: optionalKey(
          awsXmlList(Schema_Array(TrafficMirrorFilterRule), "item"),
        ),
        EgressFilterRules: optionalKey(
          awsXmlList(Schema_Array(TrafficMirrorFilterRule), "item"),
        ),
        NetworkServices: optionalKey(
          awsXmlList(Schema_Array(TrafficMirrorNetworkService), "item"),
        ),
        Description: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TrafficMirrorFilter" }),
      {
        TrafficMirrorFilterId: "trafficMirrorFilterId",
        IngressFilterRules: "ingressFilterRuleSet",
        EgressFilterRules: "egressFilterRuleSet",
        NetworkServices: "networkServiceSet",
        Description: "description",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TrafficMirrorFilter = typeof TrafficMirrorFilter.Type;

export const Volume = /* @__PURE__ */ initializeSchema(() =>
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
      }).annotate({ identifier: "Volume" }),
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

export type Volume = typeof Volume.Type;

export const VolumeModification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VolumeId: optionalKey(Schema_String),
        ModificationState: optionalKey(VolumeModificationState),
        StatusMessage: optionalKey(Schema_String),
        TargetSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        TargetIops: optionalKey(Schema_Number.check(Schema_isFinite())),
        TargetVolumeType: optionalKey(VolumeType),
        TargetThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
        TargetMultiAttachEnabled: optionalKey(Schema_Boolean),
        OriginalSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        OriginalIops: optionalKey(Schema_Number.check(Schema_isFinite())),
        OriginalVolumeType: optionalKey(VolumeType),
        OriginalThroughput: optionalKey(Schema_Number.check(Schema_isFinite())),
        OriginalMultiAttachEnabled: optionalKey(Schema_Boolean),
        Progress: optionalKey(Schema_Number.check(Schema_isFinite())),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Operator: optionalKey(OperatorResponse),
        OriginalMultiAvailabilityZoneConfiguration: optionalKey(
          MultiAvailabilityZoneVolumeConfiguration,
        ),
        TargetMultiAvailabilityZoneConfiguration: optionalKey(
          MultiAvailabilityZoneVolumeConfiguration,
        ),
        TargetTrimOnAttach: optionalKey(TrimOnAttach),
        OriginalTrimOnAttach: optionalKey(TrimOnAttach),
      }).annotate({ identifier: "VolumeModification" }),
      {
        VolumeId: "volumeId",
        ModificationState: "modificationState",
        StatusMessage: "statusMessage",
        TargetSize: "targetSize",
        TargetIops: "targetIops",
        TargetVolumeType: "targetVolumeType",
        TargetThroughput: "targetThroughput",
        TargetMultiAttachEnabled: "targetMultiAttachEnabled",
        OriginalSize: "originalSize",
        OriginalIops: "originalIops",
        OriginalVolumeType: "originalVolumeType",
        OriginalThroughput: "originalThroughput",
        OriginalMultiAttachEnabled: "originalMultiAttachEnabled",
        Progress: "progress",
        StartTime: "startTime",
        EndTime: "endTime",
        Operator: "operator",
        OriginalMultiAvailabilityZoneConfiguration:
          "originalMultiAvailabilityZoneConfiguration",
        TargetMultiAvailabilityZoneConfiguration:
          "targetMultiAvailabilityZoneConfiguration",
        TargetTrimOnAttach: "targetTrimOnAttach",
        OriginalTrimOnAttach: "originalTrimOnAttach",
      },
    ),
  ),
);

export type VolumeModification = typeof VolumeModification.Type;

export const VolumeRecycleBinInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VolumeId: optionalKey(Schema_String),
        VolumeType: optionalKey(VolumeType),
        State: optionalKey(VolumeState),
        Size: optionalKey(Schema_Number.check(Schema_isFinite())),
        Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
        Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
        OutpostArn: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        SourceVolumeId: optionalKey(Schema_String),
        SnapshotId: optionalKey(Schema_String),
        Operator: optionalKey(OperatorResponse),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RecycleBinEnterTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RecycleBinExitTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        MultiAvailabilityZoneConfiguration: optionalKey(
          MultiAvailabilityZoneVolumeConfiguration,
        ),
      }).annotate({ identifier: "VolumeRecycleBinInfo" }),
      {
        VolumeId: "volumeId",
        VolumeType: "volumeType",
        State: "state",
        Size: "size",
        Iops: "iops",
        Throughput: "throughput",
        OutpostArn: "outpostArn",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        SourceVolumeId: "sourceVolumeId",
        SnapshotId: "snapshotId",
        Operator: "operator",
        CreateTime: "createTime",
        RecycleBinEnterTime: "recycleBinEnterTime",
        RecycleBinExitTime: "recycleBinExitTime",
        MultiAvailabilityZoneConfiguration:
          "multiAvailabilityZoneConfiguration",
      },
    ),
  ),
);

export type VolumeRecycleBinInfo = typeof VolumeRecycleBinInfo.Type;

export const EbsBlockDevice = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DeleteOnTermination: optionalKey(Schema_Boolean),
        Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
        SnapshotId: optionalKey(Schema_String),
        VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        VolumeType: optionalKey(VolumeType),
        KmsKeyId: optionalKey(Schema_String),
        Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
        OutpostArn: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        MultiAvailabilityZoneConfiguration: optionalKey(
          MultiAvailabilityZoneVolumeConfiguration,
        ),
        Encrypted: optionalKey(Schema_Boolean),
        VolumeInitializationRate: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        AvailabilityZoneId: optionalKey(Schema_String),
        EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        VolumePlacement: optionalKey(VolumePlacement),
      }).annotate({ identifier: "EbsBlockDevice" }),
      {
        DeleteOnTermination: "deleteOnTermination",
        Iops: "iops",
        SnapshotId: "snapshotId",
        VolumeSize: "volumeSize",
        VolumeType: "volumeType",
        KmsKeyId: "kmsKeyId",
        Throughput: "throughput",
        OutpostArn: "outpostArn",
        AvailabilityZone: "availabilityZone",
        MultiAvailabilityZoneConfiguration:
          "multiAvailabilityZoneConfiguration",
        Encrypted: "encrypted",
      },
    ),
  ),
);

export type EbsBlockDevice = typeof EbsBlockDevice.Type;

export const EbsInstanceBlockDevice = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AttachTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DeleteOnTermination: optionalKey(Schema_Boolean),
        Status: optionalKey(AttachmentStatus),
        VolumeId: optionalKey(Schema_String),
        AssociatedResource: optionalKey(Schema_String),
        VolumeOwnerId: optionalKey(Schema_String),
        Operator: optionalKey(OperatorResponse),
        EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        MultiAvailabilityZoneConfiguration: optionalKey(
          MultiAvailabilityZoneVolumeConfiguration,
        ),
        TrimState: optionalKey(TrimState),
      }).annotate({ identifier: "EbsInstanceBlockDevice" }),
      {
        AttachTime: "attachTime",
        DeleteOnTermination: "deleteOnTermination",
        Status: "status",
        VolumeId: "volumeId",
        AssociatedResource: "associatedResource",
        VolumeOwnerId: "volumeOwnerId",
        Operator: "operator",
        EbsCardIndex: "ebsCardIndex",
        MultiAvailabilityZoneConfiguration:
          "multiAvailabilityZoneConfiguration",
        TrimState: "trimState",
      },
    ),
  ),
);

export type EbsInstanceBlockDevice = typeof EbsInstanceBlockDevice.Type;

export const LaunchTemplateEbsBlockDevice = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Encrypted: optionalKey(Schema_Boolean),
          DeleteOnTermination: optionalKey(Schema_Boolean),
          Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
          KmsKeyId: optionalKey(Schema_String),
          SnapshotId: optionalKey(Schema_String),
          VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
          VolumeType: optionalKey(VolumeType),
          Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
          VolumeInitializationRate: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          EbsCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          MultiAvailabilityZoneConfiguration: optionalKey(
            MultiAvailabilityZoneVolumeConfiguration,
          ),
        }).annotate({ identifier: "LaunchTemplateEbsBlockDevice" }),
        {
          Encrypted: "encrypted",
          DeleteOnTermination: "deleteOnTermination",
          Iops: "iops",
          KmsKeyId: "kmsKeyId",
          SnapshotId: "snapshotId",
          VolumeSize: "volumeSize",
          VolumeType: "volumeType",
          Throughput: "throughput",
          VolumeInitializationRate: "volumeInitializationRate",
          EbsCardIndex: "ebsCardIndex",
          MultiAvailabilityZoneConfiguration:
            "multiAvailabilityZoneConfiguration",
        },
      ),
    ),
);

export type LaunchTemplateEbsBlockDevice =
  typeof LaunchTemplateEbsBlockDevice.Type;

export const EbsBlockDeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Encrypted: optionalKey(Schema_Boolean),
        DeleteOnTermination: optionalKey(Schema_Boolean),
        Iops: optionalKey(Schema_Number.check(Schema_isFinite())),
        Throughput: optionalKey(Schema_Number.check(Schema_isFinite())),
        KmsKeyId: optionalKey(Schema_String),
        SnapshotId: optionalKey(Schema_String),
        VolumeSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        VolumeType: optionalKey(VolumeType),
        MultiAvailabilityZoneConfiguration: optionalKey(
          MultiAvailabilityZoneVolumeConfiguration,
        ),
      }).annotate({ identifier: "EbsBlockDeviceResponse" }),
      {
        Encrypted: "encrypted",
        DeleteOnTermination: "deleteOnTermination",
        Iops: "iops",
        Throughput: "throughput",
        KmsKeyId: "kmsKeyId",
        SnapshotId: "snapshotId",
        VolumeSize: "volumeSize",
        VolumeType: "volumeType",
        MultiAvailabilityZoneConfiguration:
          "multiAvailabilityZoneConfiguration",
      },
    ),
  ),
);

export type EbsBlockDeviceResponse = typeof EbsBlockDeviceResponse.Type;

export const FpgaImageAttribute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FpgaImageId: optionalKey(Schema_String),
        Name: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        LoadPermissions: optionalKey(
          awsXmlList(Schema_Array(LoadPermission), "item"),
        ),
        ProductCodes: optionalKey(
          awsXmlList(Schema_Array(ProductCode), "item"),
        ),
      }).annotate({ identifier: "FpgaImageAttribute" }),
      {
        FpgaImageId: "fpgaImageId",
        Name: "name",
        Description: "description",
        LoadPermissions: "loadPermissions",
        ProductCodes: "productCodes",
      },
    ),
  ),
);

export type FpgaImageAttribute = typeof FpgaImageAttribute.Type;

export const ReservedInstancesModificationResult =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ReservedInstancesId: optionalKey(Schema_String),
          TargetConfiguration: optionalKey(ReservedInstancesConfiguration),
        }).annotate({ identifier: "ReservedInstancesModificationResult" }),
        {
          ReservedInstancesId: "reservedInstancesId",
          TargetConfiguration: "targetConfiguration",
        },
      ),
    ),
  );

export type ReservedInstancesModificationResult =
  typeof ReservedInstancesModificationResult.Type;

export const LaunchTemplateInstanceMarketOptions =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          MarketType: optionalKey(MarketType),
          SpotOptions: optionalKey(LaunchTemplateSpotMarketOptions),
        }).annotate({ identifier: "LaunchTemplateInstanceMarketOptions" }),
        {
          MarketType: "marketType",
          SpotOptions: "spotOptions",
        },
      ),
    ),
  );

export type LaunchTemplateInstanceMarketOptions =
  typeof LaunchTemplateInstanceMarketOptions.Type;

export const ImageCriterion = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageProviders: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        MarketplaceProductCodes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        ImageNames: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        DeprecationTimeCondition: optionalKey(DeprecationTimeCondition),
        CreationDateCondition: optionalKey(CreationDateCondition),
        ImageWatermarks: optionalKey(
          awsXmlList(Schema_Array(ImageWatermarkFilterResponse), "item"),
        ),
        ScanResultCondition: optionalKey(ScanResultCondition),
      }).annotate({ identifier: "ImageCriterion" }),
      {
        ImageProviders: "imageProviderSet",
        MarketplaceProductCodes: "marketplaceProductCodeSet",
        ImageNames: "imageNameSet",
        DeprecationTimeCondition: "deprecationTimeCondition",
        CreationDateCondition: "creationDateCondition",
        ImageWatermarks: "imageWatermarkSet",
        ScanResultCondition: "scanResultCondition",
      },
    ),
  ),
);

export type ImageCriterion = typeof ImageCriterion.Type;

export const ImportImageTask = /* @__PURE__ */ initializeSchema(() =>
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
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        LicenseSpecifications: optionalKey(
          awsXmlList(
            Schema_Array(ImportImageLicenseConfigurationResponse),
            "item",
          ),
        ),
        UsageOperation: optionalKey(Schema_String),
        BootMode: optionalKey(BootModeValues),
      }).annotate({ identifier: "ImportImageTask" }),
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
        Tags: "tagSet",
        LicenseSpecifications: "licenseSpecifications",
        UsageOperation: "usageOperation",
        BootMode: "bootMode",
      },
    ),
  ),
);

export type ImportImageTask = typeof ImportImageTask.Type;

export const ImportSnapshotTask = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        ImportTaskId: optionalKey(Schema_String),
        SnapshotTaskDetail: optionalKey(SnapshotTaskDetail),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "ImportSnapshotTask" }),
      {
        Description: "description",
        ImportTaskId: "importTaskId",
        SnapshotTaskDetail: "snapshotTaskDetail",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ImportSnapshotTask = typeof ImportSnapshotTask.Type;

export const VpcEndpointConnection = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ServiceId: optionalKey(Schema_String),
        VpcEndpointId: optionalKey(Schema_String),
        VpcEndpointOwner: optionalKey(Schema_String),
        VpcEndpointState: optionalKey(State),
        CreationTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DnsEntries: optionalKey(awsXmlList(Schema_Array(DnsEntry), "item")),
        NetworkLoadBalancerArns: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        GatewayLoadBalancerArns: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        IpAddressType: optionalKey(IpAddressType),
        VpcEndpointConnectionId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcEndpointRegion: optionalKey(Schema_String),
        PayerResponsibilities: optionalKey(
          awsXmlList(Schema_Array(PayerResponsibilityEntry), "item"),
        ),
        TransitGatewayAttachmentId: optionalKey(Schema_String),
        TransitGatewayAttachmentOwner: optionalKey(Schema_String),
      }).annotate({ identifier: "VpcEndpointConnection" }),
      {
        ServiceId: "serviceId",
        VpcEndpointId: "vpcEndpointId",
        VpcEndpointOwner: "vpcEndpointOwner",
        VpcEndpointState: "vpcEndpointState",
        CreationTimestamp: "creationTimestamp",
        DnsEntries: "dnsEntrySet",
        NetworkLoadBalancerArns: "networkLoadBalancerArnSet",
        GatewayLoadBalancerArns: "gatewayLoadBalancerArnSet",
        IpAddressType: "ipAddressType",
        VpcEndpointConnectionId: "vpcEndpointConnectionId",
        Tags: "tagSet",
        VpcEndpointRegion: "vpcEndpointRegion",
        PayerResponsibilities: "payerResponsibilitySet",
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
        TransitGatewayAttachmentOwner: "transitGatewayAttachmentOwner",
      },
    ),
  ),
);

export type VpcEndpointConnection = typeof VpcEndpointConnection.Type;

export const VpcPeeringConnectionVpcInfo = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CidrBlock: optionalKey(Schema_String),
          Ipv6CidrBlockSet: optionalKey(
            awsXmlList(Schema_Array(Ipv6CidrBlock), "item"),
          ),
          CidrBlockSet: optionalKey(
            awsXmlList(Schema_Array(CidrBlock), "item"),
          ),
          OwnerId: optionalKey(Schema_String),
          PeeringOptions: optionalKey(VpcPeeringConnectionOptionsDescription),
          VpcId: optionalKey(Schema_String),
          Region: optionalKey(Schema_String),
        }).annotate({ identifier: "VpcPeeringConnectionVpcInfo" }),
        {
          CidrBlock: "cidrBlock",
          Ipv6CidrBlockSet: "ipv6CidrBlockSet",
          CidrBlockSet: "cidrBlockSet",
          OwnerId: "ownerId",
          PeeringOptions: "peeringOptions",
          VpcId: "vpcId",
          Region: "region",
        },
      ),
    ),
);

export type VpcPeeringConnectionVpcInfo =
  typeof VpcPeeringConnectionVpcInfo.Type;

export const StaleSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        GroupId: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        StaleIpPermissions: optionalKey(
          awsXmlList(Schema_Array(StaleIpPermission), "item"),
        ),
        StaleIpPermissionsEgress: optionalKey(
          awsXmlList(Schema_Array(StaleIpPermission), "item"),
        ),
        VpcId: optionalKey(Schema_String),
      }).annotate({ identifier: "StaleSecurityGroup" }),
      {
        Description: "description",
        GroupId: "groupId",
        GroupName: "groupName",
        StaleIpPermissions: "staleIpPermissions",
        StaleIpPermissionsEgress: "staleIpPermissionsEgress",
        VpcId: "vpcId",
      },
    ),
  ),
);

export type StaleSecurityGroup = typeof StaleSecurityGroup.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        GroupId: optionalKey(Schema_String),
        IpPermissionsEgress: optionalKey(
          awsXmlList(Schema_Array(IpPermission), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcId: optionalKey(Schema_String),
        SecurityGroupArn: optionalKey(Schema_String),
        MaxRules: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxRulesUpdate: optionalKey(MaxRulesUpdate),
        OwnerId: optionalKey(Schema_String),
        GroupName: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        IpPermissions: optionalKey(
          awsXmlList(Schema_Array(IpPermission), "item"),
        ),
      }).annotate({ identifier: "SecurityGroup" }),
      {
        GroupId: "groupId",
        IpPermissionsEgress: "ipPermissionsEgress",
        Tags: "tagSet",
        VpcId: "vpcId",
        SecurityGroupArn: "securityGroupArn",
        MaxRules: "maxRules",
        MaxRulesUpdate: "maxRulesUpdate",
        OwnerId: "ownerId",
        GroupName: "groupName",
        Description: "groupDescription",
        IpPermissions: "ipPermissions",
      },
    ),
  ),
);

export type SecurityGroup = typeof SecurityGroup.Type;

export const TransitGatewayMulticastDomainAssociations =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomainId: optionalKey(Schema_String),
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
          ResourceOwnerId: optionalKey(Schema_String),
          Subnets: optionalKey(
            awsXmlList(Schema_Array(SubnetAssociation), "item"),
          ),
        }).annotate({
          identifier: "TransitGatewayMulticastDomainAssociations",
        }),
        {
          TransitGatewayMulticastDomainId: "transitGatewayMulticastDomainId",
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          ResourceId: "resourceId",
          ResourceType: "resourceType",
          ResourceOwnerId: "resourceOwnerId",
          Subnets: "subnets",
        },
      ),
    ),
  );

export type TransitGatewayMulticastDomainAssociations =
  typeof TransitGatewayMulticastDomainAssociations.Type;

export const TransitGatewayMulticastDomainAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          ResourceId: optionalKey(Schema_String),
          ResourceType: optionalKey(TransitGatewayAttachmentResourceType),
          ResourceOwnerId: optionalKey(Schema_String),
          Subnet: optionalKey(SubnetAssociation),
        }).annotate({ identifier: "TransitGatewayMulticastDomainAssociation" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          ResourceId: "resourceId",
          ResourceType: "resourceType",
          ResourceOwnerId: "resourceOwnerId",
          Subnet: "subnet",
        },
      ),
    ),
  );

export type TransitGatewayMulticastDomainAssociation =
  typeof TransitGatewayMulticastDomainAssociation.Type;

export const TransitGatewayPeeringAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          AccepterTransitGatewayAttachmentId: optionalKey(Schema_String),
          RequesterTgwInfo: optionalKey(PeeringTgwInfo),
          AccepterTgwInfo: optionalKey(PeeringTgwInfo),
          Options: optionalKey(TransitGatewayPeeringAttachmentOptions),
          Status: optionalKey(PeeringAttachmentStatus),
          State: optionalKey(TransitGatewayAttachmentState),
          CreationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "TransitGatewayPeeringAttachment" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          AccepterTransitGatewayAttachmentId:
            "accepterTransitGatewayAttachmentId",
          RequesterTgwInfo: "requesterTgwInfo",
          AccepterTgwInfo: "accepterTgwInfo",
          Options: "options",
          Status: "status",
          State: "state",
          CreationTime: "creationTime",
          Tags: "tagSet",
        },
      ),
    ),
);

export type TransitGatewayPeeringAttachment =
  typeof TransitGatewayPeeringAttachment.Type;

export const TransitGatewayVpcAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAttachmentId: optionalKey(Schema_String),
          TransitGatewayId: optionalKey(Schema_String),
          VpcId: optionalKey(Schema_String),
          VpcOwnerId: optionalKey(Schema_String),
          State: optionalKey(TransitGatewayAttachmentState),
          SubnetIds: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          CreationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Options: optionalKey(TransitGatewayVpcAttachmentOptions),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "TransitGatewayVpcAttachment" }),
        {
          TransitGatewayAttachmentId: "transitGatewayAttachmentId",
          TransitGatewayId: "transitGatewayId",
          VpcId: "vpcId",
          VpcOwnerId: "vpcOwnerId",
          State: "state",
          SubnetIds: "subnetIds",
          CreationTime: "creationTime",
          Options: "options",
          Tags: "tagSet",
        },
      ),
    ),
);

export type TransitGatewayVpcAttachment =
  typeof TransitGatewayVpcAttachment.Type;

export const InstanceEventWindow = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceEventWindowId: optionalKey(Schema_String),
        TimeRanges: optionalKey(
          awsXmlList(Schema_Array(InstanceEventWindowTimeRange), "item"),
        ),
        Name: optionalKey(Schema_String),
        CronExpression: optionalKey(Schema_String),
        AssociationTarget: optionalKey(InstanceEventWindowAssociationTarget),
        State: optionalKey(InstanceEventWindowState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "InstanceEventWindow" }),
      {
        InstanceEventWindowId: "instanceEventWindowId",
        TimeRanges: "timeRangeSet",
        Name: "name",
        CronExpression: "cronExpression",
        AssociationTarget: "associationTarget",
        State: "state",
        Tags: "tagSet",
      },
    ),
  ),
);

export type InstanceEventWindow = typeof InstanceEventWindow.Type;

export const SubnetIpv6CidrBlockAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociationId: optionalKey(Schema_String),
          Ipv6CidrBlock: optionalKey(Schema_String),
          Ipv6CidrBlockState: optionalKey(SubnetCidrBlockState),
          Ipv6AddressAttribute: optionalKey(Ipv6AddressAttribute),
          IpSource: optionalKey(IpSource),
        }).annotate({ identifier: "SubnetIpv6CidrBlockAssociation" }),
        {
          AssociationId: "associationId",
          Ipv6CidrBlock: "ipv6CidrBlock",
          Ipv6CidrBlockState: "ipv6CidrBlockState",
          Ipv6AddressAttribute: "ipv6AddressAttribute",
          IpSource: "ipSource",
        },
      ),
    ),
);

export type SubnetIpv6CidrBlockAssociation =
  typeof SubnetIpv6CidrBlockAssociation.Type;

export const VpcIpv6CidrBlockAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociationId: optionalKey(Schema_String),
          Ipv6CidrBlock: optionalKey(Schema_String),
          Ipv6CidrBlockState: optionalKey(VpcCidrBlockState),
          NetworkBorderGroup: optionalKey(Schema_String),
          Ipv6Pool: optionalKey(Schema_String),
          Ipv6AddressAttribute: optionalKey(Ipv6AddressAttribute),
          IpSource: optionalKey(IpSource),
        }).annotate({ identifier: "VpcIpv6CidrBlockAssociation" }),
        {
          AssociationId: "associationId",
          Ipv6CidrBlock: "ipv6CidrBlock",
          Ipv6CidrBlockState: "ipv6CidrBlockState",
          NetworkBorderGroup: "networkBorderGroup",
          Ipv6Pool: "ipv6Pool",
          Ipv6AddressAttribute: "ipv6AddressAttribute",
          IpSource: "ipSource",
        },
      ),
    ),
);

export type VpcIpv6CidrBlockAssociation =
  typeof VpcIpv6CidrBlockAssociation.Type;

export const VpcCidrBlockAssociation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AssociationId: optionalKey(Schema_String),
        CidrBlock: optionalKey(Schema_String),
        CidrBlockState: optionalKey(VpcCidrBlockState),
      }).annotate({ identifier: "VpcCidrBlockAssociation" }),
      {
        AssociationId: "associationId",
        CidrBlock: "cidrBlock",
        CidrBlockState: "cidrBlockState",
      },
    ),
  ),
);

export type VpcCidrBlockAssociation = typeof VpcCidrBlockAssociation.Type;

export const BundleTask = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        BundleId: optionalKey(Schema_String),
        State: optionalKey(BundleTaskState),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        UpdateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Storage: optionalKey(Storage),
        Progress: optionalKey(Schema_String),
        BundleTaskError: optionalKey(BundleTaskError),
      }).annotate({ identifier: "BundleTask" }),
      {
        InstanceId: "instanceId",
        BundleId: "bundleId",
        State: "state",
        StartTime: "startTime",
        UpdateTime: "updateTime",
        Storage: "storage",
        Progress: "progress",
        BundleTaskError: "error",
      },
    ),
  ),
);

export type BundleTask = typeof BundleTask.Type;

export const ReservedInstancesListing = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientToken: optionalKey(Schema_String),
        CreateDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        InstanceCounts: optionalKey(
          awsXmlList(Schema_Array(InstanceCount), "item"),
        ),
        PriceSchedules: optionalKey(
          awsXmlList(Schema_Array(PriceSchedule), "item"),
        ),
        ReservedInstancesId: optionalKey(Schema_String),
        ReservedInstancesListingId: optionalKey(Schema_String),
        Status: optionalKey(ListingStatus),
        StatusMessage: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        UpdateDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "ReservedInstancesListing" }),
      {
        ClientToken: "clientToken",
        CreateDate: "createDate",
        InstanceCounts: "instanceCounts",
        PriceSchedules: "priceSchedules",
        ReservedInstancesId: "reservedInstancesId",
        ReservedInstancesListingId: "reservedInstancesListingId",
        Status: "status",
        StatusMessage: "statusMessage",
        Tags: "tagSet",
        UpdateDate: "updateDate",
      },
    ),
  ),
);

export type ReservedInstancesListing = typeof ReservedInstancesListing.Type;

export const CancelSpotFleetRequestsErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Error: optionalKey(CancelSpotFleetRequestsError),
          SpotFleetRequestId: optionalKey(Schema_String),
        }).annotate({ identifier: "CancelSpotFleetRequestsErrorItem" }),
        {
          Error: "error",
          SpotFleetRequestId: "spotFleetRequestId",
        },
      ),
    ),
  );

export type CancelSpotFleetRequestsErrorItem =
  typeof CancelSpotFleetRequestsErrorItem.Type;

export const ApplicationStatusCheckResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ApplicationStatusCheckId: optionalKey(Schema_String),
          Aggregation: optionalKey(AggregationStatusEnum),
          HealthCheckPaths: optionalKey(
            awsXmlList(Schema_Array(HealthCheckPathResponseObject), "item"),
          ),
          Protocol: optionalKey(NetworkProtocolEnum),
          Port: optionalKey(Schema_Number.check(Schema_isFinite())),
          Path: optionalKey(Schema_String),
          DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          IpVersion: optionalKey(IpVersionEnum),
          IpScope: optionalKey(IpScopeEnum),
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
          LastUpdatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          TargetTagAssociations: optionalKey(
            awsXmlList(Schema_Array(CustomTagKeyValueResponsePair), "item"),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          CreationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ModifyTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          DeletionTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "ApplicationStatusCheckResponseObject" }),
        {
          ApplicationStatusCheckId: "applicationStatusCheckId",
          Aggregation: "aggregation",
          HealthCheckPaths: "healthCheckPathSet",
          Protocol: "protocol",
          Port: "port",
          Path: "path",
          DeviceIndex: "deviceIndex",
          IpVersion: "ipVersion",
          IpScope: "ipScope",
          Interval: "interval",
          Timeout: "timeout",
          FailureThreshold: "failureThreshold",
          SuccessThreshold: "successThreshold",
          StatusCodeMatcher: "statusCodeMatcher",
          InitializationGracePeriodSeconds: "initializationGracePeriodSeconds",
          LastUpdatedAt: "lastUpdatedAt",
          TargetTagAssociations: "targetTagAssociationSet",
          Tags: "tagSet",
          CreationTime: "creationTime",
          ModifyTime: "modifyTime",
          DeletionTime: "deletionTime",
        },
      ),
    ),
  );

export type ApplicationStatusCheckResponseObject =
  typeof ApplicationStatusCheckResponseObject.Type;

export const CapacityReservation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityReservationId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        CapacityReservationArn: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        InstanceType: optionalKey(Schema_String),
        InstancePlatform: optionalKey(CapacityReservationInstancePlatform),
        AvailabilityZone: optionalKey(Schema_String),
        Tenancy: optionalKey(CapacityReservationTenancy),
        TotalInstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        AvailableInstanceCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        EbsOptimized: optionalKey(Schema_Boolean),
        EphemeralStorage: optionalKey(Schema_Boolean),
        State: optionalKey(CapacityReservationState),
        StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndDateType: optionalKey(EndDateType),
        InstanceMatchCriteria: optionalKey(InstanceMatchCriteria),
        CreateDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        OutpostArn: optionalKey(Schema_String.check(schemaPattern_3)),
        CapacityReservationFleetId: optionalKey(Schema_String),
        PlacementGroupArn: optionalKey(Schema_String.check(schemaPattern_4)),
        CapacityAllocations: optionalKey(
          awsXmlList(Schema_Array(CapacityAllocation), "item"),
        ),
        ReservationType: optionalKey(CapacityReservationType),
        UnusedReservationBillingOwnerId: optionalKey(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_5,
          ),
        ),
        CommitmentInfo: optionalKey(CapacityReservationCommitmentInfo),
        DeliveryPreference: optionalKey(CapacityReservationDeliveryPreference),
        CapacityBlockId: optionalKey(Schema_String),
        Interruptible: optionalKey(Schema_Boolean),
        InterruptibleCapacityAllocation: optionalKey(
          InterruptibleCapacityAllocation,
        ),
        InterruptionInfo: optionalKey(InterruptionInfo),
        AdjustmentStatus: optionalKey(CapacityReservationAdjustmentStatus),
        AdjustmentDetails: optionalKey(CapacityReservationAdjustmentDetails),
        OriginalStartDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ZeroSizePreference: optionalKey(ZeroSizePreference),
        LaunchStatus: optionalKey(CapacityReservationLaunchStatus),
      }).annotate({ identifier: "CapacityReservation" }),
      {
        CapacityReservationId: "capacityReservationId",
        OwnerId: "ownerId",
        CapacityReservationArn: "capacityReservationArn",
        AvailabilityZoneId: "availabilityZoneId",
        InstanceType: "instanceType",
        InstancePlatform: "instancePlatform",
        AvailabilityZone: "availabilityZone",
        Tenancy: "tenancy",
        TotalInstanceCount: "totalInstanceCount",
        AvailableInstanceCount: "availableInstanceCount",
        EbsOptimized: "ebsOptimized",
        EphemeralStorage: "ephemeralStorage",
        State: "state",
        StartDate: "startDate",
        EndDate: "endDate",
        EndDateType: "endDateType",
        InstanceMatchCriteria: "instanceMatchCriteria",
        CreateDate: "createDate",
        Tags: "tagSet",
        OutpostArn: "outpostArn",
        CapacityReservationFleetId: "capacityReservationFleetId",
        PlacementGroupArn: "placementGroupArn",
        CapacityAllocations: "capacityAllocationSet",
        ReservationType: "reservationType",
        UnusedReservationBillingOwnerId: "unusedReservationBillingOwnerId",
        CommitmentInfo: "commitmentInfo",
        DeliveryPreference: "deliveryPreference",
        CapacityBlockId: "capacityBlockId",
        Interruptible: "interruptible",
        InterruptibleCapacityAllocation: "interruptibleCapacityAllocation",
        InterruptionInfo: "interruptionInfo",
        AdjustmentStatus: "adjustmentStatus",
        AdjustmentDetails: "adjustmentDetails",
        OriginalStartDate: "originalStartDate",
        ZeroSizePreference: "zeroSizePreference",
        LaunchStatus: "launchStatus",
      },
    ),
  ),
);

export type CapacityReservation = typeof CapacityReservation.Type;

export const CapacityReservationCancellationQuote =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationCancellationQuoteId: optionalKey(Schema_String),
          CapacityReservationId: optionalKey(Schema_String),
          CreateTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ExpirationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          QuoteState: optionalKey(CapacityReservationCancellationQuoteState),
          CurrentConfiguration: optionalKey(CapacityReservationConfiguration),
          CancellationTerms: optionalKey(
            awsXmlList(Schema_Array(CancellationTerms), "item"),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "CapacityReservationCancellationQuote" }),
        {
          CapacityReservationCancellationQuoteId:
            "capacityReservationCancellationQuoteId",
          CapacityReservationId: "capacityReservationId",
          CreateTime: "createTime",
          ExpirationTime: "expirationTime",
          QuoteState: "quoteState",
          CurrentConfiguration: "currentConfiguration",
          CancellationTerms: "cancellationTermSet",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type CapacityReservationCancellationQuote =
  typeof CapacityReservationCancellationQuote.Type;

export const CapacityReservationModificationQuote =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityReservationModificationQuoteId: optionalKey(Schema_String),
          CapacityReservationId: optionalKey(Schema_String),
          CreateTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ExpirationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          QuoteState: optionalKey(CapacityReservationModificationQuoteState),
          CurrentConfiguration: optionalKey(
            ModificationQuoteCurrentConfiguration,
          ),
          ModificationTerms: optionalKey(ModificationTerms),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "CapacityReservationModificationQuote" }),
        {
          CapacityReservationModificationQuoteId:
            "capacityReservationModificationQuoteId",
          CapacityReservationId: "capacityReservationId",
          CreateTime: "createTime",
          ExpirationTime: "expirationTime",
          QuoteState: "quoteState",
          CurrentConfiguration: "currentConfiguration",
          ModificationTerms: "modificationTerms",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type CapacityReservationModificationQuote =
  typeof CapacityReservationModificationQuote.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DestinationCidrBlock: optionalKey(Schema_String),
        DestinationIpv6CidrBlock: optionalKey(Schema_String),
        DestinationPrefixListId: optionalKey(Schema_String),
        EgressOnlyInternetGatewayId: optionalKey(Schema_String),
        GatewayId: optionalKey(Schema_String),
        InstanceId: optionalKey(Schema_String),
        InstanceOwnerId: optionalKey(Schema_String),
        NatGatewayId: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        LocalGatewayId: optionalKey(Schema_String),
        CarrierGatewayId: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        Origin: optionalKey(RouteOrigin),
        State: optionalKey(RouteState),
        VpcPeeringConnectionId: optionalKey(Schema_String),
        CoreNetworkArn: optionalKey(Schema_String),
        OdbNetworkArn: optionalKey(Schema_String),
        IpAddress: optionalKey(Schema_String),
        IgwFirewall: optionalKey(IgwFirewall),
      }).annotate({ identifier: "Route" }),
      {
        DestinationCidrBlock: "destinationCidrBlock",
        DestinationIpv6CidrBlock: "destinationIpv6CidrBlock",
        DestinationPrefixListId: "destinationPrefixListId",
        EgressOnlyInternetGatewayId: "egressOnlyInternetGatewayId",
        GatewayId: "gatewayId",
        InstanceId: "instanceId",
        InstanceOwnerId: "instanceOwnerId",
        NatGatewayId: "natGatewayId",
        TransitGatewayId: "transitGatewayId",
        LocalGatewayId: "localGatewayId",
        CarrierGatewayId: "carrierGatewayId",
        NetworkInterfaceId: "networkInterfaceId",
        Origin: "origin",
        State: "state",
        VpcPeeringConnectionId: "vpcPeeringConnectionId",
        CoreNetworkArn: "coreNetworkArn",
        OdbNetworkArn: "odbNetworkArn",
        IpAddress: "ipAddress",
        IgwFirewall: "igwFirewall",
      },
    ),
  ),
);

export type Route = typeof Route.Type;

export const MacModificationTask = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        MacModificationTaskId: optionalKey(Schema_String),
        MacSystemIntegrityProtectionConfig: optionalKey(
          MacSystemIntegrityProtectionConfiguration,
        ),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        TaskState: optionalKey(MacModificationTaskState),
        TaskType: optionalKey(MacModificationTaskType),
      }).annotate({ identifier: "MacModificationTask" }),
      {
        InstanceId: "instanceId",
        MacModificationTaskId: "macModificationTaskId",
        MacSystemIntegrityProtectionConfig:
          "macSystemIntegrityProtectionConfig",
        StartTime: "startTime",
        Tags: "tagSet",
        TaskState: "taskState",
        TaskType: "taskType",
      },
    ),
  ),
);

export type MacModificationTask = typeof MacModificationTask.Type;

export const Ec2InstanceConnectEndpoint = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        InstanceConnectEndpointId: optionalKey(Schema_String),
        InstanceConnectEndpointArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        State: optionalKey(Ec2InstanceConnectEndpointState),
        StateMessage: optionalKey(Schema_String),
        DnsName: optionalKey(Schema_String),
        FipsDnsName: optionalKey(Schema_String),
        NetworkInterfaceIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        VpcId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        SubnetId: optionalKey(Schema_String),
        PreserveClientIp: optionalKey(Schema_Boolean),
        SecurityGroupIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        IpAddressType: optionalKey(IpAddressType),
        PublicDnsNames: optionalKey(InstanceConnectEndpointPublicDnsNames),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "Ec2InstanceConnectEndpoint" }),
      {
        OwnerId: "ownerId",
        InstanceConnectEndpointId: "instanceConnectEndpointId",
        InstanceConnectEndpointArn: "instanceConnectEndpointArn",
        State: "state",
        StateMessage: "stateMessage",
        DnsName: "dnsName",
        FipsDnsName: "fipsDnsName",
        NetworkInterfaceIds: "networkInterfaceIdSet",
        VpcId: "vpcId",
        AvailabilityZone: "availabilityZone",
        CreatedAt: "createdAt",
        SubnetId: "subnetId",
        PreserveClientIp: "preserveClientIp",
        SecurityGroupIds: "securityGroupIdSet",
        Tags: "tagSet",
        IpAddressType: "ipAddressType",
        PublicDnsNames: "publicDnsNames",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type Ec2InstanceConnectEndpoint = typeof Ec2InstanceConnectEndpoint.Type;

export const ExportTask = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        ExportTaskId: optionalKey(Schema_String),
        ExportToS3Task: optionalKey(ExportToS3Task),
        InstanceExportDetails: optionalKey(InstanceExportDetails),
        State: optionalKey(ExportTaskState),
        StatusMessage: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "ExportTask" }),
      {
        Description: "description",
        ExportTaskId: "exportTaskId",
        ExportToS3Task: "exportToS3",
        InstanceExportDetails: "instanceExport",
        State: "state",
        StatusMessage: "statusMessage",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ExportTask = typeof ExportTask.Type;

export const IpamPool = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        IpamPoolId: optionalKey(Schema_String),
        SourceIpamPoolId: optionalKey(Schema_String),
        IpamPoolArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamScopeArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamScopeType: optionalKey(IpamScopeType),
        IpamArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamRegion: optionalKey(Schema_String),
        Locale: optionalKey(Schema_String),
        PoolDepth: optionalKey(Schema_Number.check(Schema_isFinite())),
        State: optionalKey(IpamPoolState),
        StateMessage: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        AutoImport: optionalKey(Schema_Boolean),
        PubliclyAdvertisable: optionalKey(Schema_Boolean),
        AddressFamily: optionalKey(AddressFamily),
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
        AllocationResourceTags: optionalKey(
          awsXmlList(Schema_Array(IpamResourceTag), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        AwsService: optionalKey(IpamPoolAwsService),
        PublicIpSource: optionalKey(IpamPoolPublicIpSource),
        SourceResource: optionalKey(IpamPoolSourceResource),
      }).annotate({ identifier: "IpamPool" }),
      {
        OwnerId: "ownerId",
        IpamPoolId: "ipamPoolId",
        SourceIpamPoolId: "sourceIpamPoolId",
        IpamPoolArn: "ipamPoolArn",
        IpamScopeArn: "ipamScopeArn",
        IpamScopeType: "ipamScopeType",
        IpamArn: "ipamArn",
        IpamRegion: "ipamRegion",
        Locale: "locale",
        PoolDepth: "poolDepth",
        State: "state",
        StateMessage: "stateMessage",
        Description: "description",
        AutoImport: "autoImport",
        PubliclyAdvertisable: "publiclyAdvertisable",
        AddressFamily: "addressFamily",
        AllocationMinNetmaskLength: "allocationMinNetmaskLength",
        AllocationMaxNetmaskLength: "allocationMaxNetmaskLength",
        AllocationDefaultNetmaskLength: "allocationDefaultNetmaskLength",
        AllocationResourceTags: "allocationResourceTagSet",
        Tags: "tagSet",
        AwsService: "awsService",
        PublicIpSource: "publicIpSource",
        SourceResource: "sourceResource",
      },
    ),
  ),
);

export type IpamPool = typeof IpamPool.Type;

export const IpamScope = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        IpamScopeId: optionalKey(Schema_String),
        IpamScopeArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        IpamRegion: optionalKey(Schema_String),
        IpamScopeType: optionalKey(IpamScopeType),
        IsDefault: optionalKey(Schema_Boolean),
        Description: optionalKey(Schema_String),
        PoolCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        State: optionalKey(IpamScopeState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        ExternalAuthorityConfiguration: optionalKey(
          IpamScopeExternalAuthorityConfiguration,
        ),
      }).annotate({ identifier: "IpamScope" }),
      {
        OwnerId: "ownerId",
        IpamScopeId: "ipamScopeId",
        IpamScopeArn: "ipamScopeArn",
        IpamArn: "ipamArn",
        IpamRegion: "ipamRegion",
        IpamScopeType: "ipamScopeType",
        IsDefault: "isDefault",
        Description: "description",
        PoolCount: "poolCount",
        State: "state",
        Tags: "tagSet",
        ExternalAuthorityConfiguration: "externalAuthorityConfiguration",
      },
    ),
  ),
);

export type IpamScope = typeof IpamScope.Type;

export const NatGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DeleteTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        FailureCode: optionalKey(Schema_String),
        FailureMessage: optionalKey(Schema_String),
        NatGatewayAddresses: optionalKey(
          awsXmlList(Schema_Array(NatGatewayAddress), "item"),
        ),
        NatGatewayId: optionalKey(Schema_String),
        ProvisionedBandwidth: optionalKey(ProvisionedBandwidth),
        State: optionalKey(NatGatewayState),
        SubnetId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        ConnectivityType: optionalKey(ConnectivityType),
        AvailabilityMode: optionalKey(AvailabilityMode),
        AutoScalingIps: optionalKey(AutoScalingIpsState),
        AutoProvisionZones: optionalKey(AutoProvisionZonesState),
        AttachedAppliances: optionalKey(
          awsXmlList(Schema_Array(NatGatewayAttachedAppliance), "item"),
        ),
        RouteTableId: optionalKey(Schema_String),
      }).annotate({ identifier: "NatGateway" }),
      {
        CreateTime: "createTime",
        DeleteTime: "deleteTime",
        FailureCode: "failureCode",
        FailureMessage: "failureMessage",
        NatGatewayAddresses: "natGatewayAddressSet",
        NatGatewayId: "natGatewayId",
        ProvisionedBandwidth: "provisionedBandwidth",
        State: "state",
        SubnetId: "subnetId",
        VpcId: "vpcId",
        Tags: "tagSet",
        ConnectivityType: "connectivityType",
        AvailabilityMode: "availabilityMode",
        AutoScalingIps: "autoScalingIps",
        AutoProvisionZones: "autoProvisionZones",
        AttachedAppliances: "attachedApplianceSet",
        RouteTableId: "routeTableId",
      },
    ),
  ),
);

export type NatGateway = typeof NatGateway.Type;

export const NetworkAcl = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Associations: optionalKey(
          awsXmlList(Schema_Array(NetworkAclAssociation), "item"),
        ),
        Entries: optionalKey(awsXmlList(Schema_Array(NetworkAclEntry), "item")),
        IsDefault: optionalKey(Schema_Boolean),
        NetworkAclId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
      }).annotate({ identifier: "NetworkAcl" }),
      {
        Associations: "associationSet",
        Entries: "entrySet",
        IsDefault: "default",
        NetworkAclId: "networkAclId",
        Tags: "tagSet",
        VpcId: "vpcId",
        OwnerId: "ownerId",
      },
    ),
  ),
);

export type NetworkAcl = typeof NetworkAcl.Type;

export const NetworkInsightsPath = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkInsightsPathId: optionalKey(Schema_String),
        NetworkInsightsPathArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        CreatedDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Source: optionalKey(Schema_String),
        Destination: optionalKey(Schema_String),
        SourceArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        DestinationArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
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
        Protocol: optionalKey(Protocol),
        DestinationPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        FilterAtSource: optionalKey(PathFilter),
        FilterAtDestination: optionalKey(PathFilter),
      }).annotate({ identifier: "NetworkInsightsPath" }),
      {
        NetworkInsightsPathId: "networkInsightsPathId",
        NetworkInsightsPathArn: "networkInsightsPathArn",
        CreatedDate: "createdDate",
        Source: "source",
        Destination: "destination",
        SourceArn: "sourceArn",
        DestinationArn: "destinationArn",
        SourceIp: "sourceIp",
        DestinationIp: "destinationIp",
        Protocol: "protocol",
        DestinationPort: "destinationPort",
        Tags: "tagSet",
        FilterAtSource: "filterAtSource",
        FilterAtDestination: "filterAtDestination",
      },
    ),
  ),
);

export type NetworkInsightsPath = typeof NetworkInsightsPath.Type;

export const NetworkInterfacePermission = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkInterfacePermissionId: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        AwsAccountId: optionalKey(Schema_String),
        AwsService: optionalKey(Schema_String),
        Permission: optionalKey(InterfacePermissionType),
        PermissionState: optionalKey(NetworkInterfacePermissionState),
      }).annotate({ identifier: "NetworkInterfacePermission" }),
      {
        NetworkInterfacePermissionId: "networkInterfacePermissionId",
        NetworkInterfaceId: "networkInterfaceId",
        AwsAccountId: "awsAccountId",
        AwsService: "awsService",
        Permission: "permission",
        PermissionState: "permissionState",
      },
    ),
  ),
);

export type NetworkInterfacePermission = typeof NetworkInterfacePermission.Type;

export const RouteServerPeer = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServerPeerId: optionalKey(Schema_String),
        RouteServerEndpointId: optionalKey(Schema_String),
        RouteServerId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        State: optionalKey(RouteServerPeerState),
        FailureReason: optionalKey(Schema_String),
        EndpointEniId: optionalKey(Schema_String),
        EndpointEniAddress: optionalKey(Schema_String),
        PeerAddress: optionalKey(Schema_String),
        BgpOptions: optionalKey(RouteServerBgpOptions),
        BgpStatus: optionalKey(RouteServerBgpStatus),
        BfdStatus: optionalKey(RouteServerBfdStatus),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "RouteServerPeer" }),
      {
        RouteServerPeerId: "routeServerPeerId",
        RouteServerEndpointId: "routeServerEndpointId",
        RouteServerId: "routeServerId",
        VpcId: "vpcId",
        SubnetId: "subnetId",
        State: "state",
        FailureReason: "failureReason",
        EndpointEniId: "endpointEniId",
        EndpointEniAddress: "endpointEniAddress",
        PeerAddress: "peerAddress",
        BgpOptions: "bgpOptions",
        BgpStatus: "bgpStatus",
        BfdStatus: "bfdStatus",
        Tags: "tagSet",
      },
    ),
  ),
);

export type RouteServerPeer = typeof RouteServerPeer.Type;

export const SecondaryNetwork = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SecondaryNetworkId: optionalKey(Schema_String),
        SecondaryNetworkArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        Type: optionalKey(SecondaryNetworkType),
        VlanMode: optionalKey(SecondaryNetworkVlanMode),
        State: optionalKey(SecondaryNetworkState),
        StateReason: optionalKey(Schema_String),
        Ipv4CidrBlockAssociations: optionalKey(
          awsXmlList(
            Schema_Array(SecondaryNetworkIpv4CidrBlockAssociation),
            "item",
          ),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        DefaultNativeVlan: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "SecondaryNetwork" }),
      {
        SecondaryNetworkId: "secondaryNetworkId",
        SecondaryNetworkArn: "secondaryNetworkArn",
        OwnerId: "ownerId",
        Type: "type",
        VlanMode: "vlanMode",
        State: "state",
        StateReason: "stateReason",
        Ipv4CidrBlockAssociations: "ipv4CidrBlockAssociationSet",
        Tags: "tagSet",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        DefaultNativeVlan: "defaultNativeVlan",
      },
    ),
  ),
);

export type SecondaryNetwork = typeof SecondaryNetwork.Type;

export const SecondarySubnet = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SecondarySubnetId: optionalKey(Schema_String),
        SecondarySubnetArn: optionalKey(Schema_String),
        SecondaryNetworkId: optionalKey(Schema_String),
        SecondaryNetworkType: optionalKey(SecondaryNetworkType),
        OwnerId: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        Ipv4CidrBlockAssociations: optionalKey(
          awsXmlList(
            Schema_Array(SecondarySubnetIpv4CidrBlockAssociation),
            "item",
          ),
        ),
        State: optionalKey(SecondarySubnetState),
        StateReason: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Ipv6CidrBlockAssociations: optionalKey(
          awsXmlList(
            Schema_Array(SecondarySubnetIpv6CidrBlockAssociation),
            "item",
          ),
        ),
      }).annotate({ identifier: "SecondarySubnet" }),
      {
        SecondarySubnetId: "secondarySubnetId",
        SecondarySubnetArn: "secondarySubnetArn",
        SecondaryNetworkId: "secondaryNetworkId",
        SecondaryNetworkType: "secondaryNetworkType",
        OwnerId: "ownerId",
        AvailabilityZoneId: "availabilityZoneId",
        AvailabilityZone: "availabilityZone",
        Ipv4CidrBlockAssociations: "ipv4CidrBlockAssociationSet",
        State: "state",
        StateReason: "stateReason",
        Tags: "tagSet",
        Ipv6CidrBlockAssociations: "ipv6CidrBlockAssociationSet",
      },
    ),
  ),
);

export type SecondarySubnet = typeof SecondarySubnet.Type;

export const TransitGatewayConnect = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayAttachmentId: optionalKey(Schema_String),
        TransportTransitGatewayAttachmentId: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayAttachmentState),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Options: optionalKey(TransitGatewayConnectOptions),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TransitGatewayConnect" }),
      {
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
        TransportTransitGatewayAttachmentId:
          "transportTransitGatewayAttachmentId",
        TransitGatewayId: "transitGatewayId",
        State: "state",
        CreationTime: "creationTime",
        Options: "options",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TransitGatewayConnect = typeof TransitGatewayConnect.Type;

export const TransitGatewayMulticastDomain = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayMulticastDomainId: optionalKey(Schema_String),
          TransitGatewayId: optionalKey(Schema_String),
          TransitGatewayMulticastDomainArn: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          Options: optionalKey(TransitGatewayMulticastDomainOptions),
          State: optionalKey(TransitGatewayMulticastDomainState),
          CreationTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "TransitGatewayMulticastDomain" }),
        {
          TransitGatewayMulticastDomainId: "transitGatewayMulticastDomainId",
          TransitGatewayId: "transitGatewayId",
          TransitGatewayMulticastDomainArn: "transitGatewayMulticastDomainArn",
          OwnerId: "ownerId",
          Options: "options",
          State: "state",
          CreationTime: "creationTime",
          Tags: "tagSet",
        },
      ),
    ),
);

export type TransitGatewayMulticastDomain =
  typeof TransitGatewayMulticastDomain.Type;

export const TransitGatewayPolicyTableEntry = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          PolicyRuleNumber: optionalKey(Schema_String),
          PolicyRule: optionalKey(TransitGatewayPolicyRule),
          TargetRouteTableId: optionalKey(Schema_String),
          State: optionalKey(TransitGatewayPolicyTableEntryState),
        }).annotate({ identifier: "TransitGatewayPolicyTableEntry" }),
        {
          PolicyRuleNumber: "policyRuleNumber",
          PolicyRule: "policyRule",
          TargetRouteTableId: "targetRouteTableId",
          State: "state",
        },
      ),
    ),
);

export type TransitGatewayPolicyTableEntry =
  typeof TransitGatewayPolicyTableEntry.Type;

export const VerifiedAccessEndpoint = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VerifiedAccessInstanceId: optionalKey(Schema_String),
        VerifiedAccessGroupId: optionalKey(Schema_String),
        VerifiedAccessEndpointId: optionalKey(Schema_String),
        ApplicationDomain: optionalKey(Schema_String),
        EndpointType: optionalKey(VerifiedAccessEndpointType),
        AttachmentType: optionalKey(VerifiedAccessEndpointAttachmentType),
        DomainCertificateArn: optionalKey(Schema_String),
        EndpointDomain: optionalKey(Schema_String),
        DeviceValidationDomain: optionalKey(Schema_String),
        SecurityGroupIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        LoadBalancerOptions: optionalKey(
          VerifiedAccessEndpointLoadBalancerOptions,
        ),
        NetworkInterfaceOptions: optionalKey(VerifiedAccessEndpointEniOptions),
        Status: optionalKey(VerifiedAccessEndpointStatus),
        Description: optionalKey(Schema_String),
        CreationTime: optionalKey(Schema_String),
        LastUpdatedTime: optionalKey(Schema_String),
        DeletionTime: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SseSpecification: optionalKey(VerifiedAccessSseSpecificationResponse),
        RdsOptions: optionalKey(VerifiedAccessEndpointRdsOptions),
        CidrOptions: optionalKey(VerifiedAccessEndpointCidrOptions),
      }).annotate({ identifier: "VerifiedAccessEndpoint" }),
      {
        VerifiedAccessInstanceId: "verifiedAccessInstanceId",
        VerifiedAccessGroupId: "verifiedAccessGroupId",
        VerifiedAccessEndpointId: "verifiedAccessEndpointId",
        ApplicationDomain: "applicationDomain",
        EndpointType: "endpointType",
        AttachmentType: "attachmentType",
        DomainCertificateArn: "domainCertificateArn",
        EndpointDomain: "endpointDomain",
        DeviceValidationDomain: "deviceValidationDomain",
        SecurityGroupIds: "securityGroupIdSet",
        LoadBalancerOptions: "loadBalancerOptions",
        NetworkInterfaceOptions: "networkInterfaceOptions",
        Status: "status",
        Description: "description",
        CreationTime: "creationTime",
        LastUpdatedTime: "lastUpdatedTime",
        DeletionTime: "deletionTime",
        Tags: "tagSet",
        SseSpecification: "sseSpecification",
        RdsOptions: "rdsOptions",
        CidrOptions: "cidrOptions",
      },
    ),
  ),
);

export type VerifiedAccessEndpoint = typeof VerifiedAccessEndpoint.Type;

export const VirtualEdgeNetworkGatewayRouteTableAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkGatewayRouteTableAssociationId:
            optionalKey(Schema_String),
          VirtualEdgeNetworkGatewayRouteTableAssociationArn:
            optionalKey(Schema_String),
          VirtualEdgeNetworkGatewayRouteTableId: optionalKey(Schema_String),
          SecondarySubnetId: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          BgpOptions: optionalKey(
            VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions,
          ),
          State: optionalKey(
            VirtualEdgeNetworkGatewayRouteTableAssociationState,
          ),
          StateReason: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({
          identifier: "VirtualEdgeNetworkGatewayRouteTableAssociation",
        }),
        {
          VirtualEdgeNetworkGatewayRouteTableAssociationId:
            "virtualEdgeNetworkGatewayRouteTableAssociationId",
          VirtualEdgeNetworkGatewayRouteTableAssociationArn:
            "virtualEdgeNetworkGatewayRouteTableAssociationArn",
          VirtualEdgeNetworkGatewayRouteTableId:
            "virtualEdgeNetworkGatewayRouteTableId",
          SecondarySubnetId: "secondarySubnetId",
          OwnerId: "ownerId",
          AvailabilityZoneId: "availabilityZoneId",
          AvailabilityZone: "availabilityZone",
          BgpOptions: "bgpOptions",
          State: "state",
          StateReason: "stateReason",
          Tags: "tagSet",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkGatewayRouteTableAssociation =
  typeof VirtualEdgeNetworkGatewayRouteTableAssociation.Type;

export const VirtualEdgeNetworkRouteServerPeer =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VirtualEdgeNetworkRouteServerPeerId: optionalKey(Schema_String),
          VirtualEdgeNetworkRouteServerPeerArn: optionalKey(Schema_String),
          SecondarySubnetId: optionalKey(Schema_String),
          OwnerId: optionalKey(Schema_String),
          AvailabilityZoneId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          AmazonSideAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv4PeerAddressRange: optionalKey(Schema_String),
          Ipv6PeerAddressRange: optionalKey(Schema_String),
          BgpOptions: optionalKey(VirtualEdgeNetworkRouteServerPeerBgpOptions),
          State: optionalKey(VirtualEdgeNetworkRouteServerPeerState),
          StateReason: optionalKey(Schema_String),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
          RouteServerEndpoint: optionalKey(
            VirtualEdgeNetworkRouteServerPeerEndpoint,
          ),
        }).annotate({ identifier: "VirtualEdgeNetworkRouteServerPeer" }),
        {
          VirtualEdgeNetworkRouteServerPeerId:
            "virtualEdgeNetworkRouteServerPeerId",
          VirtualEdgeNetworkRouteServerPeerArn:
            "virtualEdgeNetworkRouteServerPeerArn",
          SecondarySubnetId: "secondarySubnetId",
          OwnerId: "ownerId",
          AvailabilityZoneId: "availabilityZoneId",
          AvailabilityZone: "availabilityZone",
          AmazonSideAsn: "amazonSideAsn",
          Ipv4PeerAddressRange: "ipv4PeerAddressRange",
          Ipv6PeerAddressRange: "ipv6PeerAddressRange",
          BgpOptions: "bgpOptions",
          State: "state",
          StateReason: "stateReason",
          Tags: "tagSet",
          RouteServerEndpoint: "routeServerEndpoint",
        },
      ),
    ),
  );

export type VirtualEdgeNetworkRouteServerPeer =
  typeof VirtualEdgeNetworkRouteServerPeer.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpcEndpointId: optionalKey(Schema_String),
        VpcEndpointType: optionalKey(VpcEndpointType),
        VpcId: optionalKey(Schema_String),
        ServiceName: optionalKey(Schema_String),
        State: optionalKey(State),
        PolicyDocument: optionalKey(Schema_String),
        RouteTableIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SubnetIds: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        Groups: optionalKey(
          awsXmlList(Schema_Array(SecurityGroupIdentifier), "item"),
        ),
        IpAddressType: optionalKey(IpAddressType),
        DnsOptions: optionalKey(DnsOptions),
        PrivateDnsEnabled: optionalKey(Schema_Boolean),
        RequesterManaged: optionalKey(Schema_Boolean),
        NetworkInterfaceIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        DnsEntries: optionalKey(awsXmlList(Schema_Array(DnsEntry), "item")),
        CreationTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        OwnerId: optionalKey(Schema_String),
        LastError: optionalKey(LastError),
        Ipv4Prefixes: optionalKey(
          awsXmlList(Schema_Array(SubnetIpPrefixes), "item"),
        ),
        Ipv6Prefixes: optionalKey(
          awsXmlList(Schema_Array(SubnetIpPrefixes), "item"),
        ),
        FailureReason: optionalKey(Schema_String),
        ServiceNetworkArn: optionalKey(Schema_String),
        ResourceConfigurationArn: optionalKey(Schema_String),
        ServiceRegion: optionalKey(Schema_String),
        PayerResponsibilities: optionalKey(
          awsXmlList(Schema_Array(PayerResponsibilityEntry), "item"),
        ),
      }).annotate({ identifier: "VpcEndpoint" }),
      {
        VpcEndpointId: "vpcEndpointId",
        VpcEndpointType: "vpcEndpointType",
        VpcId: "vpcId",
        ServiceName: "serviceName",
        State: "state",
        PolicyDocument: "policyDocument",
        RouteTableIds: "routeTableIdSet",
        SubnetIds: "subnetIdSet",
        Groups: "groupSet",
        IpAddressType: "ipAddressType",
        DnsOptions: "dnsOptions",
        PrivateDnsEnabled: "privateDnsEnabled",
        RequesterManaged: "requesterManaged",
        NetworkInterfaceIds: "networkInterfaceIdSet",
        DnsEntries: "dnsEntrySet",
        CreationTimestamp: "creationTimestamp",
        Tags: "tagSet",
        OwnerId: "ownerId",
        LastError: "lastError",
        Ipv4Prefixes: "ipv4PrefixSet",
        Ipv6Prefixes: "ipv6PrefixSet",
        FailureReason: "failureReason",
        ServiceNetworkArn: "serviceNetworkArn",
        ResourceConfigurationArn: "resourceConfigurationArn",
        ServiceRegion: "serviceRegion",
        PayerResponsibilities: "payerResponsibilitySet",
      },
    ),
  ),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const ServiceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ServiceType: optionalKey(
          awsXmlList(Schema_Array(ServiceTypeDetail), "item"),
        ),
        ServiceId: optionalKey(Schema_String),
        ServiceName: optionalKey(Schema_String),
        ServiceState: optionalKey(ServiceState),
        AvailabilityZoneIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AvailabilityZones: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AcceptanceRequired: optionalKey(Schema_Boolean),
        ManagesVpcEndpoints: optionalKey(Schema_Boolean),
        NetworkLoadBalancerArns: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        GatewayLoadBalancerArns: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SupportedIpAddressTypes: optionalKey(
          awsXmlList(
            Schema_Array(ServiceConnectivityType).check(
              isMinLength(0),
              isMaxLength(2),
            ),
            "item",
          ),
        ),
        BaseEndpointDnsNames: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        PrivateDnsName: optionalKey(Schema_String),
        PrivateDnsNameConfiguration: optionalKey(PrivateDnsNameConfiguration),
        PayerResponsibility: optionalKey(PayerResponsibility),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SupportedRegions: optionalKey(
          awsXmlList(Schema_Array(SupportedRegionDetail), "item"),
        ),
        RemoteAccessEnabled: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "ServiceConfiguration" }),
      {
        ServiceType: "serviceType",
        ServiceId: "serviceId",
        ServiceName: "serviceName",
        ServiceState: "serviceState",
        AvailabilityZoneIds: "availabilityZoneIdSet",
        AvailabilityZones: "availabilityZoneSet",
        AcceptanceRequired: "acceptanceRequired",
        ManagesVpcEndpoints: "managesVpcEndpoints",
        NetworkLoadBalancerArns: "networkLoadBalancerArnSet",
        GatewayLoadBalancerArns: "gatewayLoadBalancerArnSet",
        SupportedIpAddressTypes: "supportedIpAddressTypeSet",
        BaseEndpointDnsNames: "baseEndpointDnsNameSet",
        PrivateDnsName: "privateDnsName",
        PrivateDnsNameConfiguration: "privateDnsNameConfiguration",
        PayerResponsibility: "payerResponsibility",
        Tags: "tagSet",
        SupportedRegions: "supportedRegionSet",
        RemoteAccessEnabled: "remoteAccessEnabled",
      },
    ),
  ),
);

export type ServiceConfiguration = typeof ServiceConfiguration.Type;

export const ServiceDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ServiceName: optionalKey(Schema_String),
        ServiceId: optionalKey(Schema_String),
        ServiceType: optionalKey(
          awsXmlList(Schema_Array(ServiceTypeDetail), "item"),
        ),
        ServiceRegion: optionalKey(Schema_String),
        AvailabilityZoneIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AvailabilityZones: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Owner: optionalKey(Schema_String),
        BaseEndpointDnsNames: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        PrivateDnsName: optionalKey(Schema_String),
        PrivateDnsNames: optionalKey(
          awsXmlList(Schema_Array(PrivateDnsDetails), "item"),
        ),
        VpcEndpointPolicySupported: optionalKey(Schema_Boolean),
        AcceptanceRequired: optionalKey(Schema_Boolean),
        ManagesVpcEndpoints: optionalKey(Schema_Boolean),
        PayerResponsibility: optionalKey(PayerResponsibility),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        PrivateDnsNameVerificationState: optionalKey(DnsNameState),
        SupportedIpAddressTypes: optionalKey(
          awsXmlList(
            Schema_Array(ServiceConnectivityType).check(
              isMinLength(0),
              isMaxLength(2),
            ),
            "item",
          ),
        ),
      }).annotate({ identifier: "ServiceDetail" }),
      {
        ServiceName: "serviceName",
        ServiceId: "serviceId",
        ServiceType: "serviceType",
        ServiceRegion: "serviceRegion",
        AvailabilityZoneIds: "availabilityZoneIdSet",
        AvailabilityZones: "availabilityZoneSet",
        Owner: "owner",
        BaseEndpointDnsNames: "baseEndpointDnsNameSet",
        PrivateDnsName: "privateDnsName",
        PrivateDnsNames: "privateDnsNameSet",
        VpcEndpointPolicySupported: "vpcEndpointPolicySupported",
        AcceptanceRequired: "acceptanceRequired",
        ManagesVpcEndpoints: "managesVpcEndpoints",
        PayerResponsibility: "payerResponsibility",
        Tags: "tagSet",
        PrivateDnsNameVerificationState: "privateDnsNameVerificationState",
        SupportedIpAddressTypes: "supportedIpAddressTypeSet",
      },
    ),
  ),
);

export type ServiceDetail = typeof ServiceDetail.Type;

export const DeleteFleetErrorItem = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Error: optionalKey(DeleteFleetError),
        FleetId: optionalKey(Schema_String),
      }).annotate({ identifier: "DeleteFleetErrorItem" }),
      {
        Error: "error",
        FleetId: "fleetId",
      },
    ),
  ),
);

export type DeleteFleetErrorItem = typeof DeleteFleetErrorItem.Type;

export const DeleteLaunchTemplateVersionsResponseErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateId: optionalKey(Schema_String),
          LaunchTemplateName: optionalKey(Schema_String),
          VersionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
          ResponseError: optionalKey(ResponseError),
        }).annotate({
          identifier: "DeleteLaunchTemplateVersionsResponseErrorItem",
        }),
        {
          LaunchTemplateId: "launchTemplateId",
          LaunchTemplateName: "launchTemplateName",
          VersionNumber: "versionNumber",
          ResponseError: "responseError",
        },
      ),
    ),
  );

export type DeleteLaunchTemplateVersionsResponseErrorItem =
  typeof DeleteLaunchTemplateVersionsResponseErrorItem.Type;

export const FailedQueuedPurchaseDeletion = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Error: optionalKey(DeleteQueuedReservedInstancesError),
          ReservedInstancesId: optionalKey(Schema_String),
        }).annotate({ identifier: "FailedQueuedPurchaseDeletion" }),
        {
          Error: "error",
          ReservedInstancesId: "reservedInstancesId",
        },
      ),
    ),
);

export type FailedQueuedPurchaseDeletion =
  typeof FailedQueuedPurchaseDeletion.Type;

export const IpamPoolCidr = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cidr: optionalKey(Schema_String),
        State: optionalKey(IpamPoolCidrState),
        FailureReason: optionalKey(IpamPoolCidrFailureReason),
        IpamPoolCidrId: optionalKey(Schema_String),
        NetmaskLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "IpamPoolCidr" }),
      {
        Cidr: "cidr",
        State: "state",
        FailureReason: "failureReason",
        IpamPoolCidrId: "ipamPoolCidrId",
        NetmaskLength: "netmaskLength",
      },
    ),
  ),
);

export type IpamPoolCidr = typeof IpamPoolCidr.Type;

export const AccountVpcEncryptionControl = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          State: optionalKey(AccountVpcEncryptionControlState),
          Mode: optionalKey(AccountVpcEncryptionControlMode),
          Exclusions: optionalKey(AccountVpcEncryptionControlExclusions),
          ManagedBy: optionalKey(ManagedBy),
          LastUpdateTimestamp: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "AccountVpcEncryptionControl" }),
        {
          State: "state",
          Mode: "mode",
          Exclusions: "exclusions",
          ManagedBy: "managedBy",
          LastUpdateTimestamp: "lastUpdateTimestamp",
        },
      ),
    ),
);

export type AccountVpcEncryptionControl =
  typeof AccountVpcEncryptionControl.Type;

export const VpcEncryptionControlExclusions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InternetGateway: optionalKey(VpcEncryptionControlExclusion),
          EgressOnlyInternetGateway: optionalKey(VpcEncryptionControlExclusion),
          NatGateway: optionalKey(VpcEncryptionControlExclusion),
          VirtualPrivateGateway: optionalKey(VpcEncryptionControlExclusion),
          VpcPeering: optionalKey(VpcEncryptionControlExclusion),
          Lambda: optionalKey(VpcEncryptionControlExclusion),
          VpcLattice: optionalKey(VpcEncryptionControlExclusion),
          ElasticFileSystem: optionalKey(VpcEncryptionControlExclusion),
          GlobalAccelerator: optionalKey(VpcEncryptionControlExclusion),
          ApiGatewayV2: optionalKey(VpcEncryptionControlExclusion),
        }).annotate({ identifier: "VpcEncryptionControlExclusions" }),
        {
          InternetGateway: "internetGateway",
          EgressOnlyInternetGateway: "egressOnlyInternetGateway",
          NatGateway: "natGateway",
          VirtualPrivateGateway: "virtualPrivateGateway",
          VpcPeering: "vpcPeering",
          Lambda: "lambda",
          VpcLattice: "vpcLattice",
          ElasticFileSystem: "elasticFileSystem",
          GlobalAccelerator: "globalAccelerator",
          ApiGatewayV2: "apiGatewayV2",
        },
      ),
    ),
);

export type VpcEncryptionControlExclusions =
  typeof VpcEncryptionControlExclusions.Type;

export const ClientVpnConnection = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientVpnEndpointId: optionalKey(Schema_String),
        Timestamp: optionalKey(Schema_String),
        ConnectionId: optionalKey(Schema_String),
        Username: optionalKey(Schema_String),
        ConnectionEstablishedTime: optionalKey(Schema_String),
        IngressBytes: optionalKey(Schema_String),
        EgressBytes: optionalKey(Schema_String),
        IngressPackets: optionalKey(Schema_String),
        EgressPackets: optionalKey(Schema_String),
        ClientIp: optionalKey(Schema_String),
        ClientIpv6Address: optionalKey(Schema_String),
        CommonName: optionalKey(Schema_String),
        Status: optionalKey(ClientVpnConnectionStatus),
        ConnectionEndTime: optionalKey(Schema_String),
        PostureComplianceStatuses: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AuthorizationPolicyLastEvaluatedTime: optionalKey(Schema_String),
      }).annotate({ identifier: "ClientVpnConnection" }),
      {
        ClientVpnEndpointId: "clientVpnEndpointId",
        Timestamp: "timestamp",
        ConnectionId: "connectionId",
        Username: "username",
        ConnectionEstablishedTime: "connectionEstablishedTime",
        IngressBytes: "ingressBytes",
        EgressBytes: "egressBytes",
        IngressPackets: "ingressPackets",
        EgressPackets: "egressPackets",
        ClientIp: "clientIp",
        ClientIpv6Address: "clientIpv6Address",
        CommonName: "commonName",
        Status: "status",
        ConnectionEndTime: "connectionEndTime",
        PostureComplianceStatuses: "postureComplianceStatusSet",
        AuthorizationPolicyLastEvaluatedTime:
          "authorizationPolicyLastEvaluatedTime",
      },
    ),
  ),
);

export type ClientVpnConnection = typeof ClientVpnConnection.Type;

export const TerminateConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ConnectionId: optionalKey(Schema_String),
        PreviousStatus: optionalKey(ClientVpnConnectionStatus),
        CurrentStatus: optionalKey(ClientVpnConnectionStatus),
      }).annotate({ identifier: "TerminateConnectionStatus" }),
      {
        ConnectionId: "connectionId",
        PreviousStatus: "previousStatus",
        CurrentStatus: "currentStatus",
      },
    ),
  ),
);

export type TerminateConnectionStatus = typeof TerminateConnectionStatus.Type;

export const ElasticGpus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ElasticGpuId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        ElasticGpuType: optionalKey(Schema_String),
        ElasticGpuHealth: optionalKey(ElasticGpuHealth),
        ElasticGpuState: optionalKey(ElasticGpuState),
        InstanceId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "ElasticGpus" }),
      {
        ElasticGpuId: "elasticGpuId",
        AvailabilityZone: "availabilityZone",
        ElasticGpuType: "elasticGpuType",
        ElasticGpuHealth: "elasticGpuHealth",
        ElasticGpuState: "elasticGpuState",
        InstanceId: "instanceId",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ElasticGpus = typeof ElasticGpus.Type;

export const FlowLog = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DeliverLogsErrorMessage: optionalKey(Schema_String),
        DeliverLogsPermissionArn: optionalKey(Schema_String),
        DeliverCrossAccountRole: optionalKey(Schema_String),
        DeliverLogsStatus: optionalKey(Schema_String),
        FlowLogId: optionalKey(Schema_String),
        FlowLogStatus: optionalKey(Schema_String),
        LogGroupName: optionalKey(Schema_String),
        ResourceId: optionalKey(Schema_String),
        TrafficType: optionalKey(TrafficType),
        LogDestinationType: optionalKey(LogDestinationType),
        LogDestination: optionalKey(Schema_String),
        LogFormat: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        MaxAggregationInterval: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        DestinationOptions: optionalKey(DestinationOptionsResponse),
        TagFieldSpecifications: optionalKey(
          awsXmlList(
            Schema_Array(TagFieldSpecificationResponse).check(
              isMinLength(1),
              isMaxLength(3),
            ),
            "item",
          ),
        ),
      }).annotate({ identifier: "FlowLog" }),
      {
        CreationTime: "creationTime",
        DeliverLogsErrorMessage: "deliverLogsErrorMessage",
        DeliverLogsPermissionArn: "deliverLogsPermissionArn",
        DeliverCrossAccountRole: "deliverCrossAccountRole",
        DeliverLogsStatus: "deliverLogsStatus",
        FlowLogId: "flowLogId",
        FlowLogStatus: "flowLogStatus",
        LogGroupName: "logGroupName",
        ResourceId: "resourceId",
        TrafficType: "trafficType",
        LogDestinationType: "logDestinationType",
        LogDestination: "logDestination",
        LogFormat: "logFormat",
        Tags: "tagSet",
        MaxAggregationInterval: "maxAggregationInterval",
        DestinationOptions: "destinationOptions",
        TagFieldSpecifications: "tagFieldSpecificationSet",
      },
    ),
  ),
);

export type FlowLog = typeof FlowLog.Type;

export const FpgaImage = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        FpgaImageId: optionalKey(Schema_String),
        FpgaImageGlobalId: optionalKey(Schema_String),
        Name: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        ShellVersion: optionalKey(Schema_String),
        PciId: optionalKey(PciId),
        State: optionalKey(FpgaImageState),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        UpdateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        OwnerId: optionalKey(Schema_String),
        OwnerAlias: optionalKey(Schema_String),
        ProductCodes: optionalKey(
          awsXmlList(Schema_Array(ProductCode), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Public: optionalKey(Schema_Boolean),
        DataRetentionSupport: optionalKey(Schema_Boolean),
        InstanceTypes: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
      }).annotate({ identifier: "FpgaImage" }),
      {
        FpgaImageId: "fpgaImageId",
        FpgaImageGlobalId: "fpgaImageGlobalId",
        Name: "name",
        Description: "description",
        ShellVersion: "shellVersion",
        PciId: "pciId",
        State: "state",
        CreateTime: "createTime",
        UpdateTime: "updateTime",
        OwnerId: "ownerId",
        OwnerAlias: "ownerAlias",
        ProductCodes: "productCodes",
        Tags: "tags",
        Public: "public",
        DataRetentionSupport: "dataRetentionSupport",
        InstanceTypes: "instanceTypes",
      },
    ),
  ),
);

export type FpgaImage = typeof FpgaImage.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AutoPlacement: optionalKey(AutoPlacement),
        AvailabilityZone: optionalKey(Schema_String),
        AvailableCapacity: optionalKey(AvailableCapacity),
        ClientToken: optionalKey(Schema_String),
        HostId: optionalKey(Schema_String),
        HostProperties: optionalKey(HostProperties),
        HostReservationId: optionalKey(Schema_String),
        Instances: optionalKey(awsXmlList(Schema_Array(HostInstance), "item")),
        State: optionalKey(AllocationState),
        AllocationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ReleaseTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        HostRecovery: optionalKey(HostRecovery),
        AllowsMultipleInstanceTypes: optionalKey(AllowsMultipleInstanceTypes),
        OwnerId: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        MemberOfServiceLinkedResourceGroup: optionalKey(Schema_Boolean),
        OutpostArn: optionalKey(Schema_String),
        HostMaintenance: optionalKey(HostMaintenance),
        AssetId: optionalKey(Schema_String),
        CpuOptions: optionalKey(HostCpuOptions),
      }).annotate({ identifier: "Host" }),
      {
        AutoPlacement: "autoPlacement",
        AvailabilityZone: "availabilityZone",
        AvailableCapacity: "availableCapacity",
        ClientToken: "clientToken",
        HostId: "hostId",
        HostProperties: "hostProperties",
        HostReservationId: "hostReservationId",
        Instances: "instances",
        State: "state",
        AllocationTime: "allocationTime",
        ReleaseTime: "releaseTime",
        Tags: "tagSet",
        HostRecovery: "hostRecovery",
        AllowsMultipleInstanceTypes: "allowsMultipleInstanceTypes",
        OwnerId: "ownerId",
        AvailabilityZoneId: "availabilityZoneId",
        MemberOfServiceLinkedResourceGroup:
          "memberOfServiceLinkedResourceGroup",
        OutpostArn: "outpostArn",
        HostMaintenance: "hostMaintenance",
        AssetId: "assetId",
        CpuOptions: "cpuOptions",
      },
    ),
  ),
);

export type Host = typeof Host.Type;

export const ImageUsageReport = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ImageId: optionalKey(Schema_String),
        ReportId: optionalKey(Schema_String),
        ResourceTypes: optionalKey(
          awsXmlList(Schema_Array(ImageUsageResourceType), "item"),
        ),
        AccountIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        State: optionalKey(Schema_String),
        StateReason: optionalKey(Schema_String),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ExpirationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "ImageUsageReport" }),
      {
        ImageId: "imageId",
        ReportId: "reportId",
        ResourceTypes: "resourceTypeSet",
        AccountIds: "accountIdSet",
        State: "state",
        StateReason: "stateReason",
        CreationTime: "creationTime",
        ExpirationTime: "expirationTime",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ImageUsageReport = typeof ImageUsageReport.Type;

export const InstanceImageMetadata = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        InstanceType: optionalKey(InstanceType),
        LaunchTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        AvailabilityZone: optionalKey(Schema_String),
        ZoneId: optionalKey(Schema_String),
        State: optionalKey(InstanceState),
        OwnerId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        ImageMetadata: optionalKey(ImageMetadata),
        Operator: optionalKey(OperatorResponse),
      }).annotate({ identifier: "InstanceImageMetadata" }),
      {
        InstanceId: "instanceId",
        InstanceType: "instanceType",
        LaunchTime: "launchTime",
        AvailabilityZone: "availabilityZone",
        ZoneId: "zoneId",
        State: "instanceState",
        OwnerId: "instanceOwnerId",
        Tags: "tagSet",
        ImageMetadata: "imageMetadata",
        Operator: "operator",
      },
    ),
  ),
);

export type InstanceImageMetadata = typeof InstanceImageMetadata.Type;

export const InstanceStateChange = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        CurrentState: optionalKey(InstanceState),
        PreviousState: optionalKey(InstanceState),
      }).annotate({ identifier: "InstanceStateChange" }),
      {
        InstanceId: "instanceId",
        CurrentState: "currentState",
        PreviousState: "previousState",
      },
    ),
  ),
);

export type InstanceStateChange = typeof InstanceStateChange.Type;

export const Explanation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Acl: optionalKey(AnalysisComponent),
        AclRule: optionalKey(AnalysisAclRule),
        Address: optionalKey(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(15),
            schemaPattern_7,
          ),
        ),
        Addresses: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(
                isMinCodePoints(0),
                isMaxCodePoints(15),
                schemaPattern_7,
              ),
            ),
            "item",
          ),
        ),
        AttachedTo: optionalKey(AnalysisComponent),
        AvailabilityZones: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AvailabilityZoneIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Cidrs: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        Component: optionalKey(AnalysisComponent),
        CustomerGateway: optionalKey(AnalysisComponent),
        Destination: optionalKey(AnalysisComponent),
        DestinationVpc: optionalKey(AnalysisComponent),
        Direction: optionalKey(Schema_String),
        ExplanationCode: optionalKey(Schema_String),
        IngressRouteTable: optionalKey(AnalysisComponent),
        InternetGateway: optionalKey(AnalysisComponent),
        LoadBalancerArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        ClassicLoadBalancerListener: optionalKey(AnalysisLoadBalancerListener),
        LoadBalancerListenerPort: optionalKey(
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
        LoadBalancerTarget: optionalKey(AnalysisLoadBalancerTarget),
        LoadBalancerTargetGroup: optionalKey(AnalysisComponent),
        LoadBalancerTargetGroups: optionalKey(
          awsXmlList(Schema_Array(AnalysisComponent), "item"),
        ),
        LoadBalancerTargetPort: optionalKey(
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
        ElasticLoadBalancerListener: optionalKey(AnalysisComponent),
        MissingComponent: optionalKey(Schema_String),
        NatGateway: optionalKey(AnalysisComponent),
        NetworkInterface: optionalKey(AnalysisComponent),
        PacketField: optionalKey(Schema_String),
        VpcPeeringConnection: optionalKey(AnalysisComponent),
        Port: optionalKey(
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
        PortRanges: optionalKey(awsXmlList(Schema_Array(PortRange), "item")),
        PrefixList: optionalKey(AnalysisComponent),
        Protocols: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        RouteTableRoute: optionalKey(AnalysisRouteTableRoute),
        RouteTable: optionalKey(AnalysisComponent),
        SecurityGroup: optionalKey(AnalysisComponent),
        SecurityGroupRule: optionalKey(AnalysisSecurityGroupRule),
        SecurityGroups: optionalKey(
          awsXmlList(Schema_Array(AnalysisComponent), "item"),
        ),
        SourceVpc: optionalKey(AnalysisComponent),
        State: optionalKey(Schema_String),
        Subnet: optionalKey(AnalysisComponent),
        SubnetRouteTable: optionalKey(AnalysisComponent),
        Vpc: optionalKey(AnalysisComponent),
        VpcEndpoint: optionalKey(AnalysisComponent),
        VpnConnection: optionalKey(AnalysisComponent),
        VpnGateway: optionalKey(AnalysisComponent),
        TransitGateway: optionalKey(AnalysisComponent),
        TransitGatewayRouteTable: optionalKey(AnalysisComponent),
        TransitGatewayRouteTableRoute: optionalKey(
          TransitGatewayRouteTableRoute,
        ),
        TransitGatewayPolicyTable: optionalKey(AnalysisComponent),
        TransitGatewayPolicyTableEntry: optionalKey(
          AnalysisTransitGatewayPolicyTableEntry,
        ),
        TransitGatewayAttachment: optionalKey(AnalysisComponent),
        ComponentAccount: optionalKey(Schema_String.check(schemaPattern_9)),
        ComponentRegion: optionalKey(Schema_String.check(schemaPattern_10)),
        FirewallStatelessRule: optionalKey(FirewallStatelessRule),
        FirewallStatefulRule: optionalKey(FirewallStatefulRule),
      }).annotate({ identifier: "Explanation" }),
      {
        Acl: "acl",
        AclRule: "aclRule",
        Address: "address",
        Addresses: "addressSet",
        AttachedTo: "attachedTo",
        AvailabilityZones: "availabilityZoneSet",
        AvailabilityZoneIds: "availabilityZoneIdSet",
        Cidrs: "cidrSet",
        Component: "component",
        CustomerGateway: "customerGateway",
        Destination: "destination",
        DestinationVpc: "destinationVpc",
        Direction: "direction",
        ExplanationCode: "explanationCode",
        IngressRouteTable: "ingressRouteTable",
        InternetGateway: "internetGateway",
        LoadBalancerArn: "loadBalancerArn",
        ClassicLoadBalancerListener: "classicLoadBalancerListener",
        LoadBalancerListenerPort: "loadBalancerListenerPort",
        LoadBalancerTarget: "loadBalancerTarget",
        LoadBalancerTargetGroup: "loadBalancerTargetGroup",
        LoadBalancerTargetGroups: "loadBalancerTargetGroupSet",
        LoadBalancerTargetPort: "loadBalancerTargetPort",
        ElasticLoadBalancerListener: "elasticLoadBalancerListener",
        MissingComponent: "missingComponent",
        NatGateway: "natGateway",
        NetworkInterface: "networkInterface",
        PacketField: "packetField",
        VpcPeeringConnection: "vpcPeeringConnection",
        Port: "port",
        PortRanges: "portRangeSet",
        PrefixList: "prefixList",
        Protocols: "protocolSet",
        RouteTableRoute: "routeTableRoute",
        RouteTable: "routeTable",
        SecurityGroup: "securityGroup",
        SecurityGroupRule: "securityGroupRule",
        SecurityGroups: "securityGroupSet",
        SourceVpc: "sourceVpc",
        State: "state",
        Subnet: "subnet",
        SubnetRouteTable: "subnetRouteTable",
        Vpc: "vpc",
        VpcEndpoint: "vpcEndpoint",
        VpnConnection: "vpnConnection",
        VpnGateway: "vpnGateway",
        TransitGateway: "transitGateway",
        TransitGatewayRouteTable: "transitGatewayRouteTable",
        TransitGatewayRouteTableRoute: "transitGatewayRouteTableRoute",
        TransitGatewayPolicyTable: "transitGatewayPolicyTable",
        TransitGatewayPolicyTableEntry: "transitGatewayPolicyTableEntry",
        TransitGatewayAttachment: "transitGatewayAttachment",
        ComponentAccount: "componentAccount",
        ComponentRegion: "componentRegion",
        FirewallStatelessRule: "firewallStatelessRule",
        FirewallStatefulRule: "firewallStatefulRule",
      },
    ),
  ),
);

export type Explanation = typeof Explanation.Type;

export const NetworkInterfaceAttachment = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AttachTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        AttachmentId: optionalKey(Schema_String),
        DeleteOnTermination: optionalKey(Schema_Boolean),
        DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        InstanceId: optionalKey(Schema_String),
        InstanceOwnerId: optionalKey(Schema_String),
        Status: optionalKey(AttachmentStatus),
        EnaSrdSpecification: optionalKey(AttachmentEnaSrdSpecification),
        EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "NetworkInterfaceAttachment" }),
      {
        AttachTime: "attachTime",
        AttachmentId: "attachmentId",
        DeleteOnTermination: "deleteOnTermination",
        DeviceIndex: "deviceIndex",
        NetworkCardIndex: "networkCardIndex",
        InstanceId: "instanceId",
        InstanceOwnerId: "instanceOwnerId",
        Status: "status",
        EnaSrdSpecification: "enaSrdSpecification",
        EnaQueueCount: "enaQueueCount",
      },
    ),
  ),
);

export type NetworkInterfaceAttachment = typeof NetworkInterfaceAttachment.Type;

export const ReservedInstances = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CurrencyCode: optionalKey(CurrencyCodeValues),
        InstanceTenancy: optionalKey(Tenancy),
        OfferingClass: optionalKey(OfferingClassType),
        OfferingType: optionalKey(OfferingTypeValues),
        RecurringCharges: optionalKey(
          awsXmlList(Schema_Array(RecurringCharge), "item"),
        ),
        Scope: optionalKey(Scope),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        AvailabilityZoneId: optionalKey(Schema_String),
        ReservedInstancesId: optionalKey(Schema_String),
        InstanceType: optionalKey(InstanceType),
        AvailabilityZone: optionalKey(Schema_String),
        Start: optionalKey(Schema_String.annotate({ format: "date-time" })),
        End: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
        UsagePrice: optionalKey(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
        FixedPrice: optionalKey(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
        InstanceCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        ProductDescription: optionalKey(RIProductDescription),
        State: optionalKey(ReservedInstanceState),
      }).annotate({ identifier: "ReservedInstances" }),
      {
        CurrencyCode: "currencyCode",
        InstanceTenancy: "instanceTenancy",
        OfferingClass: "offeringClass",
        OfferingType: "offeringType",
        RecurringCharges: "recurringCharges",
        Scope: "scope",
        Tags: "tagSet",
        AvailabilityZoneId: "availabilityZoneId",
        ReservedInstancesId: "reservedInstancesId",
        InstanceType: "instanceType",
        AvailabilityZone: "availabilityZone",
        Start: "start",
        End: "end",
        Duration: "duration",
        UsagePrice: "usagePrice",
        FixedPrice: "fixedPrice",
        InstanceCount: "instanceCount",
        ProductDescription: "productDescription",
        State: "state",
      },
    ),
  ),
);

export type ReservedInstances = typeof ReservedInstances.Type;

export const ReservedInstancesOffering = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CurrencyCode: optionalKey(CurrencyCodeValues),
        InstanceTenancy: optionalKey(Tenancy),
        Marketplace: optionalKey(Schema_Boolean),
        OfferingClass: optionalKey(OfferingClassType),
        OfferingType: optionalKey(OfferingTypeValues),
        PricingDetails: optionalKey(
          awsXmlList(Schema_Array(PricingDetail), "item"),
        ),
        RecurringCharges: optionalKey(
          awsXmlList(Schema_Array(RecurringCharge), "item"),
        ),
        Scope: optionalKey(Scope),
        AvailabilityZoneId: optionalKey(Schema_String),
        ReservedInstancesOfferingId: optionalKey(Schema_String),
        InstanceType: optionalKey(InstanceType),
        AvailabilityZone: optionalKey(Schema_String),
        Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
        UsagePrice: optionalKey(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
        FixedPrice: optionalKey(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
        ProductDescription: optionalKey(RIProductDescription),
      }).annotate({ identifier: "ReservedInstancesOffering" }),
      {
        CurrencyCode: "currencyCode",
        InstanceTenancy: "instanceTenancy",
        Marketplace: "marketplace",
        OfferingClass: "offeringClass",
        OfferingType: "offeringType",
        PricingDetails: "pricingDetailsSet",
        RecurringCharges: "recurringCharges",
        Scope: "scope",
        AvailabilityZoneId: "availabilityZoneId",
        ReservedInstancesOfferingId: "reservedInstancesOfferingId",
        InstanceType: "instanceType",
        AvailabilityZone: "availabilityZone",
        Duration: "duration",
        UsagePrice: "usagePrice",
        FixedPrice: "fixedPrice",
        ProductDescription: "productDescription",
      },
    ),
  ),
);

export type ReservedInstancesOffering = typeof ReservedInstancesOffering.Type;

export const DisableFastSnapshotRestoreErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SnapshotId: optionalKey(Schema_String),
          FastSnapshotRestoreStateErrors: optionalKey(
            awsXmlList(
              Schema_Array(DisableFastSnapshotRestoreStateErrorItem),
              "item",
            ),
          ),
        }).annotate({ identifier: "DisableFastSnapshotRestoreErrorItem" }),
        {
          SnapshotId: "snapshotId",
          FastSnapshotRestoreStateErrors: "fastSnapshotRestoreStateErrorSet",
        },
      ),
    ),
  );

export type DisableFastSnapshotRestoreErrorItem =
  typeof DisableFastSnapshotRestoreErrorItem.Type;

export const EnableFastSnapshotRestoreErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          SnapshotId: optionalKey(Schema_String),
          FastSnapshotRestoreStateErrors: optionalKey(
            awsXmlList(
              Schema_Array(EnableFastSnapshotRestoreStateErrorItem),
              "item",
            ),
          ),
        }).annotate({ identifier: "EnableFastSnapshotRestoreErrorItem" }),
        {
          SnapshotId: "snapshotId",
          FastSnapshotRestoreStateErrors: "fastSnapshotRestoreStateErrorSet",
        },
      ),
    ),
  );

export type EnableFastSnapshotRestoreErrorItem =
  typeof EnableFastSnapshotRestoreErrorItem.Type;

export const MetricDataResult = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Dimension: optionalKey(CapacityManagerDimension),
        Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
        MetricValues: optionalKey(
          awsXmlList(Schema_Array(MetricValue), "item"),
        ),
      }).annotate({ identifier: "MetricDataResult" }),
      {
        Dimension: "dimension",
        Timestamp: "timestamp",
        MetricValues: "metricValueSet",
      },
    ),
  ),
);

export type MetricDataResult = typeof MetricDataResult.Type;

export const IpamDiscoveredAccount = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AccountId: optionalKey(Schema_String),
        DiscoveryRegion: optionalKey(Schema_String),
        FailureReason: optionalKey(IpamDiscoveryFailureReason),
        LastAttemptedDiscoveryTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LastSuccessfulDiscoveryTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        OrganizationalUnitId: optionalKey(Schema_String),
      }).annotate({ identifier: "IpamDiscoveredAccount" }),
      {
        AccountId: "accountId",
        DiscoveryRegion: "discoveryRegion",
        FailureReason: "failureReason",
        LastAttemptedDiscoveryTime: "lastAttemptedDiscoveryTime",
        LastSuccessfulDiscoveryTime: "lastSuccessfulDiscoveryTime",
        OrganizationalUnitId: "organizationalUnitId",
      },
    ),
  ),
);

export type IpamDiscoveredAccount = typeof IpamDiscoveredAccount.Type;

export const IpamDiscoveredPublicAddress = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          IpamResourceDiscoveryId: optionalKey(Schema_String),
          AddressRegion: optionalKey(Schema_String),
          Address: optionalKey(Schema_String),
          AddressOwnerId: optionalKey(Schema_String),
          AddressAllocationId: optionalKey(Schema_String),
          AssociationStatus: optionalKey(IpamPublicAddressAssociationStatus),
          AddressType: optionalKey(IpamPublicAddressType),
          Service: optionalKey(IpamPublicAddressAwsService),
          ServiceResource: optionalKey(Schema_String),
          VpcId: optionalKey(Schema_String),
          SubnetId: optionalKey(Schema_String),
          PublicIpv4PoolId: optionalKey(Schema_String),
          NetworkInterfaceId: optionalKey(Schema_String),
          NetworkInterfaceDescription: optionalKey(Schema_String),
          InstanceId: optionalKey(Schema_String),
          Tags: optionalKey(IpamPublicAddressTags),
          NetworkBorderGroup: optionalKey(Schema_String),
          SecurityGroups: optionalKey(
            awsXmlList(Schema_Array(IpamPublicAddressSecurityGroup), "item"),
          ),
          SampleTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "IpamDiscoveredPublicAddress" }),
        {
          IpamResourceDiscoveryId: "ipamResourceDiscoveryId",
          AddressRegion: "addressRegion",
          Address: "address",
          AddressOwnerId: "addressOwnerId",
          AddressAllocationId: "addressAllocationId",
          AssociationStatus: "associationStatus",
          AddressType: "addressType",
          Service: "service",
          ServiceResource: "serviceResource",
          VpcId: "vpcId",
          SubnetId: "subnetId",
          PublicIpv4PoolId: "publicIpv4PoolId",
          NetworkInterfaceId: "networkInterfaceId",
          NetworkInterfaceDescription: "networkInterfaceDescription",
          InstanceId: "instanceId",
          Tags: "tags",
          NetworkBorderGroup: "networkBorderGroup",
          SecurityGroups: "securityGroupSet",
          SampleTime: "sampleTime",
        },
      ),
    ),
);

export type IpamDiscoveredPublicAddress =
  typeof IpamDiscoveredPublicAddress.Type;

export const IpamPrefixListResolverRule = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RuleType: optionalKey(IpamPrefixListResolverRuleType),
        StaticCidr: optionalKey(Schema_String),
        IpamScopeId: optionalKey(Schema_String),
        ResourceType: optionalKey(IpamResourceType),
        Conditions: optionalKey(
          awsXmlList(Schema_Array(IpamPrefixListResolverRuleCondition), "item"),
        ),
      }).annotate({ identifier: "IpamPrefixListResolverRule" }),
      {
        RuleType: "ruleType",
        StaticCidr: "staticCidr",
        IpamScopeId: "ipamScopeId",
        ResourceType: "resourceType",
        Conditions: "conditionSet",
      },
    ),
  ),
);

export type IpamPrefixListResolverRule = typeof IpamPrefixListResolverRule.Type;

export const RouteServerRoute = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        RouteServerEndpointId: optionalKey(Schema_String),
        RouteServerPeerId: optionalKey(Schema_String),
        RouteInstallationDetails: optionalKey(
          awsXmlList(Schema_Array(RouteServerRouteInstallationDetail), "item"),
        ),
        RouteStatus: optionalKey(RouteServerRouteStatus),
        Prefix: optionalKey(Schema_String),
        AsPaths: optionalKey(awsXmlList(Schema_Array(Schema_String), "item")),
        Med: optionalKey(Schema_Number.check(Schema_isFinite())),
        NextHopIp: optionalKey(Schema_String),
      }).annotate({ identifier: "RouteServerRoute" }),
      {
        RouteServerEndpointId: "routeServerEndpointId",
        RouteServerPeerId: "routeServerPeerId",
        RouteInstallationDetails: "routeInstallationDetailSet",
        RouteStatus: "routeStatus",
        Prefix: "prefix",
        AsPaths: "asPathSet",
        Med: "med",
        NextHopIp: "nextHopIp",
      },
    ),
  ),
);

export type RouteServerRoute = typeof RouteServerRoute.Type;

export const UnsuccessfulInstanceCreditSpecificationItem =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceId: optionalKey(Schema_String),
          Error: optionalKey(UnsuccessfulInstanceCreditSpecificationItemError),
        }).annotate({
          identifier: "UnsuccessfulInstanceCreditSpecificationItem",
        }),
        {
          InstanceId: "instanceId",
          Error: "error",
        },
      ),
    ),
  );

export type UnsuccessfulInstanceCreditSpecificationItem =
  typeof UnsuccessfulInstanceCreditSpecificationItem.Type;

export const InstanceMonitoring = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        Monitoring: optionalKey(Monitoring),
      }).annotate({ identifier: "InstanceMonitoring" }),
      {
        InstanceId: "instanceId",
        Monitoring: "monitoring",
      },
    ),
  ),
);

export type InstanceMonitoring = typeof InstanceMonitoring.Type;

export const TransitGatewayOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AmazonSideAsn: optionalKey(Schema_Number.check(Schema_isFinite())),
        TransitGatewayCidrBlocks: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AutoAcceptSharedAttachments: optionalKey(
          AutoAcceptSharedAttachmentsValue,
        ),
        DefaultRouteTableAssociation: optionalKey(
          DefaultRouteTableAssociationValue,
        ),
        AssociationDefaultRouteTableId: optionalKey(Schema_String),
        DefaultRouteTablePropagation: optionalKey(
          DefaultRouteTablePropagationValue,
        ),
        PropagationDefaultRouteTableId: optionalKey(Schema_String),
        VpnEcmpSupport: optionalKey(VpnEcmpSupportValue),
        DnsSupport: optionalKey(DnsSupportValue),
        SecurityGroupReferencingSupport: optionalKey(
          SecurityGroupReferencingSupportValue,
        ),
        MulticastSupport: optionalKey(MulticastSupportValue),
        EncryptionSupport: optionalKey(EncryptionSupport),
      }).annotate({ identifier: "TransitGatewayOptions" }),
      {
        AmazonSideAsn: "amazonSideAsn",
        TransitGatewayCidrBlocks: "transitGatewayCidrBlocks",
        AutoAcceptSharedAttachments: "autoAcceptSharedAttachments",
        DefaultRouteTableAssociation: "defaultRouteTableAssociation",
        AssociationDefaultRouteTableId: "associationDefaultRouteTableId",
        DefaultRouteTablePropagation: "defaultRouteTablePropagation",
        PropagationDefaultRouteTableId: "propagationDefaultRouteTableId",
        VpnEcmpSupport: "vpnEcmpSupport",
        DnsSupport: "dnsSupport",
        SecurityGroupReferencingSupport: "securityGroupReferencingSupport",
        MulticastSupport: "multicastSupport",
        EncryptionSupport: "encryptionSupport",
      },
    ),
  ),
);

export type TransitGatewayOptions = typeof TransitGatewayOptions.Type;

export const TransitGatewayConnectPeerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TransitGatewayAddress: optionalKey(Schema_String),
          PeerAddress: optionalKey(Schema_String),
          InsideCidrBlocks: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "item"),
          ),
          Protocol: optionalKey(ProtocolValue),
          BgpConfigurations: optionalKey(
            awsXmlList(
              Schema_Array(TransitGatewayAttachmentBgpConfiguration),
              "item",
            ),
          ),
        }).annotate({ identifier: "TransitGatewayConnectPeerConfiguration" }),
        {
          TransitGatewayAddress: "transitGatewayAddress",
          PeerAddress: "peerAddress",
          InsideCidrBlocks: "insideCidrBlocks",
          Protocol: "protocol",
          BgpConfigurations: "bgpConfigurations",
        },
      ),
    ),
  );

export type TransitGatewayConnectPeerConfiguration =
  typeof TransitGatewayConnectPeerConfiguration.Type;

export const ClientConnectResponseOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enabled: optionalKey(Schema_Boolean),
          LambdaFunctionArn: optionalKey(Schema_String),
          Status: optionalKey(ClientVpnEndpointAttributeStatus),
        }).annotate({ identifier: "ClientConnectResponseOptions" }),
        {
          Enabled: "enabled",
          LambdaFunctionArn: "lambdaFunctionArn",
          Status: "status",
        },
      ),
    ),
);

export type ClientConnectResponseOptions =
  typeof ClientConnectResponseOptions.Type;

export const DevicePostureResponseOptions = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          TrustProviders: optionalKey(
            awsXmlList(Schema_Array(ClientVpnTrustProvider), "item"),
          ),
        }).annotate({ identifier: "DevicePostureResponseOptions" }),
        {
          TrustProviders: "trustProviderSet",
        },
      ),
    ),
);

export type DevicePostureResponseOptions =
  typeof DevicePostureResponseOptions.Type;

export const OnDemandOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationStrategy: optionalKey(FleetOnDemandAllocationStrategy),
        CapacityReservationOptions: optionalKey(CapacityReservationOptions),
        SingleInstanceType: optionalKey(Schema_Boolean),
        SingleAvailabilityZone: optionalKey(Schema_Boolean),
        MinTargetCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxTotalPrice: optionalKey(Schema_String),
      }).annotate({ identifier: "OnDemandOptions" }),
      {
        AllocationStrategy: "allocationStrategy",
        CapacityReservationOptions: "capacityReservationOptions",
        SingleInstanceType: "singleInstanceType",
        SingleAvailabilityZone: "singleAvailabilityZone",
        MinTargetCapacity: "minTargetCapacity",
        MaxTotalPrice: "maxTotalPrice",
      },
    ),
  ),
);

export type OnDemandOptions = typeof OnDemandOptions.Type;

export const ReservedCapacityOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationStrategy: optionalKey(ReservedCapacityAllocationStrategy),
        ReservationTypes: optionalKey(
          awsXmlList(Schema_Array(FleetReservationType), "item"),
        ),
        ReservedCapacityFallbackOptions: optionalKey(
          ReservedCapacityFallbackOptions,
        ),
      }).annotate({ identifier: "ReservedCapacityOptions" }),
      {
        AllocationStrategy: "allocationStrategy",
        ReservationTypes: "reservationTypeSet",
        ReservedCapacityFallbackOptions: "reservedCapacityFallbackOptions",
      },
    ),
  ),
);

export type ReservedCapacityOptions = typeof ReservedCapacityOptions.Type;

export const InstanceStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Details: optionalKey(
          awsXmlList(Schema_Array(InstanceStatusDetails), "item"),
        ),
        Status: optionalKey(SummaryStatus),
      }).annotate({ identifier: "InstanceStatusSummary" }),
      {
        Details: "details",
        Status: "status",
      },
    ),
  ),
);

export type InstanceStatusSummary = typeof InstanceStatusSummary.Type;

export const EbsStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Details: optionalKey(
          awsXmlList(Schema_Array(EbsStatusDetails), "item"),
        ),
        Status: optionalKey(SummaryStatus),
      }).annotate({ identifier: "EbsStatusSummary" }),
      {
        Details: "details",
        Status: "status",
      },
    ),
  ),
);

export type EbsStatusSummary = typeof EbsStatusSummary.Type;

export const InstanceStorageInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TotalSizeInGB: optionalKey(Schema_Number.check(Schema_isFinite())),
        Disks: optionalKey(awsXmlList(Schema_Array(DiskInfo), "item")),
        NvmeSupport: optionalKey(EphemeralNvmeSupport),
        EncryptionSupport: optionalKey(InstanceStorageEncryptionSupport),
      }).annotate({ identifier: "InstanceStorageInfo" }),
      {
        TotalSizeInGB: "totalSizeInGB",
        Disks: "disks",
        NvmeSupport: "nvmeSupport",
        EncryptionSupport: "encryptionSupport",
      },
    ),
  ),
);

export type InstanceStorageInfo = typeof InstanceStorageInfo.Type;

export const NetworkInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkPerformance: optionalKey(Schema_String),
        MaximumNetworkInterfaces: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MaximumNetworkCards: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        DefaultNetworkCardIndex: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        NetworkCards: optionalKey(
          awsXmlList(Schema_Array(NetworkCardInfo), "item"),
        ),
        Ipv4AddressesPerInterface: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        Ipv6AddressesPerInterface: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        Ipv6Supported: optionalKey(Schema_Boolean),
        EnaSupport: optionalKey(EnaSupport),
        EfaSupported: optionalKey(Schema_Boolean),
        EfaInfo: optionalKey(EfaInfo),
        EncryptionInTransitSupported: optionalKey(Schema_Boolean),
        EnaSrdSupported: optionalKey(Schema_Boolean),
        BandwidthWeightings: optionalKey(
          awsXmlList(Schema_Array(BandwidthWeightingType), "item"),
        ),
        FlexibleEnaQueuesSupport: optionalKey(FlexibleEnaQueuesSupport),
        ConnectionTrackingConfiguration: optionalKey(
          DefaultConnectionTrackingConfiguration,
        ),
        SecondaryNetworkSupported: optionalKey(Schema_Boolean),
        MaximumSecondaryNetworkInterfaces: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        Ipv4AddressesPerSecondaryInterface: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "NetworkInfo" }),
      {
        NetworkPerformance: "networkPerformance",
        MaximumNetworkInterfaces: "maximumNetworkInterfaces",
        MaximumNetworkCards: "maximumNetworkCards",
        DefaultNetworkCardIndex: "defaultNetworkCardIndex",
        NetworkCards: "networkCards",
        Ipv4AddressesPerInterface: "ipv4AddressesPerInterface",
        Ipv6AddressesPerInterface: "ipv6AddressesPerInterface",
        Ipv6Supported: "ipv6Supported",
        EnaSupport: "enaSupport",
        EfaSupported: "efaSupported",
        EfaInfo: "efaInfo",
        EncryptionInTransitSupported: "encryptionInTransitSupported",
        EnaSrdSupported: "enaSrdSupported",
        BandwidthWeightings: "bandwidthWeightings",
        FlexibleEnaQueuesSupport: "flexibleEnaQueuesSupport",
        ConnectionTrackingConfiguration: "connectionTrackingConfiguration",
        SecondaryNetworkSupported: "secondaryNetworkSupported",
        MaximumSecondaryNetworkInterfaces: "maximumSecondaryNetworkInterfaces",
        Ipv4AddressesPerSecondaryInterface:
          "ipv4AddressesPerSecondaryInterface",
      },
    ),
  ),
);

export type NetworkInfo = typeof NetworkInfo.Type;

export const GpuInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Gpus: optionalKey(awsXmlList(Schema_Array(GpuDeviceInfo), "item")),
        TotalGpuMemoryInMiB: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "GpuInfo" }),
      {
        Gpus: "gpus",
        TotalGpuMemoryInMiB: "totalGpuMemoryInMiB",
      },
    ),
  ),
);

export type GpuInfo = typeof GpuInfo.Type;

export const FpgaInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Fpgas: optionalKey(awsXmlList(Schema_Array(FpgaDeviceInfo), "item")),
        TotalFpgaMemoryInMiB: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "FpgaInfo" }),
      {
        Fpgas: "fpgas",
        TotalFpgaMemoryInMiB: "totalFpgaMemoryInMiB",
      },
    ),
  ),
);

export type FpgaInfo = typeof FpgaInfo.Type;

export const InferenceAcceleratorInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Accelerators: optionalKey(
          awsXmlList(Schema_Array(InferenceDeviceInfo), "member"),
        ),
        TotalInferenceMemoryInMiB: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "InferenceAcceleratorInfo" }),
      {
        Accelerators: "accelerators",
        TotalInferenceMemoryInMiB: "totalInferenceMemoryInMiB",
      },
    ),
  ),
);

export type InferenceAcceleratorInfo = typeof InferenceAcceleratorInfo.Type;

export const MediaAcceleratorInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Accelerators: optionalKey(
          awsXmlList(Schema_Array(MediaDeviceInfo), "item"),
        ),
        TotalMediaMemoryInMiB: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "MediaAcceleratorInfo" }),
      {
        Accelerators: "accelerators",
        TotalMediaMemoryInMiB: "totalMediaMemoryInMiB",
      },
    ),
  ),
);

export type MediaAcceleratorInfo = typeof MediaAcceleratorInfo.Type;

export const NeuronInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NeuronDevices: optionalKey(
          awsXmlList(Schema_Array(NeuronDeviceInfo), "item"),
        ),
        TotalNeuronDeviceMemoryInMiB: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "NeuronInfo" }),
      {
        NeuronDevices: "neuronDevices",
        TotalNeuronDeviceMemoryInMiB: "totalNeuronDeviceMemoryInMiB",
      },
    ),
  ),
);

export type NeuronInfo = typeof NeuronInfo.Type;

export const AdditionalDetail = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AdditionalDetailType: optionalKey(Schema_String),
        Component: optionalKey(AnalysisComponent),
        VpcEndpointService: optionalKey(AnalysisComponent),
        RuleOptions: optionalKey(awsXmlList(Schema_Array(RuleOption), "item")),
        RuleGroupTypePairs: optionalKey(
          awsXmlList(Schema_Array(RuleGroupTypePair), "item"),
        ),
        RuleGroupRuleOptionsPairs: optionalKey(
          awsXmlList(Schema_Array(RuleGroupRuleOptionsPair), "item"),
        ),
        ServiceName: optionalKey(Schema_String),
        LoadBalancers: optionalKey(
          awsXmlList(Schema_Array(AnalysisComponent), "item"),
        ),
      }).annotate({ identifier: "AdditionalDetail" }),
      {
        AdditionalDetailType: "additionalDetailType",
        Component: "component",
        VpcEndpointService: "vpcEndpointService",
        RuleOptions: "ruleOptionSet",
        RuleGroupTypePairs: "ruleGroupTypePairSet",
        RuleGroupRuleOptionsPairs: "ruleGroupRuleOptionsPairSet",
        ServiceName: "serviceName",
        LoadBalancers: "loadBalancerSet",
      },
    ),
  ),
);

export type AdditionalDetail = typeof AdditionalDetail.Type;

export const NatFlexCostAllocationPolicyDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportingGranularity: awsXmlList(
        Schema_Array(FlexCostAllocationReportingGranularity).check(
          isMinLength(1),
          isMaxLength(1),
        ),
        "item",
      ),
      Dimensions: awsXmlList(
        Schema_Array(FlexCostAllocationCostDimension).check(
          isMinLength(1),
          isMaxLength(2),
        ),
        "item",
      ),
      CidrRangeSpecifications: optionalKey(
        FlexCostAllocationCidrRangeSpecifications,
      ),
    }).annotate({ identifier: "NatFlexCostAllocationPolicyDocument" }),
  );

export type NatFlexCostAllocationPolicyDocument =
  typeof NatFlexCostAllocationPolicyDocument.Type;

export const InstanceFlexCostAllocationPolicyDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportingGranularity: awsXmlList(
        Schema_Array(FlexCostAllocationReportingGranularity).check(
          isMinLength(1),
          isMaxLength(1),
        ),
        "item",
      ),
      Dimensions: awsXmlList(
        Schema_Array(FlexCostAllocationCostDimension).check(
          isMinLength(1),
          isMaxLength(2),
        ),
        "item",
      ),
      CidrRangeSpecifications: optionalKey(
        FlexCostAllocationCidrRangeSpecifications,
      ),
    }).annotate({ identifier: "InstanceFlexCostAllocationPolicyDocument" }),
  );

export type InstanceFlexCostAllocationPolicyDocument =
  typeof InstanceFlexCostAllocationPolicyDocument.Type;

export const PcxFlexCostAllocationPolicyDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportingGranularity: awsXmlList(
        Schema_Array(FlexCostAllocationReportingGranularity).check(
          isMinLength(1),
          isMaxLength(1),
        ),
        "item",
      ),
      Dimensions: awsXmlList(
        Schema_Array(FlexCostAllocationCostDimension).check(
          isMinLength(1),
          isMaxLength(2),
        ),
        "item",
      ),
      CidrRangeSpecifications: optionalKey(
        FlexCostAllocationCidrRangeSpecifications,
      ),
    }).annotate({ identifier: "PcxFlexCostAllocationPolicyDocument" }),
  );

export type PcxFlexCostAllocationPolicyDocument =
  typeof PcxFlexCostAllocationPolicyDocument.Type;

export const VolumeStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Details: optionalKey(
          awsXmlList(Schema_Array(VolumeStatusDetails), "item"),
        ),
        Status: optionalKey(VolumeStatusInfoStatus),
      }).annotate({ identifier: "VolumeStatusInfo" }),
      {
        Details: "details",
        Status: "status",
      },
    ),
  ),
);

export type VolumeStatusInfo = typeof VolumeStatusInfo.Type;

export const LaunchTemplateInstanceNetworkInterfaceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociateCarrierIpAddress: optionalKey(Schema_Boolean),
          AssociatePublicIpAddress: optionalKey(Schema_Boolean),
          DeleteOnTermination: optionalKey(Schema_Boolean),
          Description: optionalKey(Schema_String),
          DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Groups: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "groupId"),
          ),
          InterfaceType: optionalKey(Schema_String),
          Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv6Addresses: optionalKey(
            awsXmlList(Schema_Array(InstanceIpv6Address), "item"),
          ),
          NetworkInterfaceId: optionalKey(Schema_String),
          PrivateIpAddress: optionalKey(Schema_String),
          PrivateIpAddresses: optionalKey(
            awsXmlList(Schema_Array(PrivateIpAddressSpecification), "item"),
          ),
          SecondaryPrivateIpAddressCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          SubnetId: optionalKey(Schema_String),
          NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv4Prefixes: optionalKey(
            awsXmlList(Schema_Array(Ipv4PrefixSpecificationResponse), "item"),
          ),
          Ipv4PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv6Prefixes: optionalKey(
            awsXmlList(Schema_Array(Ipv6PrefixSpecificationResponse), "item"),
          ),
          Ipv6PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          PrimaryIpv6: optionalKey(Schema_Boolean),
          EnaSrdSpecification: optionalKey(LaunchTemplateEnaSrdSpecification),
          ConnectionTrackingSpecification: optionalKey(
            ConnectionTrackingSpecification,
          ),
          EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({
          identifier: "LaunchTemplateInstanceNetworkInterfaceSpecification",
        }),
        {
          AssociateCarrierIpAddress: "associateCarrierIpAddress",
          AssociatePublicIpAddress: "associatePublicIpAddress",
          DeleteOnTermination: "deleteOnTermination",
          Description: "description",
          DeviceIndex: "deviceIndex",
          Groups: "groupSet",
          InterfaceType: "interfaceType",
          Ipv6AddressCount: "ipv6AddressCount",
          Ipv6Addresses: "ipv6AddressesSet",
          NetworkInterfaceId: "networkInterfaceId",
          PrivateIpAddress: "privateIpAddress",
          PrivateIpAddresses: "privateIpAddressesSet",
          SecondaryPrivateIpAddressCount: "secondaryPrivateIpAddressCount",
          SubnetId: "subnetId",
          NetworkCardIndex: "networkCardIndex",
          Ipv4Prefixes: "ipv4PrefixSet",
          Ipv4PrefixCount: "ipv4PrefixCount",
          Ipv6Prefixes: "ipv6PrefixSet",
          Ipv6PrefixCount: "ipv6PrefixCount",
          PrimaryIpv6: "primaryIpv6",
          EnaSrdSpecification: "enaSrdSpecification",
          ConnectionTrackingSpecification: "connectionTrackingSpecification",
          EnaQueueCount: "enaQueueCount",
        },
      ),
    ),
  );

export type LaunchTemplateInstanceNetworkInterfaceSpecification =
  typeof LaunchTemplateInstanceNetworkInterfaceSpecification.Type;

export const TunnelOption = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OutsideIpAddress: optionalKey(Schema_String),
        TunnelInsideCidr: optionalKey(Schema_String),
        TunnelInsideIpv6Cidr: optionalKey(Schema_String),
        PreSharedKey: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        Phase1LifetimeSeconds: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        Phase2LifetimeSeconds: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        RekeyMarginTimeSeconds: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        RekeyFuzzPercentage: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ReplayWindowSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        DpdTimeoutSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
        DpdTimeoutAction: optionalKey(Schema_String),
        Phase1EncryptionAlgorithms: optionalKey(
          awsXmlList(Schema_Array(Phase1EncryptionAlgorithmsListValue), "item"),
        ),
        Phase2EncryptionAlgorithms: optionalKey(
          awsXmlList(Schema_Array(Phase2EncryptionAlgorithmsListValue), "item"),
        ),
        Phase1IntegrityAlgorithms: optionalKey(
          awsXmlList(Schema_Array(Phase1IntegrityAlgorithmsListValue), "item"),
        ),
        Phase2IntegrityAlgorithms: optionalKey(
          awsXmlList(Schema_Array(Phase2IntegrityAlgorithmsListValue), "item"),
        ),
        Phase1DHGroupNumbers: optionalKey(
          awsXmlList(Schema_Array(Phase1DHGroupNumbersListValue), "item"),
        ),
        Phase2DHGroupNumbers: optionalKey(
          awsXmlList(Schema_Array(Phase2DHGroupNumbersListValue), "item"),
        ),
        IkeVersions: optionalKey(
          awsXmlList(Schema_Array(IKEVersionsListValue), "item"),
        ),
        StartupAction: optionalKey(Schema_String),
        LogOptions: optionalKey(VpnTunnelLogOptions),
        EnableTunnelLifecycleControl: optionalKey(Schema_Boolean),
        Phase1AdditionalKeyExchanges: optionalKey(
          awsXmlList(Schema_Array(VpnAdditionalKeyExchange), "item"),
        ),
        Phase2AdditionalKeyExchanges: optionalKey(
          awsXmlList(Schema_Array(VpnAdditionalKeyExchange), "item"),
        ),
      }).annotate({ identifier: "TunnelOption" }),
      {
        OutsideIpAddress: "outsideIpAddress",
        TunnelInsideCidr: "tunnelInsideCidr",
        TunnelInsideIpv6Cidr: "tunnelInsideIpv6Cidr",
        PreSharedKey: "preSharedKey",
        Phase1LifetimeSeconds: "phase1LifetimeSeconds",
        Phase2LifetimeSeconds: "phase2LifetimeSeconds",
        RekeyMarginTimeSeconds: "rekeyMarginTimeSeconds",
        RekeyFuzzPercentage: "rekeyFuzzPercentage",
        ReplayWindowSize: "replayWindowSize",
        DpdTimeoutSeconds: "dpdTimeoutSeconds",
        DpdTimeoutAction: "dpdTimeoutAction",
        Phase1EncryptionAlgorithms: "phase1EncryptionAlgorithmSet",
        Phase2EncryptionAlgorithms: "phase2EncryptionAlgorithmSet",
        Phase1IntegrityAlgorithms: "phase1IntegrityAlgorithmSet",
        Phase2IntegrityAlgorithms: "phase2IntegrityAlgorithmSet",
        Phase1DHGroupNumbers: "phase1DHGroupNumberSet",
        Phase2DHGroupNumbers: "phase2DHGroupNumberSet",
        IkeVersions: "ikeVersionSet",
        StartupAction: "startupAction",
        LogOptions: "logOptions",
        EnableTunnelLifecycleControl: "enableTunnelLifecycleControl",
        Phase1AdditionalKeyExchanges: "phase1AdditionalKeyExchangeSet",
        Phase2AdditionalKeyExchanges: "phase2AdditionalKeyExchangeSet",
      },
    ),
  ),
);

export type TunnelOption = typeof TunnelOption.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Status: optionalKey(ApplicationStatusEnum),
        StatusTimeStamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        StatusSince: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ResumeAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Details: optionalKey(
          awsXmlList(Schema_Array(ApplicationStatusDetail), "item"),
        ),
      }).annotate({ identifier: "ApplicationStatus" }),
      {
        Status: "status",
        StatusTimeStamp: "statusTimeStamp",
        StatusSince: "statusSince",
        ResumeAt: "resumeAt",
        Details: "detailSet",
      },
    ),
  ),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const BaselinePerformanceFactorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Cpu: optionalKey(CpuPerformanceFactorRequest),
        }).annotate({ identifier: "BaselinePerformanceFactorsRequest" }),
      ),
    ),
  );

export type BaselinePerformanceFactorsRequest =
  typeof BaselinePerformanceFactorsRequest.Type;

export const FleetSpotMaintenanceStrategies = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          CapacityRebalance: optionalKey(FleetSpotCapacityRebalance),
        }).annotate({ identifier: "FleetSpotMaintenanceStrategies" }),
        {
          CapacityRebalance: "capacityRebalance",
        },
      ),
    ),
);

export type FleetSpotMaintenanceStrategies =
  typeof FleetSpotMaintenanceStrategies.Type;

export const SpotMaintenanceStrategies = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityRebalance: optionalKey(SpotCapacityRebalance),
      }).annotate({ identifier: "SpotMaintenanceStrategies" }),
      {
        CapacityRebalance: "capacityRebalance",
      },
    ),
  ),
);

export type SpotMaintenanceStrategies = typeof SpotMaintenanceStrategies.Type;

export const LoadBalancersConfig = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClassicLoadBalancersConfig: optionalKey(ClassicLoadBalancersConfig),
        TargetGroupsConfig: optionalKey(TargetGroupsConfig),
      }).annotate({ identifier: "LoadBalancersConfig" }),
      {
        ClassicLoadBalancersConfig: "classicLoadBalancersConfig",
        TargetGroupsConfig: "targetGroupsConfig",
      },
    ),
  ),
);

export type LoadBalancersConfig = typeof LoadBalancersConfig.Type;

export const InstanceNetworkInterfaceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AssociatePublicIpAddress: optionalKey(Schema_Boolean),
          DeleteOnTermination: optionalKey(Schema_Boolean),
          Description: optionalKey(Schema_String),
          DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Groups: optionalKey(
            awsXmlList(Schema_Array(Schema_String), "SecurityGroupId"),
          ),
          Ipv6AddressCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv6Addresses: optionalKey(
            awsXmlList(Schema_Array(InstanceIpv6Address), "item"),
          ),
          NetworkInterfaceId: optionalKey(Schema_String),
          PrivateIpAddress: optionalKey(Schema_String),
          PrivateIpAddresses: optionalKey(
            awsXmlList(Schema_Array(PrivateIpAddressSpecification), "item"),
          ),
          SecondaryPrivateIpAddressCount: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          SubnetId: optionalKey(Schema_String),
          AssociateCarrierIpAddress: optionalKey(Schema_Boolean),
          InterfaceType: optionalKey(Schema_String),
          NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv4Prefixes: optionalKey(
            awsXmlList(Schema_Array(Ipv4PrefixSpecificationRequest), "item"),
          ),
          Ipv4PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          Ipv6Prefixes: optionalKey(
            awsXmlList(Schema_Array(Ipv6PrefixSpecificationRequest), "item"),
          ),
          Ipv6PrefixCount: optionalKey(Schema_Number.check(Schema_isFinite())),
          PrimaryIpv6: optionalKey(Schema_Boolean),
          EnaSrdSpecification: optionalKey(EnaSrdSpecificationRequest),
          ConnectionTrackingSpecification: optionalKey(
            ConnectionTrackingSpecificationRequest,
          ),
          EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "InstanceNetworkInterfaceSpecification" }),
        {
          AssociatePublicIpAddress: "associatePublicIpAddress",
          DeleteOnTermination: "deleteOnTermination",
          Description: "description",
          DeviceIndex: "deviceIndex",
          Groups: "SecurityGroupId",
          Ipv6AddressCount: "ipv6AddressCount",
          Ipv6Addresses: "ipv6AddressesSet",
          NetworkInterfaceId: "networkInterfaceId",
          PrivateIpAddress: "privateIpAddress",
          PrivateIpAddresses: "privateIpAddressesSet",
          SecondaryPrivateIpAddressCount: "secondaryPrivateIpAddressCount",
          SubnetId: "subnetId",
          Ipv4Prefixes: "Ipv4Prefix",
          Ipv6Prefixes: "Ipv6Prefix",
        },
      ),
    ),
  );

export type InstanceNetworkInterfaceSpecification =
  typeof InstanceNetworkInterfaceSpecification.Type;

export const VerifiedAccessLogS3Destination = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enabled: optionalKey(Schema_Boolean),
          DeliveryStatus: optionalKey(VerifiedAccessLogDeliveryStatus),
          BucketName: optionalKey(Schema_String),
          Prefix: optionalKey(Schema_String),
          BucketOwner: optionalKey(Schema_String),
        }).annotate({ identifier: "VerifiedAccessLogS3Destination" }),
        {
          Enabled: "enabled",
          DeliveryStatus: "deliveryStatus",
          BucketName: "bucketName",
          Prefix: "prefix",
          BucketOwner: "bucketOwner",
        },
      ),
    ),
);

export type VerifiedAccessLogS3Destination =
  typeof VerifiedAccessLogS3Destination.Type;

export const VerifiedAccessLogCloudWatchLogsDestination =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enabled: optionalKey(Schema_Boolean),
          DeliveryStatus: optionalKey(VerifiedAccessLogDeliveryStatus),
          LogGroup: optionalKey(Schema_String),
        }).annotate({
          identifier: "VerifiedAccessLogCloudWatchLogsDestination",
        }),
        {
          Enabled: "enabled",
          DeliveryStatus: "deliveryStatus",
          LogGroup: "logGroup",
        },
      ),
    ),
  );

export type VerifiedAccessLogCloudWatchLogsDestination =
  typeof VerifiedAccessLogCloudWatchLogsDestination.Type;

export const VerifiedAccessLogKinesisDataFirehoseDestination =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Enabled: optionalKey(Schema_Boolean),
          DeliveryStatus: optionalKey(VerifiedAccessLogDeliveryStatus),
          DeliveryStream: optionalKey(Schema_String),
        }).annotate({
          identifier: "VerifiedAccessLogKinesisDataFirehoseDestination",
        }),
        {
          Enabled: "enabled",
          DeliveryStatus: "deliveryStatus",
          DeliveryStream: "deliveryStream",
        },
      ),
    ),
  );

export type VerifiedAccessLogKinesisDataFirehoseDestination =
  typeof VerifiedAccessLogKinesisDataFirehoseDestination.Type;

export const BaselinePerformanceFactors = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Cpu: optionalKey(CpuPerformanceFactor),
      }).annotate({ identifier: "BaselinePerformanceFactors" }),
      {
        Cpu: "cpu",
      },
    ),
  ),
);

export type BaselinePerformanceFactors = typeof BaselinePerformanceFactors.Type;

export const InstanceNetworkInterfaceAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AttachTime: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          AttachmentId: optionalKey(Schema_String),
          DeleteOnTermination: optionalKey(Schema_Boolean),
          DeviceIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          Status: optionalKey(AttachmentStatus),
          NetworkCardIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
          EnaSrdSpecification: optionalKey(
            InstanceAttachmentEnaSrdSpecification,
          ),
          EnaQueueCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        }).annotate({ identifier: "InstanceNetworkInterfaceAttachment" }),
        {
          AttachTime: "attachTime",
          AttachmentId: "attachmentId",
          DeleteOnTermination: "deleteOnTermination",
          DeviceIndex: "deviceIndex",
          Status: "status",
          NetworkCardIndex: "networkCardIndex",
          EnaSrdSpecification: "enaSrdSpecification",
          EnaQueueCount: "enaQueueCount",
        },
      ),
    ),
  );

export type InstanceNetworkInterfaceAttachment =
  typeof InstanceNetworkInterfaceAttachment.Type;

export const ImportInstanceTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Description: optionalKey(Schema_String),
        InstanceId: optionalKey(Schema_String),
        Platform: optionalKey(PlatformValues),
        Volumes: optionalKey(
          awsXmlList(Schema_Array(ImportInstanceVolumeDetailItem), "item"),
        ),
      }).annotate({ identifier: "ImportInstanceTaskDetails" }),
      {
        Description: "description",
        InstanceId: "instanceId",
        Platform: "platform",
        Volumes: "volumes",
      },
    ),
  ),
);

export type ImportInstanceTaskDetails = typeof ImportInstanceTaskDetails.Type;

export const AccessScopePath = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Source: optionalKey(PathStatement),
        Destination: optionalKey(PathStatement),
        ThroughResources: optionalKey(
          awsXmlList(Schema_Array(ThroughResourcesStatement), "item"),
        ),
      }).annotate({ identifier: "AccessScopePath" }),
      {
        Source: "source",
        Destination: "destination",
        ThroughResources: "throughResourceSet",
      },
    ),
  ),
);

export type AccessScopePath = typeof AccessScopePath.Type;

export const BlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Ebs: optionalKey(EbsBlockDevice),
        NoDevice: optionalKey(Schema_String),
        DeviceName: optionalKey(Schema_String),
        VirtualName: optionalKey(Schema_String),
      }).annotate({ identifier: "BlockDeviceMapping" }),
      {
        Ebs: "ebs",
        NoDevice: "noDevice",
        DeviceName: "deviceName",
        VirtualName: "virtualName",
      },
    ),
  ),
);

export type BlockDeviceMapping = typeof BlockDeviceMapping.Type;

export const InstanceBlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DeviceName: optionalKey(Schema_String),
        Ebs: optionalKey(EbsInstanceBlockDevice),
      }).annotate({ identifier: "InstanceBlockDeviceMapping" }),
      {
        DeviceName: "deviceName",
        Ebs: "ebs",
      },
    ),
  ),
);

export type InstanceBlockDeviceMapping = typeof InstanceBlockDeviceMapping.Type;

export const LaunchTemplateBlockDeviceMapping =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          DeviceName: optionalKey(Schema_String),
          VirtualName: optionalKey(Schema_String),
          Ebs: optionalKey(LaunchTemplateEbsBlockDevice),
          NoDevice: optionalKey(Schema_String),
        }).annotate({ identifier: "LaunchTemplateBlockDeviceMapping" }),
        {
          DeviceName: "deviceName",
          VirtualName: "virtualName",
          Ebs: "ebs",
          NoDevice: "noDevice",
        },
      ),
    ),
  );

export type LaunchTemplateBlockDeviceMapping =
  typeof LaunchTemplateBlockDeviceMapping.Type;

export const BlockDeviceMappingResponse = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        DeviceName: optionalKey(Schema_String),
        VirtualName: optionalKey(Schema_String),
        Ebs: optionalKey(EbsBlockDeviceResponse),
        NoDevice: optionalKey(Schema_String),
      }).annotate({ identifier: "BlockDeviceMappingResponse" }),
      {
        DeviceName: "deviceName",
        VirtualName: "virtualName",
        Ebs: "ebs",
        NoDevice: "noDevice",
      },
    ),
  ),
);

export type BlockDeviceMappingResponse = typeof BlockDeviceMappingResponse.Type;

export const ReservedInstancesModification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          ClientToken: optionalKey(Schema_String),
          CreateDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          EffectiveDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ModificationResults: optionalKey(
            awsXmlList(
              Schema_Array(ReservedInstancesModificationResult),
              "item",
            ),
          ),
          ReservedInstancesIds: optionalKey(
            awsXmlList(Schema_Array(ReservedInstancesId), "item"),
          ),
          ReservedInstancesModificationId: optionalKey(Schema_String),
          Status: optionalKey(Schema_String),
          StatusMessage: optionalKey(Schema_String),
          UpdateDate: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "ReservedInstancesModification" }),
        {
          ClientToken: "clientToken",
          CreateDate: "createDate",
          EffectiveDate: "effectiveDate",
          ModificationResults: "modificationResultSet",
          ReservedInstancesIds: "reservedInstancesSet",
          ReservedInstancesModificationId: "reservedInstancesModificationId",
          Status: "status",
          StatusMessage: "statusMessage",
          UpdateDate: "updateDate",
        },
      ),
    ),
);

export type ReservedInstancesModification =
  typeof ReservedInstancesModification.Type;

export const VpcPeeringConnection = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AccepterVpcInfo: optionalKey(VpcPeeringConnectionVpcInfo),
        ExpirationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        RequesterVpcInfo: optionalKey(VpcPeeringConnectionVpcInfo),
        Status: optionalKey(VpcPeeringConnectionStateReason),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcPeeringConnectionId: optionalKey(Schema_String),
        MultipathResilienceStatus: optionalKey(MultipathResilienceStatus),
      }).annotate({ identifier: "VpcPeeringConnection" }),
      {
        AccepterVpcInfo: "accepterVpcInfo",
        ExpirationTime: "expirationTime",
        RequesterVpcInfo: "requesterVpcInfo",
        Status: "status",
        Tags: "tagSet",
        VpcPeeringConnectionId: "vpcPeeringConnectionId",
        MultipathResilienceStatus: "multipathResilienceStatus",
      },
    ),
  ),
);

export type VpcPeeringConnection = typeof VpcPeeringConnection.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZoneId: optionalKey(Schema_String),
        EnableLniAtDeviceIndex: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MapCustomerOwnedIpOnLaunch: optionalKey(Schema_Boolean),
        CustomerOwnedIpv4Pool: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        AssignIpv6AddressOnCreation: optionalKey(Schema_Boolean),
        Ipv6CidrBlockAssociationSet: optionalKey(
          awsXmlList(Schema_Array(SubnetIpv6CidrBlockAssociation), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SubnetArn: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        EnableDns64: optionalKey(Schema_Boolean),
        Ipv6Native: optionalKey(Schema_Boolean),
        PrivateDnsNameOptionsOnLaunch: optionalKey(
          PrivateDnsNameOptionsOnLaunch,
        ),
        BlockPublicAccessStates: optionalKey(BlockPublicAccessStates),
        Type: optionalKey(Schema_String),
        NetworkFirewallConnectivityType: optionalKey(
          NetworkFirewallConnectivityType,
        ),
        SubnetId: optionalKey(Schema_String),
        State: optionalKey(SubnetState),
        VpcId: optionalKey(Schema_String),
        CidrBlock: optionalKey(Schema_String),
        AvailableIpAddressCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        AvailabilityZone: optionalKey(Schema_String),
        DefaultForAz: optionalKey(Schema_Boolean),
        MapPublicIpOnLaunch: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "Subnet" }),
      {
        AvailabilityZoneId: "availabilityZoneId",
        EnableLniAtDeviceIndex: "enableLniAtDeviceIndex",
        MapCustomerOwnedIpOnLaunch: "mapCustomerOwnedIpOnLaunch",
        CustomerOwnedIpv4Pool: "customerOwnedIpv4Pool",
        OwnerId: "ownerId",
        AssignIpv6AddressOnCreation: "assignIpv6AddressOnCreation",
        Ipv6CidrBlockAssociationSet: "ipv6CidrBlockAssociationSet",
        Tags: "tagSet",
        SubnetArn: "subnetArn",
        OutpostArn: "outpostArn",
        EnableDns64: "enableDns64",
        Ipv6Native: "ipv6Native",
        PrivateDnsNameOptionsOnLaunch: "privateDnsNameOptionsOnLaunch",
        BlockPublicAccessStates: "blockPublicAccessStates",
        Type: "type",
        NetworkFirewallConnectivityType: "networkFirewallConnectivityType",
        SubnetId: "subnetId",
        State: "state",
        VpcId: "vpcId",
        CidrBlock: "cidrBlock",
        AvailableIpAddressCount: "availableIpAddressCount",
        AvailabilityZone: "availabilityZone",
        DefaultForAz: "defaultForAz",
        MapPublicIpOnLaunch: "mapPublicIpOnLaunch",
      },
    ),
  ),
);

export type Subnet = typeof Subnet.Type;

export const RouteTable = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Associations: optionalKey(
          awsXmlList(Schema_Array(RouteTableAssociation), "item"),
        ),
        PropagatingVgws: optionalKey(
          awsXmlList(Schema_Array(PropagatingVgw), "item"),
        ),
        RouteTableId: optionalKey(Schema_String),
        Routes: optionalKey(awsXmlList(Schema_Array(Route), "item")),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
      }).annotate({ identifier: "RouteTable" }),
      {
        Associations: "associationSet",
        PropagatingVgws: "propagatingVgwSet",
        RouteTableId: "routeTableId",
        Routes: "routeSet",
        Tags: "tagSet",
        VpcId: "vpcId",
        OwnerId: "ownerId",
      },
    ),
  ),
);

export type RouteTable = typeof RouteTable.Type;

export const VpcEncryptionControl = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VpcId: optionalKey(Schema_String),
        VpcEncryptionControlId: optionalKey(Schema_String),
        Mode: optionalKey(VpcEncryptionControlMode),
        State: optionalKey(VpcEncryptionControlState),
        StateMessage: optionalKey(Schema_String),
        ResourceExclusions: optionalKey(VpcEncryptionControlExclusions),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "VpcEncryptionControl" }),
      {
        VpcId: "vpcId",
        VpcEncryptionControlId: "vpcEncryptionControlId",
        Mode: "mode",
        State: "state",
        StateMessage: "stateMessage",
        ResourceExclusions: "resourceExclusions",
        Tags: "tagSet",
      },
    ),
  ),
);

export type VpcEncryptionControl = typeof VpcEncryptionControl.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Association: optionalKey(NetworkInterfaceAssociation),
        Attachment: optionalKey(NetworkInterfaceAttachment),
        AvailabilityZone: optionalKey(Schema_String),
        ConnectionTrackingConfiguration: optionalKey(
          ConnectionTrackingConfiguration,
        ),
        Description: optionalKey(Schema_String),
        Groups: optionalKey(awsXmlList(Schema_Array(GroupIdentifier), "item")),
        InterfaceType: optionalKey(NetworkInterfaceType),
        Ipv6Addresses: optionalKey(
          awsXmlList(Schema_Array(NetworkInterfaceIpv6Address), "item"),
        ),
        MacAddress: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        PrivateDnsName: optionalKey(Schema_String),
        PublicDnsName: optionalKey(Schema_String),
        PublicIpDnsNameOptions: optionalKey(PublicIpDnsNameOptions),
        PrivateIpAddress: optionalKey(Schema_String),
        PrivateIpAddresses: optionalKey(
          awsXmlList(Schema_Array(NetworkInterfacePrivateIpAddress), "item"),
        ),
        Ipv4Prefixes: optionalKey(
          awsXmlList(Schema_Array(Ipv4PrefixSpecification), "item"),
        ),
        Ipv6Prefixes: optionalKey(
          awsXmlList(Schema_Array(Ipv6PrefixSpecification), "item"),
        ),
        RequesterId: optionalKey(Schema_String),
        RequesterManaged: optionalKey(Schema_Boolean),
        SourceDestCheck: optionalKey(Schema_Boolean),
        Status: optionalKey(NetworkInterfaceStatus),
        SubnetId: optionalKey(Schema_String),
        TagSet: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VpcId: optionalKey(Schema_String),
        DenyAllIgwTraffic: optionalKey(Schema_Boolean),
        Ipv6Native: optionalKey(Schema_Boolean),
        Ipv6Address: optionalKey(Schema_String),
        Operator: optionalKey(OperatorResponse),
        AssociatedSubnets: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "NetworkInterface" }),
      {
        Association: "association",
        Attachment: "attachment",
        AvailabilityZone: "availabilityZone",
        ConnectionTrackingConfiguration: "connectionTrackingConfiguration",
        Description: "description",
        Groups: "groupSet",
        InterfaceType: "interfaceType",
        Ipv6Addresses: "ipv6AddressesSet",
        MacAddress: "macAddress",
        NetworkInterfaceId: "networkInterfaceId",
        OutpostArn: "outpostArn",
        OwnerId: "ownerId",
        PrivateDnsName: "privateDnsName",
        PublicDnsName: "publicDnsName",
        PublicIpDnsNameOptions: "publicIpDnsNameOptions",
        PrivateIpAddress: "privateIpAddress",
        PrivateIpAddresses: "privateIpAddressesSet",
        Ipv4Prefixes: "ipv4PrefixSet",
        Ipv6Prefixes: "ipv6PrefixSet",
        RequesterId: "requesterId",
        RequesterManaged: "requesterManaged",
        SourceDestCheck: "sourceDestCheck",
        Status: "status",
        SubnetId: "subnetId",
        TagSet: "tagSet",
        VpcId: "vpcId",
        DenyAllIgwTraffic: "denyAllIgwTraffic",
        Ipv6Native: "ipv6Native",
        Ipv6Address: "ipv6Address",
        Operator: "operator",
        AssociatedSubnets: "associatedSubnetSet",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const TransitGateway = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayId: optionalKey(Schema_String),
        TransitGatewayArn: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayState),
        OwnerId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Options: optionalKey(TransitGatewayOptions),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TransitGateway" }),
      {
        TransitGatewayId: "transitGatewayId",
        TransitGatewayArn: "transitGatewayArn",
        State: "state",
        OwnerId: "ownerId",
        Description: "description",
        CreationTime: "creationTime",
        Options: "options",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TransitGateway = typeof TransitGateway.Type;

export const TransitGatewayConnectPeer = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        TransitGatewayAttachmentId: optionalKey(Schema_String),
        TransitGatewayConnectPeerId: optionalKey(Schema_String),
        State: optionalKey(TransitGatewayConnectPeerState),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ConnectPeerConfiguration: optionalKey(
          TransitGatewayConnectPeerConfiguration,
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "TransitGatewayConnectPeer" }),
      {
        TransitGatewayAttachmentId: "transitGatewayAttachmentId",
        TransitGatewayConnectPeerId: "transitGatewayConnectPeerId",
        State: "state",
        CreationTime: "creationTime",
        ConnectPeerConfiguration: "connectPeerConfiguration",
        Tags: "tagSet",
      },
    ),
  ),
);

export type TransitGatewayConnectPeer = typeof TransitGatewayConnectPeer.Type;

export const ClientVpnEndpoint = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ClientVpnEndpointId: optionalKey(Schema_String),
        Description: optionalKey(Schema_String),
        Status: optionalKey(ClientVpnEndpointStatus),
        CreationTime: optionalKey(Schema_String),
        DeletionTime: optionalKey(Schema_String),
        DnsName: optionalKey(Schema_String),
        ClientCidrBlock: optionalKey(Schema_String),
        DnsServers: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SplitTunnel: optionalKey(Schema_Boolean),
        VpnProtocol: optionalKey(VpnProtocol),
        TransportProtocol: optionalKey(TransportProtocol),
        VpnPort: optionalKey(Schema_Number.check(Schema_isFinite())),
        AssociatedTargetNetworks: optionalKey(
          awsXmlList(Schema_Array(AssociatedTargetNetwork), "item"),
        ),
        ServerCertificateArn: optionalKey(Schema_String),
        AuthenticationOptions: optionalKey(
          awsXmlList(Schema_Array(ClientVpnAuthentication), "item"),
        ),
        ConnectionLogOptions: optionalKey(ConnectionLogResponseOptions),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        SecurityGroupIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        VpcId: optionalKey(Schema_String),
        SelfServicePortalUrl: optionalKey(Schema_String),
        ClientConnectOptions: optionalKey(ClientConnectResponseOptions),
        SessionTimeoutHours: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        ClientLoginBannerOptions: optionalKey(ClientLoginBannerResponseOptions),
        ClientRouteEnforcementOptions: optionalKey(
          ClientRouteEnforcementResponseOptions,
        ),
        DisconnectOnSessionTimeout: optionalKey(Schema_Boolean),
        EndpointIpAddressType: optionalKey(EndpointIpAddressType),
        TrafficIpAddressType: optionalKey(TrafficIpAddressType),
        TransitGatewayConfiguration: optionalKey(
          TransitGatewayConfigurationDescribeEndpointStructure,
        ),
        DevicePostureOptions: optionalKey(DevicePostureResponseOptions),
      }).annotate({ identifier: "ClientVpnEndpoint" }),
      {
        ClientVpnEndpointId: "clientVpnEndpointId",
        Description: "description",
        Status: "status",
        CreationTime: "creationTime",
        DeletionTime: "deletionTime",
        DnsName: "dnsName",
        ClientCidrBlock: "clientCidrBlock",
        DnsServers: "dnsServer",
        SplitTunnel: "splitTunnel",
        VpnProtocol: "vpnProtocol",
        TransportProtocol: "transportProtocol",
        VpnPort: "vpnPort",
        AssociatedTargetNetworks: "associatedTargetNetwork",
        ServerCertificateArn: "serverCertificateArn",
        AuthenticationOptions: "authenticationOptions",
        ConnectionLogOptions: "connectionLogOptions",
        Tags: "tagSet",
        SecurityGroupIds: "securityGroupIdSet",
        VpcId: "vpcId",
        SelfServicePortalUrl: "selfServicePortalUrl",
        ClientConnectOptions: "clientConnectOptions",
        SessionTimeoutHours: "sessionTimeoutHours",
        ClientLoginBannerOptions: "clientLoginBannerOptions",
        ClientRouteEnforcementOptions: "clientRouteEnforcementOptions",
        DisconnectOnSessionTimeout: "disconnectOnSessionTimeout",
        EndpointIpAddressType: "endpointIpAddressType",
        TrafficIpAddressType: "trafficIpAddressType",
        TransitGatewayConfiguration: "transitGatewayConfiguration",
        DevicePostureOptions: "devicePostureOptions",
      },
    ),
  ),
);

export type ClientVpnEndpoint = typeof ClientVpnEndpoint.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        Operator: optionalKey(OperatorResponse),
        Events: optionalKey(
          awsXmlList(Schema_Array(InstanceStatusEvent), "item"),
        ),
        InstanceId: optionalKey(Schema_String),
        InstanceState: optionalKey(InstanceState),
        InstanceStatus: optionalKey(InstanceStatusSummary),
        SystemStatus: optionalKey(InstanceStatusSummary),
        AttachedEbsStatus: optionalKey(EbsStatusSummary),
        ApplicationStatus: optionalKey(ApplicationStatusSummary),
        PerformanceStatus: optionalKey(PerformanceStatusSummary),
      }).annotate({ identifier: "InstanceStatus" }),
      {
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        OutpostArn: "outpostArn",
        Operator: "operator",
        Events: "eventsSet",
        InstanceId: "instanceId",
        InstanceState: "instanceState",
        InstanceStatus: "instanceStatus",
        SystemStatus: "systemStatus",
        AttachedEbsStatus: "attachedEbsStatus",
        ApplicationStatus: "applicationStatus",
        PerformanceStatus: "performanceStatus",
      },
    ),
  ),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const InstanceTypeInfo = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceType: optionalKey(InstanceType),
        CurrentGeneration: optionalKey(Schema_Boolean),
        FreeTierEligible: optionalKey(Schema_Boolean),
        SupportedUsageClasses: optionalKey(
          awsXmlList(Schema_Array(UsageClassType), "item"),
        ),
        SupportedRootDeviceTypes: optionalKey(
          awsXmlList(Schema_Array(RootDeviceType), "item"),
        ),
        SupportedVirtualizationTypes: optionalKey(
          awsXmlList(Schema_Array(VirtualizationType), "item"),
        ),
        BareMetal: optionalKey(Schema_Boolean),
        Hypervisor: optionalKey(InstanceTypeHypervisor),
        ProcessorInfo: optionalKey(ProcessorInfo),
        VCpuInfo: optionalKey(VCpuInfo),
        MemoryInfo: optionalKey(MemoryInfo),
        InstanceStorageSupported: optionalKey(Schema_Boolean),
        InstanceStorageInfo: optionalKey(InstanceStorageInfo),
        EbsInfo: optionalKey(EbsInfo),
        NetworkInfo: optionalKey(NetworkInfo),
        GpuInfo: optionalKey(GpuInfo),
        FpgaInfo: optionalKey(FpgaInfo),
        PlacementGroupInfo: optionalKey(PlacementGroupInfo),
        InferenceAcceleratorInfo: optionalKey(InferenceAcceleratorInfo),
        HibernationSupported: optionalKey(Schema_Boolean),
        BurstablePerformanceSupported: optionalKey(Schema_Boolean),
        DedicatedHostsSupported: optionalKey(Schema_Boolean),
        AutoRecoverySupported: optionalKey(Schema_Boolean),
        SupportedBootModes: optionalKey(
          awsXmlList(Schema_Array(BootModeType), "item"),
        ),
        NitroEnclavesSupport: optionalKey(NitroEnclavesSupport),
        NitroTpmSupport: optionalKey(NitroTpmSupport),
        NitroTpmInfo: optionalKey(NitroTpmInfo),
        MediaAcceleratorInfo: optionalKey(MediaAcceleratorInfo),
        NeuronInfo: optionalKey(NeuronInfo),
        PhcSupport: optionalKey(PhcSupport),
        RebootMigrationSupport: optionalKey(RebootMigrationSupport),
        SupportedInRegion: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "InstanceTypeInfo" }),
      {
        InstanceType: "instanceType",
        CurrentGeneration: "currentGeneration",
        FreeTierEligible: "freeTierEligible",
        SupportedUsageClasses: "supportedUsageClasses",
        SupportedRootDeviceTypes: "supportedRootDeviceTypes",
        SupportedVirtualizationTypes: "supportedVirtualizationTypes",
        BareMetal: "bareMetal",
        Hypervisor: "hypervisor",
        ProcessorInfo: "processorInfo",
        VCpuInfo: "vCpuInfo",
        MemoryInfo: "memoryInfo",
        InstanceStorageSupported: "instanceStorageSupported",
        InstanceStorageInfo: "instanceStorageInfo",
        EbsInfo: "ebsInfo",
        NetworkInfo: "networkInfo",
        GpuInfo: "gpuInfo",
        FpgaInfo: "fpgaInfo",
        PlacementGroupInfo: "placementGroupInfo",
        InferenceAcceleratorInfo: "inferenceAcceleratorInfo",
        HibernationSupported: "hibernationSupported",
        BurstablePerformanceSupported: "burstablePerformanceSupported",
        DedicatedHostsSupported: "dedicatedHostsSupported",
        AutoRecoverySupported: "autoRecoverySupported",
        SupportedBootModes: "supportedBootModes",
        NitroEnclavesSupport: "nitroEnclavesSupport",
        NitroTpmSupport: "nitroTpmSupport",
        NitroTpmInfo: "nitroTpmInfo",
        MediaAcceleratorInfo: "mediaAcceleratorInfo",
        NeuronInfo: "neuronInfo",
        PhcSupport: "phcSupport",
        RebootMigrationSupport: "rebootMigrationSupport",
        SupportedInRegion: "supportedInRegion",
      },
    ),
  ),
);

export type InstanceTypeInfo = typeof InstanceTypeInfo.Type;

export const PathComponent = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        SequenceNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        AclRule: optionalKey(AnalysisAclRule),
        AttachedTo: optionalKey(AnalysisComponent),
        Component: optionalKey(AnalysisComponent),
        DestinationVpc: optionalKey(AnalysisComponent),
        OutboundHeader: optionalKey(AnalysisPacketHeader),
        InboundHeader: optionalKey(AnalysisPacketHeader),
        RouteTableRoute: optionalKey(AnalysisRouteTableRoute),
        SecurityGroupRule: optionalKey(AnalysisSecurityGroupRule),
        SourceVpc: optionalKey(AnalysisComponent),
        Subnet: optionalKey(AnalysisComponent),
        Vpc: optionalKey(AnalysisComponent),
        AdditionalDetails: optionalKey(
          awsXmlList(Schema_Array(AdditionalDetail), "item"),
        ),
        TransitGateway: optionalKey(AnalysisComponent),
        TransitGatewayRouteTableRoute: optionalKey(
          TransitGatewayRouteTableRoute,
        ),
        TransitGatewayPolicyTableEntry: optionalKey(
          AnalysisTransitGatewayPolicyTableEntry,
        ),
        Explanations: optionalKey(
          awsXmlList(Schema_Array(Explanation), "item"),
        ),
        ElasticLoadBalancerListener: optionalKey(AnalysisComponent),
        FirewallStatelessRule: optionalKey(FirewallStatelessRule),
        FirewallStatefulRule: optionalKey(FirewallStatefulRule),
        ServiceName: optionalKey(Schema_String),
      }).annotate({ identifier: "PathComponent" }),
      {
        SequenceNumber: "sequenceNumber",
        AclRule: "aclRule",
        AttachedTo: "attachedTo",
        Component: "component",
        DestinationVpc: "destinationVpc",
        OutboundHeader: "outboundHeader",
        InboundHeader: "inboundHeader",
        RouteTableRoute: "routeTableRoute",
        SecurityGroupRule: "securityGroupRule",
        SourceVpc: "sourceVpc",
        Subnet: "subnet",
        Vpc: "vpc",
        AdditionalDetails: "additionalDetailSet",
        TransitGateway: "transitGateway",
        TransitGatewayRouteTableRoute: "transitGatewayRouteTableRoute",
        TransitGatewayPolicyTableEntry: "transitGatewayPolicyTableEntry",
        Explanations: "explanationSet",
        ElasticLoadBalancerListener: "elasticLoadBalancerListener",
        FirewallStatelessRule: "firewallStatelessRule",
        FirewallStatefulRule: "firewallStatefulRule",
        ServiceName: "serviceName",
      },
    ),
  ),
);

export type PathComponent = typeof PathComponent.Type;

export const FlexCostAllocationPolicyDescription =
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
          NetworkResourceType: optionalKey(
            FlexCostAllocationNetworkResourceType,
          ),
          NatFcaPolicyDocument: optionalKey(
            NatFlexCostAllocationPolicyDocument,
          ),
          InstanceFcaPolicyDocument: optionalKey(
            InstanceFlexCostAllocationPolicyDocument,
          ),
          PcxFcaPolicyDocument: optionalKey(
            PcxFlexCostAllocationPolicyDocument,
          ),
          ShowBackEnabled: optionalKey(Schema_Boolean),
          OwnerAccount: optionalKey(Schema_String),
          Description: optionalKey(Schema_String),
          LatestVersion: optionalKey(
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
          PolicyCreatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          UpdatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          ManagedBy: optionalKey(ManagedBy),
          Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        }).annotate({ identifier: "FlexCostAllocationPolicyDescription" }),
        {
          FcaPolicyId: "fcaPolicyId",
          FcaPolicyArn: "fcaPolicyArn",
          NetworkResourceType: "networkResourceType",
          NatFcaPolicyDocument: "natFcaPolicyDocument",
          InstanceFcaPolicyDocument: "instanceFcaPolicyDocument",
          PcxFcaPolicyDocument: "pcxFcaPolicyDocument",
          ShowBackEnabled: "showBackEnabled",
          OwnerAccount: "ownerAccount",
          Description: "description",
          LatestVersion: "latestVersion",
          VersionExpectedEffectiveAt: "versionExpectedEffectiveAt",
          PolicyCreatedAt: "policyCreatedAt",
          UpdatedAt: "updatedAt",
          ManagedBy: "managedBy",
          Tags: "tags",
        },
      ),
    ),
  );

export type FlexCostAllocationPolicyDescription =
  typeof FlexCostAllocationPolicyDescription.Type;

export const FlexCostAllocationPolicyVersion = /* @__PURE__ */ initializeSchema(
  () =>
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
          NetworkResourceType: optionalKey(
            FlexCostAllocationNetworkResourceType,
          ),
          NatFcaPolicyDocument: optionalKey(
            NatFlexCostAllocationPolicyDocument,
          ),
          InstanceFcaPolicyDocument: optionalKey(
            InstanceFlexCostAllocationPolicyDocument,
          ),
          PcxFcaPolicyDocument: optionalKey(
            PcxFlexCostAllocationPolicyDocument,
          ),
          ShowBackEnabled: optionalKey(Schema_Boolean),
          Description: optionalKey(Schema_String),
          ExpectedEffectiveAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
          CreatedAt: optionalKey(
            Schema_String.annotate({ format: "date-time" }),
          ),
        }).annotate({ identifier: "FlexCostAllocationPolicyVersion" }),
        {
          FcaPolicyId: "fcaPolicyId",
          Version: "version",
          NetworkResourceType: "networkResourceType",
          NatFcaPolicyDocument: "natFcaPolicyDocument",
          InstanceFcaPolicyDocument: "instanceFcaPolicyDocument",
          PcxFcaPolicyDocument: "pcxFcaPolicyDocument",
          ShowBackEnabled: "showBackEnabled",
          Description: "description",
          ExpectedEffectiveAt: "expectedEffectiveAt",
          CreatedAt: "createdAt",
        },
      ),
    ),
);

export type FlexCostAllocationPolicyVersion =
  typeof FlexCostAllocationPolicyVersion.Type;

export const VolumeStatusItem = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Actions: optionalKey(
          awsXmlList(Schema_Array(VolumeStatusAction), "item"),
        ),
        AvailabilityZone: optionalKey(Schema_String),
        OutpostArn: optionalKey(Schema_String),
        Events: optionalKey(
          awsXmlList(Schema_Array(VolumeStatusEvent), "item"),
        ),
        VolumeId: optionalKey(Schema_String),
        VolumeStatus: optionalKey(VolumeStatusInfo),
        AttachmentStatuses: optionalKey(
          awsXmlList(Schema_Array(VolumeStatusAttachmentStatus), "item"),
        ),
        InitializationStatusDetails: optionalKey(InitializationStatusDetails),
        AvailabilityZoneId: optionalKey(Schema_String),
        Operator: optionalKey(OperatorResponse),
        MultiAvailabilityZoneStatusDetails: optionalKey(
          MultiAvailabilityZoneStatusDetails,
        ),
      }).annotate({ identifier: "VolumeStatusItem" }),
      {
        Actions: "actionsSet",
        AvailabilityZone: "availabilityZone",
        OutpostArn: "outpostArn",
        Events: "eventsSet",
        VolumeId: "volumeId",
        VolumeStatus: "volumeStatus",
        AttachmentStatuses: "attachmentStatuses",
        InitializationStatusDetails: "initializationStatusDetails",
        AvailabilityZoneId: "availabilityZoneId",
        Operator: "operator",
        MultiAvailabilityZoneStatusDetails:
          "multiAvailabilityZoneStatusDetails",
      },
    ),
  ),
);

export type VolumeStatusItem = typeof VolumeStatusItem.Type;

export const VpnConnectionOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        EnableAcceleration: optionalKey(Schema_Boolean),
        StaticRoutesOnly: optionalKey(Schema_Boolean),
        LocalIpv4NetworkCidr: optionalKey(Schema_String),
        RemoteIpv4NetworkCidr: optionalKey(Schema_String),
        LocalIpv6NetworkCidr: optionalKey(Schema_String),
        RemoteIpv6NetworkCidr: optionalKey(Schema_String),
        OutsideIpAddressType: optionalKey(Schema_String),
        TransportTransitGatewayAttachmentId: optionalKey(Schema_String),
        TunnelInsideIpVersion: optionalKey(TunnelInsideIpVersion),
        TunnelOptions: optionalKey(
          awsXmlList(Schema_Array(TunnelOption), "item"),
        ),
        TunnelBandwidth: optionalKey(VpnTunnelBandwidth),
      }).annotate({ identifier: "VpnConnectionOptions" }),
      {
        EnableAcceleration: "enableAcceleration",
        StaticRoutesOnly: "staticRoutesOnly",
        LocalIpv4NetworkCidr: "localIpv4NetworkCidr",
        RemoteIpv4NetworkCidr: "remoteIpv4NetworkCidr",
        LocalIpv6NetworkCidr: "localIpv6NetworkCidr",
        RemoteIpv6NetworkCidr: "remoteIpv6NetworkCidr",
        OutsideIpAddressType: "outsideIpAddressType",
        TransportTransitGatewayAttachmentId:
          "transportTransitGatewayAttachmentId",
        TunnelInsideIpVersion: "tunnelInsideIpVersion",
        TunnelOptions: "tunnelOptionSet",
        TunnelBandwidth: "tunnelBandwidth",
      },
    ),
  ),
);

export type VpnConnectionOptions = typeof VpnConnectionOptions.Type;

export const InstanceApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        ApplicationStatus: optionalKey(ApplicationStatus),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "InstanceApplicationStatus" }),
      {
        InstanceId: "instanceId",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        ApplicationStatus: "applicationStatus",
        Tags: "tagSet",
      },
    ),
  ),
);

export type InstanceApplicationStatus = typeof InstanceApplicationStatus.Type;

export const InstanceRequirementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VCpuCount: VCpuCountRangeRequest,
          MemoryMiB: MemoryMiBRequest,
          CpuManufacturers: optionalKey(
            awsXmlList(Schema_Array(CpuManufacturer), "item"),
          ),
          MemoryGiBPerVCpu: optionalKey(MemoryGiBPerVCpuRequest),
          ExcludedInstanceTypes: optionalKey(
            awsXmlList(
              Schema_Array(
                Schema_String.check(
                  isMinLength(1),
                  isMaxCodePoints(30),
                  schemaPattern_8,
                ),
              ).check(isMinLength(0), isMaxLength(400)),
              "item",
            ),
          ),
          InstanceGenerations: optionalKey(
            awsXmlList(Schema_Array(InstanceGeneration), "item"),
          ),
          SpotMaxPricePercentageOverLowestPrice: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          OnDemandMaxPricePercentageOverLowestPrice: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          BareMetal: optionalKey(BareMetal),
          BurstablePerformance: optionalKey(BurstablePerformance),
          RequireHibernateSupport: optionalKey(Schema_Boolean),
          NetworkInterfaceCount: optionalKey(NetworkInterfaceCountRequest),
          LocalStorage: optionalKey(LocalStorage),
          LocalStorageTypes: optionalKey(
            awsXmlList(Schema_Array(LocalStorageType), "item"),
          ),
          TotalLocalStorageGB: optionalKey(TotalLocalStorageGBRequest),
          BaselineEbsBandwidthMbps: optionalKey(
            BaselineEbsBandwidthMbpsRequest,
          ),
          AcceleratorTypes: optionalKey(
            awsXmlList(Schema_Array(AcceleratorType), "item"),
          ),
          AcceleratorCount: optionalKey(AcceleratorCountRequest),
          AcceleratorManufacturers: optionalKey(
            awsXmlList(Schema_Array(AcceleratorManufacturer), "item"),
          ),
          AcceleratorNames: optionalKey(
            awsXmlList(Schema_Array(AcceleratorName), "item"),
          ),
          AcceleratorTotalMemoryMiB: optionalKey(
            AcceleratorTotalMemoryMiBRequest,
          ),
          NetworkBandwidthGbps: optionalKey(NetworkBandwidthGbpsRequest),
          AllowedInstanceTypes: optionalKey(
            awsXmlList(
              Schema_Array(
                Schema_String.check(
                  isMinLength(1),
                  isMaxCodePoints(30),
                  schemaPattern_8,
                ),
              ).check(isMinLength(0), isMaxLength(400)),
              "item",
            ),
          ),
          MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: optionalKey(
            Schema_Number.check(Schema_isFinite()),
          ),
          BaselinePerformanceFactors: optionalKey(
            BaselinePerformanceFactorsRequest,
          ),
          RequireEncryptionInTransit: optionalKey(Schema_Boolean),
        }).annotate({ identifier: "InstanceRequirementsRequest" }),
        {
          CpuManufacturers: "CpuManufacturer",
          ExcludedInstanceTypes: "ExcludedInstanceType",
          InstanceGenerations: "InstanceGeneration",
          LocalStorageTypes: "LocalStorageType",
          AcceleratorTypes: "AcceleratorType",
          AcceleratorManufacturers: "AcceleratorManufacturer",
          AcceleratorNames: "AcceleratorName",
          AllowedInstanceTypes: "AllowedInstanceType",
        },
      ),
    ),
);

export type InstanceRequirementsRequest =
  typeof InstanceRequirementsRequest.Type;

export const SpotOptions = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationStrategy: optionalKey(SpotAllocationStrategy),
        MaintenanceStrategies: optionalKey(FleetSpotMaintenanceStrategies),
        InstanceInterruptionBehavior: optionalKey(
          SpotInstanceInterruptionBehavior,
        ),
        InstancePoolsToUseCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        SingleInstanceType: optionalKey(Schema_Boolean),
        SingleAvailabilityZone: optionalKey(Schema_Boolean),
        MinTargetCapacity: optionalKey(Schema_Number.check(Schema_isFinite())),
        MaxTotalPrice: optionalKey(Schema_String),
      }).annotate({ identifier: "SpotOptions" }),
      {
        AllocationStrategy: "allocationStrategy",
        MaintenanceStrategies: "maintenanceStrategies",
        InstanceInterruptionBehavior: "instanceInterruptionBehavior",
        InstancePoolsToUseCount: "instancePoolsToUseCount",
        SingleInstanceType: "singleInstanceType",
        SingleAvailabilityZone: "singleAvailabilityZone",
        MinTargetCapacity: "minTargetCapacity",
        MaxTotalPrice: "maxTotalPrice",
      },
    ),
  ),
);

export type SpotOptions = typeof SpotOptions.Type;

export const VerifiedAccessLogs = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        S3: optionalKey(VerifiedAccessLogS3Destination),
        CloudWatchLogs: optionalKey(VerifiedAccessLogCloudWatchLogsDestination),
        KinesisDataFirehose: optionalKey(
          VerifiedAccessLogKinesisDataFirehoseDestination,
        ),
        LogVersion: optionalKey(Schema_String),
        IncludeTrustContext: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "VerifiedAccessLogs" }),
      {
        S3: "s3",
        CloudWatchLogs: "cloudWatchLogs",
        KinesisDataFirehose: "kinesisDataFirehose",
        LogVersion: "logVersion",
        IncludeTrustContext: "includeTrustContext",
      },
    ),
  ),
);

export type VerifiedAccessLogs = typeof VerifiedAccessLogs.Type;

export const InstanceRequirements = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        VCpuCount: optionalKey(VCpuCountRange),
        MemoryMiB: optionalKey(MemoryMiB),
        CpuManufacturers: optionalKey(
          awsXmlList(Schema_Array(CpuManufacturer), "item"),
        ),
        MemoryGiBPerVCpu: optionalKey(MemoryGiBPerVCpu),
        ExcludedInstanceTypes: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(
                isMinLength(1),
                isMaxCodePoints(30),
                schemaPattern_8,
              ),
            ).check(isMinLength(0), isMaxLength(400)),
            "item",
          ),
        ),
        InstanceGenerations: optionalKey(
          awsXmlList(Schema_Array(InstanceGeneration), "item"),
        ),
        SpotMaxPricePercentageOverLowestPrice: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        OnDemandMaxPricePercentageOverLowestPrice: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        BareMetal: optionalKey(BareMetal),
        BurstablePerformance: optionalKey(BurstablePerformance),
        RequireHibernateSupport: optionalKey(Schema_Boolean),
        NetworkInterfaceCount: optionalKey(NetworkInterfaceCount),
        LocalStorage: optionalKey(LocalStorage),
        LocalStorageTypes: optionalKey(
          awsXmlList(Schema_Array(LocalStorageType), "item"),
        ),
        TotalLocalStorageGB: optionalKey(TotalLocalStorageGB),
        BaselineEbsBandwidthMbps: optionalKey(BaselineEbsBandwidthMbps),
        AcceleratorTypes: optionalKey(
          awsXmlList(Schema_Array(AcceleratorType), "item"),
        ),
        AcceleratorCount: optionalKey(AcceleratorCount),
        AcceleratorManufacturers: optionalKey(
          awsXmlList(Schema_Array(AcceleratorManufacturer), "item"),
        ),
        AcceleratorNames: optionalKey(
          awsXmlList(Schema_Array(AcceleratorName), "item"),
        ),
        AcceleratorTotalMemoryMiB: optionalKey(AcceleratorTotalMemoryMiB),
        NetworkBandwidthGbps: optionalKey(NetworkBandwidthGbps),
        AllowedInstanceTypes: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(
                isMinLength(1),
                isMaxCodePoints(30),
                schemaPattern_8,
              ),
            ).check(isMinLength(0), isMaxLength(400)),
            "item",
          ),
        ),
        MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        BaselinePerformanceFactors: optionalKey(BaselinePerformanceFactors),
        RequireEncryptionInTransit: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "InstanceRequirements" }),
      {
        VCpuCount: "vCpuCount",
        MemoryMiB: "memoryMiB",
        CpuManufacturers: "cpuManufacturerSet",
        MemoryGiBPerVCpu: "memoryGiBPerVCpu",
        ExcludedInstanceTypes: "excludedInstanceTypeSet",
        InstanceGenerations: "instanceGenerationSet",
        SpotMaxPricePercentageOverLowestPrice:
          "spotMaxPricePercentageOverLowestPrice",
        OnDemandMaxPricePercentageOverLowestPrice:
          "onDemandMaxPricePercentageOverLowestPrice",
        BareMetal: "bareMetal",
        BurstablePerformance: "burstablePerformance",
        RequireHibernateSupport: "requireHibernateSupport",
        NetworkInterfaceCount: "networkInterfaceCount",
        LocalStorage: "localStorage",
        LocalStorageTypes: "localStorageTypeSet",
        TotalLocalStorageGB: "totalLocalStorageGB",
        BaselineEbsBandwidthMbps: "baselineEbsBandwidthMbps",
        AcceleratorTypes: "acceleratorTypeSet",
        AcceleratorCount: "acceleratorCount",
        AcceleratorManufacturers: "acceleratorManufacturerSet",
        AcceleratorNames: "acceleratorNameSet",
        AcceleratorTotalMemoryMiB: "acceleratorTotalMemoryMiB",
        NetworkBandwidthGbps: "networkBandwidthGbps",
        AllowedInstanceTypes: "allowedInstanceTypeSet",
        MaxSpotPriceAsPercentageOfOptimalOnDemandPrice:
          "maxSpotPriceAsPercentageOfOptimalOnDemandPrice",
        BaselinePerformanceFactors: "baselinePerformanceFactors",
        RequireEncryptionInTransit: "requireEncryptionInTransit",
      },
    ),
  ),
);

export type InstanceRequirements = typeof InstanceRequirements.Type;

export const InstanceNetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Association: optionalKey(InstanceNetworkInterfaceAssociation),
        Attachment: optionalKey(InstanceNetworkInterfaceAttachment),
        Description: optionalKey(Schema_String),
        Groups: optionalKey(awsXmlList(Schema_Array(GroupIdentifier), "item")),
        Ipv6Addresses: optionalKey(
          awsXmlList(Schema_Array(InstanceIpv6Address), "item"),
        ),
        MacAddress: optionalKey(Schema_String),
        NetworkInterfaceId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        PrivateDnsName: optionalKey(Schema_String),
        PrivateIpAddress: optionalKey(Schema_String),
        PrivateIpAddresses: optionalKey(
          awsXmlList(Schema_Array(InstancePrivateIpAddress), "item"),
        ),
        SourceDestCheck: optionalKey(Schema_Boolean),
        Status: optionalKey(NetworkInterfaceStatus),
        SubnetId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        InterfaceType: optionalKey(Schema_String),
        Ipv4Prefixes: optionalKey(
          awsXmlList(Schema_Array(InstanceIpv4Prefix), "item"),
        ),
        Ipv6Prefixes: optionalKey(
          awsXmlList(Schema_Array(InstanceIpv6Prefix), "item"),
        ),
        ConnectionTrackingConfiguration: optionalKey(
          ConnectionTrackingSpecificationResponse,
        ),
        Operator: optionalKey(OperatorResponse),
      }).annotate({ identifier: "InstanceNetworkInterface" }),
      {
        Association: "association",
        Attachment: "attachment",
        Description: "description",
        Groups: "groupSet",
        Ipv6Addresses: "ipv6AddressesSet",
        MacAddress: "macAddress",
        NetworkInterfaceId: "networkInterfaceId",
        OwnerId: "ownerId",
        PrivateDnsName: "privateDnsName",
        PrivateIpAddress: "privateIpAddress",
        PrivateIpAddresses: "privateIpAddressesSet",
        SourceDestCheck: "sourceDestCheck",
        Status: "status",
        SubnetId: "subnetId",
        VpcId: "vpcId",
        InterfaceType: "interfaceType",
        Ipv4Prefixes: "ipv4PrefixSet",
        Ipv6Prefixes: "ipv6PrefixSet",
        ConnectionTrackingConfiguration: "connectionTrackingConfiguration",
        Operator: "operator",
      },
    ),
  ),
);

export type InstanceNetworkInterface = typeof InstanceNetworkInterface.Type;

export const ConversionTask = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ConversionTaskId: optionalKey(Schema_String),
        ExpirationTime: optionalKey(Schema_String),
        ImportInstance: optionalKey(ImportInstanceTaskDetails),
        ImportVolume: optionalKey(ImportVolumeTaskDetails),
        State: optionalKey(ConversionTaskState),
        StatusMessage: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "ConversionTask" }),
      {
        ConversionTaskId: "conversionTaskId",
        ExpirationTime: "expirationTime",
        ImportInstance: "importInstance",
        ImportVolume: "importVolume",
        State: "state",
        StatusMessage: "statusMessage",
        Tags: "tagSet",
      },
    ),
  ),
);

export type ConversionTask = typeof ConversionTask.Type;

export const NetworkInsightsAccessScopeContent =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          NetworkInsightsAccessScopeId: optionalKey(Schema_String),
          MatchPaths: optionalKey(
            awsXmlList(Schema_Array(AccessScopePath), "item"),
          ),
          ExcludePaths: optionalKey(
            awsXmlList(Schema_Array(AccessScopePath), "item"),
          ),
        }).annotate({ identifier: "NetworkInsightsAccessScopeContent" }),
        {
          NetworkInsightsAccessScopeId: "networkInsightsAccessScopeId",
          MatchPaths: "matchPathSet",
          ExcludePaths: "excludePathSet",
        },
      ),
    ),
  );

export type NetworkInsightsAccessScopeContent =
  typeof NetworkInsightsAccessScopeContent.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        PlatformDetails: optionalKey(Schema_String),
        UsageOperation: optionalKey(Schema_String),
        BlockDeviceMappings: optionalKey(
          awsXmlList(Schema_Array(BlockDeviceMapping), "item"),
        ),
        Description: optionalKey(Schema_String),
        EnaSupport: optionalKey(Schema_Boolean),
        Hypervisor: optionalKey(HypervisorType),
        ImageOwnerAlias: optionalKey(Schema_String),
        Name: optionalKey(Schema_String),
        RootDeviceName: optionalKey(Schema_String),
        RootDeviceType: optionalKey(DeviceType),
        SriovNetSupport: optionalKey(Schema_String),
        StateReason: optionalKey(StateReason),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VirtualizationType: optionalKey(VirtualizationType),
        BootMode: optionalKey(BootModeValues),
        TpmSupport: optionalKey(TpmSupportValues),
        DeprecationTime: optionalKey(Schema_String),
        ImdsSupport: optionalKey(ImdsSupportValues),
        SourceInstanceId: optionalKey(Schema_String),
        DeregistrationProtection: optionalKey(Schema_String),
        LastLaunchedTime: optionalKey(Schema_String),
        ImageAllowed: optionalKey(Schema_Boolean),
        SourceImageId: optionalKey(Schema_String),
        SourceImageRegion: optionalKey(Schema_String),
        FreeTierEligible: optionalKey(Schema_Boolean),
        PublicSsmParameterName: optionalKey(Schema_String),
        ImageWatermarks: optionalKey(
          awsXmlList(Schema_Array(ImageWatermark), "item"),
        ),
        ScanResults: optionalKey(ScanResults),
        InstanceTypeSpecification: optionalKey(InstanceTypeSpecification),
        OwnerOrganizationPaths: optionalKey(
          awsXmlList(Schema_Array(OwnerOrganizationPath), "item"),
        ),
        ImageId: optionalKey(Schema_String),
        ImageLocation: optionalKey(Schema_String),
        State: optionalKey(ImageState),
        OwnerId: optionalKey(Schema_String),
        CreationDate: optionalKey(Schema_String),
        Public: optionalKey(Schema_Boolean),
        ProductCodes: optionalKey(
          awsXmlList(Schema_Array(ProductCode), "item"),
        ),
        Architecture: optionalKey(ArchitectureValues),
        ImageType: optionalKey(ImageTypeValues),
        KernelId: optionalKey(Schema_String),
        RamdiskId: optionalKey(Schema_String),
        Platform: optionalKey(PlatformValues),
      }).annotate({ identifier: "Image" }),
      {
        PlatformDetails: "platformDetails",
        UsageOperation: "usageOperation",
        BlockDeviceMappings: "blockDeviceMapping",
        Description: "description",
        EnaSupport: "enaSupport",
        Hypervisor: "hypervisor",
        ImageOwnerAlias: "imageOwnerAlias",
        Name: "name",
        RootDeviceName: "rootDeviceName",
        RootDeviceType: "rootDeviceType",
        SriovNetSupport: "sriovNetSupport",
        StateReason: "stateReason",
        Tags: "tagSet",
        VirtualizationType: "virtualizationType",
        BootMode: "bootMode",
        TpmSupport: "tpmSupport",
        DeprecationTime: "deprecationTime",
        ImdsSupport: "imdsSupport",
        SourceInstanceId: "sourceInstanceId",
        DeregistrationProtection: "deregistrationProtection",
        LastLaunchedTime: "lastLaunchedTime",
        ImageAllowed: "imageAllowed",
        SourceImageId: "sourceImageId",
        SourceImageRegion: "sourceImageRegion",
        FreeTierEligible: "freeTierEligible",
        PublicSsmParameterName: "publicSsmParameterName",
        ImageWatermarks: "imageWatermarkSet",
        ScanResults: "scanResults",
        InstanceTypeSpecification: "instanceTypeSpecification",
        OwnerOrganizationPaths: "ownerOrganizationPathSet",
        ImageId: "imageId",
        ImageLocation: "imageLocation",
        State: "imageState",
        OwnerId: "imageOwnerId",
        CreationDate: "creationDate",
        Public: "isPublic",
        ProductCodes: "productCodes",
        Architecture: "architecture",
        ImageType: "imageType",
        KernelId: "kernelId",
        RamdiskId: "ramdiskId",
        Platform: "platform",
      },
    ),
  ),
);

export type Image = typeof Image.Type;

export const LaunchSpecification = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        UserData: optionalKey(Schema_String.annotate({ format: "password" })),
        AddressingType: optionalKey(Schema_String),
        BlockDeviceMappings: optionalKey(
          awsXmlList(Schema_Array(BlockDeviceMapping), "item"),
        ),
        EbsOptimized: optionalKey(Schema_Boolean),
        IamInstanceProfile: optionalKey(IamInstanceProfileSpecification),
        ImageId: optionalKey(Schema_String),
        InstanceType: optionalKey(InstanceType),
        KernelId: optionalKey(Schema_String),
        KeyName: optionalKey(Schema_String),
        NetworkInterfaces: optionalKey(
          awsXmlList(
            Schema_Array(InstanceNetworkInterfaceSpecification),
            "item",
          ),
        ),
        Placement: optionalKey(SpotPlacement),
        RamdiskId: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        SecurityGroups: optionalKey(
          awsXmlList(Schema_Array(GroupIdentifier), "item"),
        ),
        Monitoring: optionalKey(RunInstancesMonitoringEnabled),
      }).annotate({ identifier: "LaunchSpecification" }),
      {
        UserData: "userData",
        AddressingType: "addressingType",
        BlockDeviceMappings: "blockDeviceMapping",
        EbsOptimized: "ebsOptimized",
        IamInstanceProfile: "iamInstanceProfile",
        ImageId: "imageId",
        InstanceType: "instanceType",
        KernelId: "kernelId",
        KeyName: "keyName",
        NetworkInterfaces: "networkInterfaceSet",
        Placement: "placement",
        RamdiskId: "ramdiskId",
        SubnetId: "subnetId",
        SecurityGroups: "groupSet",
        Monitoring: "monitoring",
      },
    ),
  ),
);

export type LaunchSpecification = typeof LaunchSpecification.Type;

export const Vpc = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(Schema_String),
        InstanceTenancy: optionalKey(Tenancy),
        Ipv6CidrBlockAssociationSet: optionalKey(
          awsXmlList(Schema_Array(VpcIpv6CidrBlockAssociation), "item"),
        ),
        CidrBlockAssociationSet: optionalKey(
          awsXmlList(Schema_Array(VpcCidrBlockAssociation), "item"),
        ),
        IsDefault: optionalKey(Schema_Boolean),
        EncryptionControl: optionalKey(VpcEncryptionControl),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        BlockPublicAccessStates: optionalKey(BlockPublicAccessStates),
        NetworkFirewallAssociations: optionalKey(
          awsXmlList(Schema_Array(NetworkFirewallAssociation), "item"),
        ),
        VpcId: optionalKey(Schema_String),
        State: optionalKey(VpcState),
        CidrBlock: optionalKey(Schema_String),
        DhcpOptionsId: optionalKey(Schema_String),
      }).annotate({ identifier: "Vpc" }),
      {
        OwnerId: "ownerId",
        InstanceTenancy: "instanceTenancy",
        Ipv6CidrBlockAssociationSet: "ipv6CidrBlockAssociationSet",
        CidrBlockAssociationSet: "cidrBlockAssociationSet",
        IsDefault: "isDefault",
        EncryptionControl: "encryptionControl",
        Tags: "tagSet",
        BlockPublicAccessStates: "blockPublicAccessStates",
        NetworkFirewallAssociations: "networkFirewallAssociationSet",
        VpcId: "vpcId",
        State: "state",
        CidrBlock: "cidrBlock",
        DhcpOptionsId: "dhcpOptionsId",
      },
    ),
  ),
);

export type Vpc = typeof Vpc.Type;

export const NetworkInsightsAnalysis = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkInsightsAnalysisId: optionalKey(Schema_String),
        NetworkInsightsAnalysisArn: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
        ),
        NetworkInsightsPathId: optionalKey(Schema_String),
        AdditionalAccounts: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        FilterInArns: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
            ),
            "item",
          ),
        ),
        FilterOutArns: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(1283)),
            ),
            "item",
          ),
        ),
        StartDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Status: optionalKey(AnalysisStatus),
        StatusMessage: optionalKey(Schema_String),
        WarningMessage: optionalKey(Schema_String),
        NetworkPathFound: optionalKey(Schema_Boolean),
        ForwardPathComponents: optionalKey(
          awsXmlList(Schema_Array(PathComponent), "item"),
        ),
        ReturnPathComponents: optionalKey(
          awsXmlList(Schema_Array(PathComponent), "item"),
        ),
        Explanations: optionalKey(
          awsXmlList(Schema_Array(Explanation), "item"),
        ),
        AlternatePathHints: optionalKey(
          awsXmlList(Schema_Array(AlternatePathHint), "item"),
        ),
        SuggestedAccounts: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "NetworkInsightsAnalysis" }),
      {
        NetworkInsightsAnalysisId: "networkInsightsAnalysisId",
        NetworkInsightsAnalysisArn: "networkInsightsAnalysisArn",
        NetworkInsightsPathId: "networkInsightsPathId",
        AdditionalAccounts: "additionalAccountSet",
        FilterInArns: "filterInArnSet",
        FilterOutArns: "filterOutArnSet",
        StartDate: "startDate",
        Status: "status",
        StatusMessage: "statusMessage",
        WarningMessage: "warningMessage",
        NetworkPathFound: "networkPathFound",
        ForwardPathComponents: "forwardPathComponentSet",
        ReturnPathComponents: "returnPathComponentSet",
        Explanations: "explanationSet",
        AlternatePathHints: "alternatePathHintSet",
        SuggestedAccounts: "suggestedAccountSet",
        Tags: "tagSet",
      },
    ),
  ),
);

export type NetworkInsightsAnalysis = typeof NetworkInsightsAnalysis.Type;

export const AccessScopeAnalysisFinding = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        NetworkInsightsAccessScopeAnalysisId: optionalKey(Schema_String),
        NetworkInsightsAccessScopeId: optionalKey(Schema_String),
        FindingId: optionalKey(Schema_String),
        FindingComponents: optionalKey(
          awsXmlList(Schema_Array(PathComponent), "item"),
        ),
      }).annotate({ identifier: "AccessScopeAnalysisFinding" }),
      {
        NetworkInsightsAccessScopeAnalysisId:
          "networkInsightsAccessScopeAnalysisId",
        NetworkInsightsAccessScopeId: "networkInsightsAccessScopeId",
        FindingId: "findingId",
        FindingComponents: "findingComponentSet",
      },
    ),
  ),
);

export type AccessScopeAnalysisFinding = typeof AccessScopeAnalysisFinding.Type;

export const VpnConnection = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Category: optionalKey(Schema_String),
        TransitGatewayId: optionalKey(Schema_String),
        VpnConcentratorId: optionalKey(Schema_String),
        CoreNetworkArn: optionalKey(Schema_String),
        CoreNetworkAttachmentArn: optionalKey(Schema_String),
        GatewayAssociationState: optionalKey(GatewayAssociationState),
        Options: optionalKey(VpnConnectionOptions),
        Routes: optionalKey(awsXmlList(Schema_Array(VpnStaticRoute), "item")),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VgwTelemetry: optionalKey(
          awsXmlList(Schema_Array(VgwTelemetry), "item"),
        ),
        PreSharedKeyArn: optionalKey(Schema_String),
        VpnConnectionId: optionalKey(Schema_String),
        State: optionalKey(VpnState),
        CustomerGatewayConfiguration: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        Type: optionalKey(GatewayType),
        CustomerGatewayId: optionalKey(Schema_String),
        VpnGatewayId: optionalKey(Schema_String),
      }).annotate({ identifier: "VpnConnection" }),
      {
        Category: "category",
        TransitGatewayId: "transitGatewayId",
        VpnConcentratorId: "vpnConcentratorId",
        CoreNetworkArn: "coreNetworkArn",
        CoreNetworkAttachmentArn: "coreNetworkAttachmentArn",
        GatewayAssociationState: "gatewayAssociationState",
        Options: "options",
        Routes: "routes",
        Tags: "tagSet",
        VgwTelemetry: "vgwTelemetry",
        PreSharedKeyArn: "preSharedKeyArn",
        VpnConnectionId: "vpnConnectionId",
        State: "state",
        CustomerGatewayConfiguration: "customerGatewayConfiguration",
        Type: "type",
        CustomerGatewayId: "customerGatewayId",
        VpnGatewayId: "vpnGatewayId",
      },
    ),
  ),
);

export type VpnConnection = typeof VpnConnection.Type;

export const ApplicationStatusesResponseType = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          Instances: optionalKey(
            awsXmlList(Schema_Array(InstanceApplicationStatus), "item"),
          ),
        }).annotate({ identifier: "ApplicationStatusesResponseType" }),
        {
          Instances: "instanceSet",
        },
      ),
    ),
);

export type ApplicationStatusesResponseType =
  typeof ApplicationStatusesResponseType.Type;

export const CapacityReservationFleet = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        CapacityReservationFleetId: optionalKey(Schema_String),
        CapacityReservationFleetArn: optionalKey(Schema_String),
        State: optionalKey(CapacityReservationFleetState),
        TotalTargetCapacity: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        TotalFulfilledCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Tenancy: optionalKey(FleetCapacityReservationTenancy),
        EndDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        InstanceMatchCriteria: optionalKey(FleetInstanceMatchCriteria),
        AllocationStrategy: optionalKey(Schema_String),
        InstanceTypeSpecifications: optionalKey(
          awsXmlList(Schema_Array(FleetCapacityReservation), "item"),
        ),
        InstanceRequirements: optionalKey(InstanceRequirementsRequest),
        AvailabilityZone: optionalKey(Schema_String),
        AvailabilityZoneId: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "CapacityReservationFleet" }),
      {
        CapacityReservationFleetId: "capacityReservationFleetId",
        CapacityReservationFleetArn: "capacityReservationFleetArn",
        State: "state",
        TotalTargetCapacity: "totalTargetCapacity",
        TotalFulfilledCapacity: "totalFulfilledCapacity",
        Tenancy: "tenancy",
        EndDate: "endDate",
        CreateTime: "createTime",
        InstanceMatchCriteria: "instanceMatchCriteria",
        AllocationStrategy: "allocationStrategy",
        InstanceTypeSpecifications: "instanceTypeSpecificationSet",
        InstanceRequirements: "instanceRequirements",
        AvailabilityZone: "availabilityZone",
        AvailabilityZoneId: "availabilityZoneId",
        Tags: "tagSet",
      },
    ),
  ),
);

export type CapacityReservationFleet = typeof CapacityReservationFleet.Type;

export const VerifiedAccessInstanceLoggingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          VerifiedAccessInstanceId: optionalKey(Schema_String),
          AccessLogs: optionalKey(VerifiedAccessLogs),
        }).annotate({
          identifier: "VerifiedAccessInstanceLoggingConfiguration",
        }),
        {
          VerifiedAccessInstanceId: "verifiedAccessInstanceId",
          AccessLogs: "accessLogs",
        },
      ),
    ),
  );

export type VerifiedAccessInstanceLoggingConfiguration =
  typeof VerifiedAccessInstanceLoggingConfiguration.Type;

export const ResponseLaunchTemplateData = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        KernelId: optionalKey(Schema_String),
        EbsOptimized: optionalKey(Schema_Boolean),
        IamInstanceProfile: optionalKey(
          LaunchTemplateIamInstanceProfileSpecification,
        ),
        BlockDeviceMappings: optionalKey(
          awsXmlList(Schema_Array(LaunchTemplateBlockDeviceMapping), "item"),
        ),
        NetworkInterfaces: optionalKey(
          awsXmlList(
            Schema_Array(LaunchTemplateInstanceNetworkInterfaceSpecification),
            "item",
          ),
        ),
        ImageId: optionalKey(Schema_String),
        InstanceType: optionalKey(InstanceType),
        KeyName: optionalKey(Schema_String),
        Monitoring: optionalKey(LaunchTemplatesMonitoring),
        Placement: optionalKey(LaunchTemplatePlacement),
        RamDiskId: optionalKey(Schema_String),
        DisableApiTermination: optionalKey(Schema_Boolean),
        InstanceInitiatedShutdownBehavior: optionalKey(ShutdownBehavior),
        UserData: optionalKey(Schema_String.annotate({ format: "password" })),
        TagSpecifications: optionalKey(
          awsXmlList(Schema_Array(LaunchTemplateTagSpecification), "item"),
        ),
        ElasticGpuSpecifications: optionalKey(
          awsXmlList(Schema_Array(ElasticGpuSpecificationResponse), "item"),
        ),
        ElasticInferenceAccelerators: optionalKey(
          awsXmlList(
            Schema_Array(LaunchTemplateElasticInferenceAcceleratorResponse),
            "item",
          ),
        ),
        SecurityGroupIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        SecurityGroups: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        InstanceMarketOptions: optionalKey(LaunchTemplateInstanceMarketOptions),
        CreditSpecification: optionalKey(CreditSpecification),
        CpuOptions: optionalKey(LaunchTemplateCpuOptions),
        CapacityReservationSpecification: optionalKey(
          LaunchTemplateCapacityReservationSpecificationResponse,
        ),
        LicenseSpecifications: optionalKey(
          awsXmlList(Schema_Array(LaunchTemplateLicenseConfiguration), "item"),
        ),
        HibernationOptions: optionalKey(LaunchTemplateHibernationOptions),
        MetadataOptions: optionalKey(LaunchTemplateInstanceMetadataOptions),
        EnclaveOptions: optionalKey(LaunchTemplateEnclaveOptions),
        InstanceRequirements: optionalKey(InstanceRequirements),
        PrivateDnsNameOptions: optionalKey(LaunchTemplatePrivateDnsNameOptions),
        MaintenanceOptions: optionalKey(
          LaunchTemplateInstanceMaintenanceOptions,
        ),
        DisableApiStop: optionalKey(Schema_Boolean),
        Operator: optionalKey(OperatorResponse),
        NetworkPerformanceOptions: optionalKey(
          LaunchTemplateNetworkPerformanceOptions,
        ),
        SecondaryInterfaces: optionalKey(
          awsXmlList(
            Schema_Array(LaunchTemplateInstanceSecondaryInterfaceSpecification),
            "item",
          ),
        ),
      }).annotate({ identifier: "ResponseLaunchTemplateData" }),
      {
        KernelId: "kernelId",
        EbsOptimized: "ebsOptimized",
        IamInstanceProfile: "iamInstanceProfile",
        BlockDeviceMappings: "blockDeviceMappingSet",
        NetworkInterfaces: "networkInterfaceSet",
        ImageId: "imageId",
        InstanceType: "instanceType",
        KeyName: "keyName",
        Monitoring: "monitoring",
        Placement: "placement",
        RamDiskId: "ramDiskId",
        DisableApiTermination: "disableApiTermination",
        InstanceInitiatedShutdownBehavior: "instanceInitiatedShutdownBehavior",
        UserData: "userData",
        TagSpecifications: "tagSpecificationSet",
        ElasticGpuSpecifications: "elasticGpuSpecificationSet",
        ElasticInferenceAccelerators: "elasticInferenceAcceleratorSet",
        SecurityGroupIds: "securityGroupIdSet",
        SecurityGroups: "securityGroupSet",
        InstanceMarketOptions: "instanceMarketOptions",
        CreditSpecification: "creditSpecification",
        CpuOptions: "cpuOptions",
        CapacityReservationSpecification: "capacityReservationSpecification",
        LicenseSpecifications: "licenseSet",
        HibernationOptions: "hibernationOptions",
        MetadataOptions: "metadataOptions",
        EnclaveOptions: "enclaveOptions",
        InstanceRequirements: "instanceRequirements",
        PrivateDnsNameOptions: "privateDnsNameOptions",
        MaintenanceOptions: "maintenanceOptions",
        DisableApiStop: "disableApiStop",
        Operator: "operator",
        NetworkPerformanceOptions: "networkPerformanceOptions",
        SecondaryInterfaces: "secondaryInterfaceSet",
      },
    ),
  ),
);

export type ResponseLaunchTemplateData = typeof ResponseLaunchTemplateData.Type;

export const FleetLaunchTemplateOverrides = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          InstanceType: optionalKey(InstanceType),
          MaxPrice: optionalKey(Schema_String),
          SubnetId: optionalKey(Schema_String),
          AvailabilityZone: optionalKey(Schema_String),
          WeightedCapacity: optionalKey(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
          Priority: optionalKey(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
          Placement: optionalKey(PlacementResponse),
          InstanceRequirements: optionalKey(InstanceRequirements),
          ImageId: optionalKey(Schema_String),
          BlockDeviceMappings: optionalKey(
            awsXmlList(Schema_Array(BlockDeviceMappingResponse), "item"),
          ),
          AvailabilityZoneId: optionalKey(Schema_String),
        }).annotate({ identifier: "FleetLaunchTemplateOverrides" }),
        {
          InstanceType: "instanceType",
          MaxPrice: "maxPrice",
          SubnetId: "subnetId",
          AvailabilityZone: "availabilityZone",
          WeightedCapacity: "weightedCapacity",
          Priority: "priority",
          Placement: "placement",
          InstanceRequirements: "instanceRequirements",
          ImageId: "imageId",
          BlockDeviceMappings: "blockDeviceMappingSet",
          AvailabilityZoneId: "availabilityZoneId",
        },
      ),
    ),
);

export type FleetLaunchTemplateOverrides =
  typeof FleetLaunchTemplateOverrides.Type;

export const SpotFleetLaunchSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    revealCodec(
      awsXmlStruct(
        Struct({
          AddressingType: optionalKey(Schema_String),
          BlockDeviceMappings: optionalKey(
            awsXmlList(Schema_Array(BlockDeviceMapping), "item"),
          ),
          EbsOptimized: optionalKey(Schema_Boolean),
          IamInstanceProfile: optionalKey(IamInstanceProfileSpecification),
          ImageId: optionalKey(Schema_String),
          InstanceType: optionalKey(InstanceType),
          KernelId: optionalKey(Schema_String),
          KeyName: optionalKey(Schema_String),
          Monitoring: optionalKey(SpotFleetMonitoring),
          NetworkInterfaces: optionalKey(
            awsXmlList(
              Schema_Array(InstanceNetworkInterfaceSpecification),
              "item",
            ),
          ),
          Placement: optionalKey(SpotPlacement),
          RamdiskId: optionalKey(Schema_String),
          SpotPrice: optionalKey(Schema_String),
          SubnetId: optionalKey(Schema_String),
          UserData: optionalKey(Schema_String.annotate({ format: "password" })),
          WeightedCapacity: optionalKey(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
          TagSpecifications: optionalKey(
            awsXmlList(Schema_Array(SpotFleetTagSpecification), "item"),
          ),
          InstanceRequirements: optionalKey(InstanceRequirements),
          SecurityGroups: optionalKey(
            awsXmlList(Schema_Array(GroupIdentifier), "item"),
          ),
        }).annotate({ identifier: "SpotFleetLaunchSpecification" }),
        {
          AddressingType: "addressingType",
          BlockDeviceMappings: "blockDeviceMapping",
          EbsOptimized: "ebsOptimized",
          IamInstanceProfile: "iamInstanceProfile",
          ImageId: "imageId",
          InstanceType: "instanceType",
          KernelId: "kernelId",
          KeyName: "keyName",
          Monitoring: "monitoring",
          NetworkInterfaces: "networkInterfaceSet",
          Placement: "placement",
          RamdiskId: "ramdiskId",
          SpotPrice: "spotPrice",
          SubnetId: "subnetId",
          UserData: "userData",
          WeightedCapacity: "weightedCapacity",
          TagSpecifications: "tagSpecificationSet",
          InstanceRequirements: "instanceRequirements",
          SecurityGroups: "groupSet",
        },
      ),
    ),
);

export type SpotFleetLaunchSpecification =
  typeof SpotFleetLaunchSpecification.Type;

export const LaunchTemplateOverrides = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        InstanceType: optionalKey(InstanceType),
        SpotPrice: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        WeightedCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        Priority: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        InstanceRequirements: optionalKey(InstanceRequirements),
        AvailabilityZoneId: optionalKey(Schema_String),
      }).annotate({ identifier: "LaunchTemplateOverrides" }),
      {
        InstanceType: "instanceType",
        SpotPrice: "spotPrice",
        SubnetId: "subnetId",
        AvailabilityZone: "availabilityZone",
        WeightedCapacity: "weightedCapacity",
        Priority: "priority",
        InstanceRequirements: "instanceRequirements",
        AvailabilityZoneId: "availabilityZoneId",
      },
    ),
  ),
);

export type LaunchTemplateOverrides = typeof LaunchTemplateOverrides.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        Architecture: optionalKey(ArchitectureValues),
        BlockDeviceMappings: optionalKey(
          awsXmlList(Schema_Array(InstanceBlockDeviceMapping), "item"),
        ),
        ClientToken: optionalKey(Schema_String),
        EbsOptimized: optionalKey(Schema_Boolean),
        EnaSupport: optionalKey(Schema_Boolean),
        Hypervisor: optionalKey(HypervisorType),
        IamInstanceProfile: optionalKey(IamInstanceProfile),
        InstanceLifecycle: optionalKey(InstanceLifecycleType),
        ElasticGpuAssociations: optionalKey(
          awsXmlList(Schema_Array(ElasticGpuAssociation), "item"),
        ),
        ElasticInferenceAcceleratorAssociations: optionalKey(
          awsXmlList(
            Schema_Array(ElasticInferenceAcceleratorAssociation),
            "item",
          ),
        ),
        NetworkInterfaces: optionalKey(
          awsXmlList(Schema_Array(InstanceNetworkInterface), "item"),
        ),
        OutpostArn: optionalKey(Schema_String),
        RootDeviceName: optionalKey(Schema_String),
        RootDeviceType: optionalKey(DeviceType),
        SecurityGroups: optionalKey(
          awsXmlList(Schema_Array(GroupIdentifier), "item"),
        ),
        SourceDestCheck: optionalKey(Schema_Boolean),
        SpotInstanceRequestId: optionalKey(Schema_String),
        SriovNetSupport: optionalKey(Schema_String),
        StateReason: optionalKey(StateReason),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        VirtualizationType: optionalKey(VirtualizationType),
        CpuOptions: optionalKey(CpuOptions),
        CapacityBlockId: optionalKey(Schema_String),
        CapacityReservationId: optionalKey(Schema_String),
        CapacityReservationSpecification: optionalKey(
          CapacityReservationSpecificationResponse,
        ),
        HibernationOptions: optionalKey(HibernationOptions),
        Licenses: optionalKey(
          awsXmlList(Schema_Array(LicenseConfiguration), "item"),
        ),
        MetadataOptions: optionalKey(InstanceMetadataOptionsResponse),
        EnclaveOptions: optionalKey(EnclaveOptions),
        BootMode: optionalKey(BootModeValues),
        PlatformDetails: optionalKey(Schema_String),
        UsageOperation: optionalKey(Schema_String),
        UsageOperationUpdateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        PrivateDnsNameOptions: optionalKey(PrivateDnsNameOptionsResponse),
        Ipv6Address: optionalKey(Schema_String),
        TpmSupport: optionalKey(Schema_String),
        MaintenanceOptions: optionalKey(InstanceMaintenanceOptions),
        CurrentInstanceBootMode: optionalKey(InstanceBootModeValues),
        NetworkPerformanceOptions: optionalKey(
          InstanceNetworkPerformanceOptions,
        ),
        Operator: optionalKey(OperatorResponse),
        SecondaryInterfaces: optionalKey(
          awsXmlList(Schema_Array(InstanceSecondaryInterface), "item"),
        ),
        InstanceId: optionalKey(Schema_String),
        ImageId: optionalKey(Schema_String),
        State: optionalKey(InstanceState),
        PrivateDnsName: optionalKey(Schema_String),
        PublicDnsName: optionalKey(Schema_String),
        StateTransitionReason: optionalKey(Schema_String),
        KeyName: optionalKey(Schema_String),
        AmiLaunchIndex: optionalKey(Schema_Number.check(Schema_isFinite())),
        ProductCodes: optionalKey(
          awsXmlList(Schema_Array(ProductCode), "item"),
        ),
        InstanceType: optionalKey(InstanceType),
        LaunchTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Placement: optionalKey(Placement),
        KernelId: optionalKey(Schema_String),
        RamdiskId: optionalKey(Schema_String),
        Platform: optionalKey(PlatformValues),
        Monitoring: optionalKey(Monitoring),
        SubnetId: optionalKey(Schema_String),
        VpcId: optionalKey(Schema_String),
        PrivateIpAddress: optionalKey(Schema_String),
        PublicIpAddress: optionalKey(Schema_String),
      }).annotate({ identifier: "Instance" }),
      {
        Architecture: "architecture",
        BlockDeviceMappings: "blockDeviceMapping",
        ClientToken: "clientToken",
        EbsOptimized: "ebsOptimized",
        EnaSupport: "enaSupport",
        Hypervisor: "hypervisor",
        IamInstanceProfile: "iamInstanceProfile",
        InstanceLifecycle: "instanceLifecycle",
        ElasticGpuAssociations: "elasticGpuAssociationSet",
        ElasticInferenceAcceleratorAssociations:
          "elasticInferenceAcceleratorAssociationSet",
        NetworkInterfaces: "networkInterfaceSet",
        OutpostArn: "outpostArn",
        RootDeviceName: "rootDeviceName",
        RootDeviceType: "rootDeviceType",
        SecurityGroups: "groupSet",
        SourceDestCheck: "sourceDestCheck",
        SpotInstanceRequestId: "spotInstanceRequestId",
        SriovNetSupport: "sriovNetSupport",
        StateReason: "stateReason",
        Tags: "tagSet",
        VirtualizationType: "virtualizationType",
        CpuOptions: "cpuOptions",
        CapacityBlockId: "capacityBlockId",
        CapacityReservationId: "capacityReservationId",
        CapacityReservationSpecification: "capacityReservationSpecification",
        HibernationOptions: "hibernationOptions",
        Licenses: "licenseSet",
        MetadataOptions: "metadataOptions",
        EnclaveOptions: "enclaveOptions",
        BootMode: "bootMode",
        PlatformDetails: "platformDetails",
        UsageOperation: "usageOperation",
        UsageOperationUpdateTime: "usageOperationUpdateTime",
        PrivateDnsNameOptions: "privateDnsNameOptions",
        Ipv6Address: "ipv6Address",
        TpmSupport: "tpmSupport",
        MaintenanceOptions: "maintenanceOptions",
        CurrentInstanceBootMode: "currentInstanceBootMode",
        NetworkPerformanceOptions: "networkPerformanceOptions",
        Operator: "operator",
        SecondaryInterfaces: "secondaryInterfaceSet",
        InstanceId: "instanceId",
        ImageId: "imageId",
        State: "instanceState",
        PrivateDnsName: "privateDnsName",
        PublicDnsName: "dnsName",
        StateTransitionReason: "reason",
        KeyName: "keyName",
        AmiLaunchIndex: "amiLaunchIndex",
        ProductCodes: "productCodes",
        InstanceType: "instanceType",
        LaunchTime: "launchTime",
        Placement: "placement",
        KernelId: "kernelId",
        RamdiskId: "ramdiskId",
        Platform: "platform",
        Monitoring: "monitoring",
        SubnetId: "subnetId",
        VpcId: "vpcId",
        PrivateIpAddress: "privateIpAddress",
        PublicIpAddress: "ipAddress",
      },
    ),
  ),
);

export type Instance = typeof Instance.Type;

export const SpotInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ActualBlockHourlyPrice: optionalKey(Schema_String),
        AvailabilityZoneGroup: optionalKey(Schema_String),
        BlockDurationMinutes: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Fault: optionalKey(SpotInstanceStateFault),
        InstanceId: optionalKey(Schema_String),
        LaunchGroup: optionalKey(Schema_String),
        LaunchSpecification: optionalKey(LaunchSpecification),
        LaunchedAvailabilityZone: optionalKey(Schema_String),
        LaunchedAvailabilityZoneId: optionalKey(Schema_String),
        ProductDescription: optionalKey(RIProductDescription),
        SpotInstanceRequestId: optionalKey(Schema_String),
        SpotPrice: optionalKey(Schema_String),
        State: optionalKey(SpotInstanceState),
        Status: optionalKey(SpotInstanceStatus),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Type: optionalKey(SpotInstanceType),
        ValidFrom: optionalKey(Schema_String.annotate({ format: "date-time" })),
        ValidUntil: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        InstanceInterruptionBehavior: optionalKey(InstanceInterruptionBehavior),
      }).annotate({ identifier: "SpotInstanceRequest" }),
      {
        ActualBlockHourlyPrice: "actualBlockHourlyPrice",
        AvailabilityZoneGroup: "availabilityZoneGroup",
        BlockDurationMinutes: "blockDurationMinutes",
        CreateTime: "createTime",
        Fault: "fault",
        InstanceId: "instanceId",
        LaunchGroup: "launchGroup",
        LaunchSpecification: "launchSpecification",
        LaunchedAvailabilityZone: "launchedAvailabilityZone",
        LaunchedAvailabilityZoneId: "launchedAvailabilityZoneId",
        ProductDescription: "productDescription",
        SpotInstanceRequestId: "spotInstanceRequestId",
        SpotPrice: "spotPrice",
        State: "state",
        Status: "status",
        Tags: "tagSet",
        Type: "type",
        ValidFrom: "validFrom",
        ValidUntil: "validUntil",
        InstanceInterruptionBehavior: "instanceInterruptionBehavior",
      },
    ),
  ),
);

export type SpotInstanceRequest = typeof SpotInstanceRequest.Type;

export const LaunchTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateId: optionalKey(Schema_String),
        LaunchTemplateName: optionalKey(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
        VersionNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
        VersionDescription: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        CreatedBy: optionalKey(Schema_String),
        DefaultVersion: optionalKey(Schema_Boolean),
        LaunchTemplateData: optionalKey(ResponseLaunchTemplateData),
        Operator: optionalKey(OperatorResponse),
      }).annotate({ identifier: "LaunchTemplateVersion" }),
      {
        LaunchTemplateId: "launchTemplateId",
        LaunchTemplateName: "launchTemplateName",
        VersionNumber: "versionNumber",
        VersionDescription: "versionDescription",
        CreateTime: "createTime",
        CreatedBy: "createdBy",
        DefaultVersion: "defaultVersion",
        LaunchTemplateData: "launchTemplateData",
        Operator: "operator",
      },
    ),
  ),
);

export type LaunchTemplateVersion = typeof LaunchTemplateVersion.Type;

export const LaunchTemplateAndOverridesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    revealCodec(
      awsXmlStruct(
        Struct({
          LaunchTemplateSpecification: optionalKey(
            FleetLaunchTemplateSpecification,
          ),
          Overrides: optionalKey(FleetLaunchTemplateOverrides),
        }).annotate({ identifier: "LaunchTemplateAndOverridesResponse" }),
        {
          LaunchTemplateSpecification: "launchTemplateSpecification",
          Overrides: "overrides",
        },
      ),
    ),
  );

export type LaunchTemplateAndOverridesResponse =
  typeof LaunchTemplateAndOverridesResponse.Type;

export const FleetLaunchTemplateConfig = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateSpecification: optionalKey(
          FleetLaunchTemplateSpecification,
        ),
        Overrides: optionalKey(
          awsXmlList(Schema_Array(FleetLaunchTemplateOverrides), "item"),
        ),
      }).annotate({ identifier: "FleetLaunchTemplateConfig" }),
      {
        LaunchTemplateSpecification: "launchTemplateSpecification",
        Overrides: "overrides",
      },
    ),
  ),
);

export type FleetLaunchTemplateConfig = typeof FleetLaunchTemplateConfig.Type;

export const LaunchTemplateConfig = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateSpecification: optionalKey(
          FleetLaunchTemplateSpecification,
        ),
        Overrides: optionalKey(
          awsXmlList(Schema_Array(LaunchTemplateOverrides), "item"),
        ),
      }).annotate({ identifier: "LaunchTemplateConfig" }),
      {
        LaunchTemplateSpecification: "launchTemplateSpecification",
        Overrides: "overrides",
      },
    ),
  ),
);

export type LaunchTemplateConfig = typeof LaunchTemplateConfig.Type;

export const Reservation = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ReservationId: optionalKey(Schema_String),
        OwnerId: optionalKey(Schema_String),
        RequesterId: optionalKey(Schema_String),
        Groups: optionalKey(awsXmlList(Schema_Array(GroupIdentifier), "item")),
        Instances: optionalKey(awsXmlList(Schema_Array(Instance), "item")),
      }).annotate({ identifier: "Reservation" }),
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

export type Reservation = typeof Reservation.Type;

export const CreateFleetError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateAndOverrides: optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: optionalKey(InstanceLifecycle),
        ErrorCode: optionalKey(Schema_String),
        ErrorMessage: optionalKey(Schema_String),
      }).annotate({ identifier: "CreateFleetError" }),
      {
        LaunchTemplateAndOverrides: "launchTemplateAndOverrides",
        Lifecycle: "lifecycle",
        ErrorCode: "errorCode",
        ErrorMessage: "errorMessage",
      },
    ),
  ),
);

export type CreateFleetError = typeof CreateFleetError.Type;

export const CreateFleetInstance = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateAndOverrides: optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: optionalKey(InstanceLifecycle),
        InstanceIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        InstanceType: optionalKey(InstanceType),
        Platform: optionalKey(PlatformValues),
        AvailabilityZoneId: optionalKey(Schema_String),
        AvailabilityZone: optionalKey(Schema_String),
        SubnetId: optionalKey(Schema_String),
      }).annotate({ identifier: "CreateFleetInstance" }),
      {
        LaunchTemplateAndOverrides: "launchTemplateAndOverrides",
        Lifecycle: "lifecycle",
        InstanceIds: "instanceIds",
        InstanceType: "instanceType",
        Platform: "platform",
        AvailabilityZoneId: "availabilityZoneId",
        AvailabilityZone: "availabilityZone",
        SubnetId: "subnetId",
      },
    ),
  ),
);

export type CreateFleetInstance = typeof CreateFleetInstance.Type;

export const DescribeFleetError = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateAndOverrides: optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: optionalKey(InstanceLifecycle),
        ErrorCode: optionalKey(Schema_String),
        ErrorMessage: optionalKey(Schema_String),
      }).annotate({ identifier: "DescribeFleetError" }),
      {
        LaunchTemplateAndOverrides: "launchTemplateAndOverrides",
        Lifecycle: "lifecycle",
        ErrorCode: "errorCode",
        ErrorMessage: "errorMessage",
      },
    ),
  ),
);

export type DescribeFleetError = typeof DescribeFleetError.Type;

export const DescribeFleetsInstances = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        LaunchTemplateAndOverrides: optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: optionalKey(InstanceLifecycle),
        InstanceIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "item"),
        ),
        InstanceType: optionalKey(InstanceType),
        Platform: optionalKey(PlatformValues),
      }).annotate({ identifier: "DescribeFleetsInstances" }),
      {
        LaunchTemplateAndOverrides: "launchTemplateAndOverrides",
        Lifecycle: "lifecycle",
        InstanceIds: "instanceIds",
        InstanceType: "instanceType",
        Platform: "platform",
      },
    ),
  ),
);

export type DescribeFleetsInstances = typeof DescribeFleetsInstances.Type;

export const SpotFleetRequestConfigData = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        AllocationStrategy: optionalKey(AllocationStrategy),
        OnDemandAllocationStrategy: optionalKey(OnDemandAllocationStrategy),
        SpotMaintenanceStrategies: optionalKey(SpotMaintenanceStrategies),
        ClientToken: optionalKey(Schema_String),
        ExcessCapacityTerminationPolicy: optionalKey(
          ExcessCapacityTerminationPolicy,
        ),
        FulfilledCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        OnDemandFulfilledCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        IamFleetRole: Schema_String,
        LaunchSpecifications: optionalKey(
          awsXmlList(Schema_Array(SpotFleetLaunchSpecification), "item"),
        ),
        LaunchTemplateConfigs: optionalKey(
          awsXmlList(Schema_Array(LaunchTemplateConfig), "item"),
        ),
        SpotPrice: optionalKey(Schema_String),
        TargetCapacity: Schema_Number.check(Schema_isFinite()),
        OnDemandTargetCapacity: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        OnDemandMaxTotalPrice: optionalKey(Schema_String),
        SpotMaxTotalPrice: optionalKey(Schema_String),
        TerminateInstancesWithExpiration: optionalKey(Schema_Boolean),
        Type: optionalKey(FleetType),
        ValidFrom: optionalKey(Schema_String.annotate({ format: "date-time" })),
        ValidUntil: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ReplaceUnhealthyInstances: optionalKey(Schema_Boolean),
        InstanceInterruptionBehavior: optionalKey(InstanceInterruptionBehavior),
        LoadBalancersConfig: optionalKey(LoadBalancersConfig),
        InstancePoolsToUseCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        Context: optionalKey(Schema_String),
        TargetCapacityUnitType: optionalKey(TargetCapacityUnitType),
        TagSpecifications: optionalKey(
          awsXmlList(Schema_Array(TagSpecification), "item"),
        ),
      }).annotate({ identifier: "SpotFleetRequestConfigData" }),
      {
        AllocationStrategy: "allocationStrategy",
        OnDemandAllocationStrategy: "onDemandAllocationStrategy",
        SpotMaintenanceStrategies: "spotMaintenanceStrategies",
        ClientToken: "clientToken",
        ExcessCapacityTerminationPolicy: "excessCapacityTerminationPolicy",
        FulfilledCapacity: "fulfilledCapacity",
        OnDemandFulfilledCapacity: "onDemandFulfilledCapacity",
        IamFleetRole: "iamFleetRole",
        LaunchSpecifications: "launchSpecifications",
        LaunchTemplateConfigs: "launchTemplateConfigs",
        SpotPrice: "spotPrice",
        TargetCapacity: "targetCapacity",
        OnDemandTargetCapacity: "onDemandTargetCapacity",
        OnDemandMaxTotalPrice: "onDemandMaxTotalPrice",
        SpotMaxTotalPrice: "spotMaxTotalPrice",
        TerminateInstancesWithExpiration: "terminateInstancesWithExpiration",
        Type: "type",
        ValidFrom: "validFrom",
        ValidUntil: "validUntil",
        ReplaceUnhealthyInstances: "replaceUnhealthyInstances",
        InstanceInterruptionBehavior: "instanceInterruptionBehavior",
        LoadBalancersConfig: "loadBalancersConfig",
        InstancePoolsToUseCount: "instancePoolsToUseCount",
        Context: "context",
        TargetCapacityUnitType: "targetCapacityUnitType",
        TagSpecifications: "TagSpecification",
      },
    ),
  ),
);

export type SpotFleetRequestConfigData = typeof SpotFleetRequestConfigData.Type;

export const FleetData = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ActivityStatus: optionalKey(FleetActivityStatus),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        FleetId: optionalKey(Schema_String),
        FleetState: optionalKey(FleetStateCode),
        ClientToken: optionalKey(Schema_String),
        ExcessCapacityTerminationPolicy: optionalKey(
          FleetExcessCapacityTerminationPolicy,
        ),
        FulfilledCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        FulfilledOnDemandCapacity: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
        LaunchTemplateConfigs: optionalKey(
          awsXmlList(Schema_Array(FleetLaunchTemplateConfig), "item"),
        ),
        TargetCapacitySpecification: optionalKey(TargetCapacitySpecification),
        TerminateInstancesWithExpiration: optionalKey(Schema_Boolean),
        Type: optionalKey(FleetType),
        ValidFrom: optionalKey(Schema_String.annotate({ format: "date-time" })),
        ValidUntil: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        ReplaceUnhealthyInstances: optionalKey(Schema_Boolean),
        SpotOptions: optionalKey(SpotOptions),
        OnDemandOptions: optionalKey(OnDemandOptions),
        ReservedCapacityOptions: optionalKey(ReservedCapacityOptions),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
        Errors: optionalKey(
          awsXmlList(Schema_Array(DescribeFleetError), "item"),
        ),
        Instances: optionalKey(
          awsXmlList(Schema_Array(DescribeFleetsInstances), "item"),
        ),
        Context: optionalKey(Schema_String),
      }).annotate({ identifier: "FleetData" }),
      {
        ActivityStatus: "activityStatus",
        CreateTime: "createTime",
        FleetId: "fleetId",
        FleetState: "fleetState",
        ClientToken: "clientToken",
        ExcessCapacityTerminationPolicy: "excessCapacityTerminationPolicy",
        FulfilledCapacity: "fulfilledCapacity",
        FulfilledOnDemandCapacity: "fulfilledOnDemandCapacity",
        LaunchTemplateConfigs: "launchTemplateConfigs",
        TargetCapacitySpecification: "targetCapacitySpecification",
        TerminateInstancesWithExpiration: "terminateInstancesWithExpiration",
        Type: "type",
        ValidFrom: "validFrom",
        ValidUntil: "validUntil",
        ReplaceUnhealthyInstances: "replaceUnhealthyInstances",
        SpotOptions: "spotOptions",
        OnDemandOptions: "onDemandOptions",
        ReservedCapacityOptions: "reservedCapacityOptions",
        Tags: "tagSet",
        Errors: "errorSet",
        Instances: "fleetInstanceSet",
        Context: "context",
      },
    ),
  ),
);

export type FleetData = typeof FleetData.Type;

export const SpotFleetRequestConfig = /* @__PURE__ */ initializeSchema(() =>
  revealCodec(
    awsXmlStruct(
      Struct({
        ActivityStatus: optionalKey(ActivityStatus),
        CreateTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        SpotFleetRequestConfig: optionalKey(SpotFleetRequestConfigData),
        SpotFleetRequestId: optionalKey(Schema_String),
        SpotFleetRequestState: optionalKey(BatchState),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "item")),
      }).annotate({ identifier: "SpotFleetRequestConfig" }),
      {
        ActivityStatus: "activityStatus",
        CreateTime: "createTime",
        SpotFleetRequestConfig: "spotFleetRequestConfig",
        SpotFleetRequestId: "spotFleetRequestId",
        SpotFleetRequestState: "spotFleetRequestState",
        Tags: "tagSet",
      },
    ),
  ),
);

export type SpotFleetRequestConfig = typeof SpotFleetRequestConfig.Type;
