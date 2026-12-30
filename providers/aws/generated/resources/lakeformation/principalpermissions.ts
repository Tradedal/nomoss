// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const CatalogIdString = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12).annotate({
    expected: "a string with at most 12 code points",
    identifier: "CatalogIdString",
  }),
);

const DataLakePrincipalString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "DataLakePrincipalString",
  }),
);

const DataLakePrincipal = Schema.Struct({
  DataLakePrincipalIdentifier: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      DataLakePrincipalString,
    ]),
  ),
}).annotate({
  description: "The LFlong principal.",
  identifier: "DataLakePrincipal",
});

const CatalogResource = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "CatalogResource",
});

const NameString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "NameString",
  }),
);

const DatabaseResource = Schema.Struct({
  CatalogId: CatalogIdString,
  Name: NameString,
}).annotate({
  description: "A structure for the database object.",
  identifier: "DatabaseResource",
});

const TableWildcard = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "TableWildcard",
});

const TableResource = Schema.Struct({
  CatalogId: CatalogIdString,
  DatabaseName: NameString,
  Name: Schema.optionalKey(NameString),
  TableWildcard: Schema.optionalKey(TableWildcard),
}).annotate({
  description:
    "A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal.",
  identifier: "TableResource",
});

const ColumnNames = Schema.Array(NameString).annotate({
  identifier: "ColumnNames",
});

const ColumnWildcard = Schema.Struct({
  ExcludedColumnNames: Schema.optionalKey(ColumnNames),
}).annotate({
  description:
    "A wildcard object, consisting of an optional list of excluded column names or indexes.",
  identifier: "ColumnWildcard",
});

const TableWithColumnsResource = Schema.Struct({
  CatalogId: CatalogIdString,
  DatabaseName: NameString,
  Name: NameString,
  ColumnNames: Schema.optionalKey(ColumnNames),
  ColumnWildcard: Schema.optionalKey(ColumnWildcard),
}).annotate({
  description:
    "A structure for a table with columns object. This object is only used when granting a SELECT permission.\n This object must take a value for at least one of ``ColumnsNames``, ``ColumnsIndexes``, or ``ColumnsWildcard``.",
  identifier: "TableWithColumnsResource",
});

const ResourceArnString = Schema.String.annotate({
  identifier: "ResourceArnString",
});

const DataLocationResource = Schema.Struct({
  CatalogId: CatalogIdString,
  ResourceArn: ResourceArnString,
}).annotate({
  description:
    "A structure for a data location object where permissions are granted or revoked.",
  identifier: "DataLocationResource",
});

const DataCellsFilterResource = Schema.Struct({
  TableCatalogId: CatalogIdString,
  DatabaseName: NameString,
  TableName: NameString,
  Name: NameString,
}).annotate({
  description: "A structure that describes certain columns on certain rows.",
  identifier: "DataCellsFilterResource",
});

const LFTagValue = Schema.String.check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "LFTagValue",
  }),
);

const TagValueList = Schema.Array(LFTagValue).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50).annotate({
    expected: "a value with a length of at most 50",
    identifier: "TagValueList",
  }),
);

const LFTagKeyResource = Schema.Struct({
  CatalogId: CatalogIdString,
  TagKey: NameString,
  TagValues: TagValueList,
}).annotate({
  description:
    "A structure containing an LF-tag key and values for a resource.",
  identifier: "LFTagKeyResource",
});

const ResourceType = Schema.Literals(["DATABASE", "TABLE"]).annotate({
  identifier: "ResourceType",
});

const LFTagKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "LFTagKey",
  }),
);

const LFTag = Schema.Struct({
  TagKey: Schema.optionalKey(LFTagKey),
  TagValues: Schema.optionalKey(TagValueList),
}).annotate({
  description: "The LF-tag key and values attached to a resource.",
  identifier: "LFTag",
});

const Expression = Schema.Array(LFTag).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5).annotate({
    expected: "a value with a length of at most 5",
    identifier: "Expression",
  }),
);

const LFTagPolicyResource = Schema.Struct({
  CatalogId: CatalogIdString,
  ResourceType: ResourceType,
  Expression: Expression,
}).annotate({
  description:
    "A list of LF-tag conditions that define a resource's LF-tag policy.\n A structure that allows an admin to grant user permissions on certain conditions. For example, granting a role access to all columns that do not have the LF-tag 'PII' in tables that have the LF-tag 'Prod'.",
  identifier: "LFTagPolicyResource",
});

