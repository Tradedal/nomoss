import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTreasuryInboundTransferPropsEntity } from "../resourceInputs/StripeTreasuryInboundTransferPropsEntitySchema.js";
import type { StripeTreasuryInboundTransferProps } from "../resourceInputs/StripeTreasuryInboundTransferPropsSchema.js";
import {
  type StripeTreasuryInboundTransferOutputs,
  StripeTreasuryInboundTransferOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTreasuryInboundTransfersIdInput,
  GetTreasuryInboundTransfersIdOutput,
} from "@nomoss/stripe-sdk/treasuryInboundTransfers";
import {
  GetTreasuryInboundTransfersIdOperation,
  PostTreasuryInboundTransfersInput,
  PostTreasuryInboundTransfersOperation,
  type PostTreasuryInboundTransfersOutput,
} from "@nomoss/stripe-sdk/treasuryInboundTransfers";

/**
 * The projectStripeTreasuryInboundTransferOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTreasuryInboundTransferOutputs(
  state: Pick<PostTreasuryInboundTransfersOutput, "id">,
): StripeTreasuryInboundTransferOutputs {
  const outputs: StripeTreasuryInboundTransferOutputs = {
    TreasuryInboundTransferId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTreasuryInboundTransferReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTreasuryInboundTransferReadInput(
  outputs: StripeTreasuryInboundTransferOutputs,
): GetTreasuryInboundTransfersIdInput {
  const input: GetTreasuryInboundTransfersIdInput = {
    id: outputs.TreasuryInboundTransferId,
  };

  return input;
}

/**
 * The StripeTreasuryInboundTransferResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTreasuryInboundTransferResourceClient extends Context.Service<StripeTreasuryInboundTransferResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TreasuryInboundTransfer/StripeTreasuryInboundTransferResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTreasuryInboundTransfer.create")(
        function* (props: StripeTreasuryInboundTransferProps) {
          const input: PostTreasuryInboundTransfersInput =
            yield* Schema.decodeUnknownEffect(
              PostTreasuryInboundTransfersInput,
            )(props);
          const created: PostTreasuryInboundTransfersOutput =
            yield* client.invoke(PostTreasuryInboundTransfersOperation, input);
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTreasuryInboundTransfer.read")(function* (
        outputs: StripeTreasuryInboundTransferOutputs,
      ) {
        const input: GetTreasuryInboundTransfersIdInput =
          bindStripeTreasuryInboundTransferReadInput(outputs);
        const observed: GetTreasuryInboundTransfersIdOutput =
          yield* client.invoke(GetTreasuryInboundTransfersIdOperation, input);
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeTreasuryInboundTransferResourceClientLayer = Layer.effect(
  StripeTreasuryInboundTransferResourceClient,
  StripeTreasuryInboundTransferResourceClient.make,
);
/**
 * The StripeTreasuryInboundTransferResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTreasuryInboundTransferResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("treasury-inbound-transfer"),
});

/**
 * The StripeTreasuryInboundTransferResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTreasuryInboundTransferResource<
  Props = StripeTreasuryInboundTransferPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTreasuryInboundTransferResourceTypeSchema.Type,
  Props
> {
  /**
   * The TreasuryInboundTransferId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TreasuryInboundTransferId() {
    return this.readOutput(
      "TreasuryInboundTransferId",
      StripeTreasuryInboundTransferOutputsSchema.fields
        .TreasuryInboundTransferId,
    );
  }
}

/**
 * The createStripeTreasuryInboundTransferDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTreasuryInboundTransferDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeTreasuryInboundTransferResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTreasuryInboundTransferResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTreasuryInboundTransferResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTreasuryInboundTransferResource(fields);
}
