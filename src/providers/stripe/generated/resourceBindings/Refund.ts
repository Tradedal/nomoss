import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetRefundsRefundInput,
  GetRefundsRefundOutput,
} from "@nomoss/stripe-sdk/refunds";
import {
  GetRefundsRefundOperation,
  PostRefundsInput,
  PostRefundsOperation,
  type PostRefundsOutput,
  PostRefundsRefundInput,
  PostRefundsRefundOperation,
  type PostRefundsRefundOutput,
} from "@nomoss/stripe-sdk/refunds";
import type { StripeRefundPropsEntity } from "../resourceInputs/StripeRefundPropsEntitySchema.js";
import type { StripeRefundProps } from "../resourceInputs/StripeRefundPropsSchema.js";
import {
  type StripeRefundOutputs,
  StripeRefundOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeRefundOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeRefundOutputs(
  state: Pick<PostRefundsOutput, "id">,
): StripeRefundOutputs {
  const outputs: StripeRefundOutputs = {
    RefundId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeRefundReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeRefundReadInput(
  outputs: StripeRefundOutputs,
): GetRefundsRefundInput {
  const input: GetRefundsRefundInput = {
    refund: outputs.RefundId,
  };

  return input;
}

/**
 * The StripeRefundResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeRefundResourceClient extends Context.Service<StripeRefundResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Refund/StripeRefundResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeRefund.create")(function* (
        props: StripeRefundProps,
      ) {
        const input: PostRefundsInput =
          yield* Schema.decodeUnknownEffect(PostRefundsInput)(props);
        const created: PostRefundsOutput = yield* client.invoke(
          PostRefundsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeRefund.read")(function* (
        outputs: StripeRefundOutputs,
      ) {
        const input: GetRefundsRefundInput = bindStripeRefundReadInput(outputs);
        const observed: GetRefundsRefundOutput = yield* client.invoke(
          GetRefundsRefundOperation,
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
      const update = Effect.fn("StripeRefund.update")(function* (
        outputs: StripeRefundOutputs,
        changes: Omit<PostRefundsRefundInput, "refund">,
      ) {
        const input: PostRefundsRefundInput = yield* Schema.decodeEffect(
          PostRefundsRefundInput,
        )({
          ...changes,
          refund: outputs.RefundId,
        });
        const changed: PostRefundsRefundOutput = yield* client.invoke(
          PostRefundsRefundOperation,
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

export const stripeRefundResourceClientLayer = Layer.effect(
  StripeRefundResourceClient,
  StripeRefundResourceClient.make,
);
/**
 * The StripeRefundResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeRefundResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("refund"),
});

/**
 * The StripeRefundResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeRefundResource<
  Props = StripeRefundPropsEntity,
> extends ResourceDeclaration<
  typeof StripeRefundResourceTypeSchema.Type,
  Props
> {
  /**
   * The RefundId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RefundId() {
    return this.readOutput(
      "RefundId",
      StripeRefundOutputsSchema.fields.RefundId,
    );
  }
}

/**
 * The createStripeRefundDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeRefundDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeRefundResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeRefundResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeRefundResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeRefundResource(fields);
}
