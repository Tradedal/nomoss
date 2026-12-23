import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetCouponsCouponInput,
  GetCouponsCouponOutput,
} from "@nomoss/stripe-sdk/coupons";
import {
  GetCouponsCouponOperation,
  PostCouponsCouponInput,
  PostCouponsCouponOperation,
  type PostCouponsCouponOutput,
  PostCouponsInput,
  PostCouponsOperation,
  type PostCouponsOutput,
} from "@nomoss/stripe-sdk/coupons";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeCouponPropsEntity } from "../resourceInputs/StripeCouponPropsEntitySchema.js";
import type { StripeCouponProps } from "../resourceInputs/StripeCouponPropsSchema.js";
import {
  type StripeCouponOutputs,
  StripeCouponOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeCouponOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeCouponOutputs(
  state: Pick<PostCouponsOutput, "id">,
): StripeCouponOutputs {
  const outputs: StripeCouponOutputs = {
    CouponId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeCouponReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeCouponReadInput(
  outputs: StripeCouponOutputs,
): GetCouponsCouponInput {
  const input: GetCouponsCouponInput = {
    coupon: outputs.CouponId,
  };

  return input;
}

/**
 * The StripeCouponResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeCouponResourceClient extends Context.Service<StripeCouponResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Coupon/StripeCouponResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeCoupon.create")(function* (
        props: StripeCouponProps,
      ) {
        const input: PostCouponsInput =
          yield* Schema.decodeUnknownEffect(PostCouponsInput)(props);
        const created: PostCouponsOutput = yield* client.invoke(
          PostCouponsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeCoupon.read")(function* (
        outputs: StripeCouponOutputs,
      ) {
        const input: GetCouponsCouponInput = bindStripeCouponReadInput(outputs);
        const observed: GetCouponsCouponOutput = yield* client.invoke(
          GetCouponsCouponOperation,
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
      const update = Effect.fn("StripeCoupon.update")(function* (
        outputs: StripeCouponOutputs,
        changes: Omit<PostCouponsCouponInput, "coupon">,
      ) {
        const input: PostCouponsCouponInput = yield* Schema.decodeEffect(
          PostCouponsCouponInput,
        )({
          ...changes,
          coupon: outputs.CouponId,
        });
        const changed: PostCouponsCouponOutput = yield* client.invoke(
          PostCouponsCouponOperation,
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

export const stripeCouponResourceClientLayer = Layer.effect(
  StripeCouponResourceClient,
  StripeCouponResourceClient.make,
);
/**
 * The StripeCouponResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeCouponResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("coupon"),
});

/**
 * The StripeCouponResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeCouponResource<
  Props = StripeCouponPropsEntity,
> extends ResourceDeclaration<
  typeof StripeCouponResourceTypeSchema.Type,
  Props
> {
  /**
   * The CouponId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CouponId() {
    return this.readOutput(
      "CouponId",
      StripeCouponOutputsSchema.fields.CouponId,
    );
  }
}

/**
 * The createStripeCouponDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeCouponDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeCouponResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeCouponResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeCouponResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeCouponResource(fields);
}
