import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeSubscriptionPropsEntity } from "../resourceInputs/StripeSubscriptionPropsEntitySchema.js";
import type { StripeSubscriptionProps } from "../resourceInputs/StripeSubscriptionPropsSchema.js";
import {
  type StripeSubscriptionOutputs,
  StripeSubscriptionOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetSubscriptionsSubscriptionExposedIdInput,
  GetSubscriptionsSubscriptionExposedIdOutput,
} from "@nomoss/stripe-sdk/subscriptions";
import {
  GetSubscriptionsSubscriptionExposedIdOperation,
  PostSubscriptionsInput,
  PostSubscriptionsOperation,
  type PostSubscriptionsOutput,
  PostSubscriptionsSubscriptionExposedIdInput,
  PostSubscriptionsSubscriptionExposedIdOperation,
  type PostSubscriptionsSubscriptionExposedIdOutput,
} from "@nomoss/stripe-sdk/subscriptions";

/**
 * The projectStripeSubscriptionOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeSubscriptionOutputs(
  state: Pick<PostSubscriptionsOutput, "id">,
): StripeSubscriptionOutputs {
  const outputs: StripeSubscriptionOutputs = {
    SubscriptionId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeSubscriptionReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeSubscriptionReadInput(
  outputs: StripeSubscriptionOutputs,
): GetSubscriptionsSubscriptionExposedIdInput {
  const input: GetSubscriptionsSubscriptionExposedIdInput = {
    subscription_exposed_id: outputs.SubscriptionId,
  };

  return input;
}

/**
 * The StripeSubscriptionResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeSubscriptionResourceClient extends Context.Service<StripeSubscriptionResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Subscription/StripeSubscriptionResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeSubscription.create")(function* (
        props: StripeSubscriptionProps,
      ) {
        const input: PostSubscriptionsInput = yield* Schema.decodeUnknownEffect(
          PostSubscriptionsInput,
        )(props);
        const created: PostSubscriptionsOutput = yield* client.invoke(
          PostSubscriptionsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeSubscription.read")(function* (
        outputs: StripeSubscriptionOutputs,
      ) {
        const input: GetSubscriptionsSubscriptionExposedIdInput =
          bindStripeSubscriptionReadInput(outputs);
        const observed: GetSubscriptionsSubscriptionExposedIdOutput =
          yield* client.invoke(
            GetSubscriptionsSubscriptionExposedIdOperation,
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
      const update = Effect.fn("StripeSubscription.update")(function* (
        outputs: StripeSubscriptionOutputs,
        changes: Omit<
          PostSubscriptionsSubscriptionExposedIdInput,
          "subscription_exposed_id"
        >,
      ) {
        const input: PostSubscriptionsSubscriptionExposedIdInput =
          yield* Schema.decodeEffect(
            PostSubscriptionsSubscriptionExposedIdInput,
          )({
            ...changes,
            subscription_exposed_id: outputs.SubscriptionId,
          });
        const changed: PostSubscriptionsSubscriptionExposedIdOutput =
          yield* client.invoke(
            PostSubscriptionsSubscriptionExposedIdOperation,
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

export const stripeSubscriptionResourceClientLayer = Layer.effect(
  StripeSubscriptionResourceClient,
  StripeSubscriptionResourceClient.make,
);
/**
 * The StripeSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("subscription"),
});

/**
 * The StripeSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeSubscriptionResource<
  Props = StripeSubscriptionPropsEntity,
> extends ResourceDeclaration<
  typeof StripeSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubscriptionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriptionId() {
    return this.readOutput(
      "SubscriptionId",
      StripeSubscriptionOutputsSchema.fields.SubscriptionId,
    );
  }
}

/**
 * The createStripeSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeSubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeSubscriptionResource(fields);
}
