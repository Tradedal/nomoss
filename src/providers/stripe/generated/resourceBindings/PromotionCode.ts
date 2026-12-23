import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPromotionCodesPromotionCodeInput,
  GetPromotionCodesPromotionCodeOutput,
} from "@nomoss/stripe-sdk/promotionCodes";
import {
  GetPromotionCodesPromotionCodeOperation,
  PostPromotionCodesInput,
  PostPromotionCodesOperation,
  type PostPromotionCodesOutput,
  PostPromotionCodesPromotionCodeInput,
  PostPromotionCodesPromotionCodeOperation,
  type PostPromotionCodesPromotionCodeOutput,
} from "@nomoss/stripe-sdk/promotionCodes";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripePromotionCodePropsEntity } from "../resourceInputs/StripePromotionCodePropsEntitySchema.js";
import type { StripePromotionCodeProps } from "../resourceInputs/StripePromotionCodePropsSchema.js";
import {
  type StripePromotionCodeOutputs,
  StripePromotionCodeOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePromotionCodeOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePromotionCodeOutputs(
  state: Pick<PostPromotionCodesOutput, "id">,
): StripePromotionCodeOutputs {
  const outputs: StripePromotionCodeOutputs = {
    PromotionCodeId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePromotionCodeReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePromotionCodeReadInput(
  outputs: StripePromotionCodeOutputs,
): GetPromotionCodesPromotionCodeInput {
  const input: GetPromotionCodesPromotionCodeInput = {
    promotion_code: outputs.PromotionCodeId,
  };

  return input;
}

/**
 * The StripePromotionCodeResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePromotionCodeResourceClient extends Context.Service<StripePromotionCodeResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/PromotionCode/StripePromotionCodeResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePromotionCode.create")(function* (
        props: StripePromotionCodeProps,
      ) {
        const input: PostPromotionCodesInput =
          yield* Schema.decodeUnknownEffect(PostPromotionCodesInput)(props);
        const created: PostPromotionCodesOutput = yield* client.invoke(
          PostPromotionCodesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripePromotionCode.read")(function* (
        outputs: StripePromotionCodeOutputs,
      ) {
        const input: GetPromotionCodesPromotionCodeInput =
          bindStripePromotionCodeReadInput(outputs);
        const observed: GetPromotionCodesPromotionCodeOutput =
          yield* client.invoke(GetPromotionCodesPromotionCodeOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripePromotionCode.update")(function* (
        outputs: StripePromotionCodeOutputs,
        changes: Omit<PostPromotionCodesPromotionCodeInput, "promotion_code">,
      ) {
        const input: PostPromotionCodesPromotionCodeInput =
          yield* Schema.decodeEffect(PostPromotionCodesPromotionCodeInput)({
            ...changes,
            promotion_code: outputs.PromotionCodeId,
          });
        const changed: PostPromotionCodesPromotionCodeOutput =
          yield* client.invoke(PostPromotionCodesPromotionCodeOperation, input);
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

export const stripePromotionCodeResourceClientLayer = Layer.effect(
  StripePromotionCodeResourceClient,
  StripePromotionCodeResourceClient.make,
);
/**
 * The StripePromotionCodeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePromotionCodeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("promotion-code"),
});

/**
 * The StripePromotionCodeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePromotionCodeResource<
  Props = StripePromotionCodePropsEntity,
> extends ResourceDeclaration<
  typeof StripePromotionCodeResourceTypeSchema.Type,
  Props
> {
  /**
   * The PromotionCodeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PromotionCodeId() {
    return this.readOutput(
      "PromotionCodeId",
      StripePromotionCodeOutputsSchema.fields.PromotionCodeId,
    );
  }
}

/**
 * The createStripePromotionCodeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePromotionCodeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripePromotionCodeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePromotionCodeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePromotionCodeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePromotionCodeResource(fields);
}
