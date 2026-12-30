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
  new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d[a-z](-[a-z0-9]+)?$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^snap-[0-9a-zA-Z]{1,63}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^vol-[0-9a-zA-Z]{1,63}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The value for the tag" }).check(
    Schema.isMaxCodePoints(256),
  ),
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
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags to apply to the resource",
    }),
  ),
}).annotate({ identifier: "TagSpecification" });

const ResourceInputProperties = Schema.Struct({
  AvailabilityZone: Schema.String.annotate({
    description: "The Availability Zone in which to create the volume",
  }).check(resourcePattern_1),
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the volume should be encrypted",
    }),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of I/O operations per second (IOPS)",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the AWS Key Management Service (AWS KMS) customer master key (CMK) to use for Amazon EBS encryption",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  SizeInGB: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The size of the volume, in GiBs",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  SnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The snapshot from which to create the volume",
    }).check(resourcePattern_2),
  ),
  Throughput: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The throughput to provision for a volume, with a maximum of 1,000 MiB/s",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  VolumeType: Schema.optionalKey(
    Schema.Literals([
      "standard",
      "io1",
      "io2",
      "gp2",
      "sc1",
      "st1",
      "gp3",
    ]).annotate({ description: "The volume type" }),
  ),
  TagSpecifications: Schema.optionalKey(
    Schema.Array(TagSpecification)
      .annotate({ description: "The tags passed to EBS volume" })
      .check(Schema.isMaxLength(30)),
  ),
});

export type AWSVolumeProps = typeof AWSVolumePropsSchema.Type;

export const AWSVolumeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "workspacesinstances",
  resource: "volume",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AvailabilityZone"],
      ["Encrypted"],
      ["Iops"],
      ["KmsKeyId"],
      ["SizeInGB"],
      ["SnapshotId"],
      ["Throughput"],
      ["VolumeType"],
      ["TagSpecifications"],
    ],
  },
  primaryIdentifier: ["/properties/VolumeId"],
});

export const AWSVolumePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVolumeResourceSchema,
);

export type AWSVolumeOutputs = typeof AWSVolumeOutputsSchema.Type;

export const AWSVolumeOutputsSchema = Schema.Struct({
  VolumeId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the volume",
    }).check(resourcePattern_3),
  ),
});

export type AWSVolumeRequest = typeof AWSVolumeRequestSchema.Type;

export const AWSVolumeRequestSchema = ResourceInputProperties;

/**
 * The AWSVolumeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVolumeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesinstances"),
  resource: Schema.tag("volume"),
});

/**
 * The AWSVolumeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVolumeResource<
  Props = AWSVolumeProps,
> extends ResourceDeclaration<typeof AWSVolumeResourceTypeSchema.Type, Props> {
  /**
   * The VolumeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VolumeId() {
    return this.readOutput(
      "VolumeId",
      Schema.requiredKey(AWSVolumeOutputsSchema.fields.VolumeId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVolumeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSVolumeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVolumeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVolumeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSVolumeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVolumeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVolumeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVolumeResource(fields);
}

/**
 * The AWSVolume function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVolume = Effect.fn("AWSVolume")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVolumeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVolumePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVolumeResourceTypeSchema,
    {
      propsSchema: AWSVolumePropsSchema,
      requestSchema: AWSVolumeRequestSchema,
      outputsSchema: AWSVolumeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVolumeResource = createAWSVolumeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
