import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPaymentMethodsPaymentMethodInput,
  GetPaymentMethodsPaymentMethodOutput,
} from "@nomoss/stripe-sdk/paymentMethods";
import {
  GetPaymentMethodsPaymentMethodOperation,
  PostPaymentMethodsInput,
  PostPaymentMethodsOperation,
  type PostPaymentMethodsOutput,
  PostPaymentMethodsPaymentMethodInput,
  PostPaymentMethodsPaymentMethodOperation,
  type PostPaymentMethodsPaymentMethodOutput,
} from "@nomoss/stripe-sdk/paymentMethods";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripePaymentMethodPropsEntity } from "../resourceInputs/StripePaymentMethodPropsEntitySchema.js";
import type { StripePaymentMethodProps } from "../resourceInputs/StripePaymentMethodPropsSchema.js";
import {
  type StripePaymentMethodOutputs,
  StripePaymentMethodOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePaymentMethodOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePaymentMethodOutputs(
  state: Pick<PostPaymentMethodsOutput, "id">,
): StripePaymentMethodOutputs {
  const outputs: StripePaymentMethodOutputs = {
    PaymentMethodId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePaymentMethodReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePaymentMethodReadInput(
  outputs: StripePaymentMethodOutputs,
): GetPaymentMethodsPaymentMethodInput {
  const input: GetPaymentMethodsPaymentMethodInput = {
    payment_method: outputs.PaymentMethodId,
  };

  return input;
}

/**
 * The StripePaymentMethodResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePaymentMethodResourceClient extends Context.Service<StripePaymentMethodResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/PaymentMethod/StripePaymentMethodResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePaymentMethod.create")(function* (
        props: StripePaymentMethodProps,
      ) {
        const input: PostPaymentMethodsInput =
          yield* Schema.decodeUnknownEffect(PostPaymentMethodsInput)(props);
        const created: PostPaymentMethodsOutput = yield* client.invoke(
          PostPaymentMethodsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePaymentMethod.read")(function* (
        outputs: StripePaymentMethodOutputs,
      ) {
        const input: GetPaymentMethodsPaymentMethodInput =
          bindStripePaymentMethodReadInput(outputs);
        const observed: GetPaymentMethodsPaymentMethodOutput =
          yield* client.invoke(GetPaymentMethodsPaymentMethodOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripePaymentMethod.update")(function* (
        outputs: StripePaymentMethodOutputs,
        changes: Omit<PostPaymentMethodsPaymentMethodInput, "payment_method">,
      ) {
        const input: PostPaymentMethodsPaymentMethodInput =
          yield* Schema.decodeEffect(PostPaymentMethodsPaymentMethodInput)({
            ...changes,
            payment_method: outputs.PaymentMethodId,
          });
        const changed: PostPaymentMethodsPaymentMethodOutput =
          yield* client.invoke(PostPaymentMethodsPaymentMethodOperation, input);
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

export const stripePaymentMethodResourceClientLayer = Layer.effect(
  StripePaymentMethodResourceClient,
  StripePaymentMethodResourceClient.make,
);
/**
 * The StripePaymentMethodResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePaymentMethodResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("payment-method"),
});

/**
 * The StripePaymentMethodResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePaymentMethodResource<
  Props = StripePaymentMethodPropsEntity,
> extends ResourceDeclaration<
  typeof StripePaymentMethodResourceTypeSchema.Type,
  Props
> {
  /**
   * The PaymentMethodId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentMethodId() {
    return this.readOutput(
      "PaymentMethodId",
      StripePaymentMethodOutputsSchema.fields.PaymentMethodId,
    );
  }
}

/**
 * The createStripePaymentMethodDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePaymentMethodDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePaymentMethodResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePaymentMethodResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePaymentMethodResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePaymentMethodResource(fields);
}
