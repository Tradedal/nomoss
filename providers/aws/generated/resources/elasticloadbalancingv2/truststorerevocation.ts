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

const RevocationContent = Schema.Struct({
  S3Bucket: Schema.optionalKey(Schema.String),
  S3Key: Schema.optionalKey(Schema.String),
  S3ObjectVersion: Schema.optionalKey(Schema.String),
  RevocationType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RevocationContent" });

const ResourceInputProperties = Schema.Struct({
  RevocationContents: Schema.optionalKey(
    Schema.Array(RevocationContent)
      .annotate({
        description:
          "The attributes required to create a trust store revocation.",
      })
      .check(Schema.isUnique()),
  ),
  TrustStoreArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the trust store.",
    }),
  ),
});

const TrustStoreRevocation = Schema.Struct({
  TrustStoreArn: Schema.optionalKey(Schema.String),
  RevocationId: Schema.optionalKey(Schema.String),
  RevocationType: Schema.optionalKey(Schema.String),
  NumberOfRevokedEntries: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "TrustStoreRevocation" });

export type AWSTrustStoreRevocationProps =
  typeof AWSTrustStoreRevocationPropsSchema.Type;

export const AWSTrustStoreRevocationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticloadbalancingv2",
    resource: "truststorerevocation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TrustStoreArn"], ["RevocationContents"]],
    },
    primaryIdentifier: [
      "/properties/RevocationId",
      "/properties/TrustStoreArn",
    ],
  });

export const AWSTrustStoreRevocationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrustStoreRevocationResourceSchema,
);

export type AWSTrustStoreRevocationOutputs =
  typeof AWSTrustStoreRevocationOutputsSchema.Type;

export const AWSTrustStoreRevocationOutputsSchema = Schema.Struct({
  RevocationId: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The ID associated with the revocation.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  TrustStoreRevocations: Schema.optionalKey(
    Schema.Array(TrustStoreRevocation)
      .annotate({
        description: "The data associated with a trust store revocation",
      })
      .check(Schema.isUnique()),
  ),
  TrustStoreArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the trust store.",
    }),
  ),
});

export type AWSTrustStoreRevocationRequest =
  typeof AWSTrustStoreRevocationRequestSchema.Type;

export const AWSTrustStoreRevocationRequestSchema = ResourceInputProperties;

/**
 * The AWSTrustStoreRevocationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrustStoreRevocationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticloadbalancingv2"),
  resource: Schema.tag("truststorerevocation"),
});

/**
 * The AWSTrustStoreRevocationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrustStoreRevocationResource<
  Props = AWSTrustStoreRevocationProps,
> extends ResourceDeclaration<
  typeof AWSTrustStoreRevocationResourceTypeSchema.Type,
  Props
> {
  /**
   * The RevocationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RevocationId() {
    return this.readOutput(
      "RevocationId",
      Schema.requiredKey(
        AWSTrustStoreRevocationOutputsSchema.fields.RevocationId,
      ),
    );
  }
  /**
   * The TrustStoreRevocations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrustStoreRevocations() {
    return this.readOutput(
      "TrustStoreRevocations",
      Schema.requiredKey(
        AWSTrustStoreRevocationOutputsSchema.fields.TrustStoreRevocations,
      ),
    );
  }
  /**
   * The TrustStoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrustStoreArn() {
    return this.readOutput(
      "TrustStoreArn",
      Schema.requiredKey(
        AWSTrustStoreRevocationOutputsSchema.fields.TrustStoreArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrustStoreRevocationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTrustStoreRevocationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTrustStoreRevocationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrustStoreRevocationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrustStoreRevocationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrustStoreRevocationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrustStoreRevocationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrustStoreRevocationResource(fields);
}

/**
 * The AWSTrustStoreRevocation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrustStoreRevocation = Effect.fn("AWSTrustStoreRevocation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTrustStoreRevocationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSTrustStoreRevocationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTrustStoreRevocationResourceTypeSchema,
      {
        propsSchema: AWSTrustStoreRevocationPropsSchema,
        requestSchema: AWSTrustStoreRevocationRequestSchema,
        outputsSchema: AWSTrustStoreRevocationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTrustStoreRevocationResource =
      createAWSTrustStoreRevocationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
