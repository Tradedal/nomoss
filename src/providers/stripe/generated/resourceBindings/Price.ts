import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPricesPriceInput,
  GetPricesPriceOutput,
} from "@nomoss/stripe-sdk/prices";
import {
  GetPricesPriceOperation,
  PostPricesInput,
  PostPricesOperation,
  type PostPricesOutput,
  PostPricesPriceInput,
  PostPricesPriceOperation,
  type PostPricesPriceOutput,
} from "@nomoss/stripe-sdk/prices";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripePricePropsEntity } from "../resourceInputs/StripePricePropsEntitySchema.js";
import type { StripePriceProps } from "../resourceInputs/StripePricePropsSchema.js";
import {
  type StripePriceOutputs,
  StripePriceOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePriceOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePriceOutputs(
  state: Pick<PostPricesOutput, "id">,
): StripePriceOutputs {
  const outputs: StripePriceOutputs = {
    PriceId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePriceReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePriceReadInput(
  outputs: StripePriceOutputs,
): GetPricesPriceInput {
  const input: GetPricesPriceInput = {
    price: outputs.PriceId,
  };

  return input;
}

/**
 * The StripePriceResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePriceResourceClient extends Context.Service<StripePriceResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Price/StripePriceResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePrice.create")(function* (
        props: StripePriceProps,
      ) {
        const input: PostPricesInput =
          yield* Schema.decodeUnknownEffect(PostPricesInput)(props);
        const created: PostPricesOutput = yield* client.invoke(
          PostPricesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePrice.read")(function* (
        outputs: StripePriceOutputs,
      ) {
        const input: GetPricesPriceInput = bindStripePriceReadInput(outputs);
        const observed: GetPricesPriceOutput = yield* client.invoke(
          GetPricesPriceOperation,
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
      const update = Effect.fn("StripePrice.update")(function* (
        outputs: StripePriceOutputs,
        changes: Omit<PostPricesPriceInput, "price">,
      ) {
        const input: PostPricesPriceInput = yield* Schema.decodeEffect(
          PostPricesPriceInput,
        )({
          ...changes,
          price: outputs.PriceId,
        });
        const changed: PostPricesPriceOutput = yield* client.invoke(
          PostPricesPriceOperation,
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

export const stripePriceResourceClientLayer = Layer.effect(
  StripePriceResourceClient,
  StripePriceResourceClient.make,
);
/**
 * The StripePriceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePriceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("price"),
});

/**
 * The StripePriceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePriceResource<
  Props = StripePricePropsEntity,
> extends ResourceDeclaration<
  typeof StripePriceResourceTypeSchema.Type,
  Props
> {
  /**
   * The PriceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PriceId() {
    return this.readOutput("PriceId", StripePriceOutputsSchema.fields.PriceId);
  }
}

/**
 * The createStripePriceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePriceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePriceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePriceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePriceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePriceResource(fields);
}
