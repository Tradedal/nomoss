import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetIssuingCardsCardInput,
  GetIssuingCardsCardOutput,
} from "@nomoss/stripe-sdk/issuingCards";
import {
  GetIssuingCardsCardOperation,
  PostIssuingCardsCardInput,
  PostIssuingCardsCardOperation,
  type PostIssuingCardsCardOutput,
  PostIssuingCardsInput,
  PostIssuingCardsOperation,
  type PostIssuingCardsOutput,
} from "@nomoss/stripe-sdk/issuingCards";
import type { StripeIssuingCardPropsEntity } from "../resourceInputs/StripeIssuingCardPropsEntitySchema.js";
import type { StripeIssuingCardProps } from "../resourceInputs/StripeIssuingCardPropsSchema.js";
import {
  type StripeIssuingCardOutputs,
  StripeIssuingCardOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeIssuingCardOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeIssuingCardOutputs(
  state: Pick<PostIssuingCardsOutput, "id">,
): StripeIssuingCardOutputs {
  const outputs: StripeIssuingCardOutputs = {
    IssuingCardId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeIssuingCardReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeIssuingCardReadInput(
  outputs: StripeIssuingCardOutputs,
): GetIssuingCardsCardInput {
  const input: GetIssuingCardsCardInput = {
    card: outputs.IssuingCardId,
  };

  return input;
}

/**
 * The StripeIssuingCardResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeIssuingCardResourceClient extends Context.Service<StripeIssuingCardResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/IssuingCard/StripeIssuingCardResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeIssuingCard.create")(function* (
        props: StripeIssuingCardProps,
      ) {
        const input: PostIssuingCardsInput = yield* Schema.decodeUnknownEffect(
          PostIssuingCardsInput,
        )(props);
        const created: PostIssuingCardsOutput = yield* client.invoke(
          PostIssuingCardsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeIssuingCard.read")(function* (
        outputs: StripeIssuingCardOutputs,
      ) {
        const input: GetIssuingCardsCardInput =
          bindStripeIssuingCardReadInput(outputs);
        const observed: GetIssuingCardsCardOutput = yield* client.invoke(
          GetIssuingCardsCardOperation,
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
      const update = Effect.fn("StripeIssuingCard.update")(function* (
        outputs: StripeIssuingCardOutputs,
        changes: Omit<PostIssuingCardsCardInput, "card">,
      ) {
        const input: PostIssuingCardsCardInput = yield* Schema.decodeEffect(
          PostIssuingCardsCardInput,
        )({
          ...changes,
          card: outputs.IssuingCardId,
        });
        const changed: PostIssuingCardsCardOutput = yield* client.invoke(
          PostIssuingCardsCardOperation,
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

export const stripeIssuingCardResourceClientLayer = Layer.effect(
  StripeIssuingCardResourceClient,
  StripeIssuingCardResourceClient.make,
);
/**
 * The StripeIssuingCardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeIssuingCardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("issuing-card"),
});

/**
 * The StripeIssuingCardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeIssuingCardResource<
  Props = StripeIssuingCardPropsEntity,
> extends ResourceDeclaration<
  typeof StripeIssuingCardResourceTypeSchema.Type,
  Props
> {
  /**
   * The IssuingCardId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IssuingCardId() {
    return this.readOutput(
      "IssuingCardId",
      StripeIssuingCardOutputsSchema.fields.IssuingCardId,
    );
  }
}

/**
 * The createStripeIssuingCardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeIssuingCardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeIssuingCardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeIssuingCardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeIssuingCardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeIssuingCardResource(fields);
}
