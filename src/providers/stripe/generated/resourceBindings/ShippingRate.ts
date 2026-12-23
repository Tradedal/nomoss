import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetShippingRatesShippingRateTokenInput,
  GetShippingRatesShippingRateTokenOutput,
} from "@nomoss/stripe-sdk/shippingRates";
import {
  GetShippingRatesShippingRateTokenOperation,
  PostShippingRatesInput,
  PostShippingRatesOperation,
  type PostShippingRatesOutput,
  PostShippingRatesShippingRateTokenInput,
  PostShippingRatesShippingRateTokenOperation,
  type PostShippingRatesShippingRateTokenOutput,
} from "@nomoss/stripe-sdk/shippingRates";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeShippingRatePropsEntity } from "../resourceInputs/StripeShippingRatePropsEntitySchema.js";
import type { StripeShippingRateProps } from "../resourceInputs/StripeShippingRatePropsSchema.js";
import {
  type StripeShippingRateOutputs,
  StripeShippingRateOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeShippingRateOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeShippingRateOutputs(
  state: Pick<PostShippingRatesOutput, "id">,
): StripeShippingRateOutputs {
  const outputs: StripeShippingRateOutputs = {
    ShippingRateId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeShippingRateReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeShippingRateReadInput(
  outputs: StripeShippingRateOutputs,
): GetShippingRatesShippingRateTokenInput {
  const input: GetShippingRatesShippingRateTokenInput = {
    shipping_rate_token: outputs.ShippingRateId,
  };

  return input;
}

/**
 * The StripeShippingRateResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeShippingRateResourceClient extends Context.Service<StripeShippingRateResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ShippingRate/StripeShippingRateResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeShippingRate.create")(function* (
        props: StripeShippingRateProps,
      ) {
        const input: PostShippingRatesInput = yield* Schema.decodeUnknownEffect(
          PostShippingRatesInput,
        )(props);
        const created: PostShippingRatesOutput = yield* client.invoke(
          PostShippingRatesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeShippingRate.read")(function* (
        outputs: StripeShippingRateOutputs,
      ) {
        const input: GetShippingRatesShippingRateTokenInput =
          bindStripeShippingRateReadInput(outputs);
        const observed: GetShippingRatesShippingRateTokenOutput =
          yield* client.invoke(
            GetShippingRatesShippingRateTokenOperation,
            input,
          );
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeShippingRate.update")(function* (
        outputs: StripeShippingRateOutputs,
        changes: Omit<
          PostShippingRatesShippingRateTokenInput,
          "shipping_rate_token"
        >,
      ) {
        const input: PostShippingRatesShippingRateTokenInput =
          yield* Schema.decodeEffect(PostShippingRatesShippingRateTokenInput)({
            ...changes,
            shipping_rate_token: outputs.ShippingRateId,
          });
        const changed: PostShippingRatesShippingRateTokenOutput =
          yield* client.invoke(
            PostShippingRatesShippingRateTokenOperation,
            input,
          );
        return changed;
      });

      return {
        create,
        read,
        update,
      };
    }),
  },
) {}

export const stripeShippingRateResourceClientLayer = Layer.effect(
  StripeShippingRateResourceClient,
  StripeShippingRateResourceClient.make,
);
/**
 * The StripeShippingRateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeShippingRateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("shipping-rate"),
});

/**
 * The StripeShippingRateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeShippingRateResource<
  Props = StripeShippingRatePropsEntity,
> extends ResourceDeclaration<
  typeof StripeShippingRateResourceTypeSchema.Type,
  Props
> {
  /**
   * The ShippingRateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ShippingRateId() {
    return this.readOutput(
      "ShippingRateId",
      StripeShippingRateOutputsSchema.fields.ShippingRateId,
    );
  }
}

/**
 * The createStripeShippingRateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeShippingRateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeShippingRateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeShippingRateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeShippingRateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeShippingRateResource(fields);
}
