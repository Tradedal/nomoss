import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2CoreVaultGbBankAccountsIdInput,
  GetV2CoreVaultGbBankAccountsIdOutput,
} from "@nomoss/stripe-sdk/coreVaultGbBankAccounts";
import {
  GetV2CoreVaultGbBankAccountsIdOperation,
  PostV2CoreVaultGbBankAccountsInput,
  PostV2CoreVaultGbBankAccountsOperation,
  type PostV2CoreVaultGbBankAccountsOutput,
} from "@nomoss/stripe-sdk/coreVaultGbBankAccounts";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeGBBankAccountPropsEntity } from "../resourceInputs/StripeGBBankAccountPropsEntitySchema.js";
import type { StripeGBBankAccountProps } from "../resourceInputs/StripeGBBankAccountPropsSchema.js";
import {
  type StripeGBBankAccountOutputs,
  StripeGBBankAccountOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeGBBankAccountOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeGBBankAccountOutputs(
  state: Pick<PostV2CoreVaultGbBankAccountsOutput, "id">,
): StripeGBBankAccountOutputs {
  const outputs: StripeGBBankAccountOutputs = {
    GBBankAccountId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeGBBankAccountReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeGBBankAccountReadInput(
  outputs: StripeGBBankAccountOutputs,
): GetV2CoreVaultGbBankAccountsIdInput {
  const input: GetV2CoreVaultGbBankAccountsIdInput = {
    id: outputs.GBBankAccountId,
  };

  return input;
}

/**
 * The StripeGBBankAccountResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeGBBankAccountResourceClient extends Context.Service<StripeGBBankAccountResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/GBBankAccount/StripeGBBankAccountResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeGBBankAccount.create")(function* (
        props: StripeGBBankAccountProps,
      ) {
        const input: PostV2CoreVaultGbBankAccountsInput =
          yield* Schema.decodeUnknownEffect(PostV2CoreVaultGbBankAccountsInput)(
            props,
          );
        const created: PostV2CoreVaultGbBankAccountsOutput =
          yield* client.invoke(PostV2CoreVaultGbBankAccountsOperation, input);
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeGBBankAccount.read")(function* (
        outputs: StripeGBBankAccountOutputs,
      ) {
        const input: GetV2CoreVaultGbBankAccountsIdInput =
          bindStripeGBBankAccountReadInput(outputs);
        const observed: GetV2CoreVaultGbBankAccountsIdOutput =
          yield* client.invoke(GetV2CoreVaultGbBankAccountsIdOperation, input);
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeGBBankAccountResourceClientLayer = Layer.effect(
  StripeGBBankAccountResourceClient,
  StripeGBBankAccountResourceClient.make,
);
/**
 * The StripeGBBankAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeGBBankAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("core"),
  resource: Schema.tag("gbbank-account"),
});

/**
 * The StripeGBBankAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeGBBankAccountResource<
  Props = StripeGBBankAccountPropsEntity,
> extends ResourceDeclaration<
  typeof StripeGBBankAccountResourceTypeSchema.Type,
  Props
> {
  /**
   * The GBBankAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GBBankAccountId() {
    return this.readOutput(
      "GBBankAccountId",
      StripeGBBankAccountOutputsSchema.fields.GBBankAccountId,
    );
  }
}

/**
 * The createStripeGBBankAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeGBBankAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeGBBankAccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeGBBankAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeGBBankAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeGBBankAccountResource(fields);
}
