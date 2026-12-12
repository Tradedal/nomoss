import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2MoneyManagementRecipientVerificationsIdInput,
  GetV2MoneyManagementRecipientVerificationsIdOutput,
} from "@nomoss/stripe-sdk/moneyManagementRecipientVerifications";
import {
  GetV2MoneyManagementRecipientVerificationsIdOperation,
  PostV2MoneyManagementRecipientVerificationsInput,
  PostV2MoneyManagementRecipientVerificationsOperation,
  type PostV2MoneyManagementRecipientVerificationsOutput,
} from "@nomoss/stripe-sdk/moneyManagementRecipientVerifications";
import type { StripeRecipientVerificationPropsEntity } from "../resourceInputs/StripeRecipientVerificationPropsEntitySchema.js";
import type { StripeRecipientVerificationProps } from "../resourceInputs/StripeRecipientVerificationPropsSchema.js";
import {
  type StripeRecipientVerificationOutputs,
  StripeRecipientVerificationOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeRecipientVerificationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeRecipientVerificationOutputs(
  state: Pick<PostV2MoneyManagementRecipientVerificationsOutput, "id">,
): StripeRecipientVerificationOutputs {
  const outputs: StripeRecipientVerificationOutputs = {
    RecipientVerificationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeRecipientVerificationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeRecipientVerificationReadInput(
  outputs: StripeRecipientVerificationOutputs,
): GetV2MoneyManagementRecipientVerificationsIdInput {
  const input: GetV2MoneyManagementRecipientVerificationsIdInput = {
    id: outputs.RecipientVerificationId,
  };

  return input;
}

/**
 * The StripeRecipientVerificationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeRecipientVerificationResourceClient extends Context.Service<StripeRecipientVerificationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/RecipientVerification/StripeRecipientVerificationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeRecipientVerification.create")(function* (
        props: StripeRecipientVerificationProps,
      ) {
        const input: PostV2MoneyManagementRecipientVerificationsInput =
          yield* Schema.decodeUnknownEffect(
            PostV2MoneyManagementRecipientVerificationsInput,
          )(props);
        const created: PostV2MoneyManagementRecipientVerificationsOutput =
          yield* client.invoke(
            PostV2MoneyManagementRecipientVerificationsOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeRecipientVerification.read")(function* (
        outputs: StripeRecipientVerificationOutputs,
      ) {
        const input: GetV2MoneyManagementRecipientVerificationsIdInput =
          bindStripeRecipientVerificationReadInput(outputs);
        const observed: GetV2MoneyManagementRecipientVerificationsIdOutput =
          yield* client.invoke(
            GetV2MoneyManagementRecipientVerificationsIdOperation,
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

export const stripeRecipientVerificationResourceClientLayer = Layer.effect(
  StripeRecipientVerificationResourceClient,
  StripeRecipientVerificationResourceClient.make,
);
/**
 * The StripeRecipientVerificationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeRecipientVerificationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("money_management"),
  resource: Schema.tag("recipient-verification"),
});

/**
 * The StripeRecipientVerificationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeRecipientVerificationResource<
  Props = StripeRecipientVerificationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeRecipientVerificationResourceTypeSchema.Type,
  Props
> {
  /**
   * The RecipientVerificationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecipientVerificationId() {
    return this.readOutput(
      "RecipientVerificationId",
      StripeRecipientVerificationOutputsSchema.fields.RecipientVerificationId,
    );
  }
}

/**
 * The createStripeRecipientVerificationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeRecipientVerificationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeRecipientVerificationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeRecipientVerificationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeRecipientVerificationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeRecipientVerificationResource(fields);
}
