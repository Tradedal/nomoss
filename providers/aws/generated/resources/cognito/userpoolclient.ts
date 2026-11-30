// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface TokenValidityUnits {
  readonly AccessToken?: string;
  readonly IdToken?: string;
  readonly RefreshToken?: string;
}

const TokenValidityUnits = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String),
  IdToken: Schema.optionalKey(Schema.String),
  RefreshToken: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TokenValidityUnits" });

type RefreshTokenRotation = {
  readonly Feature?: "ENABLED" | "DISABLED";
  readonly RetryGracePeriodSeconds?: number;
} & {
  readonly [x: string]: Schema.Json;
};

const RefreshTokenRotation = Schema.StructWithRest(
  Schema.Struct({
    Feature: Schema.optionalKey(Schema.Literals(["ENABLED", "DISABLED"])),
    RetryGracePeriodSeconds: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RefreshTokenRotation" });

interface AnalyticsConfiguration {
  readonly ApplicationArn?: string;
  readonly ApplicationId?: string;
  readonly ExternalId?: string;
  readonly RoleArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly UserDataShared?: boolean;
}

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

interface AnalyticsConfiguration_1 {
  readonly ApplicationArn?: string;
  readonly ApplicationId?: string;
  readonly ExternalId?: string;
  readonly RoleArn?: string;
  readonly UserDataShared?: boolean;
}

const AnalyticsConfiguration_1 = Schema.Struct({
  ApplicationArn: Schema.optionalKey(Schema.String),
  ApplicationId: Schema.optionalKey(Schema.String),
  ExternalId: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
  UserDataShared: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AnalyticsConfiguration_1" });

export interface AWSUserPoolClientProps {
  readonly ClientName?: string;
  readonly ExplicitAuthFlows?: ReadonlyArray<string>;
  readonly GenerateSecret?: boolean;
  readonly ReadAttributes?: ReadonlyArray<string>;
  readonly AuthSessionValidity?: number;
  readonly RefreshTokenValidity?: number;
  readonly AccessTokenValidity?: number;
  readonly IdTokenValidity?: number;
  readonly TokenValidityUnits?: TokenValidityUnits;
  readonly RefreshTokenRotation?: RefreshTokenRotation;
  readonly UserPoolId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly WriteAttributes?: ReadonlyArray<string>;
  readonly AllowedOAuthFlows?: ReadonlyArray<string>;
  readonly AllowedOAuthFlowsUserPoolClient?: boolean;
  readonly AllowedOAuthScopes?: ReadonlyArray<string>;
  readonly CallbackURLs?: ReadonlyArray<string>;
  readonly DefaultRedirectURI?: string;
  readonly LogoutURLs?: ReadonlyArray<string>;
  readonly SupportedIdentityProviders?: ReadonlyArray<string>;
  readonly AnalyticsConfiguration?: AnalyticsConfiguration;
  readonly PreventUserExistenceErrors?: string;
  readonly EnableTokenRevocation?: boolean;
  readonly EnablePropagateAdditionalUserContextData?: boolean;
}

export const AWSUserPoolClientResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolclient",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GenerateSecret"], ["UserPoolId"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/ClientId"],
  });

export const AWSUserPoolClientPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClientName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    ExplicitAuthFlows: Schema.optionalKey(Schema.Array(Schema.String)),
    GenerateSecret: Schema.optionalKey(Schema.Boolean),
    ReadAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
    AuthSessionValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(15).annotate({
          expected: "a value less than or equal to 15",
        }),
      ),
    ),
    RefreshTokenValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(315360000).annotate({
          expected: "a value less than or equal to 315360000",
        }),
      ),
    ),
    AccessTokenValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    IdTokenValidity: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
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
    WriteAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
    AllowedOAuthFlows: Schema.optionalKey(Schema.Array(Schema.String)),
    AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(Schema.Boolean),
    AllowedOAuthScopes: Schema.optionalKey(Schema.Array(Schema.String)),
    CallbackURLs: Schema.optionalKey(Schema.Array(Schema.String)),
    DefaultRedirectURI: Schema.optionalKey(Schema.String),
    LogoutURLs: Schema.optionalKey(Schema.Array(Schema.String)),
    SupportedIdentityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
    AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfiguration),
    PreventUserExistenceErrors: Schema.optionalKey(Schema.String),
    EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
    EnablePropagateAdditionalUserContextData: Schema.optionalKey(
      Schema.Boolean,
    ),
  }),
  AWSUserPoolClientResourceSchema,
);

