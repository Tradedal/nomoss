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

const CatalogIdString = Schema.String.annotate({
  description: "A string representing the Catalog Id.",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12).annotate({
    expected: "a string with at most 12 code points",
    identifier: "CatalogIdString",
  }),
);

const NameString = Schema.String.annotate({
  description: "A string representing a resource's name.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "NameString",
  }),
);

const RowFilter = Schema.Struct({
  FilterExpression: Schema.optionalKey(
    Schema.String.annotate({ description: "A PartiQL predicate." }),
  ),
  AllRowsWildcard: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Never).annotate({
      description: "An empty object representing a row wildcard.",
    }),
  ),
}).annotate({
  description:
    "An object representing the Data Cells Filter's Row Filter. Either a Filter Expression or a Wildcard is required.",
  identifier: "RowFilter",
});

const ColumnNames = Schema.Array(NameString).annotate({
  description: "A list of column names.",
  identifier: "ColumnNames",
});

const ColumnWildcard = Schema.Struct({
  ExcludedColumnNames: Schema.optionalKey(ColumnNames),
}).annotate({
  description:
    "An object representing the Data Cells Filter's Columns. Either Column Names or a Wildcard is required.",
  identifier: "ColumnWildcard",
});

const ResourceInputProperties = Schema.Struct({
  TableCatalogId: CatalogIdString,
  DatabaseName: NameString,
  TableName: NameString,
  Name: NameString,
  RowFilter: Schema.optionalKey(RowFilter),
  ColumnNames: Schema.optionalKey(ColumnNames),
  ColumnWildcard: Schema.optionalKey(ColumnWildcard),
});

export type AWSDataCellsFilterProps = typeof AWSDataCellsFilterPropsSchema.Type;

export const AWSDataCellsFilterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lakeformation",
    resource: "datacellsfilter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["TableCatalogId"],
        ["DatabaseName"],
        ["TableName"],
        ["Name"],
        ["RowFilter"],
        ["ColumnNames"],
        ["ColumnWildcard"],
      ],
    },
    primaryIdentifier: [
      "/properties/TableCatalogId",
      "/properties/DatabaseName",
      "/properties/TableName",
      "/properties/Name",
    ],
  });

export const AWSDataCellsFilterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataCellsFilterResourceSchema,
);

export type AWSDataCellsFilterOutputs =
  typeof AWSDataCellsFilterOutputsSchema.Type;

export const AWSDataCellsFilterOutputsSchema = Schema.Struct({
  TableCatalogId: CatalogIdString,
  DatabaseName: NameString,
  TableName: NameString,
  Name: NameString,
});

export type AWSDataCellsFilterRequest =
  typeof AWSDataCellsFilterRequestSchema.Type;

export const AWSDataCellsFilterRequestSchema = ResourceInputProperties;

/**
 * The AWSDataCellsFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataCellsFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lakeformation"),
  resource: Schema.tag("datacellsfilter"),
});

/**
 * The AWSDataCellsFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataCellsFilterResource<
  Props = AWSDataCellsFilterProps,
> extends ResourceDeclaration<
  typeof AWSDataCellsFilterResourceTypeSchema.Type,
  Props
> {
  /**
   * The TableCatalogId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableCatalogId() {
    return this.readOutput(
      "TableCatalogId",
      AWSDataCellsFilterOutputsSchema.fields.TableCatalogId,
    );
  }
  /**
   * The DatabaseName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatabaseName() {
    return this.readOutput(
      "DatabaseName",
      AWSDataCellsFilterOutputsSchema.fields.DatabaseName,
    );
  }
  /**
   * The TableName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableName() {
    return this.readOutput(
      "TableName",
      AWSDataCellsFilterOutputsSchema.fields.TableName,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSDataCellsFilterOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataCellsFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataCellsFilterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataCellsFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataCellsFilterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataCellsFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataCellsFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataCellsFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataCellsFilterResource(fields);
}

/**
 * The AWSDataCellsFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataCellsFilter = Effect.fn("AWSDataCellsFilter")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataCellsFilterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataCellsFilterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataCellsFilterResourceTypeSchema,
      {
        propsSchema: AWSDataCellsFilterPropsSchema,
        requestSchema: AWSDataCellsFilterRequestSchema,
        outputsSchema: AWSDataCellsFilterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataCellsFilterResource =
      createAWSDataCellsFilterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
