// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const RequiredClaim = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key of the requiredClaims.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  Value: Schema.String.annotate({
    description: "The value for the requiredClaims.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(253)),
}).annotate({
  description:
    "The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value.",
  identifier: "RequiredClaim",
});

const OidcIdentityProviderConfig = Schema.Struct({
  ClientId: Schema.String.annotate({
    description:
      "This is also known as audience. The ID for the client application that makes authentication requests to the OpenID identity provider.",
  }),
  GroupsClaim: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JWT claim that the provider uses to return your groups.",
    }),
  ),
  GroupsPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The prefix that is prepended to group claims to prevent clashes with existing names (such as system: groups).",
    }),
  ),
  IssuerUrl: Schema.String.annotate({
    description:
      "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens.",
  }),
  RequiredClaims: Schema.optionalKey(
    Schema.Array(RequiredClaim).check(Schema.isUnique()),
  ),
  UsernameClaim: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON Web Token (JWT) claim to use as the username. The default is sub, which is expected to be a unique identifier of the end user. You can choose other claims, such as email or name, depending on the OpenID identity provider. Claims other than email are prefixed with the issuer URL to prevent naming clashes with other plug-ins.",
    }),
  ),
  UsernamePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and username is a value other than email, the prefix defaults to issuerurl#. You can use the value - to disable all prefixing.",
    }),
  ),
}).annotate({
  description: "An object representing an OpenID Connect (OIDC) configuration.",
  identifier: "OidcIdentityProviderConfig",
});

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

const ResourceInputProperties = Schema.Struct({
  ClusterName: Schema.String.annotate({
    description: "The name of the identity provider configuration.",
  }),
  Type: Schema.Literal("oidc").annotate({
    description: "The type of the identity provider configuration.",
  }),
  IdentityProviderConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the OIDC provider configuration.",
    }),
  ),
  Oidc: Schema.optionalKey(OidcIdentityProviderConfig),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSIdentityProviderConfigProps =
  typeof AWSIdentityProviderConfigPropsSchema.Type;

export const AWSIdentityProviderConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "eks",
    resource: "identityproviderconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Oidc"],
        ["Type"],
        ["IdentityProviderConfigName"],
        ["ClusterName"],
      ],
    },
    primaryIdentifier: [
      "/properties/IdentityProviderConfigName",
      "/properties/ClusterName",
      "/properties/Type",
    ],
  });

export const AWSIdentityProviderConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIdentityProviderConfigResourceSchema,
);

export type AWSIdentityProviderConfigOutputs =
  typeof AWSIdentityProviderConfigOutputsSchema.Type;

export const AWSIdentityProviderConfigOutputsSchema = Schema.Struct({
  IdentityProviderConfigArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the configuration." }),
  ),
  IdentityProviderConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the OIDC provider configuration.",
    }),
  ),
  ClusterName: Schema.String.annotate({
    description: "The name of the identity provider configuration.",
  }),
  Type: Schema.Literal("oidc").annotate({
    description: "The type of the identity provider configuration.",
  }),
});

export type AWSIdentityProviderConfigRequest =
  typeof AWSIdentityProviderConfigRequestSchema.Type;

export const AWSIdentityProviderConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSIdentityProviderConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentityProviderConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("identityproviderconfig"),
});

/**
 * The AWSIdentityProviderConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentityProviderConfigResource<
  Props = AWSIdentityProviderConfigProps,
> extends ResourceDeclaration<
  typeof AWSIdentityProviderConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdentityProviderConfigArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityProviderConfigArn() {
    return this.readOutput(
      "IdentityProviderConfigArn",
      Schema.requiredKey(
        AWSIdentityProviderConfigOutputsSchema.fields.IdentityProviderConfigArn,
      ),
    );
  }
  /**
   * The IdentityProviderConfigName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityProviderConfigName() {
    return this.readOutput(
      "IdentityProviderConfigName",
      Schema.requiredKey(
        AWSIdentityProviderConfigOutputsSchema.fields
          .IdentityProviderConfigName,
      ),
    );
  }
  /**
   * The ClusterName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterName() {
    return this.readOutput(
      "ClusterName",
      AWSIdentityProviderConfigOutputsSchema.fields.ClusterName,
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      AWSIdentityProviderConfigOutputsSchema.fields.Type,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIdentityProviderConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIdentityProviderConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIdentityProviderConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentityProviderConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdentityProviderConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityProviderConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentityProviderConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentityProviderConfigResource(fields);
}

/**
 * The AWSIdentityProviderConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentityProviderConfig = Effect.fn("AWSIdentityProviderConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIdentityProviderConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSIdentityProviderConfigPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIdentityProviderConfigResourceTypeSchema,
      {
        propsSchema: AWSIdentityProviderConfigPropsSchema,
        requestSchema: AWSIdentityProviderConfigRequestSchema,
        outputsSchema: AWSIdentityProviderConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIdentityProviderConfigResource =
      createAWSIdentityProviderConfigDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
