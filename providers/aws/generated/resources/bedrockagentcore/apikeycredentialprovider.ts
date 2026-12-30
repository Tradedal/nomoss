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
    "^arn:(aws|aws-us-gov):secretsmanager:[A-Za-z0-9-]{1,64}:[0-9]{12}:secret:[a-zA-Z0-9-_/+=.@!]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov):bedrock-agentcore:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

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
    description: "The name of the API key credential provider",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  ApiKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "The API key to use for authentication",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(65536)),
  ),
  ApiKeySecretConfig: Schema.optionalKey(SecretReference),
  ApiKeySecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]).annotate({
      description:
        "The source of the API key secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "Tags to assign to the API key credential provider",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

const ApiKeySecretArn = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "The ARN of the secret in AWS Secrets Manager",
  }).check(resourcePattern_3),
}).annotate({
  description:
    "Contains information about the API key secret in AWS Secrets Manager",
  identifier: "ApiKeySecretArn",
});

export type AWSApiKeyCredentialProviderProps =
  typeof AWSApiKeyCredentialProviderPropsSchema.Type;

export const AWSApiKeyCredentialProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "apikeycredentialprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/CredentialProviderArn"],
  });

export const AWSApiKeyCredentialProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApiKeyCredentialProviderResourceSchema,
);

export type AWSApiKeyCredentialProviderOutputs =
  typeof AWSApiKeyCredentialProviderOutputsSchema.Type;

export const AWSApiKeyCredentialProviderOutputsSchema = Schema.Struct({
  CredentialProviderArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the API key credential provider",
    }).check(resourcePattern_4),
  ),
  ApiKeySecretArn: Schema.optionalKey(ApiKeySecretArn),
  ApiKeySecretJsonKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON key within the secret that contains the API key value",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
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

export type AWSApiKeyCredentialProviderRequest =
  typeof AWSApiKeyCredentialProviderRequestSchema.Type;

export const AWSApiKeyCredentialProviderRequestSchema = ResourceInputProperties;

/**
 * The AWSApiKeyCredentialProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApiKeyCredentialProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("apikeycredentialprovider"),
});

/**
 * The AWSApiKeyCredentialProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApiKeyCredentialProviderResource<
  Props = AWSApiKeyCredentialProviderProps,
> extends ResourceDeclaration<
  typeof AWSApiKeyCredentialProviderResourceTypeSchema.Type,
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
        AWSApiKeyCredentialProviderOutputsSchema.fields.CredentialProviderArn,
      ),
    );
  }
  /**
   * The ApiKeySecretArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiKeySecretArn() {
    return this.readOutput(
      "ApiKeySecretArn",
      Schema.requiredKey(
        AWSApiKeyCredentialProviderOutputsSchema.fields.ApiKeySecretArn,
      ),
    );
  }
  /**
   * The ApiKeySecretJsonKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiKeySecretJsonKey() {
    return this.readOutput(
      "ApiKeySecretJsonKey",
      Schema.requiredKey(
        AWSApiKeyCredentialProviderOutputsSchema.fields.ApiKeySecretJsonKey,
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
        AWSApiKeyCredentialProviderOutputsSchema.fields.CreatedTime,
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
        AWSApiKeyCredentialProviderOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSApiKeyCredentialProviderOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApiKeyCredentialProviderOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApiKeyCredentialProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApiKeyCredentialProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApiKeyCredentialProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiKeyCredentialProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApiKeyCredentialProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApiKeyCredentialProviderResource(fields);
}

/**
 * The AWSApiKeyCredentialProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApiKeyCredentialProvider = Effect.fn(
  "AWSApiKeyCredentialProvider",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApiKeyCredentialProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSApiKeyCredentialProviderPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApiKeyCredentialProviderResourceTypeSchema,
    {
      propsSchema: AWSApiKeyCredentialProviderPropsSchema,
      requestSchema: AWSApiKeyCredentialProviderRequestSchema,
      outputsSchema: AWSApiKeyCredentialProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApiKeyCredentialProviderResource =
    createAWSApiKeyCredentialProviderDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
