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
  new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_.:/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^.+\\/\\.well-known\\/openid-configuration$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]{0,47}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:payment-manager\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$", "u"),
);

const PaymentsAuthorizerType = Schema.Literals([
  "CUSTOM_JWT",
  "AWS_IAM",
]).annotate({ identifier: "PaymentsAuthorizerType" });

const ClaimMatchValueType = Schema.Struct({
  MatchValueString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
  MatchValueStringList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_1,
      ),
    ),
  ),
}).annotate({ identifier: "ClaimMatchValueType" });

const AuthorizingClaimMatchValueType = Schema.Struct({
  ClaimMatchValue: ClaimMatchValueType,
  ClaimMatchOperator: Schema.Literals(["EQUALS", "CONTAINS", "CONTAINS_ANY"]),
}).annotate({ identifier: "AuthorizingClaimMatchValueType" });

const CustomClaimValidationType = Schema.Struct({
  InboundTokenClaimName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  InboundTokenClaimValueType: Schema.Literals(["STRING", "STRING_ARRAY"]),
  AuthorizingClaimMatchValue: AuthorizingClaimMatchValueType,
}).annotate({ identifier: "CustomClaimValidationType" });

const CustomJWTAuthorizerConfiguration = Schema.Struct({
  DiscoveryUrl: Schema.String.check(resourcePattern_3),
  AllowedAudience: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  ),
  AllowedClients: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  ),
  AllowedScopes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_4,
      ),
    ).check(Schema.isMinLength(1)),
  ),
  CustomClaims: Schema.optionalKey(
    Schema.Array(CustomClaimValidationType).check(Schema.isMinLength(1)),
  ),
}).annotate({ identifier: "CustomJWTAuthorizerConfiguration" });

const AuthorizerConfiguration = Schema.Struct({
  CustomJWTAuthorizer: CustomJWTAuthorizerConfiguration,
}).annotate({ identifier: "AuthorizerConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the payment manager",
  }).check(resourcePattern_5),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the payment manager",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(4096),
      resourcePattern_6,
    ),
  ),
  AuthorizerType: PaymentsAuthorizerType,
  AuthorizerConfiguration: Schema.optionalKey(AuthorizerConfiguration),
  RoleArn: Schema.String.annotate({
    description: "The ARN of the IAM role for the payment manager",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags to assign to the payment manager" })
      .check(Schema.isMaxLength(50)),
  ),
});

const PaymentManagerStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "DELETING",
  "READY",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "DELETE_FAILED",
]).annotate({ identifier: "PaymentManagerStatus" });

const WorkloadIdentityDetails = Schema.Struct({
  WorkloadIdentityArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({ identifier: "WorkloadIdentityDetails" });

export type AWSPaymentManagerProps = typeof AWSPaymentManagerPropsSchema.Type;

export const AWSPaymentManagerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "paymentmanager",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["AuthorizerType"], ["AuthorizerConfiguration"]],
    },
    primaryIdentifier: ["/properties/PaymentManagerArn"],
  });

export const AWSPaymentManagerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPaymentManagerResourceSchema,
);

export type AWSPaymentManagerOutputs =
  typeof AWSPaymentManagerOutputsSchema.Type;

export const AWSPaymentManagerOutputsSchema = Schema.Struct({
  PaymentManagerArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the payment manager",
    }).check(resourcePattern_8),
  ),
  PaymentManagerId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the payment manager",
    }).check(resourcePattern_9),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the payment manager was created",
      format: "date-time",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the payment manager was last updated",
      format: "date-time",
    }),
  ),
  Status: Schema.optionalKey(PaymentManagerStatus),
  WorkloadIdentityDetails: Schema.optionalKey(WorkloadIdentityDetails),
});

export type AWSPaymentManagerRequest =
  typeof AWSPaymentManagerRequestSchema.Type;

export const AWSPaymentManagerRequestSchema = ResourceInputProperties;

/**
 * The AWSPaymentManagerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPaymentManagerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("paymentmanager"),
});

/**
 * The AWSPaymentManagerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPaymentManagerResource<
  Props = AWSPaymentManagerProps,
> extends ResourceDeclaration<
  typeof AWSPaymentManagerResourceTypeSchema.Type,
  Props
> {
  /**
   * The PaymentManagerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentManagerArn() {
    return this.readOutput(
      "PaymentManagerArn",
      Schema.requiredKey(
        AWSPaymentManagerOutputsSchema.fields.PaymentManagerArn,
      ),
    );
  }
  /**
   * The PaymentManagerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentManagerId() {
    return this.readOutput(
      "PaymentManagerId",
      Schema.requiredKey(
        AWSPaymentManagerOutputsSchema.fields.PaymentManagerId,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPaymentManagerOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSPaymentManagerOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSPaymentManagerOutputsSchema.fields.Status),
    );
  }
  /**
   * The WorkloadIdentityDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkloadIdentityDetails() {
    return this.readOutput(
      "WorkloadIdentityDetails",
      Schema.requiredKey(
        AWSPaymentManagerOutputsSchema.fields.WorkloadIdentityDetails,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPaymentManagerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPaymentManagerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPaymentManagerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPaymentManagerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPaymentManagerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPaymentManagerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPaymentManagerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPaymentManagerResource(fields);
}

/**
 * The AWSPaymentManager function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPaymentManager = Effect.fn("AWSPaymentManager")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPaymentManagerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPaymentManagerPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPaymentManagerResourceTypeSchema,
      {
        propsSchema: AWSPaymentManagerPropsSchema,
        requestSchema: AWSPaymentManagerRequestSchema,
        outputsSchema: AWSPaymentManagerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPaymentManagerResource =
      createAWSPaymentManagerDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
