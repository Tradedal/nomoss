import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPaymentLinksPaymentLinkInput,
  GetPaymentLinksPaymentLinkOutput,
} from "@nomoss/stripe-sdk/paymentLinks";
import {
  GetPaymentLinksPaymentLinkOperation,
  PostPaymentLinksInput,
  PostPaymentLinksOperation,
  type PostPaymentLinksOutput,
  PostPaymentLinksPaymentLinkInput,
  PostPaymentLinksPaymentLinkOperation,
  type PostPaymentLinksPaymentLinkOutput,
} from "@nomoss/stripe-sdk/paymentLinks";
import type { StripePaymentLinkPropsEntity } from "../resourceInputs/StripePaymentLinkPropsEntitySchema.js";
import type { StripePaymentLinkProps } from "../resourceInputs/StripePaymentLinkPropsSchema.js";
import {
  type StripePaymentLinkOutputs,
  StripePaymentLinkOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePaymentLinkOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePaymentLinkOutputs(
  state: Pick<PostPaymentLinksOutput, "id">,
): StripePaymentLinkOutputs {
  const outputs: StripePaymentLinkOutputs = {
    PaymentLinkId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePaymentLinkReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePaymentLinkReadInput(
  outputs: StripePaymentLinkOutputs,
): GetPaymentLinksPaymentLinkInput {
  const input: GetPaymentLinksPaymentLinkInput = {
    payment_link: outputs.PaymentLinkId,
  };

  return input;
}

/**
 * The StripePaymentLinkResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePaymentLinkResourceClient extends Context.Service<StripePaymentLinkResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/PaymentLink/StripePaymentLinkResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePaymentLink.create")(function* (
        props: StripePaymentLinkProps,
      ) {
        const input: PostPaymentLinksInput = yield* Schema.decodeUnknownEffect(
          PostPaymentLinksInput,
        )(props);
        const created: PostPaymentLinksOutput = yield* client.invoke(
          PostPaymentLinksOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePaymentLink.read")(function* (
        outputs: StripePaymentLinkOutputs,
      ) {
        const input: GetPaymentLinksPaymentLinkInput =
          bindStripePaymentLinkReadInput(outputs);
        const observed: GetPaymentLinksPaymentLinkOutput = yield* client.invoke(
          GetPaymentLinksPaymentLinkOperation,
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
      const update = Effect.fn("StripePaymentLink.update")(function* (
        outputs: StripePaymentLinkOutputs,
        changes: Omit<PostPaymentLinksPaymentLinkInput, "payment_link">,
      ) {
        const input: PostPaymentLinksPaymentLinkInput =
          yield* Schema.decodeEffect(PostPaymentLinksPaymentLinkInput)({
            ...changes,
            payment_link: outputs.PaymentLinkId,
          });
        const changed: PostPaymentLinksPaymentLinkOutput = yield* client.invoke(
          PostPaymentLinksPaymentLinkOperation,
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

export const stripePaymentLinkResourceClientLayer = Layer.effect(
  StripePaymentLinkResourceClient,
  StripePaymentLinkResourceClient.make,
);
/**
 * The StripePaymentLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePaymentLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("payment-link"),
});

/**
 * The StripePaymentLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePaymentLinkResource<
  Props = StripePaymentLinkPropsEntity,
> extends ResourceDeclaration<
  typeof StripePaymentLinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The PaymentLinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentLinkId() {
    return this.readOutput(
      "PaymentLinkId",
      StripePaymentLinkOutputsSchema.fields.PaymentLinkId,
    );
  }
}

/**
 * The createStripePaymentLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePaymentLinkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePaymentLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePaymentLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePaymentLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePaymentLinkResource(fields);
}
