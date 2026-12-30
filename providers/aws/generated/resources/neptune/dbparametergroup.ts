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
  description:
    "An optional array of key-value pairs to apply to this DB parameter group.",
});

export type AWSDBParameterGroupProps =
  typeof AWSDBParameterGroupPropsSchema.Type;

export const AWSDBParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "neptune",
    resource: "dbparametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Description"], ["Family"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSDBParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Provides the name of the DB parameter group.",
      }),
    ),
    Description: Schema.String.annotate({
      description:
        "Provides the customer-specified description for this DB parameter group.",
    }),
    Family: Schema.String.annotate({
      description:
        "Must be `neptune1` for engine versions prior to 1.2.0.0, or `neptune1.2` for engine version `1.2.0.0` and higher.",
    }),
    Parameters: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The parameters to set for this DB parameter group.\n\nThe parameters are expressed as a JSON object consisting of key-value pairs.\n\nChanges to dynamic parameters are applied immediately. During an update, if you have static parameters (whether they were changed or not), it triggers AWS CloudFormation to reboot the associated DB instance without failover.",
    }),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDBParameterGroupResourceSchema,
);

export type AWSDBParameterGroupOutputs =
  typeof AWSDBParameterGroupOutputsSchema.Type;

export const AWSDBParameterGroupOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides the name of the DB parameter group.",
    }),
  ),
});

export type AWSDBParameterGroupRequest =
  typeof AWSDBParameterGroupRequestSchema.Type;

export const AWSDBParameterGroupRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Provides the name of the DB parameter group.",
    }),
  ),
  Description: Schema.String.annotate({
    description:
      "Provides the customer-specified description for this DB parameter group.",
  }),
  Family: Schema.String.annotate({
    description:
      "Must be `neptune1` for engine versions prior to 1.2.0.0, or `neptune1.2` for engine version `1.2.0.0` and higher.",
  }),
  Parameters: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "The parameters to set for this DB parameter group.\n\nThe parameters are expressed as a JSON object consisting of key-value pairs.\n\nChanges to dynamic parameters are applied immediately. During an update, if you have static parameters (whether they were changed or not), it triggers AWS CloudFormation to reboot the associated DB instance without failover.",
  }),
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
  service: Schema.tag("neptune"),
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
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSDBParameterGroupOutputsSchema.fields.Name),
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