const Resource = Schema.Struct({
  Catalog: Schema.optionalKey(CatalogResource),
  Database: Schema.optionalKey(DatabaseResource),
  Table: Schema.optionalKey(TableResource),
  TableWithColumns: Schema.optionalKey(TableWithColumnsResource),
  DataLocation: Schema.optionalKey(DataLocationResource),
  DataCellsFilter: Schema.optionalKey(DataCellsFilterResource),
  LFTag: Schema.optionalKey(LFTagKeyResource),
  LFTagPolicy: Schema.optionalKey(LFTagPolicyResource),
}).annotate({
  description: "A structure for the resource.",
  identifier: "Resource",
});

const Permission = Schema.Literals([
  "ALL",
  "SELECT",
  "ALTER",
  "DROP",
  "DELETE",
  "INSERT",
  "DESCRIBE",
  "CREATE_DATABASE",
  "CREATE_TABLE",
  "DATA_LOCATION_ACCESS",
  "CREATE_LF_TAG",
  "ASSOCIATE",
  "GRANT_WITH_LF_TAG_EXPRESSION",
]).annotate({ identifier: "Permission" });

const PermissionList = Schema.Array(Permission).annotate({
  identifier: "PermissionList",
});

const DataLakePrincipal_1 = Schema.Struct({
  DataLakePrincipalIdentifier: Schema.optionalKey(DataLakePrincipalString),
}).annotate({
  description: "The LFlong principal.",
  identifier: "DataLakePrincipal_1",
});

export type AWSPrincipalPermissionsProps =
  typeof AWSPrincipalPermissionsPropsSchema.Type;

export const AWSPrincipalPermissionsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lakeformation",
    resource: "principalpermissions",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Catalog"],
        ["Principal"],
        ["Resource"],
        ["Permissions"],
        ["PermissionsWithGrantOption"],
      ],
    },
    primaryIdentifier: [
      "/properties/PrincipalIdentifier",
      "/properties/ResourceIdentifier",
    ],
  });

export const AWSPrincipalPermissionsPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Catalog: Schema.optionalKey(CatalogIdString),
    Principal: DataLakePrincipal,
    Resource: Resource,
    Permissions: PermissionList,
    PermissionsWithGrantOption: PermissionList,
  }),
  AWSPrincipalPermissionsResourceSchema,
);

export type AWSPrincipalPermissionsOutputs =
  typeof AWSPrincipalPermissionsOutputsSchema.Type;

export const AWSPrincipalPermissionsOutputsSchema = Schema.Struct({
  PrincipalIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  ResourceIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSPrincipalPermissionsRequest =
  typeof AWSPrincipalPermissionsRequestSchema.Type;

export const AWSPrincipalPermissionsRequestSchema = Schema.Struct({
  Catalog: Schema.optionalKey(CatalogIdString),
  Principal: DataLakePrincipal_1,
  Resource: Resource,
  Permissions: PermissionList,
  PermissionsWithGrantOption: PermissionList,
});

/**
 * The AWSPrincipalPermissionsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPrincipalPermissionsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lakeformation"),
  resource: Schema.tag("principalpermissions"),
});

/**
 * The AWSPrincipalPermissionsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPrincipalPermissionsResource<
  Props = AWSPrincipalPermissionsProps,
> extends ResourceDeclaration<
  typeof AWSPrincipalPermissionsResourceTypeSchema.Type,
  Props
> {
  /**
   * The PrincipalIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalIdentifier() {
    return this.readOutput(
      "PrincipalIdentifier",
      Schema.requiredKey(
        AWSPrincipalPermissionsOutputsSchema.fields.PrincipalIdentifier,
      ),
    );
  }
  /**
   * The ResourceIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceIdentifier() {
    return this.readOutput(
      "ResourceIdentifier",
      Schema.requiredKey(
        AWSPrincipalPermissionsOutputsSchema.fields.ResourceIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPrincipalPermissionsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSPrincipalPermissionsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPrincipalPermissionsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPrincipalPermissionsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPrincipalPermissionsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPrincipalPermissionsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPrincipalPermissionsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPrincipalPermissionsResource(fields);
}

/**
 * The AWSPrincipalPermissions function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrincipalPermissions = Effect.fn("AWSPrincipalPermissions")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPrincipalPermissionsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPrincipalPermissionsPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPrincipalPermissionsResourceTypeSchema,
      {
        propsSchema: AWSPrincipalPermissionsPropsSchema,
        requestSchema: AWSPrincipalPermissionsRequestSchema,
        outputsSchema: AWSPrincipalPermissionsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPrincipalPermissionsResource =
      createAWSPrincipalPermissionsDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
