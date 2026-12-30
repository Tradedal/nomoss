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

export type AWSIdentityPoolPrincipalTagProps =
  typeof AWSIdentityPoolPrincipalTagPropsSchema.Type;

export const AWSIdentityPoolPrincipalTagResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "identitypoolprincipaltag",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IdentityPoolId"], ["IdentityProviderName"]],
    },
    primaryIdentifier: [
      "/properties/IdentityPoolId",
      "/properties/IdentityProviderName",
    ],
  });

export const AWSIdentityPoolPrincipalTagPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IdentityPoolId: Schema.String,
    IdentityProviderName: Schema.String,
    UseDefaults: Schema.optionalKey(Schema.Boolean),
    PrincipalTags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSIdentityPoolPrincipalTagResourceSchema,
);

export type AWSIdentityPoolPrincipalTagOutputs =
  typeof AWSIdentityPoolPrincipalTagOutputsSchema.Type;

export const AWSIdentityPoolPrincipalTagOutputsSchema = Schema.Struct({
  IdentityPoolId: Schema.String,
  IdentityProviderName: Schema.String,
});

export type AWSIdentityPoolPrincipalTagRequest =
  typeof AWSIdentityPoolPrincipalTagRequestSchema.Type;

export const AWSIdentityPoolPrincipalTagRequestSchema = Schema.Struct({
  IdentityPoolId: Schema.String,
  IdentityProviderName: Schema.String,
  UseDefaults: Schema.optionalKey(Schema.Boolean),
  PrincipalTags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSIdentityPoolPrincipalTagResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentityPoolPrincipalTagResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("identitypoolprincipaltag"),
});

/**
 * The AWSIdentityPoolPrincipalTagResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentityPoolPrincipalTagResource<
  Props = AWSIdentityPoolPrincipalTagProps,
> extends ResourceDeclaration<
  typeof AWSIdentityPoolPrincipalTagResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdentityPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityPoolId() {
    return this.readOutput(
      "IdentityPoolId",
      AWSIdentityPoolPrincipalTagOutputsSchema.fields.IdentityPoolId,
    );
  }
  /**
   * The IdentityProviderName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityProviderName() {
    return this.readOutput(
      "IdentityProviderName",
      AWSIdentityPoolPrincipalTagOutputsSchema.fields.IdentityProviderName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIdentityPoolPrincipalTagOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIdentityPoolPrincipalTagOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIdentityPoolPrincipalTagDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentityPoolPrincipalTagDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdentityPoolPrincipalTagResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityPoolPrincipalTagResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentityPoolPrincipalTagResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentityPoolPrincipalTagResource(fields);
}

/**
 * The AWSIdentityPoolPrincipalTag function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentityPoolPrincipalTag = Effect.fn(
  "AWSIdentityPoolPrincipalTag",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIdentityPoolPrincipalTagProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIdentityPoolPrincipalTagPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIdentityPoolPrincipalTagResourceTypeSchema,
    {
      propsSchema: AWSIdentityPoolPrincipalTagPropsSchema,
      requestSchema: AWSIdentityPoolPrincipalTagRequestSchema,
      outputsSchema: AWSIdentityPoolPrincipalTagOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIdentityPoolPrincipalTagResource =
    createAWSIdentityPoolPrincipalTagDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
