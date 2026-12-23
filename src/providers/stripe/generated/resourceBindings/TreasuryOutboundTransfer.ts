import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTreasuryOutboundTransfersOutboundTransferInput,
  GetTreasuryOutboundTransfersOutboundTransferOutput,
} from "@nomoss/stripe-sdk/treasuryOutboundTransfers";
import {
  GetTreasuryOutboundTransfersOutboundTransferOperation,
  PostTreasuryOutboundTransfersInput,
  PostTreasuryOutboundTransfersOperation,
  type PostTreasuryOutboundTransfersOutput,
} from "@nomoss/stripe-sdk/treasuryOutboundTransfers";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTreasuryOutboundTransferPropsEntity } from "../resourceInputs/StripeTreasuryOutboundTransferPropsEntitySchema.js";
import type { StripeTreasuryOutboundTransferProps } from "../resourceInputs/StripeTreasuryOutboundTransferPropsSchema.js";
import {
  type StripeTreasuryOutboundTransferOutputs,
  StripeTreasuryOutboundTransferOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTreasuryOutboundTransferOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTreasuryOutboundTransferOutputs(
  state: Pick<PostTreasuryOutboundTransfersOutput, "id">,
): StripeTreasuryOutboundTransferOutputs {
  const outputs: StripeTreasuryOutboundTransferOutputs = {
    TreasuryOutboundTransferId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTreasuryOutboundTransferReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTreasuryOutboundTransferReadInput(
  outputs: StripeTreasuryOutboundTransferOutputs,
): GetTreasuryOutboundTransfersOutboundTransferInput {
  const input: GetTreasuryOutboundTransfersOutboundTransferInput = {
    outbound_transfer: outputs.TreasuryOutboundTransferId,
  };

  return input;
}

/**
 * The StripeTreasuryOutboundTransferResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTreasuryOutboundTransferResourceClient extends Context.Service<StripeTreasuryOutboundTransferResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TreasuryOutboundTransfer/StripeTreasuryOutboundTransferResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTreasuryOutboundTransfer.create")(
        function* (props: StripeTreasuryOutboundTransferProps) {
          const input: PostTreasuryOutboundTransfersInput =
            yield* Schema.decodeUnknownEffect(
              PostTreasuryOutboundTransfersInput,
            )(props);
          const created: PostTreasuryOutboundTransfersOutput =
            yield* client.invoke(PostTreasuryOutboundTransfersOperation, input);
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTreasuryOutboundTransfer.read")(function* (
        outputs: StripeTreasuryOutboundTransferOutputs,
      ) {
        const input: GetTreasuryOutboundTransfersOutboundTransferInput =
          bindStripeTreasuryOutboundTransferReadInput(outputs);
        const observed: GetTreasuryOutboundTransfersOutboundTransferOutput =
          yield* client.invoke(
            GetTreasuryOutboundTransfersOutboundTransferOperation,
            input,
          );
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeTreasuryOutboundTransferResourceClientLayer = Layer.effect(
  StripeTreasuryOutboundTransferResourceClient,
  StripeTreasuryOutboundTransferResourceClient.make,
);
/**
 * The StripeTreasuryOutboundTransferResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTreasuryOutboundTransferResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("treasury-outbound-transfer"),
});

/**
 * The StripeTreasuryOutboundTransferResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTreasuryOutboundTransferResource<
  Props = StripeTreasuryOutboundTransferPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTreasuryOutboundTransferResourceTypeSchema.Type,
  Props
> {
  /**
   * The TreasuryOutboundTransferId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TreasuryOutboundTransferId() {
    return this.readOutput(
      "TreasuryOutboundTransferId",
      StripeTreasuryOutboundTransferOutputsSchema.fields
        .TreasuryOutboundTransferId,
    );
  }
}

/**
 * The createStripeTreasuryOutboundTransferDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTreasuryOutboundTransferDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeTreasuryOutboundTransferResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTreasuryOutboundTransferResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTreasuryOutboundTransferResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTreasuryOutboundTransferResource(fields);
}
