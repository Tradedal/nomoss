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
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.String,
});

export type AWSHttpNamespaceProps = typeof AWSHttpNamespacePropsSchema.Type;

export const AWSHttpNamespaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicediscovery",
    resource: "httpnamespace",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSHttpNamespacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSHttpNamespaceResourceSchema,
);

export type AWSHttpNamespaceOutputs = typeof AWSHttpNamespaceOutputsSchema.Type;

export const AWSHttpNamespaceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSHttpNamespaceRequest = typeof AWSHttpNamespaceRequestSchema.Type;

export const AWSHttpNamespaceRequestSchema = ResourceInputProperties;

/**
 * The AWSHttpNamespaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHttpNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicediscovery"),
  resource: Schema.tag("httpnamespace"),
});

/**
 * The AWSHttpNamespaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHttpNamespaceResource<
  Props = AWSHttpNamespaceProps,
> extends ResourceDeclaration<
  typeof AWSHttpNamespaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSHttpNamespaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSHttpNamespaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHttpNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSHttpNamespaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHttpNamespaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHttpNamespaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHttpNamespaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHttpNamespaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHttpNamespaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHttpNamespaceResource(fields);
}

/**
 * The AWSHttpNamespace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHttpNamespace = Effect.fn("AWSHttpNamespace")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSHttpNamespaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSHttpNamespacePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSHttpNamespaceResourceTypeSchema,
      {
        propsSchema: AWSHttpNamespacePropsSchema,
        requestSchema: AWSHttpNamespaceRequestSchema,
        outputsSchema: AWSHttpNamespaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSHttpNamespaceResource =
      createAWSHttpNamespaceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
