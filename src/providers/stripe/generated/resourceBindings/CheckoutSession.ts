import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetCheckoutSessionsSessionInput,
  GetCheckoutSessionsSessionOutput,
} from "@nomoss/stripe-sdk/checkoutSessions";
import {
  GetCheckoutSessionsSessionOperation,
  PostCheckoutSessionsInput,
  PostCheckoutSessionsOperation,
  type PostCheckoutSessionsOutput,
  PostCheckoutSessionsSessionInput,
  PostCheckoutSessionsSessionOperation,
  type PostCheckoutSessionsSessionOutput,
} from "@nomoss/stripe-sdk/checkoutSessions";
import type { StripeCheckoutSessionPropsEntity } from "../resourceInputs/StripeCheckoutSessionPropsEntitySchema.js";
import type { StripeCheckoutSessionProps } from "../resourceInputs/StripeCheckoutSessionPropsSchema.js";
import {
  type StripeCheckoutSessionOutputs,
  StripeCheckoutSessionOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeCheckoutSessionOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeCheckoutSessionOutputs(
  state: Pick<PostCheckoutSessionsOutput, "id">,
): StripeCheckoutSessionOutputs {
  const outputs: StripeCheckoutSessionOutputs = {
    CheckoutSessionId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeCheckoutSessionReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeCheckoutSessionReadInput(
  outputs: StripeCheckoutSessionOutputs,
): GetCheckoutSessionsSessionInput {
  const input: GetCheckoutSessionsSessionInput = {
    session: outputs.CheckoutSessionId,
  };

  return input;
}

/**
 * The StripeCheckoutSessionResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeCheckoutSessionResourceClient extends Context.Service<StripeCheckoutSessionResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/CheckoutSession/StripeCheckoutSessionResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeCheckoutSession.create")(function* (
        props: StripeCheckoutSessionProps,
      ) {
        const input: PostCheckoutSessionsInput =
          yield* Schema.decodeUnknownEffect(PostCheckoutSessionsInput)(props);
        const created: PostCheckoutSessionsOutput = yield* client.invoke(
          PostCheckoutSessionsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeCheckoutSession.read")(function* (
        outputs: StripeCheckoutSessionOutputs,
      ) {
        const input: GetCheckoutSessionsSessionInput =
          bindStripeCheckoutSessionReadInput(outputs);
        const observed: GetCheckoutSessionsSessionOutput = yield* client.invoke(
          GetCheckoutSessionsSessionOperation,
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
      const update = Effect.fn("StripeCheckoutSession.update")(function* (
        outputs: StripeCheckoutSessionOutputs,
        changes: Omit<PostCheckoutSessionsSessionInput, "session">,
      ) {
        const input: PostCheckoutSessionsSessionInput =
          yield* Schema.decodeEffect(PostCheckoutSessionsSessionInput)({
            ...changes,
            session: outputs.CheckoutSessionId,
          });
        const changed: PostCheckoutSessionsSessionOutput = yield* client.invoke(
          PostCheckoutSessionsSessionOperation,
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

export const stripeCheckoutSessionResourceClientLayer = Layer.effect(
  StripeCheckoutSessionResourceClient,
  StripeCheckoutSessionResourceClient.make,
);
/**
 * The StripeCheckoutSessionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeCheckoutSessionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("checkout-session"),
});

/**
 * The StripeCheckoutSessionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeCheckoutSessionResource<
  Props = StripeCheckoutSessionPropsEntity,
> extends ResourceDeclaration<
  typeof StripeCheckoutSessionResourceTypeSchema.Type,
  Props
> {
  /**
   * The CheckoutSessionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CheckoutSessionId() {
    return this.readOutput(
      "CheckoutSessionId",
      StripeCheckoutSessionOutputsSchema.fields.CheckoutSessionId,
    );
  }
}

/**
 * The createStripeCheckoutSessionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeCheckoutSessionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeCheckoutSessionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeCheckoutSessionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeCheckoutSessionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeCheckoutSessionResource(fields);
}
