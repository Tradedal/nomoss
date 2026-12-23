import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetBillingFeedbackOptionsIdInput,
  GetBillingFeedbackOptionsIdOutput,
} from "@nomoss/stripe-sdk/billingFeedbackOptions";
import {
  GetBillingFeedbackOptionsIdOperation,
  PostBillingFeedbackOptionsIdInput,
  PostBillingFeedbackOptionsIdOperation,
  type PostBillingFeedbackOptionsIdOutput,
  PostBillingFeedbackOptionsInput,
  PostBillingFeedbackOptionsOperation,
  type PostBillingFeedbackOptionsOutput,
} from "@nomoss/stripe-sdk/billingFeedbackOptions";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeBillingFeedbackOptionPropsEntity } from "../resourceInputs/StripeBillingFeedbackOptionPropsEntitySchema.js";
import type { StripeBillingFeedbackOptionProps } from "../resourceInputs/StripeBillingFeedbackOptionPropsSchema.js";
import {
  type StripeBillingFeedbackOptionOutputs,
  StripeBillingFeedbackOptionOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeBillingFeedbackOptionOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeBillingFeedbackOptionOutputs(
  state: Pick<PostBillingFeedbackOptionsOutput, "id">,
): StripeBillingFeedbackOptionOutputs {
  const outputs: StripeBillingFeedbackOptionOutputs = {
    BillingFeedbackOptionId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeBillingFeedbackOptionReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeBillingFeedbackOptionReadInput(
  outputs: StripeBillingFeedbackOptionOutputs,
): GetBillingFeedbackOptionsIdInput {
  const input: GetBillingFeedbackOptionsIdInput = {
    id: outputs.BillingFeedbackOptionId,
  };

  return input;
}

/**
 * The StripeBillingFeedbackOptionResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeBillingFeedbackOptionResourceClient extends Context.Service<StripeBillingFeedbackOptionResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/BillingFeedbackOption/StripeBillingFeedbackOptionResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeBillingFeedbackOption.create")(function* (
        props: StripeBillingFeedbackOptionProps,
      ) {
        const input: PostBillingFeedbackOptionsInput =
          yield* Schema.decodeUnknownEffect(PostBillingFeedbackOptionsInput)(
            props,
          );
        const created: PostBillingFeedbackOptionsOutput = yield* client.invoke(
          PostBillingFeedbackOptionsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeBillingFeedbackOption.read")(function* (
        outputs: StripeBillingFeedbackOptionOutputs,
      ) {
        const input: GetBillingFeedbackOptionsIdInput =
          bindStripeBillingFeedbackOptionReadInput(outputs);
        const observed: GetBillingFeedbackOptionsIdOutput =
          yield* client.invoke(GetBillingFeedbackOptionsIdOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeBillingFeedbackOption.update")(function* (
        outputs: StripeBillingFeedbackOptionOutputs,
        changes: Omit<PostBillingFeedbackOptionsIdInput, "id">,
      ) {
        const input: PostBillingFeedbackOptionsIdInput =
          yield* Schema.decodeEffect(PostBillingFeedbackOptionsIdInput)({
            ...changes,
            id: outputs.BillingFeedbackOptionId,
          });
        const changed: PostBillingFeedbackOptionsIdOutput =
          yield* client.invoke(PostBillingFeedbackOptionsIdOperation, input);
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

export const stripeBillingFeedbackOptionResourceClientLayer = Layer.effect(
  StripeBillingFeedbackOptionResourceClient,
  StripeBillingFeedbackOptionResourceClient.make,
);
/**
 * The StripeBillingFeedbackOptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeBillingFeedbackOptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("billing-feedback-option"),
});

/**
 * The StripeBillingFeedbackOptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeBillingFeedbackOptionResource<
  Props = StripeBillingFeedbackOptionPropsEntity,
> extends ResourceDeclaration<
  typeof StripeBillingFeedbackOptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The BillingFeedbackOptionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingFeedbackOptionId() {
    return this.readOutput(
      "BillingFeedbackOptionId",
      StripeBillingFeedbackOptionOutputsSchema.fields.BillingFeedbackOptionId,
    );
  }
}

/**
 * The createStripeBillingFeedbackOptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeBillingFeedbackOptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeBillingFeedbackOptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBillingFeedbackOptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeBillingFeedbackOptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeBillingFeedbackOptionResource(fields);
}
