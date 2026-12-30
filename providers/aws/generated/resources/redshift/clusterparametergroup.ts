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

const Parameter = Schema.Struct({
  ParameterName: Schema.String.annotate({
    description: "The name of the parameter.",
  }),
  ParameterValue: Schema.String.annotate({
    description:
      "The value of the parameter. If `ParameterName` is `wlm_json_configuration`, then the maximum size of `ParameterValue` is 8000 characters.",
  }),
}).annotate({ identifier: "Parameter" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the cluster parameter group.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  Description: Schema.String.annotate({
    description: "A description of the parameter group.",
  }),
  ParameterGroupFamily: Schema.String.annotate({
    description:
      "The Amazon Redshift engine version to which the cluster parameter group applies. The cluster engine version determines the set of parameters.",
  }),
  Parameters: Schema.optionalKey(
    Schema.Array(Parameter).annotate({
      description:
        "An array of parameters to be modified. A maximum of 20 parameters can be modified in a single request.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSClusterParameterGroupProps =
  typeof AWSClusterParameterGroupPropsSchema.Type;

export const AWSClusterParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "clusterparametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ParameterGroupName"],
        ["ParameterGroupFamily"],
        ["Description"],
      ],
    },
    primaryIdentifier: ["/properties/ParameterGroupName"],
  });

export const AWSClusterParameterGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClusterParameterGroupResourceSchema,
);

export type AWSClusterParameterGroupOutputs =
  typeof AWSClusterParameterGroupOutputsSchema.Type;

export const AWSClusterParameterGroupOutputsSchema = Schema.Struct({
  ParameterGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the cluster parameter group.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
});

export type AWSClusterParameterGroupRequest =
  typeof AWSClusterParameterGroupRequestSchema.Type;

export const AWSClusterParameterGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSClusterParameterGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterParameterGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
  resource: Schema.tag("clusterparametergroup"),
});

/**
 * The AWSClusterParameterGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterParameterGroupResource<
  Props = AWSClusterParameterGroupProps,
> extends ResourceDeclaration<
  typeof AWSClusterParameterGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ParameterGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ParameterGroupName() {
    return this.readOutput(
      "ParameterGroupName",
      Schema.requiredKey(
        AWSClusterParameterGroupOutputsSchema.fields.ParameterGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSClusterParameterGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSClusterParameterGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSClusterParameterGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterParameterGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterParameterGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterParameterGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterParameterGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterParameterGroupResource(fields);
}

/**
 * The AWSClusterParameterGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClusterParameterGroup = Effect.fn("AWSClusterParameterGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSClusterParameterGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSClusterParameterGroupPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSClusterParameterGroupResourceTypeSchema,
      {
        propsSchema: AWSClusterParameterGroupPropsSchema,
        requestSchema: AWSClusterParameterGroupRequestSchema,
        outputsSchema: AWSClusterParameterGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSClusterParameterGroupResource =
      createAWSClusterParameterGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
