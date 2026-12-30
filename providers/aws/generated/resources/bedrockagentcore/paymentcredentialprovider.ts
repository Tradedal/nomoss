// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):secretsmanager:[A-Za-z0-9-]{1,64}:[0-9]{12}:secret:[a-zA-Z0-9-_/+=.@!]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):(acps|bedrock-agentcore):[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/paymentcredentialprovider\\/[a-zA-Z0-9_.-]+$",
    "u",
  ),
);

const PaymentCredentialProviderVendorType = Schema.Literals([
  "CoinbaseCDP",
  "StripePrivy",
]).annotate({
  description: "Supported vendor types for payment providers",
  identifier: "PaymentCredentialProviderVendorType",
});

const SecretSourceType = Schema.Literals(["MANAGED", "EXTERNAL"]).annotate({
  description:
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  identifier: "SecretSourceType",
});

const SecretReference = Schema.Struct({
  SecretId: Schema.String.annotate({
    description: "The ID or ARN of the secret in AWS Secrets Manager",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  JsonKey: Schema.String.annotate({
    description:
      "The JSON key within the secret that contains the credential value",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  identifier: "SecretReference",
});

const CoinbaseCdpConfigurationInput = Schema.Struct({
  ApiKeyId: Schema.String.annotate({
    description: "The Coinbase CDP API key ID",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ApiKeySecret: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Coinbase CDP API key secret",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ApiKeySecretSource: Schema.optionalKey(SecretSourceType),
  ApiKeySecretConfig: Schema.optionalKey(SecretReference),
  WalletSecret: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Coinbase CDP wallet secret",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  WalletSecretSource: Schema.optionalKey(SecretSourceType),
  WalletSecretConfig: Schema.optionalKey(SecretReference),
}).annotate({
  description: "Coinbase CDP configuration with API credentials",
  identifier: "CoinbaseCdpConfigurationInput",
});

const StripePrivyConfigurationInput = Schema.Struct({
  AppId: Schema.String.annotate({
    description: "The app ID provided by Privy",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  AppSecret: Schema.optionalKey(
    Schema.String.annotate({
      description: "The app secret provided by Privy",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  AppSecretSource: Schema.optionalKey(SecretSourceType),
  AppSecretConfig: Schema.optionalKey(SecretReference),
  AuthorizationPrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The authorization private key for the Stripe Privy integration",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  AuthorizationPrivateKeySource: Schema.optionalKey(SecretSourceType),
  AuthorizationPrivateKeyConfig: Schema.optionalKey(SecretReference),
  AuthorizationId: Schema.String.annotate({
    description: "The authorization ID for the Stripe Privy integration",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
}).annotate({
  description: "Stripe Privy configuration with credentials",
  identifier: "StripePrivyConfigurationInput",
});

const PaymentProviderConfigurationInput = Schema.Struct({
  CoinbaseCdpConfiguration: Schema.optionalKey(CoinbaseCdpConfigurationInput),
  StripePrivyConfiguration: Schema.optionalKey(StripePrivyConfigurationInput),
}).annotate({
  description:
    "Provider configuration input containing secrets for creation/update",
  identifier: "PaymentProviderConfigurationInput",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Unique name for the payment credential provider",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  CredentialProviderVendor: PaymentCredentialProviderVendorType,
  ProviderConfigurationInput: Schema.optionalKey(
    PaymentProviderConfigurationInput,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags for the payment credential provider" })
      .check(Schema.isMaxLength(50)),
  ),
});

const SecretInfo = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "The ARN of the secret in AWS Secrets Manager",
  }).check(resourcePattern_3),
}).annotate({
  description: "Contains information about a secret in AWS Secrets Manager",
  identifier: "SecretInfo",
});

const CoinbaseCdpConfigurationOutput = Schema.Struct({
  ApiKeyId: Schema.String.annotate({
    description: "The Coinbase CDP API key ID",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ApiKeySecretArn: SecretInfo,
  ApiKeySecretJsonKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON key within the secret that contains the API key secret value",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ApiKeySecretSource: Schema.optionalKey(SecretSourceType),
  WalletSecretArn: Schema.optionalKey(SecretInfo),
  WalletSecretJsonKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON key within the secret that contains the wallet secret value",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  WalletSecretSource: Schema.optionalKey(SecretSourceType),
}).annotate({
  description: "Coinbase CDP configuration output with secret ARNs",
  identifier: "CoinbaseCdpConfigurationOutput",
});

const StripePrivyConfigurationOutput = Schema.Struct({
  AppId: Schema.String.annotate({
    description: "The app ID provided by Privy",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  AppSecretArn: SecretInfo,
  AppSecretJsonKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON key within the secret that contains the app secret value",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  AppSecretSource: Schema.optionalKey(SecretSourceType),
  AuthorizationPrivateKeyArn: SecretInfo,
  AuthorizationPrivateKeyJsonKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON key within the secret that contains the authorization private key value",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  AuthorizationPrivateKeySource: Schema.optionalKey(SecretSourceType),
  AuthorizationId: Schema.String.annotate({
    description: "The authorization ID for the Stripe Privy integration",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
}).annotate({
  description: "Stripe Privy configuration output with secret ARNs",
  identifier: "StripePrivyConfigurationOutput",
});

const PaymentProviderConfigurationOutput = Schema.Struct({
  CoinbaseCdpConfiguration: Schema.optionalKey(CoinbaseCdpConfigurationOutput),
  StripePrivyConfiguration: Schema.optionalKey(StripePrivyConfigurationOutput),
}).annotate({
  description:
    "Provider configuration output containing secret ARNs (no raw secrets)",
  identifier: "PaymentProviderConfigurationOutput",
});

export type AWSPaymentCredentialProviderProps =
  typeof AWSPaymentCredentialProviderPropsSchema.Type;

export const AWSPaymentCredentialProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "paymentcredentialprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/CredentialProviderArn"],
  });

export const AWSPaymentCredentialProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPaymentCredentialProviderResourceSchema,
);

export type AWSPaymentCredentialProviderOutputs =
  typeof AWSPaymentCredentialProviderOutputsSchema.Type;

export const AWSPaymentCredentialProviderOutputsSchema = Schema.Struct({
  CredentialProviderArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the payment credential provider",
    }).check(resourcePattern_4),
  ),
  ProviderConfigurationOutput: Schema.optionalKey(
    PaymentProviderConfigurationOutput,
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the credential provider was created",
      format: "date-time",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the credential provider was last updated",
      format: "date-time",
    }),
  ),
});

export type AWSPaymentCredentialProviderRequest =
  typeof AWSPaymentCredentialProviderRequestSchema.Type;

export const AWSPaymentCredentialProviderRequestSchema =
  ResourceInputProperties;

/**
 * The AWSPaymentCredentialProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPaymentCredentialProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("paymentcredentialprovider"),
});

/**
 * The AWSPaymentCredentialProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPaymentCredentialProviderResource<
  Props = AWSPaymentCredentialProviderProps,
> extends ResourceDeclaration<
  typeof AWSPaymentCredentialProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The CredentialProviderArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CredentialProviderArn() {
    return this.readOutput(
      "CredentialProviderArn",
      Schema.requiredKey(
        AWSPaymentCredentialProviderOutputsSchema.fields.CredentialProviderArn,
      ),
    );
  }
  /**
   * The ProviderConfigurationOutput getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProviderConfigurationOutput() {
    return this.readOutput(
      "ProviderConfigurationOutput",
      Schema.requiredKey(
        AWSPaymentCredentialProviderOutputsSchema.fields
          .ProviderConfigurationOutput,
      ),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(
        AWSPaymentCredentialProviderOutputsSchema.fields.CreatedTime,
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
        AWSPaymentCredentialProviderOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPaymentCredentialProviderOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPaymentCredentialProviderOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPaymentCredentialProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPaymentCredentialProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSPaymentCredentialProviderResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPaymentCredentialProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPaymentCredentialProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPaymentCredentialProviderResource(fields);
}

/**
 * The AWSPaymentCredentialProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPaymentCredentialProvider = Effect.fn(
  "AWSPaymentCredentialProvider",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPaymentCredentialProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSPaymentCredentialProviderPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPaymentCredentialProviderResourceTypeSchema,
    {
      propsSchema: AWSPaymentCredentialProviderPropsSchema,
      requestSchema: AWSPaymentCredentialProviderRequestSchema,
      outputsSchema: AWSPaymentCredentialProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPaymentCredentialProviderResource =
    createAWSPaymentCredentialProviderDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
