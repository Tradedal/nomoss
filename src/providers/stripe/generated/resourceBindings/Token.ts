import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTokensTokenInput,
  GetTokensTokenOutput,
} from "@nomoss/stripe-sdk/tokens";
import {
  GetTokensTokenOperation,
  PostTokensInput,
  PostTokensOperation,
  type PostTokensOutput,
} from "@nomoss/stripe-sdk/tokens";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTokenPropsEntity } from "../resourceInputs/StripeTokenPropsEntitySchema.js";
import type { StripeTokenProps } from "../resourceInputs/StripeTokenPropsSchema.js";
import {
  type StripeTokenOutputs,
  StripeTokenOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTokenOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTokenOutputs(
  state: Pick<PostTokensOutput, "id">,
): StripeTokenOutputs {
  const outputs: StripeTokenOutputs = {
    TokenId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTokenReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTokenReadInput(
  outputs: StripeTokenOutputs,
): GetTokensTokenInput {
  const input: GetTokensTokenInput = {
    token: outputs.TokenId,
  };

  return input;
}

/**
 * The StripeTokenResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTokenResourceClient extends Context.Service<StripeTokenResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Token/StripeTokenResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeToken.create")(function* (
        props: StripeTokenProps,
      ) {
        const input: PostTokensInput =
          yield* Schema.decodeUnknownEffect(PostTokensInput)(props);
        const created: PostTokensOutput = yield* client.invoke(
          PostTokensOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeToken.read")(function* (
        outputs: StripeTokenOutputs,
      ) {
        const input: GetTokensTokenInput = bindStripeTokenReadInput(outputs);
        const observed: GetTokensTokenOutput = yield* client.invoke(
          GetTokensTokenOperation,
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

export const stripeTokenResourceClientLayer = Layer.effect(
  StripeTokenResourceClient,
  StripeTokenResourceClient.make,
);
/**
 * The StripeTokenResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTokenResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("token"),
});

/**
 * The StripeTokenResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTokenResource<
  Props = StripeTokenPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTokenResourceTypeSchema.Type,
  Props
> {
  /**
   * The TokenId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TokenId() {
    return this.readOutput("TokenId", StripeTokenOutputsSchema.fields.TokenId);
  }
}

/**
 * The createStripeTokenDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTokenDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTokenResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTokenResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTokenResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTokenResource(fields);
}