export interface AWSUserPoolClientOutputs {
  readonly ClientSecret?: string;
  readonly Name?: string;
  readonly ClientId?: string;
  readonly UserPoolId: string;
}

export const AWSUserPoolClientOutputsSchema = Schema.Struct({
  ClientSecret: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  ClientId: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
});

export interface AWSUserPoolClientRequest {
  readonly ClientName?: string;
  readonly ExplicitAuthFlows?: ReadonlyArray<string>;
  readonly GenerateSecret?: boolean;
  readonly ReadAttributes?: ReadonlyArray<string>;
  readonly AuthSessionValidity?: number;
  readonly RefreshTokenValidity?: number;
  readonly AccessTokenValidity?: number;
  readonly IdTokenValidity?: number;
  readonly TokenValidityUnits?: TokenValidityUnits;
  readonly RefreshTokenRotation?: RefreshTokenRotation;
  readonly UserPoolId: string;
  readonly WriteAttributes?: ReadonlyArray<string>;
  readonly AllowedOAuthFlows?: ReadonlyArray<string>;
  readonly AllowedOAuthFlowsUserPoolClient?: boolean;
  readonly AllowedOAuthScopes?: ReadonlyArray<string>;
  readonly CallbackURLs?: ReadonlyArray<string>;
  readonly DefaultRedirectURI?: string;
  readonly LogoutURLs?: ReadonlyArray<string>;
  readonly SupportedIdentityProviders?: ReadonlyArray<string>;
  readonly AnalyticsConfiguration?: AnalyticsConfiguration_1;
  readonly PreventUserExistenceErrors?: string;
  readonly EnableTokenRevocation?: boolean;
  readonly EnablePropagateAdditionalUserContextData?: boolean;
}

export const AWSUserPoolClientRequestSchema = Schema.Struct({
  ClientName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  ExplicitAuthFlows: Schema.optionalKey(Schema.Array(Schema.String)),
  GenerateSecret: Schema.optionalKey(Schema.Boolean),
  ReadAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
  AuthSessionValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(3).annotate({
        expected: "a value greater than or equal to 3",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
  ),
  RefreshTokenValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(315360000).annotate({
        expected: "a value less than or equal to 315360000",
      }),
    ),
  ),
  AccessTokenValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
  ),
  IdTokenValidity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
  ),
  TokenValidityUnits: Schema.optionalKey(TokenValidityUnits),
  RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotation),
  UserPoolId: Schema.String,
  WriteAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowedOAuthFlows: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(Schema.Boolean),
  AllowedOAuthScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  CallbackURLs: Schema.optionalKey(Schema.Array(Schema.String)),
  DefaultRedirectURI: Schema.optionalKey(Schema.String),
  LogoutURLs: Schema.optionalKey(Schema.Array(Schema.String)),
  SupportedIdentityProviders: Schema.optionalKey(Schema.Array(Schema.String)),
  AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfiguration_1),
  PreventUserExistenceErrors: Schema.optionalKey(Schema.String),
  EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
  EnablePropagateAdditionalUserContextData: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AWSUserPoolClientRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUserPoolClientRelationshipIssues = [];

export const AWSUserPoolClientResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolclient"),
});

/**
 * The AWSUserPoolClientResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSUserPoolClient resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUserPoolClient = Effect.fn("AWSUserPoolClient")(
  function* (input: { logicalId: string; props: AWSUserPoolClientProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSUserPoolClientPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSUserPoolClientResourceTypeSchema, {
      propsSchema: AWSUserPoolClientPropsSchema,
      requestSchema: AWSUserPoolClientRequestSchema,
      outputsSchema: AWSUserPoolClientOutputsSchema,
      props,
    });

    const resource: AWSUserPoolClientResource =
      createAWSUserPoolClientDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
