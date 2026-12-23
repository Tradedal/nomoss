import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTreasuryFinancialAccountsFinancialAccountInput,
  GetTreasuryFinancialAccountsFinancialAccountOutput,
} from "@nomoss/stripe-sdk/treasuryFinancialAccounts";
import {
  GetTreasuryFinancialAccountsFinancialAccountOperation,
  PostTreasuryFinancialAccountsFinancialAccountInput,
  PostTreasuryFinancialAccountsFinancialAccountOperation,
  type PostTreasuryFinancialAccountsFinancialAccountOutput,
  PostTreasuryFinancialAccountsInput,
  PostTreasuryFinancialAccountsOperation,
  type PostTreasuryFinancialAccountsOutput,
} from "@nomoss/stripe-sdk/treasuryFinancialAccounts";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTreasuryFinancialAccountPropsEntity } from "../resourceInputs/StripeTreasuryFinancialAccountPropsEntitySchema.js";
import type { StripeTreasuryFinancialAccountProps } from "../resourceInputs/StripeTreasuryFinancialAccountPropsSchema.js";
import {
  type StripeTreasuryFinancialAccountOutputs,
  StripeTreasuryFinancialAccountOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTreasuryFinancialAccountOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTreasuryFinancialAccountOutputs(
  state: Pick<PostTreasuryFinancialAccountsOutput, "id">,
): StripeTreasuryFinancialAccountOutputs {
  const outputs: StripeTreasuryFinancialAccountOutputs = {
    TreasuryFinancialAccountId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTreasuryFinancialAccountReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTreasuryFinancialAccountReadInput(
  outputs: StripeTreasuryFinancialAccountOutputs,
): GetTreasuryFinancialAccountsFinancialAccountInput {
  const input: GetTreasuryFinancialAccountsFinancialAccountInput = {
    financial_account: outputs.TreasuryFinancialAccountId,
  };

  return input;
}

/**
 * The StripeTreasuryFinancialAccountResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTreasuryFinancialAccountResourceClient extends Context.Service<StripeTreasuryFinancialAccountResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TreasuryFinancialAccount/StripeTreasuryFinancialAccountResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTreasuryFinancialAccount.create")(
        function* (props: StripeTreasuryFinancialAccountProps) {
          const input: PostTreasuryFinancialAccountsInput =
            yield* Schema.decodeUnknownEffect(
              PostTreasuryFinancialAccountsInput,
            )(props);
          const created: PostTreasuryFinancialAccountsOutput =
            yield* client.invoke(PostTreasuryFinancialAccountsOperation, input);
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTreasuryFinancialAccount.read")(function* (
        outputs: StripeTreasuryFinancialAccountOutputs,
      ) {
        const input: GetTreasuryFinancialAccountsFinancialAccountInput =
          bindStripeTreasuryFinancialAccountReadInput(outputs);
        const observed: GetTreasuryFinancialAccountsFinancialAccountOutput =
          yield* client.invoke(
            GetTreasuryFinancialAccountsFinancialAccountOperation,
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
      const update = Effect.fn("StripeTreasuryFinancialAccount.update")(
        function* (
          outputs: StripeTreasuryFinancialAccountOutputs,
          changes: Omit<
            PostTreasuryFinancialAccountsFinancialAccountInput,
            "financial_account"
          >,
        ) {
          const input: PostTreasuryFinancialAccountsFinancialAccountInput =
            yield* Schema.decodeEffect(
              PostTreasuryFinancialAccountsFinancialAccountInput,
            )({
              ...changes,
              financial_account: outputs.TreasuryFinancialAccountId,
            });
          const changed: PostTreasuryFinancialAccountsFinancialAccountOutput =
            yield* client.invoke(
              PostTreasuryFinancialAccountsFinancialAccountOperation,
              input,
            );
          return changed;
        },
      );

      return {
        create,
        read,
        update,
      };
    }),
  },
) {}

export const stripeTreasuryFinancialAccountResourceClientLayer = Layer.effect(
  StripeTreasuryFinancialAccountResourceClient,
  StripeTreasuryFinancialAccountResourceClient.make,
);
/**
 * The StripeTreasuryFinancialAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTreasuryFinancialAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("treasury-financial-account"),
});

/**
 * The StripeTreasuryFinancialAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTreasuryFinancialAccountResource<
  Props = StripeTreasuryFinancialAccountPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTreasuryFinancialAccountResourceTypeSchema.Type,
  Props
> {
  /**
   * The TreasuryFinancialAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TreasuryFinancialAccountId() {
    return this.readOutput(
      "TreasuryFinancialAccountId",
      StripeTreasuryFinancialAccountOutputsSchema.fields
        .TreasuryFinancialAccountId,
    );
  }
}

/**
 * The createStripeTreasuryFinancialAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTreasuryFinancialAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeTreasuryFinancialAccountResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTreasuryFinancialAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTreasuryFinancialAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTreasuryFinancialAccountResource(fields);
}
