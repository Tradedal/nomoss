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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputItems = Schema.Array(Schema.String);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const TokenValidityUnits = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String),
  IdToken: Schema.optionalKey(Schema.String),
  RefreshToken: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TokenValidityUnits" });

const ResourceInputAlternatives = Schema.Literals(["ENABLED", "DISABLED"]);

const RefreshTokenRotation = Schema.StructWithRest(
  Schema.Struct({
    Feature: Schema.optionalKey(ResourceInputAlternatives),
    RetryGracePeriodSeconds: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(60),
      ),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "RefreshTokenRotation" });

const ResourceInputItems_2 = Schema.Array(Schema.String);

const ResourceInputItems_3 = Schema.Array(Schema.String);

const ResourceInputItems_4 = Schema.Array(Schema.String);

const ResourceInputItems_5 = Schema.Array(Schema.String);

const ResourceInputItems_6 = Schema.Array(Schema.String);

const ResourceInputItems_7 = Schema.Array(Schema.String);

const AnalyticsConfiguration = Schema.Struct({
  ApplicationArn: Schema.optionalKey(Schema.String),
  ApplicationId: Schema.optionalKey(Schema.String),
  ExternalId: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  UserDataShared: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AnalyticsConfiguration" });

const RefreshTokenRotation_1 = Schema.StructWithRest(
  Schema.Struct({
    Feature: Schema.optionalKey(ResourceInputAlternatives),
    RetryGracePeriodSeconds: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(60),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RefreshTokenRotation_1" });

const AnalyticsConfiguration_1 = Schema.Struct({
  ApplicationArn: Schema.optionalKey(Schema.String),
  ApplicationId: Schema.optionalKey(Schema.String),
  ExternalId: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
  UserDataShared: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AnalyticsConfiguration_1" });

export type AWSUserPoolClientProps = typeof AWSUserPoolClientPropsSchema.Type;

export const AWSUserPoolClientResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolclient",
    operation: "create",
    stateSecretOutputKeys: ["ClientSecret"],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GenerateSecret"], ["UserPoolId"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/ClientId"],
  });

export const AWSUserPoolClientPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClientName: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ),
    ExplicitAuthFlows: Schema.optionalKey(ResourceInputItems),
    GenerateSecret: Schema.optionalKey(Schema.Boolean),
    ReadAttributes: Schema.optionalKey(ResourceInputItems_1),
    AuthSessionValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(3),
        Schema.isLessThanOrEqualTo(15),
      ),
    ),
    RefreshTokenValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(315360000),
      ),
    ),
    AccessTokenValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(86400),
      ),
    ),
    IdTokenValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(86400),
      ),
    ),
    TokenValidityUnits: Schema.optionalKey(TokenValidityUnits),
    RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotation),
    UserPoolId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("userpool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    WriteAttributes: Schema.optionalKey(ResourceInputItems_2),
    AllowedOAuthFlows: Schema.optionalKey(ResourceInputItems_3),
    AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(Schema.Boolean),
    AllowedOAuthScopes: Schema.optionalKey(ResourceInputItems_4),
    CallbackURLs: Schema.optionalKey(ResourceInputItems_5),
    DefaultRedirectURI: Schema.optionalKey(Schema.String),
    LogoutURLs: Schema.optionalKey(ResourceInputItems_6),
    SupportedIdentityProviders: Schema.optionalKey(ResourceInputItems_7),
    AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfiguration),
    PreventUserExistenceErrors: Schema.optionalKey(Schema.String),
    EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
    EnablePropagateAdditionalUserContextData: Schema.optionalKey(
      Schema.Boolean,
    ),
  }),
  AWSUserPoolClientResourceSchema,
);

export type AWSUserPoolClientOutputs =
  typeof AWSUserPoolClientOutputsSchema.Type;

export const AWSUserPoolClientOutputsSchema = Schema.Struct({
  ClientSecret: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  ClientId: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
});

export type AWSUserPoolClientRequest =
  typeof AWSUserPoolClientRequestSchema.Type;

export const AWSUserPoolClientRequestSchema = Schema.Struct({
  ClientName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ExplicitAuthFlows: Schema.optionalKey(ResourceInputItems),
  GenerateSecret: Schema.optionalKey(Schema.Boolean),
  ReadAttributes: Schema.optionalKey(ResourceInputItems_1),
  AuthSessionValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(3),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
  RefreshTokenValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(315360000),
    ),
  ),
  AccessTokenValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(86400),
    ),
  ),
  IdTokenValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(86400),
    ),
  ),
  TokenValidityUnits: Schema.optionalKey(TokenValidityUnits),
  RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotation_1),
  UserPoolId: Schema.String,
  WriteAttributes: Schema.optionalKey(ResourceInputItems_2),
  AllowedOAuthFlows: Schema.optionalKey(ResourceInputItems_3),
  AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(Schema.Boolean),
  AllowedOAuthScopes: Schema.optionalKey(ResourceInputItems_4),
  CallbackURLs: Schema.optionalKey(ResourceInputItems_5),
  DefaultRedirectURI: Schema.optionalKey(Schema.String),
  LogoutURLs: Schema.optionalKey(ResourceInputItems_6),
  SupportedIdentityProviders: Schema.optionalKey(ResourceInputItems_7),
  AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfiguration_1),
  PreventUserExistenceErrors: Schema.optionalKey(Schema.String),
  EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
  EnablePropagateAdditionalUserContextData: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AWSUserPoolClientResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolClientResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpoolclient"),
});

/**
 * The AWSUserPoolClientResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolClientResource<
  Props = AWSUserPoolClientProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolClientResourceTypeSchema.Type,
  Props
> {
  /**
   * The ClientSecret getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientSecret() {
    return this.readOutput(
      "ClientSecret",
      Schema.requiredKey(AWSUserPoolClientOutputsSchema.fields.ClientSecret),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSUserPoolClientOutputsSchema.fields.Name),
    );
  }
  /**
   * The ClientId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientId() {
    return this.readOutput(
      "ClientId",
      Schema.requiredKey(AWSUserPoolClientOutputsSchema.fields.ClientId),
    );
  }
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolClientOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserPoolClientOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserPoolClientOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserPoolClientDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolClientDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolClientResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolClientResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolClientResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolClientResource(fields);
}

/**
 * The AWSUserPoolClient function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolClient = Effect.fn("AWSUserPoolClient")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserPoolClientProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSUserPoolClientPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserPoolClientResourceTypeSchema,
      {
        propsSchema: AWSUserPoolClientPropsSchema,
        requestSchema: AWSUserPoolClientRequestSchema,
        outputsSchema: AWSUserPoolClientOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserPoolClientResource =
      createAWSUserPoolClientDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
