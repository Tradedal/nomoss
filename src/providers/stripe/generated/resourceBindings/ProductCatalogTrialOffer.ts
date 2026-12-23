import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetProductCatalogTrialOffersIdInput,
  GetProductCatalogTrialOffersIdOutput,
} from "@nomoss/stripe-sdk/productCatalogTrialOffers";
import {
  GetProductCatalogTrialOffersIdOperation,
  PostProductCatalogTrialOffersIdInput,
  PostProductCatalogTrialOffersIdOperation,
  type PostProductCatalogTrialOffersIdOutput,
  PostProductCatalogTrialOffersInput,
  PostProductCatalogTrialOffersOperation,
  type PostProductCatalogTrialOffersOutput,
} from "@nomoss/stripe-sdk/productCatalogTrialOffers";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeProductCatalogTrialOfferPropsEntity } from "../resourceInputs/StripeProductCatalogTrialOfferPropsEntitySchema.js";
import type { StripeProductCatalogTrialOfferProps } from "../resourceInputs/StripeProductCatalogTrialOfferPropsSchema.js";
import {
  type StripeProductCatalogTrialOfferOutputs,
  StripeProductCatalogTrialOfferOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeProductCatalogTrialOfferOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeProductCatalogTrialOfferOutputs(
  state: Pick<PostProductCatalogTrialOffersOutput, "id">,
): StripeProductCatalogTrialOfferOutputs {
  const outputs: StripeProductCatalogTrialOfferOutputs = {
    ProductCatalogTrialOfferId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeProductCatalogTrialOfferReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeProductCatalogTrialOfferReadInput(
  outputs: StripeProductCatalogTrialOfferOutputs,
): GetProductCatalogTrialOffersIdInput {
  const input: GetProductCatalogTrialOffersIdInput = {
    id: outputs.ProductCatalogTrialOfferId,
  };

  return input;
}

/**
 * The StripeProductCatalogTrialOfferResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeProductCatalogTrialOfferResourceClient extends Context.Service<StripeProductCatalogTrialOfferResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ProductCatalogTrialOffer/StripeProductCatalogTrialOfferResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeProductCatalogTrialOffer.create")(
        function* (props: StripeProductCatalogTrialOfferProps) {
          const input: PostProductCatalogTrialOffersInput =
            yield* Schema.decodeUnknownEffect(
              PostProductCatalogTrialOffersInput,
            )(props);
          const created: PostProductCatalogTrialOffersOutput =
            yield* client.invoke(PostProductCatalogTrialOffersOperation, input);
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeProductCatalogTrialOffer.read")(function* (
        outputs: StripeProductCatalogTrialOfferOutputs,
      ) {
        const input: GetProductCatalogTrialOffersIdInput =
          bindStripeProductCatalogTrialOfferReadInput(outputs);
        const observed: GetProductCatalogTrialOffersIdOutput =
          yield* client.invoke(GetProductCatalogTrialOffersIdOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeProductCatalogTrialOffer.update")(
        function* (
          outputs: StripeProductCatalogTrialOfferOutputs,
          changes: Omit<PostProductCatalogTrialOffersIdInput, "id">,
        ) {
          const input: PostProductCatalogTrialOffersIdInput =
            yield* Schema.decodeEffect(PostProductCatalogTrialOffersIdInput)({
              ...changes,
              id: outputs.ProductCatalogTrialOfferId,
            });
          const changed: PostProductCatalogTrialOffersIdOutput =
            yield* client.invoke(
              PostProductCatalogTrialOffersIdOperation,
              input,
            );
          return changed;
        },
      );

      return {
        create,
        read,
        update,
      };
    }),
  },
) {}

export const stripeProductCatalogTrialOfferResourceClientLayer = Layer.effect(
  StripeProductCatalogTrialOfferResourceClient,
  StripeProductCatalogTrialOfferResourceClient.make,
);
/**
 * The StripeProductCatalogTrialOfferResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeProductCatalogTrialOfferResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("product-catalog-trial-offer"),
});

/**
 * The StripeProductCatalogTrialOfferResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeProductCatalogTrialOfferResource<
  Props = StripeProductCatalogTrialOfferPropsEntity,
> extends ResourceDeclaration<
  typeof StripeProductCatalogTrialOfferResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProductCatalogTrialOfferId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductCatalogTrialOfferId() {
    return this.readOutput(
      "ProductCatalogTrialOfferId",
      StripeProductCatalogTrialOfferOutputsSchema.fields
        .ProductCatalogTrialOfferId,
    );
  }
}

/**
 * The createStripeProductCatalogTrialOfferDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeProductCatalogTrialOfferDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeProductCatalogTrialOfferResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeProductCatalogTrialOfferResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeProductCatalogTrialOfferResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeProductCatalogTrialOfferResource(fields);
}
