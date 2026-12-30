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
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the trust store." }),
  ),
  CaCertificatesBundleS3Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 bucket to fetch the CA certificate bundle from.",
    }),
  ),
  CaCertificatesBundleS3Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 object to fetch the CA certificate bundle from.",
    }),
  ),
  CaCertificatesBundleS3ObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the S3 bucket that contains the CA certificate bundle.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags to assign to the trust store.",
    }),
  ),
});

export type AWSTrustStoreProps = typeof AWSTrustStorePropsSchema.Type;

export const AWSTrustStoreResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "elasticloadbalancingv2",
  resource: "truststore",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/TrustStoreArn"],
});

export const AWSTrustStorePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrustStoreResourceSchema,
);

export type AWSTrustStoreOutputs = typeof AWSTrustStoreOutputsSchema.Type;

export const AWSTrustStoreOutputsSchema = Schema.Struct({
  TrustStoreArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the trust store.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The status of the trust store, could be either of ACTIVE or CREATING.",
    }),
  ),
  NumberOfCaCertificates: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of certificates associated with the trust store.",
    }).check(Schema.isInt()),
  ),
});

export type AWSTrustStoreRequest = typeof AWSTrustStoreRequestSchema.Type;

export const AWSTrustStoreRequestSchema = ResourceInputProperties;

/**
 * The AWSTrustStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrustStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticloadbalancingv2"),
  resource: Schema.tag("truststore"),
});

/**
 * The AWSTrustStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrustStoreResource<
  Props = AWSTrustStoreProps,
> extends ResourceDeclaration<
  typeof AWSTrustStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The TrustStoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrustStoreArn() {
    return this.readOutput(
      "TrustStoreArn",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.TrustStoreArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTrustStoreOutputsSchema.fields.Status),
    );
  }
  /**
   * The NumberOfCaCertificates getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NumberOfCaCertificates() {
    return this.readOutput(
      "NumberOfCaCertificates",
      Schema.requiredKey(
        AWSTrustStoreOutputsSchema.fields.NumberOfCaCertificates,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrustStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTrustStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrustStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrustStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrustStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrustStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrustStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrustStoreResource(fields);
}

/**
 * The AWSTrustStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrustStore = Effect.fn("AWSTrustStore")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrustStoreProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTrustStorePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTrustStoreResourceTypeSchema,
    {
      propsSchema: AWSTrustStorePropsSchema,
      requestSchema: AWSTrustStoreRequestSchema,
      outputsSchema: AWSTrustStoreOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTrustStoreResource = createAWSTrustStoreDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
