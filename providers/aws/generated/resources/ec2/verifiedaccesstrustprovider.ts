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

const OidcOptions = Schema.Struct({
  Issuer: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC issuer." }),
  ),
  AuthorizationEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC authorization endpoint." }),
  ),
  TokenEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC token endpoint." }),
  ),
  UserInfoEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC user info endpoint." }),
  ),
  ClientId: Schema.optionalKey(
    Schema.String.annotate({ description: "The client identifier." }),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ description: "The client secret." }),
  ),
  Scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to details of a user. Each scope returns a specific set of user attributes.",
    }),
  ),
}).annotate({
  description:
    "The OpenID Connect details for an oidc -type, user-identity based trust provider.",
  identifier: "OidcOptions",
});

const DeviceOptions = Schema.Struct({
  TenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the tenant application with the device-identity provider.",
    }),
  ),
  PublicSigningKeyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL Verified Access will use to verify authenticity of the device tokens.",
    }),
  ),
}).annotate({
  description: "The options for device identity based trust providers.",
  identifier: "DeviceOptions",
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

const NativeApplicationOidcOptions = Schema.Struct({
  Issuer: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC issuer." }),
  ),
  AuthorizationEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC authorization endpoint." }),
  ),
  TokenEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC token endpoint." }),
  ),
  UserInfoEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The OIDC user info endpoint." }),
  ),
  ClientId: Schema.optionalKey(
    Schema.String.annotate({ description: "The client identifier." }),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ description: "The client secret." }),
  ),
  Scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to details of a user. Each scope returns a specific set of user attributes.",
    }),
  ),
  PublicSigningKeyEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "The public signing key for endpoint",
    }),
  ),
}).annotate({
  description:
    "The OpenID Connect details for an oidc -type, user-identity based trust provider for L4.",
  identifier: "NativeApplicationOidcOptions",
});

const ResourceInputProperties = Schema.Struct({
  TrustProviderType: Schema.String.annotate({
    description: "Type of trust provider. Possible values: user|device",
  }),
  DeviceTrustProviderType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of device-based trust provider. Possible values: jamf|crowdstrike",
    }),
  ),
  UserTrustProviderType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of device-based trust provider. Possible values: oidc|iam-identity-center",
    }),
  ),
  OidcOptions: Schema.optionalKey(OidcOptions),
  DeviceOptions: Schema.optionalKey(DeviceOptions),
  PolicyReferenceName: Schema.String.annotate({
    description: "The identifier to be used when working with policy rules.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description for the Amazon Web Services Verified Access trust provider.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  SseSpecification: Schema.optionalKey(
    Schema.Struct({
      KmsKeyArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "KMS Key Arn used to encrypt the group policy",
        }),
      ),
      CustomerManagedKeyEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether to encrypt the policy with the provided key or disable encryption",
        }),
      ),
    }).annotate({
      description:
        "The configuration options for customer provided KMS encryption.",
    }),
  ),
  NativeApplicationOidcOptions: Schema.optionalKey(
    NativeApplicationOidcOptions,
  ),
});

export type AWSVerifiedAccessTrustProviderProps =
  typeof AWSVerifiedAccessTrustProviderPropsSchema.Type;

export const AWSVerifiedAccessTrustProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "verifiedaccesstrustprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["PolicyReferenceName"],
        ["DeviceOptions"],
        ["DeviceTrustProviderType"],
        ["TrustProviderType"],
        ["UserTrustProviderType"],
      ],
    },
    primaryIdentifier: ["/properties/VerifiedAccessTrustProviderId"],
  });

export const AWSVerifiedAccessTrustProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVerifiedAccessTrustProviderResourceSchema,
);

export type AWSVerifiedAccessTrustProviderOutputs =
  typeof AWSVerifiedAccessTrustProviderOutputsSchema.Type;

export const AWSVerifiedAccessTrustProviderOutputsSchema = Schema.Struct({
  VerifiedAccessTrustProviderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Web Services Verified Access trust provider.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The creation time." }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The last updated time." }),
  ),
});

export type AWSVerifiedAccessTrustProviderRequest =
  typeof AWSVerifiedAccessTrustProviderRequestSchema.Type;

export const AWSVerifiedAccessTrustProviderRequestSchema =
  ResourceInputProperties;

/**
 * The AWSVerifiedAccessTrustProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVerifiedAccessTrustProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("verifiedaccesstrustprovider"),
});

/**
 * The AWSVerifiedAccessTrustProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVerifiedAccessTrustProviderResource<
  Props = AWSVerifiedAccessTrustProviderProps,
> extends ResourceDeclaration<
  typeof AWSVerifiedAccessTrustProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The VerifiedAccessTrustProviderId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerifiedAccessTrustProviderId() {
    return this.readOutput(
      "VerifiedAccessTrustProviderId",
      Schema.requiredKey(
        AWSVerifiedAccessTrustProviderOutputsSchema.fields
          .VerifiedAccessTrustProviderId,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSVerifiedAccessTrustProviderOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSVerifiedAccessTrustProviderOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSVerifiedAccessTrustProviderOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVerifiedAccessTrustProviderOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVerifiedAccessTrustProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVerifiedAccessTrustProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSVerifiedAccessTrustProviderResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVerifiedAccessTrustProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVerifiedAccessTrustProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVerifiedAccessTrustProviderResource(fields);
}

/**
 * The AWSVerifiedAccessTrustProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVerifiedAccessTrustProvider = Effect.fn(
  "AWSVerifiedAccessTrustProvider",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVerifiedAccessTrustProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSVerifiedAccessTrustProviderPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVerifiedAccessTrustProviderResourceTypeSchema,
    {
      propsSchema: AWSVerifiedAccessTrustProviderPropsSchema,
      requestSchema: AWSVerifiedAccessTrustProviderRequestSchema,
      outputsSchema: AWSVerifiedAccessTrustProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVerifiedAccessTrustProviderResource =
    createAWSVerifiedAccessTrustProviderDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
