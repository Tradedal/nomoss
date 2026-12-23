import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2CoreVaultUsBankAccountsIdInput,
  GetV2CoreVaultUsBankAccountsIdOutput,
} from "@nomoss/stripe-sdk/coreVaultUsBankAccounts";
import {
  GetV2CoreVaultUsBankAccountsIdOperation,
  PostV2CoreVaultUsBankAccountsIdInput,
  PostV2CoreVaultUsBankAccountsIdOperation,
  type PostV2CoreVaultUsBankAccountsIdOutput,
  PostV2CoreVaultUsBankAccountsInput,
  PostV2CoreVaultUsBankAccountsOperation,
  type PostV2CoreVaultUsBankAccountsOutput,
} from "@nomoss/stripe-sdk/coreVaultUsBankAccounts";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeUSBankAccountPropsEntity } from "../resourceInputs/StripeUSBankAccountPropsEntitySchema.js";
import type { StripeUSBankAccountProps } from "../resourceInputs/StripeUSBankAccountPropsSchema.js";
import {
  type StripeUSBankAccountOutputs,
  StripeUSBankAccountOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeUSBankAccountOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeUSBankAccountOutputs(
  state: Pick<PostV2CoreVaultUsBankAccountsOutput, "id">,
): StripeUSBankAccountOutputs {
  const outputs: StripeUSBankAccountOutputs = {
    USBankAccountId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeUSBankAccountReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeUSBankAccountReadInput(
  outputs: StripeUSBankAccountOutputs,
): GetV2CoreVaultUsBankAccountsIdInput {
  const input: GetV2CoreVaultUsBankAccountsIdInput = {
    id: outputs.USBankAccountId,
  };

  return input;
}

/**
 * The StripeUSBankAccountResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeUSBankAccountResourceClient extends Context.Service<StripeUSBankAccountResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/USBankAccount/StripeUSBankAccountResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeUSBankAccount.create")(function* (
        props: StripeUSBankAccountProps,
      ) {
        const input: PostV2CoreVaultUsBankAccountsInput =
          yield* Schema.decodeUnknownEffect(PostV2CoreVaultUsBankAccountsInput)(
            props,
          );
        const created: PostV2CoreVaultUsBankAccountsOutput =
          yield* client.invoke(PostV2CoreVaultUsBankAccountsOperation, input);
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeUSBankAccount.read")(function* (
        outputs: StripeUSBankAccountOutputs,
      ) {
        const input: GetV2CoreVaultUsBankAccountsIdInput =
          bindStripeUSBankAccountReadInput(outputs);
        const observed: GetV2CoreVaultUsBankAccountsIdOutput =
          yield* client.invoke(GetV2CoreVaultUsBankAccountsIdOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeUSBankAccount.update")(function* (
        outputs: StripeUSBankAccountOutputs,
        changes: Omit<PostV2CoreVaultUsBankAccountsIdInput, "id">,
      ) {
        const input: PostV2CoreVaultUsBankAccountsIdInput =
          yield* Schema.decodeEffect(PostV2CoreVaultUsBankAccountsIdInput)({
            ...changes,
            id: outputs.USBankAccountId,
          });
        const changed: PostV2CoreVaultUsBankAccountsIdOutput =
          yield* client.invoke(PostV2CoreVaultUsBankAccountsIdOperation, input);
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

export const stripeUSBankAccountResourceClientLayer = Layer.effect(
  StripeUSBankAccountResourceClient,
  StripeUSBankAccountResourceClient.make,
);
/**
 * The StripeUSBankAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeUSBankAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("core"),
  resource: Schema.tag("usbank-account"),
});

/**
 * The StripeUSBankAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeUSBankAccountResource<
  Props = StripeUSBankAccountPropsEntity,
> extends ResourceDeclaration<
  typeof StripeUSBankAccountResourceTypeSchema.Type,
  Props
> {
  /**
   * The USBankAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get USBankAccountId() {
    return this.readOutput(
      "USBankAccountId",
      StripeUSBankAccountOutputsSchema.fields.USBankAccountId,
    );
  }
}

/**
 * The createStripeUSBankAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeUSBankAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeUSBankAccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeUSBankAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeUSBankAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeUSBankAccountResource(fields);
}
