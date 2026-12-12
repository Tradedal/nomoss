import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPaymentMethodDomainsPaymentMethodDomainInput,
  GetPaymentMethodDomainsPaymentMethodDomainOutput,
} from "@nomoss/stripe-sdk/paymentMethodDomains";
import {
  GetPaymentMethodDomainsPaymentMethodDomainOperation,
  PostPaymentMethodDomainsInput,
  PostPaymentMethodDomainsOperation,
  type PostPaymentMethodDomainsOutput,
  PostPaymentMethodDomainsPaymentMethodDomainInput,
  PostPaymentMethodDomainsPaymentMethodDomainOperation,
  type PostPaymentMethodDomainsPaymentMethodDomainOutput,
} from "@nomoss/stripe-sdk/paymentMethodDomains";
import type { StripePaymentMethodDomainPropsEntity } from "../resourceInputs/StripePaymentMethodDomainPropsEntitySchema.js";
import type { StripePaymentMethodDomainProps } from "../resourceInputs/StripePaymentMethodDomainPropsSchema.js";
import {
  type StripePaymentMethodDomainOutputs,
  StripePaymentMethodDomainOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePaymentMethodDomainOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePaymentMethodDomainOutputs(
  state: Pick<PostPaymentMethodDomainsOutput, "id">,
): StripePaymentMethodDomainOutputs {
  const outputs: StripePaymentMethodDomainOutputs = {
    PaymentMethodDomainId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePaymentMethodDomainReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePaymentMethodDomainReadInput(
  outputs: StripePaymentMethodDomainOutputs,
): GetPaymentMethodDomainsPaymentMethodDomainInput {
  const input: GetPaymentMethodDomainsPaymentMethodDomainInput = {
    payment_method_domain: outputs.PaymentMethodDomainId,
  };

  return input;
}

/**
 * The StripePaymentMethodDomainResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePaymentMethodDomainResourceClient extends Context.Service<StripePaymentMethodDomainResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/PaymentMethodDomain/StripePaymentMethodDomainResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePaymentMethodDomain.create")(function* (
        props: StripePaymentMethodDomainProps,
      ) {
        const input: PostPaymentMethodDomainsInput =
          yield* Schema.decodeUnknownEffect(PostPaymentMethodDomainsInput)(
            props,
          );
        const created: PostPaymentMethodDomainsOutput = yield* client.invoke(
          PostPaymentMethodDomainsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePaymentMethodDomain.read")(function* (
        outputs: StripePaymentMethodDomainOutputs,
      ) {
        const input: GetPaymentMethodDomainsPaymentMethodDomainInput =
          bindStripePaymentMethodDomainReadInput(outputs);
        const observed: GetPaymentMethodDomainsPaymentMethodDomainOutput =
          yield* client.invoke(
            GetPaymentMethodDomainsPaymentMethodDomainOperation,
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
      const update = Effect.fn("StripePaymentMethodDomain.update")(function* (
        outputs: StripePaymentMethodDomainOutputs,
        changes: Omit<
          PostPaymentMethodDomainsPaymentMethodDomainInput,
          "payment_method_domain"
        >,
      ) {
        const input: PostPaymentMethodDomainsPaymentMethodDomainInput =
          yield* Schema.decodeEffect(
            PostPaymentMethodDomainsPaymentMethodDomainInput,
          )({
            ...changes,
            payment_method_domain: outputs.PaymentMethodDomainId,
          });
        const changed: PostPaymentMethodDomainsPaymentMethodDomainOutput =
          yield* client.invoke(
            PostPaymentMethodDomainsPaymentMethodDomainOperation,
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

export const stripePaymentMethodDomainResourceClientLayer = Layer.effect(
  StripePaymentMethodDomainResourceClient,
  StripePaymentMethodDomainResourceClient.make,
);
/**
 * The StripePaymentMethodDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePaymentMethodDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("payment-method-domain"),
});

/**
 * The StripePaymentMethodDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePaymentMethodDomainResource<
  Props = StripePaymentMethodDomainPropsEntity,
> extends ResourceDeclaration<
  typeof StripePaymentMethodDomainResourceTypeSchema.Type,
  Props
> {
  /**
   * The PaymentMethodDomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentMethodDomainId() {
    return this.readOutput(
      "PaymentMethodDomainId",
      StripePaymentMethodDomainOutputsSchema.fields.PaymentMethodDomainId,
    );
  }
}

/**
 * The createStripePaymentMethodDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePaymentMethodDomainDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePaymentMethodDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePaymentMethodDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePaymentMethodDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePaymentMethodDomainResource(fields);
}
