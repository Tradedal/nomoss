// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String);

export type AWSUserPoolIdentityProviderProps =
  typeof AWSUserPoolIdentityProviderPropsSchema.Type;

export const AWSUserPoolIdentityProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolidentityprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["ProviderName"], ["ProviderType"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/ProviderName"],
  });

export const AWSUserPoolIdentityProviderPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.String,
    ProviderName: Schema.String,
    ProviderType: Schema.String,
    ProviderDetails: Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
    IdpIdentifiers: Schema.optionalKey(ResourceInputItems),
    AttributeMapping: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
  }),
  AWSUserPoolIdentityProviderResourceSchema,
);

export type AWSUserPoolIdentityProviderOutputs =
  typeof AWSUserPoolIdentityProviderOutputsSchema.Type;

export const AWSUserPoolIdentityProviderOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ProviderName: Schema.String,
});

export type AWSUserPoolIdentityProviderRequest =
  typeof AWSUserPoolIdentityProviderRequestSchema.Type;

export const AWSUserPoolIdentityProviderRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ProviderName: Schema.String,
  ProviderType: Schema.String,
  ProviderDetails: Schema.Record(
    Schema.String.check(resourcePattern_1),
    Schema.String,
  ),
  IdpIdentifiers: Schema.optionalKey(ResourceInputItems),
  AttributeMapping: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
});

/**
 * The AWSUserPoolIdentityProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolIdentityProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpoolidentityprovider"),
});

/**
 * The AWSUserPoolIdentityProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolIdentityProviderResource<
  Props = AWSUserPoolIdentityProviderProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolIdentityProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolIdentityProviderOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The ProviderName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProviderName() {
    return this.readOutput(
      "ProviderName",
      AWSUserPoolIdentityProviderOutputsSchema.fields.ProviderName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSUserPoolIdentityProviderOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserPoolIdentityProviderOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserPoolIdentityProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolIdentityProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolIdentityProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolIdentityProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolIdentityProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolIdentityProviderResource(fields);
}

/**
 * The AWSUserPoolIdentityProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolIdentityProvider = Effect.fn(
  "AWSUserPoolIdentityProvider",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserPoolIdentityProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSUserPoolIdentityProviderPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserPoolIdentityProviderResourceTypeSchema,
    {
      propsSchema: AWSUserPoolIdentityProviderPropsSchema,
      requestSchema: AWSUserPoolIdentityProviderRequestSchema,
      outputsSchema: AWSUserPoolIdentityProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserPoolIdentityProviderResource =
    createAWSUserPoolIdentityProviderDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
