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

const ResourceInputProperties = Schema.Struct({
  ServerType: Schema.String,
  Token: Schema.String,
  AuthType: Schema.String,
  Username: Schema.optionalKey(Schema.String),
});

export type AWSSourceCredentialProps =
  typeof AWSSourceCredentialPropsSchema.Type;

export const AWSSourceCredentialResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codebuild",
    resource: "sourcecredential",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ServerType"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSourceCredentialPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSourceCredentialResourceSchema,
);

export type AWSSourceCredentialOutputs =
  typeof AWSSourceCredentialOutputsSchema.Type;

export const AWSSourceCredentialOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSourceCredentialRequest =
  typeof AWSSourceCredentialRequestSchema.Type;

export const AWSSourceCredentialRequestSchema = ResourceInputProperties;

/**
 * The AWSSourceCredentialResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSourceCredentialResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codebuild"),
  resource: Schema.tag("sourcecredential"),
});

/**
 * The AWSSourceCredentialResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSourceCredentialResource<
  Props = AWSSourceCredentialProps,
> extends ResourceDeclaration<
  typeof AWSSourceCredentialResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSourceCredentialOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSourceCredentialOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSourceCredentialOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSourceCredentialDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSourceCredentialDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSourceCredentialResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSourceCredentialResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSourceCredentialResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSourceCredentialResource(fields);
}

/**
 * The AWSSourceCredential function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSourceCredential = Effect.fn("AWSSourceCredential")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSourceCredentialProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSourceCredentialPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSourceCredentialResourceTypeSchema,
      {
        propsSchema: AWSSourceCredentialPropsSchema,
        requestSchema: AWSSourceCredentialRequestSchema,
        outputsSchema: AWSSourceCredentialOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSourceCredentialResource =
      createAWSSourceCredentialDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
