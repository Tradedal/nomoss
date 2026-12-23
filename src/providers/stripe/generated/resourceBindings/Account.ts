import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2CoreAccountsIdInput,
  GetV2CoreAccountsIdOutput,
} from "@nomoss/stripe-sdk/accounts";
import {
  GetV2CoreAccountsIdOperation,
  PostV2CoreAccountsIdInput,
  PostV2CoreAccountsIdOperation,
  type PostV2CoreAccountsIdOutput,
  PostV2CoreAccountsInput,
  PostV2CoreAccountsOperation,
  type PostV2CoreAccountsOutput,
} from "@nomoss/stripe-sdk/accounts";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeAccountPropsEntity } from "../resourceInputs/StripeAccountPropsEntitySchema.js";
import type { StripeAccountProps } from "../resourceInputs/StripeAccountPropsSchema.js";
import {
  type StripeAccountOutputs,
  StripeAccountOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeAccountOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeAccountOutputs(
  state: Pick<PostV2CoreAccountsOutput, "id">,
): StripeAccountOutputs {
  const outputs: StripeAccountOutputs = {
    AccountId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeAccountReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeAccountReadInput(
  outputs: StripeAccountOutputs,
): GetV2CoreAccountsIdInput {
  const input: GetV2CoreAccountsIdInput = {
    id: outputs.AccountId,
  };

  return input;
}

/**
 * The StripeAccountResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeAccountResourceClient extends Context.Service<StripeAccountResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Account/StripeAccountResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeAccount.create")(function* (
        props: StripeAccountProps,
      ) {
        const input: PostV2CoreAccountsInput =
          yield* Schema.decodeUnknownEffect(PostV2CoreAccountsInput)(props);
        const created: PostV2CoreAccountsOutput = yield* client.invoke(
          PostV2CoreAccountsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeAccount.read")(function* (
        outputs: StripeAccountOutputs,
      ) {
        const input: GetV2CoreAccountsIdInput =
          bindStripeAccountReadInput(outputs);
        const observed: GetV2CoreAccountsIdOutput = yield* client.invoke(
          GetV2CoreAccountsIdOperation,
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
      const update = Effect.fn("StripeAccount.update")(function* (
        outputs: StripeAccountOutputs,
        changes: Omit<PostV2CoreAccountsIdInput, "id">,
      ) {
        const input: PostV2CoreAccountsIdInput = yield* Schema.decodeEffect(
          PostV2CoreAccountsIdInput,
        )({
          ...changes,
          id: outputs.AccountId,
        });
        const changed: PostV2CoreAccountsIdOutput = yield* client.invoke(
          PostV2CoreAccountsIdOperation,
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

export const stripeAccountResourceClientLayer = Layer.effect(
  StripeAccountResourceClient,
  StripeAccountResourceClient.make,
);
/**
 * The StripeAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("core"),
  resource: Schema.tag("account"),
});

/**
 * The StripeAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeAccountResource<
  Props = StripeAccountPropsEntity,
> extends ResourceDeclaration<
  typeof StripeAccountResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      StripeAccountOutputsSchema.fields.AccountId,
    );
  }
}

/**
 * The createStripeAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeAccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeAccountResource(fields);
}
