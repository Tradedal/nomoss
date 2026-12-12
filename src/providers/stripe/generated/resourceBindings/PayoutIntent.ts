import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2MoneyManagementPayoutIntentsIdInput,
  GetV2MoneyManagementPayoutIntentsIdOutput,
} from "@nomoss/stripe-sdk/moneyManagementPayoutIntents";
import {
  GetV2MoneyManagementPayoutIntentsIdOperation,
  PostV2MoneyManagementPayoutIntentsIdInput,
  PostV2MoneyManagementPayoutIntentsIdOperation,
  type PostV2MoneyManagementPayoutIntentsIdOutput,
  PostV2MoneyManagementPayoutIntentsInput,
  PostV2MoneyManagementPayoutIntentsOperation,
  type PostV2MoneyManagementPayoutIntentsOutput,
} from "@nomoss/stripe-sdk/moneyManagementPayoutIntents";
import type { StripePayoutIntentPropsEntity } from "../resourceInputs/StripePayoutIntentPropsEntitySchema.js";
import type { StripePayoutIntentProps } from "../resourceInputs/StripePayoutIntentPropsSchema.js";
import {
  type StripePayoutIntentOutputs,
  StripePayoutIntentOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePayoutIntentOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePayoutIntentOutputs(
  state: Pick<PostV2MoneyManagementPayoutIntentsOutput, "id">,
): StripePayoutIntentOutputs {
  const outputs: StripePayoutIntentOutputs = {
    PayoutIntentId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePayoutIntentReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePayoutIntentReadInput(
  outputs: StripePayoutIntentOutputs,
): GetV2MoneyManagementPayoutIntentsIdInput {
  const input: GetV2MoneyManagementPayoutIntentsIdInput = {
    id: outputs.PayoutIntentId,
  };

  return input;
}

/**
 * The StripePayoutIntentResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePayoutIntentResourceClient extends Context.Service<StripePayoutIntentResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/PayoutIntent/StripePayoutIntentResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePayoutIntent.create")(function* (
        props: StripePayoutIntentProps,
      ) {
        const input: PostV2MoneyManagementPayoutIntentsInput =
          yield* Schema.decodeUnknownEffect(
            PostV2MoneyManagementPayoutIntentsInput,
          )(props);
        const created: PostV2MoneyManagementPayoutIntentsOutput =
          yield* client.invoke(
            PostV2MoneyManagementPayoutIntentsOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePayoutIntent.read")(function* (
        outputs: StripePayoutIntentOutputs,
      ) {
        const input: GetV2MoneyManagementPayoutIntentsIdInput =
          bindStripePayoutIntentReadInput(outputs);
        const observed: GetV2MoneyManagementPayoutIntentsIdOutput =
          yield* client.invoke(
            GetV2MoneyManagementPayoutIntentsIdOperation,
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
      const update = Effect.fn("StripePayoutIntent.update")(function* (
        outputs: StripePayoutIntentOutputs,
        changes: Omit<PostV2MoneyManagementPayoutIntentsIdInput, "id">,
      ) {
        const input: PostV2MoneyManagementPayoutIntentsIdInput =
          yield* Schema.decodeEffect(PostV2MoneyManagementPayoutIntentsIdInput)(
            {
              ...changes,
              id: outputs.PayoutIntentId,
            },
          );
        const changed: PostV2MoneyManagementPayoutIntentsIdOutput =
          yield* client.invoke(
            PostV2MoneyManagementPayoutIntentsIdOperation,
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

export const stripePayoutIntentResourceClientLayer = Layer.effect(
  StripePayoutIntentResourceClient,
  StripePayoutIntentResourceClient.make,
);
/**
 * The StripePayoutIntentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePayoutIntentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("money_management"),
  resource: Schema.tag("payout-intent"),
});

/**
 * The StripePayoutIntentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePayoutIntentResource<
  Props = StripePayoutIntentPropsEntity,
> extends ResourceDeclaration<
  typeof StripePayoutIntentResourceTypeSchema.Type,
  Props
> {
  /**
   * The PayoutIntentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PayoutIntentId() {
    return this.readOutput(
      "PayoutIntentId",
      StripePayoutIntentOutputsSchema.fields.PayoutIntentId,
    );
  }
}

/**
 * The createStripePayoutIntentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePayoutIntentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePayoutIntentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePayoutIntentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePayoutIntentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePayoutIntentResource(fields);
}
