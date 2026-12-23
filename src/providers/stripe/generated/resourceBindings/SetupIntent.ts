import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetSetupIntentsIntentInput,
  GetSetupIntentsIntentOutput,
} from "@nomoss/stripe-sdk/setupIntents";
import {
  GetSetupIntentsIntentOperation,
  PostSetupIntentsInput,
  PostSetupIntentsIntentInput,
  PostSetupIntentsIntentOperation,
  type PostSetupIntentsIntentOutput,
  PostSetupIntentsOperation,
  type PostSetupIntentsOutput,
} from "@nomoss/stripe-sdk/setupIntents";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeSetupIntentPropsEntity } from "../resourceInputs/StripeSetupIntentPropsEntitySchema.js";
import type { StripeSetupIntentProps } from "../resourceInputs/StripeSetupIntentPropsSchema.js";
import {
  type StripeSetupIntentOutputs,
  StripeSetupIntentOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeSetupIntentOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeSetupIntentOutputs(
  state: Pick<PostSetupIntentsOutput, "id">,
): StripeSetupIntentOutputs {
  const outputs: StripeSetupIntentOutputs = {
    SetupIntentId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeSetupIntentReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeSetupIntentReadInput(
  outputs: StripeSetupIntentOutputs,
): GetSetupIntentsIntentInput {
  const input: GetSetupIntentsIntentInput = {
    intent: outputs.SetupIntentId,
  };

  return input;
}

/**
 * The StripeSetupIntentResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeSetupIntentResourceClient extends Context.Service<StripeSetupIntentResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/SetupIntent/StripeSetupIntentResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeSetupIntent.create")(function* (
        props: StripeSetupIntentProps,
      ) {
        const input: PostSetupIntentsInput = yield* Schema.decodeUnknownEffect(
          PostSetupIntentsInput,
        )(props);
        const created: PostSetupIntentsOutput = yield* client.invoke(
          PostSetupIntentsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeSetupIntent.read")(function* (
        outputs: StripeSetupIntentOutputs,
      ) {
        const input: GetSetupIntentsIntentInput =
          bindStripeSetupIntentReadInput(outputs);
        const observed: GetSetupIntentsIntentOutput = yield* client.invoke(
          GetSetupIntentsIntentOperation,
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
      const update = Effect.fn("StripeSetupIntent.update")(function* (
        outputs: StripeSetupIntentOutputs,
        changes: Omit<PostSetupIntentsIntentInput, "intent">,
      ) {
        const input: PostSetupIntentsIntentInput = yield* Schema.decodeEffect(
          PostSetupIntentsIntentInput,
        )({
          ...changes,
          intent: outputs.SetupIntentId,
        });
        const changed: PostSetupIntentsIntentOutput = yield* client.invoke(
          PostSetupIntentsIntentOperation,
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

export const stripeSetupIntentResourceClientLayer = Layer.effect(
  StripeSetupIntentResourceClient,
  StripeSetupIntentResourceClient.make,
);
/**
 * The StripeSetupIntentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeSetupIntentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("setup-intent"),
});

/**
 * The StripeSetupIntentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeSetupIntentResource<
  Props = StripeSetupIntentPropsEntity,
> extends ResourceDeclaration<
  typeof StripeSetupIntentResourceTypeSchema.Type,
  Props
> {
  /**
   * The SetupIntentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SetupIntentId() {
    return this.readOutput(
      "SetupIntentId",
      StripeSetupIntentOutputsSchema.fields.SetupIntentId,
    );
  }
}

/**
 * The createStripeSetupIntentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeSetupIntentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeSetupIntentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeSetupIntentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeSetupIntentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeSetupIntentResource(fields);
}
