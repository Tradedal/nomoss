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

interface PushSync {
  readonly ApplicationArns?: globalThis.ReadonlyArray<string>;
  readonly RoleArn?: string;
}
const PushSync = Schema.Struct({
  ApplicationArns: Schema.optionalKey(Schema.Array(Schema.String)),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PushSync" });
interface CognitoIdentityProvider {
  readonly ServerSideTokenCheck?: boolean;
  readonly ProviderName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly ClientId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpoolclient";
      }>
    | string;
}
const CognitoIdentityProvider = Schema.Struct({
  ServerSideTokenCheck: Schema.optionalKey(Schema.Boolean),
  ProviderName: Schema.Union([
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
              source: ["ProviderName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  ClientId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cognito"),
          resource: Schema.Literal("userpoolclient"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClientId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "CognitoIdentityProvider" });
interface CognitoStreams {
  readonly StreamingStatus?: string;
  readonly StreamName?: string;
  readonly RoleArn?: string;
}
const CognitoStreams = Schema.Struct({
  StreamingStatus: Schema.optionalKey(Schema.String),
  StreamName: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CognitoStreams" });
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String);
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});
type ResourceInputItems_1 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface CognitoIdentityProvider_1 {
  readonly ServerSideTokenCheck?: boolean;
  readonly ProviderName: string;
  readonly ClientId: string;
}
const CognitoIdentityProvider_1 = Schema.Struct({
  ServerSideTokenCheck: Schema.optionalKey(Schema.Boolean),
  ProviderName: Schema.String,
  ClientId: Schema.String,
}).annotate({ identifier: "CognitoIdentityProvider_1" });
export interface AWSIdentityPoolProps {
  readonly PushSync?: PushSync;
  readonly CognitoIdentityProviders?: globalThis.ReadonlyArray<CognitoIdentityProvider>;
  readonly DeveloperProviderName?: string;
  readonly CognitoStreams?: CognitoStreams;
  readonly SupportedLoginProviders?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly CognitoEvents?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly IdentityPoolName?: string;
  readonly AllowUnauthenticatedIdentities: boolean;
  readonly SamlProviderARNs?: ResourceInputItems;
  readonly OpenIdConnectProviderARNs?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "oidcprovider";
      }>
    | string
  >;
  readonly AllowClassicFlow?: boolean;
  readonly IdentityPoolTags?: ResourceInputItems_1;
}
export const AWSIdentityPoolResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "identitypool",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSIdentityPoolPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PushSync: Schema.optionalKey(PushSync),
    CognitoIdentityProviders: Schema.optionalKey(
      Schema.Array(CognitoIdentityProvider),
    ),
    DeveloperProviderName: Schema.optionalKey(Schema.String),
    CognitoStreams: Schema.optionalKey(CognitoStreams),
    SupportedLoginProviders: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    CognitoEvents: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    IdentityPoolName: Schema.optionalKey(Schema.String),
    AllowUnauthenticatedIdentities: Schema.Boolean,
    SamlProviderARNs: Schema.optionalKey(ResourceInputItems),
    OpenIdConnectProviderARNs: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("iam"),
                resource: Schema.Literal("oidcprovider"),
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
    ),
    AllowClassicFlow: Schema.optionalKey(Schema.Boolean),
    IdentityPoolTags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSIdentityPoolResourceSchema,
);
export interface AWSIdentityPoolOutputs {
  readonly Id?: string;
  readonly Name?: string;
}
export const AWSIdentityPoolOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
});
export interface AWSIdentityPoolRequest {
  readonly PushSync?: PushSync;
  readonly CognitoIdentityProviders?: globalThis.ReadonlyArray<CognitoIdentityProvider_1>;
  readonly DeveloperProviderName?: string;
  readonly CognitoStreams?: CognitoStreams;
  readonly SupportedLoginProviders?: {
    readonly [x: string]: Schema.Json;
  };
  readonly CognitoEvents?: {
    readonly [x: string]: Schema.Json;
  };
  readonly IdentityPoolName?: string;
  readonly AllowUnauthenticatedIdentities: boolean;
  readonly SamlProviderARNs?: ResourceInputItems;
  readonly OpenIdConnectProviderARNs?: globalThis.ReadonlyArray<string>;
  readonly AllowClassicFlow?: boolean;
  readonly IdentityPoolTags?: ResourceInputItems_1;
}
export const AWSIdentityPoolRequestSchema = Schema.Struct({
  PushSync: Schema.optionalKey(PushSync),
  CognitoIdentityProviders: Schema.optionalKey(
    Schema.Array(CognitoIdentityProvider_1),
  ),
  DeveloperProviderName: Schema.optionalKey(Schema.String),
  CognitoStreams: Schema.optionalKey(CognitoStreams),
  SupportedLoginProviders: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  CognitoEvents: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  IdentityPoolName: Schema.optionalKey(Schema.String),
  AllowUnauthenticatedIdentities: Schema.Boolean,
  SamlProviderARNs: Schema.optionalKey(ResourceInputItems),
  OpenIdConnectProviderARNs: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowClassicFlow: Schema.optionalKey(Schema.Boolean),
  IdentityPoolTags: Schema.optionalKey(ResourceInputItems_1),
});
/**
 * The AWSIdentityPoolRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSIdentityPoolRelationshipIssues = [];
export const AWSIdentityPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("identitypool"),
});
/**
 * The AWSIdentityPoolResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSIdentityPoolResource<
  Props = AWSIdentityPoolProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "identitypool";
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
        resource: "identitypool",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSIdentityPoolOutputs>["Id"] {
    const value: Required<AWSIdentityPoolOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSIdentityPoolOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSIdentityPoolOutputs>["Name"] {
    const value: Required<AWSIdentityPoolOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSIdentityPoolOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSIdentityPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSIdentityPoolOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSIdentityPoolDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityPoolResource<Props> {
  const resource: AWSIdentityPoolResource<Props> =
    new AWSIdentityPoolResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSIdentityPool resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSIdentityPool = Effect.fn("AWSIdentityPool")(function* (input: {
  logicalId: string;
  props: AWSIdentityPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSIdentityPoolPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSIdentityPoolResourceTypeSchema, {
    propsSchema: AWSIdentityPoolPropsSchema,
    requestSchema: AWSIdentityPoolRequestSchema,
    outputsSchema: AWSIdentityPoolOutputsSchema,
    props,
  });
  const resource: AWSIdentityPoolResource = createAWSIdentityPoolDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
