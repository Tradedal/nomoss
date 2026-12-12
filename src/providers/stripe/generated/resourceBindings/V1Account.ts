import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeV1AccountPropsEntity } from "../resourceInputs/StripeV1AccountPropsEntitySchema.js";
import type { StripeV1AccountProps } from "../resourceInputs/StripeV1AccountPropsSchema.js";
import {
  type StripeV1AccountOutputs,
  StripeV1AccountOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetAccountsAccountInput,
  GetAccountsAccountOutput,
} from "@nomoss/stripe-sdk/v1Accounts";
import {
  GetAccountsAccountOperation,
  PostAccountsAccountInput,
  PostAccountsAccountOperation,
  type PostAccountsAccountOutput,
  PostAccountsInput,
  PostAccountsOperation,
  type PostAccountsOutput,
} from "@nomoss/stripe-sdk/v1Accounts";

/**
 * The projectStripeV1AccountOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeV1AccountOutputs(
  state: Pick<PostAccountsOutput, "id">,
): StripeV1AccountOutputs {
  const outputs: StripeV1AccountOutputs = {
    V1AccountId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeV1AccountReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeV1AccountReadInput(
  outputs: StripeV1AccountOutputs,
): GetAccountsAccountInput {
  const input: GetAccountsAccountInput = {
    account: outputs.V1AccountId,
  };

  return input;
}

/**
 * The StripeV1AccountResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeV1AccountResourceClient extends Context.Service<StripeV1AccountResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/V1Account/StripeV1AccountResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeV1Account.create")(function* (
        props: StripeV1AccountProps,
      ) {
        const input: PostAccountsInput =
          yield* Schema.decodeUnknownEffect(PostAccountsInput)(props);
        const created: PostAccountsOutput = yield* client.invoke(
          PostAccountsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeV1Account.read")(function* (
        outputs: StripeV1AccountOutputs,
      ) {
        const input: GetAccountsAccountInput =
          bindStripeV1AccountReadInput(outputs);
        const observed: GetAccountsAccountOutput = yield* client.invoke(
          GetAccountsAccountOperation,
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
      const update = Effect.fn("StripeV1Account.update")(function* (
        outputs: StripeV1AccountOutputs,
        changes: Omit<PostAccountsAccountInput, "account">,
      ) {
        const input: PostAccountsAccountInput = yield* Schema.decodeEffect(
          PostAccountsAccountInput,
        )({
          ...changes,
          account: outputs.V1AccountId,
        });
        const changed: PostAccountsAccountOutput = yield* client.invoke(
          PostAccountsAccountOperation,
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

export const stripeV1AccountResourceClientLayer = Layer.effect(
  StripeV1AccountResourceClient,
  StripeV1AccountResourceClient.make,
);
/**
 * The StripeV1AccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeV1AccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("v1-account"),
});

/**
 * The StripeV1AccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeV1AccountResource<
  Props = StripeV1AccountPropsEntity,
> extends ResourceDeclaration<
  typeof StripeV1AccountResourceTypeSchema.Type,
  Props
> {
  /**
   * The V1AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get V1AccountId() {
    return this.readOutput(
      "V1AccountId",
      StripeV1AccountOutputsSchema.fields.V1AccountId,
    );
  }
}

/**
 * The createStripeV1AccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeV1AccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeV1AccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeV1AccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeV1AccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeV1AccountResource(fields);
}
