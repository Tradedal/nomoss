import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetAccountsAccountExternalAccountsIdInput,
  GetAccountsAccountExternalAccountsIdOutput,
} from "@nomoss/stripe-sdk/v1Accounts";
import {
  GetAccountsAccountExternalAccountsIdOperation,
  PostAccountsAccountExternalAccountsIdInput,
  PostAccountsAccountExternalAccountsIdOperation,
  type PostAccountsAccountExternalAccountsIdOutput,
  PostAccountsAccountExternalAccountsInput,
  PostAccountsAccountExternalAccountsOperation,
  type PostAccountsAccountExternalAccountsOutput,
} from "@nomoss/stripe-sdk/v1Accounts";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeCardPropsEntity } from "../resourceInputs/StripeCardPropsEntitySchema.js";
import type { StripeCardProps } from "../resourceInputs/StripeCardPropsSchema.js";
import {
  type StripeCardOutputs,
  StripeCardOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeCardOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 * StripeResourcePolicy supplies identity fields from creation parameters
 * before ResourceModel validates the complete saved outputs.
 */
export function projectStripeCardOutputs(
  state: Pick<PostAccountsAccountExternalAccountsOutput, "id">,
): Omit<StripeCardOutputs, "AccountId"> {
  const outputs: Omit<StripeCardOutputs, "AccountId"> = {
    CardId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeCardReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeCardReadInput(
  outputs: StripeCardOutputs,
): GetAccountsAccountExternalAccountsIdInput {
  const input: GetAccountsAccountExternalAccountsIdInput = {
    id: outputs.CardId,
    account: outputs.AccountId,
  };

  return input;
}

/**
 * The StripeCardResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeCardResourceClient extends Context.Service<StripeCardResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Card/StripeCardResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeCard.create")(function* (
        props: StripeCardProps,
      ) {
        const input: PostAccountsAccountExternalAccountsInput =
          yield* Schema.decodeUnknownEffect(
            PostAccountsAccountExternalAccountsInput,
          )(props);
        const created: PostAccountsAccountExternalAccountsOutput =
          yield* client.invoke(
            PostAccountsAccountExternalAccountsOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeCard.read")(function* (
        outputs: StripeCardOutputs,
      ) {
        const input: GetAccountsAccountExternalAccountsIdInput =
          bindStripeCardReadInput(outputs);
        const observed: GetAccountsAccountExternalAccountsIdOutput =
          yield* client.invoke(
            GetAccountsAccountExternalAccountsIdOperation,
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
      const update = Effect.fn("StripeCard.update")(function* (
        outputs: StripeCardOutputs,
        changes: Omit<
          PostAccountsAccountExternalAccountsIdInput,
          "id" | "account"
        >,
      ) {
        const input: PostAccountsAccountExternalAccountsIdInput =
          yield* Schema.decodeEffect(
            PostAccountsAccountExternalAccountsIdInput,
          )({
            ...changes,
            id: outputs.CardId,
            account: outputs.AccountId,
          });
        const changed: PostAccountsAccountExternalAccountsIdOutput =
          yield* client.invoke(
            PostAccountsAccountExternalAccountsIdOperation,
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

export const stripeCardResourceClientLayer = Layer.effect(
  StripeCardResourceClient,
  StripeCardResourceClient.make,
);
/**
 * The StripeCardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeCardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("card"),
});

/**
 * The StripeCardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeCardResource<
  Props = StripeCardPropsEntity,
> extends ResourceDeclaration<typeof StripeCardResourceTypeSchema.Type, Props> {
  /**
   * The CardId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CardId() {
    return this.readOutput("CardId", StripeCardOutputsSchema.fields.CardId);
  }

  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      StripeCardOutputsSchema.fields.AccountId,
    );
  }
}

/**
 * The createStripeCardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeCardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeCardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeCardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeCardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeCardResource(fields);
}
