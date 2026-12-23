import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetCustomersCustomerInput,
  GetCustomersCustomerOutput,
} from "@nomoss/stripe-sdk/customers";
import {
  GetCustomersCustomerOperation,
  PostCustomersCustomerInput,
  PostCustomersCustomerOperation,
  type PostCustomersCustomerOutput,
  PostCustomersInput,
  PostCustomersOperation,
  type PostCustomersOutput,
} from "@nomoss/stripe-sdk/customers";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeCustomerPropsEntity } from "../resourceInputs/StripeCustomerPropsEntitySchema.js";
import type { StripeCustomerProps } from "../resourceInputs/StripeCustomerPropsSchema.js";
import {
  type StripeCustomerOutputs,
  StripeCustomerOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeCustomerOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeCustomerOutputs(
  state: Pick<PostCustomersOutput, "id">,
): StripeCustomerOutputs {
  const outputs: StripeCustomerOutputs = {
    CustomerId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeCustomerReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeCustomerReadInput(
  outputs: StripeCustomerOutputs,
): GetCustomersCustomerInput {
  const input: GetCustomersCustomerInput = {
    customer: outputs.CustomerId,
  };

  return input;
}

/**
 * The StripeCustomerResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeCustomerResourceClient extends Context.Service<StripeCustomerResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Customer/StripeCustomerResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeCustomer.create")(function* (
        props: StripeCustomerProps,
      ) {
        const input: PostCustomersInput =
          yield* Schema.decodeUnknownEffect(PostCustomersInput)(props);
        const created: PostCustomersOutput = yield* client.invoke(
          PostCustomersOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeCustomer.read")(function* (
        outputs: StripeCustomerOutputs,
      ) {
        const input: GetCustomersCustomerInput =
          bindStripeCustomerReadInput(outputs);
        const observed: GetCustomersCustomerOutput = yield* client.invoke(
          GetCustomersCustomerOperation,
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
      const update = Effect.fn("StripeCustomer.update")(function* (
        outputs: StripeCustomerOutputs,
        changes: Omit<PostCustomersCustomerInput, "customer">,
      ) {
        const input: PostCustomersCustomerInput = yield* Schema.decodeEffect(
          PostCustomersCustomerInput,
        )({
          ...changes,
          customer: outputs.CustomerId,
        });
        const changed: PostCustomersCustomerOutput = yield* client.invoke(
          PostCustomersCustomerOperation,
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

export const stripeCustomerResourceClientLayer = Layer.effect(
  StripeCustomerResourceClient,
  StripeCustomerResourceClient.make,
);
/**
 * The StripeCustomerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeCustomerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("customer"),
});

/**
 * The StripeCustomerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeCustomerResource<
  Props = StripeCustomerPropsEntity,
> extends ResourceDeclaration<
  typeof StripeCustomerResourceTypeSchema.Type,
  Props
> {
  /**
   * The CustomerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomerId() {
    return this.readOutput(
      "CustomerId",
      StripeCustomerOutputsSchema.fields.CustomerId,
    );
  }
}

/**
 * The createStripeCustomerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeCustomerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeCustomerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeCustomerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeCustomerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeCustomerResource(fields);
}
