// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ComputeCapacity = Schema.Struct({
  DesiredInstances: Schema.optionalKey(Schema.Int),
  DesiredSessions: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ComputeCapacity" });

const VpcConfig = Schema.Struct({
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "VpcConfig" });

const VolumeConfig = Schema.Struct({
  VolumeSizeInGb: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VolumeConfig" });

const S3Location = Schema.Struct({
  S3Bucket: Schema.String,
  S3Key: Schema.String,
}).annotate({ identifier: "S3Location" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const DomainJoinInfo = Schema.Struct({
  OrganizationalUnitDistinguishedName: Schema.optionalKey(Schema.String),
  DirectoryName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DomainJoinInfo" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  ComputeCapacity: Schema.optionalKey(ComputeCapacity),
  Platform: Schema.optionalKey(Schema.String),
  VpcConfig: Schema.optionalKey(VpcConfig),
  RootVolumeConfig: Schema.optionalKey(VolumeConfig),
  SessionScriptS3Location: Schema.optionalKey(S3Location),
  Name: Schema.String,
  IdleDisconnectTimeoutInSeconds: Schema.optionalKey(Schema.Int),
  UsbDeviceFilterStrings: Schema.optionalKey(Schema.Array(Schema.String)),
  DisconnectTimeoutInSeconds: Schema.optionalKey(Schema.Int),
  DisplayName: Schema.optionalKey(Schema.String),
  IamRoleArn: Schema.optionalKey(Schema.String),
  MaxSessionsPerInstance: Schema.optionalKey(Schema.Int),
  InstanceType: Schema.String,
  MaxConcurrentSessions: Schema.optionalKey(Schema.Int),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  FleetType: Schema.optionalKey(Schema.String),
  DisableIMDSV1: Schema.optionalKey(Schema.Boolean),
  EnableDefaultInternetAccess: Schema.optionalKey(Schema.Boolean),
  DomainJoinInfo: Schema.optionalKey(DomainJoinInfo),
  ImageName: Schema.optionalKey(Schema.String),
  MaxUserDurationInSeconds: Schema.optionalKey(Schema.Int),
  StreamView: Schema.optionalKey(Schema.String),
  ImageArn: Schema.optionalKey(Schema.String),
});

export type AWSFleetProps = typeof AWSFleetPropsSchema.Type;

export const AWSFleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appstream",
  resource: "fleet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["FleetType"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSFleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFleetResourceSchema,
);

export type AWSFleetOutputs = typeof AWSFleetOutputsSchema.Type;

export const AWSFleetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSFleetRequest = typeof AWSFleetRequestSchema.Type;

export const AWSFleetRequestSchema = ResourceInputProperties;

/**
 * The AWSFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("fleet"),
});

/**
 * The AWSFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFleetResource<
  Props = AWSFleetProps,
> extends ResourceDeclaration<typeof AWSFleetResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFleetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFleetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFleetResource(fields);
}

/**
 * The AWSFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFleet = Effect.fn("AWSFleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFleetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFleetResourceTypeSchema, {
    propsSchema: AWSFleetPropsSchema,
    requestSchema: AWSFleetRequestSchema,
    outputsSchema: AWSFleetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFleetResource = createAWSFleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
