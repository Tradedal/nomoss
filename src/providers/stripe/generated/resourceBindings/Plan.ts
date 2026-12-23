import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPlansPlanInput,
  GetPlansPlanOutput,
} from "@nomoss/stripe-sdk/plans";
import {
  GetPlansPlanOperation,
  PostPlansInput,
  PostPlansOperation,
  type PostPlansOutput,
  PostPlansPlanInput,
  PostPlansPlanOperation,
  type PostPlansPlanOutput,
} from "@nomoss/stripe-sdk/plans";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripePlanPropsEntity } from "../resourceInputs/StripePlanPropsEntitySchema.js";
import type { StripePlanProps } from "../resourceInputs/StripePlanPropsSchema.js";
import {
  type StripePlanOutputs,
  StripePlanOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePlanOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePlanOutputs(
  state: Pick<PostPlansOutput, "id">,
): StripePlanOutputs {
  const outputs: StripePlanOutputs = {
    PlanId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePlanReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePlanReadInput(
  outputs: StripePlanOutputs,
): GetPlansPlanInput {
  const input: GetPlansPlanInput = {
    plan: outputs.PlanId,
  };

  return input;
}

/**
 * The StripePlanResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePlanResourceClient extends Context.Service<StripePlanResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Plan/StripePlanResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePlan.create")(function* (
        props: StripePlanProps,
      ) {
        const input: PostPlansInput =
          yield* Schema.decodeUnknownEffect(PostPlansInput)(props);
        const created: PostPlansOutput = yield* client.invoke(
          PostPlansOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePlan.read")(function* (
        outputs: StripePlanOutputs,
      ) {
        const input: GetPlansPlanInput = bindStripePlanReadInput(outputs);
        const observed: GetPlansPlanOutput = yield* client.invoke(
          GetPlansPlanOperation,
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
      const update = Effect.fn("StripePlan.update")(function* (
        outputs: StripePlanOutputs,
        changes: Omit<PostPlansPlanInput, "plan">,
      ) {
        const input: PostPlansPlanInput = yield* Schema.decodeEffect(
          PostPlansPlanInput,
        )({
          ...changes,
          plan: outputs.PlanId,
        });
        const changed: PostPlansPlanOutput = yield* client.invoke(
          PostPlansPlanOperation,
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

export const stripePlanResourceClientLayer = Layer.effect(
  StripePlanResourceClient,
  StripePlanResourceClient.make,
);
/**
 * The StripePlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("plan"),
});

/**
 * The StripePlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePlanResource<
  Props = StripePlanPropsEntity,
> extends ResourceDeclaration<typeof StripePlanResourceTypeSchema.Type, Props> {
  /**
   * The PlanId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PlanId() {
    return this.readOutput("PlanId", StripePlanOutputsSchema.fields.PlanId);
  }
}

/**
 * The createStripePlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePlanResource(fields);
}
