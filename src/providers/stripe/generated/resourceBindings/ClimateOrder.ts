import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetClimateOrdersOrderInput,
  GetClimateOrdersOrderOutput,
} from "@nomoss/stripe-sdk/climateOrders";
import {
  GetClimateOrdersOrderOperation,
  PostClimateOrdersInput,
  PostClimateOrdersOperation,
  PostClimateOrdersOrderInput,
  PostClimateOrdersOrderOperation,
  type PostClimateOrdersOrderOutput,
  type PostClimateOrdersOutput,
} from "@nomoss/stripe-sdk/climateOrders";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeClimateOrderPropsEntity } from "../resourceInputs/StripeClimateOrderPropsEntitySchema.js";
import type { StripeClimateOrderProps } from "../resourceInputs/StripeClimateOrderPropsSchema.js";
import {
  type StripeClimateOrderOutputs,
  StripeClimateOrderOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeClimateOrderOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeClimateOrderOutputs(
  state: Pick<PostClimateOrdersOutput, "id">,
): StripeClimateOrderOutputs {
  const outputs: StripeClimateOrderOutputs = {
    ClimateOrderId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeClimateOrderReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeClimateOrderReadInput(
  outputs: StripeClimateOrderOutputs,
): GetClimateOrdersOrderInput {
  const input: GetClimateOrdersOrderInput = {
    order: outputs.ClimateOrderId,
  };

  return input;
}

/**
 * The StripeClimateOrderResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeClimateOrderResourceClient extends Context.Service<StripeClimateOrderResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ClimateOrder/StripeClimateOrderResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeClimateOrder.create")(function* (
        props: StripeClimateOrderProps,
      ) {
        const input: PostClimateOrdersInput = yield* Schema.decodeUnknownEffect(
          PostClimateOrdersInput,
        )(props);
        const created: PostClimateOrdersOutput = yield* client.invoke(
          PostClimateOrdersOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeClimateOrder.read")(function* (
        outputs: StripeClimateOrderOutputs,
      ) {
        const input: GetClimateOrdersOrderInput =
          bindStripeClimateOrderReadInput(outputs);
        const observed: GetClimateOrdersOrderOutput = yield* client.invoke(
          GetClimateOrdersOrderOperation,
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
      const update = Effect.fn("StripeClimateOrder.update")(function* (
        outputs: StripeClimateOrderOutputs,
        changes: Omit<PostClimateOrdersOrderInput, "order">,
      ) {
        const input: PostClimateOrdersOrderInput = yield* Schema.decodeEffect(
          PostClimateOrdersOrderInput,
        )({
          ...changes,
          order: outputs.ClimateOrderId,
        });
        const changed: PostClimateOrdersOrderOutput = yield* client.invoke(
          PostClimateOrdersOrderOperation,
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

export const stripeClimateOrderResourceClientLayer = Layer.effect(
  StripeClimateOrderResourceClient,
  StripeClimateOrderResourceClient.make,
);
/**
 * The StripeClimateOrderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeClimateOrderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("climate-order"),
});

/**
 * The StripeClimateOrderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeClimateOrderResource<
  Props = StripeClimateOrderPropsEntity,
> extends ResourceDeclaration<
  typeof StripeClimateOrderResourceTypeSchema.Type,
  Props
> {
  /**
   * The ClimateOrderId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClimateOrderId() {
    return this.readOutput(
      "ClimateOrderId",
      StripeClimateOrderOutputsSchema.fields.ClimateOrderId,
    );
  }
}

/**
 * The createStripeClimateOrderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeClimateOrderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeClimateOrderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeClimateOrderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeClimateOrderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeClimateOrderResource(fields);
}
