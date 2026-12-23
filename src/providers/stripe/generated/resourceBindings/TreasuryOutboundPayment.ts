import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTreasuryOutboundPaymentsIdInput,
  GetTreasuryOutboundPaymentsIdOutput,
} from "@nomoss/stripe-sdk/treasuryOutboundPayments";
import {
  GetTreasuryOutboundPaymentsIdOperation,
  PostTreasuryOutboundPaymentsInput,
  PostTreasuryOutboundPaymentsOperation,
  type PostTreasuryOutboundPaymentsOutput,
} from "@nomoss/stripe-sdk/treasuryOutboundPayments";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTreasuryOutboundPaymentPropsEntity } from "../resourceInputs/StripeTreasuryOutboundPaymentPropsEntitySchema.js";
import type { StripeTreasuryOutboundPaymentProps } from "../resourceInputs/StripeTreasuryOutboundPaymentPropsSchema.js";
import {
  type StripeTreasuryOutboundPaymentOutputs,
  StripeTreasuryOutboundPaymentOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTreasuryOutboundPaymentOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTreasuryOutboundPaymentOutputs(
  state: Pick<PostTreasuryOutboundPaymentsOutput, "id">,
): StripeTreasuryOutboundPaymentOutputs {
  const outputs: StripeTreasuryOutboundPaymentOutputs = {
    TreasuryOutboundPaymentId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTreasuryOutboundPaymentReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTreasuryOutboundPaymentReadInput(
  outputs: StripeTreasuryOutboundPaymentOutputs,
): GetTreasuryOutboundPaymentsIdInput {
  const input: GetTreasuryOutboundPaymentsIdInput = {
    id: outputs.TreasuryOutboundPaymentId,
  };

  return input;
}

/**
 * The StripeTreasuryOutboundPaymentResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTreasuryOutboundPaymentResourceClient extends Context.Service<StripeTreasuryOutboundPaymentResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TreasuryOutboundPayment/StripeTreasuryOutboundPaymentResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTreasuryOutboundPayment.create")(
        function* (props: StripeTreasuryOutboundPaymentProps) {
          const input: PostTreasuryOutboundPaymentsInput =
            yield* Schema.decodeUnknownEffect(
              PostTreasuryOutboundPaymentsInput,
            )(props);
          const created: PostTreasuryOutboundPaymentsOutput =
            yield* client.invoke(PostTreasuryOutboundPaymentsOperation, input);
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTreasuryOutboundPayment.read")(function* (
        outputs: StripeTreasuryOutboundPaymentOutputs,
      ) {
        const input: GetTreasuryOutboundPaymentsIdInput =
          bindStripeTreasuryOutboundPaymentReadInput(outputs);
        const observed: GetTreasuryOutboundPaymentsIdOutput =
          yield* client.invoke(GetTreasuryOutboundPaymentsIdOperation, input);
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeTreasuryOutboundPaymentResourceClientLayer = Layer.effect(
  StripeTreasuryOutboundPaymentResourceClient,
  StripeTreasuryOutboundPaymentResourceClient.make,
);
/**
 * The StripeTreasuryOutboundPaymentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTreasuryOutboundPaymentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("treasury-outbound-payment"),
});

/**
 * The StripeTreasuryOutboundPaymentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTreasuryOutboundPaymentResource<
  Props = StripeTreasuryOutboundPaymentPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTreasuryOutboundPaymentResourceTypeSchema.Type,
  Props
> {
  /**
   * The TreasuryOutboundPaymentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TreasuryOutboundPaymentId() {
    return this.readOutput(
      "TreasuryOutboundPaymentId",
      StripeTreasuryOutboundPaymentOutputsSchema.fields
        .TreasuryOutboundPaymentId,
    );
  }
}

/**
 * The createStripeTreasuryOutboundPaymentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTreasuryOutboundPaymentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeTreasuryOutboundPaymentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTreasuryOutboundPaymentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTreasuryOutboundPaymentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTreasuryOutboundPaymentResource(fields);
}
