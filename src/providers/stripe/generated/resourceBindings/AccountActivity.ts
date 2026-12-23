import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2SignalsAccountActivitiesIdInput,
  GetV2SignalsAccountActivitiesIdOutput,
} from "@nomoss/stripe-sdk/signalsAccountActivities";
import {
  GetV2SignalsAccountActivitiesIdOperation,
  PostV2SignalsAccountActivitiesInput,
  PostV2SignalsAccountActivitiesOperation,
  type PostV2SignalsAccountActivitiesOutput,
} from "@nomoss/stripe-sdk/signalsAccountActivities";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeAccountActivityPropsEntity } from "../resourceInputs/StripeAccountActivityPropsEntitySchema.js";
import type { StripeAccountActivityProps } from "../resourceInputs/StripeAccountActivityPropsSchema.js";
import {
  type StripeAccountActivityOutputs,
  StripeAccountActivityOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeAccountActivityOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeAccountActivityOutputs(
  state: Pick<PostV2SignalsAccountActivitiesOutput, "id">,
): StripeAccountActivityOutputs {
  const outputs: StripeAccountActivityOutputs = {
    AccountActivityId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeAccountActivityReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeAccountActivityReadInput(
  outputs: StripeAccountActivityOutputs,
): GetV2SignalsAccountActivitiesIdInput {
  const input: GetV2SignalsAccountActivitiesIdInput = {
    id: outputs.AccountActivityId,
  };

  return input;
}

/**
 * The StripeAccountActivityResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeAccountActivityResourceClient extends Context.Service<StripeAccountActivityResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/AccountActivity/StripeAccountActivityResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeAccountActivity.create")(function* (
        props: StripeAccountActivityProps,
      ) {
        const input: PostV2SignalsAccountActivitiesInput =
          yield* Schema.decodeUnknownEffect(
            PostV2SignalsAccountActivitiesInput,
          )(props);
        const created: PostV2SignalsAccountActivitiesOutput =
          yield* client.invoke(PostV2SignalsAccountActivitiesOperation, input);
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeAccountActivity.read")(function* (
        outputs: StripeAccountActivityOutputs,
      ) {
        const input: GetV2SignalsAccountActivitiesIdInput =
          bindStripeAccountActivityReadInput(outputs);
        const observed: GetV2SignalsAccountActivitiesIdOutput =
          yield* client.invoke(GetV2SignalsAccountActivitiesIdOperation, input);
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeAccountActivityResourceClientLayer = Layer.effect(
  StripeAccountActivityResourceClient,
  StripeAccountActivityResourceClient.make,
);
/**
 * The StripeAccountActivityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeAccountActivityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("signals"),
  resource: Schema.tag("account-activity"),
});

/**
 * The StripeAccountActivityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeAccountActivityResource<
  Props = StripeAccountActivityPropsEntity,
> extends ResourceDeclaration<
  typeof StripeAccountActivityResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountActivityId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountActivityId() {
    return this.readOutput(
      "AccountActivityId",
      StripeAccountActivityOutputsSchema.fields.AccountActivityId,
    );
  }
}

/**
 * The createStripeAccountActivityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeAccountActivityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeAccountActivityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeAccountActivityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeAccountActivityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeAccountActivityResource(fields);
}
