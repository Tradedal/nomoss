// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSUserPoolIdentityProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolidentityprovider"),
});

/**
 * The AWSUserPoolIdentityProviderResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUserPoolIdentityProviderResource<
  Props = AWSUserPoolIdentityProviderProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpoolidentityprovider";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cognito",
        resource: "userpoolidentityprovider",
      },
    });
  }
  /**
   * The UserPoolId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get UserPoolId(): Required<AWSUserPoolIdentityProviderOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolIdentityProviderOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolIdentityProviderOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * The ProviderName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ProviderName(): Required<AWSUserPoolIdentityProviderOutputs>["ProviderName"] {
    const value: Required<AWSUserPoolIdentityProviderOutputs>["ProviderName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProviderName",
        AWSUserPoolIdentityProviderOutputsSchema.fields.ProviderName,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<
    Name extends keyof typeof AWSUserPoolIdentityProviderOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolIdentityProviderOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserPoolIdentityProviderDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUserPoolIdentityProviderDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolIdentityProviderResource<Props> {
  const resource: AWSUserPoolIdentityProviderResource<Props> =
    new AWSUserPoolIdentityProviderResource<Props>(key, props, binding);
  return resource;
}

export const AWSUserPoolIdentityProvider = Effect.fn(
  "AWSUserPoolIdentityProvider",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSUserPoolIdentityProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSUserPoolIdentityProviderPropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSUserPoolIdentityProviderResourceTypeSchema,
    {
      propsSchema: AWSUserPoolIdentityProviderPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSUserPoolIdentityProviderRequestSchema,
      outputsSchema: AWSUserPoolIdentityProviderOutputsSchema,
      props,
    },
  );
  const resource: AWSUserPoolIdentityProviderResource =
    createAWSUserPoolIdentityProviderDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});
