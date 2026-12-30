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
  new globalThis.RegExp("[a-zA-Z0-9_]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  CellName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the cell to create.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  ),
  Cells: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of cell Amazon Resource Names (ARNs) contained within this cell, for use in nested cells. For example, Availability Zones within specific Regions.",
      })
      .check(Schema.isMaxLength(5)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of tags associated with a resource",
    }),
  ),
});

export type AWSCellProps = typeof AWSCellPropsSchema.Type;

export const AWSCellResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53recoveryreadiness",
  resource: "cell",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["CellName"]],
  },
  primaryIdentifier: ["/properties/CellName"],
});

export const AWSCellPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCellResourceSchema,
);

export type AWSCellOutputs = typeof AWSCellOutputsSchema.Type;

export const AWSCellOutputsSchema = Schema.Struct({
  CellArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the cell.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  ParentReadinessScopes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The readiness scope for the cell, which can be a cell Amazon Resource Name (ARN) or a recovery group ARN. This is a list but currently can have only one element.",
      })
      .check(Schema.isMaxLength(5)),
  ),
  CellName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the cell to create.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  ),
});

export type AWSCellRequest = typeof AWSCellRequestSchema.Type;

export const AWSCellRequestSchema = ResourceInputProperties;

/**
 * The AWSCellResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCellResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53recoveryreadiness"),
  resource: Schema.tag("cell"),
});

/**
 * The AWSCellResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCellResource<Props = AWSCellProps> extends ResourceDeclaration<
  typeof AWSCellResourceTypeSchema.Type,
  Props
> {
  /**
   * The CellArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CellArn() {
    return this.readOutput(
      "CellArn",
      Schema.requiredKey(AWSCellOutputsSchema.fields.CellArn),
    );
  }
  /**
   * The ParentReadinessScopes getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ParentReadinessScopes() {
    return this.readOutput(
      "ParentReadinessScopes",
      Schema.requiredKey(AWSCellOutputsSchema.fields.ParentReadinessScopes),
    );
  }
  /**
   * The CellName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CellName() {
    return this.readOutput(
      "CellName",
      Schema.requiredKey(AWSCellOutputsSchema.fields.CellName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCellOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSCellOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCellDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCellDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSCellResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCellResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCellResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCellResource(fields);
}

/**
 * The AWSCell function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCell = Effect.fn("AWSCell")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCellProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCellPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSCellResourceTypeSchema, {
    propsSchema: AWSCellPropsSchema,
    requestSchema: AWSCellRequestSchema,
    outputsSchema: AWSCellOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSCellResource = createAWSCellDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
