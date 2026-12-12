import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2MoneyManagementFinancialAddressesIdInput,
  GetV2MoneyManagementFinancialAddressesIdOutput,
} from "@nomoss/stripe-sdk/moneyManagementFinancialAddresses";
import {
  GetV2MoneyManagementFinancialAddressesIdOperation,
  PostV2MoneyManagementFinancialAddressesInput,
  PostV2MoneyManagementFinancialAddressesOperation,
  type PostV2MoneyManagementFinancialAddressesOutput,
} from "@nomoss/stripe-sdk/moneyManagementFinancialAddresses";
import type { StripeFinancialAddressPropsEntity } from "../resourceInputs/StripeFinancialAddressPropsEntitySchema.js";
import type { StripeFinancialAddressProps } from "../resourceInputs/StripeFinancialAddressPropsSchema.js";
import {
  type StripeFinancialAddressOutputs,
  StripeFinancialAddressOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeFinancialAddressOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeFinancialAddressOutputs(
  state: Pick<PostV2MoneyManagementFinancialAddressesOutput, "id">,
): StripeFinancialAddressOutputs {
  const outputs: StripeFinancialAddressOutputs = {
    FinancialAddressId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeFinancialAddressReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeFinancialAddressReadInput(
  outputs: StripeFinancialAddressOutputs,
): GetV2MoneyManagementFinancialAddressesIdInput {
  const input: GetV2MoneyManagementFinancialAddressesIdInput = {
    id: outputs.FinancialAddressId,
  };

  return input;
}

/**
 * The StripeFinancialAddressResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeFinancialAddressResourceClient extends Context.Service<StripeFinancialAddressResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/FinancialAddress/StripeFinancialAddressResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeFinancialAddress.create")(function* (
        props: StripeFinancialAddressProps,
      ) {
        const input: PostV2MoneyManagementFinancialAddressesInput =
          yield* Schema.decodeUnknownEffect(
            PostV2MoneyManagementFinancialAddressesInput,
          )(props);
        const created: PostV2MoneyManagementFinancialAddressesOutput =
          yield* client.invoke(
            PostV2MoneyManagementFinancialAddressesOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeFinancialAddress.read")(function* (
        outputs: StripeFinancialAddressOutputs,
      ) {
        const input: GetV2MoneyManagementFinancialAddressesIdInput =
          bindStripeFinancialAddressReadInput(outputs);
        const observed: GetV2MoneyManagementFinancialAddressesIdOutput =
          yield* client.invoke(
            GetV2MoneyManagementFinancialAddressesIdOperation,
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

export const stripeFinancialAddressResourceClientLayer = Layer.effect(
  StripeFinancialAddressResourceClient,
  StripeFinancialAddressResourceClient.make,
);
/**
 * The StripeFinancialAddressResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeFinancialAddressResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("money_management"),
  resource: Schema.tag("financial-address"),
});

/**
 * The StripeFinancialAddressResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeFinancialAddressResource<
  Props = StripeFinancialAddressPropsEntity,
> extends ResourceDeclaration<
  typeof StripeFinancialAddressResourceTypeSchema.Type,
  Props
> {
  /**
   * The FinancialAddressId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FinancialAddressId() {
    return this.readOutput(
      "FinancialAddressId",
      StripeFinancialAddressOutputsSchema.fields.FinancialAddressId,
    );
  }
}

/**
 * The createStripeFinancialAddressDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeFinancialAddressDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeFinancialAddressResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeFinancialAddressResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeFinancialAddressResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeFinancialAddressResource(fields);
}
