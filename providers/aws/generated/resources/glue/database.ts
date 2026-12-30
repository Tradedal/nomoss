// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const DataLakePrincipal = Schema.Struct({
  DataLakePrincipalIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "An identifier for the AWS Lake Formation principal.",
    }),
  ),
}).annotate({
  description: "The AWS Lake Formation principal.",
  identifier: "DataLakePrincipal",
});

const PrincipalPrivileges = Schema.Struct({
  Permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The permissions that are granted to the principal.",
    }),
  ),
  Principal: Schema.optionalKey(DataLakePrincipal),
}).annotate({
  description: "The permissions granted to a principal.",
  identifier: "PrincipalPrivileges",
});

const ResourceInputItems = Schema.Array(PrincipalPrivileges).annotate({
  description:
    "Creates a set of default permissions on the table for principals. Used by AWS Lake Formation. Not used in the normal course of AWS Glue operations.",
});

const DatabaseIdentifier = Schema.Struct({
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the catalog database.",
    }),
  ),
  Region: Schema.optionalKey(
    Schema.String.annotate({ description: "Region of the target database." }),
  ),
  CatalogId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Data Catalog in which the database resides.",
    }),
  ),
}).annotate({
  description:
    "A structure that describes a target database for resource linking.",
  identifier: "DatabaseIdentifier",
});

const FederatedDatabase = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the connection to the external metastore.",
    }),
  ),
  Identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the federated database.",
    }),
  ),
}).annotate({
  description:
    "A FederatedDatabase structure that references an entity outside the AWS Glue Data Catalog.",
  identifier: "FederatedDatabase",
});

const DatabaseInput = Schema.Struct({
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The location of the database (for example, an HDFS path).",
    }),
  ),
  CreateTableDefaultPermissions: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the database." }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "These key-value pairs define parameters and properties of the database.",
    }),
  ),
  TargetDatabase: Schema.optionalKey(DatabaseIdentifier),
  FederatedDatabase: Schema.optionalKey(FederatedDatabase),
  Name: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the database. For hive compatibility, this is folded to lowercase when it is stored.",
      }),
    ]),
  ),
}).annotate({
  description: "The structure used to create or update a database.",
  identifier: "DatabaseInput",
});

const DatabaseInput_1 = Schema.Struct({
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The location of the database (for example, an HDFS path).",
    }),
  ),
  CreateTableDefaultPermissions: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the database." }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "These key-value pairs define parameters and properties of the database.",
    }),
  ),
  TargetDatabase: Schema.optionalKey(DatabaseIdentifier),
  FederatedDatabase: Schema.optionalKey(FederatedDatabase),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the database. For hive compatibility, this is folded to lowercase when it is stored.",
    }),
  ),
}).annotate({
  description: "The structure used to create or update a database.",
  identifier: "DatabaseInput_1",
});

export type AWSDatabaseProps = typeof AWSDatabasePropsSchema.Type;

export const AWSDatabaseResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "database",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatabaseName"]],
  },
  primaryIdentifier: ["/properties/DatabaseName"],
});

export const AWSDatabasePropsSchema = annotateResourceSchema(
  Schema.Struct({
    CatalogId: Schema.String.annotate({
      description:
        "The AWS account ID for the account in which to create the catalog object.",
    }),
    DatabaseInput: DatabaseInput,
    DatabaseName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the database. For hive compatibility, this is folded to lowercase when it is store.",
      }),
    ),
  }),
  AWSDatabaseResourceSchema,
);

export type AWSDatabaseOutputs = typeof AWSDatabaseOutputsSchema.Type;

export const AWSDatabaseOutputsSchema = Schema.Struct({
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the database. For hive compatibility, this is folded to lowercase when it is store.",
    }),
  ),
});

export type AWSDatabaseRequest = typeof AWSDatabaseRequestSchema.Type;

export const AWSDatabaseRequestSchema = Schema.Struct({
  CatalogId: Schema.String.annotate({
    description:
      "The AWS account ID for the account in which to create the catalog object.",
  }),
  DatabaseInput: DatabaseInput_1,
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the database. For hive compatibility, this is folded to lowercase when it is store.",
    }),
  ),
});

/**
 * The AWSDatabaseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatabaseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("database"),
});

/**
 * The AWSDatabaseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatabaseResource<
  Props = AWSDatabaseProps,
> extends ResourceDeclaration<
  typeof AWSDatabaseResourceTypeSchema.Type,
  Props
> {
  /**
   * The DatabaseName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatabaseName() {
    return this.readOutput(
      "DatabaseName",
      Schema.requiredKey(AWSDatabaseOutputsSchema.fields.DatabaseName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatabaseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDatabaseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatabaseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatabaseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatabaseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatabaseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatabaseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatabaseResource(fields);
}

/**
 * The AWSDatabase function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDatabase = Effect.fn("AWSDatabase")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatabaseProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatabasePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatabaseResourceTypeSchema,
    {
      propsSchema: AWSDatabasePropsSchema,
      requestSchema: AWSDatabaseRequestSchema,
      outputsSchema: AWSDatabaseOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatabaseResource = createAWSDatabaseDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
