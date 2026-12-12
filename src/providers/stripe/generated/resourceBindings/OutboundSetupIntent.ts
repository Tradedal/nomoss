import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2MoneyManagementOutboundSetupIntentsIdInput,
  GetV2MoneyManagementOutboundSetupIntentsIdOutput,
} from "@nomoss/stripe-sdk/moneyManagementOutboundSetupIntents";
import {
  GetV2MoneyManagementOutboundSetupIntentsIdOperation,
  PostV2MoneyManagementOutboundSetupIntentsIdInput,
  PostV2MoneyManagementOutboundSetupIntentsIdOperation,
  type PostV2MoneyManagementOutboundSetupIntentsIdOutput,
  PostV2MoneyManagementOutboundSetupIntentsInput,
  PostV2MoneyManagementOutboundSetupIntentsOperation,
  type PostV2MoneyManagementOutboundSetupIntentsOutput,
} from "@nomoss/stripe-sdk/moneyManagementOutboundSetupIntents";
import type { StripeOutboundSetupIntentPropsEntity } from "../resourceInputs/StripeOutboundSetupIntentPropsEntitySchema.js";
import type { StripeOutboundSetupIntentProps } from "../resourceInputs/StripeOutboundSetupIntentPropsSchema.js";
import {
  type StripeOutboundSetupIntentOutputs,
  StripeOutboundSetupIntentOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeOutboundSetupIntentOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeOutboundSetupIntentOutputs(
  state: Pick<PostV2MoneyManagementOutboundSetupIntentsOutput, "id">,
): StripeOutboundSetupIntentOutputs {
  const outputs: StripeOutboundSetupIntentOutputs = {
    OutboundSetupIntentId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeOutboundSetupIntentReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeOutboundSetupIntentReadInput(
  outputs: StripeOutboundSetupIntentOutputs,
): GetV2MoneyManagementOutboundSetupIntentsIdInput {
  const input: GetV2MoneyManagementOutboundSetupIntentsIdInput = {
    id: outputs.OutboundSetupIntentId,
  };

  return input;
}

/**
 * The StripeOutboundSetupIntentResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeOutboundSetupIntentResourceClient extends Context.Service<StripeOutboundSetupIntentResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/OutboundSetupIntent/StripeOutboundSetupIntentResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeOutboundSetupIntent.create")(function* (
        props: StripeOutboundSetupIntentProps,
      ) {
        const input: PostV2MoneyManagementOutboundSetupIntentsInput =
          yield* Schema.decodeUnknownEffect(
            PostV2MoneyManagementOutboundSetupIntentsInput,
          )(props);
        const created: PostV2MoneyManagementOutboundSetupIntentsOutput =
          yield* client.invoke(
            PostV2MoneyManagementOutboundSetupIntentsOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeOutboundSetupIntent.read")(function* (
        outputs: StripeOutboundSetupIntentOutputs,
      ) {
        const input: GetV2MoneyManagementOutboundSetupIntentsIdInput =
          bindStripeOutboundSetupIntentReadInput(outputs);
        const observed: GetV2MoneyManagementOutboundSetupIntentsIdOutput =
          yield* client.invoke(
            GetV2MoneyManagementOutboundSetupIntentsIdOperation,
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
      const update = Effect.fn("StripeOutboundSetupIntent.update")(function* (
        outputs: StripeOutboundSetupIntentOutputs,
        changes: Omit<PostV2MoneyManagementOutboundSetupIntentsIdInput, "id">,
      ) {
        const input: PostV2MoneyManagementOutboundSetupIntentsIdInput =
          yield* Schema.decodeEffect(
            PostV2MoneyManagementOutboundSetupIntentsIdInput,
          )({
            ...changes,
            id: outputs.OutboundSetupIntentId,
          });
        const changed: PostV2MoneyManagementOutboundSetupIntentsIdOutput =
          yield* client.invoke(
            PostV2MoneyManagementOutboundSetupIntentsIdOperation,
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

export const stripeOutboundSetupIntentResourceClientLayer = Layer.effect(
  StripeOutboundSetupIntentResourceClient,
  StripeOutboundSetupIntentResourceClient.make,
);
/**
 * The StripeOutboundSetupIntentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeOutboundSetupIntentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("money_management"),
  resource: Schema.tag("outbound-setup-intent"),
});

/**
 * The StripeOutboundSetupIntentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeOutboundSetupIntentResource<
  Props = StripeOutboundSetupIntentPropsEntity,
> extends ResourceDeclaration<
  typeof StripeOutboundSetupIntentResourceTypeSchema.Type,
  Props
> {
  /**
   * The OutboundSetupIntentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutboundSetupIntentId() {
    return this.readOutput(
      "OutboundSetupIntentId",
      StripeOutboundSetupIntentOutputsSchema.fields.OutboundSetupIntentId,
    );
  }
}

/**
 * The createStripeOutboundSetupIntentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeOutboundSetupIntentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeOutboundSetupIntentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeOutboundSetupIntentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeOutboundSetupIntentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeOutboundSetupIntentResource(fields);
}
