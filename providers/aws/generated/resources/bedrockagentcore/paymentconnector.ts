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
  new globalThis.RegExp("^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:payment-manager\\/[a-z0-9-]+\\/connector\\/[a-z0-9-]+$",
    "u",
  ),
);

const PaymentConnectorType = Schema.Literals([
  "CoinbaseCDP",
  "StripePrivy",
]).annotate({ identifier: "PaymentConnectorType" });

const PaymentCredentialProviderConfiguration = Schema.Struct({
  CredentialProviderArn: Schema.String.annotate({
    description: "The ARN of the payment credential provider",
  }),
}).annotate({ identifier: "PaymentCredentialProviderConfiguration" });

const CredentialsProviderConfiguration = Schema.Struct({
  CoinbaseCDP: Schema.optionalKey(PaymentCredentialProviderConfiguration),
  StripePrivy: Schema.optionalKey(PaymentCredentialProviderConfiguration),
}).annotate({ identifier: "CredentialsProviderConfiguration" });

const ResourceInputProperties = Schema.Struct({
  PaymentManagerId: Schema.String.annotate({
    description: "The identifier of the parent payment manager",
  }).check(resourcePattern_1),
  ConnectorName: Schema.String.annotate({
    description: "The name of the payment connector",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the payment connector",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(4096),
      resourcePattern_3,
    ),
  ),
  ConnectorType: PaymentConnectorType,
  CredentialProviderConfigurations: Schema.Array(
    CredentialsProviderConfiguration,
  )
    .annotate({
      description: "The credential provider configurations for the connector",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
});

const PaymentConnectorStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "DELETING",
  "READY",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "DELETE_FAILED",
]).annotate({ identifier: "PaymentConnectorStatus" });

export type AWSPaymentConnectorProps =
  typeof AWSPaymentConnectorPropsSchema.Type;

export const AWSPaymentConnectorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "paymentconnector",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PaymentManagerId"], ["ConnectorName"]],
    },
    primaryIdentifier: ["/properties/PaymentConnectorArn"],
  });

export const AWSPaymentConnectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPaymentConnectorResourceSchema,
);

export type AWSPaymentConnectorOutputs =
  typeof AWSPaymentConnectorOutputsSchema.Type;

export const AWSPaymentConnectorOutputsSchema = Schema.Struct({
  PaymentConnectorId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the payment connector",
    }).check(resourcePattern_1),
  ),
  PaymentConnectorArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Synthetic ARN for the payment connector (used for engine resolution)",
    }).check(resourcePattern_4),
  ),
  ConnectorStatus: Schema.optionalKey(PaymentConnectorStatus),
  ConnectorCreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the connector was created",
      format: "date-time",
    }),
  ),
  ConnectorLastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the connector was last updated",
      format: "date-time",
    }),
  ),
});

export type AWSPaymentConnectorRequest =
  typeof AWSPaymentConnectorRequestSchema.Type;

export const AWSPaymentConnectorRequestSchema = ResourceInputProperties;

/**
 * The AWSPaymentConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPaymentConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("paymentconnector"),
});

/**
 * The AWSPaymentConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPaymentConnectorResource<
  Props = AWSPaymentConnectorProps,
> extends ResourceDeclaration<
  typeof AWSPaymentConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The PaymentConnectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentConnectorId() {
    return this.readOutput(
      "PaymentConnectorId",
      Schema.requiredKey(
        AWSPaymentConnectorOutputsSchema.fields.PaymentConnectorId,
      ),
    );
  }
  /**
   * The PaymentConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentConnectorArn() {
    return this.readOutput(
      "PaymentConnectorArn",
      Schema.requiredKey(
        AWSPaymentConnectorOutputsSchema.fields.PaymentConnectorArn,
      ),
    );
  }
  /**
   * The ConnectorStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorStatus() {
    return this.readOutput(
      "ConnectorStatus",
      Schema.requiredKey(
        AWSPaymentConnectorOutputsSchema.fields.ConnectorStatus,
      ),
    );
  }
  /**
   * The ConnectorCreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorCreatedAt() {
    return this.readOutput(
      "ConnectorCreatedAt",
      Schema.requiredKey(
        AWSPaymentConnectorOutputsSchema.fields.ConnectorCreatedAt,
      ),
    );
  }
  /**
   * The ConnectorLastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorLastUpdatedAt() {
    return this.readOutput(
      "ConnectorLastUpdatedAt",
      Schema.requiredKey(
        AWSPaymentConnectorOutputsSchema.fields.ConnectorLastUpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPaymentConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPaymentConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPaymentConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPaymentConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPaymentConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPaymentConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPaymentConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPaymentConnectorResource(fields);
}

/**
 * The AWSPaymentConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPaymentConnector = Effect.fn("AWSPaymentConnector")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPaymentConnectorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPaymentConnectorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPaymentConnectorResourceTypeSchema,
      {
        propsSchema: AWSPaymentConnectorPropsSchema,
        requestSchema: AWSPaymentConnectorRequestSchema,
        outputsSchema: AWSPaymentConnectorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPaymentConnectorResource =
      createAWSPaymentConnectorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
