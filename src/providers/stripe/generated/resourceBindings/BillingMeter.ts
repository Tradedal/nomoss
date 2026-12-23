import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetBillingMetersIdInput,
  GetBillingMetersIdOutput,
} from "@nomoss/stripe-sdk/billingMeters";
import {
  GetBillingMetersIdOperation,
  PostBillingMetersIdInput,
  PostBillingMetersIdOperation,
  type PostBillingMetersIdOutput,
  PostBillingMetersInput,
  PostBillingMetersOperation,
  type PostBillingMetersOutput,
} from "@nomoss/stripe-sdk/billingMeters";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeBillingMeterPropsEntity } from "../resourceInputs/StripeBillingMeterPropsEntitySchema.js";
import type { StripeBillingMeterProps } from "../resourceInputs/StripeBillingMeterPropsSchema.js";
import {
  type StripeBillingMeterOutputs,
  StripeBillingMeterOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeBillingMeterOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeBillingMeterOutputs(
  state: Pick<PostBillingMetersOutput, "id">,
): StripeBillingMeterOutputs {
  const outputs: StripeBillingMeterOutputs = {
    BillingMeterId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeBillingMeterReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeBillingMeterReadInput(
  outputs: StripeBillingMeterOutputs,
): GetBillingMetersIdInput {
  const input: GetBillingMetersIdInput = {
    id: outputs.BillingMeterId,
  };

  return input;
}

/**
 * The StripeBillingMeterResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeBillingMeterResourceClient extends Context.Service<StripeBillingMeterResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/BillingMeter/StripeBillingMeterResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeBillingMeter.create")(function* (
        props: StripeBillingMeterProps,
      ) {
        const input: PostBillingMetersInput = yield* Schema.decodeUnknownEffect(
          PostBillingMetersInput,
        )(props);
        const created: PostBillingMetersOutput = yield* client.invoke(
          PostBillingMetersOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeBillingMeter.read")(function* (
        outputs: StripeBillingMeterOutputs,
      ) {
        const input: GetBillingMetersIdInput =
          bindStripeBillingMeterReadInput(outputs);
        const observed: GetBillingMetersIdOutput = yield* client.invoke(
          GetBillingMetersIdOperation,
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
      const update = Effect.fn("StripeBillingMeter.update")(function* (
        outputs: StripeBillingMeterOutputs,
        changes: Omit<PostBillingMetersIdInput, "id">,
      ) {
        const input: PostBillingMetersIdInput = yield* Schema.decodeEffect(
          PostBillingMetersIdInput,
        )({
          ...changes,
          id: outputs.BillingMeterId,
        });
        const changed: PostBillingMetersIdOutput = yield* client.invoke(
          PostBillingMetersIdOperation,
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

export const stripeBillingMeterResourceClientLayer = Layer.effect(
  StripeBillingMeterResourceClient,
  StripeBillingMeterResourceClient.make,
);
/**
 * The StripeBillingMeterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeBillingMeterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("billing-meter"),
});

/**
 * The StripeBillingMeterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeBillingMeterResource<
  Props = StripeBillingMeterPropsEntity,
> extends ResourceDeclaration<
  typeof StripeBillingMeterResourceTypeSchema.Type,
  Props
> {
  /**
   * The BillingMeterId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingMeterId() {
    return this.readOutput(
      "BillingMeterId",
      StripeBillingMeterOutputsSchema.fields.BillingMeterId,
    );
  }
}

/**
 * The createStripeBillingMeterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeBillingMeterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeBillingMeterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBillingMeterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeBillingMeterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeBillingMeterResource(fields);
}
