import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPayoutsPayoutInput,
  GetPayoutsPayoutOutput,
} from "@nomoss/stripe-sdk/payouts";
import {
  GetPayoutsPayoutOperation,
  PostPayoutsInput,
  PostPayoutsOperation,
  type PostPayoutsOutput,
  PostPayoutsPayoutInput,
  PostPayoutsPayoutOperation,
  type PostPayoutsPayoutOutput,
} from "@nomoss/stripe-sdk/payouts";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripePayoutPropsEntity } from "../resourceInputs/StripePayoutPropsEntitySchema.js";
import type { StripePayoutProps } from "../resourceInputs/StripePayoutPropsSchema.js";
import {
  type StripePayoutOutputs,
  StripePayoutOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePayoutOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePayoutOutputs(
  state: Pick<PostPayoutsOutput, "id">,
): StripePayoutOutputs {
  const outputs: StripePayoutOutputs = {
    PayoutId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePayoutReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePayoutReadInput(
  outputs: StripePayoutOutputs,
): GetPayoutsPayoutInput {
  const input: GetPayoutsPayoutInput = {
    payout: outputs.PayoutId,
  };

  return input;
}

/**
 * The StripePayoutResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePayoutResourceClient extends Context.Service<StripePayoutResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Payout/StripePayoutResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePayout.create")(function* (
        props: StripePayoutProps,
      ) {
        const input: PostPayoutsInput =
          yield* Schema.decodeUnknownEffect(PostPayoutsInput)(props);
        const created: PostPayoutsOutput = yield* client.invoke(
          PostPayoutsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePayout.read")(function* (
        outputs: StripePayoutOutputs,
      ) {
        const input: GetPayoutsPayoutInput = bindStripePayoutReadInput(outputs);
        const observed: GetPayoutsPayoutOutput = yield* client.invoke(
          GetPayoutsPayoutOperation,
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
      const update = Effect.fn("StripePayout.update")(function* (
        outputs: StripePayoutOutputs,
        changes: Omit<PostPayoutsPayoutInput, "payout">,
      ) {
        const input: PostPayoutsPayoutInput = yield* Schema.decodeEffect(
          PostPayoutsPayoutInput,
        )({
          ...changes,
          payout: outputs.PayoutId,
        });
        const changed: PostPayoutsPayoutOutput = yield* client.invoke(
          PostPayoutsPayoutOperation,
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

export const stripePayoutResourceClientLayer = Layer.effect(
  StripePayoutResourceClient,
  StripePayoutResourceClient.make,
);
/**
 * The StripePayoutResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePayoutResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("payout"),
});

/**
 * The StripePayoutResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePayoutResource<
  Props = StripePayoutPropsEntity,
> extends ResourceDeclaration<
  typeof StripePayoutResourceTypeSchema.Type,
  Props
> {
  /**
   * The PayoutId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PayoutId() {
    return this.readOutput(
      "PayoutId",
      StripePayoutOutputsSchema.fields.PayoutId,
    );
  }
}

/**
 * The createStripePayoutDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePayoutDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePayoutResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePayoutResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePayoutResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePayoutResource(fields);
}
