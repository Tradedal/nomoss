import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTopupsTopupInput,
  GetTopupsTopupOutput,
} from "@nomoss/stripe-sdk/topups";
import {
  GetTopupsTopupOperation,
  PostTopupsInput,
  PostTopupsOperation,
  type PostTopupsOutput,
  PostTopupsTopupInput,
  PostTopupsTopupOperation,
  type PostTopupsTopupOutput,
} from "@nomoss/stripe-sdk/topups";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTopupPropsEntity } from "../resourceInputs/StripeTopupPropsEntitySchema.js";
import type { StripeTopupProps } from "../resourceInputs/StripeTopupPropsSchema.js";
import {
  type StripeTopupOutputs,
  StripeTopupOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTopupOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTopupOutputs(
  state: Pick<PostTopupsOutput, "id">,
): StripeTopupOutputs {
  const outputs: StripeTopupOutputs = {
    TopupId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTopupReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTopupReadInput(
  outputs: StripeTopupOutputs,
): GetTopupsTopupInput {
  const input: GetTopupsTopupInput = {
    topup: outputs.TopupId,
  };

  return input;
}

/**
 * The StripeTopupResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTopupResourceClient extends Context.Service<StripeTopupResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Topup/StripeTopupResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTopup.create")(function* (
        props: StripeTopupProps,
      ) {
        const input: PostTopupsInput =
          yield* Schema.decodeUnknownEffect(PostTopupsInput)(props);
        const created: PostTopupsOutput = yield* client.invoke(
          PostTopupsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTopup.read")(function* (
        outputs: StripeTopupOutputs,
      ) {
        const input: GetTopupsTopupInput = bindStripeTopupReadInput(outputs);
        const observed: GetTopupsTopupOutput = yield* client.invoke(
          GetTopupsTopupOperation,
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
      const update = Effect.fn("StripeTopup.update")(function* (
        outputs: StripeTopupOutputs,
        changes: Omit<PostTopupsTopupInput, "topup">,
      ) {
        const input: PostTopupsTopupInput = yield* Schema.decodeEffect(
          PostTopupsTopupInput,
        )({
          ...changes,
          topup: outputs.TopupId,
        });
        const changed: PostTopupsTopupOutput = yield* client.invoke(
          PostTopupsTopupOperation,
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

export const stripeTopupResourceClientLayer = Layer.effect(
  StripeTopupResourceClient,
  StripeTopupResourceClient.make,
);
/**
 * The StripeTopupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTopupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("topup"),
});

/**
 * The StripeTopupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTopupResource<
  Props = StripeTopupPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTopupResourceTypeSchema.Type,
  Props
> {
  /**
   * The TopupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TopupId() {
    return this.readOutput("TopupId", StripeTopupOutputsSchema.fields.TopupId);
  }
}

/**
 * The createStripeTopupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTopupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTopupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTopupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTopupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTopupResource(fields);
}
