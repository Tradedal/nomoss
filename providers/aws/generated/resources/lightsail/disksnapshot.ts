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
  new globalThis.RegExp("^\\w[\\w\\-]*\\w$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DiskSnapshotName: Schema.String.annotate({
    description: "The name of the disk snapshot (e.g., my-disk-snapshot).",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  DiskName: Schema.String.annotate({
    description:
      "The name of the source disk from which the snapshot was created.",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSDiskSnapshotProps = typeof AWSDiskSnapshotPropsSchema.Type;

export const AWSDiskSnapshotResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lightsail",
    resource: "disksnapshot",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DiskSnapshotName"], ["DiskName"]],
    },
    primaryIdentifier: ["/properties/DiskSnapshotName"],
  });

export const AWSDiskSnapshotPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDiskSnapshotResourceSchema,
);

export type AWSDiskSnapshotOutputs = typeof AWSDiskSnapshotOutputsSchema.Type;

export const AWSDiskSnapshotOutputsSchema = Schema.Struct({
  DiskSnapshotArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the disk snapshot.",
    }).check(resourcePattern_2),
  ),
  Location: Schema.optionalKey(
    Schema.Struct({
      AvailabilityZone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Availability Zone where the disk snapshot was created.",
        }),
      ),
      RegionName: Schema.optionalKey(
        Schema.String.annotate({
          description: "The AWS Region where the disk snapshot was created.",
        }),
      ),
    }).annotate({
      description:
        "The AWS Region and Availability Zone where the disk snapshot was created.",
    }),
  ),
  ResourceType: Schema.optionalKey(
    Schema.Literal("DiskSnapshot").annotate({
      description: "The Lightsail resource type (DiskSnapshot).",
    }),
  ),
  State: Schema.optionalKey(
    Schema.Literals(["pending", "completed", "error", "unknown"]).annotate({
      description: "The status of the disk snapshot operation.",
    }),
  ),
  Progress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The progress of the disk snapshot creation operation.",
    }),
  ),
  FromDiskName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the source disk from which the disk snapshot was created.",
    }).check(resourcePattern_1),
  ),
  SizeInGb: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The size of the disk snapshot in GB.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  IsFromAutoSnapshot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value indicating whether the snapshot was created from an automatic snapshot.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the disk snapshot was created.",
      format: "date-time",
    }),
  ),
  SupportCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail.",
    }),
  ),
  DiskSnapshotName: Schema.String.annotate({
    description: "The name of the disk snapshot (e.g., my-disk-snapshot).",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
});

export type AWSDiskSnapshotRequest = typeof AWSDiskSnapshotRequestSchema.Type;

export const AWSDiskSnapshotRequestSchema = ResourceInputProperties;

/**
 * The AWSDiskSnapshotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDiskSnapshotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("disksnapshot"),
});

/**
 * The AWSDiskSnapshotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDiskSnapshotResource<
  Props = AWSDiskSnapshotProps,
> extends ResourceDeclaration<
  typeof AWSDiskSnapshotResourceTypeSchema.Type,
  Props
> {
  /**
   * The DiskSnapshotArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DiskSnapshotArn() {
    return this.readOutput(
      "DiskSnapshotArn",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.DiskSnapshotArn),
    );
  }
  /**
   * The Location getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Location() {
    return this.readOutput(
      "Location",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.Location),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.ResourceType),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.State),
    );
  }
  /**
   * The Progress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Progress() {
    return this.readOutput(
      "Progress",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.Progress),
    );
  }
  /**
   * The FromDiskName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FromDiskName() {
    return this.readOutput(
      "FromDiskName",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.FromDiskName),
    );
  }
  /**
   * The SizeInGb getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SizeInGb() {
    return this.readOutput(
      "SizeInGb",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.SizeInGb),
    );
  }
  /**
   * The IsFromAutoSnapshot getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsFromAutoSnapshot() {
    return this.readOutput(
      "IsFromAutoSnapshot",
      Schema.requiredKey(
        AWSDiskSnapshotOutputsSchema.fields.IsFromAutoSnapshot,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The SupportCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SupportCode() {
    return this.readOutput(
      "SupportCode",
      Schema.requiredKey(AWSDiskSnapshotOutputsSchema.fields.SupportCode),
    );
  }
  /**
   * The DiskSnapshotName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DiskSnapshotName() {
    return this.readOutput(
      "DiskSnapshotName",
      AWSDiskSnapshotOutputsSchema.fields.DiskSnapshotName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDiskSnapshotOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDiskSnapshotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDiskSnapshotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDiskSnapshotDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDiskSnapshotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDiskSnapshotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDiskSnapshotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDiskSnapshotResource(fields);
}

/**
 * The AWSDiskSnapshot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDiskSnapshot = Effect.fn("AWSDiskSnapshot")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDiskSnapshotProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDiskSnapshotPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDiskSnapshotResourceTypeSchema,
    {
      propsSchema: AWSDiskSnapshotPropsSchema,
      requestSchema: AWSDiskSnapshotRequestSchema,
      outputsSchema: AWSDiskSnapshotOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDiskSnapshotResource = createAWSDiskSnapshotDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
