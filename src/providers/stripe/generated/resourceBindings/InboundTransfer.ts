import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2MoneyManagementInboundTransfersIdInput,
  GetV2MoneyManagementInboundTransfersIdOutput,
} from "@nomoss/stripe-sdk/moneyManagementInboundTransfers";
import {
  GetV2MoneyManagementInboundTransfersIdOperation,
  PostV2MoneyManagementInboundTransfersInput,
  PostV2MoneyManagementInboundTransfersOperation,
  type PostV2MoneyManagementInboundTransfersOutput,
} from "@nomoss/stripe-sdk/moneyManagementInboundTransfers";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeInboundTransferPropsEntity } from "../resourceInputs/StripeInboundTransferPropsEntitySchema.js";
import type { StripeInboundTransferProps } from "../resourceInputs/StripeInboundTransferPropsSchema.js";
import {
  type StripeInboundTransferOutputs,
  StripeInboundTransferOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeInboundTransferOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeInboundTransferOutputs(
  state: Pick<PostV2MoneyManagementInboundTransfersOutput, "id">,
): StripeInboundTransferOutputs {
  const outputs: StripeInboundTransferOutputs = {
    InboundTransferId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeInboundTransferReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeInboundTransferReadInput(
  outputs: StripeInboundTransferOutputs,
): GetV2MoneyManagementInboundTransfersIdInput {
  const input: GetV2MoneyManagementInboundTransfersIdInput = {
    id: outputs.InboundTransferId,
  };

  return input;
}

/**
 * The StripeInboundTransferResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeInboundTransferResourceClient extends Context.Service<StripeInboundTransferResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/InboundTransfer/StripeInboundTransferResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeInboundTransfer.create")(function* (
        props: StripeInboundTransferProps,
      ) {
        const input: PostV2MoneyManagementInboundTransfersInput =
          yield* Schema.decodeUnknownEffect(
            PostV2MoneyManagementInboundTransfersInput,
          )(props);
        const created: PostV2MoneyManagementInboundTransfersOutput =
          yield* client.invoke(
            PostV2MoneyManagementInboundTransfersOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeInboundTransfer.read")(function* (
        outputs: StripeInboundTransferOutputs,
      ) {
        const input: GetV2MoneyManagementInboundTransfersIdInput =
          bindStripeInboundTransferReadInput(outputs);
        const observed: GetV2MoneyManagementInboundTransfersIdOutput =
          yield* client.invoke(
            GetV2MoneyManagementInboundTransfersIdOperation,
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

export const stripeInboundTransferResourceClientLayer = Layer.effect(
  StripeInboundTransferResourceClient,
  StripeInboundTransferResourceClient.make,
);
/**
 * The StripeInboundTransferResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeInboundTransferResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("money_management"),
  resource: Schema.tag("inbound-transfer"),
});

/**
 * The StripeInboundTransferResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeInboundTransferResource<
  Props = StripeInboundTransferPropsEntity,
> extends ResourceDeclaration<
  typeof StripeInboundTransferResourceTypeSchema.Type,
  Props
> {
  /**
   * The InboundTransferId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InboundTransferId() {
    return this.readOutput(
      "InboundTransferId",
      StripeInboundTransferOutputsSchema.fields.InboundTransferId,
    );
  }
}

/**
 * The createStripeInboundTransferDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeInboundTransferDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeInboundTransferResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeInboundTransferResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeInboundTransferResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeInboundTransferResource(fields);
}
