import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2CoreAccountTokensIdInput,
  GetV2CoreAccountTokensIdOutput,
} from "@nomoss/stripe-sdk/coreAccountTokens";
import {
  GetV2CoreAccountTokensIdOperation,
  PostV2CoreAccountTokensInput,
  PostV2CoreAccountTokensOperation,
  type PostV2CoreAccountTokensOutput,
} from "@nomoss/stripe-sdk/coreAccountTokens";
import type { StripeAccountTokenPropsEntity } from "../resourceInputs/StripeAccountTokenPropsEntitySchema.js";
import type { StripeAccountTokenProps } from "../resourceInputs/StripeAccountTokenPropsSchema.js";
import {
  type StripeAccountTokenOutputs,
  StripeAccountTokenOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeAccountTokenOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeAccountTokenOutputs(
  state: Pick<PostV2CoreAccountTokensOutput, "id">,
): StripeAccountTokenOutputs {
  const outputs: StripeAccountTokenOutputs = {
    AccountTokenId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeAccountTokenReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeAccountTokenReadInput(
  outputs: StripeAccountTokenOutputs,
): GetV2CoreAccountTokensIdInput {
  const input: GetV2CoreAccountTokensIdInput = {
    id: outputs.AccountTokenId,
  };

  return input;
}

/**
 * The StripeAccountTokenResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeAccountTokenResourceClient extends Context.Service<StripeAccountTokenResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/AccountToken/StripeAccountTokenResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeAccountToken.create")(function* (
        props: StripeAccountTokenProps,
      ) {
        const input: PostV2CoreAccountTokensInput =
          yield* Schema.decodeUnknownEffect(PostV2CoreAccountTokensInput)(
            props,
          );
        const created: PostV2CoreAccountTokensOutput = yield* client.invoke(
          PostV2CoreAccountTokensOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeAccountToken.read")(function* (
        outputs: StripeAccountTokenOutputs,
      ) {
        const input: GetV2CoreAccountTokensIdInput =
          bindStripeAccountTokenReadInput(outputs);
        const observed: GetV2CoreAccountTokensIdOutput = yield* client.invoke(
          GetV2CoreAccountTokensIdOperation,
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

export const stripeAccountTokenResourceClientLayer = Layer.effect(
  StripeAccountTokenResourceClient,
  StripeAccountTokenResourceClient.make,
);
/**
 * The StripeAccountTokenResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeAccountTokenResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("core"),
  resource: Schema.tag("account-token"),
});

/**
 * The StripeAccountTokenResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeAccountTokenResource<
  Props = StripeAccountTokenPropsEntity,
> extends ResourceDeclaration<
  typeof StripeAccountTokenResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountTokenId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountTokenId() {
    return this.readOutput(
      "AccountTokenId",
      StripeAccountTokenOutputsSchema.fields.AccountTokenId,
    );
  }
}

/**
 * The createStripeAccountTokenDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeAccountTokenDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeAccountTokenResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeAccountTokenResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeAccountTokenResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeAccountTokenResource(fields);
}
