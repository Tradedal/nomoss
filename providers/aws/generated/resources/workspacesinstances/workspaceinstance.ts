// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^ephemeral(0|[1-9][0-9]{0,2})$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\S\\s]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]{1,63}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-zA-Z]{1,63}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d[a-z](-[a-z0-9]+)?$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^pg-[0-9a-zA-Z]{1,63}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^ami-[0-9a-zA-Z]{1,63}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^([a-z0-9-]+)\\.([a-z0-9]+)$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^wsinst-[0-9a-zA-Z]{8,63}$", "u"),
);

const EbsBlockDevice = Schema.Struct({
  VolumeType: Schema.optionalKey(
    Schema.Literals(["standard", "io1", "io2", "gp2", "sc1", "st1", "gp3"]),
  ),
  Encrypted: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128)),
  ),
  Iops: Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(0))),
  Throughput: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  VolumeSize: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "EbsBlockDevice" });

const BlockDeviceMapping = Schema.Struct({
  DeviceName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(32)),
  ),
  Ebs: Schema.optionalKey(EbsBlockDevice),
  NoDevice: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(32))),
  VirtualName: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "BlockDeviceMapping" });

const CapacityReservationTarget = Schema.Struct({
  CapacityReservationId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128)),
  ),
  CapacityReservationResourceGroupArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_2),
  ),
}).annotate({ identifier: "CapacityReservationTarget" });

const CapacityReservationSpecification = Schema.Struct({
  CapacityReservationPreference: Schema.optionalKey(
    Schema.Literals(["capacity-reservations-only", "open", "none"]),
  ),
  CapacityReservationTarget: Schema.optionalKey(CapacityReservationTarget),
}).annotate({ identifier: "CapacityReservationSpecification" });

const CpuOptionsRequest = Schema.Struct({
  CoreCount: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  ThreadsPerCore: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "CpuOptionsRequest" });

const CreditSpecificationRequest = Schema.Struct({
  CpuCredits: Schema.optionalKey(Schema.Literals(["standard", "unlimited"])),
}).annotate({ identifier: "CreditSpecificationRequest" });

const EnclaveOptionsRequest = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EnclaveOptionsRequest" });

const HibernationOptionsRequest = Schema.Struct({
  Configured: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "HibernationOptionsRequest" });

const IamInstanceProfileSpecification = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
  Name: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(64))),
}).annotate({ identifier: "IamInstanceProfileSpecification" });

const LicenseConfigurationRequest = Schema.Struct({
  LicenseConfigurationArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_2),
  ),
}).annotate({ identifier: "LicenseConfigurationRequest" });

const InstanceMaintenanceOptionsRequest = Schema.Struct({
  AutoRecovery: Schema.optionalKey(Schema.Literals(["disabled", "default"])),
}).annotate({ identifier: "InstanceMaintenanceOptionsRequest" });

const InstanceMetadataOptionsRequest = Schema.Struct({
  HttpEndpoint: Schema.optionalKey(Schema.Literals(["enabled", "disabled"])),
  HttpProtocolIpv6: Schema.optionalKey(
    Schema.Literals(["enabled", "disabled"]),
  ),
  HttpPutResponseHopLimit: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ),
  ),
  HttpTokens: Schema.optionalKey(Schema.Literals(["optional", "required"])),
  InstanceMetadataTags: Schema.optionalKey(
    Schema.Literals(["enabled", "disabled"]),
  ),
}).annotate({ identifier: "InstanceMetadataOptionsRequest" });

const RunInstancesMonitoringEnabled = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RunInstancesMonitoringEnabled" });

const InstanceNetworkInterfaceSpecification = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  ),
  DeviceIndex: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_4)),
  ),
  SubnetId: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
}).annotate({ identifier: "InstanceNetworkInterfaceSpecification" });

const InstanceNetworkPerformanceOptionsRequest = Schema.Struct({
  BandwidthWeighting: Schema.optionalKey(
    Schema.Literals(["default", "vpc-1", "ebs-1"]),
  ),
}).annotate({ identifier: "InstanceNetworkPerformanceOptionsRequest" });

const Placement = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  GroupId: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  GroupName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255)),
  ),
  PartitionNumber: Schema.optionalKey(Schema.Int),
  Tenancy: Schema.optionalKey(
    Schema.Literals(["default", "dedicated", "host"]),
  ),
}).annotate({ identifier: "Placement" });

const PrivateDnsNameOptionsRequest = Schema.Struct({
  HostnameType: Schema.optionalKey(
    Schema.Literals(["ip-name", "resource-name"]),
  ),
  EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
  EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PrivateDnsNameOptionsRequest" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const TagSpecification = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.Literals([
      "instance",
      "volume",
      "spot-instances-request",
      "network-interface",
    ]),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(30))),
}).annotate({ identifier: "TagSpecification" });

