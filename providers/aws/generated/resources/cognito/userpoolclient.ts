// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String);
type ResourceInputItems_1 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_1 = Schema.Array(Schema.String);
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
type ResourceInputAlternatives = "ENABLED" | "DISABLED";
const ResourceInputAlternatives = Schema.Literals(["ENABLED", "DISABLED"]);
type RefreshTokenRotation = {
  readonly Feature?: ResourceInputAlternatives;
  readonly RetryGracePeriodSeconds?: number;
} & {
  readonly [x: string]: ResourceInputJson;
};
const RefreshTokenRotation = Schema.StructWithRest(
  Schema.Struct({
    Feature: Schema.optionalKey(ResourceInputAlternatives),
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
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "RefreshTokenRotation" });
type ResourceInputItems_2 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_2 = Schema.Array(Schema.String);
type ResourceInputItems_3 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_3 = Schema.Array(Schema.String);
type ResourceInputItems_4 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_4 = Schema.Array(Schema.String);
type ResourceInputItems_5 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_5 = Schema.Array(Schema.String);
type ResourceInputItems_6 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_6 = Schema.Array(Schema.String);
type ResourceInputItems_7 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_7 = Schema.Array(Schema.String);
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
type RefreshTokenRotation_1 = {
  readonly Feature?: ResourceInputAlternatives;
  readonly RetryGracePeriodSeconds?: number;
} & {
  readonly [x: string]: Schema.Json;
};
const RefreshTokenRotation_1 = Schema.StructWithRest(
  Schema.Struct({
    Feature: Schema.optionalKey(ResourceInputAlternatives),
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
).annotate({ identifier: "RefreshTokenRotation_1" });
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
  readonly ExplicitAuthFlows?: ResourceInputItems;
  readonly GenerateSecret?: boolean;
  readonly ReadAttributes?: ResourceInputItems_1;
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
  readonly WriteAttributes?: ResourceInputItems_2;
  readonly AllowedOAuthFlows?: ResourceInputItems_3;
  readonly AllowedOAuthFlowsUserPoolClient?: boolean;
  readonly AllowedOAuthScopes?: ResourceInputItems_4;
  readonly CallbackURLs?: ResourceInputItems_5;
  readonly DefaultRedirectURI?: string;
  readonly LogoutURLs?: ResourceInputItems_6;
  readonly SupportedIdentityProviders?: ResourceInputItems_7;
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
    ExplicitAuthFlows: Schema.optionalKey(ResourceInputItems),
    GenerateSecret: Schema.optionalKey(Schema.Boolean),
    ReadAttributes: Schema.optionalKey(ResourceInputItems_1),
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
  readonly ExplicitAuthFlows?: ResourceInputItems;
  readonly GenerateSecret?: boolean;
  readonly ReadAttributes?: ResourceInputItems_1;
  readonly AuthSessionValidity?: number;
  readonly RefreshTokenValidity?: number;
  readonly AccessTokenValidity?: number;
  readonly IdTokenValidity?: number;
  readonly TokenValidityUnits?: TokenValidityUnits;
  readonly RefreshTokenRotation?: RefreshTokenRotation_1;
  readonly UserPoolId: string;
  readonly WriteAttributes?: ResourceInputItems_2;
  readonly AllowedOAuthFlows?: ResourceInputItems_3;
  readonly AllowedOAuthFlowsUserPoolClient?: boolean;
  readonly AllowedOAuthScopes?: ResourceInputItems_4;
  readonly CallbackURLs?: ResourceInputItems_5;
  readonly DefaultRedirectURI?: string;
  readonly LogoutURLs?: ResourceInputItems_6;
  readonly SupportedIdentityProviders?: ResourceInputItems_7;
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
  ExplicitAuthFlows: Schema.optionalKey(ResourceInputItems),
  GenerateSecret: Schema.optionalKey(Schema.Boolean),
  ReadAttributes: Schema.optionalKey(ResourceInputItems_1),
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
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
