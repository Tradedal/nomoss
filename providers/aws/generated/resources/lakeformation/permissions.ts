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

const DatabaseResource = Schema.Struct({
  CatalogId: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DatabaseResource" });

const DataLocationResource = Schema.Struct({
  S3Resource: Schema.optionalKey(Schema.String),
  CatalogId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DataLocationResource" });

const ColumnWildcard = Schema.Struct({
  ExcludedColumnNames: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ColumnWildcard" });

const TableWithColumnsResource = Schema.Struct({
  DatabaseName: Schema.optionalKey(Schema.String),
  ColumnNames: Schema.optionalKey(Schema.Array(Schema.String)),
  CatalogId: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  ColumnWildcard: Schema.optionalKey(ColumnWildcard),
}).annotate({ identifier: "TableWithColumnsResource" });

const TableWildcard = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "TableWildcard",
});

const TableResource = Schema.Struct({
  DatabaseName: Schema.optionalKey(Schema.String),
  CatalogId: Schema.optionalKey(Schema.String),
  TableWildcard: Schema.optionalKey(TableWildcard),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TableResource" });

const Resource = Schema.Struct({
  DatabaseResource: Schema.optionalKey(DatabaseResource),
  DataLocationResource: Schema.optionalKey(DataLocationResource),
  TableWithColumnsResource: Schema.optionalKey(TableWithColumnsResource),
  TableResource: Schema.optionalKey(TableResource),
}).annotate({ identifier: "Resource" });

const DataLakePrincipal = Schema.Struct({
  DataLakePrincipalIdentifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DataLakePrincipal" });

const ResourceInputProperties = Schema.Struct({
  Resource: Resource,
  Permissions: Schema.optionalKey(Schema.Array(Schema.String)),
  DataLakePrincipal: DataLakePrincipal,
  PermissionsWithGrantOption: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type AWSPermissionsProps = typeof AWSPermissionsPropsSchema.Type;

export const AWSPermissionsResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "lakeformation",
    resource: "permissions",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DataLakePrincipal"], ["Resource"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSPermissionsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPermissionsResourceSchema,
);

export type AWSPermissionsOutputs = typeof AWSPermissionsOutputsSchema.Type;

export const AWSPermissionsOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSPermissionsRequest = typeof AWSPermissionsRequestSchema.Type;

export const AWSPermissionsRequestSchema = ResourceInputProperties;

/**
 * The AWSPermissionsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPermissionsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lakeformation"),
  resource: Schema.tag("permissions"),
});

/**
 * The AWSPermissionsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPermissionsResource<
  Props = AWSPermissionsProps,
> extends ResourceDeclaration<
  typeof AWSPermissionsResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPermissionsOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPermissionsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPermissionsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPermissionsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPermissionsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPermissionsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPermissionsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPermissionsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPermissionsResource(fields);
}

/**
 * The AWSPermissions function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPermissions = Effect.fn("AWSPermissions")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPermissionsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPermissionsPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPermissionsResourceTypeSchema,
    {
      propsSchema: AWSPermissionsPropsSchema,
      requestSchema: AWSPermissionsRequestSchema,
      outputsSchema: AWSPermissionsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPermissionsResource = createAWSPermissionsDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
