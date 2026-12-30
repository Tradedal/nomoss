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
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Tags: Schema.optionalKey(Schema.Array(Tag).annotate({ description: "" })),
});

export type AWSClientCertificateProps =
  typeof AWSClientCertificatePropsSchema.Type;

export const AWSClientCertificateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "clientcertificate",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ClientCertificateId"],
  });

export const AWSClientCertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClientCertificateResourceSchema,
);

export type AWSClientCertificateOutputs =
  typeof AWSClientCertificateOutputsSchema.Type;

export const AWSClientCertificateOutputsSchema = Schema.Struct({
  ClientCertificateId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSClientCertificateRequest =
  typeof AWSClientCertificateRequestSchema.Type;

export const AWSClientCertificateRequestSchema = ResourceInputProperties;

/**
 * The AWSClientCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClientCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("clientcertificate"),
});

/**
 * The AWSClientCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClientCertificateResource<
  Props = AWSClientCertificateProps,
> extends ResourceDeclaration<
  typeof AWSClientCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The ClientCertificateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientCertificateId() {
    return this.readOutput(
      "ClientCertificateId",
      Schema.requiredKey(
        AWSClientCertificateOutputsSchema.fields.ClientCertificateId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClientCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSClientCertificateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClientCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClientCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClientCertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClientCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClientCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClientCertificateResource(fields);
}

/**
 * The AWSClientCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClientCertificate = Effect.fn("AWSClientCertificate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSClientCertificateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSClientCertificatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSClientCertificateResourceTypeSchema,
      {
        propsSchema: AWSClientCertificatePropsSchema,
        requestSchema: AWSClientCertificateRequestSchema,
        outputsSchema: AWSClientCertificateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSClientCertificateResource =
      createAWSClientCertificateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
