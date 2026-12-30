// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z]{1}(?:-?[a-zA-Z0-9])*$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "Metadata assigned to an Amazon RDS resource consisting of a key-value pair.\n For more information, see [Tagging Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html) in the *Amazon RDS User Guide* or [Tagging Amazon Aurora and Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.html) in the *Amazon Aurora User Guide*.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "Tags to assign to the DB cluster parameter group.",
  })
  .check(Schema.isMaxLength(50));

export type AWSDBClusterParameterGroupProps =
  typeof AWSDBClusterParameterGroupPropsSchema.Type;

export const AWSDBClusterParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbclusterparametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DBClusterParameterGroupName"],
        ["Description"],
        ["Family"],
      ],
    },
    primaryIdentifier: ["/properties/DBClusterParameterGroupName"],
  });

export const AWSDBClusterParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.String.annotate({
      description: "The description for the DB cluster parameter group.",
    }),
    Family: Schema.String.annotate({
      description:
        'The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.\n  *Aurora MySQL*\n Example: ``aurora-mysql5.7``, ``aurora-mysql8.0``\n  *Aurora PostgreSQL*\n Example: ``aurora-postgresql14``\n  *RDS for MySQL*\n Example: ``mysql8.0``\n  *RDS for PostgreSQL*\n Example: ``postgres13``\n To list all of the available parameter group families for a DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine <engine>``\n For example, to list all of the available parameter group families for the Aurora PostgreSQL DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine aurora-postgresql``\n  The output contains duplicates.\n  The following are the valid DB engine values:\n  +   ``aurora-mysql``\n  +   ``aurora-postgresql``\n  +   ``mysql``\n  +   ``postgres``',
    }),
    Parameters: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "Provides a list of parameters for the DB cluster parameter group.",
    }),
    DBClusterParameterGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the DB cluster parameter group.\n Constraints:\n  +  Must not match the name of an existing DB cluster parameter group.\n\n  This value is stored as a lowercase string.",
      }).check(resourcePattern_1),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDBClusterParameterGroupResourceSchema,
);

export type AWSDBClusterParameterGroupOutputs =
  typeof AWSDBClusterParameterGroupOutputsSchema.Type;

export const AWSDBClusterParameterGroupOutputsSchema = Schema.Struct({
  DBClusterParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the DB cluster parameter group.\n Constraints:\n  +  Must not match the name of an existing DB cluster parameter group.\n\n  This value is stored as a lowercase string.",
    }).check(resourcePattern_1),
  ),
});

export type AWSDBClusterParameterGroupRequest =
  typeof AWSDBClusterParameterGroupRequestSchema.Type;

export const AWSDBClusterParameterGroupRequestSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description: "The description for the DB cluster parameter group.",
  }),
  Family: Schema.String.annotate({
    description:
      'The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.\n  *Aurora MySQL*\n Example: ``aurora-mysql5.7``, ``aurora-mysql8.0``\n  *Aurora PostgreSQL*\n Example: ``aurora-postgresql14``\n  *RDS for MySQL*\n Example: ``mysql8.0``\n  *RDS for PostgreSQL*\n Example: ``postgres13``\n To list all of the available parameter group families for a DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine <engine>``\n For example, to list all of the available parameter group families for the Aurora PostgreSQL DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine aurora-postgresql``\n  The output contains duplicates.\n  The following are the valid DB engine values:\n  +   ``aurora-mysql``\n  +   ``aurora-postgresql``\n  +   ``mysql``\n  +   ``postgres``',
  }),
  Parameters: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "Provides a list of parameters for the DB cluster parameter group.",
  }),
  DBClusterParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the DB cluster parameter group.\n Constraints:\n  +  Must not match the name of an existing DB cluster parameter group.\n\n  This value is stored as a lowercase string.",
    }).check(resourcePattern_1),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDBClusterParameterGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBClusterParameterGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbclusterparametergroup"),
});

/**
 * The AWSDBClusterParameterGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBClusterParameterGroupResource<
  Props = AWSDBClusterParameterGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBClusterParameterGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The DBClusterParameterGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBClusterParameterGroupName() {
    return this.readOutput(
      "DBClusterParameterGroupName",
      Schema.requiredKey(
        AWSDBClusterParameterGroupOutputsSchema.fields
          .DBClusterParameterGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDBClusterParameterGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDBClusterParameterGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDBClusterParameterGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBClusterParameterGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBClusterParameterGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBClusterParameterGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBClusterParameterGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBClusterParameterGroupResource(fields);
}

/**
 * The AWSDBClusterParameterGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBClusterParameterGroup = Effect.fn(
  "AWSDBClusterParameterGroup",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBClusterParameterGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDBClusterParameterGroupPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBClusterParameterGroupResourceTypeSchema,
    {
      propsSchema: AWSDBClusterParameterGroupPropsSchema,
      requestSchema: AWSDBClusterParameterGroupRequestSchema,
      outputsSchema: AWSDBClusterParameterGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBClusterParameterGroupResource =
    createAWSDBClusterParameterGroupDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
