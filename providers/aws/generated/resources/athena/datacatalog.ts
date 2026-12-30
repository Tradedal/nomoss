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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).annotate({ identifier: "Tags" });

const ResourceInputAlternatives = Schema.Literals([
  "LAMBDA",
  "GLUE",
  "HIVE",
  "FEDERATED",
]).annotate({
  description:
    "The type of data catalog to create: LAMBDA for a federated catalog, GLUE for AWS Glue Catalog, or HIVE for an external hive metastore. FEDERATED is a federated catalog for which Athena creates the connection and the Lambda function for you based on the parameters that you pass.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_COMPLETE",
  "CREATE_FAILED",
  "CREATE_FAILED_CLEANUP_IN_PROGRESS",
  "CREATE_FAILED_CLEANUP_COMPLETE",
  "CREATE_FAILED_CLEANUP_FAILED",
  "DELETE_IN_PROGRESS",
  "DELETE_COMPLETE",
  "DELETE_FAILED",
]).annotate({
  description:
    "The status of the creation or deletion of the data catalog. LAMBDA, GLUE, and HIVE data catalog types are created synchronously. Their status is either CREATE_COMPLETE or CREATE_FAILED. The FEDERATED data catalog type is created asynchronously.",
});

export type AWSDataCatalogProps = typeof AWSDataCatalogPropsSchema.Type;

export const AWSDataCatalogResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "athena",
    resource: "datacatalog",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  },
);

export const AWSDataCatalogPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description:
        "The name of the data catalog to create. The catalog name must be unique for the AWS account and can use a maximum of 128 alphanumeric, underscore, at sign, or hyphen characters. ",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the data catalog to be created. ",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
    Parameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(51200)),
          ResourceOutputSchema(
            Schema.String.check(Schema.isMaxCodePoints(51200)),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({
        description:
          "Specifies the Lambda function or functions to use for creating the data catalog. This is a mapping whose values depend on the catalog type. ",
      }),
    ),
    Tags: Schema.optionalKey(Tags),
    Type: ResourceInputAlternatives,
    Status: Schema.optionalKey(ResourceInputAlternatives_1),
    ConnectionType: Schema.optionalKey(
      Schema.String.annotate({
        description: "The type of connection for a FEDERATED data catalog",
      }),
    ),
    Error: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Text of the error that occurred during data catalog creation or deletion.",
      }),
    ),
  }),
  AWSDataCatalogResourceSchema,
);

export type AWSDataCatalogOutputs = typeof AWSDataCatalogOutputsSchema.Type;

export const AWSDataCatalogOutputsSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the data catalog to create. The catalog name must be unique for the AWS account and can use a maximum of 128 alphanumeric, underscore, at sign, or hyphen characters. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
});

export type AWSDataCatalogRequest = typeof AWSDataCatalogRequestSchema.Type;

export const AWSDataCatalogRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the data catalog to create. The catalog name must be unique for the AWS account and can use a maximum of 128 alphanumeric, underscore, at sign, or hyphen characters. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the data catalog to be created. ",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String.check(Schema.isMaxCodePoints(51200)),
    ).annotate({
      description:
        "Specifies the Lambda function or functions to use for creating the data catalog. This is a mapping whose values depend on the catalog type. ",
    }),
  ),
  Tags: Schema.optionalKey(Tags),
  Type: ResourceInputAlternatives,
  Status: Schema.optionalKey(ResourceInputAlternatives_1),
  ConnectionType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of connection for a FEDERATED data catalog",
    }),
  ),
  Error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Text of the error that occurred during data catalog creation or deletion.",
    }),
  ),
});

/**
 * The AWSDataCatalogResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataCatalogResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("athena"),
  resource: Schema.tag("datacatalog"),
});

/**
 * The AWSDataCatalogResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataCatalogResource<
  Props = AWSDataCatalogProps,
> extends ResourceDeclaration<
  typeof AWSDataCatalogResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSDataCatalogOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataCatalogOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataCatalogOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataCatalogDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataCatalogDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataCatalogResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataCatalogResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataCatalogResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataCatalogResource(fields);
}

/**
 * The AWSDataCatalog function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataCatalog = Effect.fn("AWSDataCatalog")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataCatalogProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataCatalogPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataCatalogResourceTypeSchema,
    {
      propsSchema: AWSDataCatalogPropsSchema,
      requestSchema: AWSDataCatalogRequestSchema,
      outputsSchema: AWSDataCatalogOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataCatalogResource = createAWSDataCatalogDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
