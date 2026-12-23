import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetSubscriptionSchedulesScheduleInput,
  GetSubscriptionSchedulesScheduleOutput,
} from "@nomoss/stripe-sdk/subscriptionSchedules";
import {
  GetSubscriptionSchedulesScheduleOperation,
  PostSubscriptionSchedulesInput,
  PostSubscriptionSchedulesOperation,
  type PostSubscriptionSchedulesOutput,
  PostSubscriptionSchedulesScheduleInput,
  PostSubscriptionSchedulesScheduleOperation,
  type PostSubscriptionSchedulesScheduleOutput,
} from "@nomoss/stripe-sdk/subscriptionSchedules";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeSubscriptionSchedulePropsEntity } from "../resourceInputs/StripeSubscriptionSchedulePropsEntitySchema.js";
import type { StripeSubscriptionScheduleProps } from "../resourceInputs/StripeSubscriptionSchedulePropsSchema.js";
import {
  type StripeSubscriptionScheduleOutputs,
  StripeSubscriptionScheduleOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeSubscriptionScheduleOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeSubscriptionScheduleOutputs(
  state: Pick<PostSubscriptionSchedulesOutput, "id">,
): StripeSubscriptionScheduleOutputs {
  const outputs: StripeSubscriptionScheduleOutputs = {
    SubscriptionScheduleId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeSubscriptionScheduleReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeSubscriptionScheduleReadInput(
  outputs: StripeSubscriptionScheduleOutputs,
): GetSubscriptionSchedulesScheduleInput {
  const input: GetSubscriptionSchedulesScheduleInput = {
    schedule: outputs.SubscriptionScheduleId,
  };

  return input;
}

/**
 * The StripeSubscriptionScheduleResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeSubscriptionScheduleResourceClient extends Context.Service<StripeSubscriptionScheduleResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/SubscriptionSchedule/StripeSubscriptionScheduleResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeSubscriptionSchedule.create")(function* (
        props: StripeSubscriptionScheduleProps,
      ) {
        const input: PostSubscriptionSchedulesInput =
          yield* Schema.decodeUnknownEffect(PostSubscriptionSchedulesInput)(
            props,
          );
        const created: PostSubscriptionSchedulesOutput = yield* client.invoke(
          PostSubscriptionSchedulesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeSubscriptionSchedule.read")(function* (
        outputs: StripeSubscriptionScheduleOutputs,
      ) {
        const input: GetSubscriptionSchedulesScheduleInput =
          bindStripeSubscriptionScheduleReadInput(outputs);
        const observed: GetSubscriptionSchedulesScheduleOutput =
          yield* client.invoke(
            GetSubscriptionSchedulesScheduleOperation,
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
      const update = Effect.fn("StripeSubscriptionSchedule.update")(function* (
        outputs: StripeSubscriptionScheduleOutputs,
        changes: Omit<PostSubscriptionSchedulesScheduleInput, "schedule">,
      ) {
        const input: PostSubscriptionSchedulesScheduleInput =
          yield* Schema.decodeEffect(PostSubscriptionSchedulesScheduleInput)({
            ...changes,
            schedule: outputs.SubscriptionScheduleId,
          });
        const changed: PostSubscriptionSchedulesScheduleOutput =
          yield* client.invoke(
            PostSubscriptionSchedulesScheduleOperation,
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

export const stripeSubscriptionScheduleResourceClientLayer = Layer.effect(
  StripeSubscriptionScheduleResourceClient,
  StripeSubscriptionScheduleResourceClient.make,
);
/**
 * The StripeSubscriptionScheduleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeSubscriptionScheduleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("subscription-schedule"),
});

/**
 * The StripeSubscriptionScheduleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeSubscriptionScheduleResource<
  Props = StripeSubscriptionSchedulePropsEntity,
> extends ResourceDeclaration<
  typeof StripeSubscriptionScheduleResourceTypeSchema.Type,
  Props
> {
  /**
   * The SubscriptionScheduleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscriptionScheduleId() {
    return this.readOutput(
      "SubscriptionScheduleId",
      StripeSubscriptionScheduleOutputsSchema.fields.SubscriptionScheduleId,
    );
  }
}

/**
 * The createStripeSubscriptionScheduleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeSubscriptionScheduleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeSubscriptionScheduleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeSubscriptionScheduleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeSubscriptionScheduleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeSubscriptionScheduleResource(fields);
}
