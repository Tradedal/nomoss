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

const TableBucketARN = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified table bucket.",
  examples: ["arn:aws:s3tables:us-west-2:123456789012:bucket/mytablebucket"],
  identifier: "TableBucketARN",
});

const Namespace = Schema.String.annotate({
  description: "A name for the namespace.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "Namespace",
  }),
);

const ResourceInputProperties = Schema.Struct({
  TableBucketARN: TableBucketARN,
  Namespace: Namespace,
});

export type AWSNamespaceProps = typeof AWSNamespacePropsSchema.Type;

export const AWSNamespaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "s3tables",
  resource: "namespace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["TableBucketARN"], ["Namespace"]],
  },
  primaryIdentifier: ["/properties/TableBucketARN", "/properties/Namespace"],
});

export const AWSNamespacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNamespaceResourceSchema,
);

export type AWSNamespaceOutputs = typeof AWSNamespaceOutputsSchema.Type;

export const AWSNamespaceOutputsSchema = Schema.Struct({
  TableBucketARN: TableBucketARN,
  Namespace: Namespace,
});

export type AWSNamespaceRequest = typeof AWSNamespaceRequestSchema.Type;

export const AWSNamespaceRequestSchema = ResourceInputProperties;

/**
 * The AWSNamespaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3tables"),
  resource: Schema.tag("namespace"),
});

/**
 * The AWSNamespaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNamespaceResource<
  Props = AWSNamespaceProps,
> extends ResourceDeclaration<
  typeof AWSNamespaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The TableBucketARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableBucketARN() {
    return this.readOutput(
      "TableBucketARN",
      AWSNamespaceOutputsSchema.fields.TableBucketARN,
    );
  }
  /**
   * The Namespace getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Namespace() {
    return this.readOutput(
      "Namespace",
      AWSNamespaceOutputsSchema.fields.Namespace,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNamespaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNamespaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNamespaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNamespaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNamespaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNamespaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNamespaceResource(fields);
}

/**
 * The AWSNamespace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNamespace = Effect.fn("AWSNamespace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNamespaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNamespacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNamespaceResourceTypeSchema,
    {
      propsSchema: AWSNamespacePropsSchema,
      requestSchema: AWSNamespaceRequestSchema,
      outputsSchema: AWSNamespaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNamespaceResource = createAWSNamespaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
