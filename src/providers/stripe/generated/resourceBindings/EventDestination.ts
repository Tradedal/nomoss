import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2CoreEventDestinationsIdInput,
  GetV2CoreEventDestinationsIdOutput,
} from "@nomoss/stripe-sdk/coreEventDestinations";
import {
  GetV2CoreEventDestinationsIdOperation,
  PostV2CoreEventDestinationsIdInput,
  PostV2CoreEventDestinationsIdOperation,
  type PostV2CoreEventDestinationsIdOutput,
  PostV2CoreEventDestinationsInput,
  PostV2CoreEventDestinationsOperation,
  type PostV2CoreEventDestinationsOutput,
} from "@nomoss/stripe-sdk/coreEventDestinations";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeEventDestinationPropsEntity } from "../resourceInputs/StripeEventDestinationPropsEntitySchema.js";
import type { StripeEventDestinationProps } from "../resourceInputs/StripeEventDestinationPropsSchema.js";
import {
  type StripeEventDestinationOutputs,
  StripeEventDestinationOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeEventDestinationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeEventDestinationOutputs(
  state: Pick<PostV2CoreEventDestinationsOutput, "id">,
): StripeEventDestinationOutputs {
  const outputs: StripeEventDestinationOutputs = {
    EventDestinationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeEventDestinationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeEventDestinationReadInput(
  outputs: StripeEventDestinationOutputs,
): GetV2CoreEventDestinationsIdInput {
  const input: GetV2CoreEventDestinationsIdInput = {
    id: outputs.EventDestinationId,
  };

  return input;
}

/**
 * The StripeEventDestinationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeEventDestinationResourceClient extends Context.Service<StripeEventDestinationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/EventDestination/StripeEventDestinationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeEventDestination.create")(function* (
        props: StripeEventDestinationProps,
      ) {
        const input: PostV2CoreEventDestinationsInput =
          yield* Schema.decodeUnknownEffect(PostV2CoreEventDestinationsInput)(
            props,
          );
        const created: PostV2CoreEventDestinationsOutput = yield* client.invoke(
          PostV2CoreEventDestinationsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeEventDestination.read")(function* (
        outputs: StripeEventDestinationOutputs,
      ) {
        const input: GetV2CoreEventDestinationsIdInput =
          bindStripeEventDestinationReadInput(outputs);
        const observed: GetV2CoreEventDestinationsIdOutput =
          yield* client.invoke(GetV2CoreEventDestinationsIdOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeEventDestination.update")(function* (
        outputs: StripeEventDestinationOutputs,
        changes: Omit<PostV2CoreEventDestinationsIdInput, "id">,
      ) {
        const input: PostV2CoreEventDestinationsIdInput =
          yield* Schema.decodeEffect(PostV2CoreEventDestinationsIdInput)({
            ...changes,
            id: outputs.EventDestinationId,
          });
        const changed: PostV2CoreEventDestinationsIdOutput =
          yield* client.invoke(PostV2CoreEventDestinationsIdOperation, input);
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

export const stripeEventDestinationResourceClientLayer = Layer.effect(
  StripeEventDestinationResourceClient,
  StripeEventDestinationResourceClient.make,
);
/**
 * The StripeEventDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeEventDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("core"),
  resource: Schema.tag("event-destination"),
});

/**
 * The StripeEventDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeEventDestinationResource<
  Props = StripeEventDestinationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeEventDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The EventDestinationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventDestinationId() {
    return this.readOutput(
      "EventDestinationId",
      StripeEventDestinationOutputsSchema.fields.EventDestinationId,
    );
  }
}

/**
 * The createStripeEventDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeEventDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeEventDestinationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeEventDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeEventDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeEventDestinationResource(fields);
}
