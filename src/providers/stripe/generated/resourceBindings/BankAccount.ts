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
import type { StripeBankAccountPropsEntity } from "../resourceInputs/StripeBankAccountPropsEntitySchema.js";
import type { StripeBankAccountProps } from "../resourceInputs/StripeBankAccountPropsSchema.js";
import {
  type StripeBankAccountOutputs,
  StripeBankAccountOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeBankAccountOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 * StripeResourcePolicy supplies identity fields from creation parameters
 * before ResourceModel validates the complete saved outputs.
 */
export function projectStripeBankAccountOutputs(
  state: Pick<PostAccountsAccountExternalAccountsOutput, "id">,
): Omit<StripeBankAccountOutputs, "AccountId"> {
  const outputs: Omit<StripeBankAccountOutputs, "AccountId"> = {
    BankAccountId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeBankAccountReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeBankAccountReadInput(
  outputs: StripeBankAccountOutputs,
): GetAccountsAccountExternalAccountsIdInput {
  const input: GetAccountsAccountExternalAccountsIdInput = {
    id: outputs.BankAccountId,
    account: outputs.AccountId,
  };

  return input;
}

/**
 * The StripeBankAccountResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeBankAccountResourceClient extends Context.Service<StripeBankAccountResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/BankAccount/StripeBankAccountResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeBankAccount.create")(function* (
        props: StripeBankAccountProps,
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
      const read = Effect.fn("StripeBankAccount.read")(function* (
        outputs: StripeBankAccountOutputs,
      ) {
        const input: GetAccountsAccountExternalAccountsIdInput =
          bindStripeBankAccountReadInput(outputs);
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
      const update = Effect.fn("StripeBankAccount.update")(function* (
        outputs: StripeBankAccountOutputs,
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
            id: outputs.BankAccountId,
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

export const stripeBankAccountResourceClientLayer = Layer.effect(
  StripeBankAccountResourceClient,
  StripeBankAccountResourceClient.make,
);
/**
 * The StripeBankAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeBankAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("bank-account"),
});

/**
 * The StripeBankAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeBankAccountResource<
  Props = StripeBankAccountPropsEntity,
> extends ResourceDeclaration<
  typeof StripeBankAccountResourceTypeSchema.Type,
  Props
> {
  /**
   * The BankAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BankAccountId() {
    return this.readOutput(
      "BankAccountId",
      StripeBankAccountOutputsSchema.fields.BankAccountId,
    );
  }

  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      StripeBankAccountOutputsSchema.fields.AccountId,
    );
  }
}

/**
 * The createStripeBankAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeBankAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeBankAccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBankAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeBankAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeBankAccountResource(fields);
}
