import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPaymentIntentsIntentInput,
  GetPaymentIntentsIntentOutput,
} from "@nomoss/stripe-sdk/paymentIntents";
import {
  GetPaymentIntentsIntentOperation,
  PostPaymentIntentsInput,
  PostPaymentIntentsIntentInput,
  PostPaymentIntentsIntentOperation,
  type PostPaymentIntentsIntentOutput,
  PostPaymentIntentsOperation,
  type PostPaymentIntentsOutput,
} from "@nomoss/stripe-sdk/paymentIntents";
import type { StripePaymentIntentPropsEntity } from "../resourceInputs/StripePaymentIntentPropsEntitySchema.js";
import type { StripePaymentIntentProps } from "../resourceInputs/StripePaymentIntentPropsSchema.js";
import {
  type StripePaymentIntentOutputs,
  StripePaymentIntentOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePaymentIntentOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePaymentIntentOutputs(
  state: Pick<PostPaymentIntentsOutput, "id">,
): StripePaymentIntentOutputs {
  const outputs: StripePaymentIntentOutputs = {
    PaymentIntentId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePaymentIntentReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePaymentIntentReadInput(
  outputs: StripePaymentIntentOutputs,
): GetPaymentIntentsIntentInput {
  const input: GetPaymentIntentsIntentInput = {
    intent: outputs.PaymentIntentId,
  };

  return input;
}

/**
 * The StripePaymentIntentResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePaymentIntentResourceClient extends Context.Service<StripePaymentIntentResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/PaymentIntent/StripePaymentIntentResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePaymentIntent.create")(function* (
        props: StripePaymentIntentProps,
      ) {
        const input: PostPaymentIntentsInput =
          yield* Schema.decodeUnknownEffect(PostPaymentIntentsInput)(props);
        const created: PostPaymentIntentsOutput = yield* client.invoke(
          PostPaymentIntentsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePaymentIntent.read")(function* (
        outputs: StripePaymentIntentOutputs,
      ) {
        const input: GetPaymentIntentsIntentInput =
          bindStripePaymentIntentReadInput(outputs);
        const observed: GetPaymentIntentsIntentOutput = yield* client.invoke(
          GetPaymentIntentsIntentOperation,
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
      const update = Effect.fn("StripePaymentIntent.update")(function* (
        outputs: StripePaymentIntentOutputs,
        changes: Omit<PostPaymentIntentsIntentInput, "intent">,
      ) {
        const input: PostPaymentIntentsIntentInput = yield* Schema.decodeEffect(
          PostPaymentIntentsIntentInput,
        )({
          ...changes,
          intent: outputs.PaymentIntentId,
        });
        const changed: PostPaymentIntentsIntentOutput = yield* client.invoke(
          PostPaymentIntentsIntentOperation,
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

export const stripePaymentIntentResourceClientLayer = Layer.effect(
  StripePaymentIntentResourceClient,
  StripePaymentIntentResourceClient.make,
);
/**
 * The StripePaymentIntentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePaymentIntentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("payment-intent"),
});

/**
 * The StripePaymentIntentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePaymentIntentResource<
  Props = StripePaymentIntentPropsEntity,
> extends ResourceDeclaration<
  typeof StripePaymentIntentResourceTypeSchema.Type,
  Props
> {
  /**
   * The PaymentIntentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentIntentId() {
    return this.readOutput(
      "PaymentIntentId",
      StripePaymentIntentOutputsSchema.fields.PaymentIntentId,
    );
  }
}

/**
 * The createStripePaymentIntentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePaymentIntentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePaymentIntentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePaymentIntentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePaymentIntentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePaymentIntentResource(fields);
}
