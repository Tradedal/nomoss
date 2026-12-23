import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTerminalDeployPlansDeployPlanInput,
  GetTerminalDeployPlansDeployPlanOutput,
} from "@nomoss/stripe-sdk/terminalDeployPlans";
import {
  GetTerminalDeployPlansDeployPlanOperation,
  PostTerminalDeployPlansInput,
  PostTerminalDeployPlansOperation,
  type PostTerminalDeployPlansOutput,
} from "@nomoss/stripe-sdk/terminalDeployPlans";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTerminalDeployPlanPropsEntity } from "../resourceInputs/StripeTerminalDeployPlanPropsEntitySchema.js";
import type { StripeTerminalDeployPlanProps } from "../resourceInputs/StripeTerminalDeployPlanPropsSchema.js";
import {
  type StripeTerminalDeployPlanOutputs,
  StripeTerminalDeployPlanOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTerminalDeployPlanOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTerminalDeployPlanOutputs(
  state: Pick<PostTerminalDeployPlansOutput, "id">,
): StripeTerminalDeployPlanOutputs {
  const outputs: StripeTerminalDeployPlanOutputs = {
    TerminalDeployPlanId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTerminalDeployPlanReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTerminalDeployPlanReadInput(
  outputs: StripeTerminalDeployPlanOutputs,
): GetTerminalDeployPlansDeployPlanInput {
  const input: GetTerminalDeployPlansDeployPlanInput = {
    deploy_plan: outputs.TerminalDeployPlanId,
  };

  return input;
}

/**
 * The StripeTerminalDeployPlanResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTerminalDeployPlanResourceClient extends Context.Service<StripeTerminalDeployPlanResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TerminalDeployPlan/StripeTerminalDeployPlanResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTerminalDeployPlan.create")(function* (
        props: StripeTerminalDeployPlanProps,
      ) {
        const input: PostTerminalDeployPlansInput =
          yield* Schema.decodeUnknownEffect(PostTerminalDeployPlansInput)(
            props,
          );
        const created: PostTerminalDeployPlansOutput = yield* client.invoke(
          PostTerminalDeployPlansOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTerminalDeployPlan.read")(function* (
        outputs: StripeTerminalDeployPlanOutputs,
      ) {
        const input: GetTerminalDeployPlansDeployPlanInput =
          bindStripeTerminalDeployPlanReadInput(outputs);
        const observed: GetTerminalDeployPlansDeployPlanOutput =
          yield* client.invoke(
            GetTerminalDeployPlansDeployPlanOperation,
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

export const stripeTerminalDeployPlanResourceClientLayer = Layer.effect(
  StripeTerminalDeployPlanResourceClient,
  StripeTerminalDeployPlanResourceClient.make,
);
/**
 * The StripeTerminalDeployPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTerminalDeployPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("terminal-deploy-plan"),
});

/**
 * The StripeTerminalDeployPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTerminalDeployPlanResource<
  Props = StripeTerminalDeployPlanPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTerminalDeployPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The TerminalDeployPlanId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminalDeployPlanId() {
    return this.readOutput(
      "TerminalDeployPlanId",
      StripeTerminalDeployPlanOutputsSchema.fields.TerminalDeployPlanId,
    );
  }
}

/**
 * The createStripeTerminalDeployPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTerminalDeployPlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTerminalDeployPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTerminalDeployPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTerminalDeployPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTerminalDeployPlanResource(fields);
}
