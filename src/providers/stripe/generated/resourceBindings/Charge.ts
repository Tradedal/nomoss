import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetChargesChargeInput,
  GetChargesChargeOutput,
} from "@nomoss/stripe-sdk/charges";
import {
  GetChargesChargeOperation,
  PostChargesChargeInput,
  PostChargesChargeOperation,
  type PostChargesChargeOutput,
  PostChargesInput,
  PostChargesOperation,
  type PostChargesOutput,
} from "@nomoss/stripe-sdk/charges";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeChargePropsEntity } from "../resourceInputs/StripeChargePropsEntitySchema.js";
import type { StripeChargeProps } from "../resourceInputs/StripeChargePropsSchema.js";
import {
  type StripeChargeOutputs,
  StripeChargeOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeChargeOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeChargeOutputs(
  state: Pick<PostChargesOutput, "id">,
): StripeChargeOutputs {
  const outputs: StripeChargeOutputs = {
    ChargeId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeChargeReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeChargeReadInput(
  outputs: StripeChargeOutputs,
): GetChargesChargeInput {
  const input: GetChargesChargeInput = {
    charge: outputs.ChargeId,
  };

  return input;
}

/**
 * The StripeChargeResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeChargeResourceClient extends Context.Service<StripeChargeResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Charge/StripeChargeResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeCharge.create")(function* (
        props: StripeChargeProps,
      ) {
        const input: PostChargesInput =
          yield* Schema.decodeUnknownEffect(PostChargesInput)(props);
        const created: PostChargesOutput = yield* client.invoke(
          PostChargesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeCharge.read")(function* (
        outputs: StripeChargeOutputs,
      ) {
        const input: GetChargesChargeInput = bindStripeChargeReadInput(outputs);
        const observed: GetChargesChargeOutput = yield* client.invoke(
          GetChargesChargeOperation,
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
      const update = Effect.fn("StripeCharge.update")(function* (
        outputs: StripeChargeOutputs,
        changes: Omit<PostChargesChargeInput, "charge">,
      ) {
        const input: PostChargesChargeInput = yield* Schema.decodeEffect(
          PostChargesChargeInput,
        )({
          ...changes,
          charge: outputs.ChargeId,
        });
        const changed: PostChargesChargeOutput = yield* client.invoke(
          PostChargesChargeOperation,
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

export const stripeChargeResourceClientLayer = Layer.effect(
  StripeChargeResourceClient,
  StripeChargeResourceClient.make,
);
/**
 * The StripeChargeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeChargeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("charge"),
});

/**
 * The StripeChargeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeChargeResource<
  Props = StripeChargePropsEntity,
> extends ResourceDeclaration<
  typeof StripeChargeResourceTypeSchema.Type,
  Props
> {
  /**
   * The ChargeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChargeId() {
    return this.readOutput(
      "ChargeId",
      StripeChargeOutputsSchema.fields.ChargeId,
    );
  }
}

/**
 * The createStripeChargeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeChargeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeChargeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeChargeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeChargeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeChargeResource(fields);
}
