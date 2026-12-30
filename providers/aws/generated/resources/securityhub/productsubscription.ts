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
  new globalThis.RegExp("arn:aws\\S*:securityhub:\\S*", "u"),
);

const ResourceInputProperties = Schema.Struct({
  ProductArn: Schema.String.annotate({
    description: "The generic ARN of the product being subscribed to",
  }).check(resourcePattern_1),
});

export type AWSProductSubscriptionProps =
  typeof AWSProductSubscriptionPropsSchema.Type;

export const AWSProductSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "productsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ProductArn"]],
    },
    primaryIdentifier: ["/properties/ProductSubscriptionArn"],
  });

export const AWSProductSubscriptionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProductSubscriptionResourceSchema,
);

export type AWSProductSubscriptionOutputs =
  typeof AWSProductSubscriptionOutputsSchema.Type;

export const AWSProductSubscriptionOutputsSchema = Schema.Struct({
  ProductSubscriptionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the product subscription for the account",
    }).check(resourcePattern_1),
  ),
});

export type AWSProductSubscriptionRequest =
  typeof AWSProductSubscriptionRequestSchema.Type;

export const AWSProductSubscriptionRequestSchema = ResourceInputProperties;

/**
 * The AWSProductSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProductSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("productsubscription"),
});

/**
 * The AWSProductSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProductSubscriptionResource<
  Props = AWSProductSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSProductSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProductSubscriptionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductSubscriptionArn() {
    return this.readOutput(
      "ProductSubscriptionArn",
      Schema.requiredKey(
        AWSProductSubscriptionOutputsSchema.fields.ProductSubscriptionArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProductSubscriptionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSProductSubscriptionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSProductSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProductSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProductSubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProductSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProductSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProductSubscriptionResource(fields);
}

/**
 * The AWSProductSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProductSubscription = Effect.fn("AWSProductSubscription")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProductSubscriptionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProductSubscriptionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProductSubscriptionResourceTypeSchema,
      {
        propsSchema: AWSProductSubscriptionPropsSchema,
        requestSchema: AWSProductSubscriptionRequestSchema,
        outputsSchema: AWSProductSubscriptionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProductSubscriptionResource =
      createAWSProductSubscriptionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
