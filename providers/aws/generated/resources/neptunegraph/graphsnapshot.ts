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
  new globalThis.RegExp("^g-[a-z0-9]{10}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!gs-)[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^gs-[a-z0-9]{10}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  GraphIdentifier: Schema.String.annotate({
    description:
      "The unique identifier of the Neptune Analytics graph to create the snapshot from.",
  }).check(resourcePattern_1),
  SnapshotName: Schema.String.annotate({
    description: "The snapshot name.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSGraphSnapshotProps = typeof AWSGraphSnapshotPropsSchema.Type;

export const AWSGraphSnapshotResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "neptunegraph",
    resource: "graphsnapshot",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SnapshotName"], ["GraphIdentifier"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSGraphSnapshotPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGraphSnapshotResourceSchema,
);

export type AWSGraphSnapshotOutputs = typeof AWSGraphSnapshotOutputsSchema.Type;

export const AWSGraphSnapshotOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the graph snapshot.",
    }).check(resourcePattern_3),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the graph snapshot.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_4,
    ),
  ),
  SnapshotCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the snapshot was created.",
      format: "date-time",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["CREATING", "AVAILABLE", "DELETING", "FAILED"]).annotate({
      description: "The current status of the graph snapshot.",
    }),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the KMS key used to encrypt and decrypt the snapshot.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
});

export type AWSGraphSnapshotRequest = typeof AWSGraphSnapshotRequestSchema.Type;

export const AWSGraphSnapshotRequestSchema = ResourceInputProperties;

/**
 * The AWSGraphSnapshotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGraphSnapshotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("neptunegraph"),
  resource: Schema.tag("graphsnapshot"),
});

/**
 * The AWSGraphSnapshotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGraphSnapshotResource<
  Props = AWSGraphSnapshotProps,
> extends ResourceDeclaration<
  typeof AWSGraphSnapshotResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGraphSnapshotOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGraphSnapshotOutputsSchema.fields.Arn),
    );
  }
  /**
   * The SnapshotCreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SnapshotCreateTime() {
    return this.readOutput(
      "SnapshotCreateTime",
      Schema.requiredKey(
        AWSGraphSnapshotOutputsSchema.fields.SnapshotCreateTime,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSGraphSnapshotOutputsSchema.fields.Status),
    );
  }
  /**
   * The KmsKeyIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KmsKeyIdentifier() {
    return this.readOutput(
      "KmsKeyIdentifier",
      Schema.requiredKey(AWSGraphSnapshotOutputsSchema.fields.KmsKeyIdentifier),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGraphSnapshotOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGraphSnapshotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGraphSnapshotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGraphSnapshotDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGraphSnapshotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGraphSnapshotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGraphSnapshotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGraphSnapshotResource(fields);
}

/**
 * The AWSGraphSnapshot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGraphSnapshot = Effect.fn("AWSGraphSnapshot")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGraphSnapshotProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGraphSnapshotPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGraphSnapshotResourceTypeSchema,
      {
        propsSchema: AWSGraphSnapshotPropsSchema,
        requestSchema: AWSGraphSnapshotRequestSchema,
        outputsSchema: AWSGraphSnapshotOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGraphSnapshotResource =
      createAWSGraphSnapshotDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
