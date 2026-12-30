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
  .annotate({ description: "Tags to assign to the DB parameter group." })
  .check(Schema.isMaxLength(50));

export type AWSDBParameterGroupProps =
  typeof AWSDBParameterGroupPropsSchema.Type;

export const AWSDBParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "dbparametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DBParameterGroupName"], ["Description"], ["Family"]],
    },
    primaryIdentifier: ["/properties/DBParameterGroupName"],
  });

export const AWSDBParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DBParameterGroupName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the DB parameter group.\n Constraints:\n  +  Must be 1 to 255 letters, numbers, or hyphens.\n  +  First character must be a letter\n  +  Can't end with a hyphen or contain two consecutive hyphens\n\n If you don't specify a value for ``DBParameterGroupName`` property, a name is automatically created for the DB parameter group.\n  This value is stored as a lowercase string.",
      }).check(resourcePattern_1),
    ),
    Description: Schema.String.annotate({
      description:
        "Provides the customer-specified description for this DB parameter group.",
    }),
    Family: Schema.String.annotate({
      description:
        'The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.\n To list all of the available parameter group families for a DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine <engine>``\n For example, to list all of the available parameter group families for the MySQL DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine mysql``\n  The output contains duplicates.\n  The following are the valid DB engine values:\n  +   ``aurora-mysql``\n  +   ``aurora-postgresql``\n  +   ``db2-ae``\n  +   ``db2-se``\n  +   ``mysql``\n  +   ``oracle-ee``\n  +   ``oracle-ee-cdb``\n  +   ``oracle-se2``\n  +   ``oracle-se2-cdb``\n  +   ``postgres``\n  +   ``sqlserver-ee``\n  +   ``sqlserver-se``\n  +   ``sqlserver-ex``\n  +   ``sqlserver-web``',
    }),
    Parameters: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "A mapping of parameter names and values for the parameter update. You must specify at least one parameter name and value.\n For more information about parameter groups, see [Working with parameter groups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithParamGroups.html) in the *Amazon RDS User Guide*, or [Working with parameter groups](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_WorkingWithParamGroups.html) in the *Amazon Aurora User Guide*.\n  AWS CloudFormation doesn't support specifying an apply method for each individual parameter. The default apply method for each parameter is used.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDBParameterGroupResourceSchema,
);

export type AWSDBParameterGroupOutputs =
  typeof AWSDBParameterGroupOutputsSchema.Type;

export const AWSDBParameterGroupOutputsSchema = Schema.Struct({
  DBParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the DB parameter group.\n Constraints:\n  +  Must be 1 to 255 letters, numbers, or hyphens.\n  +  First character must be a letter\n  +  Can't end with a hyphen or contain two consecutive hyphens\n\n If you don't specify a value for ``DBParameterGroupName`` property, a name is automatically created for the DB parameter group.\n  This value is stored as a lowercase string.",
    }).check(resourcePattern_1),
  ),
});

export type AWSDBParameterGroupRequest =
  typeof AWSDBParameterGroupRequestSchema.Type;

export const AWSDBParameterGroupRequestSchema = Schema.Struct({
  DBParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the DB parameter group.\n Constraints:\n  +  Must be 1 to 255 letters, numbers, or hyphens.\n  +  First character must be a letter\n  +  Can't end with a hyphen or contain two consecutive hyphens\n\n If you don't specify a value for ``DBParameterGroupName`` property, a name is automatically created for the DB parameter group.\n  This value is stored as a lowercase string.",
    }).check(resourcePattern_1),
  ),
  Description: Schema.String.annotate({
    description:
      "Provides the customer-specified description for this DB parameter group.",
  }),
  Family: Schema.String.annotate({
    description:
      'The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.\n To list all of the available parameter group families for a DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine <engine>``\n For example, to list all of the available parameter group families for the MySQL DB engine, use the following command:\n  ``aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine mysql``\n  The output contains duplicates.\n  The following are the valid DB engine values:\n  +   ``aurora-mysql``\n  +   ``aurora-postgresql``\n  +   ``db2-ae``\n  +   ``db2-se``\n  +   ``mysql``\n  +   ``oracle-ee``\n  +   ``oracle-ee-cdb``\n  +   ``oracle-se2``\n  +   ``oracle-se2-cdb``\n  +   ``postgres``\n  +   ``sqlserver-ee``\n  +   ``sqlserver-se``\n  +   ``sqlserver-ex``\n  +   ``sqlserver-web``',
  }),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "A mapping of parameter names and values for the parameter update. You must specify at least one parameter name and value.\n For more information about parameter groups, see [Working with parameter groups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithParamGroups.html) in the *Amazon RDS User Guide*, or [Working with parameter groups](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_WorkingWithParamGroups.html) in the *Amazon Aurora User Guide*.\n  AWS CloudFormation doesn't support specifying an apply method for each individual parameter. The default apply method for each parameter is used.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDBParameterGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBParameterGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbparametergroup"),
});

/**
 * The AWSDBParameterGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBParameterGroupResource<
  Props = AWSDBParameterGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBParameterGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The DBParameterGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBParameterGroupName() {
    return this.readOutput(
      "DBParameterGroupName",
      Schema.requiredKey(
        AWSDBParameterGroupOutputsSchema.fields.DBParameterGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBParameterGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBParameterGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBParameterGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBParameterGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBParameterGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBParameterGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBParameterGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBParameterGroupResource(fields);
}

/**
 * The AWSDBParameterGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBParameterGroup = Effect.fn("AWSDBParameterGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBParameterGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDBParameterGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBParameterGroupResourceTypeSchema,
      {
        propsSchema: AWSDBParameterGroupPropsSchema,
        requestSchema: AWSDBParameterGroupRequestSchema,
        outputsSchema: AWSDBParameterGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBParameterGroupResource =
      createAWSDBParameterGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
