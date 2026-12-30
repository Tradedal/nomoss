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
  InstanceSnapshotName: Schema.String.annotate({
    description: "The name of the snapshot.",
  }),
  InstanceName: Schema.String.annotate({
    description: "The instance from which the snapshot was created.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

const Location = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Availability Zone. Follows the format us-east-2a (case-sensitive).",
    }),
  ),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({ description: "The AWS Region name." }),
  ),
}).annotate({
  description:
    "The region name and Availability Zone where you created the snapshot.",
  identifier: "Location",
});

export type AWSInstanceSnapshotProps =
  typeof AWSInstanceSnapshotPropsSchema.Type;

export const AWSInstanceSnapshotResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lightsail",
    resource: "instancesnapshot",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceSnapshotName"], ["InstanceName"]],
    },
    primaryIdentifier: ["/properties/InstanceSnapshotName"],
  });

export const AWSInstanceSnapshotPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInstanceSnapshotResourceSchema,
);

export type AWSInstanceSnapshotOutputs =
  typeof AWSInstanceSnapshotOutputsSchema.Type;

export const AWSInstanceSnapshotOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the snapshot.",
    }),
  ),
  IsFromAutoSnapshot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value indicating whether the snapshot was created from an automatic snapshot.",
    }),
  ),
  Location: Schema.optionalKey(Location),
  FromInstanceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The instance from which the snapshot was created.",
    }),
  ),
  FromInstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the instance from which the snapshot was created.",
    }),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of resource (usually InstanceSnapshot).",
    }),
  ),
  SizeInGb: Schema.optionalKey(
    Schema.Number.annotate({ description: "The size in GB of the SSD" }).check(
      Schema.isInt(),
    ),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state the snapshot is in." }),
  ),
  SupportCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Support code to help identify any issues",
    }),
  ),
  InstanceSnapshotName: Schema.String.annotate({
    description: "The name of the snapshot.",
  }),
});

export type AWSInstanceSnapshotRequest =
  typeof AWSInstanceSnapshotRequestSchema.Type;

export const AWSInstanceSnapshotRequestSchema = ResourceInputProperties;

/**
 * The AWSInstanceSnapshotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceSnapshotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("instancesnapshot"),
});

/**
 * The AWSInstanceSnapshotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceSnapshotResource<
  Props = AWSInstanceSnapshotProps,
> extends ResourceDeclaration<
  typeof AWSInstanceSnapshotResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInstanceSnapshotOutputsSchema.fields.Arn),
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
        AWSInstanceSnapshotOutputsSchema.fields.IsFromAutoSnapshot,
      ),
    );
  }
  /**
   * The Location getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Location() {
    return this.readOutput(
      "Location",
      Schema.requiredKey(AWSInstanceSnapshotOutputsSchema.fields.Location),
    );
  }
  /**
   * The FromInstanceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FromInstanceName() {
    return this.readOutput(
      "FromInstanceName",
      Schema.requiredKey(
        AWSInstanceSnapshotOutputsSchema.fields.FromInstanceName,
      ),
    );
  }
  /**
   * The FromInstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FromInstanceArn() {
    return this.readOutput(
      "FromInstanceArn",
      Schema.requiredKey(
        AWSInstanceSnapshotOutputsSchema.fields.FromInstanceArn,
      ),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      Schema.requiredKey(AWSInstanceSnapshotOutputsSchema.fields.ResourceType),
    );
  }
  /**
   * The SizeInGb getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SizeInGb() {
    return this.readOutput(
      "SizeInGb",
      Schema.requiredKey(AWSInstanceSnapshotOutputsSchema.fields.SizeInGb),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSInstanceSnapshotOutputsSchema.fields.State),
    );
  }
  /**
   * The SupportCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SupportCode() {
    return this.readOutput(
      "SupportCode",
      Schema.requiredKey(AWSInstanceSnapshotOutputsSchema.fields.SupportCode),
    );
  }
  /**
   * The InstanceSnapshotName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceSnapshotName() {
    return this.readOutput(
      "InstanceSnapshotName",
      AWSInstanceSnapshotOutputsSchema.fields.InstanceSnapshotName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceSnapshotOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInstanceSnapshotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInstanceSnapshotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceSnapshotDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceSnapshotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceSnapshotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceSnapshotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceSnapshotResource(fields);
}

/**
 * The AWSInstanceSnapshot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceSnapshot = Effect.fn("AWSInstanceSnapshot")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInstanceSnapshotProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInstanceSnapshotPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInstanceSnapshotResourceTypeSchema,
      {
        propsSchema: AWSInstanceSnapshotPropsSchema,
        requestSchema: AWSInstanceSnapshotRequestSchema,
        outputsSchema: AWSInstanceSnapshotOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInstanceSnapshotResource =
      createAWSInstanceSnapshotDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
