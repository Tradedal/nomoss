import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2MoneyManagementOutboundPaymentsIdInput,
  GetV2MoneyManagementOutboundPaymentsIdOutput,
} from "@nomoss/stripe-sdk/moneyManagementOutboundPayments";
import {
  GetV2MoneyManagementOutboundPaymentsIdOperation,
  PostV2MoneyManagementOutboundPaymentsInput,
  PostV2MoneyManagementOutboundPaymentsOperation,
  type PostV2MoneyManagementOutboundPaymentsOutput,
} from "@nomoss/stripe-sdk/moneyManagementOutboundPayments";
import type { StripeOutboundPaymentPropsEntity } from "../resourceInputs/StripeOutboundPaymentPropsEntitySchema.js";
import type { StripeOutboundPaymentProps } from "../resourceInputs/StripeOutboundPaymentPropsSchema.js";
import {
  type StripeOutboundPaymentOutputs,
  StripeOutboundPaymentOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeOutboundPaymentOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeOutboundPaymentOutputs(
  state: Pick<PostV2MoneyManagementOutboundPaymentsOutput, "id">,
): StripeOutboundPaymentOutputs {
  const outputs: StripeOutboundPaymentOutputs = {
    OutboundPaymentId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeOutboundPaymentReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeOutboundPaymentReadInput(
  outputs: StripeOutboundPaymentOutputs,
): GetV2MoneyManagementOutboundPaymentsIdInput {
  const input: GetV2MoneyManagementOutboundPaymentsIdInput = {
    id: outputs.OutboundPaymentId,
  };

  return input;
}

/**
 * The StripeOutboundPaymentResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeOutboundPaymentResourceClient extends Context.Service<StripeOutboundPaymentResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/OutboundPayment/StripeOutboundPaymentResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeOutboundPayment.create")(function* (
        props: StripeOutboundPaymentProps,
      ) {
        const input: PostV2MoneyManagementOutboundPaymentsInput =
          yield* Schema.decodeUnknownEffect(
            PostV2MoneyManagementOutboundPaymentsInput,
          )(props);
        const created: PostV2MoneyManagementOutboundPaymentsOutput =
          yield* client.invoke(
            PostV2MoneyManagementOutboundPaymentsOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeOutboundPayment.read")(function* (
        outputs: StripeOutboundPaymentOutputs,
      ) {
        const input: GetV2MoneyManagementOutboundPaymentsIdInput =
          bindStripeOutboundPaymentReadInput(outputs);
        const observed: GetV2MoneyManagementOutboundPaymentsIdOutput =
          yield* client.invoke(
            GetV2MoneyManagementOutboundPaymentsIdOperation,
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

export const stripeOutboundPaymentResourceClientLayer = Layer.effect(
  StripeOutboundPaymentResourceClient,
  StripeOutboundPaymentResourceClient.make,
);
/**
 * The StripeOutboundPaymentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeOutboundPaymentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("money_management"),
  resource: Schema.tag("outbound-payment"),
});

/**
 * The StripeOutboundPaymentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeOutboundPaymentResource<
  Props = StripeOutboundPaymentPropsEntity,
> extends ResourceDeclaration<
  typeof StripeOutboundPaymentResourceTypeSchema.Type,
  Props
> {
  /**
   * The OutboundPaymentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutboundPaymentId() {
    return this.readOutput(
      "OutboundPaymentId",
      StripeOutboundPaymentOutputsSchema.fields.OutboundPaymentId,
    );
  }
}

/**
 * The createStripeOutboundPaymentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeOutboundPaymentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeOutboundPaymentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeOutboundPaymentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeOutboundPaymentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeOutboundPaymentResource(fields);
}
