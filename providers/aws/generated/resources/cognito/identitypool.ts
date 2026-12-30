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

/**
 * The AWSIdentityPoolResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentityPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("identitypool"),
});

/**
 * The AWSIdentityPoolResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentityPoolResource<
  Props = AWSIdentityPoolProps,
> extends ResourceDeclaration<
  typeof AWSIdentityPoolResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSIdentityPoolOutputsSchema.fields.Id),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSIdentityPoolOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdentityPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdentityPoolOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdentityPoolDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentityPoolDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdentityPoolResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityPoolResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentityPoolResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentityPoolResource(fields);
}

/**
 * The AWSIdentityPool function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentityPool = Effect.fn("AWSIdentityPool")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIdentityPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIdentityPoolPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIdentityPoolResourceTypeSchema,
    {
      propsSchema: AWSIdentityPoolPropsSchema,
      requestSchema: AWSIdentityPoolRequestSchema,
      outputsSchema: AWSIdentityPoolOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIdentityPoolResource = createAWSIdentityPoolDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
