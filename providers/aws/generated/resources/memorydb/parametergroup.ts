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
  new globalThis.RegExp(
    "^(?!aws:)(?!memorydb:)[a-zA-Z0-9 _\\.\\/=+:\\-@]{1,128}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!aws:)(?!memorydb:)[a-zA-Z0-9 _\\.\\/=+:\\-@]{1,256}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for the tag. May not be null.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The tag's value. May be null.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An array of key-value pairs to apply to this parameter group.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSParameterGroupProps = typeof AWSParameterGroupPropsSchema.Type;

export const AWSParameterGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "memorydb",
    resource: "parametergroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ParameterGroupName"], ["Family"], ["Description"]],
    },
    primaryIdentifier: ["/properties/ParameterGroupName"],
  });

export const AWSParameterGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ParameterGroupName: Schema.String.annotate({
      description: "The name of the parameter group.",
    }),
    Family: Schema.String.annotate({
      description:
        "The name of the parameter group family that this parameter group is compatible with.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the parameter group.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    Parameters: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "An map of parameter names and values for the parameter update. You must supply at least one parameter name and value; subsequent arguments are optional.",
      }),
    ),
  }),
  AWSParameterGroupResourceSchema,
);

export type AWSParameterGroupOutputs =
  typeof AWSParameterGroupOutputsSchema.Type;

export const AWSParameterGroupOutputsSchema = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the parameter group.",
    }),
  ),
  ParameterGroupName: Schema.String.annotate({
    description: "The name of the parameter group.",
  }),
});

export type AWSParameterGroupRequest =
  typeof AWSParameterGroupRequestSchema.Type;

export const AWSParameterGroupRequestSchema = Schema.Struct({
  ParameterGroupName: Schema.String.annotate({
    description: "The name of the parameter group.",
  }),
  Family: Schema.String.annotate({
    description:
      "The name of the parameter group family that this parameter group is compatible with.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the parameter group.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "An map of parameter names and values for the parameter update. You must supply at least one parameter name and value; subsequent arguments are optional.",
    }),
  ),
});

/**
 * The AWSParameterGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSParameterGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("memorydb"),
  resource: Schema.tag("parametergroup"),
});

/**
 * The AWSParameterGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSParameterGroupResource<
  Props = AWSParameterGroupProps,
> extends ResourceDeclaration<
  typeof AWSParameterGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ARN() {
    return this.readOutput(
      "ARN",
      Schema.requiredKey(AWSParameterGroupOutputsSchema.fields.ARN),
    );
  }
  /**
   * The ParameterGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ParameterGroupName() {
    return this.readOutput(
      "ParameterGroupName",
      AWSParameterGroupOutputsSchema.fields.ParameterGroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSParameterGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSParameterGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSParameterGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSParameterGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSParameterGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSParameterGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSParameterGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSParameterGroupResource(fields);
}

/**
 * The AWSParameterGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSParameterGroup = Effect.fn("AWSParameterGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSParameterGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSParameterGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSParameterGroupResourceTypeSchema,
      {
        propsSchema: AWSParameterGroupPropsSchema,
        requestSchema: AWSParameterGroupRequestSchema,
        outputsSchema: AWSParameterGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSParameterGroupResource =
      createAWSParameterGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
