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

const PushSync = Schema.Struct({
  ApplicationArns: Schema.optionalKey(Schema.Array(Schema.String)),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PushSync" });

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

const CognitoStreams = Schema.Struct({
  StreamingStatus: Schema.optionalKey(Schema.String),
  StreamName: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CognitoStreams" });

const ResourceInputItems = Schema.Array(Schema.String);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const CognitoIdentityProvider_1 = Schema.Struct({
  ServerSideTokenCheck: Schema.optionalKey(Schema.Boolean),
  ProviderName: Schema.String,
  ClientId: Schema.String,
}).annotate({ identifier: "CognitoIdentityProvider_1" });

export type AWSIdentityPoolProps = typeof AWSIdentityPoolPropsSchema.Type;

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

export type AWSIdentityPoolOutputs = typeof AWSIdentityPoolOutputsSchema.Type;

export const AWSIdentityPoolOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
});

export type AWSIdentityPoolRequest = typeof AWSIdentityPoolRequestSchema.Type;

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

export const AWSIdentityPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("identitypool"),
});

/**
 * The AWSIdentityPoolResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSIdentityPoolDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSIdentityPool = Effect.fn("AWSIdentityPool")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
    retainOnDelete: input.retainOnDelete,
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
