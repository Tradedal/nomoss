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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const FederatedCatalog = Schema.Struct({
  Identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the federated catalog.",
    }),
  ),
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the connection to an external data source.",
    }),
  ),
}).annotate({
  description:
    "A FederatedCatalog structure that references an entity outside the Glue Data Catalog.",
  identifier: "FederatedCatalog",
});

const TargetRedshiftCatalog = Schema.Struct({
  CatalogArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the catalog resource.",
  }),
}).annotate({
  description:
    "A structure that describes a target catalog for resource linking.",
  identifier: "TargetRedshiftCatalog",
});

const DataLakeAccessProperties = Schema.Struct({
  DataLakeAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Turns on or off data lake access for Apache Spark applications that access Amazon Redshift databases in the Data Catalog from any non-Redshift engine.",
    }),
  ),
  DataTransferRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A role that will be assumed by Glue for transferring data into/out of the staging bucket during a query.",
    }),
  ),
  KmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An encryption key that will be used for the staging bucket that will be created along with the catalog.",
    }),
  ),
  CatalogType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies a federated catalog type for the native catalog resource.",
    }),
  ),
  ManagedWorkgroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the managed workgroup associated with the catalog.",
    }),
  ),
  ManagedWorkgroupStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the managed workgroup.",
    }),
  ),
  RedshiftDatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Redshift database.",
    }),
  ),
  AllowFullTableExternalDataAccess: Schema.optionalKey(
    Schema.Literals(["True", "False"]).annotate({
      description:
        "Allows third-party engines to access data in Amazon S3 locations that are registered with Lake Formation.",
    }),
  ),
}).annotate({
  description: "Data lake access properties for the catalog.",
  identifier: "DataLakeAccessProperties",
});

const CatalogProperties = Schema.Struct({
  DataLakeAccessProperties: Schema.optionalKey(DataLakeAccessProperties),
  CustomProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description: "Additional key-value properties for the catalog.",
    }),
  ),
}).annotate({
  description:
    "A structure that specifies data lake access properties and other custom properties.",
  identifier: "CatalogProperties",
});

const DataLakePrincipal = Schema.Struct({
  DataLakePrincipalIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "An identifier for the Lake Formation principal.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description: "The Lake Formation principal.",
  identifier: "DataLakePrincipal",
});

const PrincipalPermissions = Schema.Struct({
  Principal: Schema.optionalKey(DataLakePrincipal),
  Permissions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "ALL",
        "SELECT",
        "ALTER",
        "DROP",
        "DELETE",
        "INSERT",
        "CREATE_DATABASE",
        "CREATE_TABLE",
        "DATA_LOCATION_ACCESS",
      ]),
    ).annotate({
      description: "The permissions that are granted to the principal.",
    }),
  ),
}).annotate({
  description: "Permissions granted to a principal.",
  identifier: "PrincipalPermissions",
});

const ResourceInputItems = Schema.Array(PrincipalPermissions).annotate({
  description:
    "An array of PrincipalPermissions objects for default table permissions.",
});

const ResourceInputItems_1 = Schema.Array(PrincipalPermissions).annotate({
  description:
    "An array of PrincipalPermissions objects for default database permissions.",
});

const ResourceInputAlternatives = Schema.Literals(["True", "False"]).annotate({
  description:
    "Allows third-party engines to access data in Amazon S3 locations that are registered with Lake Formation.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "Accept",
  "Deny",
]).annotate({
  description:
    "Specifies whether to overwrite child resource permissions with the default permissions.",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const CatalogProperties_1 = Schema.Struct({
  DataLakeAccessProperties: Schema.optionalKey(DataLakeAccessProperties),
  CustomProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "Additional key-value properties for the catalog.",
    }),
  ),
}).annotate({
  description:
    "A structure that specifies data lake access properties and other custom properties.",
  identifier: "CatalogProperties_1",
});

export type AWSCatalogProps = typeof AWSCatalogPropsSchema.Type;

export const AWSCatalogResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "catalog",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/ResourceArn"],
});

export const AWSCatalogPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the catalog to create.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the catalog.",
      }).check(Schema.isMaxCodePoints(2048)),
    ),
    Parameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "A map of key-value pairs that define parameters and properties of the catalog.",
      }),
    ),
    FederatedCatalog: Schema.optionalKey(FederatedCatalog),
    TargetRedshiftCatalog: Schema.optionalKey(TargetRedshiftCatalog),
    CatalogProperties: Schema.optionalKey(CatalogProperties),
    CreateTableDefaultPermissions: Schema.optionalKey(ResourceInputItems),
    CreateDatabaseDefaultPermissions: Schema.optionalKey(ResourceInputItems_1),
    AllowFullTableExternalDataAccess: Schema.optionalKey(
      ResourceInputAlternatives,
    ),
    OverwriteChildResourcePermissionsWithDefault: Schema.optionalKey(
      ResourceInputAlternatives_1,
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSCatalogResourceSchema,
);

export type AWSCatalogOutputs = typeof AWSCatalogOutputsSchema.Type;

export const AWSCatalogOutputsSchema = Schema.Struct({
  CatalogId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the catalog." }),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the catalog.",
    }),
  ),
  CreateTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The time at which the catalog was created.",
    }).check(Schema.isInt()),
  ),
  UpdateTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The time at which the catalog was last updated.",
    }).check(Schema.isInt()),
  ),
});

export type AWSCatalogRequest = typeof AWSCatalogRequestSchema.Type;

export const AWSCatalogRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the catalog to create.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the catalog.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "A map of key-value pairs that define parameters and properties of the catalog.",
    }),
  ),
  FederatedCatalog: Schema.optionalKey(FederatedCatalog),
  TargetRedshiftCatalog: Schema.optionalKey(TargetRedshiftCatalog),
  CatalogProperties: Schema.optionalKey(CatalogProperties_1),
  CreateTableDefaultPermissions: Schema.optionalKey(ResourceInputItems),
  CreateDatabaseDefaultPermissions: Schema.optionalKey(ResourceInputItems_1),
  AllowFullTableExternalDataAccess: Schema.optionalKey(
    ResourceInputAlternatives,
  ),
  OverwriteChildResourcePermissionsWithDefault: Schema.optionalKey(
    ResourceInputAlternatives_1,
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSCatalogResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCatalogResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("catalog"),
});

/**
 * The AWSCatalogResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCatalogResource<
  Props = AWSCatalogProps,
> extends ResourceDeclaration<typeof AWSCatalogResourceTypeSchema.Type, Props> {
  /**
   * The CatalogId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CatalogId() {
    return this.readOutput(
      "CatalogId",
      Schema.requiredKey(AWSCatalogOutputsSchema.fields.CatalogId),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      Schema.requiredKey(AWSCatalogOutputsSchema.fields.ResourceArn),
    );
  }
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSCatalogOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSCatalogOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCatalogOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSCatalogOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCatalogDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCatalogDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCatalogResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCatalogResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCatalogResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCatalogResource(fields);
}

/**
 * The AWSCatalog function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCatalog = Effect.fn("AWSCatalog")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCatalogProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCatalogPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCatalogResourceTypeSchema,
    {
      propsSchema: AWSCatalogPropsSchema,
      requestSchema: AWSCatalogRequestSchema,
      outputsSchema: AWSCatalogOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCatalogResource = createAWSCatalogDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
