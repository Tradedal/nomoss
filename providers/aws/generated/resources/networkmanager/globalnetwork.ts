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
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a global network resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the global network.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the global network." })
      .check(Schema.isUnique()),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the global network was created.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the global network." }),
  ),
});

export type AWSGlobalNetworkProps = typeof AWSGlobalNetworkPropsSchema.Type;

export const AWSGlobalNetworkResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "globalnetwork",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSGlobalNetworkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGlobalNetworkResourceSchema,
);

export type AWSGlobalNetworkOutputs = typeof AWSGlobalNetworkOutputsSchema.Type;

export const AWSGlobalNetworkOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the global network." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the global network.",
    }),
  ),
});

export type AWSGlobalNetworkRequest = typeof AWSGlobalNetworkRequestSchema.Type;

export const AWSGlobalNetworkRequestSchema = ResourceInputProperties;

/**
 * The AWSGlobalNetworkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGlobalNetworkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("globalnetwork"),
});

/**
 * The AWSGlobalNetworkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGlobalNetworkResource<
  Props = AWSGlobalNetworkProps,
> extends ResourceDeclaration<
  typeof AWSGlobalNetworkResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGlobalNetworkOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGlobalNetworkOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGlobalNetworkOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGlobalNetworkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGlobalNetworkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGlobalNetworkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGlobalNetworkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGlobalNetworkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGlobalNetworkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGlobalNetworkResource(fields);
}

/**
 * The AWSGlobalNetwork function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGlobalNetwork = Effect.fn("AWSGlobalNetwork")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGlobalNetworkProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGlobalNetworkPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGlobalNetworkResourceTypeSchema,
      {
        propsSchema: AWSGlobalNetworkPropsSchema,
        requestSchema: AWSGlobalNetworkRequestSchema,
        outputsSchema: AWSGlobalNetworkOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGlobalNetworkResource =
      createAWSGlobalNetworkDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
