import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeSubscriptionItemPropsEntity } from "../resourceInputs/StripeSubscriptionItemPropsEntitySchema.js";
import type { StripeSubscriptionItemProps } from "../resourceInputs/StripeSubscriptionItemPropsSchema.js";
import {
  type StripeSubscriptionItemOutputs,
  StripeSubscriptionItemOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetSubscriptionItemsItemInput,
  GetSubscriptionItemsItemOutput,
} from "@nomoss/stripe-sdk/subscriptionItems";
import {
  GetSubscriptionItemsItemOperation,
  PostSubscriptionItemsInput,
  PostSubscriptionItemsItemInput,
  PostSubscriptionItemsItemOperation,
  type PostSubscriptionItemsItemOutput,
  PostSubscriptionItemsOperation,
  type PostSubscriptionItemsOutput,
} from "@nomoss/stripe-sdk/subscriptionItems";

/**
 * The projectStripeSubscriptionItemOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeSubscriptionItemOutputs(
  state: Pick<PostSubscriptionItemsOutput, "id">,
): StripeSubscriptionItemOutputs {
  const outputs: StripeSubscriptionItemOutputs = {
    SubscriptionItemId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeSubscriptionItemReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeSubscriptionItemReadInput(
  outputs: StripeSubscriptionItemOutputs,
): GetSubscriptionItemsItemInput {
  const input: GetSubscriptionItemsItemInput = {
    item: outputs.SubscriptionItemId,
  };

  return input;
}

/**
 * The StripeSubscriptionItemResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeSubscriptionItemResourceClient extends Context.Service<StripeSubscriptionItemResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/SubscriptionItem/StripeSubscriptionItemResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeSubscriptionItem.create")(function* (
        props: StripeSubscriptionItemProps,
      ) {
        const input: PostSubscriptionItemsInput =
          yield* Schema.decodeUnknownEffect(PostSubscriptionItemsInput)(props);
        const created: PostSubscriptionItemsOutput = yield* client.invoke(
          PostSubscriptionItemsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeSubscriptionItem.read")(function* (
        outputs: StripeSubscriptionItemOutputs,
      ) {
        const input: GetSubscriptionItemsItemInput =
          bindStripeSubscriptionItemReadInput(outputs);
        const observed: GetSubscriptionItemsItemOutput = yield* client.invoke(
          GetSubscriptionItemsItemOperation,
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
      const update = Effect.fn("StripeSubscriptionItem.update")(function* (
        outputs: StripeSubscriptionItemOutputs,
        changes: Omit<PostSubscriptionItemsItemInput, "item">,
      ) {
        const input: PostSubscriptionItemsItemInput =
          yield* Schema.decodeEffect(PostSubscriptionItemsItemInput)({
            ...changes,
            item: outputs.SubscriptionItemId,
          });
        const changed: PostSubscriptionItemsItemOutput = yield* client.invoke(
          PostSubscriptionItemsItemOperation,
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

export const stripeSubscriptionItemResourceClientLayer = Layer.effect(
  StripeSubscriptionItemResourceClient,
  StripeSubscriptionItemResourceClient.make,
);
/**
 * The StripeSubscriptionItemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeSubscriptionItemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("subscription-item"),
});

/**
 * The StripeSubscriptionItemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeSubscriptionItemResource<
  Props = StripeSubscriptionItemPropsEntity,
> extends ResourceDeclaration<
  typeof StripeSubscriptionItemResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubscriptionItemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriptionItemId() {
    return this.readOutput(
      "SubscriptionItemId",
      StripeSubscriptionItemOutputsSchema.fields.SubscriptionItemId,
    );
  }
}

/**
 * The createStripeSubscriptionItemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeSubscriptionItemDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeSubscriptionItemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeSubscriptionItemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeSubscriptionItemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeSubscriptionItemResource(fields);
}
