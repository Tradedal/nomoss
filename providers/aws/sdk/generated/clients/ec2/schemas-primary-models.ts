// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { Function as Fn } from "effect";
import * as Schema from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const DomainType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("vpc"), Schema.Literal("standard")]).annotate({
    identifier: "DomainType",
  }),
);

export type DomainType = typeof DomainType.Type;

export const AssignedPrivateIpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PrivateIpAddress: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "AssignedPrivateIpAddress" }),
      {
        PrivateIpAddress: "privateIpAddress",
      },
    ),
  ),
);

export type AssignedPrivateIpAddress = typeof AssignedPrivateIpAddress.Type;

export const Ipv4PrefixSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv4Prefix: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ApplicationStatusCheckId: Schema.optionalKey(Schema.String),
          AssociationType: Schema.optionalKey(Schema.String),
          AssociationValue: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ApplicationStatusCheckId: Schema.optionalKey(Schema.String),
          AssociationType: Schema.optionalKey(Schema.String),
          AssociationValue: Schema.optionalKey(Schema.String),
          Reason: Schema.optionalKey(Schema.String),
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

export const SecurityGroupVpcAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("association-failed"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
      Schema.Literal("disassociation-failed"),
    ]).annotate({ identifier: "SecurityGroupVpcAssociationState" }),
  );

export type SecurityGroupVpcAssociationState =
  typeof SecurityGroupVpcAssociationState.Type;

export const VolumeAttachmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("attaching"),
    Schema.Literal("attached"),
    Schema.Literal("detaching"),
    Schema.Literal("detached"),
    Schema.Literal("busy"),
  ]).annotate({ identifier: "VolumeAttachmentState" }),
);

export type VolumeAttachmentState = typeof VolumeAttachmentState.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Key: Schema.optionalKey(Schema.String),
        Value: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("submitted"),
      Schema.Literal("modifying"),
      Schema.Literal("active"),
      Schema.Literal("partially_fulfilled"),
      Schema.Literal("expiring"),
      Schema.Literal("expired"),
      Schema.Literal("cancelling"),
      Schema.Literal("cancelled"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "CapacityReservationFleetState" }),
);

export type CapacityReservationFleetState =
  typeof CapacityReservationFleetState.Type;

export const FleetInstanceMatchCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("open").annotate({ identifier: "FleetInstanceMatchCriteria" }),
);

export type FleetInstanceMatchCriteria = typeof FleetInstanceMatchCriteria.Type;

export const FleetCapacityReservationTenancy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("default").annotate({
      identifier: "FleetCapacityReservationTenancy",
    }),
);

export type FleetCapacityReservationTenancy =
  typeof FleetCapacityReservationTenancy.Type;

export const CoipCidr = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
        CoipPoolId: Schema.optionalKey(Schema.String),
        LocalGatewayRouteTableId: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("active"),
      Schema.Literal("updating"),
      Schema.Literal("canceling"),
      Schema.Literal("canceled"),
      Schema.Literal("failed"),
    ]).annotate({
      identifier: "InterruptibleCapacityReservationAllocationStatus",
    }),
  );

export type InterruptibleCapacityReservationAllocationStatus =
  typeof InterruptibleCapacityReservationAllocationStatus.Type;

export const InterruptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("adhoc").annotate({ identifier: "InterruptionType" }),
);

export type InterruptionType = typeof InterruptionType.Type;

export const StorageTier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("archive"),
    Schema.Literal("standard"),
  ]).annotate({ identifier: "StorageTier" }),
);

export type StorageTier = typeof StorageTier.Type;

export const SSEType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("sse-ebs"),
    Schema.Literal("sse-kms"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "SSEType" }),
);

export type SSEType = typeof SSEType.Type;

export const TransferType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("time-based"),
    Schema.Literal("standard"),
  ]).annotate({ identifier: "TransferType" }),
);

export type TransferType = typeof TransferType.Type;

export const SnapshotState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("completed"),
    Schema.Literal("error"),
    Schema.Literal("recoverable"),
    Schema.Literal("recovering"),
  ]).annotate({ identifier: "SnapshotState" }),
);

export type SnapshotState = typeof SnapshotState.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("standard"),
    Schema.Literal("io1"),
    Schema.Literal("io2"),
    Schema.Literal("gp2"),
    Schema.Literal("sc1"),
    Schema.Literal("st1"),
    Schema.Literal("gp3"),
  ]).annotate({ identifier: "VolumeType" }),
);

export type VolumeType = typeof VolumeType.Type;

export const OperatorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Managed: Schema.optionalKey(Schema.Boolean),
        Principal: Schema.optionalKey(Schema.String),
        HiddenByDefault: Schema.optionalKey(Schema.Boolean),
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

export const VolumeState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("creating"),
    Schema.Literal("available"),
    Schema.Literal("in-use"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("error"),
  ]).annotate({ identifier: "VolumeState" }),
);

export type VolumeState = typeof VolumeState.Type;

export const ClientVpnAuthorizationPolicyStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("creating"),
      Schema.Literal("updating"),
      Schema.Literal("active"),
      Schema.Literal("failed"),
      Schema.Literal("deleting"),
    ]).annotate({ identifier: "ClientVpnAuthorizationPolicyStatus" }),
  );

export type ClientVpnAuthorizationPolicyStatus =
  typeof ClientVpnAuthorizationPolicyStatus.Type;

export const DeleteLaunchTemplateVersionsResponseSuccessItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateId: Schema.optionalKey(Schema.String),
          LaunchTemplateName: Schema.optionalKey(Schema.String),
          VersionNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReservedInstancesId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceTagKeys: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          IncludeAllTagsOfInstance: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
          DeregisteredNetworkInterfaceIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          GroupIpAddress: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
          DeregisteredNetworkInterfaceIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          GroupIpAddress: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Deadline: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Resource: Schema.optionalKey(Schema.String),
        UseLongIds: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationId: Schema.optionalKey(Schema.String),
          CapacityBlockId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(Schema.String),
          InstanceType: Schema.optionalKey(Schema.String),
          GroupName: Schema.optionalKey(Schema.String),
          NetworkNodes: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          AvailabilityZone: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Value: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "AttributeValue" }),
      {
        Value: "value",
      },
    ),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const ImageUsageReportEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceType: Schema.optionalKey(Schema.String),
        ReportId: Schema.optionalKey(Schema.String),
        UsageCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        AccountId: Schema.optionalKey(Schema.String),
        ImageId: Schema.optionalKey(Schema.String),
        ReportCreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Value: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "AttributeBooleanValue" }),
      {
        Value: "value",
      },
    ),
  ),
);

export type AttributeBooleanValue = typeof AttributeBooleanValue.Type;

export const EnclaveOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Enabled: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "EnclaveOptions" }),
      {
        Enabled: "enabled",
      },
    ),
  ),
);

export type EnclaveOptions = typeof EnclaveOptions.Type;

export const GroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          CpuCredits: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        NetworkNodes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        ZoneId: Schema.optionalKey(Schema.String),
        CapacityBlockId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        HostId: Schema.optionalKey(Schema.String),
        MacOSLatestSupportedVersions: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidrs: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        PrefixListId: Schema.optionalKey(Schema.String),
        PrefixListName: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        ReferencingVpcId: Schema.optionalKey(Schema.String),
        VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AmiId: Schema.optionalKey(Schema.String),
        TaskStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Bucket: Schema.optionalKey(Schema.String),
        S3objectKey: Schema.optionalKey(Schema.String),
        ProgressPercentage: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        StoreTaskState: Schema.optionalKey(Schema.String),
        StoreTaskFailureReason: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClassicLinkDnsSupported: Schema.optionalKey(Schema.Boolean),
        VpcId: Schema.optionalKey(Schema.String),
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
    Schema.Literal("disabled").annotate({
      identifier: "AllowedImagesSettingsDisabledState",
    }),
  );

export type AllowedImagesSettingsDisabledState =
  typeof AllowedImagesSettingsDisabledState.Type;

export const SuccessfulSuppressionResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          SuppressAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          ResumeAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          SuppressAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          ResumeAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Reason: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "CapacityManagerStatus" }),
);

export type CapacityManagerStatus = typeof CapacityManagerStatus.Type;

export const FastLaunchResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("snapshot").annotate({ identifier: "FastLaunchResourceType" }),
);

export type FastLaunchResourceType = typeof FastLaunchResourceType.Type;

export const FastLaunchSnapshotConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TargetResourceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateId: Schema.optionalKey(Schema.String),
          LaunchTemplateName: Schema.optionalKey(Schema.String),
          Version: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("enabling"),
    Schema.Literal("enabling-failed"),
    Schema.Literal("enabled"),
    Schema.Literal("enabled-failed"),
    Schema.Literal("disabling"),
    Schema.Literal("disabling-failed"),
  ]).annotate({ identifier: "FastLaunchStateCode" }),
);

export type FastLaunchStateCode = typeof FastLaunchStateCode.Type;

export const ImageBlockPublicAccessDisabledState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("unblocked").annotate({
      identifier: "ImageBlockPublicAccessDisabledState",
    }),
  );

export type ImageBlockPublicAccessDisabledState =
  typeof ImageBlockPublicAccessDisabledState.Type;

export const SnapshotBlockPublicAccessState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("block-all-sharing"),
      Schema.Literal("block-new-sharing"),
      Schema.Literal("unblocked"),
    ]).annotate({ identifier: "SnapshotBlockPublicAccessState" }),
);

export type SnapshotBlockPublicAccessState =
  typeof SnapshotBlockPublicAccessState.Type;

export const AllowedImagesSettingsEnabledState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("audit-mode"),
    ]).annotate({ identifier: "AllowedImagesSettingsEnabledState" }),
  );

export type AllowedImagesSettingsEnabledState =
  typeof AllowedImagesSettingsEnabledState.Type;

export const ImageBlockPublicAccessEnabledState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("block-new-sharing").annotate({
      identifier: "ImageBlockPublicAccessEnabledState",
    }),
  );

export type ImageBlockPublicAccessEnabledState =
  typeof ImageBlockPublicAccessEnabledState.Type;

export const DiskImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("VMDK"),
    Schema.Literal("RAW"),
    Schema.Literal("VHD"),
  ]).annotate({ identifier: "DiskImageFormat" }),
);

export type DiskImageFormat = typeof DiskImageFormat.Type;

export const ExportTaskS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        S3Bucket: Schema.optionalKey(Schema.String),
        S3Prefix: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("jamf"),
    Schema.Literal("crowdstrike"),
    Schema.Literal("jumpcloud"),
  ]).annotate({ identifier: "DeviceTrustProviderType" }),
);

export type DeviceTrustProviderType = typeof DeviceTrustProviderType.Type;

export const ManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("account"),
    Schema.Literal("declarative-policy"),
  ]).annotate({ identifier: "ManagedBy" }),
);

export type ManagedBy = typeof ManagedBy.Type;

export const AssociatedRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AssociatedRoleArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        CertificateS3BucketName: Schema.optionalKey(Schema.String),
        CertificateS3ObjectKey: Schema.optionalKey(Schema.String),
        EncryptionKmsKeyId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv6Cidr: Schema.optionalKey(Schema.String),
        AssociatedResource: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "Ipv6CidrAssociation" }),
      {
        Ipv6Cidr: "ipv6Cidr",
        AssociatedResource: "associatedResource",
      },
    ),
  ),
);

export type Ipv6CidrAssociation = typeof Ipv6CidrAssociation.Type;

export const IngestionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("initial-ingestion-in-progress"),
    Schema.Literal("ingestion-complete"),
    Schema.Literal("ingestion-failed"),
  ]).annotate({ identifier: "IngestionStatus" }),
);

export type IngestionStatus = typeof IngestionStatus.Type;

export const SupportabilityScore = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("high"),
    Schema.Literal("medium"),
    Schema.Literal("low"),
  ]).annotate({ identifier: "SupportabilityScore" }),
);

export type SupportabilityScore = typeof SupportabilityScore.Type;

export const CapacityReservationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("expired"),
    Schema.Literal("cancelled"),
    Schema.Literal("pending"),
    Schema.Literal("failed"),
    Schema.Literal("scheduled"),
    Schema.Literal("payment-pending"),
    Schema.Literal("payment-failed"),
    Schema.Literal("assessing"),
    Schema.Literal("delayed"),
    Schema.Literal("unsupported"),
    Schema.Literal("cancelling"),
    Schema.Literal("unavailable"),
  ]).annotate({ identifier: "CapacityReservationState" }),
);

export type CapacityReservationState = typeof CapacityReservationState.Type;

export const InstanceUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.optionalKey(Schema.String),
        UsedInstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "ClientVpnAuthorizationPolicyShadowMode" }),
  );

export type ClientVpnAuthorizationPolicyShadowMode =
  typeof ClientVpnAuthorizationPolicyShadowMode.Type;

export const CoipAddressUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        AwsAccountId: Schema.optionalKey(Schema.String),
        AwsService: Schema.optionalKey(Schema.String),
        CoIp: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("account"),
    Schema.Literal("delegated-administrator-for-ipam"),
  ]).annotate({ identifier: "IpamPolicyManagedBy" }),
);

export type IpamPolicyManagedBy = typeof IpamPolicyManagedBy.Type;

export const CapacityReservationGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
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
  Schema.Literal("USD").annotate({ identifier: "CurrencyCodeValues" }),
);

export type CurrencyCodeValues = typeof CurrencyCodeValues.Type;

export const ImageAncestryEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CreationDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ImageId: Schema.optionalKey(Schema.String),
        ImageOwnerAlias: Schema.optionalKey(Schema.String),
        SourceImageId: Schema.optionalKey(Schema.String),
        SourceImageRegion: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("rsa-2048"),
    Schema.Literal("ecc-sec-p384"),
  ]).annotate({ identifier: "EkPubKeyType" }),
);

export type EkPubKeyType = typeof EkPubKeyType.Type;

export const EkPubKeyFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("der"), Schema.Literal("tpmt")]).annotate({
    identifier: "EkPubKeyFormat",
  }),
);

export type EkPubKeyFormat = typeof EkPubKeyFormat.Type;

export const InstanceTypeInfoFromInstanceRequirements =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceType: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Asn: Schema.optionalKey(Schema.String),
          LastObservedAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Cidr: Schema.optionalKey(Schema.String),
          LastObservedAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          OrganizationTargetId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Cidr: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Version: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Cidr: Schema.optionalKey(Schema.String),
          Asn: Schema.optionalKey(Schema.String),
          MaxLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceOwner: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("running"),
    Schema.Literal("succeeded"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "AnalysisStatus" }),
);

export type AnalysisStatus = typeof AnalysisStatus.Type;

export const ReservationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        HourlyPrice: Schema.optionalKey(Schema.String),
        RemainingTotalValue: Schema.optionalKey(Schema.String),
        RemainingUpfrontValue: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Region: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        Score: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
      Schema.Literal("enabling"),
      Schema.Literal("disabling"),
    ]).annotate({
      identifier: "TransitGatewayAttachmentNatGatewaySupportState",
    }),
  );

export type TransitGatewayAttachmentNatGatewaySupportState =
  typeof TransitGatewayAttachmentNatGatewaySupportState.Type;

export const TransitGatewayAttachmentNatSystemRouteSupportValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({
      identifier: "TransitGatewayAttachmentNatSystemRouteSupportValue",
    }),
  );

export type TransitGatewayAttachmentNatSystemRouteSupportValue =
  typeof TransitGatewayAttachmentNatSystemRouteSupportValue.Type;

export const VerifiedAccessEndpointTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessEndpointId: Schema.optionalKey(Schema.String),
          VerifiedAccessEndpointTargetIpAddress: Schema.optionalKey(
            Schema.String,
          ),
          VerifiedAccessEndpointTargetDns: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String),
          Type: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          IsExcludable: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpnConnectionDeviceTypeId: Schema.optionalKey(Schema.String),
        Vendor: Schema.optionalKey(Schema.String),
        Platform: Schema.optionalKey(Schema.String),
        Software: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PendingMaintenance: Schema.optionalKey(Schema.String),
        MaintenanceAutoAppliedAfter: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LastMaintenanceApplied: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LicenseConfigurationArn: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageId: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        RecycleBinEnterTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RecycleBinExitTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SnapshotId: Schema.optionalKey(Schema.String),
        RecycleBinEnterTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RecycleBinExitTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Description: Schema.optionalKey(Schema.String),
        VolumeId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("compliance"),
    Schema.Literal("governance"),
    Schema.Literal("compliance-cooloff"),
    Schema.Literal("expired"),
  ]).annotate({ identifier: "LockState" }),
);

export type LockState = typeof LockState.Type;

export const CapacityReservationAdjustmentStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("requested"),
      Schema.Literal("applied"),
      Schema.Literal("rejected"),
    ]).annotate({ identifier: "CapacityReservationAdjustmentStatus" }),
  );

export type CapacityReservationAdjustmentStatus =
  typeof CapacityReservationAdjustmentStatus.Type;

export const CapacityReservationAdjustmentDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          CommitmentEndDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EndDateType: Schema.optionalKey(Schema.String),
          CommitmentDuration: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "NestedVirtualizationSpecification" }),
  );

export type NestedVirtualizationSpecification =
  typeof NestedVirtualizationSpecification.Type;

export const SuccessfulInstanceCreditSpecificationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("disabled"),
    Schema.Literal("default"),
  ]).annotate({ identifier: "InstanceAutoRecoveryState" }),
);

export type InstanceAutoRecoveryState = typeof InstanceAutoRecoveryState.Type;

export const InstanceRebootMigrationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("default"),
    ]).annotate({ identifier: "InstanceRebootMigrationState" }),
);

export type InstanceRebootMigrationState =
  typeof InstanceRebootMigrationState.Type;

export const InstanceBandwidthWeighting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("vpc-1"),
    Schema.Literal("ebs-1"),
  ]).annotate({ identifier: "InstanceBandwidthWeighting" }),
);

export type InstanceBandwidthWeighting = typeof InstanceBandwidthWeighting.Type;

export const VerifiedAccessSseSpecificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CustomerManagedKeyEnabled: Schema.optionalKey(Schema.Boolean),
          KmsKeyArn: Schema.optionalKey(Schema.String),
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

export const PeeringConnectionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllowDnsResolutionFromRemoteVpc: Schema.optionalKey(Schema.Boolean),
        AllowEgressFromLocalClassicLinkToRemoteVpc: Schema.optionalKey(
          Schema.Boolean,
        ),
        AllowEgressFromLocalVpcToRemoteClassicLink: Schema.optionalKey(
          Schema.Boolean,
        ),
      }).annotate({ identifier: "PeeringConnectionOptions" }),
      {
        AllowDnsResolutionFromRemoteVpc: "allowDnsResolutionFromRemoteVpc",
        AllowEgressFromLocalClassicLinkToRemoteVpc:
          "allowEgressFromLocalClassicLinkToRemoteVpc",
        AllowEgressFromLocalVpcToRemoteClassicLink:
          "allowEgressFromLocalVpcToRemoteClassicLink",
      },
    ),
  ),
);

export type PeeringConnectionOptions = typeof PeeringConnectionOptions.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MoveInProgress"),
    Schema.Literal("InVpc"),
    Schema.Literal("InClassic"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const PublicIpv4PoolRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FirstAddress: Schema.optionalKey(Schema.String),
        LastAddress: Schema.optionalKey(Schema.String),
        AddressCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AvailableAddressCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
          RegisteredNetworkInterfaceIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          GroupIpAddress: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
          RegisteredNetworkInterfaceIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          GroupIpAddress: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SecurityGroupRuleId: Schema.optionalKey(Schema.String),
        GroupId: Schema.optionalKey(Schema.String),
        IsEgress: Schema.optionalKey(Schema.Boolean),
        IpProtocol: Schema.optionalKey(Schema.String),
        FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        CidrIpv4: Schema.optionalKey(Schema.String),
        CidrIpv6: Schema.optionalKey(Schema.String),
        PrefixListId: Schema.optionalKey(Schema.String),
        ReferencedGroupId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("disabled"),
    Schema.Literal("accepted"),
  ]).annotate({ identifier: "AddressTransferStatus" }),
);

export type AddressTransferStatus = typeof AddressTransferStatus.Type;

export const TransitGatewayAttachmentStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending-acceptance"),
      Schema.Literal("pending"),
      Schema.Literal("rejected"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayAttachmentStatusType" }),
  );

export type TransitGatewayAttachmentStatusType =
  typeof TransitGatewayAttachmentStatusType.Type;

export const TransitGatewayAttachmentResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("vpc"),
      Schema.Literal("vpn"),
      Schema.Literal("vpn-concentrator"),
      Schema.Literal("direct-connect-gateway"),
      Schema.Literal("connect"),
      Schema.Literal("peering"),
      Schema.Literal("tgw-peering"),
      Schema.Literal("network-function"),
      Schema.Literal("client-vpn"),
    ]).annotate({ identifier: "TransitGatewayAttachmentResourceType" }),
  );

export type TransitGatewayAttachmentResourceType =
  typeof TransitGatewayAttachmentResourceType.Type;

export const PeeringTgwInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayId: Schema.optionalKey(Schema.String),
        CoreNetworkId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        Region: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("initiating"),
      Schema.Literal("initiatingRequest"),
      Schema.Literal("pendingAcceptance"),
      Schema.Literal("rollingBack"),
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("modifying"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
      Schema.Literal("failed"),
      Schema.Literal("rejected"),
      Schema.Literal("rejecting"),
      Schema.Literal("failing"),
    ]).annotate({ identifier: "TransitGatewayAttachmentState" }),
);

export type TransitGatewayAttachmentState =
  typeof TransitGatewayAttachmentState.Type;

export const UnsuccessfulItemError = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "UnsuccessfulItemError" }),
      {
        Code: "code",
        Message: "message",
      },
    ),
  ),
);

export type UnsuccessfulItemError = typeof UnsuccessfulItemError.Type;

export const ByoipCidrState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("advertised"),
    Schema.Literal("deprovisioned"),
    Schema.Literal("failed-deprovision"),
    Schema.Literal("failed-provision"),
    Schema.Literal("pending-advertising"),
    Schema.Literal("pending-deprovision"),
    Schema.Literal("pending-provision"),
    Schema.Literal("pending-withdrawal"),
    Schema.Literal("provisioned"),
    Schema.Literal("provisioned-not-publicly-advertisable"),
  ]).annotate({ identifier: "ByoipCidrState" }),
);

export type ByoipCidrState = typeof ByoipCidrState.Type;

export const IpamPoolAllocationResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ipam-pool"),
      Schema.Literal("vpc"),
      Schema.Literal("ec2-public-ipv4-pool"),
      Schema.Literal("custom"),
      Schema.Literal("subnet"),
      Schema.Literal("eip"),
      Schema.Literal("anycast-ip-list"),
    ]).annotate({ identifier: "IpamPoolAllocationResourceType" }),
);

export type IpamPoolAllocationResourceType =
  typeof IpamPoolAllocationResourceType.Type;

export const NatGatewayAddressStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("assigning"),
    Schema.Literal("unassigning"),
    Schema.Literal("associating"),
    Schema.Literal("disassociating"),
    Schema.Literal("succeeded"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "NatGatewayAddressStatus" }),
);

export type NatGatewayAddressStatus = typeof NatGatewayAddressStatus.Type;

export const AssociationStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("associating"),
    Schema.Literal("associated"),
    Schema.Literal("association-failed"),
    Schema.Literal("disassociating"),
    Schema.Literal("disassociated"),
  ]).annotate({ identifier: "AssociationStatusCode" }),
);

export type AssociationStatusCode = typeof AssociationStatusCode.Type;

export const IamInstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Arn: Schema.optionalKey(Schema.String),
        Id: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
    ]).annotate({ identifier: "IamInstanceProfileAssociationState" }),
  );

export type IamInstanceProfileAssociationState =
  typeof IamInstanceProfileAssociationState.Type;

export const InstanceEventWindowState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("creating"),
    Schema.Literal("deleting"),
    Schema.Literal("active"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "InstanceEventWindowState" }),
);

export type InstanceEventWindowState = typeof InstanceEventWindowState.Type;

export const AsnAssociationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("disassociated"),
    Schema.Literal("failed-disassociation"),
    Schema.Literal("failed-association"),
    Schema.Literal("pending-disassociation"),
    Schema.Literal("pending-association"),
    Schema.Literal("associated"),
  ]).annotate({ identifier: "AsnAssociationState" }),
);

export type AsnAssociationState = typeof AsnAssociationState.Type;

export const IpamAssociatedResourceDiscoveryStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("not-found"),
    ]).annotate({ identifier: "IpamAssociatedResourceDiscoveryStatus" }),
  );

export type IpamAssociatedResourceDiscoveryStatus =
  typeof IpamAssociatedResourceDiscoveryStatus.Type;

export const IpamResourceDiscoveryAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("associate-in-progress"),
      Schema.Literal("associate-complete"),
      Schema.Literal("associate-failed"),
      Schema.Literal("disassociate-in-progress"),
      Schema.Literal("disassociate-complete"),
      Schema.Literal("disassociate-failed"),
      Schema.Literal("isolate-in-progress"),
      Schema.Literal("isolate-complete"),
      Schema.Literal("restore-in-progress"),
    ]).annotate({ identifier: "IpamResourceDiscoveryAssociationState" }),
  );

export type IpamResourceDiscoveryAssociationState =
  typeof IpamResourceDiscoveryAssociationState.Type;

export const RouteServerAssociationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
    ]).annotate({ identifier: "RouteServerAssociationState" }),
);

export type RouteServerAssociationState =
  typeof RouteServerAssociationState.Type;

export const RouteTableAssociationStateCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "RouteTableAssociationStateCode" }),
);

export type RouteTableAssociationStateCode =
  typeof RouteTableAssociationStateCode.Type;

export const Ipv6AddressAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("public"), Schema.Literal("private")]).annotate({
    identifier: "Ipv6AddressAttribute",
  }),
);

export type Ipv6AddressAttribute = typeof Ipv6AddressAttribute.Type;

export const IpSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("amazon"),
    Schema.Literal("byoip"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "IpSource" }),
);

export type IpSource = typeof IpSource.Type;

export const TransitGatewayAssociationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
    ]).annotate({ identifier: "TransitGatewayAssociationState" }),
);

export type TransitGatewayAssociationState =
  typeof TransitGatewayAssociationState.Type;

export const InterfaceProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("VLAN"), Schema.Literal("GRE")]).annotate({
    identifier: "InterfaceProtocolType",
  }),
);

export type InterfaceProtocolType = typeof InterfaceProtocolType.Type;

export const TrustProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("user"), Schema.Literal("device")]).annotate({
    identifier: "TrustProviderType",
  }),
);

export type TrustProviderType = typeof TrustProviderType.Type;

export const UserTrustProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("iam-identity-center"),
    Schema.Literal("oidc"),
  ]).annotate({ identifier: "UserTrustProviderType" }),
);

export type UserTrustProviderType = typeof UserTrustProviderType.Type;

export const OidcOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Issuer: Schema.optionalKey(Schema.String),
        AuthorizationEndpoint: Schema.optionalKey(Schema.String),
        TokenEndpoint: Schema.optionalKey(Schema.String),
        UserInfoEndpoint: Schema.optionalKey(Schema.String),
        ClientId: Schema.optionalKey(Schema.String),
        ClientSecret: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        Scope: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TenantId: Schema.optionalKey(Schema.String),
        PublicSigningKeyUrl: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PublicSigningKeyEndpoint: Schema.optionalKey(Schema.String),
          Issuer: Schema.optionalKey(Schema.String),
          AuthorizationEndpoint: Schema.optionalKey(Schema.String),
          TokenEndpoint: Schema.optionalKey(Schema.String),
          UserInfoEndpoint: Schema.optionalKey(Schema.String),
          ClientId: Schema.optionalKey(Schema.String),
          Scope: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SubDomain: Schema.optionalKey(Schema.String),
          Nameservers: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.Union([
    Schema.Literal("attaching"),
    Schema.Literal("attached"),
    Schema.Literal("detaching"),
    Schema.Literal("detached"),
    Schema.Literal("available"),
  ]).annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof AttachmentStatus.Type;

export const ClientVpnAuthorizationRuleStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("authorizing"),
      Schema.Literal("active"),
      Schema.Literal("failed"),
      Schema.Literal("revoking"),
    ]).annotate({ identifier: "ClientVpnAuthorizationRuleStatusCode" }),
  );

export type ClientVpnAuthorizationRuleStatusCode =
  typeof ClientVpnAuthorizationRuleStatusCode.Type;

export const ReferencedSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        PeeringStatus: Schema.optionalKey(Schema.String),
        UserId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("published"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "IpamRoutingPolicyRegistrationDeltaState" }),
  );

export type IpamRoutingPolicyRegistrationDeltaState =
  typeof IpamRoutingPolicyRegistrationDeltaState.Type;

export const BundleTaskState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("waiting-for-shutdown"),
    Schema.Literal("bundling"),
    Schema.Literal("storing"),
    Schema.Literal("cancelling"),
    Schema.Literal("complete"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "BundleTaskState" }),
);

export type BundleTaskState = typeof BundleTaskState.Type;

export const BundleTaskError = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("pending"),
    Schema.Literal("cancelled"),
    Schema.Literal("closed"),
  ]).annotate({ identifier: "ListingStatus" }),
);

export type ListingStatus = typeof ListingStatus.Type;

export const BatchState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("submitted"),
    Schema.Literal("active"),
    Schema.Literal("cancelled"),
    Schema.Literal("failed"),
    Schema.Literal("cancelled_running"),
    Schema.Literal("cancelled_terminating"),
    Schema.Literal("modifying"),
  ]).annotate({ identifier: "BatchState" }),
);

export type BatchState = typeof BatchState.Type;

export const CancelSpotInstanceRequestState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("open"),
      Schema.Literal("closed"),
      Schema.Literal("cancelled"),
      Schema.Literal("completed"),
    ]).annotate({ identifier: "CancelSpotInstanceRequestState" }),
);

export type CancelSpotInstanceRequestState =
  typeof CancelSpotInstanceRequestState.Type;

export const AggregationStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "AggregationStatusEnum" }),
);

export type AggregationStatusEnum = typeof AggregationStatusEnum.Type;

export const NetworkProtocolEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("http"), Schema.Literal("https")]).annotate({
    identifier: "NetworkProtocolEnum",
  }),
);

export type NetworkProtocolEnum = typeof NetworkProtocolEnum.Type;

export const IpVersionEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "IpVersionEnum",
  }),
);

export type IpVersionEnum = typeof IpVersionEnum.Type;

export const IpScopeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("private").annotate({ identifier: "IpScopeEnum" }),
);

export type IpScopeEnum = typeof IpScopeEnum.Type;

export const CustomTagKeyValueResponsePair = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Key: Schema.optionalKey(Schema.String),
          Value: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("Linux/UNIX"),
      Schema.Literal("Red Hat Enterprise Linux"),
      Schema.Literal("SUSE Linux"),
      Schema.Literal("Windows"),
      Schema.Literal("Windows with SQL Server"),
      Schema.Literal("Windows with SQL Server Enterprise"),
      Schema.Literal("Windows with SQL Server Standard"),
      Schema.Literal("Windows with SQL Server Web"),
      Schema.Literal("Linux with SQL Server Standard"),
      Schema.Literal("Linux with SQL Server Web"),
      Schema.Literal("Linux with SQL Server Enterprise"),
      Schema.Literal("RHEL with SQL Server Standard"),
      Schema.Literal("RHEL with SQL Server Enterprise"),
      Schema.Literal("RHEL with SQL Server Web"),
      Schema.Literal("RHEL with HA"),
      Schema.Literal("RHEL with HA and SQL Server Standard"),
      Schema.Literal("RHEL with HA and SQL Server Enterprise"),
      Schema.Literal("Ubuntu Pro"),
    ]).annotate({ identifier: "CapacityReservationInstancePlatform" }),
  );

export type CapacityReservationInstancePlatform =
  typeof CapacityReservationInstancePlatform.Type;

export const CapacityReservationTenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("dedicated"),
  ]).annotate({ identifier: "CapacityReservationTenancy" }),
);

export type CapacityReservationTenancy = typeof CapacityReservationTenancy.Type;

export const EndDateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unlimited"),
    Schema.Literal("limited"),
  ]).annotate({ identifier: "EndDateType" }),
);

export type EndDateType = typeof EndDateType.Type;

export const InstanceMatchCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("open"), Schema.Literal("targeted")]).annotate({
    identifier: "InstanceMatchCriteria",
  }),
);

export type InstanceMatchCriteria = typeof InstanceMatchCriteria.Type;

export const CapacityReservationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("capacity-block"),
  ]).annotate({ identifier: "CapacityReservationType" }),
);

export type CapacityReservationType = typeof CapacityReservationType.Type;

export const CapacityReservationCommitmentInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CommittedInstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          CommitmentEndDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          CommitmentDuration: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
    Schema.Union([
      Schema.Literal("fixed"),
      Schema.Literal("incremental"),
    ]).annotate({ identifier: "CapacityReservationDeliveryPreference" }),
  );

export type CapacityReservationDeliveryPreference =
  typeof CapacityReservationDeliveryPreference.Type;

export const ZeroSizePreference = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("retain"), Schema.Literal("default")]).annotate({
    identifier: "ZeroSizePreference",
  }),
);

export type ZeroSizePreference = typeof ZeroSizePreference.Type;

export const CapacityReservationLaunchStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("launchable"),
      Schema.Literal("unlaunchable"),
    ]).annotate({ identifier: "CapacityReservationLaunchStatus" }),
);

export type CapacityReservationLaunchStatus =
  typeof CapacityReservationLaunchStatus.Type;

export const CapacityReservationCancellationQuoteState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("active"),
      Schema.Literal("expired"),
    ]).annotate({ identifier: "CapacityReservationCancellationQuoteState" }),
  );

export type CapacityReservationCancellationQuoteState =
  typeof CapacityReservationCancellationQuoteState.Type;

export const CapacityReservationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          ReservationState: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("expired"),
    ]).annotate({ identifier: "CapacityReservationModificationQuoteState" }),
  );

export type CapacityReservationModificationQuoteState =
  typeof CapacityReservationModificationQuoteState.Type;

export const ModificationQuoteCurrentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          ReservationState: Schema.optionalKey(Schema.String),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          OriginalStartDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.Union([
    Schema.Literal("a1.medium"),
    Schema.Literal("a1.large"),
    Schema.Literal("a1.xlarge"),
    Schema.Literal("a1.2xlarge"),
    Schema.Literal("a1.4xlarge"),
    Schema.Literal("a1.metal"),
    Schema.Literal("c1.medium"),
    Schema.Literal("c1.xlarge"),
    Schema.Literal("c3.large"),
    Schema.Literal("c3.xlarge"),
    Schema.Literal("c3.2xlarge"),
    Schema.Literal("c3.4xlarge"),
    Schema.Literal("c3.8xlarge"),
    Schema.Literal("c4.large"),
    Schema.Literal("c4.xlarge"),
    Schema.Literal("c4.2xlarge"),
    Schema.Literal("c4.4xlarge"),
    Schema.Literal("c4.8xlarge"),
    Schema.Literal("c5.large"),
    Schema.Literal("c5.xlarge"),
    Schema.Literal("c5.2xlarge"),
    Schema.Literal("c5.4xlarge"),
    Schema.Literal("c5.9xlarge"),
    Schema.Literal("c5.12xlarge"),
    Schema.Literal("c5.18xlarge"),
    Schema.Literal("c5.24xlarge"),
    Schema.Literal("c5.metal"),
    Schema.Literal("c5a.large"),
    Schema.Literal("c5a.xlarge"),
    Schema.Literal("c5a.2xlarge"),
    Schema.Literal("c5a.4xlarge"),
    Schema.Literal("c5a.8xlarge"),
    Schema.Literal("c5a.12xlarge"),
    Schema.Literal("c5a.16xlarge"),
    Schema.Literal("c5a.24xlarge"),
    Schema.Literal("c5ad.large"),
    Schema.Literal("c5ad.xlarge"),
    Schema.Literal("c5ad.2xlarge"),
    Schema.Literal("c5ad.4xlarge"),
    Schema.Literal("c5ad.8xlarge"),
    Schema.Literal("c5ad.12xlarge"),
    Schema.Literal("c5ad.16xlarge"),
    Schema.Literal("c5ad.24xlarge"),
    Schema.Literal("c5d.large"),
    Schema.Literal("c5d.xlarge"),
    Schema.Literal("c5d.2xlarge"),
    Schema.Literal("c5d.4xlarge"),
    Schema.Literal("c5d.9xlarge"),
    Schema.Literal("c5d.12xlarge"),
    Schema.Literal("c5d.18xlarge"),
    Schema.Literal("c5d.24xlarge"),
    Schema.Literal("c5d.metal"),
    Schema.Literal("c5n.large"),
    Schema.Literal("c5n.xlarge"),
    Schema.Literal("c5n.2xlarge"),
    Schema.Literal("c5n.4xlarge"),
    Schema.Literal("c5n.9xlarge"),
    Schema.Literal("c5n.18xlarge"),
    Schema.Literal("c5n.metal"),
    Schema.Literal("c6g.medium"),
    Schema.Literal("c6g.large"),
    Schema.Literal("c6g.xlarge"),
    Schema.Literal("c6g.2xlarge"),
    Schema.Literal("c6g.4xlarge"),
    Schema.Literal("c6g.8xlarge"),
    Schema.Literal("c6g.12xlarge"),
    Schema.Literal("c6g.16xlarge"),
    Schema.Literal("c6g.metal"),
    Schema.Literal("c6gd.medium"),
    Schema.Literal("c6gd.large"),
    Schema.Literal("c6gd.xlarge"),
    Schema.Literal("c6gd.2xlarge"),
    Schema.Literal("c6gd.4xlarge"),
    Schema.Literal("c6gd.8xlarge"),
    Schema.Literal("c6gd.12xlarge"),
    Schema.Literal("c6gd.16xlarge"),
    Schema.Literal("c6gd.metal"),
    Schema.Literal("c6gn.medium"),
    Schema.Literal("c6gn.large"),
    Schema.Literal("c6gn.xlarge"),
    Schema.Literal("c6gn.2xlarge"),
    Schema.Literal("c6gn.4xlarge"),
    Schema.Literal("c6gn.8xlarge"),
    Schema.Literal("c6gn.12xlarge"),
    Schema.Literal("c6gn.16xlarge"),
    Schema.Literal("c6i.large"),
    Schema.Literal("c6i.xlarge"),
    Schema.Literal("c6i.2xlarge"),
    Schema.Literal("c6i.4xlarge"),
    Schema.Literal("c6i.8xlarge"),
    Schema.Literal("c6i.12xlarge"),
    Schema.Literal("c6i.16xlarge"),
    Schema.Literal("c6i.24xlarge"),
    Schema.Literal("c6i.32xlarge"),
    Schema.Literal("c6i.metal"),
    Schema.Literal("cc1.4xlarge"),
    Schema.Literal("cc2.8xlarge"),
    Schema.Literal("cg1.4xlarge"),
    Schema.Literal("cr1.8xlarge"),
    Schema.Literal("d2.xlarge"),
    Schema.Literal("d2.2xlarge"),
    Schema.Literal("d2.4xlarge"),
    Schema.Literal("d2.8xlarge"),
    Schema.Literal("d3.xlarge"),
    Schema.Literal("d3.2xlarge"),
    Schema.Literal("d3.4xlarge"),
    Schema.Literal("d3.8xlarge"),
    Schema.Literal("d3en.xlarge"),
    Schema.Literal("d3en.2xlarge"),
    Schema.Literal("d3en.4xlarge"),
    Schema.Literal("d3en.6xlarge"),
    Schema.Literal("d3en.8xlarge"),
    Schema.Literal("d3en.12xlarge"),
    Schema.Literal("dl1.24xlarge"),
    Schema.Literal("f1.2xlarge"),
    Schema.Literal("f1.4xlarge"),
    Schema.Literal("f1.16xlarge"),
    Schema.Literal("g2.2xlarge"),
    Schema.Literal("g2.8xlarge"),
    Schema.Literal("g3.4xlarge"),
    Schema.Literal("g3.8xlarge"),
    Schema.Literal("g3.16xlarge"),
    Schema.Literal("g3s.xlarge"),
    Schema.Literal("g4ad.xlarge"),
    Schema.Literal("g4ad.2xlarge"),
    Schema.Literal("g4ad.4xlarge"),
    Schema.Literal("g4ad.8xlarge"),
    Schema.Literal("g4ad.16xlarge"),
    Schema.Literal("g4dn.xlarge"),
    Schema.Literal("g4dn.2xlarge"),
    Schema.Literal("g4dn.4xlarge"),
    Schema.Literal("g4dn.8xlarge"),
    Schema.Literal("g4dn.12xlarge"),
    Schema.Literal("g4dn.16xlarge"),
    Schema.Literal("g4dn.metal"),
    Schema.Literal("g5.xlarge"),
    Schema.Literal("g5.2xlarge"),
    Schema.Literal("g5.4xlarge"),
    Schema.Literal("g5.8xlarge"),
    Schema.Literal("g5.12xlarge"),
    Schema.Literal("g5.16xlarge"),
    Schema.Literal("g5.24xlarge"),
    Schema.Literal("g5.48xlarge"),
    Schema.Literal("g5g.xlarge"),
    Schema.Literal("g5g.2xlarge"),
    Schema.Literal("g5g.4xlarge"),
    Schema.Literal("g5g.8xlarge"),
    Schema.Literal("g5g.16xlarge"),
    Schema.Literal("g5g.metal"),
    Schema.Literal("hi1.4xlarge"),
    Schema.Literal("hpc6a.48xlarge"),
    Schema.Literal("hs1.8xlarge"),
    Schema.Literal("h1.2xlarge"),
    Schema.Literal("h1.4xlarge"),
    Schema.Literal("h1.8xlarge"),
    Schema.Literal("h1.16xlarge"),
    Schema.Literal("i2.xlarge"),
    Schema.Literal("i2.2xlarge"),
    Schema.Literal("i2.4xlarge"),
    Schema.Literal("i2.8xlarge"),
    Schema.Literal("i3.large"),
    Schema.Literal("i3.xlarge"),
    Schema.Literal("i3.2xlarge"),
    Schema.Literal("i3.4xlarge"),
    Schema.Literal("i3.8xlarge"),
    Schema.Literal("i3.16xlarge"),
    Schema.Literal("i3.metal"),
    Schema.Literal("i3en.large"),
    Schema.Literal("i3en.xlarge"),
    Schema.Literal("i3en.2xlarge"),
    Schema.Literal("i3en.3xlarge"),
    Schema.Literal("i3en.6xlarge"),
    Schema.Literal("i3en.12xlarge"),
    Schema.Literal("i3en.24xlarge"),
    Schema.Literal("i3en.metal"),
    Schema.Literal("im4gn.large"),
    Schema.Literal("im4gn.xlarge"),
    Schema.Literal("im4gn.2xlarge"),
    Schema.Literal("im4gn.4xlarge"),
    Schema.Literal("im4gn.8xlarge"),
    Schema.Literal("im4gn.16xlarge"),
    Schema.Literal("inf1.xlarge"),
    Schema.Literal("inf1.2xlarge"),
    Schema.Literal("inf1.6xlarge"),
    Schema.Literal("inf1.24xlarge"),
    Schema.Literal("is4gen.medium"),
    Schema.Literal("is4gen.large"),
    Schema.Literal("is4gen.xlarge"),
    Schema.Literal("is4gen.2xlarge"),
    Schema.Literal("is4gen.4xlarge"),
    Schema.Literal("is4gen.8xlarge"),
    Schema.Literal("m1.small"),
    Schema.Literal("m1.medium"),
    Schema.Literal("m1.large"),
    Schema.Literal("m1.xlarge"),
    Schema.Literal("m2.xlarge"),
    Schema.Literal("m2.2xlarge"),
    Schema.Literal("m2.4xlarge"),
    Schema.Literal("m3.medium"),
    Schema.Literal("m3.large"),
    Schema.Literal("m3.xlarge"),
    Schema.Literal("m3.2xlarge"),
    Schema.Literal("m4.large"),
    Schema.Literal("m4.xlarge"),
    Schema.Literal("m4.2xlarge"),
    Schema.Literal("m4.4xlarge"),
    Schema.Literal("m4.10xlarge"),
    Schema.Literal("m4.16xlarge"),
    Schema.Literal("m5.large"),
    Schema.Literal("m5.xlarge"),
    Schema.Literal("m5.2xlarge"),
    Schema.Literal("m5.4xlarge"),
    Schema.Literal("m5.8xlarge"),
    Schema.Literal("m5.12xlarge"),
    Schema.Literal("m5.16xlarge"),
    Schema.Literal("m5.24xlarge"),
    Schema.Literal("m5.metal"),
    Schema.Literal("m5a.large"),
    Schema.Literal("m5a.xlarge"),
    Schema.Literal("m5a.2xlarge"),
    Schema.Literal("m5a.4xlarge"),
    Schema.Literal("m5a.8xlarge"),
    Schema.Literal("m5a.12xlarge"),
    Schema.Literal("m5a.16xlarge"),
    Schema.Literal("m5a.24xlarge"),
    Schema.Literal("m5ad.large"),
    Schema.Literal("m5ad.xlarge"),
    Schema.Literal("m5ad.2xlarge"),
    Schema.Literal("m5ad.4xlarge"),
    Schema.Literal("m5ad.8xlarge"),
    Schema.Literal("m5ad.12xlarge"),
    Schema.Literal("m5ad.16xlarge"),
    Schema.Literal("m5ad.24xlarge"),
    Schema.Literal("m5d.large"),
    Schema.Literal("m5d.xlarge"),
    Schema.Literal("m5d.2xlarge"),
    Schema.Literal("m5d.4xlarge"),
    Schema.Literal("m5d.8xlarge"),
    Schema.Literal("m5d.12xlarge"),
    Schema.Literal("m5d.16xlarge"),
    Schema.Literal("m5d.24xlarge"),
    Schema.Literal("m5d.metal"),
    Schema.Literal("m5dn.large"),
    Schema.Literal("m5dn.xlarge"),
    Schema.Literal("m5dn.2xlarge"),
    Schema.Literal("m5dn.4xlarge"),
    Schema.Literal("m5dn.8xlarge"),
    Schema.Literal("m5dn.12xlarge"),
    Schema.Literal("m5dn.16xlarge"),
    Schema.Literal("m5dn.24xlarge"),
    Schema.Literal("m5dn.metal"),
    Schema.Literal("m5n.large"),
    Schema.Literal("m5n.xlarge"),
    Schema.Literal("m5n.2xlarge"),
    Schema.Literal("m5n.4xlarge"),
    Schema.Literal("m5n.8xlarge"),
    Schema.Literal("m5n.12xlarge"),
    Schema.Literal("m5n.16xlarge"),
    Schema.Literal("m5n.24xlarge"),
    Schema.Literal("m5n.metal"),
    Schema.Literal("m5zn.large"),
    Schema.Literal("m5zn.xlarge"),
    Schema.Literal("m5zn.2xlarge"),
    Schema.Literal("m5zn.3xlarge"),
    Schema.Literal("m5zn.6xlarge"),
    Schema.Literal("m5zn.12xlarge"),
    Schema.Literal("m5zn.metal"),
    Schema.Literal("m6a.large"),
    Schema.Literal("m6a.xlarge"),
    Schema.Literal("m6a.2xlarge"),
    Schema.Literal("m6a.4xlarge"),
    Schema.Literal("m6a.8xlarge"),
    Schema.Literal("m6a.12xlarge"),
    Schema.Literal("m6a.16xlarge"),
    Schema.Literal("m6a.24xlarge"),
    Schema.Literal("m6a.32xlarge"),
    Schema.Literal("m6a.48xlarge"),
    Schema.Literal("m6g.metal"),
    Schema.Literal("m6g.medium"),
    Schema.Literal("m6g.large"),
    Schema.Literal("m6g.xlarge"),
    Schema.Literal("m6g.2xlarge"),
    Schema.Literal("m6g.4xlarge"),
    Schema.Literal("m6g.8xlarge"),
    Schema.Literal("m6g.12xlarge"),
    Schema.Literal("m6g.16xlarge"),
    Schema.Literal("m6gd.metal"),
    Schema.Literal("m6gd.medium"),
    Schema.Literal("m6gd.large"),
    Schema.Literal("m6gd.xlarge"),
    Schema.Literal("m6gd.2xlarge"),
    Schema.Literal("m6gd.4xlarge"),
    Schema.Literal("m6gd.8xlarge"),
    Schema.Literal("m6gd.12xlarge"),
    Schema.Literal("m6gd.16xlarge"),
    Schema.Literal("m6i.large"),
    Schema.Literal("m6i.xlarge"),
    Schema.Literal("m6i.2xlarge"),
    Schema.Literal("m6i.4xlarge"),
    Schema.Literal("m6i.8xlarge"),
    Schema.Literal("m6i.12xlarge"),
    Schema.Literal("m6i.16xlarge"),
    Schema.Literal("m6i.24xlarge"),
    Schema.Literal("m6i.32xlarge"),
    Schema.Literal("m6i.metal"),
    Schema.Literal("mac1.metal"),
    Schema.Literal("p2.xlarge"),
    Schema.Literal("p2.8xlarge"),
    Schema.Literal("p2.16xlarge"),
    Schema.Literal("p3.2xlarge"),
    Schema.Literal("p3.8xlarge"),
    Schema.Literal("p3.16xlarge"),
    Schema.Literal("p3dn.24xlarge"),
    Schema.Literal("p4d.24xlarge"),
    Schema.Literal("r3.large"),
    Schema.Literal("r3.xlarge"),
    Schema.Literal("r3.2xlarge"),
    Schema.Literal("r3.4xlarge"),
    Schema.Literal("r3.8xlarge"),
    Schema.Literal("r4.large"),
    Schema.Literal("r4.xlarge"),
    Schema.Literal("r4.2xlarge"),
    Schema.Literal("r4.4xlarge"),
    Schema.Literal("r4.8xlarge"),
    Schema.Literal("r4.16xlarge"),
    Schema.Literal("r5.large"),
    Schema.Literal("r5.xlarge"),
    Schema.Literal("r5.2xlarge"),
    Schema.Literal("r5.4xlarge"),
    Schema.Literal("r5.8xlarge"),
    Schema.Literal("r5.12xlarge"),
    Schema.Literal("r5.16xlarge"),
    Schema.Literal("r5.24xlarge"),
    Schema.Literal("r5.metal"),
    Schema.Literal("r5a.large"),
    Schema.Literal("r5a.xlarge"),
    Schema.Literal("r5a.2xlarge"),
    Schema.Literal("r5a.4xlarge"),
    Schema.Literal("r5a.8xlarge"),
    Schema.Literal("r5a.12xlarge"),
    Schema.Literal("r5a.16xlarge"),
    Schema.Literal("r5a.24xlarge"),
    Schema.Literal("r5ad.large"),
    Schema.Literal("r5ad.xlarge"),
    Schema.Literal("r5ad.2xlarge"),
    Schema.Literal("r5ad.4xlarge"),
    Schema.Literal("r5ad.8xlarge"),
    Schema.Literal("r5ad.12xlarge"),
    Schema.Literal("r5ad.16xlarge"),
    Schema.Literal("r5ad.24xlarge"),
    Schema.Literal("r5b.large"),
    Schema.Literal("r5b.xlarge"),
    Schema.Literal("r5b.2xlarge"),
    Schema.Literal("r5b.4xlarge"),
    Schema.Literal("r5b.8xlarge"),
    Schema.Literal("r5b.12xlarge"),
    Schema.Literal("r5b.16xlarge"),
    Schema.Literal("r5b.24xlarge"),
    Schema.Literal("r5b.metal"),
    Schema.Literal("r5d.large"),
    Schema.Literal("r5d.xlarge"),
    Schema.Literal("r5d.2xlarge"),
    Schema.Literal("r5d.4xlarge"),
    Schema.Literal("r5d.8xlarge"),
    Schema.Literal("r5d.12xlarge"),
    Schema.Literal("r5d.16xlarge"),
    Schema.Literal("r5d.24xlarge"),
    Schema.Literal("r5d.metal"),
    Schema.Literal("r5dn.large"),
    Schema.Literal("r5dn.xlarge"),
    Schema.Literal("r5dn.2xlarge"),
    Schema.Literal("r5dn.4xlarge"),
    Schema.Literal("r5dn.8xlarge"),
    Schema.Literal("r5dn.12xlarge"),
    Schema.Literal("r5dn.16xlarge"),
    Schema.Literal("r5dn.24xlarge"),
    Schema.Literal("r5dn.metal"),
    Schema.Literal("r5n.large"),
    Schema.Literal("r5n.xlarge"),
    Schema.Literal("r5n.2xlarge"),
    Schema.Literal("r5n.4xlarge"),
    Schema.Literal("r5n.8xlarge"),
    Schema.Literal("r5n.12xlarge"),
    Schema.Literal("r5n.16xlarge"),
    Schema.Literal("r5n.24xlarge"),
    Schema.Literal("r5n.metal"),
    Schema.Literal("r6g.medium"),
    Schema.Literal("r6g.large"),
    Schema.Literal("r6g.xlarge"),
    Schema.Literal("r6g.2xlarge"),
    Schema.Literal("r6g.4xlarge"),
    Schema.Literal("r6g.8xlarge"),
    Schema.Literal("r6g.12xlarge"),
    Schema.Literal("r6g.16xlarge"),
    Schema.Literal("r6g.metal"),
    Schema.Literal("r6gd.medium"),
    Schema.Literal("r6gd.large"),
    Schema.Literal("r6gd.xlarge"),
    Schema.Literal("r6gd.2xlarge"),
    Schema.Literal("r6gd.4xlarge"),
    Schema.Literal("r6gd.8xlarge"),
    Schema.Literal("r6gd.12xlarge"),
    Schema.Literal("r6gd.16xlarge"),
    Schema.Literal("r6gd.metal"),
    Schema.Literal("r6i.large"),
    Schema.Literal("r6i.xlarge"),
    Schema.Literal("r6i.2xlarge"),
    Schema.Literal("r6i.4xlarge"),
    Schema.Literal("r6i.8xlarge"),
    Schema.Literal("r6i.12xlarge"),
    Schema.Literal("r6i.16xlarge"),
    Schema.Literal("r6i.24xlarge"),
    Schema.Literal("r6i.32xlarge"),
    Schema.Literal("r6i.metal"),
    Schema.Literal("t1.micro"),
    Schema.Literal("t2.nano"),
    Schema.Literal("t2.micro"),
    Schema.Literal("t2.small"),
    Schema.Literal("t2.medium"),
    Schema.Literal("t2.large"),
    Schema.Literal("t2.xlarge"),
    Schema.Literal("t2.2xlarge"),
    Schema.Literal("t3.nano"),
    Schema.Literal("t3.micro"),
    Schema.Literal("t3.small"),
    Schema.Literal("t3.medium"),
    Schema.Literal("t3.large"),
    Schema.Literal("t3.xlarge"),
    Schema.Literal("t3.2xlarge"),
    Schema.Literal("t3a.nano"),
    Schema.Literal("t3a.micro"),
    Schema.Literal("t3a.small"),
    Schema.Literal("t3a.medium"),
    Schema.Literal("t3a.large"),
    Schema.Literal("t3a.xlarge"),
    Schema.Literal("t3a.2xlarge"),
    Schema.Literal("t4g.nano"),
    Schema.Literal("t4g.micro"),
    Schema.Literal("t4g.small"),
    Schema.Literal("t4g.medium"),
    Schema.Literal("t4g.large"),
    Schema.Literal("t4g.xlarge"),
    Schema.Literal("t4g.2xlarge"),
    Schema.Literal("u-6tb1.56xlarge"),
    Schema.Literal("u-6tb1.112xlarge"),
    Schema.Literal("u-9tb1.112xlarge"),
    Schema.Literal("u-12tb1.112xlarge"),
    Schema.Literal("u-6tb1.metal"),
    Schema.Literal("u-9tb1.metal"),
    Schema.Literal("u-12tb1.metal"),
    Schema.Literal("u-18tb1.metal"),
    Schema.Literal("u-24tb1.metal"),
    Schema.Literal("vt1.3xlarge"),
    Schema.Literal("vt1.6xlarge"),
    Schema.Literal("vt1.24xlarge"),
    Schema.Literal("x1.16xlarge"),
    Schema.Literal("x1.32xlarge"),
    Schema.Literal("x1e.xlarge"),
    Schema.Literal("x1e.2xlarge"),
    Schema.Literal("x1e.4xlarge"),
    Schema.Literal("x1e.8xlarge"),
    Schema.Literal("x1e.16xlarge"),
    Schema.Literal("x1e.32xlarge"),
    Schema.Literal("x2iezn.2xlarge"),
    Schema.Literal("x2iezn.4xlarge"),
    Schema.Literal("x2iezn.6xlarge"),
    Schema.Literal("x2iezn.8xlarge"),
    Schema.Literal("x2iezn.12xlarge"),
    Schema.Literal("x2iezn.metal"),
    Schema.Literal("x2gd.medium"),
    Schema.Literal("x2gd.large"),
    Schema.Literal("x2gd.xlarge"),
    Schema.Literal("x2gd.2xlarge"),
    Schema.Literal("x2gd.4xlarge"),
    Schema.Literal("x2gd.8xlarge"),
    Schema.Literal("x2gd.12xlarge"),
    Schema.Literal("x2gd.16xlarge"),
    Schema.Literal("x2gd.metal"),
    Schema.Literal("z1d.large"),
    Schema.Literal("z1d.xlarge"),
    Schema.Literal("z1d.2xlarge"),
    Schema.Literal("z1d.3xlarge"),
    Schema.Literal("z1d.6xlarge"),
    Schema.Literal("z1d.12xlarge"),
    Schema.Literal("z1d.metal"),
    Schema.Literal("x2idn.16xlarge"),
    Schema.Literal("x2idn.24xlarge"),
    Schema.Literal("x2idn.32xlarge"),
    Schema.Literal("x2iedn.xlarge"),
    Schema.Literal("x2iedn.2xlarge"),
    Schema.Literal("x2iedn.4xlarge"),
    Schema.Literal("x2iedn.8xlarge"),
    Schema.Literal("x2iedn.16xlarge"),
    Schema.Literal("x2iedn.24xlarge"),
    Schema.Literal("x2iedn.32xlarge"),
    Schema.Literal("c6a.large"),
    Schema.Literal("c6a.xlarge"),
    Schema.Literal("c6a.2xlarge"),
    Schema.Literal("c6a.4xlarge"),
    Schema.Literal("c6a.8xlarge"),
    Schema.Literal("c6a.12xlarge"),
    Schema.Literal("c6a.16xlarge"),
    Schema.Literal("c6a.24xlarge"),
    Schema.Literal("c6a.32xlarge"),
    Schema.Literal("c6a.48xlarge"),
    Schema.Literal("c6a.metal"),
    Schema.Literal("m6a.metal"),
    Schema.Literal("i4i.large"),
    Schema.Literal("i4i.xlarge"),
    Schema.Literal("i4i.2xlarge"),
    Schema.Literal("i4i.4xlarge"),
    Schema.Literal("i4i.8xlarge"),
    Schema.Literal("i4i.16xlarge"),
    Schema.Literal("i4i.32xlarge"),
    Schema.Literal("i4i.metal"),
    Schema.Literal("x2idn.metal"),
    Schema.Literal("x2iedn.metal"),
    Schema.Literal("c7g.medium"),
    Schema.Literal("c7g.large"),
    Schema.Literal("c7g.xlarge"),
    Schema.Literal("c7g.2xlarge"),
    Schema.Literal("c7g.4xlarge"),
    Schema.Literal("c7g.8xlarge"),
    Schema.Literal("c7g.12xlarge"),
    Schema.Literal("c7g.16xlarge"),
    Schema.Literal("mac2.metal"),
    Schema.Literal("c6id.large"),
    Schema.Literal("c6id.xlarge"),
    Schema.Literal("c6id.2xlarge"),
    Schema.Literal("c6id.4xlarge"),
    Schema.Literal("c6id.8xlarge"),
    Schema.Literal("c6id.12xlarge"),
    Schema.Literal("c6id.16xlarge"),
    Schema.Literal("c6id.24xlarge"),
    Schema.Literal("c6id.32xlarge"),
    Schema.Literal("c6id.metal"),
    Schema.Literal("m6id.large"),
    Schema.Literal("m6id.xlarge"),
    Schema.Literal("m6id.2xlarge"),
    Schema.Literal("m6id.4xlarge"),
    Schema.Literal("m6id.8xlarge"),
    Schema.Literal("m6id.12xlarge"),
    Schema.Literal("m6id.16xlarge"),
    Schema.Literal("m6id.24xlarge"),
    Schema.Literal("m6id.32xlarge"),
    Schema.Literal("m6id.metal"),
    Schema.Literal("r6id.large"),
    Schema.Literal("r6id.xlarge"),
    Schema.Literal("r6id.2xlarge"),
    Schema.Literal("r6id.4xlarge"),
    Schema.Literal("r6id.8xlarge"),
    Schema.Literal("r6id.12xlarge"),
    Schema.Literal("r6id.16xlarge"),
    Schema.Literal("r6id.24xlarge"),
    Schema.Literal("r6id.32xlarge"),
    Schema.Literal("r6id.metal"),
    Schema.Literal("r6a.large"),
    Schema.Literal("r6a.xlarge"),
    Schema.Literal("r6a.2xlarge"),
    Schema.Literal("r6a.4xlarge"),
    Schema.Literal("r6a.8xlarge"),
    Schema.Literal("r6a.12xlarge"),
    Schema.Literal("r6a.16xlarge"),
    Schema.Literal("r6a.24xlarge"),
    Schema.Literal("r6a.32xlarge"),
    Schema.Literal("r6a.48xlarge"),
    Schema.Literal("r6a.metal"),
    Schema.Literal("p4de.24xlarge"),
    Schema.Literal("u-3tb1.56xlarge"),
    Schema.Literal("u-18tb1.112xlarge"),
    Schema.Literal("u-24tb1.112xlarge"),
    Schema.Literal("trn1.2xlarge"),
    Schema.Literal("trn1.32xlarge"),
    Schema.Literal("hpc6id.32xlarge"),
    Schema.Literal("c6in.large"),
    Schema.Literal("c6in.xlarge"),
    Schema.Literal("c6in.2xlarge"),
    Schema.Literal("c6in.4xlarge"),
    Schema.Literal("c6in.8xlarge"),
    Schema.Literal("c6in.12xlarge"),
    Schema.Literal("c6in.16xlarge"),
    Schema.Literal("c6in.24xlarge"),
    Schema.Literal("c6in.32xlarge"),
    Schema.Literal("m6in.large"),
    Schema.Literal("m6in.xlarge"),
    Schema.Literal("m6in.2xlarge"),
    Schema.Literal("m6in.4xlarge"),
    Schema.Literal("m6in.8xlarge"),
    Schema.Literal("m6in.12xlarge"),
    Schema.Literal("m6in.16xlarge"),
    Schema.Literal("m6in.24xlarge"),
    Schema.Literal("m6in.32xlarge"),
    Schema.Literal("m6idn.large"),
    Schema.Literal("m6idn.xlarge"),
    Schema.Literal("m6idn.2xlarge"),
    Schema.Literal("m6idn.4xlarge"),
    Schema.Literal("m6idn.8xlarge"),
    Schema.Literal("m6idn.12xlarge"),
    Schema.Literal("m6idn.16xlarge"),
    Schema.Literal("m6idn.24xlarge"),
    Schema.Literal("m6idn.32xlarge"),
    Schema.Literal("r6in.large"),
    Schema.Literal("r6in.xlarge"),
    Schema.Literal("r6in.2xlarge"),
    Schema.Literal("r6in.4xlarge"),
    Schema.Literal("r6in.8xlarge"),
    Schema.Literal("r6in.12xlarge"),
    Schema.Literal("r6in.16xlarge"),
    Schema.Literal("r6in.24xlarge"),
    Schema.Literal("r6in.32xlarge"),
    Schema.Literal("r6idn.large"),
    Schema.Literal("r6idn.xlarge"),
    Schema.Literal("r6idn.2xlarge"),
    Schema.Literal("r6idn.4xlarge"),
    Schema.Literal("r6idn.8xlarge"),
    Schema.Literal("r6idn.12xlarge"),
    Schema.Literal("r6idn.16xlarge"),
    Schema.Literal("r6idn.24xlarge"),
    Schema.Literal("r6idn.32xlarge"),
    Schema.Literal("c7g.metal"),
    Schema.Literal("m7g.medium"),
    Schema.Literal("m7g.large"),
    Schema.Literal("m7g.xlarge"),
    Schema.Literal("m7g.2xlarge"),
    Schema.Literal("m7g.4xlarge"),
    Schema.Literal("m7g.8xlarge"),
    Schema.Literal("m7g.12xlarge"),
    Schema.Literal("m7g.16xlarge"),
    Schema.Literal("m7g.metal"),
    Schema.Literal("r7g.medium"),
    Schema.Literal("r7g.large"),
    Schema.Literal("r7g.xlarge"),
    Schema.Literal("r7g.2xlarge"),
    Schema.Literal("r7g.4xlarge"),
    Schema.Literal("r7g.8xlarge"),
    Schema.Literal("r7g.12xlarge"),
    Schema.Literal("r7g.16xlarge"),
    Schema.Literal("r7g.metal"),
    Schema.Literal("c6in.metal"),
    Schema.Literal("m6in.metal"),
    Schema.Literal("m6idn.metal"),
    Schema.Literal("r6in.metal"),
    Schema.Literal("r6idn.metal"),
    Schema.Literal("inf2.xlarge"),
    Schema.Literal("inf2.8xlarge"),
    Schema.Literal("inf2.24xlarge"),
    Schema.Literal("inf2.48xlarge"),
    Schema.Literal("trn1n.32xlarge"),
    Schema.Literal("i4g.large"),
    Schema.Literal("i4g.xlarge"),
    Schema.Literal("i4g.2xlarge"),
    Schema.Literal("i4g.4xlarge"),
    Schema.Literal("i4g.8xlarge"),
    Schema.Literal("i4g.16xlarge"),
    Schema.Literal("hpc7g.4xlarge"),
    Schema.Literal("hpc7g.8xlarge"),
    Schema.Literal("hpc7g.16xlarge"),
    Schema.Literal("c7gn.medium"),
    Schema.Literal("c7gn.large"),
    Schema.Literal("c7gn.xlarge"),
    Schema.Literal("c7gn.2xlarge"),
    Schema.Literal("c7gn.4xlarge"),
    Schema.Literal("c7gn.8xlarge"),
    Schema.Literal("c7gn.12xlarge"),
    Schema.Literal("c7gn.16xlarge"),
    Schema.Literal("p5.48xlarge"),
    Schema.Literal("m7i.large"),
    Schema.Literal("m7i.xlarge"),
    Schema.Literal("m7i.2xlarge"),
    Schema.Literal("m7i.4xlarge"),
    Schema.Literal("m7i.8xlarge"),
    Schema.Literal("m7i.12xlarge"),
    Schema.Literal("m7i.16xlarge"),
    Schema.Literal("m7i.24xlarge"),
    Schema.Literal("m7i.48xlarge"),
    Schema.Literal("m7i-flex.large"),
    Schema.Literal("m7i-flex.xlarge"),
    Schema.Literal("m7i-flex.2xlarge"),
    Schema.Literal("m7i-flex.4xlarge"),
    Schema.Literal("m7i-flex.8xlarge"),
    Schema.Literal("m7a.medium"),
    Schema.Literal("m7a.large"),
    Schema.Literal("m7a.xlarge"),
    Schema.Literal("m7a.2xlarge"),
    Schema.Literal("m7a.4xlarge"),
    Schema.Literal("m7a.8xlarge"),
    Schema.Literal("m7a.12xlarge"),
    Schema.Literal("m7a.16xlarge"),
    Schema.Literal("m7a.24xlarge"),
    Schema.Literal("m7a.32xlarge"),
    Schema.Literal("m7a.48xlarge"),
    Schema.Literal("m7a.metal-48xl"),
    Schema.Literal("hpc7a.12xlarge"),
    Schema.Literal("hpc7a.24xlarge"),
    Schema.Literal("hpc7a.48xlarge"),
    Schema.Literal("hpc7a.96xlarge"),
    Schema.Literal("c7gd.medium"),
    Schema.Literal("c7gd.large"),
    Schema.Literal("c7gd.xlarge"),
    Schema.Literal("c7gd.2xlarge"),
    Schema.Literal("c7gd.4xlarge"),
    Schema.Literal("c7gd.8xlarge"),
    Schema.Literal("c7gd.12xlarge"),
    Schema.Literal("c7gd.16xlarge"),
    Schema.Literal("m7gd.medium"),
    Schema.Literal("m7gd.large"),
    Schema.Literal("m7gd.xlarge"),
    Schema.Literal("m7gd.2xlarge"),
    Schema.Literal("m7gd.4xlarge"),
    Schema.Literal("m7gd.8xlarge"),
    Schema.Literal("m7gd.12xlarge"),
    Schema.Literal("m7gd.16xlarge"),
    Schema.Literal("r7gd.medium"),
    Schema.Literal("r7gd.large"),
    Schema.Literal("r7gd.xlarge"),
    Schema.Literal("r7gd.2xlarge"),
    Schema.Literal("r7gd.4xlarge"),
    Schema.Literal("r7gd.8xlarge"),
    Schema.Literal("r7gd.12xlarge"),
    Schema.Literal("r7gd.16xlarge"),
    Schema.Literal("r7a.medium"),
    Schema.Literal("r7a.large"),
    Schema.Literal("r7a.xlarge"),
    Schema.Literal("r7a.2xlarge"),
    Schema.Literal("r7a.4xlarge"),
    Schema.Literal("r7a.8xlarge"),
    Schema.Literal("r7a.12xlarge"),
    Schema.Literal("r7a.16xlarge"),
    Schema.Literal("r7a.24xlarge"),
    Schema.Literal("r7a.32xlarge"),
    Schema.Literal("r7a.48xlarge"),
    Schema.Literal("c7i.large"),
    Schema.Literal("c7i.xlarge"),
    Schema.Literal("c7i.2xlarge"),
    Schema.Literal("c7i.4xlarge"),
    Schema.Literal("c7i.8xlarge"),
    Schema.Literal("c7i.12xlarge"),
    Schema.Literal("c7i.16xlarge"),
    Schema.Literal("c7i.24xlarge"),
    Schema.Literal("c7i.48xlarge"),
    Schema.Literal("mac2-m2pro.metal"),
    Schema.Literal("r7iz.large"),
    Schema.Literal("r7iz.xlarge"),
    Schema.Literal("r7iz.2xlarge"),
    Schema.Literal("r7iz.4xlarge"),
    Schema.Literal("r7iz.8xlarge"),
    Schema.Literal("r7iz.12xlarge"),
    Schema.Literal("r7iz.16xlarge"),
    Schema.Literal("r7iz.32xlarge"),
    Schema.Literal("c7a.medium"),
    Schema.Literal("c7a.large"),
    Schema.Literal("c7a.xlarge"),
    Schema.Literal("c7a.2xlarge"),
    Schema.Literal("c7a.4xlarge"),
    Schema.Literal("c7a.8xlarge"),
    Schema.Literal("c7a.12xlarge"),
    Schema.Literal("c7a.16xlarge"),
    Schema.Literal("c7a.24xlarge"),
    Schema.Literal("c7a.32xlarge"),
    Schema.Literal("c7a.48xlarge"),
    Schema.Literal("c7a.metal-48xl"),
    Schema.Literal("r7a.metal-48xl"),
    Schema.Literal("r7i.large"),
    Schema.Literal("r7i.xlarge"),
    Schema.Literal("r7i.2xlarge"),
    Schema.Literal("r7i.4xlarge"),
    Schema.Literal("r7i.8xlarge"),
    Schema.Literal("r7i.12xlarge"),
    Schema.Literal("r7i.16xlarge"),
    Schema.Literal("r7i.24xlarge"),
    Schema.Literal("r7i.48xlarge"),
    Schema.Literal("dl2q.24xlarge"),
    Schema.Literal("mac2-m2.metal"),
    Schema.Literal("i4i.12xlarge"),
    Schema.Literal("i4i.24xlarge"),
    Schema.Literal("c7i.metal-24xl"),
    Schema.Literal("c7i.metal-48xl"),
    Schema.Literal("m7i.metal-24xl"),
    Schema.Literal("m7i.metal-48xl"),
    Schema.Literal("r7i.metal-24xl"),
    Schema.Literal("r7i.metal-48xl"),
    Schema.Literal("r7iz.metal-16xl"),
    Schema.Literal("r7iz.metal-32xl"),
    Schema.Literal("c7gd.metal"),
    Schema.Literal("m7gd.metal"),
    Schema.Literal("r7gd.metal"),
    Schema.Literal("g6.xlarge"),
    Schema.Literal("g6.2xlarge"),
    Schema.Literal("g6.4xlarge"),
    Schema.Literal("g6.8xlarge"),
    Schema.Literal("g6.12xlarge"),
    Schema.Literal("g6.16xlarge"),
    Schema.Literal("g6.24xlarge"),
    Schema.Literal("g6.48xlarge"),
    Schema.Literal("gr6.4xlarge"),
    Schema.Literal("gr6.8xlarge"),
    Schema.Literal("c7i-flex.large"),
    Schema.Literal("c7i-flex.xlarge"),
    Schema.Literal("c7i-flex.2xlarge"),
    Schema.Literal("c7i-flex.4xlarge"),
    Schema.Literal("c7i-flex.8xlarge"),
    Schema.Literal("u7i-12tb.224xlarge"),
    Schema.Literal("u7in-16tb.224xlarge"),
    Schema.Literal("u7in-24tb.224xlarge"),
    Schema.Literal("u7in-32tb.224xlarge"),
    Schema.Literal("u7ib-12tb.224xlarge"),
    Schema.Literal("c7gn.metal"),
    Schema.Literal("r8g.medium"),
    Schema.Literal("r8g.large"),
    Schema.Literal("r8g.xlarge"),
    Schema.Literal("r8g.2xlarge"),
    Schema.Literal("r8g.4xlarge"),
    Schema.Literal("r8g.8xlarge"),
    Schema.Literal("r8g.12xlarge"),
    Schema.Literal("r8g.16xlarge"),
    Schema.Literal("r8g.24xlarge"),
    Schema.Literal("r8g.48xlarge"),
    Schema.Literal("r8g.metal-24xl"),
    Schema.Literal("r8g.metal-48xl"),
    Schema.Literal("mac2-m1ultra.metal"),
    Schema.Literal("g6e.xlarge"),
    Schema.Literal("g6e.2xlarge"),
    Schema.Literal("g6e.4xlarge"),
    Schema.Literal("g6e.8xlarge"),
    Schema.Literal("g6e.12xlarge"),
    Schema.Literal("g6e.16xlarge"),
    Schema.Literal("g6e.24xlarge"),
    Schema.Literal("g6e.48xlarge"),
    Schema.Literal("c8g.medium"),
    Schema.Literal("c8g.large"),
    Schema.Literal("c8g.xlarge"),
    Schema.Literal("c8g.2xlarge"),
    Schema.Literal("c8g.4xlarge"),
    Schema.Literal("c8g.8xlarge"),
    Schema.Literal("c8g.12xlarge"),
    Schema.Literal("c8g.16xlarge"),
    Schema.Literal("c8g.24xlarge"),
    Schema.Literal("c8g.48xlarge"),
    Schema.Literal("c8g.metal-24xl"),
    Schema.Literal("c8g.metal-48xl"),
    Schema.Literal("m8g.medium"),
    Schema.Literal("m8g.large"),
    Schema.Literal("m8g.xlarge"),
    Schema.Literal("m8g.2xlarge"),
    Schema.Literal("m8g.4xlarge"),
    Schema.Literal("m8g.8xlarge"),
    Schema.Literal("m8g.12xlarge"),
    Schema.Literal("m8g.16xlarge"),
    Schema.Literal("m8g.24xlarge"),
    Schema.Literal("m8g.48xlarge"),
    Schema.Literal("m8g.metal-24xl"),
    Schema.Literal("m8g.metal-48xl"),
    Schema.Literal("x8g.medium"),
    Schema.Literal("x8g.large"),
    Schema.Literal("x8g.xlarge"),
    Schema.Literal("x8g.2xlarge"),
    Schema.Literal("x8g.4xlarge"),
    Schema.Literal("x8g.8xlarge"),
    Schema.Literal("x8g.12xlarge"),
    Schema.Literal("x8g.16xlarge"),
    Schema.Literal("x8g.24xlarge"),
    Schema.Literal("x8g.48xlarge"),
    Schema.Literal("x8g.metal-24xl"),
    Schema.Literal("x8g.metal-48xl"),
    Schema.Literal("i7ie.large"),
    Schema.Literal("i7ie.xlarge"),
    Schema.Literal("i7ie.2xlarge"),
    Schema.Literal("i7ie.3xlarge"),
    Schema.Literal("i7ie.6xlarge"),
    Schema.Literal("i7ie.12xlarge"),
    Schema.Literal("i7ie.18xlarge"),
    Schema.Literal("i7ie.24xlarge"),
    Schema.Literal("i7ie.48xlarge"),
    Schema.Literal("i8g.large"),
    Schema.Literal("i8g.xlarge"),
    Schema.Literal("i8g.2xlarge"),
    Schema.Literal("i8g.4xlarge"),
    Schema.Literal("i8g.8xlarge"),
    Schema.Literal("i8g.12xlarge"),
    Schema.Literal("i8g.16xlarge"),
    Schema.Literal("i8g.24xlarge"),
    Schema.Literal("i8g.metal-24xl"),
    Schema.Literal("u7i-6tb.112xlarge"),
    Schema.Literal("u7i-8tb.112xlarge"),
    Schema.Literal("u7inh-32tb.480xlarge"),
    Schema.Literal("p5e.48xlarge"),
    Schema.Literal("p5en.48xlarge"),
    Schema.Literal("f2.12xlarge"),
    Schema.Literal("f2.48xlarge"),
    Schema.Literal("trn2.48xlarge"),
    Schema.Literal("c7i-flex.12xlarge"),
    Schema.Literal("c7i-flex.16xlarge"),
    Schema.Literal("m7i-flex.12xlarge"),
    Schema.Literal("m7i-flex.16xlarge"),
    Schema.Literal("i7ie.metal-24xl"),
    Schema.Literal("i7ie.metal-48xl"),
    Schema.Literal("i8g.48xlarge"),
    Schema.Literal("c8gd.medium"),
    Schema.Literal("c8gd.large"),
    Schema.Literal("c8gd.xlarge"),
    Schema.Literal("c8gd.2xlarge"),
    Schema.Literal("c8gd.4xlarge"),
    Schema.Literal("c8gd.8xlarge"),
    Schema.Literal("c8gd.12xlarge"),
    Schema.Literal("c8gd.16xlarge"),
    Schema.Literal("c8gd.24xlarge"),
    Schema.Literal("c8gd.48xlarge"),
    Schema.Literal("c8gd.metal-24xl"),
    Schema.Literal("c8gd.metal-48xl"),
    Schema.Literal("i7i.large"),
    Schema.Literal("i7i.xlarge"),
    Schema.Literal("i7i.2xlarge"),
    Schema.Literal("i7i.4xlarge"),
    Schema.Literal("i7i.8xlarge"),
    Schema.Literal("i7i.12xlarge"),
    Schema.Literal("i7i.16xlarge"),
    Schema.Literal("i7i.24xlarge"),
    Schema.Literal("i7i.48xlarge"),
    Schema.Literal("i7i.metal-24xl"),
    Schema.Literal("i7i.metal-48xl"),
    Schema.Literal("p6-b200.48xlarge"),
    Schema.Literal("m8gd.medium"),
    Schema.Literal("m8gd.large"),
    Schema.Literal("m8gd.xlarge"),
    Schema.Literal("m8gd.2xlarge"),
    Schema.Literal("m8gd.4xlarge"),
    Schema.Literal("m8gd.8xlarge"),
    Schema.Literal("m8gd.12xlarge"),
    Schema.Literal("m8gd.16xlarge"),
    Schema.Literal("m8gd.24xlarge"),
    Schema.Literal("m8gd.48xlarge"),
    Schema.Literal("m8gd.metal-24xl"),
    Schema.Literal("m8gd.metal-48xl"),
    Schema.Literal("r8gd.medium"),
    Schema.Literal("r8gd.large"),
    Schema.Literal("r8gd.xlarge"),
    Schema.Literal("r8gd.2xlarge"),
    Schema.Literal("r8gd.4xlarge"),
    Schema.Literal("r8gd.8xlarge"),
    Schema.Literal("r8gd.12xlarge"),
    Schema.Literal("r8gd.16xlarge"),
    Schema.Literal("r8gd.24xlarge"),
    Schema.Literal("r8gd.48xlarge"),
    Schema.Literal("r8gd.metal-24xl"),
    Schema.Literal("r8gd.metal-48xl"),
    Schema.Literal("c8gn.medium"),
    Schema.Literal("c8gn.large"),
    Schema.Literal("c8gn.xlarge"),
    Schema.Literal("c8gn.2xlarge"),
    Schema.Literal("c8gn.4xlarge"),
    Schema.Literal("c8gn.8xlarge"),
    Schema.Literal("c8gn.12xlarge"),
    Schema.Literal("c8gn.16xlarge"),
    Schema.Literal("c8gn.24xlarge"),
    Schema.Literal("c8gn.48xlarge"),
    Schema.Literal("c8gn.metal-24xl"),
    Schema.Literal("c8gn.metal-48xl"),
    Schema.Literal("f2.6xlarge"),
    Schema.Literal("p6e-gb200.36xlarge"),
    Schema.Literal("g6f.large"),
    Schema.Literal("g6f.xlarge"),
    Schema.Literal("g6f.2xlarge"),
    Schema.Literal("g6f.4xlarge"),
    Schema.Literal("gr6f.4xlarge"),
    Schema.Literal("p5.4xlarge"),
    Schema.Literal("r8i.large"),
    Schema.Literal("r8i.xlarge"),
    Schema.Literal("r8i.2xlarge"),
    Schema.Literal("r8i.4xlarge"),
    Schema.Literal("r8i.8xlarge"),
    Schema.Literal("r8i.12xlarge"),
    Schema.Literal("r8i.16xlarge"),
    Schema.Literal("r8i.24xlarge"),
    Schema.Literal("r8i.32xlarge"),
    Schema.Literal("r8i.48xlarge"),
    Schema.Literal("r8i.96xlarge"),
    Schema.Literal("r8i.metal-48xl"),
    Schema.Literal("r8i.metal-96xl"),
    Schema.Literal("r8i-flex.large"),
    Schema.Literal("r8i-flex.xlarge"),
    Schema.Literal("r8i-flex.2xlarge"),
    Schema.Literal("r8i-flex.4xlarge"),
    Schema.Literal("r8i-flex.8xlarge"),
    Schema.Literal("r8i-flex.12xlarge"),
    Schema.Literal("r8i-flex.16xlarge"),
    Schema.Literal("m8i.large"),
    Schema.Literal("m8i.xlarge"),
    Schema.Literal("m8i.2xlarge"),
    Schema.Literal("m8i.4xlarge"),
    Schema.Literal("m8i.8xlarge"),
    Schema.Literal("m8i.12xlarge"),
    Schema.Literal("m8i.16xlarge"),
    Schema.Literal("m8i.24xlarge"),
    Schema.Literal("m8i.32xlarge"),
    Schema.Literal("m8i.48xlarge"),
    Schema.Literal("m8i.96xlarge"),
    Schema.Literal("m8i.metal-48xl"),
    Schema.Literal("m8i.metal-96xl"),
    Schema.Literal("m8i-flex.large"),
    Schema.Literal("m8i-flex.xlarge"),
    Schema.Literal("m8i-flex.2xlarge"),
    Schema.Literal("m8i-flex.4xlarge"),
    Schema.Literal("m8i-flex.8xlarge"),
    Schema.Literal("m8i-flex.12xlarge"),
    Schema.Literal("m8i-flex.16xlarge"),
    Schema.Literal("i8ge.large"),
    Schema.Literal("i8ge.xlarge"),
    Schema.Literal("i8ge.2xlarge"),
    Schema.Literal("i8ge.3xlarge"),
    Schema.Literal("i8ge.6xlarge"),
    Schema.Literal("i8ge.12xlarge"),
    Schema.Literal("i8ge.18xlarge"),
    Schema.Literal("i8ge.24xlarge"),
    Schema.Literal("i8ge.48xlarge"),
    Schema.Literal("i8ge.metal-24xl"),
    Schema.Literal("i8ge.metal-48xl"),
    Schema.Literal("mac-m4.metal"),
    Schema.Literal("mac-m4pro.metal"),
    Schema.Literal("r8gn.medium"),
    Schema.Literal("r8gn.large"),
    Schema.Literal("r8gn.xlarge"),
    Schema.Literal("r8gn.2xlarge"),
    Schema.Literal("r8gn.4xlarge"),
    Schema.Literal("r8gn.8xlarge"),
    Schema.Literal("r8gn.12xlarge"),
    Schema.Literal("r8gn.16xlarge"),
    Schema.Literal("r8gn.24xlarge"),
    Schema.Literal("r8gn.48xlarge"),
    Schema.Literal("r8gn.metal-24xl"),
    Schema.Literal("r8gn.metal-48xl"),
    Schema.Literal("c8i.large"),
    Schema.Literal("c8i.xlarge"),
    Schema.Literal("c8i.2xlarge"),
    Schema.Literal("c8i.4xlarge"),
    Schema.Literal("c8i.8xlarge"),
    Schema.Literal("c8i.12xlarge"),
    Schema.Literal("c8i.16xlarge"),
    Schema.Literal("c8i.24xlarge"),
    Schema.Literal("c8i.32xlarge"),
    Schema.Literal("c8i.48xlarge"),
    Schema.Literal("c8i.96xlarge"),
    Schema.Literal("c8i.metal-48xl"),
    Schema.Literal("c8i.metal-96xl"),
    Schema.Literal("c8i-flex.large"),
    Schema.Literal("c8i-flex.xlarge"),
    Schema.Literal("c8i-flex.2xlarge"),
    Schema.Literal("c8i-flex.4xlarge"),
    Schema.Literal("c8i-flex.8xlarge"),
    Schema.Literal("c8i-flex.12xlarge"),
    Schema.Literal("c8i-flex.16xlarge"),
    Schema.Literal("r8gb.medium"),
    Schema.Literal("r8gb.large"),
    Schema.Literal("r8gb.xlarge"),
    Schema.Literal("r8gb.2xlarge"),
    Schema.Literal("r8gb.4xlarge"),
    Schema.Literal("r8gb.8xlarge"),
    Schema.Literal("r8gb.12xlarge"),
    Schema.Literal("r8gb.16xlarge"),
    Schema.Literal("r8gb.24xlarge"),
    Schema.Literal("r8gb.metal-24xl"),
    Schema.Literal("m8a.medium"),
    Schema.Literal("m8a.large"),
    Schema.Literal("m8a.xlarge"),
    Schema.Literal("m8a.2xlarge"),
    Schema.Literal("m8a.4xlarge"),
    Schema.Literal("m8a.8xlarge"),
    Schema.Literal("m8a.12xlarge"),
    Schema.Literal("m8a.16xlarge"),
    Schema.Literal("m8a.24xlarge"),
    Schema.Literal("m8a.48xlarge"),
    Schema.Literal("m8a.metal-24xl"),
    Schema.Literal("m8a.metal-48xl"),
    Schema.Literal("trn2.3xlarge"),
    Schema.Literal("r8a.medium"),
    Schema.Literal("r8a.large"),
    Schema.Literal("r8a.xlarge"),
    Schema.Literal("r8a.2xlarge"),
    Schema.Literal("r8a.4xlarge"),
    Schema.Literal("r8a.8xlarge"),
    Schema.Literal("r8a.12xlarge"),
    Schema.Literal("r8a.16xlarge"),
    Schema.Literal("r8a.24xlarge"),
    Schema.Literal("r8a.48xlarge"),
    Schema.Literal("r8a.metal-24xl"),
    Schema.Literal("r8a.metal-48xl"),
    Schema.Literal("p6-b300.48xlarge"),
    Schema.Literal("c8a.medium"),
    Schema.Literal("c8a.large"),
    Schema.Literal("c8a.xlarge"),
    Schema.Literal("c8a.2xlarge"),
    Schema.Literal("c8a.4xlarge"),
    Schema.Literal("c8a.8xlarge"),
    Schema.Literal("c8a.12xlarge"),
    Schema.Literal("c8a.16xlarge"),
    Schema.Literal("c8a.24xlarge"),
    Schema.Literal("c8a.48xlarge"),
    Schema.Literal("c8a.metal-24xl"),
    Schema.Literal("c8a.metal-48xl"),
    Schema.Literal("c8gb.12xlarge"),
    Schema.Literal("c8gb.16xlarge"),
    Schema.Literal("c8gb.24xlarge"),
    Schema.Literal("c8gb.2xlarge"),
    Schema.Literal("c8gb.4xlarge"),
    Schema.Literal("c8gb.8xlarge"),
    Schema.Literal("c8gb.large"),
    Schema.Literal("c8gb.medium"),
    Schema.Literal("c8gb.metal-24xl"),
    Schema.Literal("c8gb.xlarge"),
    Schema.Literal("c8gb.48xlarge"),
    Schema.Literal("c8gb.metal-48xl"),
    Schema.Literal("m8gb.12xlarge"),
    Schema.Literal("m8gb.16xlarge"),
    Schema.Literal("m8gb.24xlarge"),
    Schema.Literal("m8gb.2xlarge"),
    Schema.Literal("m8gb.4xlarge"),
    Schema.Literal("m8gb.8xlarge"),
    Schema.Literal("m8gb.large"),
    Schema.Literal("m8gb.medium"),
    Schema.Literal("m8gb.xlarge"),
    Schema.Literal("m8gb.48xlarge"),
    Schema.Literal("m8gb.metal-24xl"),
    Schema.Literal("m8gb.metal-48xl"),
    Schema.Literal("m8gn.12xlarge"),
    Schema.Literal("m8gn.16xlarge"),
    Schema.Literal("m8gn.24xlarge"),
    Schema.Literal("m8gn.2xlarge"),
    Schema.Literal("m8gn.48xlarge"),
    Schema.Literal("m8gn.4xlarge"),
    Schema.Literal("m8gn.8xlarge"),
    Schema.Literal("m8gn.large"),
    Schema.Literal("m8gn.medium"),
    Schema.Literal("m8gn.xlarge"),
    Schema.Literal("m8gn.metal-24xl"),
    Schema.Literal("m8gn.metal-48xl"),
    Schema.Literal("x8aedz.12xlarge"),
    Schema.Literal("x8aedz.24xlarge"),
    Schema.Literal("x8aedz.3xlarge"),
    Schema.Literal("x8aedz.6xlarge"),
    Schema.Literal("x8aedz.large"),
    Schema.Literal("x8aedz.metal-12xl"),
    Schema.Literal("x8aedz.metal-24xl"),
    Schema.Literal("x8aedz.xlarge"),
    Schema.Literal("m8azn.medium"),
    Schema.Literal("m8azn.large"),
    Schema.Literal("m8azn.xlarge"),
    Schema.Literal("m8azn.3xlarge"),
    Schema.Literal("m8azn.6xlarge"),
    Schema.Literal("m8azn.12xlarge"),
    Schema.Literal("m8azn.24xlarge"),
    Schema.Literal("m8azn.metal-12xl"),
    Schema.Literal("m8azn.metal-24xl"),
    Schema.Literal("x8i.large"),
    Schema.Literal("x8i.xlarge"),
    Schema.Literal("x8i.2xlarge"),
    Schema.Literal("x8i.4xlarge"),
    Schema.Literal("x8i.8xlarge"),
    Schema.Literal("x8i.12xlarge"),
    Schema.Literal("x8i.16xlarge"),
    Schema.Literal("x8i.24xlarge"),
    Schema.Literal("x8i.32xlarge"),
    Schema.Literal("x8i.48xlarge"),
    Schema.Literal("x8i.64xlarge"),
    Schema.Literal("x8i.96xlarge"),
    Schema.Literal("x8i.metal-48xl"),
    Schema.Literal("x8i.metal-96xl"),
    Schema.Literal("mac-m4max.metal"),
    Schema.Literal("g7e.2xlarge"),
    Schema.Literal("g7e.4xlarge"),
    Schema.Literal("g7e.8xlarge"),
    Schema.Literal("g7e.12xlarge"),
    Schema.Literal("g7e.24xlarge"),
    Schema.Literal("g7e.48xlarge"),
    Schema.Literal("r8id.large"),
    Schema.Literal("r8id.xlarge"),
    Schema.Literal("r8id.2xlarge"),
    Schema.Literal("r8id.4xlarge"),
    Schema.Literal("r8id.8xlarge"),
    Schema.Literal("r8id.12xlarge"),
    Schema.Literal("r8id.16xlarge"),
    Schema.Literal("r8id.24xlarge"),
    Schema.Literal("r8id.32xlarge"),
    Schema.Literal("r8id.48xlarge"),
    Schema.Literal("r8id.96xlarge"),
    Schema.Literal("r8id.metal-48xl"),
    Schema.Literal("r8id.metal-96xl"),
    Schema.Literal("c8id.large"),
    Schema.Literal("c8id.xlarge"),
    Schema.Literal("c8id.2xlarge"),
    Schema.Literal("c8id.4xlarge"),
    Schema.Literal("c8id.8xlarge"),
    Schema.Literal("c8id.12xlarge"),
    Schema.Literal("c8id.16xlarge"),
    Schema.Literal("c8id.24xlarge"),
    Schema.Literal("c8id.32xlarge"),
    Schema.Literal("c8id.48xlarge"),
    Schema.Literal("c8id.96xlarge"),
    Schema.Literal("c8id.metal-48xl"),
    Schema.Literal("c8id.metal-96xl"),
    Schema.Literal("m8id.large"),
    Schema.Literal("m8id.xlarge"),
    Schema.Literal("m8id.2xlarge"),
    Schema.Literal("m8id.4xlarge"),
    Schema.Literal("m8id.8xlarge"),
    Schema.Literal("m8id.12xlarge"),
    Schema.Literal("m8id.16xlarge"),
    Schema.Literal("m8id.24xlarge"),
    Schema.Literal("m8id.32xlarge"),
    Schema.Literal("m8id.48xlarge"),
    Schema.Literal("m8id.96xlarge"),
    Schema.Literal("m8id.metal-48xl"),
    Schema.Literal("m8id.metal-96xl"),
    Schema.Literal("hpc8a.96xlarge"),
    Schema.Literal("c8in.large"),
    Schema.Literal("c8in.xlarge"),
    Schema.Literal("c8in.2xlarge"),
    Schema.Literal("c8in.4xlarge"),
    Schema.Literal("c8in.8xlarge"),
    Schema.Literal("c8in.12xlarge"),
    Schema.Literal("c8in.16xlarge"),
    Schema.Literal("c8in.24xlarge"),
    Schema.Literal("c8in.32xlarge"),
    Schema.Literal("c8in.48xlarge"),
    Schema.Literal("c8in.96xlarge"),
    Schema.Literal("c8in.metal-48xl"),
    Schema.Literal("c8in.metal-96xl"),
    Schema.Literal("c8ib.large"),
    Schema.Literal("c8ib.xlarge"),
    Schema.Literal("c8ib.2xlarge"),
    Schema.Literal("c8ib.4xlarge"),
    Schema.Literal("c8ib.8xlarge"),
    Schema.Literal("c8ib.12xlarge"),
    Schema.Literal("c8ib.16xlarge"),
    Schema.Literal("c8ib.24xlarge"),
    Schema.Literal("c8ib.32xlarge"),
    Schema.Literal("c8ib.48xlarge"),
    Schema.Literal("c8ib.96xlarge"),
    Schema.Literal("c8ib.metal-48xl"),
    Schema.Literal("c8ib.metal-96xl"),
    Schema.Literal("r8in.large"),
    Schema.Literal("r8in.xlarge"),
    Schema.Literal("r8in.2xlarge"),
    Schema.Literal("r8in.4xlarge"),
    Schema.Literal("r8in.8xlarge"),
    Schema.Literal("r8in.12xlarge"),
    Schema.Literal("r8in.16xlarge"),
    Schema.Literal("r8in.24xlarge"),
    Schema.Literal("r8in.32xlarge"),
    Schema.Literal("r8in.48xlarge"),
    Schema.Literal("r8in.96xlarge"),
    Schema.Literal("r8ib.large"),
    Schema.Literal("r8ib.xlarge"),
    Schema.Literal("r8ib.2xlarge"),
    Schema.Literal("r8ib.4xlarge"),
    Schema.Literal("r8ib.8xlarge"),
    Schema.Literal("r8ib.12xlarge"),
    Schema.Literal("r8ib.16xlarge"),
    Schema.Literal("r8ib.24xlarge"),
    Schema.Literal("r8ib.32xlarge"),
    Schema.Literal("r8ib.48xlarge"),
    Schema.Literal("r8ib.96xlarge"),
    Schema.Literal("m8in.large"),
    Schema.Literal("m8in.xlarge"),
    Schema.Literal("m8in.2xlarge"),
    Schema.Literal("m8in.4xlarge"),
    Schema.Literal("m8in.8xlarge"),
    Schema.Literal("m8in.12xlarge"),
    Schema.Literal("m8in.16xlarge"),
    Schema.Literal("m8in.24xlarge"),
    Schema.Literal("m8in.32xlarge"),
    Schema.Literal("m8in.48xlarge"),
    Schema.Literal("m8in.96xlarge"),
    Schema.Literal("m8ib.large"),
    Schema.Literal("m8ib.xlarge"),
    Schema.Literal("m8ib.2xlarge"),
    Schema.Literal("m8ib.4xlarge"),
    Schema.Literal("m8ib.8xlarge"),
    Schema.Literal("m8ib.12xlarge"),
    Schema.Literal("m8ib.16xlarge"),
    Schema.Literal("m8ib.24xlarge"),
    Schema.Literal("m8ib.32xlarge"),
    Schema.Literal("m8ib.48xlarge"),
    Schema.Literal("m8ib.96xlarge"),
    Schema.Literal("m8ine.large"),
    Schema.Literal("m8ine.xlarge"),
    Schema.Literal("m8ine.2xlarge"),
    Schema.Literal("m8ine.4xlarge"),
    Schema.Literal("m8ine.8xlarge"),
    Schema.Literal("m8ine.12xlarge"),
    Schema.Literal("c8ine.large"),
    Schema.Literal("c8ine.xlarge"),
    Schema.Literal("c8ine.2xlarge"),
    Schema.Literal("c8ine.4xlarge"),
    Schema.Literal("c8ine.8xlarge"),
    Schema.Literal("c8ine.12xlarge"),
    Schema.Literal("m8idn.large"),
    Schema.Literal("m8idn.xlarge"),
    Schema.Literal("m8idn.2xlarge"),
    Schema.Literal("m8idn.4xlarge"),
    Schema.Literal("m8idn.8xlarge"),
    Schema.Literal("m8idn.12xlarge"),
    Schema.Literal("m8idn.16xlarge"),
    Schema.Literal("m8idn.24xlarge"),
    Schema.Literal("m8idn.32xlarge"),
    Schema.Literal("m8idn.48xlarge"),
    Schema.Literal("m8idn.96xlarge"),
    Schema.Literal("r8idn.large"),
    Schema.Literal("r8idn.xlarge"),
    Schema.Literal("r8idn.2xlarge"),
    Schema.Literal("r8idn.4xlarge"),
    Schema.Literal("r8idn.8xlarge"),
    Schema.Literal("r8idn.12xlarge"),
    Schema.Literal("r8idn.16xlarge"),
    Schema.Literal("r8idn.24xlarge"),
    Schema.Literal("r8idn.32xlarge"),
    Schema.Literal("r8idn.48xlarge"),
    Schema.Literal("r8idn.96xlarge"),
    Schema.Literal("m8idb.large"),
    Schema.Literal("m8idb.xlarge"),
    Schema.Literal("m8idb.2xlarge"),
    Schema.Literal("m8idb.4xlarge"),
    Schema.Literal("m8idb.8xlarge"),
    Schema.Literal("m8idb.12xlarge"),
    Schema.Literal("m8idb.16xlarge"),
    Schema.Literal("m8idb.24xlarge"),
    Schema.Literal("m8idb.32xlarge"),
    Schema.Literal("m8idb.48xlarge"),
    Schema.Literal("m8idb.96xlarge"),
    Schema.Literal("r8idb.large"),
    Schema.Literal("r8idb.xlarge"),
    Schema.Literal("r8idb.2xlarge"),
    Schema.Literal("r8idb.4xlarge"),
    Schema.Literal("r8idb.8xlarge"),
    Schema.Literal("r8idb.12xlarge"),
    Schema.Literal("r8idb.16xlarge"),
    Schema.Literal("r8idb.24xlarge"),
    Schema.Literal("r8idb.32xlarge"),
    Schema.Literal("r8idb.48xlarge"),
    Schema.Literal("r8idb.96xlarge"),
    Schema.Literal("mac-m3ultra.metal"),
    Schema.Literal("m9g.large"),
    Schema.Literal("m9g.xlarge"),
    Schema.Literal("m9g.2xlarge"),
    Schema.Literal("m9g.4xlarge"),
    Schema.Literal("m9g.8xlarge"),
    Schema.Literal("m9g.12xlarge"),
    Schema.Literal("m9g.16xlarge"),
    Schema.Literal("m9g.24xlarge"),
    Schema.Literal("m9g.48xlarge"),
    Schema.Literal("m9g.metal-24xl"),
    Schema.Literal("m9g.metal-48xl"),
    Schema.Literal("m9gd.large"),
    Schema.Literal("m9gd.xlarge"),
    Schema.Literal("m9gd.2xlarge"),
    Schema.Literal("m9gd.4xlarge"),
    Schema.Literal("m9gd.8xlarge"),
    Schema.Literal("m9gd.12xlarge"),
    Schema.Literal("m9gd.16xlarge"),
    Schema.Literal("m9gd.24xlarge"),
    Schema.Literal("m9gd.48xlarge"),
    Schema.Literal("m9gd.metal-24xl"),
    Schema.Literal("m9gd.metal-48xl"),
    Schema.Literal("r8in.metal-48xl"),
    Schema.Literal("r8in.metal-96xl"),
    Schema.Literal("r8ib.metal-48xl"),
    Schema.Literal("r8ib.metal-96xl"),
    Schema.Literal("r8idn.metal-48xl"),
    Schema.Literal("r8idn.metal-96xl"),
    Schema.Literal("r8idb.metal-48xl"),
    Schema.Literal("r8idb.metal-96xl"),
    Schema.Literal("m8in.metal-48xl"),
    Schema.Literal("m8in.metal-96xl"),
    Schema.Literal("m8ib.metal-48xl"),
    Schema.Literal("m8ib.metal-96xl"),
    Schema.Literal("m8idn.metal-48xl"),
    Schema.Literal("m8idn.metal-96xl"),
    Schema.Literal("m8idb.metal-48xl"),
    Schema.Literal("m8idb.metal-96xl"),
    Schema.Literal("g7.2xlarge"),
    Schema.Literal("g7.4xlarge"),
    Schema.Literal("g7.8xlarge"),
    Schema.Literal("g7.12xlarge"),
    Schema.Literal("g7.24xlarge"),
    Schema.Literal("g7.48xlarge"),
    Schema.Literal("c9g.medium"),
    Schema.Literal("c9g.large"),
    Schema.Literal("c9g.xlarge"),
    Schema.Literal("c9g.2xlarge"),
    Schema.Literal("c9g.4xlarge"),
    Schema.Literal("c9g.8xlarge"),
    Schema.Literal("c9g.12xlarge"),
    Schema.Literal("c9g.16xlarge"),
    Schema.Literal("c9g.24xlarge"),
    Schema.Literal("c9g.48xlarge"),
    Schema.Literal("c9g.metal-48xl"),
    Schema.Literal("c9gd.medium"),
    Schema.Literal("c9gd.large"),
    Schema.Literal("c9gd.xlarge"),
    Schema.Literal("c9gd.2xlarge"),
    Schema.Literal("c9gd.4xlarge"),
    Schema.Literal("c9gd.8xlarge"),
    Schema.Literal("c9gd.12xlarge"),
    Schema.Literal("c9gd.16xlarge"),
    Schema.Literal("c9gd.24xlarge"),
    Schema.Literal("c9gd.48xlarge"),
    Schema.Literal("c9gd.metal-48xl"),
    Schema.Literal("r9g.medium"),
    Schema.Literal("r9g.large"),
    Schema.Literal("r9g.xlarge"),
    Schema.Literal("r9g.2xlarge"),
    Schema.Literal("r9g.4xlarge"),
    Schema.Literal("r9g.8xlarge"),
    Schema.Literal("r9g.12xlarge"),
    Schema.Literal("r9g.16xlarge"),
    Schema.Literal("r9g.24xlarge"),
    Schema.Literal("r9g.48xlarge"),
    Schema.Literal("r9g.metal-48xl"),
    Schema.Literal("r9gd.medium"),
    Schema.Literal("r9gd.large"),
    Schema.Literal("r9gd.xlarge"),
    Schema.Literal("r9gd.2xlarge"),
    Schema.Literal("r9gd.4xlarge"),
    Schema.Literal("r9gd.8xlarge"),
    Schema.Literal("r9gd.12xlarge"),
    Schema.Literal("r9gd.16xlarge"),
    Schema.Literal("r9gd.24xlarge"),
    Schema.Literal("r9gd.48xlarge"),
    Schema.Literal("r9gd.metal-48xl"),
    Schema.Literal("m9g.medium"),
    Schema.Literal("t8i.nano"),
    Schema.Literal("t8i.micro"),
    Schema.Literal("t8i.small"),
    Schema.Literal("t8i.medium"),
    Schema.Literal("i8g.metal-48xl"),
    Schema.Literal("r8gb.48xlarge"),
    Schema.Literal("r8gb.metal-48xl"),
    Schema.Literal("m9gd.medium"),
    Schema.Literal("trn2u.48xlarge"),
  ]).annotate({ identifier: "InstanceType" }),
);

export type InstanceType = typeof InstanceType.Type;

export const CarrierGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "CarrierGatewayState" }),
);

export type CarrierGatewayState = typeof CarrierGatewayState.Type;

export const ClientVpnEndpointStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("pending-associate"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
      Schema.Literal("pending"),
    ]).annotate({ identifier: "ClientVpnEndpointStatusCode" }),
);

export type ClientVpnEndpointStatusCode =
  typeof ClientVpnEndpointStatusCode.Type;

export const ClientVpnRouteStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("creating"),
    Schema.Literal("active"),
    Schema.Literal("failed"),
    Schema.Literal("deleting"),
  ]).annotate({ identifier: "ClientVpnRouteStatusCode" }),
);

export type ClientVpnRouteStatusCode = typeof ClientVpnRouteStatusCode.Type;

export const SubnetState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("unavailable"),
    Schema.Literal("failed"),
    Schema.Literal("failed-insufficient-capacity"),
  ]).annotate({ identifier: "SubnetState" }),
);

export type SubnetState = typeof SubnetState.Type;

export const Tenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("dedicated"),
    Schema.Literal("host"),
  ]).annotate({ identifier: "Tenancy" }),
);

export type Tenancy = typeof Tenancy.Type;

export const VpcState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
  ]).annotate({ identifier: "VpcState" }),
);

export type VpcState = typeof VpcState.Type;

export const MacModificationTaskState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("successful"),
    Schema.Literal("failed"),
    Schema.Literal("in-progress"),
    Schema.Literal("pending"),
  ]).annotate({ identifier: "MacModificationTaskState" }),
);

export type MacModificationTaskState = typeof MacModificationTaskState.Type;

export const MacModificationTaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("sip-modification"),
    Schema.Literal("volume-ownership-delegation"),
  ]).annotate({ identifier: "MacModificationTaskType" }),
);

export type MacModificationTaskType = typeof MacModificationTaskType.Type;

export const InstanceLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("spot"),
    Schema.Literal("on-demand"),
    Schema.Literal("interruptible-capacity-reservation"),
    Schema.Literal("capacity-block"),
  ]).annotate({ identifier: "InstanceLifecycle" }),
);

export type InstanceLifecycle = typeof InstanceLifecycle.Type;

export const PlatformValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Windows").annotate({ identifier: "PlatformValues" }),
);

export type PlatformValues = typeof PlatformValues.Type;

export const Ec2InstanceConnectEndpointState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("create-in-progress"),
      Schema.Literal("create-complete"),
      Schema.Literal("create-failed"),
      Schema.Literal("delete-in-progress"),
      Schema.Literal("delete-complete"),
      Schema.Literal("delete-failed"),
      Schema.Literal("update-in-progress"),
      Schema.Literal("update-complete"),
      Schema.Literal("update-failed"),
    ]).annotate({ identifier: "Ec2InstanceConnectEndpointState" }),
);

export type Ec2InstanceConnectEndpointState =
  typeof Ec2InstanceConnectEndpointState.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("ipv6"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const ExportTaskState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("cancelling"),
    Schema.Literal("cancelled"),
    Schema.Literal("completed"),
  ]).annotate({ identifier: "ExportTaskState" }),
);

export type ExportTaskState = typeof ExportTaskState.Type;

export const IpamOperatingRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RegionName: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "IpamOperatingRegion" }),
      {
        RegionName: "regionName",
      },
    ),
  ),
);

export type IpamOperatingRegion = typeof IpamOperatingRegion.Type;

export const IpamState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("modify-in-progress"),
    Schema.Literal("modify-complete"),
    Schema.Literal("modify-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
    Schema.Literal("isolate-in-progress"),
    Schema.Literal("isolate-complete"),
    Schema.Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamState" }),
);

export type IpamState = typeof IpamState.Type;

export const IpamTier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("free"), Schema.Literal("advanced")]).annotate({
    identifier: "IpamTier",
  }),
);

export type IpamTier = typeof IpamTier.Type;

export const IpamMeteredAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipam-owner"),
    Schema.Literal("resource-owner"),
  ]).annotate({ identifier: "IpamMeteredAccount" }),
);

export type IpamMeteredAccount = typeof IpamMeteredAccount.Type;

export const TokenState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("valid"), Schema.Literal("expired")]).annotate({
    identifier: "TokenState",
  }),
);

export type TokenState = typeof TokenState.Type;

export const IpamExternalResourceVerificationTokenState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("create-in-progress"),
      Schema.Literal("create-complete"),
      Schema.Literal("create-failed"),
      Schema.Literal("delete-in-progress"),
      Schema.Literal("delete-complete"),
      Schema.Literal("delete-failed"),
    ]).annotate({ identifier: "IpamExternalResourceVerificationTokenState" }),
  );

export type IpamExternalResourceVerificationTokenState =
  typeof IpamExternalResourceVerificationTokenState.Type;

export const Rir = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ripe"),
    Schema.Literal("apnic"),
    Schema.Literal("arin"),
    Schema.Literal("lacnic"),
    Schema.Literal("nicbr"),
  ]).annotate({ identifier: "Rir" }),
);

export type Rir = typeof Rir.Type;

export const IpamInternetRegistryAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending-enable"),
      Schema.Literal("create-in-progress"),
      Schema.Literal("create-failed"),
      Schema.Literal("enable-in-progress"),
      Schema.Literal("enable-complete"),
      Schema.Literal("enable-failed"),
      Schema.Literal("disable-in-progress"),
      Schema.Literal("disable-complete"),
      Schema.Literal("disable-failed"),
      Schema.Literal("delete-in-progress"),
      Schema.Literal("delete-complete"),
      Schema.Literal("delete-failed"),
    ]).annotate({ identifier: "IpamInternetRegistryAssociationState" }),
  );

export type IpamInternetRegistryAssociationState =
  typeof IpamInternetRegistryAssociationState.Type;

export const IpamPolicyState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("modify-in-progress"),
    Schema.Literal("modify-complete"),
    Schema.Literal("modify-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
    Schema.Literal("isolate-in-progress"),
    Schema.Literal("isolate-complete"),
    Schema.Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamPolicyState" }),
);

export type IpamPolicyState = typeof IpamPolicyState.Type;

export const IpamScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("public"), Schema.Literal("private")]).annotate({
    identifier: "IpamScopeType",
  }),
);

export type IpamScopeType = typeof IpamScopeType.Type;

export const IpamPoolState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("modify-in-progress"),
    Schema.Literal("modify-complete"),
    Schema.Literal("modify-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
    Schema.Literal("isolate-in-progress"),
    Schema.Literal("isolate-complete"),
    Schema.Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamPoolState" }),
);

export type IpamPoolState = typeof IpamPoolState.Type;

export const AddressFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "AddressFamily",
  }),
);

export type AddressFamily = typeof AddressFamily.Type;

export const IpamResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Key: Schema.optionalKey(Schema.String),
        Value: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("ec2"),
    Schema.Literal("global-services"),
  ]).annotate({ identifier: "IpamPoolAwsService" }),
);

export type IpamPoolAwsService = typeof IpamPoolAwsService.Type;

export const IpamPoolPublicIpSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("amazon"), Schema.Literal("byoip")]).annotate({
    identifier: "IpamPoolPublicIpSource",
  }),
);

export type IpamPoolPublicIpSource = typeof IpamPoolPublicIpSource.Type;

export const IpamPrefixListResolverState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("create-in-progress"),
      Schema.Literal("create-complete"),
      Schema.Literal("create-failed"),
      Schema.Literal("modify-in-progress"),
      Schema.Literal("modify-complete"),
      Schema.Literal("modify-failed"),
      Schema.Literal("delete-in-progress"),
      Schema.Literal("delete-complete"),
      Schema.Literal("delete-failed"),
      Schema.Literal("isolate-in-progress"),
      Schema.Literal("isolate-complete"),
      Schema.Literal("restore-in-progress"),
    ]).annotate({ identifier: "IpamPrefixListResolverState" }),
);

export type IpamPrefixListResolverState =
  typeof IpamPrefixListResolverState.Type;

export const IpamPrefixListResolverVersionCreationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("success"),
      Schema.Literal("failure"),
    ]).annotate({ identifier: "IpamPrefixListResolverVersionCreationStatus" }),
  );

export type IpamPrefixListResolverVersionCreationStatus =
  typeof IpamPrefixListResolverVersionCreationStatus.Type;

export const IpamPrefixListResolverTargetState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("create-in-progress"),
      Schema.Literal("create-complete"),
      Schema.Literal("create-failed"),
      Schema.Literal("modify-in-progress"),
      Schema.Literal("modify-complete"),
      Schema.Literal("modify-failed"),
      Schema.Literal("sync-in-progress"),
      Schema.Literal("sync-complete"),
      Schema.Literal("sync-failed"),
      Schema.Literal("delete-in-progress"),
      Schema.Literal("delete-complete"),
      Schema.Literal("delete-failed"),
      Schema.Literal("isolate-in-progress"),
      Schema.Literal("isolate-complete"),
      Schema.Literal("restore-in-progress"),
    ]).annotate({ identifier: "IpamPrefixListResolverTargetState" }),
  );

export type IpamPrefixListResolverTargetState =
  typeof IpamPrefixListResolverTargetState.Type;

export const IpamResourceDiscoveryState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("modify-in-progress"),
    Schema.Literal("modify-complete"),
    Schema.Literal("modify-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
    Schema.Literal("isolate-in-progress"),
    Schema.Literal("isolate-complete"),
    Schema.Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamResourceDiscoveryState" }),
);

export type IpamResourceDiscoveryState = typeof IpamResourceDiscoveryState.Type;

export const IpamOrganizationalUnitExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          OrganizationsEntityPath: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("modify-in-progress"),
    Schema.Literal("modify-complete"),
    Schema.Literal("modify-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
    Schema.Literal("isolate-in-progress"),
    Schema.Literal("isolate-complete"),
    Schema.Literal("restore-in-progress"),
  ]).annotate({ identifier: "IpamScopeState" }),
);

export type IpamScopeState = typeof IpamScopeState.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("static"),
    Schema.Literal("propagated"),
  ]).annotate({ identifier: "LocalGatewayRouteType" }),
);

export type LocalGatewayRouteType = typeof LocalGatewayRouteType.Type;

export const LocalGatewayRouteState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("active"),
    Schema.Literal("blackhole"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "LocalGatewayRouteState" }),
);

export type LocalGatewayRouteState = typeof LocalGatewayRouteState.Type;

export const LocalGatewayRouteTableMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("direct-vpc-routing"),
    Schema.Literal("coip"),
  ]).annotate({ identifier: "LocalGatewayRouteTableMode" }),
);

export type LocalGatewayRouteTableMode = typeof LocalGatewayRouteTableMode.Type;

export const StateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({
      identifier: "LocalGatewayVirtualInterfaceConfigurationState",
    }),
  );

export type LocalGatewayVirtualInterfaceConfigurationState =
  typeof LocalGatewayVirtualInterfaceConfigurationState.Type;

export const LocalGatewayVirtualInterfaceGroupConfigurationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("incomplete"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({
      identifier: "LocalGatewayVirtualInterfaceGroupConfigurationState",
    }),
  );

export type LocalGatewayVirtualInterfaceGroupConfigurationState =
  typeof LocalGatewayVirtualInterfaceGroupConfigurationState.Type;

export const PrefixListState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("modify-in-progress"),
    Schema.Literal("modify-complete"),
    Schema.Literal("modify-failed"),
    Schema.Literal("restore-in-progress"),
    Schema.Literal("restore-complete"),
    Schema.Literal("restore-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
  ]).annotate({ identifier: "PrefixListState" }),
);

export type PrefixListState = typeof PrefixListState.Type;

export const ProvisionedBandwidth = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ProvisionTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Provisioned: Schema.optionalKey(Schema.String),
        RequestTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Requested: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("failed"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "NatGatewayState" }),
);

export type NatGatewayState = typeof NatGatewayState.Type;

export const ConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("private"), Schema.Literal("public")]).annotate({
    identifier: "ConnectivityType",
  }),
);

export type ConnectivityType = typeof ConnectivityType.Type;

export const AvailabilityMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("zonal"), Schema.Literal("regional")]).annotate({
    identifier: "AvailabilityMode",
  }),
);

export type AvailabilityMode = typeof AvailabilityMode.Type;

export const AutoScalingIpsState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AutoScalingIpsState" }),
);

export type AutoScalingIpsState = typeof AutoScalingIpsState.Type;

export const AutoProvisionZonesState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AutoProvisionZonesState" }),
);

export type AutoProvisionZonesState = typeof AutoProvisionZonesState.Type;

export const NetworkAclAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkAclAssociationId: Schema.optionalKey(Schema.String),
        NetworkAclId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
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
  Schema.Union([Schema.Literal("tcp"), Schema.Literal("udp")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol = typeof Protocol.Type;

export const NetworkInterfaceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AllocationId: Schema.optionalKey(Schema.String),
          AssociationId: Schema.optionalKey(Schema.String),
          IpOwnerId: Schema.optionalKey(Schema.String),
          PublicDnsName: Schema.optionalKey(Schema.String),
          PublicIp: Schema.optionalKey(Schema.String),
          CustomerOwnedIp: Schema.optionalKey(Schema.String),
          CarrierIp: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TcpEstablishedTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpStreamTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
  Schema.Union([
    Schema.Literal("interface"),
    Schema.Literal("natGateway"),
    Schema.Literal("efa"),
    Schema.Literal("efa-only"),
    Schema.Literal("trunk"),
    Schema.Literal("load_balancer"),
    Schema.Literal("network_load_balancer"),
    Schema.Literal("vpc_endpoint"),
    Schema.Literal("branch"),
    Schema.Literal("transit_gateway"),
    Schema.Literal("lambda"),
    Schema.Literal("quicksight"),
    Schema.Literal("global_accelerator_managed"),
    Schema.Literal("api_gateway_managed"),
    Schema.Literal("gateway_load_balancer"),
    Schema.Literal("gateway_load_balancer_endpoint"),
    Schema.Literal("iot_rules_managed"),
    Schema.Literal("aws_codestar_connections_managed"),
  ]).annotate({ identifier: "NetworkInterfaceType" }),
);

export type NetworkInterfaceType = typeof NetworkInterfaceType.Type;

export const NetworkInterfaceIpv6Address = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv6Address: Schema.optionalKey(Schema.String),
          PublicIpv6DnsName: Schema.optionalKey(Schema.String),
          IsPrimaryIpv6: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DnsHostnameType: Schema.optionalKey(Schema.String),
        PublicIpv4DnsName: Schema.optionalKey(Schema.String),
        PublicIpv6DnsName: Schema.optionalKey(Schema.String),
        PublicDualStackDnsName: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv6Prefix: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "Ipv6PrefixSpecification" }),
      {
        Ipv6Prefix: "ipv6Prefix",
      },
    ),
  ),
);

export type Ipv6PrefixSpecification = typeof Ipv6PrefixSpecification.Type;

export const NetworkInterfaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("associated"),
    Schema.Literal("attaching"),
    Schema.Literal("in-use"),
    Schema.Literal("detaching"),
  ]).annotate({ identifier: "NetworkInterfaceStatus" }),
);

export type NetworkInterfaceStatus = typeof NetworkInterfaceStatus.Type;

export const InterfacePermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INSTANCE-ATTACH"),
    Schema.Literal("EIP-ASSOCIATE"),
  ]).annotate({ identifier: "InterfacePermissionType" }),
);

export type InterfacePermissionType = typeof InterfacePermissionType.Type;

export const PlacementGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "PlacementGroupState" }),
);

export type PlacementGroupState = typeof PlacementGroupState.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cluster"),
    Schema.Literal("spread"),
    Schema.Literal("partition"),
    Schema.Literal("precision-time"),
  ]).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const SpreadLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("host"), Schema.Literal("rack")]).annotate({
    identifier: "SpreadLevel",
  }),
);

export type SpreadLevel = typeof SpreadLevel.Type;

export const ReplaceRootVolumeTaskState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("in-progress"),
    Schema.Literal("failing"),
    Schema.Literal("succeeded"),
    Schema.Literal("failed"),
    Schema.Literal("failed-detached"),
  ]).annotate({ identifier: "ReplaceRootVolumeTaskState" }),
);

export type ReplaceRootVolumeTaskState = typeof ReplaceRootVolumeTaskState.Type;

export const RouteServerState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("modifying"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "RouteServerState" }),
);

export type RouteServerState = typeof RouteServerState.Type;

export const RouteServerPersistRoutesState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("enabling"),
      Schema.Literal("enabled"),
      Schema.Literal("resetting"),
      Schema.Literal("disabling"),
      Schema.Literal("disabled"),
      Schema.Literal("modifying"),
    ]).annotate({ identifier: "RouteServerPersistRoutesState" }),
);

export type RouteServerPersistRoutesState =
  typeof RouteServerPersistRoutesState.Type;

export const RouteServerEndpointState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("failing"),
    Schema.Literal("failed"),
    Schema.Literal("delete-failed"),
  ]).annotate({ identifier: "RouteServerEndpointState" }),
);

export type RouteServerEndpointState = typeof RouteServerEndpointState.Type;

export const RouteServerPeerState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("failing"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "RouteServerPeerState" }),
);

export type RouteServerPeerState = typeof RouteServerPeerState.Type;

export const PropagatingVgw = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GatewayId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PropagatingVgw" }),
      {
        GatewayId: "gatewayId",
      },
    ),
  ),
);

export type PropagatingVgw = typeof PropagatingVgw.Type;

export const SecondaryNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("rdma").annotate({ identifier: "SecondaryNetworkType" }),
);

export type SecondaryNetworkType = typeof SecondaryNetworkType.Type;

export const SecondaryNetworkState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
  ]).annotate({ identifier: "SecondaryNetworkState" }),
);

export type SecondaryNetworkState = typeof SecondaryNetworkState.Type;

export const SecondarySubnetState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("create-in-progress"),
    Schema.Literal("create-complete"),
    Schema.Literal("create-failed"),
    Schema.Literal("delete-in-progress"),
    Schema.Literal("delete-complete"),
    Schema.Literal("delete-failed"),
  ]).annotate({ identifier: "SecondarySubnetState" }),
);

export type SecondarySubnetState = typeof SecondarySubnetState.Type;

export const SpotInstanceStateFault = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.Union([Schema.Literal("Active"), Schema.Literal("Inactive")]).annotate(
    { identifier: "DatafeedSubscriptionState" },
  ),
);

export type DatafeedSubscriptionState = typeof DatafeedSubscriptionState.Type;

export const SubnetCidrReservationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("prefix"), Schema.Literal("explicit")]).annotate(
    { identifier: "SubnetCidrReservationType" },
  ),
);

export type SubnetCidrReservationType = typeof SubnetCidrReservationType.Type;

export const TrafficMirrorNetworkService = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("amazon-dns").annotate({
      identifier: "TrafficMirrorNetworkService",
    }),
);

export type TrafficMirrorNetworkService =
  typeof TrafficMirrorNetworkService.Type;

export const TrafficDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ingress"), Schema.Literal("egress")]).annotate({
    identifier: "TrafficDirection",
  }),
);

export type TrafficDirection = typeof TrafficDirection.Type;

export const TrafficMirrorRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("accept"), Schema.Literal("reject")]).annotate({
    identifier: "TrafficMirrorRuleAction",
  }),
);

export type TrafficMirrorRuleAction = typeof TrafficMirrorRuleAction.Type;

export const TrafficMirrorPortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.Union([
    Schema.Literal("network-interface"),
    Schema.Literal("network-load-balancer"),
    Schema.Literal("gateway-load-balancer-endpoint"),
  ]).annotate({ identifier: "TrafficMirrorTargetType" }),
);

export type TrafficMirrorTargetType = typeof TrafficMirrorTargetType.Type;

export const TransitGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("modifying"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "TransitGatewayState" }),
);

export type TransitGatewayState = typeof TransitGatewayState.Type;

export const TransitGatewayConnectPeerState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayConnectPeerState" }),
);

export type TransitGatewayConnectPeerState =
  typeof TransitGatewayConnectPeerState.Type;

export const TransitGatewayMeteringPolicyState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("available"),
      Schema.Literal("deleted"),
      Schema.Literal("pending"),
      Schema.Literal("modifying"),
      Schema.Literal("deleting"),
    ]).annotate({ identifier: "TransitGatewayMeteringPolicyState" }),
  );

export type TransitGatewayMeteringPolicyState =
  typeof TransitGatewayMeteringPolicyState.Type;

export const TransitGatewayMeteringPayerType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("source-attachment-owner"),
      Schema.Literal("destination-attachment-owner"),
      Schema.Literal("transit-gateway-owner"),
    ]).annotate({ identifier: "TransitGatewayMeteringPayerType" }),
);

export type TransitGatewayMeteringPayerType =
  typeof TransitGatewayMeteringPayerType.Type;

export const TransitGatewayMeteringPolicyEntryState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("available"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayMeteringPolicyEntryState" }),
  );

export type TransitGatewayMeteringPolicyEntryState =
  typeof TransitGatewayMeteringPolicyEntryState.Type;

export const TransitGatewayMulticastDomainState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayMulticastDomainState" }),
  );

export type TransitGatewayMulticastDomainState =
  typeof TransitGatewayMulticastDomainState.Type;

export const TransitGatewayPolicyTableState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayPolicyTableState" }),
);

export type TransitGatewayPolicyTableState =
  typeof TransitGatewayPolicyTableState.Type;

export const TransitGatewayPolicyTableEntryState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayPolicyTableEntryState" }),
  );

export type TransitGatewayPolicyTableEntryState =
  typeof TransitGatewayPolicyTableEntryState.Type;

export const TransitGatewayPrefixListReferenceState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("modifying"),
      Schema.Literal("deleting"),
    ]).annotate({ identifier: "TransitGatewayPrefixListReferenceState" }),
  );

export type TransitGatewayPrefixListReferenceState =
  typeof TransitGatewayPrefixListReferenceState.Type;

export const TransitGatewayRouteType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("static"),
    Schema.Literal("propagated"),
    Schema.Literal("system"),
  ]).annotate({ identifier: "TransitGatewayRouteType" }),
);

export type TransitGatewayRouteType = typeof TransitGatewayRouteType.Type;

export const TransitGatewayRouteState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("active"),
    Schema.Literal("blackhole"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "TransitGatewayRouteState" }),
);

export type TransitGatewayRouteState = typeof TransitGatewayRouteState.Type;

export const TransitGatewayRouteTableState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayRouteTableState" }),
);

export type TransitGatewayRouteTableState =
  typeof TransitGatewayRouteTableState.Type;

export const TransitGatewayRouteTableAnnouncementDirection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("outgoing"),
      Schema.Literal("incoming"),
    ]).annotate({
      identifier: "TransitGatewayRouteTableAnnouncementDirection",
    }),
  );

export type TransitGatewayRouteTableAnnouncementDirection =
  typeof TransitGatewayRouteTableAnnouncementDirection.Type;

export const TransitGatewayRouteTableAnnouncementState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("available"),
      Schema.Literal("pending"),
      Schema.Literal("failing"),
      Schema.Literal("failed"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "TransitGatewayRouteTableAnnouncementState" }),
  );

export type TransitGatewayRouteTableAnnouncementState =
  typeof TransitGatewayRouteTableAnnouncementState.Type;

export const VerifiedAccessEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("load-balancer"),
    Schema.Literal("network-interface"),
    Schema.Literal("rds"),
    Schema.Literal("cidr"),
  ]).annotate({ identifier: "VerifiedAccessEndpointType" }),
);

export type VerifiedAccessEndpointType = typeof VerifiedAccessEndpointType.Type;

export const VerifiedAccessEndpointAttachmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("vpc").annotate({
      identifier: "VerifiedAccessEndpointAttachmentType",
    }),
  );

export type VerifiedAccessEndpointAttachmentType =
  typeof VerifiedAccessEndpointAttachmentType.Type;

export const InternetGatewayExclusionMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("allow-bidirectional"),
      Schema.Literal("allow-egress"),
    ]).annotate({ identifier: "InternetGatewayExclusionMode" }),
);

export type InternetGatewayExclusionMode =
  typeof InternetGatewayExclusionMode.Type;

export const VpcBlockPublicAccessExclusionState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("create-in-progress"),
      Schema.Literal("create-complete"),
      Schema.Literal("create-failed"),
      Schema.Literal("update-in-progress"),
      Schema.Literal("update-complete"),
      Schema.Literal("update-failed"),
      Schema.Literal("delete-in-progress"),
      Schema.Literal("delete-complete"),
      Schema.Literal("disable-in-progress"),
      Schema.Literal("disable-complete"),
    ]).annotate({ identifier: "VpcBlockPublicAccessExclusionState" }),
  );

export type VpcBlockPublicAccessExclusionState =
  typeof VpcBlockPublicAccessExclusionState.Type;

export const VpcEncryptionControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("monitor"), Schema.Literal("enforce")]).annotate(
    { identifier: "VpcEncryptionControlMode" },
  ),
);

export type VpcEncryptionControlMode = typeof VpcEncryptionControlMode.Type;

export const VpcEncryptionControlState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enforce-in-progress"),
    Schema.Literal("monitor-in-progress"),
    Schema.Literal("enforce-failed"),
    Schema.Literal("monitor-failed"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("available"),
    Schema.Literal("creating"),
    Schema.Literal("delete-failed"),
  ]).annotate({ identifier: "VpcEncryptionControlState" }),
);

export type VpcEncryptionControlState = typeof VpcEncryptionControlState.Type;

export const VpcEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Interface"),
    Schema.Literal("Gateway"),
    Schema.Literal("GatewayLoadBalancer"),
    Schema.Literal("Resource"),
    Schema.Literal("ServiceNetwork"),
    Schema.Literal("Tunnel"),
  ]).annotate({ identifier: "VpcEndpointType" }),
);

export type VpcEndpointType = typeof VpcEndpointType.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pendingAcceptance"),
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("rejected"),
    Schema.Literal("failed"),
    Schema.Literal("expired"),
    Schema.Literal("partial"),
  ]).annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const SecurityGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DnsName: Schema.optionalKey(Schema.String),
        HostedZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Message: Schema.optionalKey(Schema.String),
        Code: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SubnetId: Schema.optionalKey(Schema.String),
        IpPrefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.Literal("Topic").annotate({
    identifier: "ConnectionNotificationType",
  }),
);

export type ConnectionNotificationType = typeof ConnectionNotificationType.Type;

export const ConnectionNotificationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "ConnectionNotificationState" }),
);

export type ConnectionNotificationState =
  typeof ConnectionNotificationState.Type;

export const ServiceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("Available"),
    Schema.Literal("Deleting"),
    Schema.Literal("Deleted"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "ServiceState" }),
);

export type ServiceState = typeof ServiceState.Type;

export const ServiceConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "ServiceConnectivityType",
  }),
);

export type ServiceConnectivityType = typeof ServiceConnectivityType.Type;

export const PayerResponsibility = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ServiceOwner").annotate({
    identifier: "PayerResponsibility",
  }),
);

export type PayerResponsibility = typeof PayerResponsibility.Type;

export const SupportedRegionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Region: Schema.optionalKey(Schema.String),
        ServiceState: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("associated"),
    Schema.Literal("not-associated"),
    Schema.Literal("associating"),
    Schema.Literal("disassociating"),
  ]).annotate({ identifier: "GatewayAssociationState" }),
);

export type GatewayAssociationState = typeof GatewayAssociationState.Type;

export const VpnState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "VpnState" }),
);

export type VpnState = typeof VpnState.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ipsec.1").annotate({ identifier: "GatewayType" }),
);

export type GatewayType = typeof GatewayType.Type;

export const FleetStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("submitted"),
    Schema.Literal("active"),
    Schema.Literal("deleted"),
    Schema.Literal("failed"),
    Schema.Literal("deleted_running"),
    Schema.Literal("deleted_terminating"),
    Schema.Literal("modifying"),
  ]).annotate({ identifier: "FleetStateCode" }),
);

export type FleetStateCode = typeof FleetStateCode.Type;

export const AsnState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("deprovisioned"),
    Schema.Literal("failed-deprovision"),
    Schema.Literal("failed-provision"),
    Schema.Literal("pending-deprovision"),
    Schema.Literal("pending-provision"),
    Schema.Literal("provisioned"),
  ]).annotate({ identifier: "AsnState" }),
);

export type AsnState = typeof AsnState.Type;

export const IpamPoolCidrState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending-provision"),
    Schema.Literal("provisioned"),
    Schema.Literal("failed-provision"),
    Schema.Literal("pending-deprovision"),
    Schema.Literal("deprovisioned"),
    Schema.Literal("failed-deprovision"),
    Schema.Literal("pending-import"),
    Schema.Literal("failed-import"),
  ]).annotate({ identifier: "IpamPoolCidrState" }),
);

export type IpamPoolCidrState = typeof IpamPoolCidrState.Type;

export const SnapshotReturnCodes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("success"),
    Schema.Literal("skipped"),
    Schema.Literal("missing-permissions"),
    Schema.Literal("internal-error"),
    Schema.Literal("client-error"),
  ]).annotate({ identifier: "SnapshotReturnCodes" }),
);

export type SnapshotReturnCodes = typeof SnapshotReturnCodes.Type;

export const AccountAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AttributeValue: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("default-state"),
      Schema.Literal("transitions-in-progress"),
      Schema.Literal("transitions-partially-successful"),
      Schema.Literal("transitions-successful"),
      Schema.Literal("transitions-failed"),
    ]).annotate({ identifier: "AccountVpcEncryptionControlState" }),
  );

export type AccountVpcEncryptionControlState =
  typeof AccountVpcEncryptionControlState.Type;

export const AccountVpcEncryptionControlMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("unmanaged"),
      Schema.Literal("attempt-monitor"),
      Schema.Literal("attempt-enforce"),
    ]).annotate({ identifier: "AccountVpcEncryptionControlMode" }),
);

export type AccountVpcEncryptionControlMode =
  typeof AccountVpcEncryptionControlMode.Type;

export const ServiceManaged = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("alb"),
    Schema.Literal("nlb"),
    Schema.Literal("rnat"),
    Schema.Literal("rds"),
  ]).annotate({ identifier: "ServiceManaged" }),
);

export type ServiceManaged = typeof ServiceManaged.Type;

export const PtrUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Value: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(Schema.String),
        Reason: Schema.optionalKey(Schema.String),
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
  Schema.Union([Schema.Literal("tag"), Schema.Literal("instance-id")]).annotate(
    { identifier: "AssociationTypeEnum" },
  ),
);

export type AssociationTypeEnum = typeof AssociationTypeEnum.Type;

export const AvailabilityZoneOptInStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("opt-in-not-required"),
      Schema.Literal("opted-in"),
      Schema.Literal("not-opted-in"),
    ]).annotate({ identifier: "AvailabilityZoneOptInStatus" }),
);

export type AvailabilityZoneOptInStatus =
  typeof AvailabilityZoneOptInStatus.Type;

export const AvailabilityZoneMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Message: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "AvailabilityZoneMessage" }),
      {
        Message: "message",
      },
    ),
  ),
);

export type AvailabilityZoneMessage = typeof AvailabilityZoneMessage.Type;

export const AvailabilityZoneGeography = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("information"),
    Schema.Literal("impaired"),
    Schema.Literal("unavailable"),
    Schema.Literal("constrained"),
  ]).annotate({ identifier: "AvailabilityZoneState" }),
);

export type AvailabilityZoneState = typeof AvailabilityZoneState.Type;

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("aggregate-latency").annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const StatisticType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("p50").annotate({ identifier: "StatisticType" }),
);

export type StatisticType = typeof StatisticType.Type;

export const PeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("five-minutes"),
    Schema.Literal("fifteen-minutes"),
    Schema.Literal("one-hour"),
    Schema.Literal("three-hours"),
    Schema.Literal("one-day"),
    Schema.Literal("one-week"),
  ]).annotate({ identifier: "PeriodType" }),
);

export type PeriodType = typeof PeriodType.Type;

export const CapacityBlockExtensionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("payment-pending"),
      Schema.Literal("payment-failed"),
      Schema.Literal("payment-succeeded"),
    ]).annotate({ identifier: "CapacityBlockExtensionStatus" }),
);

export type CapacityBlockExtensionStatus =
  typeof CapacityBlockExtensionStatus.Type;

export const CapacityBlockInterconnectStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ok"),
      Schema.Literal("impaired"),
      Schema.Literal("insufficient-data"),
    ]).annotate({ identifier: "CapacityBlockInterconnectStatus" }),
);

export type CapacityBlockInterconnectStatus =
  typeof CapacityBlockInterconnectStatus.Type;

export const CapacityReservationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityReservationId: Schema.optionalKey(Schema.String),
        TotalCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TotalAvailableCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TotalUnavailableCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("expired"),
    Schema.Literal("unavailable"),
    Schema.Literal("cancelled"),
    Schema.Literal("failed"),
    Schema.Literal("scheduled"),
    Schema.Literal("payment-pending"),
    Schema.Literal("payment-failed"),
  ]).annotate({ identifier: "CapacityBlockResourceState" }),
);

export type CapacityBlockResourceState = typeof CapacityBlockResourceState.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("hourly").annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("csv"), Schema.Literal("parquet")]).annotate({
    identifier: "OutputFormat",
  }),
);

export type OutputFormat = typeof OutputFormat.Type;

export const CapacityManagerDataExportStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("in-progress"),
      Schema.Literal("delivered"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "CapacityManagerDataExportStatus" }),
);

export type CapacityManagerDataExportStatus =
  typeof CapacityManagerDataExportStatus.Type;

export const CapacityReservationBillingRequestStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("accepted"),
      Schema.Literal("rejected"),
      Schema.Literal("cancelled"),
      Schema.Literal("revoked"),
      Schema.Literal("expired"),
    ]).annotate({ identifier: "CapacityReservationBillingRequestStatus" }),
  );

export type CapacityReservationBillingRequestStatus =
  typeof CapacityReservationBillingRequestStatus.Type;

export const VpnProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("openvpn").annotate({ identifier: "VpnProtocol" }),
);

export type VpnProtocol = typeof VpnProtocol.Type;

export const TransportProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("tcp"), Schema.Literal("udp")]).annotate({
    identifier: "TransportProtocol",
  }),
);

export type TransportProtocol = typeof TransportProtocol.Type;

export const ConnectionLogResponseOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
          CloudwatchLogGroup: Schema.optionalKey(Schema.String),
          CloudwatchLogStream: Schema.optionalKey(Schema.String),
          IncludeAuthorizationPolicyContext: Schema.optionalKey(Schema.Boolean),
        }).annotate({ identifier: "ConnectionLogResponseOptions" }),
      ),
    ),
);

export type ConnectionLogResponseOptions =
  typeof ConnectionLogResponseOptions.Type;

export const ClientLoginBannerResponseOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
          BannerText: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enforced: Schema.optionalKey(Schema.Boolean),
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
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("ipv6"),
    Schema.Literal("dual-stack"),
  ]).annotate({ identifier: "EndpointIpAddressType" }),
);

export type EndpointIpAddressType = typeof EndpointIpAddressType.Type;

export const TrafficIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("ipv6"),
    Schema.Literal("dual-stack"),
  ]).annotate({ identifier: "TrafficIpAddressType" }),
);

export type TrafficIpAddressType = typeof TrafficIpAddressType.Type;

export const TransitGatewayConfigurationDescribeEndpointStructure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayId: Schema.optionalKey(Schema.String),
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          AvailabilityZones: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          AvailabilityZoneIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("cancelling"),
    Schema.Literal("cancelled"),
    Schema.Literal("completed"),
  ]).annotate({ identifier: "ConversionTaskState" }),
);

export type ConversionTaskState = typeof ConversionTaskState.Type;

export const ReportState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("running"),
    Schema.Literal("cancelled"),
    Schema.Literal("complete"),
    Schema.Literal("error"),
  ]).annotate({ identifier: "ReportState" }),
);

export type ReportState = typeof ReportState.Type;

export const ElasticGpuState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ATTACHED").annotate({ identifier: "ElasticGpuState" }),
);

export type ElasticGpuState = typeof ElasticGpuState.Type;

export const FastSnapshotRestoreStateCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("enabling"),
      Schema.Literal("optimizing"),
      Schema.Literal("enabled"),
      Schema.Literal("disabling"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "FastSnapshotRestoreStateCode" }),
);

export type FastSnapshotRestoreStateCode =
  typeof FastSnapshotRestoreStateCode.Type;

export const EventInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EventDescription: Schema.optionalKey(Schema.String),
        EventSubType: Schema.optionalKey(Schema.String),
        InstanceId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("instance-change"),
    Schema.Literal("fleet-change"),
    Schema.Literal("service-error"),
  ]).annotate({ identifier: "FleetEventType" }),
);

export type FleetEventType = typeof FleetEventType.Type;

export const InstanceHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("healthy"),
    Schema.Literal("unhealthy"),
  ]).annotate({ identifier: "InstanceHealthStatus" }),
);

export type InstanceHealthStatus = typeof InstanceHealthStatus.Type;

export const FleetActivityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("error"),
    Schema.Literal("pending_fulfillment"),
    Schema.Literal("pending_termination"),
    Schema.Literal("fulfilled"),
  ]).annotate({ identifier: "FleetActivityStatus" }),
);

export type FleetActivityStatus = typeof FleetActivityStatus.Type;

export const FleetExcessCapacityTerminationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("no-termination"),
      Schema.Literal("termination"),
    ]).annotate({ identifier: "FleetExcessCapacityTerminationPolicy" }),
  );

export type FleetExcessCapacityTerminationPolicy =
  typeof FleetExcessCapacityTerminationPolicy.Type;

export const FleetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("request"),
    Schema.Literal("maintain"),
    Schema.Literal("instant"),
  ]).annotate({ identifier: "FleetType" }),
);

export type FleetType = typeof FleetType.Type;

export const TrafficType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCEPT"),
    Schema.Literal("REJECT"),
    Schema.Literal("ALL"),
  ]).annotate({ identifier: "TrafficType" }),
);

export type TrafficType = typeof TrafficType.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cloud-watch-logs"),
    Schema.Literal("s3"),
    Schema.Literal("kinesis-data-firehose"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const PciId = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DeviceId: Schema.optionalKey(Schema.String),
        VendorId: Schema.optionalKey(Schema.String),
        SubsystemId: Schema.optionalKey(Schema.String),
        SubsystemVendorId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PciId" }),
    ),
  ),
);

export type PciId = typeof PciId.Type;

export const PaymentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AllUpfront"),
    Schema.Literal("PartialUpfront"),
    Schema.Literal("NoUpfront"),
  ]).annotate({ identifier: "PaymentOption" }),
);

export type PaymentOption = typeof PaymentOption.Type;

export const ReservationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("expired"),
    Schema.Literal("cancelled"),
    Schema.Literal("scheduled"),
    Schema.Literal("pending"),
    Schema.Literal("failed"),
    Schema.Literal("delayed"),
    Schema.Literal("unsupported"),
    Schema.Literal("payment-pending"),
    Schema.Literal("payment-failed"),
    Schema.Literal("retired"),
  ]).annotate({ identifier: "ReservationState" }),
);

export type ReservationState = typeof ReservationState.Type;

export const AutoPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
    identifier: "AutoPlacement",
  }),
);

export type AutoPlacement = typeof AutoPlacement.Type;

export const HostProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cores: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        InstanceType: Schema.optionalKey(Schema.String),
        InstanceFamily: Schema.optionalKey(Schema.String),
        Sockets: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        TotalVCpus: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("under-assessment"),
    Schema.Literal("permanent-failure"),
    Schema.Literal("released"),
    Schema.Literal("released-permanent-failure"),
    Schema.Literal("pending"),
    Schema.Literal("configuring"),
  ]).annotate({ identifier: "AllocationState" }),
);

export type AllocationState = typeof AllocationState.Type;

export const HostRecovery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
    identifier: "HostRecovery",
  }),
);

export type HostRecovery = typeof HostRecovery.Type;

export const AllowsMultipleInstanceTypes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
      identifier: "AllowsMultipleInstanceTypes",
    }),
);

export type AllowsMultipleInstanceTypes =
  typeof AllowsMultipleInstanceTypes.Type;

export const HostMaintenance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
    identifier: "HostMaintenance",
  }),
);

export type HostMaintenance = typeof HostMaintenance.Type;

export const PermissionGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("all").annotate({ identifier: "PermissionGroup" }),
);

export type PermissionGroup = typeof PermissionGroup.Type;

export const ProductCodeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("devpay"),
    Schema.Literal("marketplace"),
  ]).annotate({ identifier: "ProductCodeValues" }),
);

export type ProductCodeValues = typeof ProductCodeValues.Type;

export const ImageReferenceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ec2:Instance"),
    Schema.Literal("ec2:LaunchTemplate"),
    Schema.Literal("ssm:Parameter"),
    Schema.Literal("imagebuilder:ImageRecipe"),
    Schema.Literal("imagebuilder:ContainerRecipe"),
  ]).annotate({ identifier: "ImageReferenceResourceType" }),
);

export type ImageReferenceResourceType = typeof ImageReferenceResourceType.Type;

export const HypervisorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ovm"), Schema.Literal("xen")]).annotate({
    identifier: "HypervisorType",
  }),
);

export type HypervisorType = typeof HypervisorType.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ebs"),
    Schema.Literal("instance-store"),
  ]).annotate({ identifier: "DeviceType" }),
);

export type DeviceType = typeof DeviceType.Type;

export const VirtualizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("hvm"), Schema.Literal("paravirtual")]).annotate(
    { identifier: "VirtualizationType" },
  ),
);

export type VirtualizationType = typeof VirtualizationType.Type;

export const BootModeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("legacy-bios"),
    Schema.Literal("uefi"),
    Schema.Literal("uefi-preferred"),
  ]).annotate({ identifier: "BootModeValues" }),
);

export type BootModeValues = typeof BootModeValues.Type;

export const TpmSupportValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("v2.0").annotate({ identifier: "TpmSupportValues" }),
);

export type TpmSupportValues = typeof TpmSupportValues.Type;

export const ImdsSupportValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("v2.0").annotate({ identifier: "ImdsSupportValues" }),
);

export type ImdsSupportValues = typeof ImdsSupportValues.Type;

export const ImageWatermark = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        WatermarkKey: Schema.optionalKey(Schema.String),
        SourceImageRegion: Schema.optionalKey(Schema.String),
        SourceImageId: Schema.optionalKey(Schema.String),
        SourceImageCreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        WatermarkCreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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

export const ImageState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("invalid"),
    Schema.Literal("deregistered"),
    Schema.Literal("transient"),
    Schema.Literal("failed"),
    Schema.Literal("error"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "ImageState" }),
);

export type ImageState = typeof ImageState.Type;

export const ArchitectureValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("i386"),
    Schema.Literal("x86_64"),
    Schema.Literal("arm64"),
    Schema.Literal("x86_64_mac"),
    Schema.Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureValues" }),
);

export type ArchitectureValues = typeof ArchitectureValues.Type;

export const ImageTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("machine"),
    Schema.Literal("kernel"),
    Schema.Literal("ramdisk"),
  ]).annotate({ identifier: "ImageTypeValues" }),
);

export type ImageTypeValues = typeof ImageTypeValues.Type;

export const SqlServerLicenseUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("full"), Schema.Literal("waived")]).annotate({
    identifier: "SqlServerLicenseUsage",
  }),
);

export type SqlServerLicenseUsage = typeof SqlServerLicenseUsage.Type;

export const HaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("processing"),
    Schema.Literal("active"),
    Schema.Literal("standby"),
    Schema.Literal("invalid"),
  ]).annotate({ identifier: "HaStatus" }),
);

export type HaStatus = typeof HaStatus.Type;

export const LocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("region"),
    Schema.Literal("availability-zone"),
    Schema.Literal("availability-zone-id"),
    Schema.Literal("outpost"),
  ]).annotate({ identifier: "LocationType" }),
);

export type LocationType = typeof LocationType.Type;

export const UsageClassType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("spot"),
    Schema.Literal("on-demand"),
    Schema.Literal("capacity-block"),
  ]).annotate({ identifier: "UsageClassType" }),
);

export type UsageClassType = typeof UsageClassType.Type;

export const RootDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ebs"),
    Schema.Literal("instance-store"),
  ]).annotate({ identifier: "RootDeviceType" }),
);

export type RootDeviceType = typeof RootDeviceType.Type;

export const InstanceTypeHypervisor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("nitro"), Schema.Literal("xen")]).annotate({
    identifier: "InstanceTypeHypervisor",
  }),
);

export type InstanceTypeHypervisor = typeof InstanceTypeHypervisor.Type;

export const VCpuInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DefaultVCpus: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        DefaultCores: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        DefaultThreadsPerCore: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ValidCores: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Schema.Number.check(Schema.isFinite())),
            "item",
          ),
        ),
        ValidThreadsPerCore: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SizeInMiB: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "MemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type MemoryInfo = typeof MemoryInfo.Type;

export const BootModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("legacy-bios"),
    Schema.Literal("uefi"),
  ]).annotate({ identifier: "BootModeType" }),
);

export type BootModeType = typeof BootModeType.Type;

export const NitroEnclavesSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
  ]).annotate({ identifier: "NitroEnclavesSupport" }),
);

export type NitroEnclavesSupport = typeof NitroEnclavesSupport.Type;

export const NitroTpmSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
  ]).annotate({ identifier: "NitroTpmSupport" }),
);

export type NitroTpmSupport = typeof NitroTpmSupport.Type;

export const NitroTpmInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SupportedVersions: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
  ]).annotate({ identifier: "PhcSupport" }),
);

export type PhcSupport = typeof PhcSupport.Type;

export const RebootMigrationSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
  ]).annotate({ identifier: "RebootMigrationSupport" }),
);

export type RebootMigrationSupport = typeof RebootMigrationSupport.Type;

export const PoolCidrBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PoolCidrBlock" }),
      {
        Cidr: "poolCidrBlock",
      },
    ),
  ),
);

export type PoolCidrBlock = typeof PoolCidrBlock.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("rsa"), Schema.Literal("ed25519")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType = typeof KeyType.Type;

export const MoveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("movingToVpc"),
    Schema.Literal("restoringToClassic"),
  ]).annotate({ identifier: "MoveStatus" }),
);

export type MoveStatus = typeof MoveStatus.Type;

export const FindingsFound = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("true"),
    Schema.Literal("false"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "FindingsFound" }),
);

export type FindingsFound = typeof FindingsFound.Type;

export const AlternatePathHint = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ComponentId: Schema.optionalKey(Schema.String),
        ComponentArn: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "AlternatePathHint" }),
      {
        ComponentId: "componentId",
        ComponentArn: "componentArn",
      },
    ),
  ),
);

export type AlternatePathHint = typeof AlternatePathHint.Type;

export const RegionGeography = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "RegionGeography" }),
      {
        Name: "name",
      },
    ),
  ),
);

export type RegionGeography = typeof RegionGeography.Type;

export const OfferingClassType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("standard"),
    Schema.Literal("convertible"),
  ]).annotate({ identifier: "OfferingClassType" }),
);

export type OfferingClassType = typeof OfferingClassType.Type;

export const OfferingTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Heavy Utilization"),
    Schema.Literal("Medium Utilization"),
    Schema.Literal("Light Utilization"),
    Schema.Literal("No Upfront"),
    Schema.Literal("Partial Upfront"),
    Schema.Literal("All Upfront"),
  ]).annotate({ identifier: "OfferingTypeValues" }),
);

export type OfferingTypeValues = typeof OfferingTypeValues.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Availability Zone"),
    Schema.Literal("Region"),
  ]).annotate({ identifier: "scope" }),
);

export type Scope = typeof Scope.Type;

export const RIProductDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Linux/UNIX"),
    Schema.Literal("Linux/UNIX (Amazon VPC)"),
    Schema.Literal("Windows"),
    Schema.Literal("Windows (Amazon VPC)"),
  ]).annotate({ identifier: "RIProductDescription" }),
);

export type RIProductDescription = typeof RIProductDescription.Type;

export const ReservedInstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("payment-pending"),
    Schema.Literal("active"),
    Schema.Literal("payment-failed"),
    Schema.Literal("retired"),
    Schema.Literal("queued"),
    Schema.Literal("queued-deleted"),
  ]).annotate({ identifier: "ReservedInstanceState" }),
);

export type ReservedInstanceState = typeof ReservedInstanceState.Type;

export const ReservedInstancesId = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReservedInstancesId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "ReservedInstancesId" }),
      {
        ReservedInstancesId: "reservedInstancesId",
      },
    ),
  ),
);

export type ReservedInstancesId = typeof ReservedInstancesId.Type;

export const PricingDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Price: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Frequency: Schema.optionalKey(Schema.String),
          Interval: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          OccurrenceDaySet: Schema.optionalKey(
            awsXmlList(
              Schema.Array(Schema.Number.check(Schema.isFinite())),
              "item",
            ),
          ),
          OccurrenceRelativeToEnd: Schema.optionalKey(Schema.Boolean),
          OccurrenceUnit: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PrivateIpAddress: Schema.optionalKey(Schema.String),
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
  Schema.Literal("secondary").annotate({
    identifier: "SecondaryInterfaceType",
  }),
);

export type SecondaryInterfaceType = typeof SecondaryInterfaceType.Type;

export const SecondaryInterfaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("in-use"),
  ]).annotate({ identifier: "SecondaryInterfaceStatus" }),
);

export type SecondaryInterfaceStatus = typeof SecondaryInterfaceStatus.Type;

export const ServiceLinkVirtualInterfaceConfigurationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({
      identifier: "ServiceLinkVirtualInterfaceConfigurationState",
    }),
  );

export type ServiceLinkVirtualInterfaceConfigurationState =
  typeof ServiceLinkVirtualInterfaceConfigurationState.Type;

export const TieringOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("archival-in-progress"),
    Schema.Literal("archival-completed"),
    Schema.Literal("archival-failed"),
    Schema.Literal("temporary-restore-in-progress"),
    Schema.Literal("temporary-restore-completed"),
    Schema.Literal("temporary-restore-failed"),
    Schema.Literal("permanent-restore-in-progress"),
    Schema.Literal("permanent-restore-completed"),
    Schema.Literal("permanent-restore-failed"),
  ]).annotate({ identifier: "TieringOperationStatus" }),
);

export type TieringOperationStatus = typeof TieringOperationStatus.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("instanceChange"),
    Schema.Literal("fleetRequestChange"),
    Schema.Literal("error"),
    Schema.Literal("information"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const ActivityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("error"),
    Schema.Literal("pending_fulfillment"),
    Schema.Literal("pending_termination"),
    Schema.Literal("fulfilled"),
  ]).annotate({ identifier: "ActivityStatus" }),
);

export type ActivityStatus = typeof ActivityStatus.Type;

export const SpotInstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("open"),
    Schema.Literal("active"),
    Schema.Literal("closed"),
    Schema.Literal("cancelled"),
    Schema.Literal("failed"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "SpotInstanceState" }),
);

export type SpotInstanceState = typeof SpotInstanceState.Type;

export const SpotInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Message: Schema.optionalKey(Schema.String),
        UpdateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.Union([
    Schema.Literal("one-time"),
    Schema.Literal("persistent"),
  ]).annotate({ identifier: "SpotInstanceType" }),
);

export type SpotInstanceType = typeof SpotInstanceType.Type;

export const InstanceInterruptionBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("hibernate"),
      Schema.Literal("stop"),
      Schema.Literal("terminate"),
    ]).annotate({ identifier: "InstanceInterruptionBehavior" }),
);

export type InstanceInterruptionBehavior =
  typeof InstanceInterruptionBehavior.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("capacity-reservation"),
    Schema.Literal("client-vpn-endpoint"),
    Schema.Literal("customer-gateway"),
    Schema.Literal("carrier-gateway"),
    Schema.Literal("coip-pool"),
    Schema.Literal("declarative-policies-report"),
    Schema.Literal("dedicated-host"),
    Schema.Literal("dhcp-options"),
    Schema.Literal("egress-only-internet-gateway"),
    Schema.Literal("elastic-ip"),
    Schema.Literal("elastic-gpu"),
    Schema.Literal("export-image-task"),
    Schema.Literal("export-instance-task"),
    Schema.Literal("fleet"),
    Schema.Literal("fpga-image"),
    Schema.Literal("host-reservation"),
    Schema.Literal("image"),
    Schema.Literal("image-usage-report"),
    Schema.Literal("import-image-task"),
    Schema.Literal("import-snapshot-task"),
    Schema.Literal("instance"),
    Schema.Literal("instance-event-window"),
    Schema.Literal("internet-gateway"),
    Schema.Literal("ipam"),
    Schema.Literal("ipam-pool"),
    Schema.Literal("ipam-scope"),
    Schema.Literal("ipv4pool-ec2"),
    Schema.Literal("ipv6pool-ec2"),
    Schema.Literal("key-pair"),
    Schema.Literal("launch-template"),
    Schema.Literal("local-gateway"),
    Schema.Literal("local-gateway-route-table"),
    Schema.Literal("local-gateway-virtual-interface"),
    Schema.Literal("local-gateway-virtual-interface-group"),
    Schema.Literal("local-gateway-route-table-vpc-association"),
    Schema.Literal(
      "local-gateway-route-table-virtual-interface-group-association",
    ),
    Schema.Literal("natgateway"),
    Schema.Literal("network-acl"),
    Schema.Literal("network-interface"),
    Schema.Literal("network-insights-analysis"),
    Schema.Literal("network-insights-path"),
    Schema.Literal("network-insights-access-scope"),
    Schema.Literal("network-insights-access-scope-analysis"),
    Schema.Literal("outpost-lag"),
    Schema.Literal("placement-group"),
    Schema.Literal("prefix-list"),
    Schema.Literal("replace-root-volume-task"),
    Schema.Literal("reserved-instances"),
    Schema.Literal("route-table"),
    Schema.Literal("security-group"),
    Schema.Literal("security-group-rule"),
    Schema.Literal("service-link-virtual-interface"),
    Schema.Literal("snapshot"),
    Schema.Literal("spot-fleet-request"),
    Schema.Literal("spot-instances-request"),
    Schema.Literal("subnet"),
    Schema.Literal("subnet-cidr-reservation"),
    Schema.Literal("traffic-mirror-filter"),
    Schema.Literal("traffic-mirror-session"),
    Schema.Literal("traffic-mirror-target"),
    Schema.Literal("transit-gateway"),
    Schema.Literal("transit-gateway-attachment"),
    Schema.Literal("transit-gateway-connect-peer"),
    Schema.Literal("transit-gateway-multicast-domain"),
    Schema.Literal("transit-gateway-policy-table"),
    Schema.Literal("transit-gateway-metering-policy"),
    Schema.Literal("transit-gateway-route-table"),
    Schema.Literal("transit-gateway-route-table-announcement"),
    Schema.Literal("volume"),
    Schema.Literal("vpc"),
    Schema.Literal("vpc-endpoint"),
    Schema.Literal("vpc-endpoint-connection"),
    Schema.Literal("vpc-endpoint-service"),
    Schema.Literal("vpc-endpoint-service-permission"),
    Schema.Literal("vpc-peering-connection"),
    Schema.Literal("vpn-connection"),
    Schema.Literal("vpn-gateway"),
    Schema.Literal("vpc-flow-log"),
    Schema.Literal("capacity-reservation-fleet"),
    Schema.Literal("traffic-mirror-filter-rule"),
    Schema.Literal("vpc-endpoint-connection-device-type"),
    Schema.Literal("verified-access-instance"),
    Schema.Literal("verified-access-group"),
    Schema.Literal("verified-access-endpoint"),
    Schema.Literal("verified-access-policy"),
    Schema.Literal("verified-access-trust-provider"),
    Schema.Literal("vpn-connection-device-type"),
    Schema.Literal("vpc-block-public-access-exclusion"),
    Schema.Literal("vpc-encryption-control"),
    Schema.Literal("route-server"),
    Schema.Literal("route-server-endpoint"),
    Schema.Literal("route-server-peer"),
    Schema.Literal("ipam-resource-discovery"),
    Schema.Literal("ipam-resource-discovery-association"),
    Schema.Literal("instance-connect-endpoint"),
    Schema.Literal("verified-access-endpoint-target"),
    Schema.Literal("ipam-external-resource-verification-token"),
    Schema.Literal("capacity-block"),
    Schema.Literal("mac-modification-task"),
    Schema.Literal("ipam-prefix-list-resolver"),
    Schema.Literal("ipam-policy"),
    Schema.Literal("ipam-prefix-list-resolver-target"),
    Schema.Literal("ipam-internet-registry-association"),
    Schema.Literal("secondary-interface"),
    Schema.Literal("secondary-network"),
    Schema.Literal("secondary-subnet"),
    Schema.Literal("capacity-manager-data-export"),
    Schema.Literal("vpn-concentrator"),
    Schema.Literal("ipam-pool-allocation"),
    Schema.Literal("capacity-reservation-cancellation-quote"),
    Schema.Literal("application-status-check"),
    Schema.Literal("capacity-reservation-modification-quote"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const VolumeStatusAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        EventId: Schema.optionalKey(Schema.String),
        EventType: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        EventId: Schema.optionalKey(Schema.String),
        EventType: Schema.optionalKey(Schema.String),
        NotAfter: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        NotBefore: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        InstanceId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IoPerformance: Schema.optionalKey(Schema.String),
          InstanceId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("modifying"),
    Schema.Literal("optimizing"),
    Schema.Literal("completed"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "VolumeModificationState" }),
);

export type VolumeModificationState = typeof VolumeModificationState.Type;

export const VpcBlockPublicAccessState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default-state"),
    Schema.Literal("update-in-progress"),
    Schema.Literal("update-complete"),
  ]).annotate({ identifier: "VpcBlockPublicAccessState" }),
);

export type VpcBlockPublicAccessState = typeof VpcBlockPublicAccessState.Type;

export const InternetGatewayBlockMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("off"),
    Schema.Literal("block-bidirectional"),
    Schema.Literal("block-ingress"),
  ]).annotate({ identifier: "InternetGatewayBlockMode" }),
);

export type InternetGatewayBlockMode = typeof InternetGatewayBlockMode.Type;

export const VpcBlockPublicAccessExclusionsAllowed =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("allowed"),
      Schema.Literal("not-allowed"),
    ]).annotate({ identifier: "VpcBlockPublicAccessExclusionsAllowed" }),
  );

export type VpcBlockPublicAccessExclusionsAllowed =
  typeof VpcBlockPublicAccessExclusionsAllowed.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("All"),
    Schema.Literal("Service"),
    Schema.Literal("OrganizationUnit"),
    Schema.Literal("Account"),
    Schema.Literal("User"),
    Schema.Literal("Role"),
  ]).annotate({ identifier: "PrincipalType" }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const PrivateDnsDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PrivateDnsName: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PrivateDnsDetails" }),
      {
        PrivateDnsName: "privateDnsName",
      },
    ),
  ),
);

export type PrivateDnsDetails = typeof PrivateDnsDetails.Type;

export const DnsNameState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pendingVerification"),
    Schema.Literal("verified"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "DnsNameState" }),
);

export type DnsNameState = typeof DnsNameState.Type;

export const RouteServerPropagationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("available"),
      Schema.Literal("deleting"),
    ]).annotate({ identifier: "RouteServerPropagationState" }),
);

export type RouteServerPropagationState =
  typeof RouteServerPropagationState.Type;

export const TransitGatewayPropagationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("enabling"),
      Schema.Literal("enabled"),
      Schema.Literal("disabling"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "TransitGatewayPropagationState" }),
);

export type TransitGatewayPropagationState =
  typeof TransitGatewayPropagationState.Type;

export const ClientCertificateRevocationListStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("active"),
    ]).annotate({ identifier: "ClientCertificateRevocationListStatusCode" }),
  );

export type ClientCertificateRevocationListStatusCode =
  typeof ClientCertificateRevocationListStatusCode.Type;

export const VerifiedAccessInstanceOpenVpnClientConfigurationRoute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Cidr: Schema.optionalKey(Schema.String),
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

export const VpnTunnelProvisioningStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("available"),
      Schema.Literal("pending"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "VpnTunnelProvisioningStatus" }),
);

export type VpnTunnelProvisioningStatus =
  typeof VpnTunnelProvisioningStatus.Type;

export const DeprecationTimeCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        MaximumDaysSinceDeprecated: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        MaximumDaysSinceCreated: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          WatermarkKey: Schema.optionalKey(Schema.String),
          SourceImageRegion: Schema.optionalKey(Schema.String),
          MaximumDaysSinceSourceImageCreated: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          MaximumDaysSinceWatermarkCreated: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        StartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        EndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Value: Schema.optionalKey(
          Schema.Number.annotate({ format: "float" }).check(Schema.isFinite()),
        ),
        Status: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("capacity-block"),
    Schema.Literal("odcr"),
  ]).annotate({ identifier: "ReservationType" }),
);

export type ReservationType = typeof ReservationType.Type;

export const ReservationEndDateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("limited"),
    Schema.Literal("unlimited"),
  ]).annotate({ identifier: "ReservationEndDateType" }),
);

export type ReservationEndDateType = typeof ReservationEndDateType.Type;

export const CapacityTenancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("dedicated"),
  ]).annotate({ identifier: "CapacityTenancy" }),
);

export type CapacityTenancy = typeof CapacityTenancy.Type;

export const CapacityManagerTagDimension = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Key: Schema.optionalKey(Schema.String),
          Value: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("activating"),
      Schema.Literal("activated"),
      Schema.Literal("deactivating"),
      Schema.Literal("suspended"),
    ]).annotate({ identifier: "CapacityManagerMonitoredTagKeyStatus" }),
  );

export type CapacityManagerMonitoredTagKeyStatus =
  typeof CapacityManagerMonitoredTagKeyStatus.Type;

export const RegionalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RegionName: Schema.optionalKey(Schema.String),
        NumberOfMatchedAccounts: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        NumberOfUnmatchedAccounts: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
    Schema.Union([
      Schema.Literal("t2"),
      Schema.Literal("t3"),
      Schema.Literal("t3a"),
      Schema.Literal("t4g"),
      Schema.Literal("t8i"),
    ]).annotate({ identifier: "UnlimitedSupportedInstanceFamily" }),
  );

export type UnlimitedSupportedInstanceFamily =
  typeof UnlimitedSupportedInstanceFamily.Type;

export const SeverityLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("informational"),
    Schema.Literal("low"),
    Schema.Literal("medium"),
    Schema.Literal("high"),
    Schema.Literal("critical"),
  ]).annotate({ identifier: "SeverityLabel" }),
);

export type SeverityLabel = typeof SeverityLabel.Type;

export const HttpTokensState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("optional"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "HttpTokensState" }),
);

export type HttpTokensState = typeof HttpTokensState.Type;

export const InstanceMetadataEndpointState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "InstanceMetadataEndpointState" }),
);

export type InstanceMetadataEndpointState =
  typeof InstanceMetadataEndpointState.Type;

export const InstanceMetadataTagsState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("disabled"),
    Schema.Literal("enabled"),
  ]).annotate({ identifier: "InstanceMetadataTagsState" }),
);

export type InstanceMetadataTagsState = typeof InstanceMetadataTagsState.Type;

export const HttpTokensEnforcedState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("disabled"),
    Schema.Literal("enabled"),
  ]).annotate({ identifier: "HttpTokensEnforcedState" }),
);

export type HttpTokensEnforcedState = typeof HttpTokensEnforcedState.Type;

export const IpamAddressHistoryResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("eip"),
      Schema.Literal("vpc"),
      Schema.Literal("subnet"),
      Schema.Literal("network-interface"),
      Schema.Literal("instance"),
    ]).annotate({ identifier: "IpamAddressHistoryResourceType" }),
);

export type IpamAddressHistoryResourceType =
  typeof IpamAddressHistoryResourceType.Type;

export const IpamComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("compliant"),
    Schema.Literal("noncompliant"),
    Schema.Literal("unmanaged"),
    Schema.Literal("ignored"),
  ]).annotate({ identifier: "IpamComplianceStatus" }),
);

export type IpamComplianceStatus = typeof IpamComplianceStatus.Type;

export const IpamOverlapStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("overlapping"),
    Schema.Literal("nonoverlapping"),
    Schema.Literal("ignored"),
  ]).annotate({ identifier: "IpamOverlapStatus" }),
);

export type IpamOverlapStatus = typeof IpamOverlapStatus.Type;

export const IpamPublicAddressAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("associated"),
      Schema.Literal("disassociated"),
    ]).annotate({ identifier: "IpamPublicAddressAssociationStatus" }),
  );

export type IpamPublicAddressAssociationStatus =
  typeof IpamPublicAddressAssociationStatus.Type;

export const IpamPublicAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("service-managed-ip"),
    Schema.Literal("service-managed-byoip"),
    Schema.Literal("amazon-owned-eip"),
    Schema.Literal("amazon-owned-contig"),
    Schema.Literal("byoip"),
    Schema.Literal("ec2-public-ip"),
    Schema.Literal("anycast-ip-list-ip"),
  ]).annotate({ identifier: "IpamPublicAddressType" }),
);

export type IpamPublicAddressType = typeof IpamPublicAddressType.Type;

export const IpamPublicAddressAwsService = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("nat-gateway"),
      Schema.Literal("database-migration-service"),
      Schema.Literal("redshift"),
      Schema.Literal("elastic-container-service"),
      Schema.Literal("relational-database-service"),
      Schema.Literal("site-to-site-vpn"),
      Schema.Literal("load-balancer"),
      Schema.Literal("global-accelerator"),
      Schema.Literal("cloudfront"),
      Schema.Literal("other"),
    ]).annotate({ identifier: "IpamPublicAddressAwsService" }),
);

export type IpamPublicAddressAwsService =
  typeof IpamPublicAddressAwsService.Type;

export const IpamPublicAddressSecurityGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          GroupName: Schema.optionalKey(Schema.String),
          GroupId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("amazon"),
    Schema.Literal("byoip"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "IpamResourceCidrIpSource" }),
);

export type IpamResourceCidrIpSource = typeof IpamResourceCidrIpSource.Type;

export const IpamResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc"),
    Schema.Literal("subnet"),
    Schema.Literal("eip"),
    Schema.Literal("public-ipv4-pool"),
    Schema.Literal("ipv6-pool"),
    Schema.Literal("eni"),
    Schema.Literal("anycast-ip-list"),
  ]).annotate({ identifier: "IpamResourceType" }),
);

export type IpamResourceType = typeof IpamResourceType.Type;

export const IpamNetworkInterfaceAttachmentStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("available"),
      Schema.Literal("in-use"),
    ]).annotate({ identifier: "IpamNetworkInterfaceAttachmentStatus" }),
  );

export type IpamNetworkInterfaceAttachmentStatus =
  typeof IpamNetworkInterfaceAttachmentStatus.Type;

export const IpamByoipCidrState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("advertised"),
    Schema.Literal("deprovisioned"),
    Schema.Literal("failed-deprovision"),
    Schema.Literal("failed-provision"),
    Schema.Literal("pending-advertising"),
    Schema.Literal("pending-deprovision"),
    Schema.Literal("pending-provision"),
    Schema.Literal("pending-withdrawal"),
    Schema.Literal("provisioned"),
    Schema.Literal("provisioned-not-publicly-advertisable"),
  ]).annotate({ identifier: "IpamByoipCidrState" }),
);

export type IpamByoipCidrState = typeof IpamByoipCidrState.Type;

export const IpamByoipAdvertisementType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("regional"), Schema.Literal("global")]).annotate(
    { identifier: "IpamByoipAdvertisementType" },
  ),
);

export type IpamByoipAdvertisementType = typeof IpamByoipAdvertisementType.Type;

export const IpamPolicyResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("alb"),
    Schema.Literal("eip"),
    Schema.Literal("rds"),
    Schema.Literal("rnat"),
  ]).annotate({ identifier: "IpamPolicyResourceType" }),
);

export type IpamPolicyResourceType = typeof IpamPolicyResourceType.Type;

export const IpamPolicyAllocationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SourceIpamPoolId: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("static-cidr"),
      Schema.Literal("ipam-resource-cidr"),
      Schema.Literal("ipam-pool-cidr"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleType" }),
);

export type IpamPrefixListResolverRuleType =
  typeof IpamPrefixListResolverRuleType.Type;

export const IpamManagementState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("managed"),
    Schema.Literal("unmanaged"),
    Schema.Literal("ignored"),
  ]).annotate({ identifier: "IpamManagementState" }),
);

export type IpamManagementState = typeof IpamManagementState.Type;

export const IpamRpkiStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("valid"),
    Schema.Literal("invalid"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "IpamRpkiStatus" }),
);

export type IpamRpkiStatus = typeof IpamRpkiStatus.Type;

export const IpamRpkiStrength = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("strict"),
    Schema.Literal("permissive"),
  ]).annotate({ identifier: "IpamRpkiStrength" }),
);

export type IpamRpkiStrength = typeof IpamRpkiStrength.Type;

export const IpamRouteOriginAuthorization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Asn: Schema.optionalKey(Schema.String),
          Prefix: Schema.optionalKey(Schema.String),
          MaxLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          Match: Schema.optionalKey(Schema.Boolean),
          Expiration: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Prefix: Schema.optionalKey(Schema.String),
        Asn: Schema.optionalKey(Schema.String),
        DetectedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.Union([
      Schema.Literal("pending-activate"),
      Schema.Literal("activate-failed"),
      Schema.Literal("create-in-progress"),
      Schema.Literal("create-complete"),
      Schema.Literal("update-in-progress"),
      Schema.Literal("update-complete"),
      Schema.Literal("delete-in-progress"),
      Schema.Literal("delete-complete"),
    ]).annotate({ identifier: "IpamRoutingPolicyRegistrationState" }),
  );

export type IpamRoutingPolicyRegistrationState =
  typeof IpamRoutingPolicyRegistrationState.Type;

export const LaunchTemplateIamInstanceProfileSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Arn: Schema.optionalKey(Schema.String),
          Name: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Enabled: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "LaunchTemplatesMonitoring" }),
      {
        Enabled: "enabled",
      },
    ),
  ),
);

export type LaunchTemplatesMonitoring = typeof LaunchTemplatesMonitoring.Type;

export const ShutdownBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("stop"), Schema.Literal("terminate")]).annotate({
    identifier: "ShutdownBehavior",
  }),
);

export type ShutdownBehavior = typeof ShutdownBehavior.Type;

export const ElasticGpuSpecificationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Type: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Type: Schema.optionalKey(Schema.String),
          Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CpuCredits: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LicenseConfigurationArn: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Configured: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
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
    Schema.Union([
      Schema.Literal("hidden"),
      Schema.Literal("visible"),
    ]).annotate({ identifier: "ManagedResourceDefaultVisibility" }),
  );

export type ManagedResourceDefaultVisibility =
  typeof ManagedResourceDefaultVisibility.Type;

export const TargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        OfferingId: Schema.optionalKey(Schema.String),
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
  Schema.Union([Schema.Literal("in-rib"), Schema.Literal("in-fib")]).annotate({
    identifier: "RouteServerRouteStatus",
  }),
);

export type RouteServerRouteStatus = typeof RouteServerRouteStatus.Type;

export const TransitGatewayNatRuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("activated"),
    Schema.Literal("deactivated"),
    Schema.Literal("deleting"),
  ]).annotate({ identifier: "TransitGatewayNatRuleState" }),
);

export type TransitGatewayNatRuleState = typeof TransitGatewayNatRuleState.Type;

export const UserBucketDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        S3Bucket: Schema.optionalKey(Schema.String),
        S3Key: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("instance-reboot"),
    Schema.Literal("system-reboot"),
    Schema.Literal("system-maintenance"),
    Schema.Literal("instance-retirement"),
    Schema.Literal("instance-stop"),
  ]).annotate({ identifier: "EventCode" }),
);

export type EventCode = typeof EventCode.Type;

export const InstanceMetadataOptionsState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("applied"),
    ]).annotate({ identifier: "InstanceMetadataOptionsState" }),
);

export type InstanceMetadataOptionsState =
  typeof InstanceMetadataOptionsState.Type;

export const InstanceMetadataProtocolState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "InstanceMetadataProtocolState" }),
);

export type InstanceMetadataProtocolState =
  typeof InstanceMetadataProtocolState.Type;

export const PayerResponsibilityScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc-endpoint-charges"),
    Schema.Literal("resource-gateway-charges"),
  ]).annotate({ identifier: "PayerResponsibilityScope" }),
);

export type PayerResponsibilityScope = typeof PayerResponsibilityScope.Type;

export const PayerResponsibilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vpc-endpoint-account"),
    Schema.Literal("resource-gateway-account"),
    Schema.Literal("vpc-endpoint-service-account"),
  ]).annotate({ identifier: "PayerResponsibilityType" }),
);

export type PayerResponsibilityType = typeof PayerResponsibilityType.Type;

export const UserIdGroupPair = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        UserId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        GroupId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
        PeeringStatus: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        CidrIp: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        CidrIpv6: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        PrefixListId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("spot"),
    Schema.Literal("scheduled"),
    Schema.Literal("capacity-block"),
    Schema.Literal("interruptible-capacity-reservation"),
  ]).annotate({ identifier: "InstanceLifecycleType" }),
);

export type InstanceLifecycleType = typeof InstanceLifecycleType.Type;

export const ElasticGpuAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ElasticGpuId: Schema.optionalKey(Schema.String),
        ElasticGpuAssociationId: Schema.optionalKey(Schema.String),
        ElasticGpuAssociationState: Schema.optionalKey(Schema.String),
        ElasticGpuAssociationTime: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ElasticInferenceAcceleratorArn: Schema.optionalKey(Schema.String),
          ElasticInferenceAcceleratorAssociationId: Schema.optionalKey(
            Schema.String,
          ),
          ElasticInferenceAcceleratorAssociationState: Schema.optionalKey(
            Schema.String,
          ),
          ElasticInferenceAcceleratorAssociationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Configured: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "HibernationOptions" }),
      {
        Configured: "configured",
      },
    ),
  ),
);

export type HibernationOptions = typeof HibernationOptions.Type;

export const LicenseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LicenseConfigurationArn: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "LicenseConfiguration" }),
      {
        LicenseConfigurationArn: "licenseConfigurationArn",
      },
    ),
  ),
);

export type LicenseConfiguration = typeof LicenseConfiguration.Type;

export const InstanceBootModeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("legacy-bios"),
    Schema.Literal("uefi"),
  ]).annotate({ identifier: "InstanceBootModeValues" }),
);

export type InstanceBootModeValues = typeof InstanceBootModeValues.Type;

export const MembershipType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("static"), Schema.Literal("igmp")]).annotate({
    identifier: "MembershipType",
  }),
);

export type MembershipType = typeof MembershipType.Type;

export const TransitGatewayMulitcastDomainAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("pendingAcceptance"),
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
      Schema.Literal("rejected"),
      Schema.Literal("failed"),
    ]).annotate({
      identifier: "TransitGatewayMulitcastDomainAssociationState",
    }),
  );

export type TransitGatewayMulitcastDomainAssociationState =
  typeof TransitGatewayMulitcastDomainAssociationState.Type;

export const DynamicRoutingValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "DynamicRoutingValue",
  }),
);

export type DynamicRoutingValue = typeof DynamicRoutingValue.Type;

export const DnsSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "DnsSupportValue",
  }),
);

export type DnsSupportValue = typeof DnsSupportValue.Type;

export const SecurityGroupReferencingSupportValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "SecurityGroupReferencingSupportValue" }),
  );

export type SecurityGroupReferencingSupportValue =
  typeof SecurityGroupReferencingSupportValue.Type;

export const Ipv6SupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "Ipv6SupportValue",
  }),
);

export type Ipv6SupportValue = typeof Ipv6SupportValue.Type;

export const ApplianceModeSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "ApplianceModeSupportValue",
  }),
);

export type ApplianceModeSupportValue = typeof ApplianceModeSupportValue.Type;

export const Ipv6CidrBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv6CidrBlock: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "Ipv6CidrBlock" }),
      {
        Ipv6CidrBlock: "ipv6CidrBlock",
      },
    ),
  ),
);

export type Ipv6CidrBlock = typeof Ipv6CidrBlock.Type;

export const CidrBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CidrBlock: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "CidrBlock" }),
      {
        CidrBlock: "cidrBlock",
      },
    ),
  ),
);

export type CidrBlock = typeof CidrBlock.Type;

export const VpcPeeringConnectionOptionsDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AllowDnsResolutionFromRemoteVpc: Schema.optionalKey(Schema.Boolean),
          AllowEgressFromLocalClassicLinkToRemoteVpc: Schema.optionalKey(
            Schema.Boolean,
          ),
          AllowEgressFromLocalVpcToRemoteClassicLink: Schema.optionalKey(
            Schema.Boolean,
          ),
        }).annotate({ identifier: "VpcPeeringConnectionOptionsDescription" }),
        {
          AllowDnsResolutionFromRemoteVpc: "allowDnsResolutionFromRemoteVpc",
          AllowEgressFromLocalClassicLinkToRemoteVpc:
            "allowEgressFromLocalClassicLinkToRemoteVpc",
          AllowEgressFromLocalVpcToRemoteClassicLink:
            "allowEgressFromLocalVpcToRemoteClassicLink",
        },
      ),
    ),
  );

export type VpcPeeringConnectionOptionsDescription =
  typeof VpcPeeringConnectionOptionsDescription.Type;

export const VpcPeeringConnectionStateReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("initiating-request"),
      Schema.Literal("pending-acceptance"),
      Schema.Literal("active"),
      Schema.Literal("deleted"),
      Schema.Literal("rejected"),
      Schema.Literal("failed"),
      Schema.Literal("expired"),
      Schema.Literal("provisioning"),
      Schema.Literal("deleting"),
    ]).annotate({ identifier: "VpcPeeringConnectionStateReasonCode" }),
  );

export type VpcPeeringConnectionStateReasonCode =
  typeof VpcPeeringConnectionStateReasonCode.Type;

export const WeekDay = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("sunday"),
    Schema.Literal("monday"),
    Schema.Literal("tuesday"),
    Schema.Literal("wednesday"),
    Schema.Literal("thursday"),
    Schema.Literal("friday"),
    Schema.Literal("saturday"),
  ]).annotate({ identifier: "WeekDay" }),
);

export type WeekDay = typeof WeekDay.Type;

export const SubnetCidrBlockStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("associating"),
    Schema.Literal("associated"),
    Schema.Literal("disassociating"),
    Schema.Literal("disassociated"),
    Schema.Literal("failing"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "SubnetCidrBlockStateCode" }),
);

export type SubnetCidrBlockStateCode = typeof SubnetCidrBlockStateCode.Type;

export const VpcCidrBlockStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("associating"),
    Schema.Literal("associated"),
    Schema.Literal("disassociating"),
    Schema.Literal("disassociated"),
    Schema.Literal("failing"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "VpcCidrBlockStateCode" }),
);

export type VpcCidrBlockStateCode = typeof VpcCidrBlockStateCode.Type;

export const S3Storage = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AWSAccessKeyId: Schema.optionalKey(Schema.String),
        Bucket: Schema.optionalKey(Schema.String),
        Prefix: Schema.optionalKey(Schema.String),
        UploadPolicy: Schema.optionalKey(Schema.String),
        UploadPolicySignature: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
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
  Schema.Union([
    Schema.Literal("available"),
    Schema.Literal("sold"),
    Schema.Literal("cancelled"),
    Schema.Literal("pending"),
  ]).annotate({ identifier: "ListingState" }),
);

export type ListingState = typeof ListingState.Type;

export const CancelBatchErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("fleetRequestIdDoesNotExist"),
    Schema.Literal("fleetRequestIdMalformed"),
    Schema.Literal("fleetRequestNotInCancellableState"),
    Schema.Literal("unexpectedError"),
  ]).annotate({ identifier: "CancelBatchErrorCode" }),
);

export type CancelBatchErrorCode = typeof CancelBatchErrorCode.Type;

export const HealthCheckPathSourceResponseObject =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SubnetId: Schema.optionalKey(Schema.String),
          SecurityGroupId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SubnetId: Schema.optionalKey(Schema.String),
          SecurityGroupId: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("used"),
    Schema.Literal("future"),
    Schema.Literal("cancelling"),
  ]).annotate({ identifier: "AllocationType" }),
);

export type AllocationType = typeof AllocationType.Type;

export const CapacityAllocationMetadataEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Key: Schema.optionalKey(Schema.String),
          Value: Schema.optionalKey(Schema.String),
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
  Schema.Literal("commitment-wind-down").annotate({
    identifier: "ApplyCancellationCharges",
  }),
);

export type ApplyCancellationCharges = typeof ApplyCancellationCharges.Type;

export const ModificationReservationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NewCommitmentEndDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          NewStartDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          NewCommitmentDuration: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
  Schema.Union([
    Schema.Literal("ip-name"),
    Schema.Literal("resource-name"),
  ]).annotate({ identifier: "HostnameType" }),
);

export type HostnameType = typeof HostnameType.Type;

export const BlockPublicAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("off"),
    Schema.Literal("block-bidirectional"),
    Schema.Literal("block-ingress"),
  ]).annotate({ identifier: "BlockPublicAccessMode" }),
);

export type BlockPublicAccessMode = typeof BlockPublicAccessMode.Type;

export const MacSystemIntegrityProtectionSettingStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabled"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "MacSystemIntegrityProtectionSettingStatus" }),
  );

export type MacSystemIntegrityProtectionSettingStatus =
  typeof MacSystemIntegrityProtectionSettingStatus.Type;

export const FleetLaunchTemplateSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateId: Schema.optionalKey(Schema.String),
          LaunchTemplateName: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinCodePoints(3),
              Schema.isMaxCodePoints(128),
              schemaPattern_4,
            ),
          ),
          Version: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DnsName: Schema.optionalKey(Schema.String),
          FipsDnsName: Schema.optionalKey(Schema.String),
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
  Schema.Literal("ova").annotate({ identifier: "ContainerFormat" }),
);

export type ContainerFormat = typeof ContainerFormat.Type;

export const ExportEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("citrix"),
    Schema.Literal("vmware"),
    Schema.Literal("microsoft"),
  ]).annotate({ identifier: "ExportEnvironment" }),
);

export type ExportEnvironment = typeof ExportEnvironment.Type;

export const IpamPoolSourceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("vpc").annotate({ identifier: "IpamPoolSourceResourceType" }),
);

export type IpamPoolSourceResourceType = typeof IpamPoolSourceResourceType.Type;

export const IpamScopeExternalAuthorityType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("infoblox").annotate({
      identifier: "IpamScopeExternalAuthorityType",
    }),
);

export type IpamScopeExternalAuthorityType =
  typeof IpamScopeExternalAuthorityType.Type;

export const NatGatewayApplianceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("network-firewall-proxy").annotate({
    identifier: "NatGatewayApplianceType",
  }),
);

export type NatGatewayApplianceType = typeof NatGatewayApplianceType.Type;

export const NatGatewayApplianceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("attaching"),
    Schema.Literal("attached"),
    Schema.Literal("detaching"),
    Schema.Literal("detached"),
    Schema.Literal("attach-failed"),
    Schema.Literal("detach-failed"),
  ]).annotate({ identifier: "NatGatewayApplianceState" }),
);

export type NatGatewayApplianceState = typeof NatGatewayApplianceState.Type;

export const NatGatewayApplianceModifyState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("modifying"),
      Schema.Literal("completed"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "NatGatewayApplianceModifyState" }),
);

export type NatGatewayApplianceModifyState =
  typeof NatGatewayApplianceModifyState.Type;

export const IcmpTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Type: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        From: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        To: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.Union([Schema.Literal("allow"), Schema.Literal("deny")]).annotate({
    identifier: "RuleAction",
  }),
);

export type RuleAction = typeof RuleAction.Type;

export const FilterPortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FromPort: Schema.optionalKey(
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
        ToPort: Schema.optionalKey(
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
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("granted"),
      Schema.Literal("revoking"),
      Schema.Literal("revoked"),
    ]).annotate({ identifier: "NetworkInterfacePermissionStateCode" }),
  );

export type NetworkInterfacePermissionStateCode =
  typeof NetworkInterfacePermissionStateCode.Type;

export const RouteServerPeerLivenessMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("bfd"),
      Schema.Literal("bgp-keepalive"),
    ]).annotate({ identifier: "RouteServerPeerLivenessMode" }),
);

export type RouteServerPeerLivenessMode =
  typeof RouteServerPeerLivenessMode.Type;

export const RouteServerBgpState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("up"), Schema.Literal("down")]).annotate({
    identifier: "RouteServerBgpState",
  }),
);

export type RouteServerBgpState = typeof RouteServerBgpState.Type;

export const RouteServerBfdState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("up"), Schema.Literal("down")]).annotate({
    identifier: "RouteServerBfdState",
  }),
);

export type RouteServerBfdState = typeof RouteServerBfdState.Type;

export const RouteOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CreateRouteTable"),
    Schema.Literal("CreateRoute"),
    Schema.Literal("EnableVgwRoutePropagation"),
    Schema.Literal("Advertisement"),
  ]).annotate({ identifier: "RouteOrigin" }),
);

export type RouteOrigin = typeof RouteOrigin.Type;

export const RouteState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("blackhole"),
    Schema.Literal("filtered"),
  ]).annotate({ identifier: "RouteState" }),
);

export type RouteState = typeof RouteState.Type;

export const SecondaryNetworkCidrBlockAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("association-failed"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
      Schema.Literal("disassociation-failed"),
    ]).annotate({ identifier: "SecondaryNetworkCidrBlockAssociationState" }),
  );

export type SecondaryNetworkCidrBlockAssociationState =
  typeof SecondaryNetworkCidrBlockAssociationState.Type;

export const SecondarySubnetCidrBlockAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("association-failed"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
      Schema.Literal("disassociation-failed"),
    ]).annotate({ identifier: "SecondarySubnetCidrBlockAssociationState" }),
  );

export type SecondarySubnetCidrBlockAssociationState =
  typeof SecondarySubnetCidrBlockAssociationState.Type;

export const AutoAcceptSharedAttachmentsValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "AutoAcceptSharedAttachmentsValue" }),
  );

export type AutoAcceptSharedAttachmentsValue =
  typeof AutoAcceptSharedAttachmentsValue.Type;

export const DefaultRouteTableAssociationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "DefaultRouteTableAssociationValue" }),
  );

export type DefaultRouteTableAssociationValue =
  typeof DefaultRouteTableAssociationValue.Type;

export const DefaultRouteTablePropagationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "DefaultRouteTablePropagationValue" }),
  );

export type DefaultRouteTablePropagationValue =
  typeof DefaultRouteTablePropagationValue.Type;

export const VpnEcmpSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "VpnEcmpSupportValue",
  }),
);

export type VpnEcmpSupportValue = typeof VpnEcmpSupportValue.Type;

export const MulticastSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "MulticastSupportValue",
  }),
);

export type MulticastSupportValue = typeof MulticastSupportValue.Type;

export const ProtocolValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("gre").annotate({ identifier: "ProtocolValue" }),
);

export type ProtocolValue = typeof ProtocolValue.Type;

export const Igmpv2SupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "Igmpv2SupportValue",
  }),
);

export type Igmpv2SupportValue = typeof Igmpv2SupportValue.Type;

export const StaticSourcesSupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("enable"), Schema.Literal("disable")]).annotate({
    identifier: "StaticSourcesSupportValue",
  }),
);

export type StaticSourcesSupportValue = typeof StaticSourcesSupportValue.Type;

export const AutoAcceptSharedAssociationsValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enable"),
      Schema.Literal("disable"),
    ]).annotate({ identifier: "AutoAcceptSharedAssociationsValue" }),
  );

export type AutoAcceptSharedAssociationsValue =
  typeof AutoAcceptSharedAssociationsValue.Type;

export const TransitGatewayPolicyRuleMetaData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MetaDataKey: Schema.optionalKey(Schema.String),
          MetaDataValue: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("http"),
      Schema.Literal("https"),
      Schema.Literal("tcp"),
    ]).annotate({ identifier: "VerifiedAccessEndpointProtocol" }),
);

export type VerifiedAccessEndpointProtocol =
  typeof VerifiedAccessEndpointProtocol.Type;

export const VerifiedAccessEndpointPortRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          FromPort: Schema.optionalKey(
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
          ToPort: Schema.optionalKey(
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
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("active"),
      Schema.Literal("updating"),
      Schema.Literal("deleting"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "VerifiedAccessEndpointStatusCode" }),
  );

export type VerifiedAccessEndpointStatusCode =
  typeof VerifiedAccessEndpointStatusCode.Type;

export const DnsRecordIpType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("ipv6"),
    Schema.Literal("service-defined"),
  ]).annotate({ identifier: "DnsRecordIpType" }),
);

export type DnsRecordIpType = typeof DnsRecordIpType.Type;

export const ServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Interface"),
    Schema.Literal("Gateway"),
    Schema.Literal("GatewayLoadBalancer"),
  ]).annotate({ identifier: "ServiceType" }),
);

export type ServiceType = typeof ServiceType.Type;

export const TunnelInsideIpVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "TunnelInsideIpVersion",
  }),
);

export type TunnelInsideIpVersion = typeof TunnelInsideIpVersion.Type;

export const VpnTunnelBandwidth = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("standard"), Schema.Literal("large")]).annotate({
    identifier: "VpnTunnelBandwidth",
  }),
);

export type VpnTunnelBandwidth = typeof VpnTunnelBandwidth.Type;

export const VpnStaticRouteSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Static").annotate({ identifier: "VpnStaticRouteSource" }),
);

export type VpnStaticRouteSource = typeof VpnStaticRouteSource.Type;

export const TelemetryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("UP"), Schema.Literal("DOWN")]).annotate({
    identifier: "TelemetryStatus",
  }),
);

export type TelemetryStatus = typeof TelemetryStatus.Type;

export const DeleteFleetErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("fleetIdDoesNotExist"),
    Schema.Literal("fleetIdMalformed"),
    Schema.Literal("fleetNotInDeletableState"),
    Schema.Literal("unexpectedError"),
  ]).annotate({ identifier: "DeleteFleetErrorCode" }),
);

export type DeleteFleetErrorCode = typeof DeleteFleetErrorCode.Type;

export const LaunchTemplateErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("launchTemplateIdDoesNotExist"),
    Schema.Literal("launchTemplateIdMalformed"),
    Schema.Literal("launchTemplateNameDoesNotExist"),
    Schema.Literal("launchTemplateNameMalformed"),
    Schema.Literal("launchTemplateVersionDoesNotExist"),
    Schema.Literal("unexpectedError"),
  ]).annotate({ identifier: "LaunchTemplateErrorCode" }),
);

export type LaunchTemplateErrorCode = typeof LaunchTemplateErrorCode.Type;

export const DeleteQueuedReservedInstancesErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("reserved-instances-id-invalid"),
      Schema.Literal("reserved-instances-not-in-queued-state"),
      Schema.Literal("unexpected-error"),
    ]).annotate({ identifier: "DeleteQueuedReservedInstancesErrorCode" }),
  );

export type DeleteQueuedReservedInstancesErrorCode =
  typeof DeleteQueuedReservedInstancesErrorCode.Type;

export const IpamPoolCidrFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("cidr-not-available"),
    Schema.Literal("limit-exceeded"),
  ]).annotate({ identifier: "IpamPoolCidrFailureCode" }),
);

export type IpamPoolCidrFailureCode = typeof IpamPoolCidrFailureCode.Type;

export const VpcEncryptionControlExclusionState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("enabling"),
      Schema.Literal("enabled"),
      Schema.Literal("disabling"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "VpcEncryptionControlExclusionState" }),
  );

export type VpcEncryptionControlExclusionState =
  typeof VpcEncryptionControlExclusionState.Type;

export const VCpuCountRangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.Number.check(Schema.isFinite()),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "VCpuCountRangeRequest" }),
);

export type VCpuCountRangeRequest = typeof VCpuCountRangeRequest.Type;

export const MemoryMiBRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Min: Schema.Number.check(Schema.isFinite()),
    Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "MemoryMiBRequest" }),
);

export type MemoryMiBRequest = typeof MemoryMiBRequest.Type;

export const CpuManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("intel"),
    Schema.Literal("amd"),
    Schema.Literal("amazon-web-services"),
    Schema.Literal("apple"),
  ]).annotate({ identifier: "CpuManufacturer" }),
);

export type CpuManufacturer = typeof CpuManufacturer.Type;

export const MemoryGiBPerVCpuRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Max: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      }).annotate({ identifier: "MemoryGiBPerVCpuRequest" }),
    ),
  ),
);

export type MemoryGiBPerVCpuRequest = typeof MemoryGiBPerVCpuRequest.Type;

export const InstanceGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("current"),
    Schema.Literal("previous"),
  ]).annotate({ identifier: "InstanceGeneration" }),
);

export type InstanceGeneration = typeof InstanceGeneration.Type;

export const BareMetal = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "BareMetal" }),
);

export type BareMetal = typeof BareMetal.Type;

export const BurstablePerformance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "BurstablePerformance" }),
);

export type BurstablePerformance = typeof BurstablePerformance.Type;

export const NetworkInterfaceCountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        }).annotate({ identifier: "NetworkInterfaceCountRequest" }),
      ),
    ),
);

export type NetworkInterfaceCountRequest =
  typeof NetworkInterfaceCountRequest.Type;

export const LocalStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("included"),
    Schema.Literal("required"),
    Schema.Literal("excluded"),
  ]).annotate({ identifier: "LocalStorage" }),
);

export type LocalStorage = typeof LocalStorage.Type;

export const LocalStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("hdd"), Schema.Literal("ssd")]).annotate({
    identifier: "LocalStorageType",
  }),
);

export type LocalStorageType = typeof LocalStorageType.Type;

export const TotalLocalStorageGBRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Max: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
      }).annotate({ identifier: "TotalLocalStorageGBRequest" }),
    ),
  ),
);

export type TotalLocalStorageGBRequest = typeof TotalLocalStorageGBRequest.Type;

export const BaselineEbsBandwidthMbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        }).annotate({ identifier: "BaselineEbsBandwidthMbpsRequest" }),
      ),
    ),
);

export type BaselineEbsBandwidthMbpsRequest =
  typeof BaselineEbsBandwidthMbpsRequest.Type;

export const AcceleratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("gpu"),
    Schema.Literal("fpga"),
    Schema.Literal("inference"),
    Schema.Literal("media"),
  ]).annotate({ identifier: "AcceleratorType" }),
);

export type AcceleratorType = typeof AcceleratorType.Type;

export const AcceleratorCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "AcceleratorCountRequest" }),
    ),
  ),
);

export type AcceleratorCountRequest = typeof AcceleratorCountRequest.Type;

export const AcceleratorManufacturer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("amazon-web-services"),
    Schema.Literal("amd"),
    Schema.Literal("nvidia"),
    Schema.Literal("xilinx"),
    Schema.Literal("habana"),
  ]).annotate({ identifier: "AcceleratorManufacturer" }),
);

export type AcceleratorManufacturer = typeof AcceleratorManufacturer.Type;

export const AcceleratorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("a100"),
    Schema.Literal("inferentia"),
    Schema.Literal("k520"),
    Schema.Literal("k80"),
    Schema.Literal("m60"),
    Schema.Literal("radeon-pro-v520"),
    Schema.Literal("t4"),
    Schema.Literal("vu9p"),
    Schema.Literal("v100"),
    Schema.Literal("a10g"),
    Schema.Literal("h100"),
    Schema.Literal("t4g"),
    Schema.Literal("l40s"),
    Schema.Literal("l4"),
    Schema.Literal("gaudi-hl-205"),
    Schema.Literal("inferentia2"),
    Schema.Literal("trainium"),
    Schema.Literal("trainium2"),
    Schema.Literal("u30"),
  ]).annotate({ identifier: "AcceleratorName" }),
);

export type AcceleratorName = typeof AcceleratorName.Type;

export const AcceleratorTotalMemoryMiBRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        }).annotate({ identifier: "AcceleratorTotalMemoryMiBRequest" }),
      ),
    ),
  );

export type AcceleratorTotalMemoryMiBRequest =
  typeof AcceleratorTotalMemoryMiBRequest.Type;

export const NetworkBandwidthGbpsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Min: Schema.optionalKey(
            Schema.Number.annotate({ format: "double" }).check(
              Schema.isFinite(),
            ),
          ),
          Max: Schema.optionalKey(
            Schema.Number.annotate({ format: "double" }).check(
              Schema.isFinite(),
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
    Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("failed-to-terminate"),
      Schema.Literal("terminating"),
      Schema.Literal("terminated"),
    ]).annotate({ identifier: "ClientVpnConnectionStatusCode" }),
);

export type ClientVpnConnectionStatusCode =
  typeof ClientVpnConnectionStatusCode.Type;

export const AssociatedNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("vpc").annotate({ identifier: "AssociatedNetworkType" }),
);

export type AssociatedNetworkType = typeof AssociatedNetworkType.Type;

export const ClientVpnAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("certificate-authentication"),
      Schema.Literal("directory-service-authentication"),
      Schema.Literal("federated-authentication"),
    ]).annotate({ identifier: "ClientVpnAuthenticationType" }),
);

export type ClientVpnAuthenticationType =
  typeof ClientVpnAuthenticationType.Type;

export const DirectoryServiceAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DirectoryId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientRootCertificateChain: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "CertificateAuthentication" }),
      {
        ClientRootCertificateChain: "clientRootCertificateChain",
      },
    ),
  ),
);

export type CertificateAuthentication = typeof CertificateAuthentication.Type;

export const FederatedAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SamlProviderArn: Schema.optionalKey(Schema.String),
        SelfServiceSamlProviderArn: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.Union([Schema.Literal("OK"), Schema.Literal("IMPAIRED")]).annotate({
    identifier: "ElasticGpuStatus",
  }),
);

export type ElasticGpuStatus = typeof ElasticGpuStatus.Type;

export const DefaultTargetCapacityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("spot"),
    Schema.Literal("on-demand"),
    Schema.Literal("capacity-block"),
    Schema.Literal("reserved-capacity"),
  ]).annotate({ identifier: "DefaultTargetCapacityType" }),
);

export type DefaultTargetCapacityType = typeof DefaultTargetCapacityType.Type;

export const TargetCapacityUnitType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("vcpu"),
    Schema.Literal("memory-mib"),
    Schema.Literal("units"),
  ]).annotate({ identifier: "TargetCapacityUnitType" }),
);

export type TargetCapacityUnitType = typeof TargetCapacityUnitType.Type;

export const SpotAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("lowest-price"),
    Schema.Literal("diversified"),
    Schema.Literal("capacity-optimized"),
    Schema.Literal("capacity-optimized-prioritized"),
    Schema.Literal("price-capacity-optimized"),
  ]).annotate({ identifier: "SpotAllocationStrategy" }),
);

export type SpotAllocationStrategy = typeof SpotAllocationStrategy.Type;

export const SpotInstanceInterruptionBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("hibernate"),
      Schema.Literal("stop"),
      Schema.Literal("terminate"),
    ]).annotate({ identifier: "SpotInstanceInterruptionBehavior" }),
  );

export type SpotInstanceInterruptionBehavior =
  typeof SpotInstanceInterruptionBehavior.Type;

export const FleetOnDemandAllocationStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("lowest-price"),
      Schema.Literal("prioritized"),
    ]).annotate({ identifier: "FleetOnDemandAllocationStrategy" }),
);

export type FleetOnDemandAllocationStrategy =
  typeof FleetOnDemandAllocationStrategy.Type;

export const ReservedCapacityAllocationStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("prioritized").annotate({
      identifier: "ReservedCapacityAllocationStrategy",
    }),
  );

export type ReservedCapacityAllocationStrategy =
  typeof ReservedCapacityAllocationStrategy.Type;

export const FleetReservationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("on-demand-capacity-reservation"),
    Schema.Literal("capacity-block"),
    Schema.Literal("interruptible-capacity-reservation"),
  ]).annotate({ identifier: "FleetReservationType" }),
);

export type FleetReservationType = typeof FleetReservationType.Type;

export const DestinationFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("plain-text"),
    Schema.Literal("parquet"),
  ]).annotate({ identifier: "DestinationFileFormat" }),
);

export type DestinationFileFormat = typeof DestinationFileFormat.Type;

export const TaggableResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("network-interface"),
    Schema.Literal("instance"),
    Schema.Literal("auto-scaling-group"),
  ]).annotate({ identifier: "TaggableResourceType" }),
);

export type TaggableResourceType = typeof TaggableResourceType.Type;

export const FpgaImageStateCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("failed"),
    Schema.Literal("available"),
    Schema.Literal("unavailable"),
  ]).annotate({ identifier: "FpgaImageStateCode" }),
);

export type FpgaImageStateCode = typeof FpgaImageStateCode.Type;

export const InstanceCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailableCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        InstanceType: Schema.optionalKey(Schema.String),
        TotalCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AmdSevSnp" }),
);

export type AmdSevSnp = typeof AmdSevSnp.Type;

export const ImageUsageResourceTypeOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          OptionName: Schema.optionalKey(Schema.String),
          OptionValues: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceType: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "InstanceTypeItem" }),
      {
        InstanceType: "instanceType",
      },
    ),
  ),
);

export type InstanceTypeItem = typeof InstanceTypeItem.Type;

export const InstanceStateName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("running"),
    Schema.Literal("shutting-down"),
    Schema.Literal("terminated"),
    Schema.Literal("stopping"),
    Schema.Literal("stopped"),
  ]).annotate({ identifier: "InstanceStateName" }),
);

export type InstanceStateName = typeof InstanceStateName.Type;

export const SummaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ok"),
    Schema.Literal("impaired"),
    Schema.Literal("insufficient-data"),
    Schema.Literal("not-applicable"),
    Schema.Literal("initializing"),
  ]).annotate({ identifier: "SummaryStatus" }),
);

export type SummaryStatus = typeof SummaryStatus.Type;

export const ArchitectureType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("i386"),
    Schema.Literal("x86_64"),
    Schema.Literal("arm64"),
    Schema.Literal("x86_64_mac"),
    Schema.Literal("arm64_mac"),
  ]).annotate({ identifier: "ArchitectureType" }),
);

export type ArchitectureType = typeof ArchitectureType.Type;

export const SupportedAdditionalProcessorFeature =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("amd-sev-snp"),
      Schema.Literal("nested-virtualization"),
    ]).annotate({ identifier: "SupportedAdditionalProcessorFeature" }),
  );

export type SupportedAdditionalProcessorFeature =
  typeof SupportedAdditionalProcessorFeature.Type;

export const EphemeralNvmeSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "EphemeralNvmeSupport" }),
);

export type EphemeralNvmeSupport = typeof EphemeralNvmeSupport.Type;

export const InstanceStorageEncryptionSupport =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("unsupported"),
      Schema.Literal("required"),
    ]).annotate({ identifier: "InstanceStorageEncryptionSupport" }),
  );

export type InstanceStorageEncryptionSupport =
  typeof InstanceStorageEncryptionSupport.Type;

export const EbsOptimizedSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
    Schema.Literal("default"),
  ]).annotate({ identifier: "EbsOptimizedSupport" }),
);

export type EbsOptimizedSupport = typeof EbsOptimizedSupport.Type;

export const EbsEncryptionSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
  ]).annotate({ identifier: "EbsEncryptionSupport" }),
);

export type EbsEncryptionSupport = typeof EbsEncryptionSupport.Type;

export const EbsOptimizedInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        BaselineBandwidthInMbps: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        BaselineThroughputInMBps: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        BaselineIops: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaximumBandwidthInMbps: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaximumThroughputInMBps: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        MaximumIops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "EbsNvmeSupport" }),
);

export type EbsNvmeSupport = typeof EbsNvmeSupport.Type;

export const AttachmentLimitType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("shared"),
    Schema.Literal("dedicated"),
  ]).annotate({ identifier: "AttachmentLimitType" }),
);

export type AttachmentLimitType = typeof AttachmentLimitType.Type;

export const EbsCardInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EbsCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        BaselineBandwidthInMbps: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        BaselineThroughputInMBps: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        BaselineIops: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaximumBandwidthInMbps: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaximumThroughputInMBps: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        MaximumIops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
    Schema.Literal("required"),
  ]).annotate({ identifier: "EnaSupport" }),
);

export type EnaSupport = typeof EnaSupport.Type;

export const EfaInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        MaximumEfaInterfaces: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("vpc-1"),
    Schema.Literal("ebs-1"),
  ]).annotate({ identifier: "BandwidthWeightingType" }),
);

export type BandwidthWeightingType = typeof BandwidthWeightingType.Type;

export const FlexibleEnaQueuesSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unsupported"),
    Schema.Literal("supported"),
  ]).annotate({ identifier: "FlexibleEnaQueuesSupport" }),
);

export type FlexibleEnaQueuesSupport = typeof FlexibleEnaQueuesSupport.Type;

export const DefaultConnectionTrackingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DefaultTcpEstablishedTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          DefaultUdpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          DefaultUdpStreamTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
  Schema.Union([
    Schema.Literal("cluster"),
    Schema.Literal("partition"),
    Schema.Literal("spread"),
  ]).annotate({ identifier: "PlacementGroupStrategy" }),
);

export type PlacementGroupStrategy = typeof PlacementGroupStrategy.Type;

export const AnalysisComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        Arn: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DestinationCidr: Schema.optionalKey(Schema.String),
        DestinationPrefixListId: Schema.optionalKey(Schema.String),
        EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
        GatewayId: Schema.optionalKey(Schema.String),
        InstanceId: Schema.optionalKey(Schema.String),
        NatGatewayId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        Origin: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(Schema.String),
        CarrierGatewayId: Schema.optionalKey(Schema.String),
        CoreNetworkArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        LocalGatewayId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DestinationCidr: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(Schema.String),
          RouteOrigin: Schema.optionalKey(Schema.String),
          PrefixListId: Schema.optionalKey(Schema.String),
          AttachmentId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LoadBalancerPort: Schema.optionalKey(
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
          InstancePort: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
        }).annotate({ identifier: "AttachmentEnaSrdUdpSpecification" }),
        {
          EnaSrdUdpEnabled: "enaSrdUdpEnabled",
        },
      ),
    ),
  );

export type AttachmentEnaSrdUdpSpecification =
  typeof AttachmentEnaSrdUdpSpecification.Type;

export const RecurringChargeFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Hourly").annotate({ identifier: "RecurringChargeFrequency" }),
);

export type RecurringChargeFrequency = typeof RecurringChargeFrequency.Type;

export const AllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("lowestPrice"),
    Schema.Literal("diversified"),
    Schema.Literal("capacityOptimized"),
    Schema.Literal("capacityOptimizedPrioritized"),
    Schema.Literal("priceCapacityOptimized"),
  ]).annotate({ identifier: "AllocationStrategy" }),
);

export type AllocationStrategy = typeof AllocationStrategy.Type;

export const OnDemandAllocationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("lowestPrice"),
    Schema.Literal("prioritized"),
  ]).annotate({ identifier: "OnDemandAllocationStrategy" }),
);

export type OnDemandAllocationStrategy = typeof OnDemandAllocationStrategy.Type;

export const ExcessCapacityTerminationPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("noTermination"),
      Schema.Literal("default"),
    ]).annotate({ identifier: "ExcessCapacityTerminationPolicy" }),
);

export type ExcessCapacityTerminationPolicy =
  typeof ExcessCapacityTerminationPolicy.Type;

export const IamInstanceProfileSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Arn: Schema.optionalKey(Schema.String),
          Name: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.Boolean,
        }).annotate({ identifier: "RunInstancesMonitoringEnabled" }),
        {
          Enabled: "enabled",
        },
      ),
    ),
);

export type RunInstancesMonitoringEnabled =
  typeof RunInstancesMonitoringEnabled.Type;

export const VolumeStatusInfoStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ok"),
    Schema.Literal("impaired"),
    Schema.Literal("insufficient-data"),
    Schema.Literal("warning"),
  ]).annotate({ identifier: "VolumeStatusInfoStatus" }),
);

export type VolumeStatusInfoStatus = typeof VolumeStatusInfoStatus.Type;

export const InitializationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("default"),
    Schema.Literal("provisioned-rate"),
    Schema.Literal("volume-copy"),
  ]).annotate({ identifier: "InitializationType" }),
);

export type InitializationType = typeof InitializationType.Type;

export const DisableFastSnapshotRestoreStateError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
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
  Schema.Union([
    Schema.Literal("reservation-total-capacity-hrs-vcpu"),
    Schema.Literal("reservation-total-capacity-hrs-inst"),
    Schema.Literal("reservation-max-size-vcpu"),
    Schema.Literal("reservation-max-size-inst"),
    Schema.Literal("reservation-min-size-vcpu"),
    Schema.Literal("reservation-min-size-inst"),
    Schema.Literal("reservation-unused-total-capacity-hrs-vcpu"),
    Schema.Literal("reservation-unused-total-capacity-hrs-inst"),
    Schema.Literal("reservation-unused-total-estimated-cost"),
    Schema.Literal("reservation-max-unused-size-vcpu"),
    Schema.Literal("reservation-max-unused-size-inst"),
    Schema.Literal("reservation-min-unused-size-vcpu"),
    Schema.Literal("reservation-min-unused-size-inst"),
    Schema.Literal("reservation-max-utilization"),
    Schema.Literal("reservation-min-utilization"),
    Schema.Literal("reservation-avg-utilization-vcpu"),
    Schema.Literal("reservation-avg-utilization-inst"),
    Schema.Literal("reservation-total-count"),
    Schema.Literal("reservation-total-estimated-cost"),
    Schema.Literal("reservation-avg-future-size-vcpu"),
    Schema.Literal("reservation-avg-future-size-inst"),
    Schema.Literal("reservation-min-future-size-vcpu"),
    Schema.Literal("reservation-min-future-size-inst"),
    Schema.Literal("reservation-max-future-size-vcpu"),
    Schema.Literal("reservation-max-future-size-inst"),
    Schema.Literal("reservation-avg-committed-size-vcpu"),
    Schema.Literal("reservation-avg-committed-size-inst"),
    Schema.Literal("reservation-max-committed-size-vcpu"),
    Schema.Literal("reservation-max-committed-size-inst"),
    Schema.Literal("reservation-min-committed-size-vcpu"),
    Schema.Literal("reservation-min-committed-size-inst"),
    Schema.Literal("reserved-total-usage-hrs-vcpu"),
    Schema.Literal("reserved-total-usage-hrs-inst"),
    Schema.Literal("reserved-total-estimated-cost"),
    Schema.Literal("unreserved-total-usage-hrs-vcpu"),
    Schema.Literal("unreserved-total-usage-hrs-inst"),
    Schema.Literal("unreserved-total-estimated-cost"),
    Schema.Literal("spot-total-usage-hrs-vcpu"),
    Schema.Literal("spot-total-usage-hrs-inst"),
    Schema.Literal("spot-total-estimated-cost"),
    Schema.Literal("spot-avg-run-time-before-interruption-inst"),
    Schema.Literal("spot-max-run-time-before-interruption-inst"),
    Schema.Literal("spot-min-run-time-before-interruption-inst"),
    Schema.Literal("spot-total-interruptions-inst"),
    Schema.Literal("spot-total-interruptions-vcpu"),
    Schema.Literal("spot-total-count-inst"),
    Schema.Literal("spot-total-count-vcpu"),
    Schema.Literal("spot-interruption-rate-inst"),
    Schema.Literal("spot-interruption-rate-vcpu"),
    Schema.Literal("capacity-total-requested-vcpu"),
    Schema.Literal("capacity-total-fulfilled-vcpu"),
    Schema.Literal("spot-capacity-total-requested-vcpu"),
    Schema.Literal("spot-capacity-total-fulfilled-vcpu"),
    Schema.Literal("capacity-request-fulfillment-rate"),
    Schema.Literal("avg-inst-az-count-per-requested-vcpu"),
    Schema.Literal("inst-az-fulfillment-rate"),
    Schema.Literal("spot-capacity-request-fulfillment-rate"),
    Schema.Literal("spot-avg-inst-az-count-per-requested-vcpu"),
    Schema.Literal("spot-inst-az-fulfillment-rate"),
  ]).annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const IpamDiscoveryFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("assume-role-failure"),
    Schema.Literal("throttling-failure"),
    Schema.Literal("unauthorized-failure"),
  ]).annotate({ identifier: "IpamDiscoveryFailureCode" }),
);

export type IpamDiscoveryFailureCode = typeof IpamDiscoveryFailureCode.Type;

export const IpamPublicAddressTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Key: Schema.optionalKey(Schema.String),
        Value: Schema.optionalKey(Schema.String),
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
    Schema.Union([
      Schema.Literal("equals"),
      Schema.Literal("not-equals"),
      Schema.Literal("subnet-of"),
    ]).annotate({ identifier: "IpamPrefixListResolverRuleConditionOperation" }),
  );

export type IpamPrefixListResolverRuleConditionOperation =
  typeof IpamPrefixListResolverRuleConditionOperation.Type;

export const InstanceIpv6Address = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv6Address: Schema.optionalKey(Schema.String),
        IsPrimaryIpv6: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Primary: Schema.optionalKey(Schema.Boolean),
          PrivateIpAddress: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv4Prefix: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv6Prefix: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TcpEstablishedTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpStreamTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
  Schema.Union([
    Schema.Literal("spot"),
    Schema.Literal("capacity-block"),
    Schema.Literal("interruptible-capacity-reservation"),
    Schema.Literal("on-demand"),
  ]).annotate({ identifier: "MarketType" }),
);

export type MarketType = typeof MarketType.Type;

export const AmdSevSnpSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("enabled"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "AmdSevSnpSpecification" }),
);

export type AmdSevSnpSpecification = typeof AmdSevSnpSpecification.Type;

export const CapacityReservationPreference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("capacity-reservations-only"),
      Schema.Literal("open"),
      Schema.Literal("none"),
    ]).annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference =
  typeof CapacityReservationPreference.Type;

export const CapacityReservationTargetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationId: Schema.optionalKey(Schema.String),
          CapacityReservationResourceGroupArn: Schema.optionalKey(
            Schema.String,
          ),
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
    Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("applied"),
    ]).annotate({ identifier: "LaunchTemplateInstanceMetadataOptionsState" }),
  );

export type LaunchTemplateInstanceMetadataOptionsState =
  typeof LaunchTemplateInstanceMetadataOptionsState.Type;

export const LaunchTemplateHttpTokensState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("optional"),
      Schema.Literal("required"),
    ]).annotate({ identifier: "LaunchTemplateHttpTokensState" }),
);

export type LaunchTemplateHttpTokensState =
  typeof LaunchTemplateHttpTokensState.Type;

export const LaunchTemplateInstanceMetadataEndpointState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "LaunchTemplateInstanceMetadataEndpointState" }),
  );

export type LaunchTemplateInstanceMetadataEndpointState =
  typeof LaunchTemplateInstanceMetadataEndpointState.Type;

export const LaunchTemplateInstanceMetadataProtocolIpv6 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "LaunchTemplateInstanceMetadataProtocolIpv6" }),
  );

export type LaunchTemplateInstanceMetadataProtocolIpv6 =
  typeof LaunchTemplateInstanceMetadataProtocolIpv6.Type;

export const LaunchTemplateInstanceMetadataTagsState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("disabled"),
      Schema.Literal("enabled"),
    ]).annotate({ identifier: "LaunchTemplateInstanceMetadataTagsState" }),
  );

export type LaunchTemplateInstanceMetadataTagsState =
  typeof LaunchTemplateInstanceMetadataTagsState.Type;

export const VCpuCountRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Max: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Max: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Max: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Min: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Max: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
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
    Schema.Union([
      Schema.Literal("default"),
      Schema.Literal("disabled"),
    ]).annotate({ identifier: "LaunchTemplateAutoRecoveryState" }),
);

export type LaunchTemplateAutoRecoveryState =
  typeof LaunchTemplateAutoRecoveryState.Type;

export const SecondaryInterfacePrivateIpAddressSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PrivateIpAddress: Schema.optionalKey(Schema.String),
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

export const RouteServerRouteInstallationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("installed"),
      Schema.Literal("rejected"),
    ]).annotate({ identifier: "RouteServerRouteInstallationStatus" }),
  );

export type RouteServerRouteInstallationStatus =
  typeof RouteServerRouteInstallationStatus.Type;

export const UnsuccessfulInstanceCreditSpecificationErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("InvalidInstanceID.Malformed"),
      Schema.Literal("InvalidInstanceID.NotFound"),
      Schema.Literal("IncorrectInstanceState"),
      Schema.Literal("InstanceCreditSpecification.NotSupported"),
    ]).annotate({
      identifier: "UnsuccessfulInstanceCreditSpecificationErrorCode",
    }),
  );

export type UnsuccessfulInstanceCreditSpecificationErrorCode =
  typeof UnsuccessfulInstanceCreditSpecificationErrorCode.Type;

export const MonitoringState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("disabled"),
    Schema.Literal("disabling"),
    Schema.Literal("enabled"),
    Schema.Literal("pending"),
  ]).annotate({ identifier: "MonitoringState" }),
);

export type MonitoringState = typeof MonitoringState.Type;

export const InstanceNetworkInterfaceAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CarrierIp: Schema.optionalKey(Schema.String),
          CustomerOwnedIp: Schema.optionalKey(Schema.String),
          IpOwnerId: Schema.optionalKey(Schema.String),
          PublicDnsName: Schema.optionalKey(Schema.String),
          PublicIp: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv4Prefix: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "InstanceIpv4Prefix" }),
      {
        Ipv4Prefix: "ipv4Prefix",
      },
    ),
  ),
);

export type InstanceIpv4Prefix = typeof InstanceIpv4Prefix.Type;

export const InstanceIpv6Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ipv6Prefix: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TcpEstablishedTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpStreamTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PrivateIpAddress: Schema.optionalKey(Schema.String),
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

export const PlacementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupName: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "PlacementResponse" }),
      {
        GroupName: "groupName",
      },
    ),
  ),
);

export type PlacementResponse = typeof PlacementResponse.Type;

export const ResourceStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Resources: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        ResourceTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.Union([
    Schema.Literal("enabling"),
    Schema.Literal("enabled"),
    Schema.Literal("disabling"),
    Schema.Literal("disabled"),
  ]).annotate({ identifier: "EncryptionStateValue" }),
);

export type EncryptionStateValue = typeof EncryptionStateValue.Type;

export const BgpStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("up"), Schema.Literal("down")]).annotate({
    identifier: "BgpStatus",
  }),
);

export type BgpStatus = typeof BgpStatus.Type;

export const Phase1EncryptionAlgorithmsListValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Value: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Value: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Value: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Value: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Value: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Value: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Value: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "IKEVersionsListValue" }),
      {
        Value: "value",
      },
    ),
  ),
);

export type IKEVersionsListValue = typeof IKEVersionsListValue.Type;

export const ApplicationStatusEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ok"),
    Schema.Literal("impaired"),
    Schema.Literal("initializing"),
    Schema.Literal("insufficient-data"),
    Schema.Literal("not-applicable"),
    Schema.Literal("suppressed"),
  ]).annotate({ identifier: "ApplicationStatusEnum" }),
);

export type ApplicationStatusEnum = typeof ApplicationStatusEnum.Type;

export const ClientVpnEndpointAttributeStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("applying"),
      Schema.Literal("applied"),
    ]).annotate({ identifier: "ClientVpnEndpointAttributeStatusCode" }),
  );

export type ClientVpnEndpointAttributeStatusCode =
  typeof ClientVpnEndpointAttributeStatusCode.Type;

export const ClientVpnDeviceTrustProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("crowdstrike"),
      Schema.Literal("jamf"),
      Schema.Literal("jumpcloud"),
    ]).annotate({ identifier: "ClientVpnDeviceTrustProviderType" }),
  );

export type ClientVpnDeviceTrustProviderType =
  typeof ClientVpnDeviceTrustProviderType.Type;

export const FleetCapacityReservationUsageStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("use-capacity-reservations-first").annotate({
      identifier: "FleetCapacityReservationUsageStrategy",
    }),
  );

export type FleetCapacityReservationUsageStrategy =
  typeof FleetCapacityReservationUsageStrategy.Type;

export const ReservedCapacityFallbackMarketType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("on-demand").annotate({
      identifier: "ReservedCapacityFallbackMarketType",
    }),
  );

export type ReservedCapacityFallbackMarketType =
  typeof ReservedCapacityFallbackMarketType.Type;

export const StatusName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("reachability").annotate({ identifier: "StatusName" }),
);

export type StatusName = typeof StatusName.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("passed"),
    Schema.Literal("failed"),
    Schema.Literal("insufficient-data"),
    Schema.Literal("initializing"),
  ]).annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const DiskType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("hdd"), Schema.Literal("ssd")]).annotate({
    identifier: "DiskType",
  }),
);

export type DiskType = typeof DiskType.Type;

export const NetworkCardInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("interface"),
    Schema.Literal("efa"),
    Schema.Literal("efa-only"),
    Schema.Literal("secondary"),
  ]).annotate({ identifier: "NetworkCardInterfaceType" }),
);

export type NetworkCardInterfaceType = typeof NetworkCardInterfaceType.Type;

export const GpuDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SizeInMiB: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "GpuDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type GpuDeviceMemoryInfo = typeof GpuDeviceMemoryInfo.Type;

export const FpgaDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SizeInMiB: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "FpgaDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type FpgaDeviceMemoryInfo = typeof FpgaDeviceMemoryInfo.Type;

export const InferenceDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SizeInMiB: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "InferenceDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type InferenceDeviceMemoryInfo = typeof InferenceDeviceMemoryInfo.Type;

export const MediaDeviceMemoryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SizeInMiB: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "MediaDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type MediaDeviceMemoryInfo = typeof MediaDeviceMemoryInfo.Type;

export const NeuronDeviceCoreInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Version: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SizeInMiB: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      }).annotate({ identifier: "NeuronDeviceMemoryInfo" }),
      {
        SizeInMiB: "sizeInMiB",
      },
    ),
  ),
);

export type NeuronDeviceMemoryInfo = typeof NeuronDeviceMemoryInfo.Type;

export const RuleOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Keyword: Schema.optionalKey(Schema.String),
        Settings: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RuleGroupArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        RuleGroupType: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "RuleGroupTypePair" }),
      {
        RuleGroupArn: "ruleGroupArn",
        RuleGroupType: "ruleGroupType",
      },
    ),
  ),
);

export type RuleGroupTypePair = typeof RuleGroupTypePair.Type;

export const SpotFleetMonitoring = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Enabled: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv4Prefix: Schema.optionalKey(Schema.String),
        }).annotate({ identifier: "Ipv4PrefixSpecificationRequest" }),
      ),
    ),
);

export type Ipv4PrefixSpecificationRequest =
  typeof Ipv4PrefixSpecificationRequest.Type;

export const Ipv6PrefixSpecificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv6Prefix: Schema.optionalKey(Schema.String),
        }).annotate({ identifier: "Ipv6PrefixSpecificationRequest" }),
      ),
    ),
);

export type Ipv6PrefixSpecificationRequest =
  typeof Ipv6PrefixSpecificationRequest.Type;

export const ConnectionTrackingSpecificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TcpEstablishedTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpStreamTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UdpTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
        }).annotate({ identifier: "ConnectionTrackingSpecificationRequest" }),
      ),
    ),
  );

export type ConnectionTrackingSpecificationRequest =
  typeof ConnectionTrackingSpecificationRequest.Type;

export const VolumeStatusName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("io-enabled"),
    Schema.Literal("io-performance"),
    Schema.Literal("initialization-state"),
  ]).annotate({ identifier: "VolumeStatusName" }),
);

export type VolumeStatusName = typeof VolumeStatusName.Type;

export const LaunchTemplateEnaSrdUdpSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LogEnabled: Schema.optionalKey(Schema.Boolean),
        LogGroupArn: Schema.optionalKey(Schema.String),
        LogOutputFormat: Schema.optionalKey(Schema.String),
        BgpLogEnabled: Schema.optionalKey(Schema.Boolean),
        BgpLogGroupArn: Schema.optionalKey(Schema.String),
        BgpLogOutputFormat: Schema.optionalKey(Schema.String),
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

export const ApplicationStatusCheckEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("passed"),
    Schema.Literal("failed"),
    Schema.Literal("initializing"),
    Schema.Literal("insufficient-data"),
    Schema.Literal("not-applicable"),
  ]).annotate({ identifier: "ApplicationStatusCheckEnum" }),
);

export type ApplicationStatusCheckEnum = typeof ApplicationStatusCheckEnum.Type;

export const ApplicationStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String),
        StatusCode: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Protocol: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceFamily: Schema.optionalKey(Schema.String),
        }).annotate({ identifier: "PerformanceFactorReferenceRequest" }),
      ),
    ),
  );

export type PerformanceFactorReferenceRequest =
  typeof PerformanceFactorReferenceRequest.Type;

export const FleetReplacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("launch"),
    Schema.Literal("launch-before-terminate"),
  ]).annotate({ identifier: "FleetReplacementStrategy" }),
);

export type FleetReplacementStrategy = typeof FleetReplacementStrategy.Type;

export const ReplacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("launch"),
    Schema.Literal("launch-before-terminate"),
  ]).annotate({ identifier: "ReplacementStrategy" }),
);

export type ReplacementStrategy = typeof ReplacementStrategy.Type;

export const ClassicLoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "ClassicLoadBalancer" }),
      {
        Name: "name",
      },
    ),
  ),
);

export type ClassicLoadBalancer = typeof ClassicLoadBalancer.Type;

export const TargetGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Arn: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
        }).annotate({ identifier: "EnaSrdUdpSpecificationRequest" }),
      ),
    ),
);

export type EnaSrdUdpSpecificationRequest =
  typeof EnaSrdUdpSpecificationRequest.Type;

export const VerifiedAccessLogDeliveryStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("success"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "VerifiedAccessLogDeliveryStatusCode" }),
  );

export type VerifiedAccessLogDeliveryStatusCode =
  typeof VerifiedAccessLogDeliveryStatusCode.Type;

export const PerformanceFactorReference = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceFamily: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          GroupId: Schema.optionalKey(Schema.String),
          VpcId: Schema.optionalKey(Schema.String),
          VpcOwnerId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(SecurityGroupVpcAssociationState),
          StateReason: Schema.optionalKey(Schema.String),
          GroupOwnerId: Schema.optionalKey(Schema.String),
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
      }).annotate({ identifier: "VolumeAttachment" }),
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

export type VolumeAttachment = typeof VolumeAttachment.Type;

export const CoipPool = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PoolId: Schema.optionalKey(Schema.String),
        PoolCidrs: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        LocalGatewayRouteTableId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        PoolArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CertificateArn: Schema.optionalKey(Schema.String),
        DeviceName: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        BgpAsnExtended: Schema.optionalKey(Schema.String),
        CustomerGatewayId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(Schema.String),
        IpAddress: Schema.optionalKey(Schema.String),
        BgpAsn: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationId:
            Schema.optionalKey(Schema.String),
          LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(
            Schema.String,
          ),
          LocalGatewayId: Schema.optionalKey(Schema.String),
          LocalGatewayRouteTableId: Schema.optionalKey(Schema.String),
          LocalGatewayRouteTableArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          OwnerId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayRouteTableVpcAssociationId: Schema.optionalKey(
            Schema.String,
          ),
          LocalGatewayRouteTableId: Schema.optionalKey(Schema.String),
          LocalGatewayRouteTableArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          LocalGatewayId: Schema.optionalKey(Schema.String),
          VpcId: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const NetworkInsightsAccessScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkInsightsAccessScopeId: Schema.optionalKey(Schema.String),
        NetworkInsightsAccessScopeArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        CreatedDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        UpdatedDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TrafficMirrorSessionId: Schema.optionalKey(Schema.String),
        TrafficMirrorTargetId: Schema.optionalKey(Schema.String),
        TrafficMirrorFilterId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        PacketLength: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        SessionNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        VirtualNetworkId: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Description: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpnConcentratorId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LocalGatewayId: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OutpostArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(Schema.String),
        OutpostLagId: Schema.optionalKey(Schema.String),
        LocalGatewayVirtualInterfaceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        ServiceLinkVirtualInterfaceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClassicLinkEnabled: Schema.optionalKey(Schema.Boolean),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        GroupId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        PrimaryVpcId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "SecurityGroupForVpc" }),
      {
        Description: "description",
        GroupName: "groupName",
        OwnerId: "ownerId",
        GroupId: "groupId",
        Tags: "tagSet",
        PrimaryVpcId: "primaryVpcId",
      },
    ),
  ),
);

export type SecurityGroupForVpc = typeof SecurityGroupForVpc.Type;

export const InstanceEventWindowAssociationTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
          DedicatedHostIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CurrentFleetState: Schema.optionalKey(CapacityReservationFleetState),
          PreviousFleetState: Schema.optionalKey(CapacityReservationFleetState),
          CapacityReservationFleetId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SourceCapacityReservationId: Schema.optionalKey(Schema.String),
        InterruptionType: Schema.optionalKey(InterruptionType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        Encrypted: Schema.optionalKey(Schema.Boolean),
        VolumeId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(SnapshotState),
        VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        StartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Progress: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        SnapshotId: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        SseType: Schema.optionalKey(SSEType),
        AvailabilityZone: Schema.optionalKey(Schema.String),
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

export const EbsBlockDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
        Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        SnapshotId: Schema.optionalKey(Schema.String),
        VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        VolumeType: Schema.optionalKey(VolumeType),
        KmsKeyId: Schema.optionalKey(Schema.String),
        Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        OutpostArn: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        Encrypted: Schema.optionalKey(Schema.Boolean),
        VolumeInitializationRate: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        EbsCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
        Encrypted: "encrypted",
      },
    ),
  ),
);

export type EbsBlockDevice = typeof EbsBlockDevice.Type;

export const LaunchTemplateEbsBlockDevice = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Encrypted: Schema.optionalKey(Schema.Boolean),
          DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
          Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          KmsKeyId: Schema.optionalKey(Schema.String),
          SnapshotId: Schema.optionalKey(Schema.String),
          VolumeSize: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          VolumeType: Schema.optionalKey(VolumeType),
          Throughput: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          VolumeInitializationRate: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          EbsCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
        },
      ),
    ),
);

export type LaunchTemplateEbsBlockDevice =
  typeof LaunchTemplateEbsBlockDevice.Type;

export const EbsBlockDeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Encrypted: Schema.optionalKey(Schema.Boolean),
        DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
        Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        KmsKeyId: Schema.optionalKey(Schema.String),
        SnapshotId: Schema.optionalKey(Schema.String),
        VolumeSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        VolumeType: Schema.optionalKey(VolumeType),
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
      },
    ),
  ),
);

export type EbsBlockDeviceResponse = typeof EbsBlockDeviceResponse.Type;

export const LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateId: Schema.optionalKey(Schema.String),
        LaunchTemplateName: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(3),
            Schema.isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CreatedBy: Schema.optionalKey(Schema.String),
        DefaultVersionNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        LatestVersionNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        Operator: Schema.optionalKey(OperatorResponse),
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

export const VolumeRecycleBinInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VolumeId: Schema.optionalKey(Schema.String),
        VolumeType: Schema.optionalKey(VolumeType),
        State: Schema.optionalKey(VolumeState),
        Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Iops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Throughput: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        OutpostArn: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        SourceVolumeId: Schema.optionalKey(Schema.String),
        SnapshotId: Schema.optionalKey(Schema.String),
        Operator: Schema.optionalKey(OperatorResponse),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RecycleBinEnterTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RecycleBinExitTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
      },
    ),
  ),
);

export type VolumeRecycleBinInfo = typeof VolumeRecycleBinInfo.Type;

export const PrincipalIdFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Arn: Schema.optionalKey(Schema.String),
        Statuses: Schema.optionalKey(
          awsXmlList(Schema.Array(IdFormat), "item"),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Key: Schema.optionalKey(Schema.String),
        Values: Schema.optionalKey(
          awsXmlList(Schema.Array(AttributeValue), "item"),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
        InstanceId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Checksum: Schema.optionalKey(Schema.String),
        Format: Schema.optionalKey(DiskImageFormat),
        ImportManifestUrl: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        ExportImageTaskId: Schema.optionalKey(Schema.String),
        ImageId: Schema.optionalKey(Schema.String),
        Progress: Schema.optionalKey(Schema.String),
        S3ExportLocation: Schema.optionalKey(ExportTaskS3Location),
        Status: Schema.optionalKey(Schema.String),
        StatusMessage: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceType: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          Score: Schema.optionalKey(SupportabilityScore),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Active: Schema.optionalKey(Schema.Boolean),
        CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
        Price: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Term: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReservationValue: Schema.optionalKey(ReservationValue),
          ReservedInstanceId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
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
        LockDurationStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LockExpiresOn: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AutoRecovery: Schema.optionalKey(InstanceAutoRecoveryState),
        RebootMigration: Schema.optionalKey(InstanceRebootMigrationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          BandwidthWeighting: Schema.optionalKey(InstanceBandwidthWeighting),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          BandwidthWeighting: Schema.optionalKey(InstanceBandwidthWeighting),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VerifiedAccessGroupId: Schema.optionalKey(Schema.String),
        VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        Owner: Schema.optionalKey(Schema.String),
        VerifiedAccessGroupArn: Schema.optionalKey(Schema.String),
        CreationTime: Schema.optionalKey(Schema.String),
        LastUpdatedTime: Schema.optionalKey(Schema.String),
        DeletionTime: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SseSpecification: Schema.optionalKey(
          VerifiedAccessSseSpecificationResponse,
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PoolId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        PoolAddressRanges: Schema.optionalKey(
          awsXmlList(Schema.Array(PublicIpv4PoolRange), "item"),
        ),
        TotalAddressCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TotalAvailableAddressCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PublicIp: Schema.optionalKey(Schema.String),
        AllocationId: Schema.optionalKey(Schema.String),
        TransferAccountId: Schema.optionalKey(Schema.String),
        TransferOfferExpirationTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        TransferOfferAcceptedTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AddressTransferStatus: Schema.optionalKey(AddressTransferStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          ClientVpnEndpointId: Schema.optionalKey(Schema.String),
          ClientVpnOwnerId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(TransitGatewayAttachmentStatusType),
          CreationTime: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SourceTransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          SourceTransitGatewayAttachmentType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          SourceCidrBlock: Schema.optionalKey(Schema.String),
          SourcePortRange: Schema.optionalKey(Schema.String),
          DestinationTransitGatewayAttachmentId: Schema.optionalKey(
            Schema.String,
          ),
          DestinationTransitGatewayAttachmentType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          DestinationCidrBlock: Schema.optionalKey(Schema.String),
          DestinationPortRange: Schema.optionalKey(Schema.String),
          Protocol: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          ResourceId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ResourceId: Schema.optionalKey(Schema.String),
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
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

export const UnsuccessfulItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Error: Schema.optionalKey(UnsuccessfulItemError),
        ResourceId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
        IpamPoolAllocationId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(IpamPoolAllocationResourceType),
        ResourceRegion: Schema.optionalKey(Schema.String),
        ResourceOwner: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        PrivateIp: Schema.optionalKey(Schema.String),
        PublicIp: Schema.optionalKey(Schema.String),
        AssociationId: Schema.optionalKey(Schema.String),
        IsPrimary: Schema.optionalKey(Schema.Boolean),
        FailureMessage: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(NatGatewayAddressStatus),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(AssociationStatusCode),
        Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociationId: Schema.optionalKey(Schema.String),
          InstanceId: Schema.optionalKey(Schema.String),
          IamInstanceProfile: Schema.optionalKey(IamInstanceProfile),
          State: Schema.optionalKey(IamInstanceProfileAssociationState),
          Timestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceEventWindowId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(InstanceEventWindowState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Asn: Schema.optionalKey(Schema.String),
        Cidr: Schema.optionalKey(Schema.String),
        StatusMessage: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(AsnAssociationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          OwnerId: Schema.optionalKey(Schema.String),
          IpamResourceDiscoveryAssociationId: Schema.optionalKey(Schema.String),
          IpamResourceDiscoveryAssociationArn: Schema.optionalKey(
            Schema.String,
          ),
          IpamResourceDiscoveryId: Schema.optionalKey(Schema.String),
          IpamId: Schema.optionalKey(Schema.String),
          IpamArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          IpamRegion: Schema.optionalKey(Schema.String),
          IsDefault: Schema.optionalKey(Schema.Boolean),
          ResourceDiscoveryStatus: Schema.optionalKey(
            IpamAssociatedResourceDiscoveryStatus,
          ),
          State: Schema.optionalKey(IpamResourceDiscoveryAssociationState),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const RouteServerAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServerId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(RouteServerAssociationState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        State: Schema.optionalKey(RouteTableAssociationStateCode),
        StatusMessage: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayPolicyTableId: Schema.optionalKey(Schema.String),
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          State: Schema.optionalKey(TransitGatewayAssociationState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayRouteTableId: Schema.optionalKey(Schema.String),
        TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(TransitGatewayAttachmentResourceType),
        State: Schema.optionalKey(TransitGatewayAssociationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          State: Schema.optionalKey(TransitGatewayAssociationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTableId: Schema.optionalKey(Schema.String),
          TransitGatewayPolicyTableId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(TransitGatewayAssociationState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AssociationId: Schema.optionalKey(Schema.String),
        BranchInterfaceId: Schema.optionalKey(Schema.String),
        TrunkInterfaceId: Schema.optionalKey(Schema.String),
        InterfaceProtocol: Schema.optionalKey(InterfaceProtocolType),
        VlanId: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        GreKey: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Type: Schema.optionalKey(UserTrustProviderType),
          Scopes: Schema.optionalKey(Schema.String),
          Issuer: Schema.optionalKey(Schema.String),
          AuthorizationEndpoint: Schema.optionalKey(Schema.String),
          PublicSigningKeyEndpoint: Schema.optionalKey(Schema.String),
          TokenEndpoint: Schema.optionalKey(Schema.String),
          UserInfoEndpoint: Schema.optionalKey(Schema.String),
          ClientId: Schema.optionalKey(Schema.String),
          ClientSecret: Schema.optionalKey(
            Schema.String.annotate({ format: "password" }),
          ),
          PkceEnabled: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessTrustProviderId: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          TrustProviderType: Schema.optionalKey(TrustProviderType),
          UserTrustProviderType: Schema.optionalKey(UserTrustProviderType),
          DeviceTrustProviderType: Schema.optionalKey(DeviceTrustProviderType),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessTrustProviderId: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          TrustProviderType: Schema.optionalKey(TrustProviderType),
          UserTrustProviderType: Schema.optionalKey(UserTrustProviderType),
          DeviceTrustProviderType: Schema.optionalKey(DeviceTrustProviderType),
          OidcOptions: Schema.optionalKey(OidcOptions),
          DeviceOptions: Schema.optionalKey(DeviceOptions),
          PolicyReferenceName: Schema.optionalKey(Schema.String),
          CreationTime: Schema.optionalKey(Schema.String),
          LastUpdatedTime: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
          SseSpecification: Schema.optionalKey(
            VerifiedAccessSseSpecificationResponse,
          ),
          NativeApplicationOidcOptions: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(AttachmentStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        State: Schema.optionalKey(AttachmentStatus),
        VpcId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "InternetGatewayAttachment" }),
      {
        State: "state",
        VpcId: "vpcId",
      },
    ),
  ),
);

export type InternetGatewayAttachment = typeof InternetGatewayAttachment.Type;

export const EbsInstanceBlockDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AttachTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
        Status: Schema.optionalKey(AttachmentStatus),
        VolumeId: Schema.optionalKey(Schema.String),
        AssociatedResource: Schema.optionalKey(Schema.String),
        VolumeOwnerId: Schema.optionalKey(Schema.String),
        Operator: Schema.optionalKey(OperatorResponse),
        EbsCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
      },
    ),
  ),
);

export type EbsInstanceBlockDevice = typeof EbsInstanceBlockDevice.Type;

export const SecondaryInterfaceAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AttachmentId: Schema.optionalKey(Schema.String),
          AttachTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
          DeviceIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          InstanceId: Schema.optionalKey(Schema.String),
          InstanceOwnerId: Schema.optionalKey(Schema.String),
          NetworkCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Status: Schema.optionalKey(AttachmentStatus),
        }).annotate({ identifier: "SecondaryInterfaceAttachment" }),
        {
          AttachmentId: "attachmentId",
          AttachTime: "attachTime",
          DeleteOnTermination: "deleteOnTermination",
          DeviceIndex: "deviceIndex",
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AttachTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          AttachmentId: Schema.optionalKey(Schema.String),
          DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
          DeviceIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Status: Schema.optionalKey(AttachmentStatus),
          NetworkCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
        }).annotate({ identifier: "InstanceSecondaryInterfaceAttachment" }),
        {
          AttachTime: "attachTime",
          AttachmentId: "attachmentId",
          DeleteOnTermination: "deleteOnTermination",
          DeviceIndex: "deviceIndex",
          Status: "status",
          NetworkCardIndex: "networkCardIndex",
        },
      ),
    ),
  );

export type InstanceSecondaryInterfaceAttachment =
  typeof InstanceSecondaryInterfaceAttachment.Type;

export const ClientVpnAuthorizationRuleStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(ClientVpnAuthorizationRuleStatusCode),
          Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SecurityGroupRuleId: Schema.optionalKey(Schema.String),
        GroupId: Schema.optionalKey(Schema.String),
        GroupOwnerId: Schema.optionalKey(Schema.String),
        IsEgress: Schema.optionalKey(Schema.Boolean),
        IpProtocol: Schema.optionalKey(Schema.String),
        FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        CidrIpv4: Schema.optionalKey(Schema.String),
        CidrIpv6: Schema.optionalKey(Schema.String),
        PrefixListId: Schema.optionalKey(Schema.String),
        ReferencedGroupInfo: Schema.optionalKey(ReferencedSecurityGroup),
        Description: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SecurityGroupRuleArn: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DeltaId: Schema.optionalKey(Schema.String),
          DeltaJson: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(IpamRoutingPolicyRegistrationDeltaState),
          StateMessage: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationFleetId: Schema.optionalKey(Schema.String),
          CancelCapacityReservationFleetError: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CurrentSpotFleetRequestState: Schema.optionalKey(BatchState),
          PreviousSpotFleetRequestState: Schema.optionalKey(BatchState),
          SpotFleetRequestId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SpotInstanceRequestId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(CancelSpotInstanceRequestState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityBlockExtensionOfferingId: Schema.optionalKey(Schema.String),
          InstanceType: Schema.optionalKey(Schema.String),
          InstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          CapacityBlockExtensionStartDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          CapacityBlockExtensionEndDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          CapacityBlockExtensionDurationHours: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          UpfrontFee: Schema.optionalKey(Schema.String),
          CurrencyCode: Schema.optionalKey(Schema.String),
          Tenancy: Schema.optionalKey(CapacityReservationTenancy),
          ZoneType: Schema.optionalKey(Schema.String),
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

export const CapacityBlockOffering = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityBlockOfferingId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        InstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        StartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        EndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CapacityBlockDurationHours: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        UpfrontFee: Schema.optionalKey(Schema.String),
        CurrencyCode: Schema.optionalKey(Schema.String),
        Tenancy: Schema.optionalKey(CapacityReservationTenancy),
        UltraserverType: Schema.optionalKey(Schema.String),
        UltraserverCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        CapacityBlockDurationMinutes: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ZoneType: Schema.optionalKey(Schema.String),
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
      },
    ),
  ),
);

export type CapacityBlockOffering = typeof CapacityBlockOffering.Type;

export const CapacityReservationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceType: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        Tenancy: Schema.optionalKey(CapacityReservationTenancy),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          TargetInstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Status: Schema.optionalKey(
            InterruptibleCapacityReservationAllocationStatus,
          ),
          InterruptibleCapacityReservationId: Schema.optionalKey(Schema.String),
          InterruptionType: Schema.optionalKey(InterruptionType),
          ZeroSizePreference: Schema.optionalKey(ZeroSizePreference),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityReservationId: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(InstanceType),
        InstancePlatform: Schema.optionalKey(
          CapacityReservationInstancePlatform,
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        TotalInstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        FulfilledCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        EbsOptimized: Schema.optionalKey(Schema.Boolean),
        CreateDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Weight: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0.001).annotate({
              expected: "a value greater than or equal to 0.001",
            }),
            Schema.isLessThanOrEqualTo(99.999).annotate({
              expected: "a value less than or equal to 99.999",
            }),
          ),
        ),
        Priority: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CarrierGatewayId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(CarrierGatewayState),
        OwnerId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(ClientVpnEndpointStatusCode),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(ClientVpnRouteStatusCode),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        Affinity: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        HostId: Schema.optionalKey(Schema.String),
        Tenancy: Schema.optionalKey(Tenancy),
        SpreadDomain: Schema.optionalKey(Schema.String),
        HostResourceGroupArn: Schema.optionalKey(Schema.String),
        PartitionNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        GroupId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        Affinity: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        PartitionNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        HostId: Schema.optionalKey(Schema.String),
        Tenancy: Schema.optionalKey(Tenancy),
        SpreadDomain: Schema.optionalKey(Schema.String),
        HostResourceGroupArn: Schema.optionalKey(Schema.String),
        GroupId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        Tenancy: Schema.optionalKey(Tenancy),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        IpamId: Schema.optionalKey(Schema.String),
        IpamArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamRegion: Schema.optionalKey(Schema.String),
        PublicDefaultScopeId: Schema.optionalKey(Schema.String),
        PrivateDefaultScopeId: Schema.optionalKey(Schema.String),
        ScopeCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Description: Schema.optionalKey(Schema.String),
        OperatingRegions: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamOperatingRegion), "item"),
        ),
        State: Schema.optionalKey(IpamState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        DefaultResourceDiscoveryId: Schema.optionalKey(Schema.String),
        DefaultResourceDiscoveryAssociationId: Schema.optionalKey(
          Schema.String,
        ),
        ResourceDiscoveryAssociationCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        StateMessage: Schema.optionalKey(Schema.String),
        Tier: Schema.optionalKey(IpamTier),
        EnablePrivateGua: Schema.optionalKey(Schema.Boolean),
        MeteredAccount: Schema.optionalKey(IpamMeteredAccount),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamExternalResourceVerificationTokenId: Schema.optionalKey(
            Schema.String,
          ),
          IpamExternalResourceVerificationTokenArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          IpamId: Schema.optionalKey(Schema.String),
          IpamArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          IpamRegion: Schema.optionalKey(Schema.String),
          TokenValue: Schema.optionalKey(Schema.String),
          TokenName: Schema.optionalKey(Schema.String),
          NotAfter: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Status: Schema.optionalKey(TokenState),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
          State: Schema.optionalKey(IpamExternalResourceVerificationTokenState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          OwnerId: Schema.optionalKey(Schema.String),
          IpamInternetRegistryAssociationId: Schema.optionalKey(Schema.String),
          IpamInternetRegistryAssociationArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          IpamId: Schema.optionalKey(Schema.String),
          IpamRegion: Schema.optionalKey(Schema.String),
          Rir: Schema.optionalKey(Rir),
          OrganizationHandle: Schema.optionalKey(Schema.String),
          Description: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(IpamInternetRegistryAssociationState),
          StateMessage: Schema.optionalKey(Schema.String),
          ChildRequestXml: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        IpamPolicyId: Schema.optionalKey(Schema.String),
        IpamPolicyArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamPolicyRegion: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(IpamPolicyState),
        StateMessage: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        IpamId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        IpamPrefixListResolverId: Schema.optionalKey(Schema.String),
        IpamPrefixListResolverArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamRegion: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        AddressFamily: Schema.optionalKey(AddressFamily),
        State: Schema.optionalKey(IpamPrefixListResolverState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        LastVersionCreationStatus: Schema.optionalKey(
          IpamPrefixListResolverVersionCreationStatus,
        ),
        LastVersionCreationStatusMessage: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamPrefixListResolverTargetId: Schema.optionalKey(Schema.String),
          IpamPrefixListResolverTargetArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          IpamPrefixListResolverId: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          PrefixListId: Schema.optionalKey(Schema.String),
          PrefixListRegion: Schema.optionalKey(Schema.String),
          DesiredVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          LastSyncedVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          TrackLatestVersion: Schema.optionalKey(Schema.Boolean),
          StateMessage: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(IpamPrefixListResolverTargetState),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        IpamResourceDiscoveryId: Schema.optionalKey(Schema.String),
        IpamResourceDiscoveryArn: Schema.optionalKey(Schema.String),
        IpamResourceDiscoveryRegion: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        OperatingRegions: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamOperatingRegion), "item"),
        ),
        IsDefault: Schema.optionalKey(Schema.Boolean),
        State: Schema.optionalKey(IpamResourceDiscoveryState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        OrganizationalUnitExclusions: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamOrganizationalUnitExclusion), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Errors: Schema.optionalKey(
          awsXmlList(Schema.Array(ValidationError), "item"),
        ),
      }).annotate({ identifier: "ValidationWarning" }),
      {
        Errors: "errorSet",
      },
    ),
  ),
);

export type ValidationWarning = typeof ValidationWarning.Type;

export const LocalGatewayRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DestinationCidrBlock: Schema.optionalKey(Schema.String),
        LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(LocalGatewayRouteType),
        State: Schema.optionalKey(LocalGatewayRouteState),
        LocalGatewayRouteTableId: Schema.optionalKey(Schema.String),
        LocalGatewayRouteTableArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        OwnerId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        CoipPoolId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        DestinationPrefixListId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LocalGatewayRouteTableId: Schema.optionalKey(Schema.String),
        LocalGatewayRouteTableArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        LocalGatewayId: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        Mode: Schema.optionalKey(LocalGatewayRouteTableMode),
        StateReason: Schema.optionalKey(StateReason),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayVirtualInterfaceId: Schema.optionalKey(Schema.String),
          LocalGatewayId: Schema.optionalKey(Schema.String),
          LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(
            Schema.String,
          ),
          LocalGatewayVirtualInterfaceArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          OutpostLagId: Schema.optionalKey(Schema.String),
          Vlan: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          LocalAddress: Schema.optionalKey(Schema.String),
          PeerAddress: Schema.optionalKey(Schema.String),
          LocalBgpAsn: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          PeerBgpAsn: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          PeerBgpAsnExtended: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          OwnerId: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
          ConfigurationState: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LocalGatewayVirtualInterfaceGroupId: Schema.optionalKey(
            Schema.String,
          ),
          LocalGatewayVirtualInterfaceIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          LocalGatewayId: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          LocalBgpAsn: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          LocalBgpAsnExtended: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          LocalGatewayVirtualInterfaceGroupArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
          ConfigurationState: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PrefixListId: Schema.optionalKey(Schema.String),
        AddressFamily: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(PrefixListState),
        StateMessage: Schema.optionalKey(Schema.String),
        PrefixListArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        PrefixListName: Schema.optionalKey(Schema.String),
        MaxEntries: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Version: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        OwnerId: Schema.optionalKey(Schema.String),
        IpamPrefixListResolverTargetId: Schema.optionalKey(Schema.String),
        IpamPrefixListResolverSyncEnabled: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SourceAddresses: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        DestinationAddresses: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SourcePorts: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        DestinationPorts: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SourcePrefixLists: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        DestinationPrefixLists: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Protocols: Schema.optionalKey(
          awsXmlList(Schema.Array(Protocol), "item"),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Association: Schema.optionalKey(NetworkInterfaceAssociation),
          Primary: Schema.optionalKey(Schema.Boolean),
          PrivateDnsName: Schema.optionalKey(Schema.String),
          PrivateIpAddress: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupName: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(PlacementGroupState),
        Strategy: Schema.optionalKey(PlacementStrategy),
        PartitionCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        GroupId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        GroupArn: Schema.optionalKey(Schema.String),
        SpreadLevel: Schema.optionalKey(SpreadLevel),
        LinkedGroupId: Schema.optionalKey(Schema.String),
        Operator: Schema.optionalKey(OperatorResponse),
        ParentGroupId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReplaceRootVolumeTaskId: Schema.optionalKey(Schema.String),
        InstanceId: Schema.optionalKey(Schema.String),
        TaskState: Schema.optionalKey(ReplaceRootVolumeTaskState),
        StartTime: Schema.optionalKey(Schema.String),
        CompleteTime: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        ImageId: Schema.optionalKey(Schema.String),
        SnapshotId: Schema.optionalKey(Schema.String),
        DeleteReplacedRootVolume: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServerId: Schema.optionalKey(Schema.String),
        AmazonSideAsn: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        State: Schema.optionalKey(RouteServerState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        PersistRoutesState: Schema.optionalKey(RouteServerPersistRoutesState),
        PersistRoutesDuration: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        SnsNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
        SnsTopicArn: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServerId: Schema.optionalKey(Schema.String),
        RouteServerEndpointId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        EniId: Schema.optionalKey(Schema.String),
        EniAddress: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(RouteServerEndpointState),
        FailureReason: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const SpotDatafeedSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Bucket: Schema.optionalKey(Schema.String),
        Fault: Schema.optionalKey(SpotInstanceStateFault),
        OwnerId: Schema.optionalKey(Schema.String),
        Prefix: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(DatafeedSubscriptionState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SubnetCidrReservationId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        Cidr: Schema.optionalKey(Schema.String),
        ReservationType: Schema.optionalKey(SubnetCidrReservationType),
        OwnerId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TrafficMirrorFilterRuleId: Schema.optionalKey(Schema.String),
        TrafficMirrorFilterId: Schema.optionalKey(Schema.String),
        TrafficDirection: Schema.optionalKey(TrafficDirection),
        RuleNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        RuleAction: Schema.optionalKey(TrafficMirrorRuleAction),
        Protocol: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        DestinationPortRange: Schema.optionalKey(TrafficMirrorPortRange),
        SourcePortRange: Schema.optionalKey(TrafficMirrorPortRange),
        DestinationCidrBlock: Schema.optionalKey(Schema.String),
        SourceCidrBlock: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TrafficMirrorTargetId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        NetworkLoadBalancerArn: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(TrafficMirrorTargetType),
        Description: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        GatewayLoadBalancerEndpointId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMeteringPolicyId: Schema.optionalKey(Schema.String),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          MiddleboxAttachmentIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          State: Schema.optionalKey(TransitGatewayMeteringPolicyState),
          UpdateEffectiveAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayPolicyTableId: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayPolicyTableState),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayRouteTableId: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayRouteTableState),
        DefaultAssociationRouteTable: Schema.optionalKey(Schema.Boolean),
        DefaultPropagationRouteTable: Schema.optionalKey(Schema.Boolean),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTableAnnouncementId: Schema.optionalKey(
            Schema.String,
          ),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          CoreNetworkId: Schema.optionalKey(Schema.String),
          PeerTransitGatewayId: Schema.optionalKey(Schema.String),
          PeerCoreNetworkId: Schema.optionalKey(Schema.String),
          PeeringAttachmentId: Schema.optionalKey(Schema.String),
          AnnouncementDirection: Schema.optionalKey(
            TransitGatewayRouteTableAnnouncementDirection,
          ),
          TransitGatewayRouteTableId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(TransitGatewayRouteTableAnnouncementState),
          CreationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const VpcBlockPublicAccessExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ExclusionId: Schema.optionalKey(Schema.String),
          InternetGatewayExclusionMode: Schema.optionalKey(
            InternetGatewayExclusionMode,
          ),
          ResourceArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          State: Schema.optionalKey(VpcBlockPublicAccessExclusionState),
          Reason: Schema.optionalKey(Schema.String),
          CreationTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          LastUpdateTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DeletionTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        VpcEndpointId: Schema.optionalKey(Schema.String),
        ServiceNetworkArn: Schema.optionalKey(Schema.String),
        ServiceNetworkName: Schema.optionalKey(Schema.String),
        AssociatedResourceAccessibility: Schema.optionalKey(Schema.String),
        FailureReason: Schema.optionalKey(Schema.String),
        FailureCode: Schema.optionalKey(Schema.String),
        DnsEntry: Schema.optionalKey(DnsEntry),
        PrivateDnsEntry: Schema.optionalKey(DnsEntry),
        AssociatedResourceArn: Schema.optionalKey(Schema.String),
        ResourceConfigurationGroupArn: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ConnectionNotificationId: Schema.optionalKey(Schema.String),
        ServiceId: Schema.optionalKey(Schema.String),
        VpcEndpointId: Schema.optionalKey(Schema.String),
        ConnectionNotificationType: Schema.optionalKey(
          ConnectionNotificationType,
        ),
        ConnectionNotificationArn: Schema.optionalKey(Schema.String),
        ConnectionEvents: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        ConnectionNotificationState: Schema.optionalKey(
          ConnectionNotificationState,
        ),
        ServiceRegion: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CurrentFleetState: Schema.optionalKey(FleetStateCode),
        PreviousFleetState: Schema.optionalKey(FleetStateCode),
        FleetId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Asn: Schema.optionalKey(Schema.String),
        IpamId: Schema.optionalKey(Schema.String),
        StatusMessage: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(AsnState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SnapshotId: Schema.optionalKey(Schema.String),
        ReturnCode: Schema.optionalKey(SnapshotReturnCodes),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AttributeName: Schema.optionalKey(Schema.String),
        AttributeValues: Schema.optionalKey(
          awsXmlList(Schema.Array(AccountAttributeValue), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationId: Schema.optionalKey(Schema.String),
        AssociationId: Schema.optionalKey(Schema.String),
        Domain: Schema.optionalKey(DomainType),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        NetworkInterfaceOwnerId: Schema.optionalKey(Schema.String),
        PrivateIpAddress: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        PublicIpv4Pool: Schema.optionalKey(Schema.String),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        CustomerOwnedIp: Schema.optionalKey(Schema.String),
        CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
        CarrierIp: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        ServiceManaged: Schema.optionalKey(ServiceManaged),
        InstanceId: Schema.optionalKey(Schema.String),
        PublicIp: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PublicIp: Schema.optionalKey(Schema.String),
        AllocationId: Schema.optionalKey(Schema.String),
        PtrRecord: Schema.optionalKey(Schema.String),
        PtrRecordUpdate: Schema.optionalKey(PtrUpdateStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ApplicationStatusCheckId: Schema.optionalKey(Schema.String),
          AssociationType: Schema.optionalKey(AssociationTypeEnum),
          Key: Schema.optionalKey(Schema.String),
          Value: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OptInStatus: Schema.optionalKey(AvailabilityZoneOptInStatus),
        Messages: Schema.optionalKey(
          awsXmlList(Schema.Array(AvailabilityZoneMessage), "item"),
        ),
        RegionName: Schema.optionalKey(Schema.String),
        ZoneName: Schema.optionalKey(Schema.String),
        ZoneId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        ZoneType: Schema.optionalKey(Schema.String),
        ParentZoneName: Schema.optionalKey(Schema.String),
        ParentZoneId: Schema.optionalKey(Schema.String),
        GroupLongName: Schema.optionalKey(Schema.String),
        Geography: Schema.optionalKey(
          awsXmlList(Schema.Array(AvailabilityZoneGeography), "item"),
        ),
        SubGeography: Schema.optionalKey(
          awsXmlList(Schema.Array(AvailabilityZoneSubGeography), "item"),
        ),
        State: Schema.optionalKey(AvailabilityZoneState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Source: Schema.optionalKey(Schema.String),
        Destination: Schema.optionalKey(Schema.String),
        Metric: Schema.optionalKey(MetricType),
        Statistic: Schema.optionalKey(StatisticType),
        Period: Schema.optionalKey(PeriodType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityReservationId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(Schema.String),
        InstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        CapacityBlockExtensionOfferingId: Schema.optionalKey(Schema.String),
        CapacityBlockExtensionDurationHours: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        CapacityBlockExtensionStatus: Schema.optionalKey(
          CapacityBlockExtensionStatus,
        ),
        CapacityBlockExtensionPurchaseDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CapacityBlockExtensionStartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CapacityBlockExtensionEndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        UpfrontFee: Schema.optionalKey(Schema.String),
        CurrencyCode: Schema.optionalKey(Schema.String),
        ZoneType: Schema.optionalKey(Schema.String),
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

export const CapacityBlockStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityBlockId: Schema.optionalKey(Schema.String),
        InterconnectStatus: Schema.optionalKey(CapacityBlockInterconnectStatus),
        TotalCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TotalAvailableCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TotalUnavailableCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        CapacityReservationStatuses: Schema.optionalKey(
          awsXmlList(Schema.Array(CapacityReservationStatus), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityBlockId: Schema.optionalKey(Schema.String),
        UltraserverType: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        CapacityReservationIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        StartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        EndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CreateDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        State: Schema.optionalKey(CapacityBlockResourceState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityManagerDataExportId: Schema.optionalKey(Schema.String),
          S3BucketName: Schema.optionalKey(Schema.String),
          S3BucketPrefix: Schema.optionalKey(Schema.String),
          Schedule: Schema.optionalKey(Schedule),
          OutputFormat: Schema.optionalKey(OutputFormat),
          CreateTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          LatestDeliveryStatus: Schema.optionalKey(
            CapacityManagerDataExportStatus,
          ),
          LatestDeliveryStatusMessage: Schema.optionalKey(Schema.String),
          LatestDeliveryS3LocationUri: Schema.optionalKey(Schema.String),
          LatestDeliveryTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
        Status: Schema.optionalKey(ReportState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SnapshotId: Schema.optionalKey(Schema.String),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(FastSnapshotRestoreStateCode),
          StateTransitionReason: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          OwnerAlias: Schema.optionalKey(Schema.String),
          EnablingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          OptimizingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EnabledTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DisablingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DisabledTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SnapshotId: Schema.optionalKey(Schema.String),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(FastSnapshotRestoreStateCode),
          StateTransitionReason: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          OwnerAlias: Schema.optionalKey(Schema.String),
          EnablingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          OptimizingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EnabledTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DisablingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DisabledTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SnapshotId: Schema.optionalKey(Schema.String),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(FastSnapshotRestoreStateCode),
          StateTransitionReason: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          OwnerAlias: Schema.optionalKey(Schema.String),
          EnablingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          OptimizingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EnabledTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DisablingTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DisabledTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EventInformation: Schema.optionalKey(EventInformation),
        EventType: Schema.optionalKey(FleetEventType),
        Timestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(Schema.String),
        SpotInstanceRequestId: Schema.optionalKey(Schema.String),
        InstanceHealth: Schema.optionalKey(InstanceHealthStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
        Duration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        HourlyPrice: Schema.optionalKey(Schema.String),
        InstanceFamily: Schema.optionalKey(Schema.String),
        OfferingId: Schema.optionalKey(Schema.String),
        PaymentOption: Schema.optionalKey(PaymentOption),
        UpfrontPrice: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
        Duration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        HostIdSet: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        HostReservationId: Schema.optionalKey(Schema.String),
        HourlyPrice: Schema.optionalKey(Schema.String),
        InstanceFamily: Schema.optionalKey(Schema.String),
        PaymentOption: Schema.optionalKey(PaymentOption),
        UpfrontPrice: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
        Duration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        End: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        HostIdSet: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        HostReservationId: Schema.optionalKey(Schema.String),
        HourlyPrice: Schema.optionalKey(Schema.String),
        InstanceFamily: Schema.optionalKey(Schema.String),
        OfferingId: Schema.optionalKey(Schema.String),
        PaymentOption: Schema.optionalKey(PaymentOption),
        Start: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        State: Schema.optionalKey(ReservationState),
        UpfrontPrice: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OrganizationArn: Schema.optionalKey(Schema.String),
        OrganizationalUnitArn: Schema.optionalKey(Schema.String),
        UserId: Schema.optionalKey(Schema.String),
        Group: Schema.optionalKey(PermissionGroup),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        UserId: Schema.optionalKey(Schema.String),
        Group: Schema.optionalKey(PermissionGroup),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        UserId: Schema.optionalKey(Schema.String),
        Group: Schema.optionalKey(PermissionGroup),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ProductCodeId: Schema.optionalKey(Schema.String),
        ProductCodeType: Schema.optionalKey(ProductCodeValues),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(ImageReferenceResourceType),
        Arn: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageId: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(ImageState),
        ImageOwnerAlias: Schema.optionalKey(Schema.String),
        CreationDate: Schema.optionalKey(Schema.String),
        DeprecationTime: Schema.optionalKey(Schema.String),
        ImageAllowed: Schema.optionalKey(Schema.Boolean),
        IsPublic: Schema.optionalKey(Schema.Boolean),
        ImageWatermarks: Schema.optionalKey(
          awsXmlList(Schema.Array(ImageWatermark), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        SqlServerLicenseUsage: Schema.optionalKey(SqlServerLicenseUsage),
        HaStatus: Schema.optionalKey(HaStatus),
        ProcessingStatus: Schema.optionalKey(Schema.String),
        LastUpdatedTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        SqlServerCredentials: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceType: Schema.optionalKey(InstanceType),
        LocationType: Schema.optionalKey(LocationType),
        Location: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PoolId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        PoolCidrBlocks: Schema.optionalKey(
          awsXmlList(Schema.Array(PoolCidrBlock), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        KeyPairId: Schema.optionalKey(Schema.String),
        KeyType: Schema.optionalKey(KeyType),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        PublicKey: Schema.optionalKey(Schema.String),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        KeyName: Schema.optionalKey(Schema.String),
        KeyFingerprint: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        MoveStatus: Schema.optionalKey(MoveStatus),
        PublicIp: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeAnalysisId: Schema.optionalKey(
            Schema.String,
          ),
          NetworkInsightsAccessScopeAnalysisArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          NetworkInsightsAccessScopeId: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(AnalysisStatus),
          StatusMessage: Schema.optionalKey(Schema.String),
          WarningMessage: Schema.optionalKey(Schema.String),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          FindingsFound: Schema.optionalKey(FindingsFound),
          AnalyzedEniCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OptInStatus: Schema.optionalKey(Schema.String),
        Geography: Schema.optionalKey(
          awsXmlList(Schema.Array(RegionGeography), "item"),
        ),
        RegionName: Schema.optionalKey(Schema.String),
        Endpoint: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AvailabilityZone: Schema.optionalKey(Schema.String),
          InstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          InstanceType: Schema.optionalKey(InstanceType),
          Platform: Schema.optionalKey(Schema.String),
          Scope: Schema.optionalKey(Scope),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(InstanceType),
        ProductDescription: Schema.optionalKey(RIProductDescription),
        SpotPrice: Schema.optionalKey(Schema.String),
        Timestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailableInstanceCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          FirstSlotStartTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          HourlyPrice: Schema.optionalKey(Schema.String),
          InstanceType: Schema.optionalKey(Schema.String),
          MaxTermDurationInDays: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          MinTermDurationInDays: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          NetworkPlatform: Schema.optionalKey(Schema.String),
          Platform: Schema.optionalKey(Schema.String),
          PurchaseToken: Schema.optionalKey(Schema.String),
          Recurrence: Schema.optionalKey(ScheduledInstanceRecurrence),
          SlotDurationInHours: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          TotalScheduledInstanceHours: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        CreateDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        HourlyPrice: Schema.optionalKey(Schema.String),
        InstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        InstanceType: Schema.optionalKey(Schema.String),
        NetworkPlatform: Schema.optionalKey(Schema.String),
        NextSlotStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Platform: Schema.optionalKey(Schema.String),
        PreviousSlotEndTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Recurrence: Schema.optionalKey(ScheduledInstanceRecurrence),
        ScheduledInstanceId: Schema.optionalKey(Schema.String),
        SlotDurationInHours: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TermEndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        TermStartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        TotalScheduledInstanceHours: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ServiceLinkVirtualInterfaceId: Schema.optionalKey(Schema.String),
          ServiceLinkVirtualInterfaceArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(1283),
            ),
          ),
          OutpostId: Schema.optionalKey(Schema.String),
          OutpostArn: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          LocalAddress: Schema.optionalKey(Schema.String),
          PeerAddress: Schema.optionalKey(Schema.String),
          PeerBgpAsn: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Vlan: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          OutpostLagId: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
          ConfigurationState: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SnapshotId: Schema.optionalKey(Schema.String),
        VolumeId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(SnapshotState),
        OwnerId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        StorageTier: Schema.optionalKey(StorageTier),
        LastTieringStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LastTieringProgress: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        LastTieringOperationStatus: Schema.optionalKey(TieringOperationStatus),
        LastTieringOperationStatusDetail: Schema.optionalKey(Schema.String),
        ArchivalCompleteTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RestoreExpiryTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EventInformation: Schema.optionalKey(EventInformation),
        EventType: Schema.optionalKey(EventType),
        Timestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MaxPrice: Schema.optionalKey(Schema.String),
          SpotInstanceType: Schema.optionalKey(SpotInstanceType),
          BlockDurationMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          ValidUntil: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          InstanceInterruptionBehavior: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Key: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(ResourceType),
        Value: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ResourceType: Schema.optionalKey(ResourceType),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceType: Schema.optionalKey(ResourceType),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceType: Schema.optionalKey(ResourceType),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      }).annotate({ identifier: "SpotFleetTagSpecification" }),
      {
        ResourceType: "resourceType",
        Tags: "tag",
      },
    ),
  ),
);

export type SpotFleetTagSpecification = typeof SpotFleetTagSpecification.Type;

export const VolumeModification = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VolumeId: Schema.optionalKey(Schema.String),
        ModificationState: Schema.optionalKey(VolumeModificationState),
        StatusMessage: Schema.optionalKey(Schema.String),
        TargetSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        TargetIops: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        TargetVolumeType: Schema.optionalKey(VolumeType),
        TargetThroughput: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TargetMultiAttachEnabled: Schema.optionalKey(Schema.Boolean),
        OriginalSize: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        OriginalIops: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        OriginalVolumeType: Schema.optionalKey(VolumeType),
        OriginalThroughput: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        OriginalMultiAttachEnabled: Schema.optionalKey(Schema.Boolean),
        Progress: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        StartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        EndTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Operator: Schema.optionalKey(OperatorResponse),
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
      },
    ),
  ),
);

export type VolumeModification = typeof VolumeModification.Type;

export const VpcBlockPublicAccessOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AwsAccountId: Schema.optionalKey(Schema.String),
          AwsRegion: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(VpcBlockPublicAccessState),
          InternetGatewayBlockMode: Schema.optionalKey(
            InternetGatewayBlockMode,
          ),
          Reason: Schema.optionalKey(Schema.String),
          LastUpdateTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          ManagedBy: Schema.optionalKey(ManagedBy),
          ExclusionsAllowed: Schema.optionalKey(
            VpcBlockPublicAccessExclusionsAllowed,
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PrincipalType: Schema.optionalKey(PrincipalType),
        Principal: Schema.optionalKey(Schema.String),
        ServicePermissionId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        ServiceId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "AllowedPrincipal" }),
      {
        PrincipalType: "principalType",
        Principal: "principal",
        ServicePermissionId: "servicePermissionId",
        Tags: "tagSet",
        ServiceId: "serviceId",
      },
    ),
  ),
);

export type AllowedPrincipal = typeof AllowedPrincipal.Type;

export const AddedPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PrincipalType: Schema.optionalKey(PrincipalType),
        Principal: Schema.optionalKey(Schema.String),
        ServicePermissionId: Schema.optionalKey(Schema.String),
        ServiceId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "AddedPrincipal" }),
      {
        PrincipalType: "principalType",
        Principal: "principal",
        ServicePermissionId: "servicePermissionId",
        ServiceId: "serviceId",
      },
    ),
  ),
);

export type AddedPrincipal = typeof AddedPrincipal.Type;

export const PrivateDnsNameConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(DnsNameState),
          Type: Schema.optionalKey(Schema.String),
          Value: Schema.optionalKey(Schema.String),
          Name: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServerId: Schema.optionalKey(Schema.String),
        RouteTableId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(RouteServerPropagationState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(TransitGatewayAttachmentResourceType),
        TransitGatewayRouteTableId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayPropagationState),
        TransitGatewayRouteTableAnnouncementId: Schema.optionalKey(
          Schema.String,
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTableId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(TransitGatewayPropagationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          State: Schema.optionalKey(TransitGatewayPropagationState),
          TransitGatewayRouteTableAnnouncementId: Schema.optionalKey(
            Schema.String,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(ClientCertificateRevocationListStatusCode),
          Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Config: Schema.optionalKey(Schema.String),
          Routes: Schema.optionalKey(
            awsXmlList(
              Schema.Array(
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

export const ActiveVpnTunnelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Phase1EncryptionAlgorithm: Schema.optionalKey(Schema.String),
        Phase2EncryptionAlgorithm: Schema.optionalKey(Schema.String),
        Phase1IntegrityAlgorithm: Schema.optionalKey(Schema.String),
        Phase2IntegrityAlgorithm: Schema.optionalKey(Schema.String),
        Phase1DHGroup: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Phase2DHGroup: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        IkeVersion: Schema.optionalKey(Schema.String),
        ProvisioningStatus: Schema.optionalKey(VpnTunnelProvisioningStatus),
        ProvisioningStatusReason: Schema.optionalKey(Schema.String),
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
      },
    ),
  ),
);

export type ActiveVpnTunnelStatus = typeof ActiveVpnTunnelStatus.Type;

export const DataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        Source: Schema.optionalKey(Schema.String),
        Destination: Schema.optionalKey(Schema.String),
        Metric: Schema.optionalKey(MetricType),
        Statistic: Schema.optionalKey(StatisticType),
        Period: Schema.optionalKey(PeriodType),
        MetricPoints: Schema.optionalKey(
          awsXmlList(Schema.Array(MetricPoint), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceRegion: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        AccountId: Schema.optionalKey(Schema.String),
        AccountName: Schema.optionalKey(Schema.String),
        InstanceFamily: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(Schema.String),
        InstancePlatform: Schema.optionalKey(Schema.String),
        ReservationArn: Schema.optionalKey(Schema.String),
        ReservationId: Schema.optionalKey(Schema.String),
        ReservationType: Schema.optionalKey(ReservationType),
        ReservationCreateTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ReservationStartTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ReservationEndTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ReservationEndDateType: Schema.optionalKey(ReservationEndDateType),
        Tenancy: Schema.optionalKey(CapacityTenancy),
        ReservationState: Schema.optionalKey(ReservationState),
        ReservationInstanceMatchCriteria: Schema.optionalKey(Schema.String),
        ReservationUnusedFinancialOwner: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(
          awsXmlList(Schema.Array(CapacityManagerTagDimension), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TagKey: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(CapacityManagerMonitoredTagKeyStatus),
          StatusMessage: Schema.optionalKey(Schema.String),
          CapacityManagerProvided: Schema.optionalKey(Schema.Boolean),
          EarliestDatapointTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AttributeName: Schema.optionalKey(Schema.String),
        MostFrequentValue: Schema.optionalKey(Schema.String),
        NumberOfMatchedAccounts: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        NumberOfUnmatchedAccounts: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        RegionalSummaries: Schema.optionalKey(
          awsXmlList(Schema.Array(RegionalSummary), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceFamily: Schema.optionalKey(UnlimitedSupportedInstanceFamily),
          CpuCredits: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FixAvailable: Schema.optionalKey(Schema.Boolean),
        Score: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        FirstObservedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        UpdatedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Title: Schema.optionalKey(Schema.String),
        Paths: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SeverityLabel: Schema.optionalKey(SeverityLabel),
        SnapshotId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        HighestFindingSeverityLabel: Schema.optionalKey(SeverityLabel),
        FindingScanDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        InformationalFixAvailableSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LowFixAvailableSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        MediumFixAvailableSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        HighFixAvailableSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CriticalFixAvailableSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        MaxDaysSinceLastFindingScan: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaximumSeverityLabel: Schema.optionalKey(SeverityLabel),
        MaxDaysSinceInformationalFixAvailable: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceLowFixAvailable: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceMediumFixAvailable: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceHighFixAvailable: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
        MaxDaysSinceCriticalFixAvailable: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          HttpTokens: Schema.optionalKey(HttpTokensState),
          HttpPutResponseHopLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          HttpEndpoint: Schema.optionalKey(InstanceMetadataEndpointState),
          InstanceMetadataTags: Schema.optionalKey(InstanceMetadataTagsState),
          ManagedBy: Schema.optionalKey(ManagedBy),
          ManagedExceptionMessage: Schema.optionalKey(Schema.String),
          HttpTokensEnforced: Schema.optionalKey(HttpTokensEnforcedState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceOwnerId: Schema.optionalKey(Schema.String),
        ResourceRegion: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(IpamAddressHistoryResourceType),
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceCidr: Schema.optionalKey(Schema.String),
        ResourceName: Schema.optionalKey(Schema.String),
        ResourceComplianceStatus: Schema.optionalKey(IpamComplianceStatus),
        ResourceOverlapStatus: Schema.optionalKey(IpamOverlapStatus),
        VpcId: Schema.optionalKey(Schema.String),
        SampledStartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        SampledEndTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamResourceDiscoveryId: Schema.optionalKey(Schema.String),
        ResourceRegion: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceOwnerId: Schema.optionalKey(Schema.String),
        ResourceCidr: Schema.optionalKey(Schema.String),
        IpSource: Schema.optionalKey(IpamResourceCidrIpSource),
        ResourceType: Schema.optionalKey(IpamResourceType),
        ResourceTags: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamResourceTag), "item"),
        ),
        IpUsage: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        VpcId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        NetworkInterfaceAttachmentStatus: Schema.optionalKey(
          IpamNetworkInterfaceAttachmentStatus,
        ),
        SampleTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamResourceDiscoveryId: Schema.optionalKey(Schema.String),
        ResourceRegion: Schema.optionalKey(Schema.String),
        ResourceOwnerId: Schema.optionalKey(Schema.String),
        Cidr: Schema.optionalKey(Schema.String),
        Asn: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(IpamByoipCidrState),
        AdvertisementType: Schema.optionalKey(IpamByoipAdvertisementType),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        PoolId: Schema.optionalKey(Schema.String),
        IpamPoolId: Schema.optionalKey(Schema.String),
        SampleTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamPolicyId: Schema.optionalKey(Schema.String),
        Locale: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(IpamPolicyResourceType),
        AllocationRules: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamPolicyAllocationRule), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpamId: Schema.optionalKey(Schema.String),
        IpamScopeId: Schema.optionalKey(Schema.String),
        IpamPoolId: Schema.optionalKey(Schema.String),
        ResourceRegion: Schema.optionalKey(Schema.String),
        ResourceOwnerId: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceName: Schema.optionalKey(Schema.String),
        ResourceCidr: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(IpamResourceType),
        ResourceTags: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamResourceTag), "item"),
        ),
        IpUsage: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        ComplianceStatus: Schema.optionalKey(IpamComplianceStatus),
        ManagementState: Schema.optionalKey(IpamManagementState),
        OverlapStatus: Schema.optionalKey(IpamOverlapStatus),
        VpcId: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceOwnerId: Schema.optionalKey(Schema.String),
        ResourceRegion: Schema.optionalKey(Schema.String),
        IpamPoolId: Schema.optionalKey(Schema.String),
        Cidr: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(IpamByoipCidrState),
        AdvertisementType: Schema.optionalKey(IpamByoipAdvertisementType),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        PoolId: Schema.optionalKey(Schema.String),
        Asn: Schema.optionalKey(Schema.String),
        RpkiStatus: Schema.optionalKey(IpamRpkiStatus),
        RpkiStrength: Schema.optionalKey(IpamRpkiStrength),
        Roas: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamRouteOriginAuthorization), "item"),
        ),
        RouteOverlaps: Schema.optionalKey(
          awsXmlList(
            Schema.Array(IpamRouteOverlap).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(100),
            ),
            "item",
          ),
        ),
        SampleTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RoaSampleTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Cidr: Schema.optionalKey(Schema.String),
          Asns: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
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
          LatestDeltaId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(IpamRoutingPolicyRegistrationState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DefaultVisibility: Schema.optionalKey(
            ManagedResourceDefaultVisibility,
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReservationValue: Schema.optionalKey(ReservationValue),
        TargetConfiguration: Schema.optionalKey(TargetConfiguration),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RuleNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        MatchSourceCidr: Schema.optionalKey(Schema.String),
        NatCidr: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayNatRuleState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        DeviceName: Schema.optionalKey(Schema.String),
        DiskImageSize: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Format: Schema.optionalKey(Schema.String),
        Progress: Schema.optionalKey(Schema.String),
        SnapshotId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(Schema.String),
        StatusMessage: Schema.optionalKey(Schema.String),
        Url: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
        UserBucket: Schema.optionalKey(UserBucketDetails),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        DiskImageSize: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Encrypted: Schema.optionalKey(Schema.Boolean),
        Format: Schema.optionalKey(Schema.String),
        KmsKeyId: Schema.optionalKey(Schema.String),
        Progress: Schema.optionalKey(Schema.String),
        SnapshotId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(Schema.String),
        StatusMessage: Schema.optionalKey(Schema.String),
        Url: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
        UserBucket: Schema.optionalKey(UserBucketDetails),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceEventId: Schema.optionalKey(Schema.String),
        Code: Schema.optionalKey(EventCode),
        Description: Schema.optionalKey(Schema.String),
        NotAfter: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        NotBefore: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        NotBeforeDeadline: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(InstanceMetadataOptionsState),
          HttpTokens: Schema.optionalKey(HttpTokensState),
          HttpPutResponseHopLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          HttpEndpoint: Schema.optionalKey(InstanceMetadataEndpointState),
          HttpProtocolIpv6: Schema.optionalKey(InstanceMetadataProtocolState),
          InstanceMetadataTags: Schema.optionalKey(InstanceMetadataTagsState),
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

export const PayerResponsibilityEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Scope: Schema.optionalKey(PayerResponsibilityScope),
        PayerResponsibilityType: Schema.optionalKey(PayerResponsibilityType),
      }).annotate({ identifier: "PayerResponsibilityEntry" }),
      {
        Scope: "scope",
        PayerResponsibilityType: "payerResponsibilityType",
      },
    ),
  ),
);

export type PayerResponsibilityEntry = typeof PayerResponsibilityEntry.Type;

export const StaleIpPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        IpProtocol: Schema.optionalKey(Schema.String),
        IpRanges: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        PrefixListIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        UserIdGroupPairs: Schema.optionalKey(
          awsXmlList(Schema.Array(UserIdGroupPair), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        IpProtocol: Schema.optionalKey(Schema.String),
        FromPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        ToPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        UserIdGroupPairs: Schema.optionalKey(
          awsXmlList(Schema.Array(UserIdGroupPair), "item"),
        ),
        IpRanges: Schema.optionalKey(awsXmlList(Schema.Array(IpRange), "item")),
        Ipv6Ranges: Schema.optionalKey(
          awsXmlList(Schema.Array(Ipv6Range), "item"),
        ),
        PrefixListIds: Schema.optionalKey(
          awsXmlList(Schema.Array(PrefixListId), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          GroupIpAddress: Schema.optionalKey(Schema.String),
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          SubnetId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          ResourceOwnerId: Schema.optionalKey(Schema.String),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          GroupMember: Schema.optionalKey(Schema.Boolean),
          GroupSource: Schema.optionalKey(Schema.Boolean),
          MemberType: Schema.optionalKey(MembershipType),
          SourceType: Schema.optionalKey(MembershipType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SubnetId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(
          TransitGatewayMulitcastDomainAssociationState,
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DynamicRouting: Schema.optionalKey(DynamicRoutingValue),
        }).annotate({ identifier: "TransitGatewayPeeringAttachmentOptions" }),
        {
          DynamicRouting: "dynamicRouting",
        },
      ),
    ),
  );

export type TransitGatewayPeeringAttachmentOptions =
  typeof TransitGatewayPeeringAttachmentOptions.Type;

export const TransitGatewayVpcAttachmentOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DnsSupport: Schema.optionalKey(DnsSupportValue),
          SecurityGroupReferencingSupport: Schema.optionalKey(
            SecurityGroupReferencingSupportValue,
          ),
          Ipv6Support: Schema.optionalKey(Ipv6SupportValue),
          ApplianceModeSupport: Schema.optionalKey(ApplianceModeSupportValue),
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

export const VpcPeeringConnectionVpcInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CidrBlock: Schema.optionalKey(Schema.String),
          Ipv6CidrBlockSet: Schema.optionalKey(
            awsXmlList(Schema.Array(Ipv6CidrBlock), "item"),
          ),
          CidrBlockSet: Schema.optionalKey(
            awsXmlList(Schema.Array(CidrBlock), "item"),
          ),
          OwnerId: Schema.optionalKey(Schema.String),
          PeeringOptions: Schema.optionalKey(
            VpcPeeringConnectionOptionsDescription,
          ),
          VpcId: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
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

export const VpcPeeringConnectionStateReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(VpcPeeringConnectionStateReasonCode),
          Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          StartWeekDay: Schema.optionalKey(WeekDay),
          StartHour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isFinite(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(23).annotate({
                expected: "a value less than or equal to 23",
              }),
            ),
          ),
          EndWeekDay: Schema.optionalKey(WeekDay),
          EndHour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isFinite(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(23).annotate({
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        State: Schema.optionalKey(SubnetCidrBlockStateCode),
        StatusMessage: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        State: Schema.optionalKey(VpcCidrBlockStateCode),
        StatusMessage: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        S3: Schema.optionalKey(S3Storage),
      }).annotate({ identifier: "Storage" }),
    ),
  ),
);

export type Storage = typeof Storage.Type;

export const InstanceCount = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        State: Schema.optionalKey(ListingState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(CancelBatchErrorCode),
          Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Source: Schema.optionalKey(HealthCheckPathSourceResponseObject),
          Destinations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(HealthCheckPathDestinationResponseObject),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationType: Schema.optionalKey(AllocationType),
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        AllocationMetadata: Schema.optionalKey(
          awsXmlList(Schema.Array(CapacityAllocationMetadataEntry), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CancellationType: Schema.optionalKey(ApplyCancellationCharges),
        ReservationState: Schema.optionalKey(Schema.String),
        CommittedInstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ChargeCommitmentDurationHours: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ChargeEndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReservationUpdate: Schema.optionalKey(ModificationReservationUpdate),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          HostnameType: Schema.optionalKey(HostnameType),
          EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
          EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          HostnameType: Schema.optionalKey(HostnameType),
          EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
          EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          HostnameType: Schema.optionalKey(HostnameType),
          EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
          EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InternetGatewayBlockMode: Schema.optionalKey(BlockPublicAccessMode),
      }).annotate({ identifier: "BlockPublicAccessStates" }),
      {
        InternetGatewayBlockMode: "internetGatewayBlockMode",
      },
    ),
  ),
);

export type BlockPublicAccessStates = typeof BlockPublicAccessStates.Type;

export const MacSystemIntegrityProtectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AppleInternal: Schema.optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          BaseSystem: Schema.optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          DebuggingRestrictions: Schema.optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          DTraceRestrictions: Schema.optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          FilesystemProtections: Schema.optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          KextSigning: Schema.optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          NvramProtections: Schema.optionalKey(
            MacSystemIntegrityProtectionSettingStatus,
          ),
          Status: Schema.optionalKey(MacSystemIntegrityProtectionSettingStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Ipv4: Schema.optionalKey(InstanceConnectEndpointDnsNames),
          Dualstack: Schema.optionalKey(InstanceConnectEndpointDnsNames),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ContainerFormat: Schema.optionalKey(ContainerFormat),
        DiskImageFormat: Schema.optionalKey(DiskImageFormat),
        S3Bucket: Schema.optionalKey(Schema.String),
        S3Key: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        TargetEnvironment: Schema.optionalKey(ExportEnvironment),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(IpamPoolSourceResourceType),
        ResourceRegion: Schema.optionalKey(Schema.String),
        ResourceOwner: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Type: Schema.optionalKey(IpamScopeExternalAuthorityType),
          ExternalResourceIdentifier: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Type: Schema.optionalKey(NatGatewayApplianceType),
          ApplianceArn: Schema.optionalKey(Schema.String),
          VpcEndpointId: Schema.optionalKey(Schema.String),
          AttachmentState: Schema.optionalKey(NatGatewayApplianceState),
          ModificationState: Schema.optionalKey(NatGatewayApplianceModifyState),
          FailureCode: Schema.optionalKey(Schema.String),
          FailureMessage: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
        Egress: Schema.optionalKey(Schema.Boolean),
        PortRange: Schema.optionalKey(PortRange),
        Protocol: Schema.optionalKey(Schema.String),
        RuleAction: Schema.optionalKey(Schema.String),
        RuleNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DestinationAddresses: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinCodePoints(0),
                Schema.isMaxCodePoints(15),
                schemaPattern_5,
              ),
            ),
            "item",
          ),
        ),
        DestinationPortRanges: Schema.optionalKey(
          awsXmlList(Schema.Array(PortRange), "item"),
        ),
        Protocol: Schema.optionalKey(Schema.String),
        SourceAddresses: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinCodePoints(0),
                Schema.isMaxCodePoints(15),
                schemaPattern_5,
              ),
            ),
            "item",
          ),
        ),
        SourcePortRanges: Schema.optionalKey(
          awsXmlList(Schema.Array(PortRange), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
        Direction: Schema.optionalKey(Schema.String),
        SecurityGroupId: Schema.optionalKey(Schema.String),
        PortRange: Schema.optionalKey(PortRange),
        PrefixListId: Schema.optionalKey(Schema.String),
        Protocol: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RuleNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Protocol: Schema.optionalKey(Schema.String),
          SourceCidr: Schema.optionalKey(Schema.String),
          DestinationCidr: Schema.optionalKey(Schema.String),
          SourcePortRange: Schema.optionalKey(PortRange),
          DestinationPortRange: Schema.optionalKey(PortRange),
          TargetRouteTableId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RuleGroupArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        Sources: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Destinations: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SourcePorts: Schema.optionalKey(
          awsXmlList(Schema.Array(PortRange), "item"),
        ),
        DestinationPorts: Schema.optionalKey(
          awsXmlList(Schema.Array(PortRange), "item"),
        ),
        Protocols: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.Number.check(
                Schema.isFinite(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
                Schema.isLessThanOrEqualTo(255).annotate({
                  expected: "a value less than or equal to 255",
                }),
              ),
            ),
            "item",
          ),
        ),
        RuleAction: Schema.optionalKey(Schema.String),
        Priority: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(65535).annotate({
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RuleGroupArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        Sources: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Destinations: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SourcePorts: Schema.optionalKey(
          awsXmlList(Schema.Array(PortRange), "item"),
        ),
        DestinationPorts: Schema.optionalKey(
          awsXmlList(Schema.Array(PortRange), "item"),
        ),
        Protocol: Schema.optionalKey(Schema.String),
        RuleAction: Schema.optionalKey(Schema.String),
        Direction: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CidrBlock: Schema.optionalKey(Schema.String),
        Egress: Schema.optionalKey(Schema.Boolean),
        IcmpTypeCode: Schema.optionalKey(IcmpTypeCode),
        Ipv6CidrBlock: Schema.optionalKey(Schema.String),
        PortRange: Schema.optionalKey(PortRange),
        Protocol: Schema.optionalKey(Schema.String),
        RuleAction: Schema.optionalKey(RuleAction),
        RuleNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SourceAddress: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(15),
            schemaPattern_5,
          ),
        ),
        SourcePortRange: Schema.optionalKey(FilterPortRange),
        DestinationAddress: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(15),
            schemaPattern_5,
          ),
        ),
        DestinationPortRange: Schema.optionalKey(FilterPortRange),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(NetworkInterfacePermissionStateCode),
          StatusMessage: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PeerAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        PeerLivenessDetection: Schema.optionalKey(RouteServerPeerLivenessMode),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(RouteServerBgpState),
      }).annotate({ identifier: "RouteServerBgpStatus" }),
      {
        Status: "status",
      },
    ),
  ),
);

export type RouteServerBgpStatus = typeof RouteServerBgpStatus.Type;

export const RouteServerBfdStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(RouteServerBfdState),
      }).annotate({ identifier: "RouteServerBfdStatus" }),
      {
        Status: "status",
      },
    ),
  ),
);

export type RouteServerBfdStatus = typeof RouteServerBfdStatus.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DestinationCidrBlock: Schema.optionalKey(Schema.String),
        DestinationIpv6CidrBlock: Schema.optionalKey(Schema.String),
        DestinationPrefixListId: Schema.optionalKey(Schema.String),
        EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
        GatewayId: Schema.optionalKey(Schema.String),
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceOwnerId: Schema.optionalKey(Schema.String),
        NatGatewayId: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        LocalGatewayId: Schema.optionalKey(Schema.String),
        CarrierGatewayId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        Origin: Schema.optionalKey(RouteOrigin),
        State: Schema.optionalKey(RouteState),
        VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
        CoreNetworkArn: Schema.optionalKey(Schema.String),
        OdbNetworkArn: Schema.optionalKey(Schema.String),
        IpAddress: Schema.optionalKey(Schema.String),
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
      },
    ),
  ),
);

export type Route = typeof Route.Type;

export const SecondaryNetworkIpv4CidrBlockAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociationId: Schema.optionalKey(Schema.String),
          CidrBlock: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(SecondaryNetworkCidrBlockAssociationState),
          StateReason: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociationId: Schema.optionalKey(Schema.String),
          CidrBlock: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(SecondarySubnetCidrBlockAssociationState),
          StateReason: Schema.optionalKey(Schema.String),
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

export const TransitGatewayConnectOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Protocol: Schema.optionalKey(ProtocolValue),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Igmpv2Support: Schema.optionalKey(Igmpv2SupportValue),
          StaticSourcesSupport: Schema.optionalKey(StaticSourcesSupportValue),
          AutoAcceptSharedAssociations: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SourceCidrBlock: Schema.optionalKey(Schema.String),
        SourcePortRange: Schema.optionalKey(Schema.String),
        DestinationCidrBlock: Schema.optionalKey(Schema.String),
        DestinationPortRange: Schema.optionalKey(Schema.String),
        Protocol: Schema.optionalKey(Schema.String),
        MetaData: Schema.optionalKey(TransitGatewayPolicyRuleMetaData),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol),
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
          RdsDbInstanceArn: Schema.optionalKey(Schema.String),
          RdsDbClusterArn: Schema.optionalKey(Schema.String),
          RdsDbProxyArn: Schema.optionalKey(Schema.String),
          RdsEndpoint: Schema.optionalKey(Schema.String),
          SubnetIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol),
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
          LoadBalancerArn: Schema.optionalKey(Schema.String),
          SubnetIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          PortRanges: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessEndpointPortRange), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol),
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
          PortRanges: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessEndpointPortRange), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Cidr: Schema.optionalKey(Schema.String),
          PortRanges: Schema.optionalKey(
            awsXmlList(Schema.Array(VerifiedAccessEndpointPortRange), "item"),
          ),
          Protocol: Schema.optionalKey(VerifiedAccessEndpointProtocol),
          SubnetIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(VerifiedAccessEndpointStatusCode),
          Message: Schema.optionalKey(Schema.String),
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

export const DnsOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DnsRecordIpType: Schema.optionalKey(DnsRecordIpType),
        PrivateDnsOnlyForInboundResolverEndpoint: Schema.optionalKey(
          Schema.Boolean,
        ),
        PrivateDnsPreference: Schema.optionalKey(Schema.String),
        PrivateDnsSpecifiedDomains: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Schema.String).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(10),
            ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ServiceType: Schema.optionalKey(ServiceType),
      }).annotate({ identifier: "ServiceTypeDetail" }),
      {
        ServiceType: "serviceType",
      },
    ),
  ),
);

export type ServiceTypeDetail = typeof ServiceTypeDetail.Type;

export const VpnStaticRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DestinationCidrBlock: Schema.optionalKey(Schema.String),
        Source: Schema.optionalKey(VpnStaticRouteSource),
        State: Schema.optionalKey(VpnState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AcceptedRouteCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        LastStatusChange: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        OutsideIpAddress: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(TelemetryStatus),
        StatusMessage: Schema.optionalKey(Schema.String),
        CertificateArn: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(DeleteFleetErrorCode),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(LaunchTemplateErrorCode),
        Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(DeleteQueuedReservedInstancesErrorCode),
          Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(IpamPoolCidrFailureCode),
        Message: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InternetGateway: Schema.optionalKey(
            VpcEncryptionControlExclusionState,
          ),
          EgressOnlyInternetGateway: Schema.optionalKey(
            VpcEncryptionControlExclusionState,
          ),
          NatGateway: Schema.optionalKey(VpcEncryptionControlExclusionState),
          VirtualPrivateGateway: Schema.optionalKey(
            VpcEncryptionControlExclusionState,
          ),
          VpcPeering: Schema.optionalKey(VpcEncryptionControlExclusionState),
          Lambda: Schema.optionalKey(VpcEncryptionControlExclusionState),
          VpcLattice: Schema.optionalKey(VpcEncryptionControlExclusionState),
          ElasticFileSystem: Schema.optionalKey(
            VpcEncryptionControlExclusionState,
          ),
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
        },
      ),
    ),
  );

export type AccountVpcEncryptionControlExclusions =
  typeof AccountVpcEncryptionControlExclusions.Type;

export const VpcEncryptionControlExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(VpcEncryptionControlExclusionState),
          StateMessage: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(ClientVpnConnectionStatusCode),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkId: Schema.optionalKey(Schema.String),
        NetworkType: Schema.optionalKey(AssociatedNetworkType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Type: Schema.optionalKey(ClientVpnAuthenticationType),
        ActiveDirectory: Schema.optionalKey(DirectoryServiceAuthentication),
        MutualAuthentication: Schema.optionalKey(CertificateAuthentication),
        FederatedAuthentication: Schema.optionalKey(FederatedAuthentication),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(ElasticGpuStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TotalTargetCapacity: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          OnDemandTargetCapacity: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          SpotTargetCapacity: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          DefaultTargetCapacityType: Schema.optionalKey(
            DefaultTargetCapacityType,
          ),
          TargetCapacityUnitType: Schema.optionalKey(TargetCapacityUnitType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FileFormat: Schema.optionalKey(DestinationFileFormat),
        HiveCompatiblePartitions: Schema.optionalKey(Schema.Boolean),
        PerHourPartition: Schema.optionalKey(Schema.Boolean),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ResourceType: Schema.optionalKey(TaggableResourceType),
          TagKeys: Schema.optionalKey(
            awsXmlList(
              Schema.Array(
                Schema.String.check(
                  Schema.isMinLength(1),
                  Schema.isMaxCodePoints(128),
                ),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(FpgaImageStateCode),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailableInstanceCapacity: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceCapacity), "item"),
        ),
        AvailableVCpus: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AmdSevSnp: Schema.optionalKey(AmdSevSnp),
      }).annotate({ identifier: "HostCpuOptions" }),
      {
        AmdSevSnp: "amdSevSnp",
      },
    ),
  ),
);

export type HostCpuOptions = typeof HostCpuOptions.Type;

export const ImageUsageResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceType: Schema.optionalKey(Schema.String),
        ResourceTypeOptions: Schema.optionalKey(
          awsXmlList(Schema.Array(ImageUsageResourceTypeOption), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SupportedInstanceTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceTypeItem), "item"),
        ),
        UnsupportedInstanceTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceTypeItem), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Name: Schema.optionalKey(InstanceStateName),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(SummaryStatus),
        ImpairedSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(SummaryStatus),
        ImpairedSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Remediation: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SupportedArchitectures: Schema.optionalKey(
          awsXmlList(Schema.Array(ArchitectureType), "item"),
        ),
        SustainedClockSpeedInGhz: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        SupportedFeatures: Schema.optionalKey(
          awsXmlList(Schema.Array(SupportedAdditionalProcessorFeature), "item"),
        ),
        Manufacturer: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EbsOptimizedSupport: Schema.optionalKey(EbsOptimizedSupport),
        EncryptionSupport: Schema.optionalKey(EbsEncryptionSupport),
        EbsOptimizedInfo: Schema.optionalKey(EbsOptimizedInfo),
        NvmeSupport: Schema.optionalKey(EbsNvmeSupport),
        MaximumEbsAttachments: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AttachmentLimitType: Schema.optionalKey(AttachmentLimitType),
        MaximumEbsCards: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        EbsCards: Schema.optionalKey(
          awsXmlList(Schema.Array(EbsCardInfo), "item"),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SupportedStrategies: Schema.optionalKey(
          awsXmlList(Schema.Array(PlacementGroupStrategy), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Address: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(15),
            schemaPattern_5,
          ),
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        Instance: Schema.optionalKey(AnalysisComponent),
        Port: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdEnabled: Schema.optionalKey(Schema.Boolean),
          EnaSrdUdpSpecification: Schema.optionalKey(
            AttachmentEnaSrdUdpSpecification,
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Amount: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Frequency: Schema.optionalKey(RecurringChargeFrequency),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InitializationType: Schema.optionalKey(InitializationType),
          Progress: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          EstimatedTimeToCompleteInSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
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

export const DisableFastSnapshotRestoreStateErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          Error: Schema.optionalKey(DisableFastSnapshotRestoreStateError),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          Error: Schema.optionalKey(EnableFastSnapshotRestoreStateError),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Metric: Schema.optionalKey(Metric),
        Value: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Code: Schema.optionalKey(IpamDiscoveryFailureCode),
        Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EipTags: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamPublicAddressTag), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Operation: Schema.optionalKey(
            IpamPrefixListResolverRuleConditionOperation,
          ),
          IpamPoolId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceOwner: Schema.optionalKey(Schema.String),
          ResourceRegion: Schema.optionalKey(Schema.String),
          ResourceTag: Schema.optionalKey(IpamResourceTag),
          Cidr: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CoreCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        ThreadsPerCore: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AmdSevSnp: Schema.optionalKey(AmdSevSnpSpecification),
        NestedVirtualization: Schema.optionalKey(
          NestedVirtualizationSpecification,
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CoreCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        ThreadsPerCore: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AmdSevSnp: Schema.optionalKey(AmdSevSnpSpecification),
        NestedVirtualization: Schema.optionalKey(
          NestedVirtualizationSpecification,
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationPreference: Schema.optionalKey(
            CapacityReservationPreference,
          ),
          CapacityReservationTarget: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationPreference: Schema.optionalKey(
            CapacityReservationPreference,
          ),
          CapacityReservationTarget: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(LaunchTemplateInstanceMetadataOptionsState),
          HttpTokens: Schema.optionalKey(LaunchTemplateHttpTokensState),
          HttpPutResponseHopLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          HttpEndpoint: Schema.optionalKey(
            LaunchTemplateInstanceMetadataEndpointState,
          ),
          HttpProtocolIpv6: Schema.optionalKey(
            LaunchTemplateInstanceMetadataProtocolIpv6,
          ),
          InstanceMetadataTags: Schema.optionalKey(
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AutoRecovery: Schema.optionalKey(LaunchTemplateAutoRecoveryState),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
          DeviceIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          PrivateIpAddresses: Schema.optionalKey(
            awsXmlList(
              Schema.Array(SecondaryInterfacePrivateIpAddressSpecification),
              "item",
            ),
          ),
          PrivateIpAddressCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          SecondarySubnetId: Schema.optionalKey(Schema.String),
          InterfaceType: Schema.optionalKey(SecondaryInterfaceType),
          NetworkCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
        },
      ),
    ),
  );

export type LaunchTemplateInstanceSecondaryInterfaceSpecification =
  typeof LaunchTemplateInstanceSecondaryInterfaceSpecification.Type;

export const RouteServerRouteInstallationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          RouteTableId: Schema.optionalKey(Schema.String),
          RouteInstallationStatus: Schema.optionalKey(
            RouteServerRouteInstallationStatus,
          ),
          RouteInstallationStatusReason: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(
            UnsuccessfulInstanceCreditSpecificationErrorCode,
          ),
          Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        State: Schema.optionalKey(MonitoringState),
      }).annotate({ identifier: "Monitoring" }),
      {
        State: "state",
      },
    ),
  ),
);

export type Monitoring = typeof Monitoring.Type;

export const InstancePrivateIpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Association: Schema.optionalKey(InstanceNetworkInterfaceAssociation),
        Primary: Schema.optionalKey(Schema.Boolean),
        PrivateDnsName: Schema.optionalKey(Schema.String),
        PrivateIpAddress: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ResourceStatement: Schema.optionalKey(ResourceStatement),
      }).annotate({ identifier: "ThroughResourcesStatement" }),
      {
        ResourceStatement: "resourceStatement",
      },
    ),
  ),
);

export type ThroughResourcesStatement = typeof ThroughResourcesStatement.Type;

export const EncryptionSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EncryptionState: Schema.optionalKey(EncryptionStateValue),
        StateMessage: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAsn: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          PeerAsn: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          TransitGatewayAddress: Schema.optionalKey(Schema.String),
          PeerAddress: Schema.optionalKey(Schema.String),
          BgpStatus: Schema.optionalKey(BgpStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(ClientVpnEndpointAttributeStatusCode),
          Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TrustProviderType: Schema.optionalKey(ClientVpnDeviceTrustProviderType),
        TenantId: Schema.optionalKey(Schema.String),
        PublicSigningKeyUrl: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        UsageStrategy: Schema.optionalKey(
          FleetCapacityReservationUsageStrategy,
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MarketTypes: Schema.optionalKey(
            awsXmlList(
              Schema.Array(ReservedCapacityFallbackMarketType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImpairedSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Name: Schema.optionalKey(StatusName),
        Status: Schema.optionalKey(StatusType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImpairedSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Name: Schema.optionalKey(StatusName),
        Status: Schema.optionalKey(StatusType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SizeInGB: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Type: Schema.optionalKey(DiskType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        NetworkPerformance: Schema.optionalKey(Schema.String),
        MaximumNetworkInterfaces: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AdditionalFlexibleNetworkInterfaces: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        BaselineBandwidthInGbps: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        PeakBandwidthInGbps: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        DefaultEnaQueueCountPerInterface: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaximumEnaQueueCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaximumEnaQueueCountPerInterface: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        InterfaceTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkCardInterfaceType), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(Schema.String),
        Manufacturer: Schema.optionalKey(Schema.String),
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        LogicalGpuCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        GpuPartitionSize: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Workloads: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        MemoryInfo: Schema.optionalKey(GpuDeviceMemoryInfo),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(Schema.String),
        Manufacturer: Schema.optionalKey(Schema.String),
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        MemoryInfo: Schema.optionalKey(FpgaDeviceMemoryInfo),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Name: Schema.optionalKey(Schema.String),
        Manufacturer: Schema.optionalKey(Schema.String),
        MemoryInfo: Schema.optionalKey(InferenceDeviceMemoryInfo),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Name: Schema.optionalKey(Schema.String),
        Manufacturer: Schema.optionalKey(Schema.String),
        MemoryInfo: Schema.optionalKey(MediaDeviceMemoryInfo),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Count: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        Name: Schema.optionalKey(Schema.String),
        CoreInfo: Schema.optionalKey(NeuronDeviceCoreInfo),
        MemoryInfo: Schema.optionalKey(NeuronDeviceMemoryInfo),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RuleGroupArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        RuleOptions: Schema.optionalKey(
          awsXmlList(Schema.Array(RuleOption), "item"),
        ),
      }).annotate({ identifier: "RuleGroupRuleOptionsPair" }),
      {
        RuleGroupArn: "ruleGroupArn",
        RuleOptions: "ruleOptionSet",
      },
    ),
  ),
);

export type RuleGroupRuleOptionsPair = typeof RuleGroupRuleOptionsPair.Type;

export const VolumeStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(VolumeStatusName),
        Status: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdEnabled: Schema.optionalKey(Schema.Boolean),
          EnaSrdUdpSpecification: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CloudWatchLogOptions: Schema.optionalKey(CloudWatchLogOptions),
      }).annotate({ identifier: "VpnTunnelLogOptions" }),
      {
        CloudWatchLogOptions: "cloudWatchLogOptions",
      },
    ),
  ),
);

export type VpnTunnelLogOptions = typeof VpnTunnelLogOptions.Type;

export const ApplicationStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ApplicationStatusCheckId: Schema.optionalKey(Schema.String),
        CheckUpdateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Aggregation: Schema.optionalKey(AggregationStatusEnum),
        Status: Schema.optionalKey(ApplicationStatusCheckEnum),
        StatusTimeStamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        StatusSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Reason: Schema.optionalKey(ApplicationStatusReason),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          References: Schema.optionalKey(
            awsXmlList(Schema.Array(PerformanceFactorReferenceRequest), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReplacementStrategy: Schema.optionalKey(FleetReplacementStrategy),
        TerminationDelay: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ReplacementStrategy: Schema.optionalKey(ReplacementStrategy),
        TerminationDelay: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClassicLoadBalancers: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ClassicLoadBalancer).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(5),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TargetGroups: Schema.optionalKey(
          awsXmlList(
            Schema.Array(TargetGroup).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(5),
            ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EnaSrdEnabled: Schema.optionalKey(Schema.Boolean),
        EnaSrdUdpSpecification: Schema.optionalKey(
          EnaSrdUdpSpecificationRequest,
        ),
      }).annotate({ identifier: "EnaSrdSpecificationRequest" }),
    ),
  ),
);

export type EnaSrdSpecificationRequest = typeof EnaSrdSpecificationRequest.Type;

export const VerifiedAccessLogDeliveryStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Code: Schema.optionalKey(VerifiedAccessLogDeliveryStatusCode),
          Message: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        References: Schema.optionalKey(
          awsXmlList(Schema.Array(PerformanceFactorReference), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          EnaSrdEnabled: Schema.optionalKey(Schema.Boolean),
          EnaSrdUdpSpecification: Schema.optionalKey(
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

export const Volume = /* @__PURE__ */ initializeSchema(() =>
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

export type Volume = typeof Volume.Type;

export const BlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Ebs: Schema.optionalKey(EbsBlockDevice),
        NoDevice: Schema.optionalKey(Schema.String),
        DeviceName: Schema.optionalKey(Schema.String),
        VirtualName: Schema.optionalKey(Schema.String),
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

export const LaunchTemplateBlockDeviceMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          DeviceName: Schema.optionalKey(Schema.String),
          VirtualName: Schema.optionalKey(Schema.String),
          Ebs: Schema.optionalKey(LaunchTemplateEbsBlockDevice),
          NoDevice: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DeviceName: Schema.optionalKey(Schema.String),
        VirtualName: Schema.optionalKey(Schema.String),
        Ebs: Schema.optionalKey(EbsBlockDeviceResponse),
        NoDevice: Schema.optionalKey(Schema.String),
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

export const DhcpOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        DhcpOptionsId: Schema.optionalKey(Schema.String),
        DhcpConfigurations: Schema.optionalKey(
          awsXmlList(Schema.Array(DhcpConfiguration), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        BytesConverted: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Description: Schema.optionalKey(Schema.String),
        Image: Schema.optionalKey(DiskImageDescription),
        Volume: Schema.optionalKey(DiskImageVolumeDescription),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AvailabilityZone: Schema.optionalKey(Schema.String),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
          BytesConverted: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Description: Schema.optionalKey(Schema.String),
          Image: Schema.optionalKey(DiskImageDescription),
          Status: Schema.optionalKey(Schema.String),
          StatusMessage: Schema.optionalKey(Schema.String),
          Volume: Schema.optionalKey(DiskImageVolumeDescription),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PolicyRuleNumber: Schema.optionalKey(Schema.String),
          MeteredAccount: Schema.optionalKey(TransitGatewayMeteringPayerType),
          State: Schema.optionalKey(TransitGatewayMeteringPolicyEntryState),
          UpdatedAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          UpdateEffectiveAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          MeteringPolicyRule: Schema.optionalKey(
            TransitGatewayMeteringPolicyRule,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayRouteTableId: Schema.optionalKey(Schema.String),
          PrefixListId: Schema.optionalKey(Schema.String),
          PrefixListOwnerId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(TransitGatewayPrefixListReferenceState),
          Blackhole: Schema.optionalKey(Schema.Boolean),
          TransitGatewayAttachment: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DestinationCidrBlock: Schema.optionalKey(Schema.String),
        PrefixListId: Schema.optionalKey(Schema.String),
        TransitGatewayRouteTableAnnouncementId: Schema.optionalKey(
          Schema.String,
        ),
        TransitGatewayAttachments: Schema.optionalKey(
          awsXmlList(Schema.Array(TransitGatewayRouteAttachment), "item"),
        ),
        Type: Schema.optionalKey(TransitGatewayRouteType),
        State: Schema.optionalKey(TransitGatewayRouteState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AssociationId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        TargetNetworkId: Schema.optionalKey(Schema.String),
        ClientVpnEndpointId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(AssociationStatus),
        SecurityGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZones: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZoneIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        AsnAssociations: Schema.optionalKey(
          awsXmlList(Schema.Array(AsnAssociation), "item"),
        ),
        StatusMessage: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(ByoipCidrState),
        NetworkBorderGroup: Schema.optionalKey(Schema.String),
        AdvertisementType: Schema.optionalKey(Schema.String),
        PoolId: Schema.optionalKey(Schema.String),
        IpamPoolId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Main: Schema.optionalKey(Schema.Boolean),
        RouteTableAssociationId: Schema.optionalKey(Schema.String),
        RouteTableId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        GatewayId: Schema.optionalKey(Schema.String),
        PublicIpv4Pool: Schema.optionalKey(Schema.String),
        AssociationState: Schema.optionalKey(RouteTableAssociationState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        TransitGatewayOwnerId: Schema.optionalKey(Schema.String),
        ResourceOwnerId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(TransitGatewayAttachmentResourceType),
        ResourceId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayAttachmentState),
        Association: Schema.optionalKey(TransitGatewayAttachmentAssociation),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        NatGatewaySupport: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        VerifiedAccessTrustProviders: Schema.optionalKey(
          awsXmlList(
            Schema.Array(VerifiedAccessTrustProviderCondensed),
            "item",
          ),
        ),
        CreationTime: Schema.optionalKey(Schema.String),
        LastUpdatedTime: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        FipsEnabled: Schema.optionalKey(Schema.Boolean),
        CidrEndpointsCustomSubDomain: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AmazonSideAsn: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpnGatewayId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(VpnState),
        Type: Schema.optionalKey(GatewayType),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        VpcAttachments: Schema.optionalKey(
          awsXmlList(Schema.Array(VpcAttachment), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Attachments: Schema.optionalKey(
          awsXmlList(Schema.Array(InternetGatewayAttachment), "item"),
        ),
        EgressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Attachments: Schema.optionalKey(
          awsXmlList(Schema.Array(InternetGatewayAttachment), "item"),
        ),
        InternetGatewayId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const InstanceBlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        DeviceName: Schema.optionalKey(Schema.String),
        Ebs: Schema.optionalKey(EbsInstanceBlockDevice),
      }).annotate({ identifier: "InstanceBlockDeviceMapping" }),
      {
        DeviceName: "deviceName",
        Ebs: "ebs",
      },
    ),
  ),
);

export type InstanceBlockDeviceMapping = typeof InstanceBlockDeviceMapping.Type;

export const SecondaryInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        Attachment: Schema.optionalKey(SecondaryInterfaceAttachment),
        MacAddress: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        PrivateIpv4Addresses: Schema.optionalKey(
          awsXmlList(Schema.Array(SecondaryInterfaceIpv4Address), "item"),
        ),
        SecondaryInterfaceId: Schema.optionalKey(Schema.String),
        SecondaryInterfaceArn: Schema.optionalKey(Schema.String),
        SecondaryInterfaceType: Schema.optionalKey(SecondaryInterfaceType),
        SecondarySubnetId: Schema.optionalKey(Schema.String),
        SecondaryNetworkId: Schema.optionalKey(Schema.String),
        SecondaryNetworkType: Schema.optionalKey(SecondaryNetworkType),
        SourceDestCheck: Schema.optionalKey(Schema.Boolean),
        Status: Schema.optionalKey(SecondaryInterfaceStatus),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
      },
    ),
  ),
);

export type SecondaryInterface = typeof SecondaryInterface.Type;

export const InstanceSecondaryInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Attachment: Schema.optionalKey(InstanceSecondaryInterfaceAttachment),
        MacAddress: Schema.optionalKey(Schema.String),
        SecondaryInterfaceId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        PrivateIpAddresses: Schema.optionalKey(
          awsXmlList(
            Schema.Array(InstanceSecondaryInterfacePrivateIpAddress),
            "item",
          ),
        ),
        SourceDestCheck: Schema.optionalKey(Schema.Boolean),
        Status: Schema.optionalKey(SecondaryInterfaceStatus),
        SecondarySubnetId: Schema.optionalKey(Schema.String),
        SecondaryNetworkId: Schema.optionalKey(Schema.String),
        InterfaceType: Schema.optionalKey(SecondaryInterfaceType),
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
      },
    ),
  ),
);

export type InstanceSecondaryInterface = typeof InstanceSecondaryInterface.Type;

export const AuthorizationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientVpnEndpointId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        GroupId: Schema.optionalKey(Schema.String),
        AccessAll: Schema.optionalKey(Schema.Boolean),
        DestinationCidr: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(ClientVpnAuthorizationRuleStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationId: Schema.optionalKey(Schema.String),
          RequestedBy: Schema.optionalKey(Schema.String),
          UnusedReservationBillingOwnerId: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinCodePoints(12),
              Schema.isMaxCodePoints(12),
              schemaPattern_3,
            ),
          ),
          LastUpdateTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Status: Schema.optionalKey(CapacityReservationBillingRequestStatus),
          StatusMessage: Schema.optionalKey(Schema.String),
          CapacityReservationInfo: Schema.optionalKey(CapacityReservationInfo),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientVpnEndpointId: Schema.optionalKey(Schema.String),
        DestinationCidr: Schema.optionalKey(Schema.String),
        TargetSubnet: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(Schema.String),
        Origin: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(ClientVpnRouteStatus),
        Description: Schema.optionalKey(Schema.String),
        TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PacketHeaderStatement: Schema.optionalKey(PacketHeaderStatement),
        ResourceStatement: Schema.optionalKey(ResourceStatement),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TrafficMirrorFilterId: Schema.optionalKey(Schema.String),
        IngressFilterRules: Schema.optionalKey(
          awsXmlList(Schema.Array(TrafficMirrorFilterRule), "item"),
        ),
        EgressFilterRules: Schema.optionalKey(
          awsXmlList(Schema.Array(TrafficMirrorFilterRule), "item"),
        ),
        NetworkServices: Schema.optionalKey(
          awsXmlList(Schema.Array(TrafficMirrorNetworkService), "item"),
        ),
        Description: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const FpgaImageAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FpgaImageId: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        LoadPermissions: Schema.optionalKey(
          awsXmlList(Schema.Array(LoadPermission), "item"),
        ),
        ProductCodes: Schema.optionalKey(
          awsXmlList(Schema.Array(ProductCode), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ReservedInstancesId: Schema.optionalKey(Schema.String),
          TargetConfiguration: Schema.optionalKey(
            ReservedInstancesConfiguration,
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          MarketType: Schema.optionalKey(MarketType),
          SpotOptions: Schema.optionalKey(LaunchTemplateSpotMarketOptions),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageProviders: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        MarketplaceProductCodes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        ImageNames: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        DeprecationTimeCondition: Schema.optionalKey(DeprecationTimeCondition),
        CreationDateCondition: Schema.optionalKey(CreationDateCondition),
        ImageWatermarks: Schema.optionalKey(
          awsXmlList(Schema.Array(ImageWatermarkFilterResponse), "item"),
        ),
        ScanResultCondition: Schema.optionalKey(ScanResultCondition),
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
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        LicenseSpecifications: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ImportImageLicenseConfigurationResponse),
            "item",
          ),
        ),
        UsageOperation: Schema.optionalKey(Schema.String),
        BootMode: Schema.optionalKey(BootModeValues),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        ImportTaskId: Schema.optionalKey(Schema.String),
        SnapshotTaskDetail: Schema.optionalKey(SnapshotTaskDetail),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ServiceId: Schema.optionalKey(Schema.String),
        VpcEndpointId: Schema.optionalKey(Schema.String),
        VpcEndpointOwner: Schema.optionalKey(Schema.String),
        VpcEndpointState: Schema.optionalKey(State),
        CreationTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        DnsEntries: Schema.optionalKey(
          awsXmlList(Schema.Array(DnsEntry), "item"),
        ),
        NetworkLoadBalancerArns: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        GatewayLoadBalancerArns: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        IpAddressType: Schema.optionalKey(IpAddressType),
        VpcEndpointConnectionId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcEndpointRegion: Schema.optionalKey(Schema.String),
        PayerResponsibilities: Schema.optionalKey(
          awsXmlList(Schema.Array(PayerResponsibilityEntry), "item"),
        ),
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
      },
    ),
  ),
);

export type VpcEndpointConnection = typeof VpcEndpointConnection.Type;

export const StaleSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        GroupId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        StaleIpPermissions: Schema.optionalKey(
          awsXmlList(Schema.Array(StaleIpPermission), "item"),
        ),
        StaleIpPermissionsEgress: Schema.optionalKey(
          awsXmlList(Schema.Array(StaleIpPermission), "item"),
        ),
        VpcId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        GroupId: Schema.optionalKey(Schema.String),
        IpPermissionsEgress: Schema.optionalKey(
          awsXmlList(Schema.Array(IpPermission), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcId: Schema.optionalKey(Schema.String),
        SecurityGroupArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        GroupName: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        IpPermissions: Schema.optionalKey(
          awsXmlList(Schema.Array(IpPermission), "item"),
        ),
      }).annotate({ identifier: "SecurityGroup" }),
      {
        GroupId: "groupId",
        IpPermissionsEgress: "ipPermissionsEgress",
        Tags: "tagSet",
        VpcId: "vpcId",
        SecurityGroupArn: "securityGroupArn",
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          ResourceOwnerId: Schema.optionalKey(Schema.String),
          Subnets: Schema.optionalKey(
            awsXmlList(Schema.Array(SubnetAssociation), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          ResourceId: Schema.optionalKey(Schema.String),
          ResourceType: Schema.optionalKey(
            TransitGatewayAttachmentResourceType,
          ),
          ResourceOwnerId: Schema.optionalKey(Schema.String),
          Subnet: Schema.optionalKey(SubnetAssociation),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          AccepterTransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          RequesterTgwInfo: Schema.optionalKey(PeeringTgwInfo),
          AccepterTgwInfo: Schema.optionalKey(PeeringTgwInfo),
          Options: Schema.optionalKey(TransitGatewayPeeringAttachmentOptions),
          Status: Schema.optionalKey(PeeringAttachmentStatus),
          State: Schema.optionalKey(TransitGatewayAttachmentState),
          CreationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          VpcId: Schema.optionalKey(Schema.String),
          VpcOwnerId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(TransitGatewayAttachmentState),
          SubnetIds: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          CreationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Options: Schema.optionalKey(TransitGatewayVpcAttachmentOptions),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const VpcPeeringConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AccepterVpcInfo: Schema.optionalKey(VpcPeeringConnectionVpcInfo),
        ExpirationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        RequesterVpcInfo: Schema.optionalKey(VpcPeeringConnectionVpcInfo),
        Status: Schema.optionalKey(VpcPeeringConnectionStateReason),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "VpcPeeringConnection" }),
      {
        AccepterVpcInfo: "accepterVpcInfo",
        ExpirationTime: "expirationTime",
        RequesterVpcInfo: "requesterVpcInfo",
        Status: "status",
        Tags: "tagSet",
        VpcPeeringConnectionId: "vpcPeeringConnectionId",
      },
    ),
  ),
);

export type VpcPeeringConnection = typeof VpcPeeringConnection.Type;

export const InstanceEventWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceEventWindowId: Schema.optionalKey(Schema.String),
        TimeRanges: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceEventWindowTimeRange), "item"),
        ),
        Name: Schema.optionalKey(Schema.String),
        CronExpression: Schema.optionalKey(Schema.String),
        AssociationTarget: Schema.optionalKey(
          InstanceEventWindowAssociationTarget,
        ),
        State: Schema.optionalKey(InstanceEventWindowState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociationId: Schema.optionalKey(Schema.String),
          Ipv6CidrBlock: Schema.optionalKey(Schema.String),
          Ipv6CidrBlockState: Schema.optionalKey(SubnetCidrBlockState),
          Ipv6AddressAttribute: Schema.optionalKey(Ipv6AddressAttribute),
          IpSource: Schema.optionalKey(IpSource),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociationId: Schema.optionalKey(Schema.String),
          Ipv6CidrBlock: Schema.optionalKey(Schema.String),
          Ipv6CidrBlockState: Schema.optionalKey(VpcCidrBlockState),
          NetworkBorderGroup: Schema.optionalKey(Schema.String),
          Ipv6Pool: Schema.optionalKey(Schema.String),
          Ipv6AddressAttribute: Schema.optionalKey(Ipv6AddressAttribute),
          IpSource: Schema.optionalKey(IpSource),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AssociationId: Schema.optionalKey(Schema.String),
        CidrBlock: Schema.optionalKey(Schema.String),
        CidrBlockState: Schema.optionalKey(VpcCidrBlockState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        BundleId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(BundleTaskState),
        StartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        UpdateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Storage: Schema.optionalKey(Storage),
        Progress: Schema.optionalKey(Schema.String),
        BundleTaskError: Schema.optionalKey(BundleTaskError),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientToken: Schema.optionalKey(Schema.String),
        CreateDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        InstanceCounts: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceCount), "item"),
        ),
        PriceSchedules: Schema.optionalKey(
          awsXmlList(Schema.Array(PriceSchedule), "item"),
        ),
        ReservedInstancesId: Schema.optionalKey(Schema.String),
        ReservedInstancesListingId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(ListingStatus),
        StatusMessage: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        UpdateDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Error: Schema.optionalKey(CancelSpotFleetRequestsError),
          SpotFleetRequestId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ApplicationStatusCheckId: Schema.optionalKey(Schema.String),
          Aggregation: Schema.optionalKey(AggregationStatusEnum),
          HealthCheckPaths: Schema.optionalKey(
            awsXmlList(Schema.Array(HealthCheckPathResponseObject), "item"),
          ),
          Protocol: Schema.optionalKey(NetworkProtocolEnum),
          Port: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
          Path: Schema.optionalKey(Schema.String),
          DeviceIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          IpVersion: Schema.optionalKey(IpVersionEnum),
          IpScope: Schema.optionalKey(IpScopeEnum),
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
          LastUpdatedAt: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          TargetTagAssociations: Schema.optionalKey(
            awsXmlList(Schema.Array(CustomTagKeyValueResponsePair), "item"),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
          CreationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          ModifyTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          DeletionTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityReservationId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        CapacityReservationArn: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(Schema.String),
        InstancePlatform: Schema.optionalKey(
          CapacityReservationInstancePlatform,
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        Tenancy: Schema.optionalKey(CapacityReservationTenancy),
        TotalInstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AvailableInstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        EbsOptimized: Schema.optionalKey(Schema.Boolean),
        EphemeralStorage: Schema.optionalKey(Schema.Boolean),
        State: Schema.optionalKey(CapacityReservationState),
        StartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        EndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        EndDateType: Schema.optionalKey(EndDateType),
        InstanceMatchCriteria: Schema.optionalKey(InstanceMatchCriteria),
        CreateDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        OutpostArn: Schema.optionalKey(Schema.String.check(schemaPattern)),
        CapacityReservationFleetId: Schema.optionalKey(Schema.String),
        PlacementGroupArn: Schema.optionalKey(
          Schema.String.check(schemaPattern_2),
        ),
        CapacityAllocations: Schema.optionalKey(
          awsXmlList(Schema.Array(CapacityAllocation), "item"),
        ),
        ReservationType: Schema.optionalKey(CapacityReservationType),
        UnusedReservationBillingOwnerId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(12),
            Schema.isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
        CommitmentInfo: Schema.optionalKey(CapacityReservationCommitmentInfo),
        DeliveryPreference: Schema.optionalKey(
          CapacityReservationDeliveryPreference,
        ),
        CapacityBlockId: Schema.optionalKey(Schema.String),
        Interruptible: Schema.optionalKey(Schema.Boolean),
        InterruptibleCapacityAllocation: Schema.optionalKey(
          InterruptibleCapacityAllocation,
        ),
        InterruptionInfo: Schema.optionalKey(InterruptionInfo),
        AdjustmentStatus: Schema.optionalKey(
          CapacityReservationAdjustmentStatus,
        ),
        AdjustmentDetails: Schema.optionalKey(
          CapacityReservationAdjustmentDetails,
        ),
        OriginalStartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ZeroSizePreference: Schema.optionalKey(ZeroSizePreference),
        LaunchStatus: Schema.optionalKey(CapacityReservationLaunchStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationCancellationQuoteId: Schema.optionalKey(
            Schema.String,
          ),
          CapacityReservationId: Schema.optionalKey(Schema.String),
          CreateTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          ExpirationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          QuoteState: Schema.optionalKey(
            CapacityReservationCancellationQuoteState,
          ),
          CurrentConfiguration: Schema.optionalKey(
            CapacityReservationConfiguration,
          ),
          CancellationTerms: Schema.optionalKey(
            awsXmlList(Schema.Array(CancellationTerms), "item"),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityReservationModificationQuoteId: Schema.optionalKey(
            Schema.String,
          ),
          CapacityReservationId: Schema.optionalKey(Schema.String),
          CreateTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          ExpirationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          QuoteState: Schema.optionalKey(
            CapacityReservationModificationQuoteState,
          ),
          CurrentConfiguration: Schema.optionalKey(
            ModificationQuoteCurrentConfiguration,
          ),
          ModificationTerms: Schema.optionalKey(ModificationTerms),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const MacModificationTask = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        MacModificationTaskId: Schema.optionalKey(Schema.String),
        MacSystemIntegrityProtectionConfig: Schema.optionalKey(
          MacSystemIntegrityProtectionConfiguration,
        ),
        StartTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        TaskState: Schema.optionalKey(MacModificationTaskState),
        TaskType: Schema.optionalKey(MacModificationTaskType),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        InstanceConnectEndpointId: Schema.optionalKey(Schema.String),
        InstanceConnectEndpointArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        State: Schema.optionalKey(Ec2InstanceConnectEndpointState),
        StateMessage: Schema.optionalKey(Schema.String),
        DnsName: Schema.optionalKey(Schema.String),
        FipsDnsName: Schema.optionalKey(Schema.String),
        NetworkInterfaceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        VpcId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        CreatedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        SubnetId: Schema.optionalKey(Schema.String),
        PreserveClientIp: Schema.optionalKey(Schema.Boolean),
        SecurityGroupIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        IpAddressType: Schema.optionalKey(IpAddressType),
        PublicDnsNames: Schema.optionalKey(
          InstanceConnectEndpointPublicDnsNames,
        ),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        ExportTaskId: Schema.optionalKey(Schema.String),
        ExportToS3Task: Schema.optionalKey(ExportToS3Task),
        InstanceExportDetails: Schema.optionalKey(InstanceExportDetails),
        State: Schema.optionalKey(ExportTaskState),
        StatusMessage: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        IpamPoolId: Schema.optionalKey(Schema.String),
        SourceIpamPoolId: Schema.optionalKey(Schema.String),
        IpamPoolArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamScopeArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamScopeType: Schema.optionalKey(IpamScopeType),
        IpamArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamRegion: Schema.optionalKey(Schema.String),
        Locale: Schema.optionalKey(Schema.String),
        PoolDepth: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        State: Schema.optionalKey(IpamPoolState),
        StateMessage: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        AutoImport: Schema.optionalKey(Schema.Boolean),
        PubliclyAdvertisable: Schema.optionalKey(Schema.Boolean),
        AddressFamily: Schema.optionalKey(AddressFamily),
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
          awsXmlList(Schema.Array(IpamResourceTag), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        AwsService: Schema.optionalKey(IpamPoolAwsService),
        PublicIpSource: Schema.optionalKey(IpamPoolPublicIpSource),
        SourceResource: Schema.optionalKey(IpamPoolSourceResource),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        IpamScopeId: Schema.optionalKey(Schema.String),
        IpamScopeArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        IpamRegion: Schema.optionalKey(Schema.String),
        IpamScopeType: Schema.optionalKey(IpamScopeType),
        IsDefault: Schema.optionalKey(Schema.Boolean),
        Description: Schema.optionalKey(Schema.String),
        PoolCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        State: Schema.optionalKey(IpamScopeState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        ExternalAuthorityConfiguration: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        DeleteTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        FailureCode: Schema.optionalKey(Schema.String),
        FailureMessage: Schema.optionalKey(Schema.String),
        NatGatewayAddresses: Schema.optionalKey(
          awsXmlList(Schema.Array(NatGatewayAddress), "item"),
        ),
        NatGatewayId: Schema.optionalKey(Schema.String),
        ProvisionedBandwidth: Schema.optionalKey(ProvisionedBandwidth),
        State: Schema.optionalKey(NatGatewayState),
        SubnetId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        ConnectivityType: Schema.optionalKey(ConnectivityType),
        AvailabilityMode: Schema.optionalKey(AvailabilityMode),
        AutoScalingIps: Schema.optionalKey(AutoScalingIpsState),
        AutoProvisionZones: Schema.optionalKey(AutoProvisionZonesState),
        AttachedAppliances: Schema.optionalKey(
          awsXmlList(Schema.Array(NatGatewayAttachedAppliance), "item"),
        ),
        RouteTableId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Associations: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkAclAssociation), "item"),
        ),
        Entries: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkAclEntry), "item"),
        ),
        IsDefault: Schema.optionalKey(Schema.Boolean),
        NetworkAclId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkInsightsPathId: Schema.optionalKey(Schema.String),
        NetworkInsightsPathArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        CreatedDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Source: Schema.optionalKey(Schema.String),
        Destination: Schema.optionalKey(Schema.String),
        SourceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        DestinationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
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
        Protocol: Schema.optionalKey(Protocol),
        DestinationPort: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        FilterAtSource: Schema.optionalKey(PathFilter),
        FilterAtDestination: Schema.optionalKey(PathFilter),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkInterfacePermissionId: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        AwsAccountId: Schema.optionalKey(Schema.String),
        AwsService: Schema.optionalKey(Schema.String),
        Permission: Schema.optionalKey(InterfacePermissionType),
        PermissionState: Schema.optionalKey(NetworkInterfacePermissionState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServerPeerId: Schema.optionalKey(Schema.String),
        RouteServerEndpointId: Schema.optionalKey(Schema.String),
        RouteServerId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(RouteServerPeerState),
        FailureReason: Schema.optionalKey(Schema.String),
        EndpointEniId: Schema.optionalKey(Schema.String),
        EndpointEniAddress: Schema.optionalKey(Schema.String),
        PeerAddress: Schema.optionalKey(Schema.String),
        BgpOptions: Schema.optionalKey(RouteServerBgpOptions),
        BgpStatus: Schema.optionalKey(RouteServerBgpStatus),
        BfdStatus: Schema.optionalKey(RouteServerBfdStatus),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SecondaryNetworkId: Schema.optionalKey(Schema.String),
        SecondaryNetworkArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(SecondaryNetworkType),
        State: Schema.optionalKey(SecondaryNetworkState),
        StateReason: Schema.optionalKey(Schema.String),
        Ipv4CidrBlockAssociations: Schema.optionalKey(
          awsXmlList(
            Schema.Array(SecondaryNetworkIpv4CidrBlockAssociation),
            "item",
          ),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
      }).annotate({ identifier: "SecondaryNetwork" }),
      {
        SecondaryNetworkId: "secondaryNetworkId",
        SecondaryNetworkArn: "secondaryNetworkArn",
        OwnerId: "ownerId",
        Type: "type",
        State: "state",
        StateReason: "stateReason",
        Ipv4CidrBlockAssociations: "ipv4CidrBlockAssociationSet",
        Tags: "tagSet",
      },
    ),
  ),
);

export type SecondaryNetwork = typeof SecondaryNetwork.Type;

export const SecondarySubnet = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SecondarySubnetId: Schema.optionalKey(Schema.String),
        SecondarySubnetArn: Schema.optionalKey(Schema.String),
        SecondaryNetworkId: Schema.optionalKey(Schema.String),
        SecondaryNetworkType: Schema.optionalKey(SecondaryNetworkType),
        OwnerId: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        Ipv4CidrBlockAssociations: Schema.optionalKey(
          awsXmlList(
            Schema.Array(SecondarySubnetIpv4CidrBlockAssociation),
            "item",
          ),
        ),
        State: Schema.optionalKey(SecondarySubnetState),
        StateReason: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
      },
    ),
  ),
);

export type SecondarySubnet = typeof SecondarySubnet.Type;

export const TransitGatewayConnect = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        TransportTransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayAttachmentState),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Options: Schema.optionalKey(TransitGatewayConnectOptions),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayMulticastDomainId: Schema.optionalKey(Schema.String),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          TransitGatewayMulticastDomainArn: Schema.optionalKey(Schema.String),
          OwnerId: Schema.optionalKey(Schema.String),
          Options: Schema.optionalKey(TransitGatewayMulticastDomainOptions),
          State: Schema.optionalKey(TransitGatewayMulticastDomainState),
          CreationTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          PolicyRuleNumber: Schema.optionalKey(Schema.String),
          PolicyRule: Schema.optionalKey(TransitGatewayPolicyRule),
          TargetRouteTableId: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(TransitGatewayPolicyTableEntryState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
        VerifiedAccessGroupId: Schema.optionalKey(Schema.String),
        VerifiedAccessEndpointId: Schema.optionalKey(Schema.String),
        ApplicationDomain: Schema.optionalKey(Schema.String),
        EndpointType: Schema.optionalKey(VerifiedAccessEndpointType),
        AttachmentType: Schema.optionalKey(
          VerifiedAccessEndpointAttachmentType,
        ),
        DomainCertificateArn: Schema.optionalKey(Schema.String),
        EndpointDomain: Schema.optionalKey(Schema.String),
        DeviceValidationDomain: Schema.optionalKey(Schema.String),
        SecurityGroupIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        LoadBalancerOptions: Schema.optionalKey(
          VerifiedAccessEndpointLoadBalancerOptions,
        ),
        NetworkInterfaceOptions: Schema.optionalKey(
          VerifiedAccessEndpointEniOptions,
        ),
        Status: Schema.optionalKey(VerifiedAccessEndpointStatus),
        Description: Schema.optionalKey(Schema.String),
        CreationTime: Schema.optionalKey(Schema.String),
        LastUpdatedTime: Schema.optionalKey(Schema.String),
        DeletionTime: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SseSpecification: Schema.optionalKey(
          VerifiedAccessSseSpecificationResponse,
        ),
        RdsOptions: Schema.optionalKey(VerifiedAccessEndpointRdsOptions),
        CidrOptions: Schema.optionalKey(VerifiedAccessEndpointCidrOptions),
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

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcEndpointId: Schema.optionalKey(Schema.String),
        VpcEndpointType: Schema.optionalKey(VpcEndpointType),
        VpcId: Schema.optionalKey(Schema.String),
        ServiceName: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(State),
        PolicyDocument: Schema.optionalKey(Schema.String),
        RouteTableIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SubnetIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(SecurityGroupIdentifier), "item"),
        ),
        IpAddressType: Schema.optionalKey(IpAddressType),
        DnsOptions: Schema.optionalKey(DnsOptions),
        PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
        RequesterManaged: Schema.optionalKey(Schema.Boolean),
        NetworkInterfaceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        DnsEntries: Schema.optionalKey(
          awsXmlList(Schema.Array(DnsEntry), "item"),
        ),
        CreationTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        OwnerId: Schema.optionalKey(Schema.String),
        LastError: Schema.optionalKey(LastError),
        Ipv4Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(SubnetIpPrefixes), "item"),
        ),
        Ipv6Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(SubnetIpPrefixes), "item"),
        ),
        FailureReason: Schema.optionalKey(Schema.String),
        ServiceNetworkArn: Schema.optionalKey(Schema.String),
        ResourceConfigurationArn: Schema.optionalKey(Schema.String),
        ServiceRegion: Schema.optionalKey(Schema.String),
        PayerResponsibilities: Schema.optionalKey(
          awsXmlList(Schema.Array(PayerResponsibilityEntry), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ServiceType: Schema.optionalKey(
          awsXmlList(Schema.Array(ServiceTypeDetail), "item"),
        ),
        ServiceId: Schema.optionalKey(Schema.String),
        ServiceName: Schema.optionalKey(Schema.String),
        ServiceState: Schema.optionalKey(ServiceState),
        AvailabilityZoneIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZones: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AcceptanceRequired: Schema.optionalKey(Schema.Boolean),
        ManagesVpcEndpoints: Schema.optionalKey(Schema.Boolean),
        NetworkLoadBalancerArns: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        GatewayLoadBalancerArns: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SupportedIpAddressTypes: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ServiceConnectivityType).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(2),
            ),
            "item",
          ),
        ),
        BaseEndpointDnsNames: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        PrivateDnsName: Schema.optionalKey(Schema.String),
        PrivateDnsNameConfiguration: Schema.optionalKey(
          PrivateDnsNameConfiguration,
        ),
        PayerResponsibility: Schema.optionalKey(PayerResponsibility),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SupportedRegions: Schema.optionalKey(
          awsXmlList(Schema.Array(SupportedRegionDetail), "item"),
        ),
        RemoteAccessEnabled: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ServiceName: Schema.optionalKey(Schema.String),
        ServiceId: Schema.optionalKey(Schema.String),
        ServiceType: Schema.optionalKey(
          awsXmlList(Schema.Array(ServiceTypeDetail), "item"),
        ),
        ServiceRegion: Schema.optionalKey(Schema.String),
        AvailabilityZoneIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZones: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Owner: Schema.optionalKey(Schema.String),
        BaseEndpointDnsNames: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        PrivateDnsName: Schema.optionalKey(Schema.String),
        PrivateDnsNames: Schema.optionalKey(
          awsXmlList(Schema.Array(PrivateDnsDetails), "item"),
        ),
        VpcEndpointPolicySupported: Schema.optionalKey(Schema.Boolean),
        AcceptanceRequired: Schema.optionalKey(Schema.Boolean),
        ManagesVpcEndpoints: Schema.optionalKey(Schema.Boolean),
        PayerResponsibility: Schema.optionalKey(PayerResponsibility),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        PrivateDnsNameVerificationState: Schema.optionalKey(DnsNameState),
        SupportedIpAddressTypes: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ServiceConnectivityType).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(2),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Error: Schema.optionalKey(DeleteFleetError),
        FleetId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateId: Schema.optionalKey(Schema.String),
          LaunchTemplateName: Schema.optionalKey(Schema.String),
          VersionNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          ResponseError: Schema.optionalKey(ResponseError),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Error: Schema.optionalKey(DeleteQueuedReservedInstancesError),
          ReservedInstancesId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cidr: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(IpamPoolCidrState),
        FailureReason: Schema.optionalKey(IpamPoolCidrFailureReason),
        IpamPoolCidrId: Schema.optionalKey(Schema.String),
        NetmaskLength: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          State: Schema.optionalKey(AccountVpcEncryptionControlState),
          Mode: Schema.optionalKey(AccountVpcEncryptionControlMode),
          Exclusions: Schema.optionalKey(AccountVpcEncryptionControlExclusions),
          ManagedBy: Schema.optionalKey(ManagedBy),
          LastUpdateTimestamp: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InternetGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
          EgressOnlyInternetGateway: Schema.optionalKey(
            VpcEncryptionControlExclusion,
          ),
          NatGateway: Schema.optionalKey(VpcEncryptionControlExclusion),
          VirtualPrivateGateway: Schema.optionalKey(
            VpcEncryptionControlExclusion,
          ),
          VpcPeering: Schema.optionalKey(VpcEncryptionControlExclusion),
          Lambda: Schema.optionalKey(VpcEncryptionControlExclusion),
          VpcLattice: Schema.optionalKey(VpcEncryptionControlExclusion),
          ElasticFileSystem: Schema.optionalKey(VpcEncryptionControlExclusion),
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
        },
      ),
    ),
);

export type VpcEncryptionControlExclusions =
  typeof VpcEncryptionControlExclusions.Type;

export const ClientVpnConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientVpnEndpointId: Schema.optionalKey(Schema.String),
        Timestamp: Schema.optionalKey(Schema.String),
        ConnectionId: Schema.optionalKey(Schema.String),
        Username: Schema.optionalKey(Schema.String),
        ConnectionEstablishedTime: Schema.optionalKey(Schema.String),
        IngressBytes: Schema.optionalKey(Schema.String),
        EgressBytes: Schema.optionalKey(Schema.String),
        IngressPackets: Schema.optionalKey(Schema.String),
        EgressPackets: Schema.optionalKey(Schema.String),
        ClientIp: Schema.optionalKey(Schema.String),
        ClientIpv6Address: Schema.optionalKey(Schema.String),
        CommonName: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(ClientVpnConnectionStatus),
        ConnectionEndTime: Schema.optionalKey(Schema.String),
        PostureComplianceStatuses: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AuthorizationPolicyLastEvaluatedTime: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ConnectionId: Schema.optionalKey(Schema.String),
        PreviousStatus: Schema.optionalKey(ClientVpnConnectionStatus),
        CurrentStatus: Schema.optionalKey(ClientVpnConnectionStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ElasticGpuId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        ElasticGpuType: Schema.optionalKey(Schema.String),
        ElasticGpuHealth: Schema.optionalKey(ElasticGpuHealth),
        ElasticGpuState: Schema.optionalKey(ElasticGpuState),
        InstanceId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        DeliverLogsErrorMessage: Schema.optionalKey(Schema.String),
        DeliverLogsPermissionArn: Schema.optionalKey(Schema.String),
        DeliverCrossAccountRole: Schema.optionalKey(Schema.String),
        DeliverLogsStatus: Schema.optionalKey(Schema.String),
        FlowLogId: Schema.optionalKey(Schema.String),
        FlowLogStatus: Schema.optionalKey(Schema.String),
        LogGroupName: Schema.optionalKey(Schema.String),
        ResourceId: Schema.optionalKey(Schema.String),
        TrafficType: Schema.optionalKey(TrafficType),
        LogDestinationType: Schema.optionalKey(LogDestinationType),
        LogDestination: Schema.optionalKey(Schema.String),
        LogFormat: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        MaxAggregationInterval: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        DestinationOptions: Schema.optionalKey(DestinationOptionsResponse),
        TagFieldSpecifications: Schema.optionalKey(
          awsXmlList(
            Schema.Array(TagFieldSpecificationResponse).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(3),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        FpgaImageId: Schema.optionalKey(Schema.String),
        FpgaImageGlobalId: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        ShellVersion: Schema.optionalKey(Schema.String),
        PciId: Schema.optionalKey(PciId),
        State: Schema.optionalKey(FpgaImageState),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        UpdateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        OwnerId: Schema.optionalKey(Schema.String),
        OwnerAlias: Schema.optionalKey(Schema.String),
        ProductCodes: Schema.optionalKey(
          awsXmlList(Schema.Array(ProductCode), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        Public: Schema.optionalKey(Schema.Boolean),
        DataRetentionSupport: Schema.optionalKey(Schema.Boolean),
        InstanceTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AutoPlacement: Schema.optionalKey(AutoPlacement),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailableCapacity: Schema.optionalKey(AvailableCapacity),
        ClientToken: Schema.optionalKey(Schema.String),
        HostId: Schema.optionalKey(Schema.String),
        HostProperties: Schema.optionalKey(HostProperties),
        HostReservationId: Schema.optionalKey(Schema.String),
        Instances: Schema.optionalKey(
          awsXmlList(Schema.Array(HostInstance), "item"),
        ),
        State: Schema.optionalKey(AllocationState),
        AllocationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ReleaseTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        HostRecovery: Schema.optionalKey(HostRecovery),
        AllowsMultipleInstanceTypes: Schema.optionalKey(
          AllowsMultipleInstanceTypes,
        ),
        OwnerId: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        MemberOfServiceLinkedResourceGroup: Schema.optionalKey(Schema.Boolean),
        OutpostArn: Schema.optionalKey(Schema.String),
        HostMaintenance: Schema.optionalKey(HostMaintenance),
        AssetId: Schema.optionalKey(Schema.String),
        CpuOptions: Schema.optionalKey(HostCpuOptions),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ImageId: Schema.optionalKey(Schema.String),
        ReportId: Schema.optionalKey(Schema.String),
        ResourceTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(ImageUsageResourceType), "item"),
        ),
        AccountIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        State: Schema.optionalKey(Schema.String),
        StateReason: Schema.optionalKey(Schema.String),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ExpirationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(InstanceType),
        LaunchTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        ZoneId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(InstanceState),
        OwnerId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        ImageMetadata: Schema.optionalKey(ImageMetadata),
        Operator: Schema.optionalKey(OperatorResponse),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        CurrentState: Schema.optionalKey(InstanceState),
        PreviousState: Schema.optionalKey(InstanceState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Acl: Schema.optionalKey(AnalysisComponent),
        AclRule: Schema.optionalKey(AnalysisAclRule),
        Address: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(15),
            schemaPattern_5,
          ),
        ),
        Addresses: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinCodePoints(0),
                Schema.isMaxCodePoints(15),
                schemaPattern_5,
              ),
            ),
            "item",
          ),
        ),
        AttachedTo: Schema.optionalKey(AnalysisComponent),
        AvailabilityZones: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZoneIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Cidrs: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Component: Schema.optionalKey(AnalysisComponent),
        CustomerGateway: Schema.optionalKey(AnalysisComponent),
        Destination: Schema.optionalKey(AnalysisComponent),
        DestinationVpc: Schema.optionalKey(AnalysisComponent),
        Direction: Schema.optionalKey(Schema.String),
        ExplanationCode: Schema.optionalKey(Schema.String),
        IngressRouteTable: Schema.optionalKey(AnalysisComponent),
        InternetGateway: Schema.optionalKey(AnalysisComponent),
        LoadBalancerArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        ClassicLoadBalancerListener: Schema.optionalKey(
          AnalysisLoadBalancerListener,
        ),
        LoadBalancerListenerPort: Schema.optionalKey(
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
        LoadBalancerTarget: Schema.optionalKey(AnalysisLoadBalancerTarget),
        LoadBalancerTargetGroup: Schema.optionalKey(AnalysisComponent),
        LoadBalancerTargetGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(AnalysisComponent), "item"),
        ),
        LoadBalancerTargetPort: Schema.optionalKey(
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
        ElasticLoadBalancerListener: Schema.optionalKey(AnalysisComponent),
        MissingComponent: Schema.optionalKey(Schema.String),
        NatGateway: Schema.optionalKey(AnalysisComponent),
        NetworkInterface: Schema.optionalKey(AnalysisComponent),
        PacketField: Schema.optionalKey(Schema.String),
        VpcPeeringConnection: Schema.optionalKey(AnalysisComponent),
        Port: Schema.optionalKey(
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
        PortRanges: Schema.optionalKey(
          awsXmlList(Schema.Array(PortRange), "item"),
        ),
        PrefixList: Schema.optionalKey(AnalysisComponent),
        Protocols: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        RouteTableRoute: Schema.optionalKey(AnalysisRouteTableRoute),
        RouteTable: Schema.optionalKey(AnalysisComponent),
        SecurityGroup: Schema.optionalKey(AnalysisComponent),
        SecurityGroupRule: Schema.optionalKey(AnalysisSecurityGroupRule),
        SecurityGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(AnalysisComponent), "item"),
        ),
        SourceVpc: Schema.optionalKey(AnalysisComponent),
        State: Schema.optionalKey(Schema.String),
        Subnet: Schema.optionalKey(AnalysisComponent),
        SubnetRouteTable: Schema.optionalKey(AnalysisComponent),
        Vpc: Schema.optionalKey(AnalysisComponent),
        VpcEndpoint: Schema.optionalKey(AnalysisComponent),
        VpnConnection: Schema.optionalKey(AnalysisComponent),
        VpnGateway: Schema.optionalKey(AnalysisComponent),
        TransitGateway: Schema.optionalKey(AnalysisComponent),
        TransitGatewayRouteTable: Schema.optionalKey(AnalysisComponent),
        TransitGatewayRouteTableRoute: Schema.optionalKey(
          TransitGatewayRouteTableRoute,
        ),
        TransitGatewayPolicyTable: Schema.optionalKey(AnalysisComponent),
        TransitGatewayPolicyTableEntry: Schema.optionalKey(
          AnalysisTransitGatewayPolicyTableEntry,
        ),
        TransitGatewayAttachment: Schema.optionalKey(AnalysisComponent),
        ComponentAccount: Schema.optionalKey(
          Schema.String.check(schemaPattern_7),
        ),
        ComponentRegion: Schema.optionalKey(
          Schema.String.check(schemaPattern_8),
        ),
        FirewallStatelessRule: Schema.optionalKey(FirewallStatelessRule),
        FirewallStatefulRule: Schema.optionalKey(FirewallStatefulRule),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AttachTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AttachmentId: Schema.optionalKey(Schema.String),
        DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
        DeviceIndex: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        NetworkCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceOwnerId: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(AttachmentStatus),
        EnaSrdSpecification: Schema.optionalKey(AttachmentEnaSrdSpecification),
        EnaQueueCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
        InstanceTenancy: Schema.optionalKey(Tenancy),
        OfferingClass: Schema.optionalKey(OfferingClassType),
        OfferingType: Schema.optionalKey(OfferingTypeValues),
        RecurringCharges: Schema.optionalKey(
          awsXmlList(Schema.Array(RecurringCharge), "item"),
        ),
        Scope: Schema.optionalKey(Scope),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        ReservedInstancesId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(InstanceType),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        Start: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        End: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Duration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        UsagePrice: Schema.optionalKey(
          Schema.Number.annotate({ format: "float" }).check(Schema.isFinite()),
        ),
        FixedPrice: Schema.optionalKey(
          Schema.Number.annotate({ format: "float" }).check(Schema.isFinite()),
        ),
        InstanceCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ProductDescription: Schema.optionalKey(RIProductDescription),
        State: Schema.optionalKey(ReservedInstanceState),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CurrencyCode: Schema.optionalKey(CurrencyCodeValues),
        InstanceTenancy: Schema.optionalKey(Tenancy),
        Marketplace: Schema.optionalKey(Schema.Boolean),
        OfferingClass: Schema.optionalKey(OfferingClassType),
        OfferingType: Schema.optionalKey(OfferingTypeValues),
        PricingDetails: Schema.optionalKey(
          awsXmlList(Schema.Array(PricingDetail), "item"),
        ),
        RecurringCharges: Schema.optionalKey(
          awsXmlList(Schema.Array(RecurringCharge), "item"),
        ),
        Scope: Schema.optionalKey(Scope),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        ReservedInstancesOfferingId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(InstanceType),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        Duration: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        UsagePrice: Schema.optionalKey(
          Schema.Number.annotate({ format: "float" }).check(Schema.isFinite()),
        ),
        FixedPrice: Schema.optionalKey(
          Schema.Number.annotate({ format: "float" }).check(Schema.isFinite()),
        ),
        ProductDescription: Schema.optionalKey(RIProductDescription),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SnapshotId: Schema.optionalKey(Schema.String),
          FastSnapshotRestoreStateErrors: Schema.optionalKey(
            awsXmlList(
              Schema.Array(DisableFastSnapshotRestoreStateErrorItem),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          SnapshotId: Schema.optionalKey(Schema.String),
          FastSnapshotRestoreStateErrors: Schema.optionalKey(
            awsXmlList(
              Schema.Array(EnableFastSnapshotRestoreStateErrorItem),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Dimension: Schema.optionalKey(CapacityManagerDimension),
        Timestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        MetricValues: Schema.optionalKey(
          awsXmlList(Schema.Array(MetricValue), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.optionalKey(Schema.String),
        DiscoveryRegion: Schema.optionalKey(Schema.String),
        FailureReason: Schema.optionalKey(IpamDiscoveryFailureReason),
        LastAttemptedDiscoveryTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LastSuccessfulDiscoveryTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        OrganizationalUnitId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          IpamResourceDiscoveryId: Schema.optionalKey(Schema.String),
          AddressRegion: Schema.optionalKey(Schema.String),
          Address: Schema.optionalKey(Schema.String),
          AddressOwnerId: Schema.optionalKey(Schema.String),
          AddressAllocationId: Schema.optionalKey(Schema.String),
          AssociationStatus: Schema.optionalKey(
            IpamPublicAddressAssociationStatus,
          ),
          AddressType: Schema.optionalKey(IpamPublicAddressType),
          Service: Schema.optionalKey(IpamPublicAddressAwsService),
          ServiceResource: Schema.optionalKey(Schema.String),
          VpcId: Schema.optionalKey(Schema.String),
          SubnetId: Schema.optionalKey(Schema.String),
          PublicIpv4PoolId: Schema.optionalKey(Schema.String),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          NetworkInterfaceDescription: Schema.optionalKey(Schema.String),
          InstanceId: Schema.optionalKey(Schema.String),
          Tags: Schema.optionalKey(IpamPublicAddressTags),
          NetworkBorderGroup: Schema.optionalKey(Schema.String),
          SecurityGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(IpamPublicAddressSecurityGroup), "item"),
          ),
          SampleTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RuleType: Schema.optionalKey(IpamPrefixListResolverRuleType),
        StaticCidr: Schema.optionalKey(Schema.String),
        IpamScopeId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(IpamResourceType),
        Conditions: Schema.optionalKey(
          awsXmlList(Schema.Array(IpamPrefixListResolverRuleCondition), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        RouteServerEndpointId: Schema.optionalKey(Schema.String),
        RouteServerPeerId: Schema.optionalKey(Schema.String),
        RouteInstallationDetails: Schema.optionalKey(
          awsXmlList(Schema.Array(RouteServerRouteInstallationDetail), "item"),
        ),
        RouteStatus: Schema.optionalKey(RouteServerRouteStatus),
        Prefix: Schema.optionalKey(Schema.String),
        AsPaths: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Med: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        NextHopIp: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceId: Schema.optionalKey(Schema.String),
          Error: Schema.optionalKey(
            UnsuccessfulInstanceCreditSpecificationItemError,
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        Monitoring: Schema.optionalKey(Monitoring),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AmazonSideAsn: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TransitGatewayCidrBlocks: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AutoAcceptSharedAttachments: Schema.optionalKey(
          AutoAcceptSharedAttachmentsValue,
        ),
        DefaultRouteTableAssociation: Schema.optionalKey(
          DefaultRouteTableAssociationValue,
        ),
        AssociationDefaultRouteTableId: Schema.optionalKey(Schema.String),
        DefaultRouteTablePropagation: Schema.optionalKey(
          DefaultRouteTablePropagationValue,
        ),
        PropagationDefaultRouteTableId: Schema.optionalKey(Schema.String),
        VpnEcmpSupport: Schema.optionalKey(VpnEcmpSupportValue),
        DnsSupport: Schema.optionalKey(DnsSupportValue),
        SecurityGroupReferencingSupport: Schema.optionalKey(
          SecurityGroupReferencingSupportValue,
        ),
        MulticastSupport: Schema.optionalKey(MulticastSupportValue),
        EncryptionSupport: Schema.optionalKey(EncryptionSupport),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TransitGatewayAddress: Schema.optionalKey(Schema.String),
          PeerAddress: Schema.optionalKey(Schema.String),
          InsideCidrBlocks: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "item"),
          ),
          Protocol: Schema.optionalKey(ProtocolValue),
          BgpConfigurations: Schema.optionalKey(
            awsXmlList(
              Schema.Array(TransitGatewayAttachmentBgpConfiguration),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
          LambdaFunctionArn: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(ClientVpnEndpointAttributeStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          TrustProviders: Schema.optionalKey(
            awsXmlList(Schema.Array(ClientVpnTrustProvider), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationStrategy: Schema.optionalKey(FleetOnDemandAllocationStrategy),
        CapacityReservationOptions: Schema.optionalKey(
          CapacityReservationOptions,
        ),
        SingleInstanceType: Schema.optionalKey(Schema.Boolean),
        SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
        MinTargetCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaxTotalPrice: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationStrategy: Schema.optionalKey(
          ReservedCapacityAllocationStrategy,
        ),
        ReservationTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(FleetReservationType), "item"),
        ),
        ReservedCapacityFallbackOptions: Schema.optionalKey(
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Details: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceStatusDetails), "item"),
        ),
        Status: Schema.optionalKey(SummaryStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Details: Schema.optionalKey(
          awsXmlList(Schema.Array(EbsStatusDetails), "item"),
        ),
        Status: Schema.optionalKey(SummaryStatus),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TotalSizeInGB: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Disks: Schema.optionalKey(awsXmlList(Schema.Array(DiskInfo), "item")),
        NvmeSupport: Schema.optionalKey(EphemeralNvmeSupport),
        EncryptionSupport: Schema.optionalKey(InstanceStorageEncryptionSupport),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkPerformance: Schema.optionalKey(Schema.String),
        MaximumNetworkInterfaces: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaximumNetworkCards: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        DefaultNetworkCardIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        NetworkCards: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkCardInfo), "item"),
        ),
        Ipv4AddressesPerInterface: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Ipv6AddressesPerInterface: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Ipv6Supported: Schema.optionalKey(Schema.Boolean),
        EnaSupport: Schema.optionalKey(EnaSupport),
        EfaSupported: Schema.optionalKey(Schema.Boolean),
        EfaInfo: Schema.optionalKey(EfaInfo),
        EncryptionInTransitSupported: Schema.optionalKey(Schema.Boolean),
        EnaSrdSupported: Schema.optionalKey(Schema.Boolean),
        BandwidthWeightings: Schema.optionalKey(
          awsXmlList(Schema.Array(BandwidthWeightingType), "item"),
        ),
        FlexibleEnaQueuesSupport: Schema.optionalKey(FlexibleEnaQueuesSupport),
        ConnectionTrackingConfiguration: Schema.optionalKey(
          DefaultConnectionTrackingConfiguration,
        ),
        SecondaryNetworkSupported: Schema.optionalKey(Schema.Boolean),
        MaximumSecondaryNetworkInterfaces: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Ipv4AddressesPerSecondaryInterface: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Gpus: Schema.optionalKey(
          awsXmlList(Schema.Array(GpuDeviceInfo), "item"),
        ),
        TotalGpuMemoryInMiB: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Fpgas: Schema.optionalKey(
          awsXmlList(Schema.Array(FpgaDeviceInfo), "item"),
        ),
        TotalFpgaMemoryInMiB: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Accelerators: Schema.optionalKey(
          awsXmlList(Schema.Array(InferenceDeviceInfo), "member"),
        ),
        TotalInferenceMemoryInMiB: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Accelerators: Schema.optionalKey(
          awsXmlList(Schema.Array(MediaDeviceInfo), "item"),
        ),
        TotalMediaMemoryInMiB: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NeuronDevices: Schema.optionalKey(
          awsXmlList(Schema.Array(NeuronDeviceInfo), "item"),
        ),
        TotalNeuronDeviceMemoryInMiB: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AdditionalDetailType: Schema.optionalKey(Schema.String),
        Component: Schema.optionalKey(AnalysisComponent),
        VpcEndpointService: Schema.optionalKey(AnalysisComponent),
        RuleOptions: Schema.optionalKey(
          awsXmlList(Schema.Array(RuleOption), "item"),
        ),
        RuleGroupTypePairs: Schema.optionalKey(
          awsXmlList(Schema.Array(RuleGroupTypePair), "item"),
        ),
        RuleGroupRuleOptionsPairs: Schema.optionalKey(
          awsXmlList(Schema.Array(RuleGroupRuleOptionsPair), "item"),
        ),
        ServiceName: Schema.optionalKey(Schema.String),
        LoadBalancers: Schema.optionalKey(
          awsXmlList(Schema.Array(AnalysisComponent), "item"),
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

export const VolumeStatusInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Details: Schema.optionalKey(
          awsXmlList(Schema.Array(VolumeStatusDetails), "item"),
        ),
        Status: Schema.optionalKey(VolumeStatusInfoStatus),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociateCarrierIpAddress: Schema.optionalKey(Schema.Boolean),
          AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
          DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
          Description: Schema.optionalKey(Schema.String),
          DeviceIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Groups: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "groupId"),
          ),
          InterfaceType: Schema.optionalKey(Schema.String),
          Ipv6AddressCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Ipv6Addresses: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceIpv6Address), "item"),
          ),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          PrivateIpAddress: Schema.optionalKey(Schema.String),
          PrivateIpAddresses: Schema.optionalKey(
            awsXmlList(Schema.Array(PrivateIpAddressSpecification), "item"),
          ),
          SecondaryPrivateIpAddressCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          SubnetId: Schema.optionalKey(Schema.String),
          NetworkCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Ipv4Prefixes: Schema.optionalKey(
            awsXmlList(Schema.Array(Ipv4PrefixSpecificationResponse), "item"),
          ),
          Ipv4PrefixCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Ipv6Prefixes: Schema.optionalKey(
            awsXmlList(Schema.Array(Ipv6PrefixSpecificationResponse), "item"),
          ),
          Ipv6PrefixCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          PrimaryIpv6: Schema.optionalKey(Schema.Boolean),
          EnaSrdSpecification: Schema.optionalKey(
            LaunchTemplateEnaSrdSpecification,
          ),
          ConnectionTrackingSpecification: Schema.optionalKey(
            ConnectionTrackingSpecification,
          ),
          EnaQueueCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OutsideIpAddress: Schema.optionalKey(Schema.String),
        TunnelInsideCidr: Schema.optionalKey(Schema.String),
        TunnelInsideIpv6Cidr: Schema.optionalKey(Schema.String),
        PreSharedKey: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        Phase1LifetimeSeconds: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Phase2LifetimeSeconds: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        RekeyMarginTimeSeconds: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        RekeyFuzzPercentage: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ReplayWindowSize: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        DpdTimeoutSeconds: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        DpdTimeoutAction: Schema.optionalKey(Schema.String),
        Phase1EncryptionAlgorithms: Schema.optionalKey(
          awsXmlList(Schema.Array(Phase1EncryptionAlgorithmsListValue), "item"),
        ),
        Phase2EncryptionAlgorithms: Schema.optionalKey(
          awsXmlList(Schema.Array(Phase2EncryptionAlgorithmsListValue), "item"),
        ),
        Phase1IntegrityAlgorithms: Schema.optionalKey(
          awsXmlList(Schema.Array(Phase1IntegrityAlgorithmsListValue), "item"),
        ),
        Phase2IntegrityAlgorithms: Schema.optionalKey(
          awsXmlList(Schema.Array(Phase2IntegrityAlgorithmsListValue), "item"),
        ),
        Phase1DHGroupNumbers: Schema.optionalKey(
          awsXmlList(Schema.Array(Phase1DHGroupNumbersListValue), "item"),
        ),
        Phase2DHGroupNumbers: Schema.optionalKey(
          awsXmlList(Schema.Array(Phase2DHGroupNumbersListValue), "item"),
        ),
        IkeVersions: Schema.optionalKey(
          awsXmlList(Schema.Array(IKEVersionsListValue), "item"),
        ),
        StartupAction: Schema.optionalKey(Schema.String),
        LogOptions: Schema.optionalKey(VpnTunnelLogOptions),
        EnableTunnelLifecycleControl: Schema.optionalKey(Schema.Boolean),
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
      },
    ),
  ),
);

export type TunnelOption = typeof TunnelOption.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(ApplicationStatusEnum),
        StatusTimeStamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        StatusSince: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ResumeAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Details: Schema.optionalKey(
          awsXmlList(Schema.Array(ApplicationStatusDetail), "item"),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Cpu: Schema.optionalKey(CpuPerformanceFactorRequest),
        }).annotate({ identifier: "BaselinePerformanceFactorsRequest" }),
      ),
    ),
  );

export type BaselinePerformanceFactorsRequest =
  typeof BaselinePerformanceFactorsRequest.Type;

export const FleetSpotMaintenanceStrategies = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          CapacityRebalance: Schema.optionalKey(FleetSpotCapacityRebalance),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityRebalance: Schema.optionalKey(SpotCapacityRebalance),
      }).annotate({ identifier: "SpotMaintenanceStrategies" }),
      {
        CapacityRebalance: "capacityRebalance",
      },
    ),
  ),
);

export type SpotMaintenanceStrategies = typeof SpotMaintenanceStrategies.Type;

export const LoadBalancersConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClassicLoadBalancersConfig: Schema.optionalKey(
          ClassicLoadBalancersConfig,
        ),
        TargetGroupsConfig: Schema.optionalKey(TargetGroupsConfig),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AssociatePublicIpAddress: Schema.optionalKey(Schema.Boolean),
          DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
          Description: Schema.optionalKey(Schema.String),
          DeviceIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Groups: Schema.optionalKey(
            awsXmlList(Schema.Array(Schema.String), "SecurityGroupId"),
          ),
          Ipv6AddressCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Ipv6Addresses: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceIpv6Address), "item"),
          ),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          PrivateIpAddress: Schema.optionalKey(Schema.String),
          PrivateIpAddresses: Schema.optionalKey(
            awsXmlList(Schema.Array(PrivateIpAddressSpecification), "item"),
          ),
          SecondaryPrivateIpAddressCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          SubnetId: Schema.optionalKey(Schema.String),
          AssociateCarrierIpAddress: Schema.optionalKey(Schema.Boolean),
          InterfaceType: Schema.optionalKey(Schema.String),
          NetworkCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Ipv4Prefixes: Schema.optionalKey(
            awsXmlList(Schema.Array(Ipv4PrefixSpecificationRequest), "item"),
          ),
          Ipv4PrefixCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Ipv6Prefixes: Schema.optionalKey(
            awsXmlList(Schema.Array(Ipv6PrefixSpecificationRequest), "item"),
          ),
          Ipv6PrefixCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          PrimaryIpv6: Schema.optionalKey(Schema.Boolean),
          EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecificationRequest),
          ConnectionTrackingSpecification: Schema.optionalKey(
            ConnectionTrackingSpecificationRequest,
          ),
          EnaQueueCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
          DeliveryStatus: Schema.optionalKey(VerifiedAccessLogDeliveryStatus),
          BucketName: Schema.optionalKey(Schema.String),
          Prefix: Schema.optionalKey(Schema.String),
          BucketOwner: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
          DeliveryStatus: Schema.optionalKey(VerifiedAccessLogDeliveryStatus),
          LogGroup: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean),
          DeliveryStatus: Schema.optionalKey(VerifiedAccessLogDeliveryStatus),
          DeliveryStream: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Cpu: Schema.optionalKey(CpuPerformanceFactor),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AttachTime: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          AttachmentId: Schema.optionalKey(Schema.String),
          DeleteOnTermination: Schema.optionalKey(Schema.Boolean),
          DeviceIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          Status: Schema.optionalKey(AttachmentStatus),
          NetworkCardIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          EnaSrdSpecification: Schema.optionalKey(
            InstanceAttachmentEnaSrdSpecification,
          ),
          EnaQueueCount: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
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

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        PlatformDetails: Schema.optionalKey(Schema.String),
        UsageOperation: Schema.optionalKey(Schema.String),
        BlockDeviceMappings: Schema.optionalKey(
          awsXmlList(Schema.Array(BlockDeviceMapping), "item"),
        ),
        Description: Schema.optionalKey(Schema.String),
        EnaSupport: Schema.optionalKey(Schema.Boolean),
        Hypervisor: Schema.optionalKey(HypervisorType),
        ImageOwnerAlias: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
        RootDeviceName: Schema.optionalKey(Schema.String),
        RootDeviceType: Schema.optionalKey(DeviceType),
        SriovNetSupport: Schema.optionalKey(Schema.String),
        StateReason: Schema.optionalKey(StateReason),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VirtualizationType: Schema.optionalKey(VirtualizationType),
        BootMode: Schema.optionalKey(BootModeValues),
        TpmSupport: Schema.optionalKey(TpmSupportValues),
        DeprecationTime: Schema.optionalKey(Schema.String),
        ImdsSupport: Schema.optionalKey(ImdsSupportValues),
        SourceInstanceId: Schema.optionalKey(Schema.String),
        DeregistrationProtection: Schema.optionalKey(Schema.String),
        LastLaunchedTime: Schema.optionalKey(Schema.String),
        ImageAllowed: Schema.optionalKey(Schema.Boolean),
        SourceImageId: Schema.optionalKey(Schema.String),
        SourceImageRegion: Schema.optionalKey(Schema.String),
        FreeTierEligible: Schema.optionalKey(Schema.Boolean),
        PublicSsmParameterName: Schema.optionalKey(Schema.String),
        ImageWatermarks: Schema.optionalKey(
          awsXmlList(Schema.Array(ImageWatermark), "item"),
        ),
        ScanResults: Schema.optionalKey(ScanResults),
        InstanceTypeSpecification: Schema.optionalKey(
          InstanceTypeSpecification,
        ),
        ImageId: Schema.optionalKey(Schema.String),
        ImageLocation: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(ImageState),
        OwnerId: Schema.optionalKey(Schema.String),
        CreationDate: Schema.optionalKey(Schema.String),
        Public: Schema.optionalKey(Schema.Boolean),
        ProductCodes: Schema.optionalKey(
          awsXmlList(Schema.Array(ProductCode), "item"),
        ),
        Architecture: Schema.optionalKey(ArchitectureValues),
        ImageType: Schema.optionalKey(ImageTypeValues),
        KernelId: Schema.optionalKey(Schema.String),
        RamdiskId: Schema.optionalKey(Schema.String),
        Platform: Schema.optionalKey(PlatformValues),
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

export const ImportInstanceTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        InstanceId: Schema.optionalKey(Schema.String),
        Platform: Schema.optionalKey(PlatformValues),
        Volumes: Schema.optionalKey(
          awsXmlList(Schema.Array(ImportInstanceVolumeDetailItem), "item"),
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

export const RouteTable = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Associations: Schema.optionalKey(
          awsXmlList(Schema.Array(RouteTableAssociation), "item"),
        ),
        PropagatingVgws: Schema.optionalKey(
          awsXmlList(Schema.Array(PropagatingVgw), "item"),
        ),
        RouteTableId: Schema.optionalKey(Schema.String),
        Routes: Schema.optionalKey(awsXmlList(Schema.Array(Route), "item")),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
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

export const AccessScopePath = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Source: Schema.optionalKey(PathStatement),
        Destination: Schema.optionalKey(PathStatement),
        ThroughResources: Schema.optionalKey(
          awsXmlList(Schema.Array(ThroughResourcesStatement), "item"),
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

export const ReservedInstancesModification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          ClientToken: Schema.optionalKey(Schema.String),
          CreateDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          EffectiveDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
          ),
          ModificationResults: Schema.optionalKey(
            awsXmlList(
              Schema.Array(ReservedInstancesModificationResult),
              "item",
            ),
          ),
          ReservedInstancesIds: Schema.optionalKey(
            awsXmlList(Schema.Array(ReservedInstancesId), "item"),
          ),
          ReservedInstancesModificationId: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(Schema.String),
          StatusMessage: Schema.optionalKey(Schema.String),
          UpdateDate: Schema.optionalKey(
            Schema.String.annotate({ format: "date-time" }),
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

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        EnableLniAtDeviceIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MapCustomerOwnedIpOnLaunch: Schema.optionalKey(Schema.Boolean),
        CustomerOwnedIpv4Pool: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        AssignIpv6AddressOnCreation: Schema.optionalKey(Schema.Boolean),
        Ipv6CidrBlockAssociationSet: Schema.optionalKey(
          awsXmlList(Schema.Array(SubnetIpv6CidrBlockAssociation), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SubnetArn: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        EnableDns64: Schema.optionalKey(Schema.Boolean),
        Ipv6Native: Schema.optionalKey(Schema.Boolean),
        PrivateDnsNameOptionsOnLaunch: Schema.optionalKey(
          PrivateDnsNameOptionsOnLaunch,
        ),
        BlockPublicAccessStates: Schema.optionalKey(BlockPublicAccessStates),
        Type: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(SubnetState),
        VpcId: Schema.optionalKey(Schema.String),
        CidrBlock: Schema.optionalKey(Schema.String),
        AvailableIpAddressCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        DefaultForAz: Schema.optionalKey(Schema.Boolean),
        MapPublicIpOnLaunch: Schema.optionalKey(Schema.Boolean),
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

export const VpcEncryptionControl = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VpcId: Schema.optionalKey(Schema.String),
        VpcEncryptionControlId: Schema.optionalKey(Schema.String),
        Mode: Schema.optionalKey(VpcEncryptionControlMode),
        State: Schema.optionalKey(VpcEncryptionControlState),
        StateMessage: Schema.optionalKey(Schema.String),
        ResourceExclusions: Schema.optionalKey(VpcEncryptionControlExclusions),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Association: Schema.optionalKey(NetworkInterfaceAssociation),
        Attachment: Schema.optionalKey(NetworkInterfaceAttachment),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        ConnectionTrackingConfiguration: Schema.optionalKey(
          ConnectionTrackingConfiguration,
        ),
        Description: Schema.optionalKey(Schema.String),
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
        InterfaceType: Schema.optionalKey(NetworkInterfaceType),
        Ipv6Addresses: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkInterfaceIpv6Address), "item"),
        ),
        MacAddress: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        PrivateDnsName: Schema.optionalKey(Schema.String),
        PublicDnsName: Schema.optionalKey(Schema.String),
        PublicIpDnsNameOptions: Schema.optionalKey(PublicIpDnsNameOptions),
        PrivateIpAddress: Schema.optionalKey(Schema.String),
        PrivateIpAddresses: Schema.optionalKey(
          awsXmlList(Schema.Array(NetworkInterfacePrivateIpAddress), "item"),
        ),
        Ipv4Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(Ipv4PrefixSpecification), "item"),
        ),
        Ipv6Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(Ipv6PrefixSpecification), "item"),
        ),
        RequesterId: Schema.optionalKey(Schema.String),
        RequesterManaged: Schema.optionalKey(Schema.Boolean),
        SourceDestCheck: Schema.optionalKey(Schema.Boolean),
        Status: Schema.optionalKey(NetworkInterfaceStatus),
        SubnetId: Schema.optionalKey(Schema.String),
        TagSet: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VpcId: Schema.optionalKey(Schema.String),
        DenyAllIgwTraffic: Schema.optionalKey(Schema.Boolean),
        Ipv6Native: Schema.optionalKey(Schema.Boolean),
        Ipv6Address: Schema.optionalKey(Schema.String),
        Operator: Schema.optionalKey(OperatorResponse),
        AssociatedSubnets: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayId: Schema.optionalKey(Schema.String),
        TransitGatewayArn: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayState),
        OwnerId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Options: Schema.optionalKey(TransitGatewayOptions),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        TransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        TransitGatewayConnectPeerId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(TransitGatewayConnectPeerState),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ConnectPeerConfiguration: Schema.optionalKey(
          TransitGatewayConnectPeerConfiguration,
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ClientVpnEndpointId: Schema.optionalKey(Schema.String),
        Description: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(ClientVpnEndpointStatus),
        CreationTime: Schema.optionalKey(Schema.String),
        DeletionTime: Schema.optionalKey(Schema.String),
        DnsName: Schema.optionalKey(Schema.String),
        ClientCidrBlock: Schema.optionalKey(Schema.String),
        DnsServers: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SplitTunnel: Schema.optionalKey(Schema.Boolean),
        VpnProtocol: Schema.optionalKey(VpnProtocol),
        TransportProtocol: Schema.optionalKey(TransportProtocol),
        VpnPort: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
        AssociatedTargetNetworks: Schema.optionalKey(
          awsXmlList(Schema.Array(AssociatedTargetNetwork), "item"),
        ),
        ServerCertificateArn: Schema.optionalKey(Schema.String),
        AuthenticationOptions: Schema.optionalKey(
          awsXmlList(Schema.Array(ClientVpnAuthentication), "item"),
        ),
        ConnectionLogOptions: Schema.optionalKey(ConnectionLogResponseOptions),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        SecurityGroupIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        VpcId: Schema.optionalKey(Schema.String),
        SelfServicePortalUrl: Schema.optionalKey(Schema.String),
        ClientConnectOptions: Schema.optionalKey(ClientConnectResponseOptions),
        SessionTimeoutHours: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ClientLoginBannerOptions: Schema.optionalKey(
          ClientLoginBannerResponseOptions,
        ),
        ClientRouteEnforcementOptions: Schema.optionalKey(
          ClientRouteEnforcementResponseOptions,
        ),
        DisconnectOnSessionTimeout: Schema.optionalKey(Schema.Boolean),
        EndpointIpAddressType: Schema.optionalKey(EndpointIpAddressType),
        TrafficIpAddressType: Schema.optionalKey(TrafficIpAddressType),
        TransitGatewayConfiguration: Schema.optionalKey(
          TransitGatewayConfigurationDescribeEndpointStructure,
        ),
        DevicePostureOptions: Schema.optionalKey(DevicePostureResponseOptions),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        Operator: Schema.optionalKey(OperatorResponse),
        Events: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceStatusEvent), "item"),
        ),
        InstanceId: Schema.optionalKey(Schema.String),
        InstanceState: Schema.optionalKey(InstanceState),
        InstanceStatus: Schema.optionalKey(InstanceStatusSummary),
        SystemStatus: Schema.optionalKey(InstanceStatusSummary),
        AttachedEbsStatus: Schema.optionalKey(EbsStatusSummary),
        ApplicationStatus: Schema.optionalKey(ApplicationStatusSummary),
        PerformanceStatus: Schema.optionalKey(PerformanceStatusSummary),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceType: Schema.optionalKey(InstanceType),
        CurrentGeneration: Schema.optionalKey(Schema.Boolean),
        FreeTierEligible: Schema.optionalKey(Schema.Boolean),
        SupportedUsageClasses: Schema.optionalKey(
          awsXmlList(Schema.Array(UsageClassType), "item"),
        ),
        SupportedRootDeviceTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(RootDeviceType), "item"),
        ),
        SupportedVirtualizationTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(VirtualizationType), "item"),
        ),
        BareMetal: Schema.optionalKey(Schema.Boolean),
        Hypervisor: Schema.optionalKey(InstanceTypeHypervisor),
        ProcessorInfo: Schema.optionalKey(ProcessorInfo),
        VCpuInfo: Schema.optionalKey(VCpuInfo),
        MemoryInfo: Schema.optionalKey(MemoryInfo),
        InstanceStorageSupported: Schema.optionalKey(Schema.Boolean),
        InstanceStorageInfo: Schema.optionalKey(InstanceStorageInfo),
        EbsInfo: Schema.optionalKey(EbsInfo),
        NetworkInfo: Schema.optionalKey(NetworkInfo),
        GpuInfo: Schema.optionalKey(GpuInfo),
        FpgaInfo: Schema.optionalKey(FpgaInfo),
        PlacementGroupInfo: Schema.optionalKey(PlacementGroupInfo),
        InferenceAcceleratorInfo: Schema.optionalKey(InferenceAcceleratorInfo),
        HibernationSupported: Schema.optionalKey(Schema.Boolean),
        BurstablePerformanceSupported: Schema.optionalKey(Schema.Boolean),
        DedicatedHostsSupported: Schema.optionalKey(Schema.Boolean),
        AutoRecoverySupported: Schema.optionalKey(Schema.Boolean),
        SupportedBootModes: Schema.optionalKey(
          awsXmlList(Schema.Array(BootModeType), "item"),
        ),
        NitroEnclavesSupport: Schema.optionalKey(NitroEnclavesSupport),
        NitroTpmSupport: Schema.optionalKey(NitroTpmSupport),
        NitroTpmInfo: Schema.optionalKey(NitroTpmInfo),
        MediaAcceleratorInfo: Schema.optionalKey(MediaAcceleratorInfo),
        NeuronInfo: Schema.optionalKey(NeuronInfo),
        PhcSupport: Schema.optionalKey(PhcSupport),
        RebootMigrationSupport: Schema.optionalKey(RebootMigrationSupport),
        SupportedInRegion: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        SequenceNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        AclRule: Schema.optionalKey(AnalysisAclRule),
        AttachedTo: Schema.optionalKey(AnalysisComponent),
        Component: Schema.optionalKey(AnalysisComponent),
        DestinationVpc: Schema.optionalKey(AnalysisComponent),
        OutboundHeader: Schema.optionalKey(AnalysisPacketHeader),
        InboundHeader: Schema.optionalKey(AnalysisPacketHeader),
        RouteTableRoute: Schema.optionalKey(AnalysisRouteTableRoute),
        SecurityGroupRule: Schema.optionalKey(AnalysisSecurityGroupRule),
        SourceVpc: Schema.optionalKey(AnalysisComponent),
        Subnet: Schema.optionalKey(AnalysisComponent),
        Vpc: Schema.optionalKey(AnalysisComponent),
        AdditionalDetails: Schema.optionalKey(
          awsXmlList(Schema.Array(AdditionalDetail), "item"),
        ),
        TransitGateway: Schema.optionalKey(AnalysisComponent),
        TransitGatewayRouteTableRoute: Schema.optionalKey(
          TransitGatewayRouteTableRoute,
        ),
        TransitGatewayPolicyTableEntry: Schema.optionalKey(
          AnalysisTransitGatewayPolicyTableEntry,
        ),
        Explanations: Schema.optionalKey(
          awsXmlList(Schema.Array(Explanation), "item"),
        ),
        ElasticLoadBalancerListener: Schema.optionalKey(AnalysisComponent),
        FirewallStatelessRule: Schema.optionalKey(FirewallStatelessRule),
        FirewallStatefulRule: Schema.optionalKey(FirewallStatefulRule),
        ServiceName: Schema.optionalKey(Schema.String),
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

export const VolumeStatusItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Actions: Schema.optionalKey(
          awsXmlList(Schema.Array(VolumeStatusAction), "item"),
        ),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        OutpostArn: Schema.optionalKey(Schema.String),
        Events: Schema.optionalKey(
          awsXmlList(Schema.Array(VolumeStatusEvent), "item"),
        ),
        VolumeId: Schema.optionalKey(Schema.String),
        VolumeStatus: Schema.optionalKey(VolumeStatusInfo),
        AttachmentStatuses: Schema.optionalKey(
          awsXmlList(Schema.Array(VolumeStatusAttachmentStatus), "item"),
        ),
        InitializationStatusDetails: Schema.optionalKey(
          InitializationStatusDetails,
        ),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        Operator: Schema.optionalKey(OperatorResponse),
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
      },
    ),
  ),
);

export type VolumeStatusItem = typeof VolumeStatusItem.Type;

export const VpnConnectionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        EnableAcceleration: Schema.optionalKey(Schema.Boolean),
        StaticRoutesOnly: Schema.optionalKey(Schema.Boolean),
        LocalIpv4NetworkCidr: Schema.optionalKey(Schema.String),
        RemoteIpv4NetworkCidr: Schema.optionalKey(Schema.String),
        LocalIpv6NetworkCidr: Schema.optionalKey(Schema.String),
        RemoteIpv6NetworkCidr: Schema.optionalKey(Schema.String),
        OutsideIpAddressType: Schema.optionalKey(Schema.String),
        TransportTransitGatewayAttachmentId: Schema.optionalKey(Schema.String),
        TunnelInsideIpVersion: Schema.optionalKey(TunnelInsideIpVersion),
        TunnelOptions: Schema.optionalKey(
          awsXmlList(Schema.Array(TunnelOption), "item"),
        ),
        TunnelBandwidth: Schema.optionalKey(VpnTunnelBandwidth),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        ApplicationStatus: Schema.optionalKey(ApplicationStatus),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VCpuCount: VCpuCountRangeRequest,
          MemoryMiB: MemoryMiBRequest,
          CpuManufacturers: Schema.optionalKey(
            awsXmlList(Schema.Array(CpuManufacturer), "item"),
          ),
          MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpuRequest),
          ExcludedInstanceTypes: Schema.optionalKey(
            awsXmlList(
              Schema.Array(
                Schema.String.check(
                  Schema.isMinLength(1),
                  Schema.isMaxCodePoints(30),
                  schemaPattern_6,
                ),
              ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
              "item",
            ),
          ),
          InstanceGenerations: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceGeneration), "item"),
          ),
          SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          BareMetal: Schema.optionalKey(BareMetal),
          BurstablePerformance: Schema.optionalKey(BurstablePerformance),
          RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
          NetworkInterfaceCount: Schema.optionalKey(
            NetworkInterfaceCountRequest,
          ),
          LocalStorage: Schema.optionalKey(LocalStorage),
          LocalStorageTypes: Schema.optionalKey(
            awsXmlList(Schema.Array(LocalStorageType), "item"),
          ),
          TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGBRequest),
          BaselineEbsBandwidthMbps: Schema.optionalKey(
            BaselineEbsBandwidthMbpsRequest,
          ),
          AcceleratorTypes: Schema.optionalKey(
            awsXmlList(Schema.Array(AcceleratorType), "item"),
          ),
          AcceleratorCount: Schema.optionalKey(AcceleratorCountRequest),
          AcceleratorManufacturers: Schema.optionalKey(
            awsXmlList(Schema.Array(AcceleratorManufacturer), "item"),
          ),
          AcceleratorNames: Schema.optionalKey(
            awsXmlList(Schema.Array(AcceleratorName), "item"),
          ),
          AcceleratorTotalMemoryMiB: Schema.optionalKey(
            AcceleratorTotalMemoryMiBRequest,
          ),
          NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbpsRequest),
          AllowedInstanceTypes: Schema.optionalKey(
            awsXmlList(
              Schema.Array(
                Schema.String.check(
                  Schema.isMinLength(1),
                  Schema.isMaxCodePoints(30),
                  schemaPattern_6,
                ),
              ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
              "item",
            ),
          ),
          MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
            Schema.Number.check(Schema.isFinite()),
          ),
          BaselinePerformanceFactors: Schema.optionalKey(
            BaselinePerformanceFactorsRequest,
          ),
          RequireEncryptionInTransit: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationStrategy: Schema.optionalKey(SpotAllocationStrategy),
        MaintenanceStrategies: Schema.optionalKey(
          FleetSpotMaintenanceStrategies,
        ),
        InstanceInterruptionBehavior: Schema.optionalKey(
          SpotInstanceInterruptionBehavior,
        ),
        InstancePoolsToUseCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        SingleInstanceType: Schema.optionalKey(Schema.Boolean),
        SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
        MinTargetCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        MaxTotalPrice: Schema.optionalKey(Schema.String),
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

export const LaunchSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        UserData: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        AddressingType: Schema.optionalKey(Schema.String),
        BlockDeviceMappings: Schema.optionalKey(
          awsXmlList(Schema.Array(BlockDeviceMapping), "item"),
        ),
        EbsOptimized: Schema.optionalKey(Schema.Boolean),
        IamInstanceProfile: Schema.optionalKey(IamInstanceProfileSpecification),
        ImageId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(InstanceType),
        KernelId: Schema.optionalKey(Schema.String),
        KeyName: Schema.optionalKey(Schema.String),
        NetworkInterfaces: Schema.optionalKey(
          awsXmlList(
            Schema.Array(InstanceNetworkInterfaceSpecification),
            "item",
          ),
        ),
        Placement: Schema.optionalKey(SpotPlacement),
        RamdiskId: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        SecurityGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
        Monitoring: Schema.optionalKey(RunInstancesMonitoringEnabled),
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

export const VerifiedAccessLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        S3: Schema.optionalKey(VerifiedAccessLogS3Destination),
        CloudWatchLogs: Schema.optionalKey(
          VerifiedAccessLogCloudWatchLogsDestination,
        ),
        KinesisDataFirehose: Schema.optionalKey(
          VerifiedAccessLogKinesisDataFirehoseDestination,
        ),
        LogVersion: Schema.optionalKey(Schema.String),
        IncludeTrustContext: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        VCpuCount: Schema.optionalKey(VCpuCountRange),
        MemoryMiB: Schema.optionalKey(MemoryMiB),
        CpuManufacturers: Schema.optionalKey(
          awsXmlList(Schema.Array(CpuManufacturer), "item"),
        ),
        MemoryGiBPerVCpu: Schema.optionalKey(MemoryGiBPerVCpu),
        ExcludedInstanceTypes: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(30),
                schemaPattern_6,
              ),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
            "item",
          ),
        ),
        InstanceGenerations: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceGeneration), "item"),
        ),
        SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        BareMetal: Schema.optionalKey(BareMetal),
        BurstablePerformance: Schema.optionalKey(BurstablePerformance),
        RequireHibernateSupport: Schema.optionalKey(Schema.Boolean),
        NetworkInterfaceCount: Schema.optionalKey(NetworkInterfaceCount),
        LocalStorage: Schema.optionalKey(LocalStorage),
        LocalStorageTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(LocalStorageType), "item"),
        ),
        TotalLocalStorageGB: Schema.optionalKey(TotalLocalStorageGB),
        BaselineEbsBandwidthMbps: Schema.optionalKey(BaselineEbsBandwidthMbps),
        AcceleratorTypes: Schema.optionalKey(
          awsXmlList(Schema.Array(AcceleratorType), "item"),
        ),
        AcceleratorCount: Schema.optionalKey(AcceleratorCount),
        AcceleratorManufacturers: Schema.optionalKey(
          awsXmlList(Schema.Array(AcceleratorManufacturer), "item"),
        ),
        AcceleratorNames: Schema.optionalKey(
          awsXmlList(Schema.Array(AcceleratorName), "item"),
        ),
        AcceleratorTotalMemoryMiB: Schema.optionalKey(
          AcceleratorTotalMemoryMiB,
        ),
        NetworkBandwidthGbps: Schema.optionalKey(NetworkBandwidthGbps),
        AllowedInstanceTypes: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(30),
                schemaPattern_6,
              ),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
            "item",
          ),
        ),
        MaxSpotPriceAsPercentageOfOptimalOnDemandPrice: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        BaselinePerformanceFactors: Schema.optionalKey(
          BaselinePerformanceFactors,
        ),
        RequireEncryptionInTransit: Schema.optionalKey(Schema.Boolean),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Association: Schema.optionalKey(InstanceNetworkInterfaceAssociation),
        Attachment: Schema.optionalKey(InstanceNetworkInterfaceAttachment),
        Description: Schema.optionalKey(Schema.String),
        Groups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
        Ipv6Addresses: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceIpv6Address), "item"),
        ),
        MacAddress: Schema.optionalKey(Schema.String),
        NetworkInterfaceId: Schema.optionalKey(Schema.String),
        OwnerId: Schema.optionalKey(Schema.String),
        PrivateDnsName: Schema.optionalKey(Schema.String),
        PrivateIpAddress: Schema.optionalKey(Schema.String),
        PrivateIpAddresses: Schema.optionalKey(
          awsXmlList(Schema.Array(InstancePrivateIpAddress), "item"),
        ),
        SourceDestCheck: Schema.optionalKey(Schema.Boolean),
        Status: Schema.optionalKey(NetworkInterfaceStatus),
        SubnetId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        InterfaceType: Schema.optionalKey(Schema.String),
        Ipv4Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceIpv4Prefix), "item"),
        ),
        Ipv6Prefixes: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceIpv6Prefix), "item"),
        ),
        ConnectionTrackingConfiguration: Schema.optionalKey(
          ConnectionTrackingSpecificationResponse,
        ),
        Operator: Schema.optionalKey(OperatorResponse),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ConversionTaskId: Schema.optionalKey(Schema.String),
        ExpirationTime: Schema.optionalKey(Schema.String),
        ImportInstance: Schema.optionalKey(ImportInstanceTaskDetails),
        ImportVolume: Schema.optionalKey(ImportVolumeTaskDetails),
        State: Schema.optionalKey(ConversionTaskState),
        StatusMessage: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          NetworkInsightsAccessScopeId: Schema.optionalKey(Schema.String),
          MatchPaths: Schema.optionalKey(
            awsXmlList(Schema.Array(AccessScopePath), "item"),
          ),
          ExcludePaths: Schema.optionalKey(
            awsXmlList(Schema.Array(AccessScopePath), "item"),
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

export const Vpc = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(Schema.String),
        InstanceTenancy: Schema.optionalKey(Tenancy),
        Ipv6CidrBlockAssociationSet: Schema.optionalKey(
          awsXmlList(Schema.Array(VpcIpv6CidrBlockAssociation), "item"),
        ),
        CidrBlockAssociationSet: Schema.optionalKey(
          awsXmlList(Schema.Array(VpcCidrBlockAssociation), "item"),
        ),
        IsDefault: Schema.optionalKey(Schema.Boolean),
        EncryptionControl: Schema.optionalKey(VpcEncryptionControl),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        BlockPublicAccessStates: Schema.optionalKey(BlockPublicAccessStates),
        VpcId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(VpcState),
        CidrBlock: Schema.optionalKey(Schema.String),
        DhcpOptionsId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkInsightsAnalysisId: Schema.optionalKey(Schema.String),
        NetworkInsightsAnalysisArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(1283),
          ),
        ),
        NetworkInsightsPathId: Schema.optionalKey(Schema.String),
        AdditionalAccounts: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        FilterInArns: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(1283),
              ),
            ),
            "item",
          ),
        ),
        FilterOutArns: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(1283),
              ),
            ),
            "item",
          ),
        ),
        StartDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Status: Schema.optionalKey(AnalysisStatus),
        StatusMessage: Schema.optionalKey(Schema.String),
        WarningMessage: Schema.optionalKey(Schema.String),
        NetworkPathFound: Schema.optionalKey(Schema.Boolean),
        ForwardPathComponents: Schema.optionalKey(
          awsXmlList(Schema.Array(PathComponent), "item"),
        ),
        ReturnPathComponents: Schema.optionalKey(
          awsXmlList(Schema.Array(PathComponent), "item"),
        ),
        Explanations: Schema.optionalKey(
          awsXmlList(Schema.Array(Explanation), "item"),
        ),
        AlternatePathHints: Schema.optionalKey(
          awsXmlList(Schema.Array(AlternatePathHint), "item"),
        ),
        SuggestedAccounts: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        NetworkInsightsAccessScopeAnalysisId: Schema.optionalKey(Schema.String),
        NetworkInsightsAccessScopeId: Schema.optionalKey(Schema.String),
        FindingId: Schema.optionalKey(Schema.String),
        FindingComponents: Schema.optionalKey(
          awsXmlList(Schema.Array(PathComponent), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Category: Schema.optionalKey(Schema.String),
        TransitGatewayId: Schema.optionalKey(Schema.String),
        VpnConcentratorId: Schema.optionalKey(Schema.String),
        CoreNetworkArn: Schema.optionalKey(Schema.String),
        CoreNetworkAttachmentArn: Schema.optionalKey(Schema.String),
        GatewayAssociationState: Schema.optionalKey(GatewayAssociationState),
        Options: Schema.optionalKey(VpnConnectionOptions),
        Routes: Schema.optionalKey(
          awsXmlList(Schema.Array(VpnStaticRoute), "item"),
        ),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VgwTelemetry: Schema.optionalKey(
          awsXmlList(Schema.Array(VgwTelemetry), "item"),
        ),
        PreSharedKeyArn: Schema.optionalKey(Schema.String),
        VpnConnectionId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(VpnState),
        CustomerGatewayConfiguration: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        Type: Schema.optionalKey(GatewayType),
        CustomerGatewayId: Schema.optionalKey(Schema.String),
        VpnGatewayId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          Instances: Schema.optionalKey(
            awsXmlList(Schema.Array(InstanceApplicationStatus), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        CapacityReservationFleetId: Schema.optionalKey(Schema.String),
        CapacityReservationFleetArn: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(CapacityReservationFleetState),
        TotalTargetCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        TotalFulfilledCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Tenancy: Schema.optionalKey(FleetCapacityReservationTenancy),
        EndDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        InstanceMatchCriteria: Schema.optionalKey(FleetInstanceMatchCriteria),
        AllocationStrategy: Schema.optionalKey(Schema.String),
        InstanceTypeSpecifications: Schema.optionalKey(
          awsXmlList(Schema.Array(FleetCapacityReservation), "item"),
        ),
        InstanceRequirements: Schema.optionalKey(InstanceRequirementsRequest),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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

export const SpotInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ActualBlockHourlyPrice: Schema.optionalKey(Schema.String),
        AvailabilityZoneGroup: Schema.optionalKey(Schema.String),
        BlockDurationMinutes: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Fault: Schema.optionalKey(SpotInstanceStateFault),
        InstanceId: Schema.optionalKey(Schema.String),
        LaunchGroup: Schema.optionalKey(Schema.String),
        LaunchSpecification: Schema.optionalKey(LaunchSpecification),
        LaunchedAvailabilityZone: Schema.optionalKey(Schema.String),
        LaunchedAvailabilityZoneId: Schema.optionalKey(Schema.String),
        ProductDescription: Schema.optionalKey(RIProductDescription),
        SpotInstanceRequestId: Schema.optionalKey(Schema.String),
        SpotPrice: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(SpotInstanceState),
        Status: Schema.optionalKey(SpotInstanceStatus),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        Type: Schema.optionalKey(SpotInstanceType),
        ValidFrom: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ValidUntil: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        InstanceInterruptionBehavior: Schema.optionalKey(
          InstanceInterruptionBehavior,
        ),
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

export const VerifiedAccessInstanceLoggingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          VerifiedAccessInstanceId: Schema.optionalKey(Schema.String),
          AccessLogs: Schema.optionalKey(VerifiedAccessLogs),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        KernelId: Schema.optionalKey(Schema.String),
        EbsOptimized: Schema.optionalKey(Schema.Boolean),
        IamInstanceProfile: Schema.optionalKey(
          LaunchTemplateIamInstanceProfileSpecification,
        ),
        BlockDeviceMappings: Schema.optionalKey(
          awsXmlList(Schema.Array(LaunchTemplateBlockDeviceMapping), "item"),
        ),
        NetworkInterfaces: Schema.optionalKey(
          awsXmlList(
            Schema.Array(LaunchTemplateInstanceNetworkInterfaceSpecification),
            "item",
          ),
        ),
        ImageId: Schema.optionalKey(Schema.String),
        InstanceType: Schema.optionalKey(InstanceType),
        KeyName: Schema.optionalKey(Schema.String),
        Monitoring: Schema.optionalKey(LaunchTemplatesMonitoring),
        Placement: Schema.optionalKey(LaunchTemplatePlacement),
        RamDiskId: Schema.optionalKey(Schema.String),
        DisableApiTermination: Schema.optionalKey(Schema.Boolean),
        InstanceInitiatedShutdownBehavior: Schema.optionalKey(ShutdownBehavior),
        UserData: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        TagSpecifications: Schema.optionalKey(
          awsXmlList(Schema.Array(LaunchTemplateTagSpecification), "item"),
        ),
        ElasticGpuSpecifications: Schema.optionalKey(
          awsXmlList(Schema.Array(ElasticGpuSpecificationResponse), "item"),
        ),
        ElasticInferenceAccelerators: Schema.optionalKey(
          awsXmlList(
            Schema.Array(LaunchTemplateElasticInferenceAcceleratorResponse),
            "item",
          ),
        ),
        SecurityGroupIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        SecurityGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        InstanceMarketOptions: Schema.optionalKey(
          LaunchTemplateInstanceMarketOptions,
        ),
        CreditSpecification: Schema.optionalKey(CreditSpecification),
        CpuOptions: Schema.optionalKey(LaunchTemplateCpuOptions),
        CapacityReservationSpecification: Schema.optionalKey(
          LaunchTemplateCapacityReservationSpecificationResponse,
        ),
        LicenseSpecifications: Schema.optionalKey(
          awsXmlList(Schema.Array(LaunchTemplateLicenseConfiguration), "item"),
        ),
        HibernationOptions: Schema.optionalKey(
          LaunchTemplateHibernationOptions,
        ),
        MetadataOptions: Schema.optionalKey(
          LaunchTemplateInstanceMetadataOptions,
        ),
        EnclaveOptions: Schema.optionalKey(LaunchTemplateEnclaveOptions),
        InstanceRequirements: Schema.optionalKey(InstanceRequirements),
        PrivateDnsNameOptions: Schema.optionalKey(
          LaunchTemplatePrivateDnsNameOptions,
        ),
        MaintenanceOptions: Schema.optionalKey(
          LaunchTemplateInstanceMaintenanceOptions,
        ),
        DisableApiStop: Schema.optionalKey(Schema.Boolean),
        Operator: Schema.optionalKey(OperatorResponse),
        NetworkPerformanceOptions: Schema.optionalKey(
          LaunchTemplateNetworkPerformanceOptions,
        ),
        SecondaryInterfaces: Schema.optionalKey(
          awsXmlList(
            Schema.Array(LaunchTemplateInstanceSecondaryInterfaceSpecification),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          InstanceType: Schema.optionalKey(InstanceType),
          MaxPrice: Schema.optionalKey(Schema.String),
          SubnetId: Schema.optionalKey(Schema.String),
          AvailabilityZone: Schema.optionalKey(Schema.String),
          WeightedCapacity: Schema.optionalKey(
            Schema.Number.annotate({ format: "double" }).check(
              Schema.isFinite(),
            ),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.annotate({ format: "double" }).check(
              Schema.isFinite(),
            ),
          ),
          Placement: Schema.optionalKey(PlacementResponse),
          InstanceRequirements: Schema.optionalKey(InstanceRequirements),
          ImageId: Schema.optionalKey(Schema.String),
          BlockDeviceMappings: Schema.optionalKey(
            awsXmlList(Schema.Array(BlockDeviceMappingResponse), "item"),
          ),
          AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          AddressingType: Schema.optionalKey(Schema.String),
          BlockDeviceMappings: Schema.optionalKey(
            awsXmlList(Schema.Array(BlockDeviceMapping), "item"),
          ),
          EbsOptimized: Schema.optionalKey(Schema.Boolean),
          IamInstanceProfile: Schema.optionalKey(
            IamInstanceProfileSpecification,
          ),
          ImageId: Schema.optionalKey(Schema.String),
          InstanceType: Schema.optionalKey(InstanceType),
          KernelId: Schema.optionalKey(Schema.String),
          KeyName: Schema.optionalKey(Schema.String),
          Monitoring: Schema.optionalKey(SpotFleetMonitoring),
          NetworkInterfaces: Schema.optionalKey(
            awsXmlList(
              Schema.Array(InstanceNetworkInterfaceSpecification),
              "item",
            ),
          ),
          Placement: Schema.optionalKey(SpotPlacement),
          RamdiskId: Schema.optionalKey(Schema.String),
          SpotPrice: Schema.optionalKey(Schema.String),
          SubnetId: Schema.optionalKey(Schema.String),
          UserData: Schema.optionalKey(
            Schema.String.annotate({ format: "password" }),
          ),
          WeightedCapacity: Schema.optionalKey(
            Schema.Number.annotate({ format: "double" }).check(
              Schema.isFinite(),
            ),
          ),
          TagSpecifications: Schema.optionalKey(
            awsXmlList(Schema.Array(SpotFleetTagSpecification), "item"),
          ),
          InstanceRequirements: Schema.optionalKey(InstanceRequirements),
          SecurityGroups: Schema.optionalKey(
            awsXmlList(Schema.Array(GroupIdentifier), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        InstanceType: Schema.optionalKey(InstanceType),
        SpotPrice: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        WeightedCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        Priority: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        InstanceRequirements: Schema.optionalKey(InstanceRequirements),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        Architecture: Schema.optionalKey(ArchitectureValues),
        BlockDeviceMappings: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceBlockDeviceMapping), "item"),
        ),
        ClientToken: Schema.optionalKey(Schema.String),
        EbsOptimized: Schema.optionalKey(Schema.Boolean),
        EnaSupport: Schema.optionalKey(Schema.Boolean),
        Hypervisor: Schema.optionalKey(HypervisorType),
        IamInstanceProfile: Schema.optionalKey(IamInstanceProfile),
        InstanceLifecycle: Schema.optionalKey(InstanceLifecycleType),
        ElasticGpuAssociations: Schema.optionalKey(
          awsXmlList(Schema.Array(ElasticGpuAssociation), "item"),
        ),
        ElasticInferenceAcceleratorAssociations: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ElasticInferenceAcceleratorAssociation),
            "item",
          ),
        ),
        NetworkInterfaces: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceNetworkInterface), "item"),
        ),
        OutpostArn: Schema.optionalKey(Schema.String),
        RootDeviceName: Schema.optionalKey(Schema.String),
        RootDeviceType: Schema.optionalKey(DeviceType),
        SecurityGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupIdentifier), "item"),
        ),
        SourceDestCheck: Schema.optionalKey(Schema.Boolean),
        SpotInstanceRequestId: Schema.optionalKey(Schema.String),
        SriovNetSupport: Schema.optionalKey(Schema.String),
        StateReason: Schema.optionalKey(StateReason),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        VirtualizationType: Schema.optionalKey(VirtualizationType),
        CpuOptions: Schema.optionalKey(CpuOptions),
        CapacityBlockId: Schema.optionalKey(Schema.String),
        CapacityReservationId: Schema.optionalKey(Schema.String),
        CapacityReservationSpecification: Schema.optionalKey(
          CapacityReservationSpecificationResponse,
        ),
        HibernationOptions: Schema.optionalKey(HibernationOptions),
        Licenses: Schema.optionalKey(
          awsXmlList(Schema.Array(LicenseConfiguration), "item"),
        ),
        MetadataOptions: Schema.optionalKey(InstanceMetadataOptionsResponse),
        EnclaveOptions: Schema.optionalKey(EnclaveOptions),
        BootMode: Schema.optionalKey(BootModeValues),
        PlatformDetails: Schema.optionalKey(Schema.String),
        UsageOperation: Schema.optionalKey(Schema.String),
        UsageOperationUpdateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        PrivateDnsNameOptions: Schema.optionalKey(
          PrivateDnsNameOptionsResponse,
        ),
        Ipv6Address: Schema.optionalKey(Schema.String),
        TpmSupport: Schema.optionalKey(Schema.String),
        MaintenanceOptions: Schema.optionalKey(InstanceMaintenanceOptions),
        CurrentInstanceBootMode: Schema.optionalKey(InstanceBootModeValues),
        NetworkPerformanceOptions: Schema.optionalKey(
          InstanceNetworkPerformanceOptions,
        ),
        Operator: Schema.optionalKey(OperatorResponse),
        SecondaryInterfaces: Schema.optionalKey(
          awsXmlList(Schema.Array(InstanceSecondaryInterface), "item"),
        ),
        InstanceId: Schema.optionalKey(Schema.String),
        ImageId: Schema.optionalKey(Schema.String),
        State: Schema.optionalKey(InstanceState),
        PrivateDnsName: Schema.optionalKey(Schema.String),
        PublicDnsName: Schema.optionalKey(Schema.String),
        StateTransitionReason: Schema.optionalKey(Schema.String),
        KeyName: Schema.optionalKey(Schema.String),
        AmiLaunchIndex: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ProductCodes: Schema.optionalKey(
          awsXmlList(Schema.Array(ProductCode), "item"),
        ),
        InstanceType: Schema.optionalKey(InstanceType),
        LaunchTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Placement: Schema.optionalKey(Placement),
        KernelId: Schema.optionalKey(Schema.String),
        RamdiskId: Schema.optionalKey(Schema.String),
        Platform: Schema.optionalKey(PlatformValues),
        Monitoring: Schema.optionalKey(Monitoring),
        SubnetId: Schema.optionalKey(Schema.String),
        VpcId: Schema.optionalKey(Schema.String),
        PrivateIpAddress: Schema.optionalKey(Schema.String),
        PublicIpAddress: Schema.optionalKey(Schema.String),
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

export const LaunchTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateId: Schema.optionalKey(Schema.String),
        LaunchTemplateName: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(3),
            Schema.isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
        VersionNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        VersionDescription: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(255),
          ),
        ),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        CreatedBy: Schema.optionalKey(Schema.String),
        DefaultVersion: Schema.optionalKey(Schema.Boolean),
        LaunchTemplateData: Schema.optionalKey(ResponseLaunchTemplateData),
        Operator: Schema.optionalKey(OperatorResponse),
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
    Schema.revealCodec(
      awsXmlStruct(
        Schema.Struct({
          LaunchTemplateSpecification: Schema.optionalKey(
            FleetLaunchTemplateSpecification,
          ),
          Overrides: Schema.optionalKey(FleetLaunchTemplateOverrides),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateSpecification: Schema.optionalKey(
          FleetLaunchTemplateSpecification,
        ),
        Overrides: Schema.optionalKey(
          awsXmlList(Schema.Array(FleetLaunchTemplateOverrides), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateSpecification: Schema.optionalKey(
          FleetLaunchTemplateSpecification,
        ),
        Overrides: Schema.optionalKey(
          awsXmlList(Schema.Array(LaunchTemplateOverrides), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateAndOverrides: Schema.optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: Schema.optionalKey(InstanceLifecycle),
        ErrorCode: Schema.optionalKey(Schema.String),
        ErrorMessage: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateAndOverrides: Schema.optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: Schema.optionalKey(InstanceLifecycle),
        InstanceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        InstanceType: Schema.optionalKey(InstanceType),
        Platform: Schema.optionalKey(PlatformValues),
        AvailabilityZoneId: Schema.optionalKey(Schema.String),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        SubnetId: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateAndOverrides: Schema.optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: Schema.optionalKey(InstanceLifecycle),
        ErrorCode: Schema.optionalKey(Schema.String),
        ErrorMessage: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        LaunchTemplateAndOverrides: Schema.optionalKey(
          LaunchTemplateAndOverridesResponse,
        ),
        Lifecycle: Schema.optionalKey(InstanceLifecycle),
        InstanceIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "item"),
        ),
        InstanceType: Schema.optionalKey(InstanceType),
        Platform: Schema.optionalKey(PlatformValues),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        AllocationStrategy: Schema.optionalKey(AllocationStrategy),
        OnDemandAllocationStrategy: Schema.optionalKey(
          OnDemandAllocationStrategy,
        ),
        SpotMaintenanceStrategies: Schema.optionalKey(
          SpotMaintenanceStrategies,
        ),
        ClientToken: Schema.optionalKey(Schema.String),
        ExcessCapacityTerminationPolicy: Schema.optionalKey(
          ExcessCapacityTerminationPolicy,
        ),
        FulfilledCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        OnDemandFulfilledCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        IamFleetRole: Schema.String,
        LaunchSpecifications: Schema.optionalKey(
          awsXmlList(Schema.Array(SpotFleetLaunchSpecification), "item"),
        ),
        LaunchTemplateConfigs: Schema.optionalKey(
          awsXmlList(Schema.Array(LaunchTemplateConfig), "item"),
        ),
        SpotPrice: Schema.optionalKey(Schema.String),
        TargetCapacity: Schema.Number.check(Schema.isFinite()),
        OnDemandTargetCapacity: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        OnDemandMaxTotalPrice: Schema.optionalKey(Schema.String),
        SpotMaxTotalPrice: Schema.optionalKey(Schema.String),
        TerminateInstancesWithExpiration: Schema.optionalKey(Schema.Boolean),
        Type: Schema.optionalKey(FleetType),
        ValidFrom: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ValidUntil: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ReplaceUnhealthyInstances: Schema.optionalKey(Schema.Boolean),
        InstanceInterruptionBehavior: Schema.optionalKey(
          InstanceInterruptionBehavior,
        ),
        LoadBalancersConfig: Schema.optionalKey(LoadBalancersConfig),
        InstancePoolsToUseCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        Context: Schema.optionalKey(Schema.String),
        TargetCapacityUnitType: Schema.optionalKey(TargetCapacityUnitType),
        TagSpecifications: Schema.optionalKey(
          awsXmlList(Schema.Array(TagSpecification), "item"),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ActivityStatus: Schema.optionalKey(FleetActivityStatus),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        FleetId: Schema.optionalKey(Schema.String),
        FleetState: Schema.optionalKey(FleetStateCode),
        ClientToken: Schema.optionalKey(Schema.String),
        ExcessCapacityTerminationPolicy: Schema.optionalKey(
          FleetExcessCapacityTerminationPolicy,
        ),
        FulfilledCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        FulfilledOnDemandCapacity: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(Schema.isFinite()),
        ),
        LaunchTemplateConfigs: Schema.optionalKey(
          awsXmlList(Schema.Array(FleetLaunchTemplateConfig), "item"),
        ),
        TargetCapacitySpecification: Schema.optionalKey(
          TargetCapacitySpecification,
        ),
        TerminateInstancesWithExpiration: Schema.optionalKey(Schema.Boolean),
        Type: Schema.optionalKey(FleetType),
        ValidFrom: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ValidUntil: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        ReplaceUnhealthyInstances: Schema.optionalKey(Schema.Boolean),
        SpotOptions: Schema.optionalKey(SpotOptions),
        OnDemandOptions: Schema.optionalKey(OnDemandOptions),
        ReservedCapacityOptions: Schema.optionalKey(ReservedCapacityOptions),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
        Errors: Schema.optionalKey(
          awsXmlList(Schema.Array(DescribeFleetError), "item"),
        ),
        Instances: Schema.optionalKey(
          awsXmlList(Schema.Array(DescribeFleetsInstances), "item"),
        ),
        Context: Schema.optionalKey(Schema.String),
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
  Schema.revealCodec(
    awsXmlStruct(
      Schema.Struct({
        ActivityStatus: Schema.optionalKey(ActivityStatus),
        CreateTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        SpotFleetRequestConfig: Schema.optionalKey(SpotFleetRequestConfigData),
        SpotFleetRequestId: Schema.optionalKey(Schema.String),
        SpotFleetRequestState: Schema.optionalKey(BatchState),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "item")),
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
