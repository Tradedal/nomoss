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
  new globalThis.RegExp(
    "^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}|fs-[0-9a-f]{17,40})$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(sg-[0-9a-f]{8,40})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-f]{8,40}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^fsmt-[0-9a-f]{17,40}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^((\\d{12})|(\\d{4}-\\d{4}-\\d{4}))$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  Ipv4Address: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(15),
      resourcePattern_1,
    ),
  ),
  Ipv6Address: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(39)),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.Literals(["IPV4_ONLY", "IPV6_ONLY", "DUAL_STACK"]),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11),
        Schema.isMaxCodePoints(43),
        resourcePattern_3,
      ),
    ).check(Schema.isMaxLength(100), Schema.isUnique()),
  ),
  SubnetId: Schema.String.check(
    Schema.isMinCodePoints(15),
    Schema.isMaxCodePoints(47),
    resourcePattern_4,
  ),
});

export type AWSMountTargetProps = typeof AWSMountTargetPropsSchema.Type;

export const AWSMountTargetResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3files",
    resource: "mounttarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Ipv4Address"],
        ["Ipv6Address"],
        ["IpAddressType"],
        ["SubnetId"],
        ["FileSystemId"],
      ],
    },
    primaryIdentifier: ["/properties/MountTargetId"],
  },
);

export const AWSMountTargetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMountTargetResourceSchema,
);

export type AWSMountTargetOutputs = typeof AWSMountTargetOutputsSchema.Type;

export const AWSMountTargetOutputsSchema = Schema.Struct({
  MountTargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(45),
      resourcePattern_5,
    ),
  ),
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  OwnerId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(12), resourcePattern_6),
  ),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  VpcId: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.Literals([
      "available",
      "creating",
      "updating",
      "deleting",
      "deleted",
      "error",
    ]),
  ),
  StatusMessage: Schema.optionalKey(Schema.String),
});

export type AWSMountTargetRequest = typeof AWSMountTargetRequestSchema.Type;

export const AWSMountTargetRequestSchema = ResourceInputProperties;

/**
 * The AWSMountTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMountTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3files"),
  resource: Schema.tag("mounttarget"),
});

/**
 * The AWSMountTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMountTargetResource<
  Props = AWSMountTargetProps,
> extends ResourceDeclaration<
  typeof AWSMountTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The MountTargetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MountTargetId() {
    return this.readOutput(
      "MountTargetId",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.MountTargetId),
    );
  }
  /**
   * The AvailabilityZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailabilityZoneId() {
    return this.readOutput(
      "AvailabilityZoneId",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.AvailabilityZoneId),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The NetworkInterfaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaceId() {
    return this.readOutput(
      "NetworkInterfaceId",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.NetworkInterfaceId),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSMountTargetOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMountTargetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMountTargetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMountTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMountTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMountTargetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMountTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMountTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMountTargetResource(fields);
}

/**
 * The AWSMountTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMountTarget = Effect.fn("AWSMountTarget")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMountTargetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMountTargetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMountTargetResourceTypeSchema,
    {
      propsSchema: AWSMountTargetPropsSchema,
      requestSchema: AWSMountTargetRequestSchema,
      outputsSchema: AWSMountTargetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMountTargetResource = createAWSMountTargetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
