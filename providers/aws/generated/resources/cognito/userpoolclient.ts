// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSUserPoolClientResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolclient"),
});

/**
 * The AWSUserPoolClientResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUserPoolClientResource<
  Props = AWSUserPoolClientProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpoolclient";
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
        resource: "userpoolclient",
      },
    });
  }
  /**
   * The ClientSecret getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ClientSecret(): Required<AWSUserPoolClientOutputs>["ClientSecret"] {
    const value: Required<AWSUserPoolClientOutputs>["ClientSecret"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ClientSecret",
        Schema.requiredKey(AWSUserPoolClientOutputsSchema.fields.ClientSecret),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSUserPoolClientOutputs>["Name"] {
    const value: Required<AWSUserPoolClientOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSUserPoolClientOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The ClientId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ClientId(): Required<AWSUserPoolClientOutputs>["ClientId"] {
    const value: Required<AWSUserPoolClientOutputs>["ClientId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ClientId",
        Schema.requiredKey(AWSUserPoolClientOutputsSchema.fields.ClientId),
      );
    return value;
  }
  /**
   * The UserPoolId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get UserPoolId(): Required<AWSUserPoolClientOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolClientOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolClientOutputsSchema.fields.UserPoolId,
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
  output<Name extends keyof typeof AWSUserPoolClientOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolClientOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserPoolClientDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUserPoolClientDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolClientResource<Props> {
  const resource: AWSUserPoolClientResource<Props> =
    new AWSUserPoolClientResource<Props>(key, props, binding);
  return resource;
}

export const AWSUserPoolClient = Effect.fn("AWSUserPoolClient")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSUserPoolClientProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSUserPoolClientPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSUserPoolClientResourceTypeSchema, {
      propsSchema: AWSUserPoolClientPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSUserPoolClientRequestSchema,
      outputsSchema: AWSUserPoolClientOutputsSchema,
      props,
    });
    const resource: AWSUserPoolClientResource =
      createAWSUserPoolClientDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
