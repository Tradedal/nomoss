import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetRadarValueListsValueListInput,
  GetRadarValueListsValueListOutput,
} from "@nomoss/stripe-sdk/radarValueLists";
import {
  GetRadarValueListsValueListOperation,
  PostRadarValueListsInput,
  PostRadarValueListsOperation,
  type PostRadarValueListsOutput,
  PostRadarValueListsValueListInput,
  PostRadarValueListsValueListOperation,
  type PostRadarValueListsValueListOutput,
} from "@nomoss/stripe-sdk/radarValueLists";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeRadarValueListPropsEntity } from "../resourceInputs/StripeRadarValueListPropsEntitySchema.js";
import type { StripeRadarValueListProps } from "../resourceInputs/StripeRadarValueListPropsSchema.js";
import {
  type StripeRadarValueListOutputs,
  StripeRadarValueListOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeRadarValueListOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeRadarValueListOutputs(
  state: Pick<PostRadarValueListsOutput, "id">,
): StripeRadarValueListOutputs {
  const outputs: StripeRadarValueListOutputs = {
    RadarValueListId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeRadarValueListReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeRadarValueListReadInput(
  outputs: StripeRadarValueListOutputs,
): GetRadarValueListsValueListInput {
  const input: GetRadarValueListsValueListInput = {
    value_list: outputs.RadarValueListId,
  };

  return input;
}

/**
 * The StripeRadarValueListResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeRadarValueListResourceClient extends Context.Service<StripeRadarValueListResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/RadarValueList/StripeRadarValueListResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeRadarValueList.create")(function* (
        props: StripeRadarValueListProps,
      ) {
        const input: PostRadarValueListsInput =
          yield* Schema.decodeUnknownEffect(PostRadarValueListsInput)(props);
        const created: PostRadarValueListsOutput = yield* client.invoke(
          PostRadarValueListsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeRadarValueList.read")(function* (
        outputs: StripeRadarValueListOutputs,
      ) {
        const input: GetRadarValueListsValueListInput =
          bindStripeRadarValueListReadInput(outputs);
        const observed: GetRadarValueListsValueListOutput =
          yield* client.invoke(GetRadarValueListsValueListOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeRadarValueList.update")(function* (
        outputs: StripeRadarValueListOutputs,
        changes: Omit<PostRadarValueListsValueListInput, "value_list">,
      ) {
        const input: PostRadarValueListsValueListInput =
          yield* Schema.decodeEffect(PostRadarValueListsValueListInput)({
            ...changes,
            value_list: outputs.RadarValueListId,
          });
        const changed: PostRadarValueListsValueListOutput =
          yield* client.invoke(PostRadarValueListsValueListOperation, input);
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

export const stripeRadarValueListResourceClientLayer = Layer.effect(
  StripeRadarValueListResourceClient,
  StripeRadarValueListResourceClient.make,
);
/**
 * The StripeRadarValueListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeRadarValueListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("radar-value-list"),
});

/**
 * The StripeRadarValueListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeRadarValueListResource<
  Props = StripeRadarValueListPropsEntity,
> extends ResourceDeclaration<
  typeof StripeRadarValueListResourceTypeSchema.Type,
  Props
> {
  /**
   * The RadarValueListId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RadarValueListId() {
    return this.readOutput(
      "RadarValueListId",
      StripeRadarValueListOutputsSchema.fields.RadarValueListId,
    );
  }
}

/**
 * The createStripeRadarValueListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeRadarValueListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeRadarValueListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeRadarValueListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeRadarValueListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeRadarValueListResource(fields);
}
