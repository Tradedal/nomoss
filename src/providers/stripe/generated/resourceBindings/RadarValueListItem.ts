import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetRadarValueListItemsItemInput,
  GetRadarValueListItemsItemOutput,
} from "@nomoss/stripe-sdk/radarValueListItems";
import {
  GetRadarValueListItemsItemOperation,
  PostRadarValueListItemsInput,
  PostRadarValueListItemsOperation,
  type PostRadarValueListItemsOutput,
} from "@nomoss/stripe-sdk/radarValueListItems";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeRadarValueListItemPropsEntity } from "../resourceInputs/StripeRadarValueListItemPropsEntitySchema.js";
import type { StripeRadarValueListItemProps } from "../resourceInputs/StripeRadarValueListItemPropsSchema.js";
import {
  type StripeRadarValueListItemOutputs,
  StripeRadarValueListItemOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeRadarValueListItemOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeRadarValueListItemOutputs(
  state: Pick<PostRadarValueListItemsOutput, "id">,
): StripeRadarValueListItemOutputs {
  const outputs: StripeRadarValueListItemOutputs = {
    RadarValueListItemId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeRadarValueListItemReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeRadarValueListItemReadInput(
  outputs: StripeRadarValueListItemOutputs,
): GetRadarValueListItemsItemInput {
  const input: GetRadarValueListItemsItemInput = {
    item: outputs.RadarValueListItemId,
  };

  return input;
}

/**
 * The StripeRadarValueListItemResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeRadarValueListItemResourceClient extends Context.Service<StripeRadarValueListItemResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/RadarValueListItem/StripeRadarValueListItemResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeRadarValueListItem.create")(function* (
        props: StripeRadarValueListItemProps,
      ) {
        const input: PostRadarValueListItemsInput =
          yield* Schema.decodeUnknownEffect(PostRadarValueListItemsInput)(
            props,
          );
        const created: PostRadarValueListItemsOutput = yield* client.invoke(
          PostRadarValueListItemsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeRadarValueListItem.read")(function* (
        outputs: StripeRadarValueListItemOutputs,
      ) {
        const input: GetRadarValueListItemsItemInput =
          bindStripeRadarValueListItemReadInput(outputs);
        const observed: GetRadarValueListItemsItemOutput = yield* client.invoke(
          GetRadarValueListItemsItemOperation,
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

export const stripeRadarValueListItemResourceClientLayer = Layer.effect(
  StripeRadarValueListItemResourceClient,
  StripeRadarValueListItemResourceClient.make,
);
/**
 * The StripeRadarValueListItemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeRadarValueListItemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("radar-value-list-item"),
});

/**
 * The StripeRadarValueListItemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeRadarValueListItemResource<
  Props = StripeRadarValueListItemPropsEntity,
> extends ResourceDeclaration<
  typeof StripeRadarValueListItemResourceTypeSchema.Type,
  Props
> {
  /**
   * The RadarValueListItemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RadarValueListItemId() {
    return this.readOutput(
      "RadarValueListItemId",
      StripeRadarValueListItemOutputsSchema.fields.RadarValueListItemId,
    );
  }
}

/**
 * The createStripeRadarValueListItemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeRadarValueListItemDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeRadarValueListItemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeRadarValueListItemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeRadarValueListItemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeRadarValueListItemResource(fields);
}
