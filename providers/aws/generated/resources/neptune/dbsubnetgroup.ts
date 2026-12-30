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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }),
}).annotate({
  description:
    "An optional array of key-value pairs to apply to this DB subnet group.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DBSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name for the DB subnet group. This value is stored as a lowercase string.\n\nConstraints: Must contain no more than 255 lowercase alphanumeric characters or hyphens. Must not be "Default".\n\nExample: mysubnetgroup\n\n',
    }),
  ),
  DBSubnetGroupDescription: Schema.String.annotate({
    description: "The description for the DB subnet group.",
  }),
  SubnetIds: Schema.Array(Schema.String).annotate({
    description: "The Amazon EC2 subnet IDs for the DB subnet group.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An optional array of key-value pairs to apply to this DB subnet group.",
    }),
  ),
});

export type AWSDBSubnetGroupProps = typeof AWSDBSubnetGroupPropsSchema.Type;

export const AWSDBSubnetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "neptune",
    resource: "dbsubnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DBSubnetGroupName"]],
    },
    primaryIdentifier: ["/properties/DBSubnetGroupName"],
  });

export const AWSDBSubnetGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBSubnetGroupResourceSchema,
);

export type AWSDBSubnetGroupOutputs = typeof AWSDBSubnetGroupOutputsSchema.Type;

export const AWSDBSubnetGroupOutputsSchema = Schema.Struct({
  DBSubnetGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name for the DB subnet group. This value is stored as a lowercase string.\n\nConstraints: Must contain no more than 255 lowercase alphanumeric characters or hyphens. Must not be "Default".\n\nExample: mysubnetgroup\n\n',
    }),
  ),
});

export type AWSDBSubnetGroupRequest = typeof AWSDBSubnetGroupRequestSchema.Type;

export const AWSDBSubnetGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSDBSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("neptune"),
  resource: Schema.tag("dbsubnetgroup"),
});

/**
 * The AWSDBSubnetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBSubnetGroupResource<
  Props = AWSDBSubnetGroupProps,
> extends ResourceDeclaration<
  typeof AWSDBSubnetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The DBSubnetGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBSubnetGroupName() {
    return this.readOutput(
      "DBSubnetGroupName",
      Schema.requiredKey(
        AWSDBSubnetGroupOutputsSchema.fields.DBSubnetGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBSubnetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBSubnetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBSubnetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBSubnetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBSubnetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBSubnetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBSubnetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBSubnetGroupResource(fields);
}

/**
 * The AWSDBSubnetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBSubnetGroup = Effect.fn("AWSDBSubnetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDBSubnetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDBSubnetGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDBSubnetGroupResourceTypeSchema,
      {
        propsSchema: AWSDBSubnetGroupPropsSchema,
        requestSchema: AWSDBSubnetGroupRequestSchema,
        outputsSchema: AWSDBSubnetGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDBSubnetGroupResource =
      createAWSDBSubnetGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
