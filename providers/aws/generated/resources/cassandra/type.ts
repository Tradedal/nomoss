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

const Field = Schema.Struct({
  FieldName: Schema.String,
  FieldType: Schema.String,
}).annotate({ identifier: "Field" });

const ResourceInputProperties = Schema.Struct({
  KeyspaceName: Schema.String.annotate({
    description: "Name of the Keyspace which contains the User-Defined Type.",
  }),
  TypeName: Schema.String.annotate({
    description: "Name of the User-Defined Type.",
  }),
  Fields: Schema.Array(Field)
    .annotate({ description: "Field definitions of the User-Defined Type" })
    .check(Schema.isUnique()),
});

export type AWSTypeProps = typeof AWSTypePropsSchema.Type;

export const AWSTypeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cassandra",
  resource: "type",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KeyspaceName"], ["TypeName"], ["Fields"]],
  },
  primaryIdentifier: ["/properties/KeyspaceName", "/properties/TypeName"],
});

export const AWSTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTypeResourceSchema,
);

export type AWSTypeOutputs = typeof AWSTypeOutputsSchema.Type;

export const AWSTypeOutputsSchema = Schema.Struct({
  DirectReferringTables: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "List of Tables that directly reference the User-Defined Type in their columns.",
      })
      .check(Schema.isUnique()),
  ),
  DirectParentTypes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "List of parent User-Defined Types that directly reference the User-Defined Type in their fields.",
      })
      .check(Schema.isUnique()),
  ),
  MaxNestingDepth: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum nesting depth of the User-Defined Type across the field types.",
    }).check(Schema.isInt()),
  ),
  LastModifiedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Timestamp of the last time the User-Defined Type's meta data was modified.",
    }).check(Schema.isFinite()),
  ),
  KeyspaceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the Keyspace which contains the User-Defined Type.",
    }),
  ),
  KeyspaceName: Schema.String.annotate({
    description: "Name of the Keyspace which contains the User-Defined Type.",
  }),
  TypeName: Schema.String.annotate({
    description: "Name of the User-Defined Type.",
  }),
});

export type AWSTypeRequest = typeof AWSTypeRequestSchema.Type;

export const AWSTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cassandra"),
  resource: Schema.tag("type"),
});

/**
 * The AWSTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTypeResource<Props = AWSTypeProps> extends ResourceDeclaration<
  typeof AWSTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The DirectReferringTables getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectReferringTables() {
    return this.readOutput(
      "DirectReferringTables",
      Schema.requiredKey(AWSTypeOutputsSchema.fields.DirectReferringTables),
    );
  }
  /**
   * The DirectParentTypes getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectParentTypes() {
    return this.readOutput(
      "DirectParentTypes",
      Schema.requiredKey(AWSTypeOutputsSchema.fields.DirectParentTypes),
    );
  }
  /**
   * The MaxNestingDepth getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaxNestingDepth() {
    return this.readOutput(
      "MaxNestingDepth",
      Schema.requiredKey(AWSTypeOutputsSchema.fields.MaxNestingDepth),
    );
  }
  /**
   * The LastModifiedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTimestamp() {
    return this.readOutput(
      "LastModifiedTimestamp",
      Schema.requiredKey(AWSTypeOutputsSchema.fields.LastModifiedTimestamp),
    );
  }
  /**
   * The KeyspaceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyspaceArn() {
    return this.readOutput(
      "KeyspaceArn",
      Schema.requiredKey(AWSTypeOutputsSchema.fields.KeyspaceArn),
    );
  }
  /**
   * The KeyspaceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyspaceName() {
    return this.readOutput(
      "KeyspaceName",
      AWSTypeOutputsSchema.fields.KeyspaceName,
    );
  }
  /**
   * The TypeName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TypeName() {
    return this.readOutput("TypeName", AWSTypeOutputsSchema.fields.TypeName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTypeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTypeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTypeResource(fields);
}

/**
 * The AWSType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSType = Effect.fn("AWSType")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTypeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTypePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTypeResourceTypeSchema, {
    propsSchema: AWSTypePropsSchema,
    requestSchema: AWSTypeRequestSchema,
    outputsSchema: AWSTypeOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTypeResource = createAWSTypeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