const ResourceInputProperties = Schema.Struct({
  ManagedInstance: Schema.optionalKey(
    Schema.Struct({
      BlockDeviceMappings: Schema.optionalKey(Schema.Array(BlockDeviceMapping)),
      CapacityReservationSpecification: Schema.optionalKey(
        CapacityReservationSpecification,
      ),
      CpuOptions: Schema.optionalKey(CpuOptionsRequest),
      CreditSpecification: Schema.optionalKey(CreditSpecificationRequest),
      DisableApiStop: Schema.optionalKey(Schema.Boolean),
      EbsOptimized: Schema.optionalKey(Schema.Boolean),
      EnablePrimaryIpv6: Schema.optionalKey(Schema.Boolean),
      EnclaveOptions: Schema.optionalKey(EnclaveOptionsRequest),
      HibernationOptions: Schema.optionalKey(HibernationOptionsRequest),
      IamInstanceProfile: Schema.optionalKey(IamInstanceProfileSpecification),
      ImageId: Schema.String.check(resourcePattern_8),
      InstanceType: Schema.String.check(resourcePattern_9),
      Ipv6AddressCount: Schema.optionalKey(
        Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
      ),
      KeyName: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(64)),
      ),
      LicenseSpecifications: Schema.optionalKey(
        Schema.Array(LicenseConfigurationRequest),
      ),
      MaintenanceOptions: Schema.optionalKey(InstanceMaintenanceOptionsRequest),
      MetadataOptions: Schema.optionalKey(InstanceMetadataOptionsRequest),
      Monitoring: Schema.optionalKey(RunInstancesMonitoringEnabled),
      NetworkInterfaces: Schema.optionalKey(
        Schema.Array(InstanceNetworkInterfaceSpecification),
      ),
      NetworkPerformanceOptions: Schema.optionalKey(
        InstanceNetworkPerformanceOptionsRequest,
      ),
      Placement: Schema.optionalKey(Placement),
      PrivateDnsNameOptions: Schema.optionalKey(PrivateDnsNameOptionsRequest),
      SubnetId: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
      TagSpecifications: Schema.optionalKey(
        Schema.Array(TagSpecification).check(Schema.isMaxLength(30)),
      ),
      UserData: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(16000)),
      ),
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(30))),
});

const EC2ManagedInstance = Schema.Struct({
  InstanceId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EC2ManagedInstance" });

export type AWSWorkspaceInstanceProps =
  typeof AWSWorkspaceInstancePropsSchema.Type;

export const AWSWorkspaceInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesinstances",
    resource: "workspaceinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ManagedInstance"]],
    },
    primaryIdentifier: ["/properties/WorkspaceInstanceId"],
  });

export const AWSWorkspaceInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkspaceInstanceResourceSchema,
);

export type AWSWorkspaceInstanceOutputs =
  typeof AWSWorkspaceInstanceOutputsSchema.Type;

export const AWSWorkspaceInstanceOutputsSchema = Schema.Struct({
  WorkspaceInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the workspace instance",
    }).check(resourcePattern_10),
  ),
  ProvisionState: Schema.optionalKey(
    Schema.Literals([
      "ALLOCATING",
      "ALLOCATED",
      "DEALLOCATING",
      "DEALLOCATED",
      "ERROR_ALLOCATING",
      "ERROR_DEALLOCATING",
    ]).annotate({ description: "The current state of the workspace instance" }),
  ),
  EC2ManagedInstance: Schema.optionalKey(EC2ManagedInstance),
});

export type AWSWorkspaceInstanceRequest =
  typeof AWSWorkspaceInstanceRequestSchema.Type;

export const AWSWorkspaceInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkspaceInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspaceInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesinstances"),
  resource: Schema.tag("workspaceinstance"),
});

/**
 * The AWSWorkspaceInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspaceInstanceResource<
  Props = AWSWorkspaceInstanceProps,
> extends ResourceDeclaration<
  typeof AWSWorkspaceInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkspaceInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceInstanceId() {
    return this.readOutput(
      "WorkspaceInstanceId",
      Schema.requiredKey(
        AWSWorkspaceInstanceOutputsSchema.fields.WorkspaceInstanceId,
      ),
    );
  }
  /**
   * The ProvisionState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisionState() {
    return this.readOutput(
      "ProvisionState",
      Schema.requiredKey(
        AWSWorkspaceInstanceOutputsSchema.fields.ProvisionState,
      ),
    );
  }
  /**
   * The EC2ManagedInstance getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EC2ManagedInstance() {
    return this.readOutput(
      "EC2ManagedInstance",
      Schema.requiredKey(
        AWSWorkspaceInstanceOutputsSchema.fields.EC2ManagedInstance,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspaceInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspaceInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspaceInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspaceInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspaceInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspaceInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspaceInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspaceInstanceResource(fields);
}

/**
 * The AWSWorkspaceInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspaceInstance = Effect.fn("AWSWorkspaceInstance")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWorkspaceInstanceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWorkspaceInstancePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWorkspaceInstanceResourceTypeSchema,
      {
        propsSchema: AWSWorkspaceInstancePropsSchema,
        requestSchema: AWSWorkspaceInstanceRequestSchema,
        outputsSchema: AWSWorkspaceInstanceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWorkspaceInstanceResource =
      createAWSWorkspaceInstanceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
