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
  new globalThis.RegExp("^(?=^[a-z0-9-]+$).{3,64}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  SnapshotName: Schema.String.annotate({
    description: "The name of the snapshot.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  NamespaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The namespace the snapshot is associated with.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The retention period of the snapshot.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const SnapshotStatus = Schema.Literals([
  "AVAILABLE",
  "CREATING",
  "DELETED",
  "CANCELLED",
  "FAILED",
  "COPYING",
]).annotate({ identifier: "SnapshotStatus" });

const Snapshot = Schema.Struct({
  NamespaceArn: Schema.optionalKey(Schema.String),
  NamespaceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  SnapshotName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  SnapshotCreateTime: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(SnapshotStatus),
  AdminUsername: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  OwnerAccount: Schema.optionalKey(Schema.String),
  RetentionPeriod: Schema.optionalKey(Schema.Int),
  SnapshotArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Snapshot" });

export type AWSSnapshotProps = typeof AWSSnapshotPropsSchema.Type;

export const AWSSnapshotResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "redshiftserverless",
  resource: "snapshot",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["NamespaceName"],
      ["SnapshotName"],
      ["Tags"],
      ["Tags", "*", "Key"],
      ["Tags", "*", "Value"],
    ],
  },
  primaryIdentifier: ["/properties/SnapshotName"],
});

export const AWSSnapshotPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSnapshotResourceSchema,
);

export type AWSSnapshotOutputs = typeof AWSSnapshotOutputsSchema.Type;

export const AWSSnapshotOutputsSchema = Schema.Struct({
  Snapshot: Schema.optionalKey(Snapshot),
  OwnerAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: "The owner account of the snapshot.",
    }),
  ),
  SnapshotName: Schema.String.annotate({
    description: "The name of the snapshot.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSSnapshotRequest = typeof AWSSnapshotRequestSchema.Type;

export const AWSSnapshotRequestSchema = ResourceInputProperties;

/**
 * The AWSSnapshotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSnapshotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshiftserverless"),
  resource: Schema.tag("snapshot"),
});

/**
 * The AWSSnapshotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSnapshotResource<
  Props = AWSSnapshotProps,
> extends ResourceDeclaration<
  typeof AWSSnapshotResourceTypeSchema.Type,
  Props
> {
  /**
   * The Snapshot getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Snapshot() {
    return this.readOutput(
      "Snapshot",
      Schema.requiredKey(AWSSnapshotOutputsSchema.fields.Snapshot),
    );
  }
  /**
   * The OwnerAccount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccount() {
    return this.readOutput(
      "OwnerAccount",
      Schema.requiredKey(AWSSnapshotOutputsSchema.fields.OwnerAccount),
    );
  }
  /**
   * The SnapshotName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SnapshotName() {
    return this.readOutput(
      "SnapshotName",
      AWSSnapshotOutputsSchema.fields.SnapshotName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSnapshotOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSnapshotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSnapshotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSnapshotDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSnapshotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSnapshotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSnapshotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSnapshotResource(fields);
}

/**
 * The AWSSnapshot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSnapshot = Effect.fn("AWSSnapshot")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSnapshotProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSnapshotPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSnapshotResourceTypeSchema,
    {
      propsSchema: AWSSnapshotPropsSchema,
      requestSchema: AWSSnapshotRequestSchema,
      outputsSchema: AWSSnapshotOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSnapshotResource = createAWSSnapshotDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
