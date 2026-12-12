import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTransferPropsEntity } from "../resourceInputs/StripeTransferPropsEntitySchema.js";
import type { StripeTransferProps } from "../resourceInputs/StripeTransferPropsSchema.js";
import {
  type StripeTransferOutputs,
  StripeTransferOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTransfersTransferInput,
  GetTransfersTransferOutput,
} from "@nomoss/stripe-sdk/transfers";
import {
  GetTransfersTransferOperation,
  PostTransfersInput,
  PostTransfersOperation,
  type PostTransfersOutput,
  PostTransfersTransferInput,
  PostTransfersTransferOperation,
  type PostTransfersTransferOutput,
} from "@nomoss/stripe-sdk/transfers";

/**
 * The projectStripeTransferOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTransferOutputs(
  state: Pick<PostTransfersOutput, "id">,
): StripeTransferOutputs {
  const outputs: StripeTransferOutputs = {
    TransferId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTransferReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTransferReadInput(
  outputs: StripeTransferOutputs,
): GetTransfersTransferInput {
  const input: GetTransfersTransferInput = {
    transfer: outputs.TransferId,
  };

  return input;
}

/**
 * The StripeTransferResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTransferResourceClient extends Context.Service<StripeTransferResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Transfer/StripeTransferResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTransfer.create")(function* (
        props: StripeTransferProps,
      ) {
        const input: PostTransfersInput =
          yield* Schema.decodeUnknownEffect(PostTransfersInput)(props);
        const created: PostTransfersOutput = yield* client.invoke(
          PostTransfersOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTransfer.read")(function* (
        outputs: StripeTransferOutputs,
      ) {
        const input: GetTransfersTransferInput =
          bindStripeTransferReadInput(outputs);
        const observed: GetTransfersTransferOutput = yield* client.invoke(
          GetTransfersTransferOperation,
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
      const update = Effect.fn("StripeTransfer.update")(function* (
        outputs: StripeTransferOutputs,
        changes: Omit<PostTransfersTransferInput, "transfer">,
      ) {
        const input: PostTransfersTransferInput = yield* Schema.decodeEffect(
          PostTransfersTransferInput,
        )({
          ...changes,
          transfer: outputs.TransferId,
        });
        const changed: PostTransfersTransferOutput = yield* client.invoke(
          PostTransfersTransferOperation,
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

export const stripeTransferResourceClientLayer = Layer.effect(
  StripeTransferResourceClient,
  StripeTransferResourceClient.make,
);
/**
 * The StripeTransferResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTransferResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("transfer"),
});

/**
 * The StripeTransferResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTransferResource<
  Props = StripeTransferPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTransferResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransferId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransferId() {
    return this.readOutput(
      "TransferId",
      StripeTransferOutputsSchema.fields.TransferId,
    );
  }
}

/**
 * The createStripeTransferDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTransferDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTransferResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTransferResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTransferResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTransferResource(fields);
}
