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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The list of tags for the cluster parameter group.",
});

export type AWSDBClusterParameterGroupProps =
  typeof AWSDBClusterParameterGroupPropsSchema.Type;

export const AWSDBClusterParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "neptune",
    resource: "dbclusterparametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Description"], ["Family"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSDBClusterParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.String.annotate({
      description:
        "Provides the customer-specified description for this DB cluster parameter group.",
    }),
    Family: Schema.String.annotate({
      description:
        "Must be neptune1 for engine versions prior to 1.2.0.0, or neptune1.2 for engine version 1.2.0.0 and higher.",
    }),
    Parameters: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "An array of parameters to be modified. A maximum of 20 parameters can be modified in a single request.",
    }),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Provides the name of the DB cluster parameter group.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDBClusterParameterGroupResourceSchema,
);

export type AWSDBClusterParameterGroupOutputs =
  typeof AWSDBClusterParameterGroupOutputsSchema.Type;

export const AWSDBClusterParameterGroupOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides the name of the DB cluster parameter group.",
    }),
  ),
});

export type AWSDBClusterParameterGroupRequest =
  typeof AWSDBClusterParameterGroupRequestSchema.Type;

export const AWSDBClusterParameterGroupRequestSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description:
      "Provides the customer-specified description for this DB cluster parameter group.",
  }),
  Family: Schema.String.annotate({
    description:
      "Must be neptune1 for engine versions prior to 1.2.0.0, or neptune1.2 for engine version 1.2.0.0 and higher.",
  }),
  Parameters: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "An array of parameters to be modified. A maximum of 20 parameters can be modified in a single request.",
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides the name of the DB cluster parameter group.",
    }),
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
  service: Schema.tag("neptune"),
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
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSDBClusterParameterGroupOutputsSchema.fields.Name),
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
