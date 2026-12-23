import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTreasuryCreditReversalsCreditReversalInput,
  GetTreasuryCreditReversalsCreditReversalOutput,
} from "@nomoss/stripe-sdk/treasuryCreditReversals";
import {
  GetTreasuryCreditReversalsCreditReversalOperation,
  PostTreasuryCreditReversalsInput,
  PostTreasuryCreditReversalsOperation,
  type PostTreasuryCreditReversalsOutput,
} from "@nomoss/stripe-sdk/treasuryCreditReversals";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTreasuryCreditReversalPropsEntity } from "../resourceInputs/StripeTreasuryCreditReversalPropsEntitySchema.js";
import type { StripeTreasuryCreditReversalProps } from "../resourceInputs/StripeTreasuryCreditReversalPropsSchema.js";
import {
  type StripeTreasuryCreditReversalOutputs,
  StripeTreasuryCreditReversalOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTreasuryCreditReversalOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTreasuryCreditReversalOutputs(
  state: Pick<PostTreasuryCreditReversalsOutput, "id">,
): StripeTreasuryCreditReversalOutputs {
  const outputs: StripeTreasuryCreditReversalOutputs = {
    TreasuryCreditReversalId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTreasuryCreditReversalReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTreasuryCreditReversalReadInput(
  outputs: StripeTreasuryCreditReversalOutputs,
): GetTreasuryCreditReversalsCreditReversalInput {
  const input: GetTreasuryCreditReversalsCreditReversalInput = {
    credit_reversal: outputs.TreasuryCreditReversalId,
  };

  return input;
}

/**
 * The StripeTreasuryCreditReversalResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTreasuryCreditReversalResourceClient extends Context.Service<StripeTreasuryCreditReversalResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TreasuryCreditReversal/StripeTreasuryCreditReversalResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTreasuryCreditReversal.create")(
        function* (props: StripeTreasuryCreditReversalProps) {
          const input: PostTreasuryCreditReversalsInput =
            yield* Schema.decodeUnknownEffect(PostTreasuryCreditReversalsInput)(
              props,
            );
          const created: PostTreasuryCreditReversalsOutput =
            yield* client.invoke(PostTreasuryCreditReversalsOperation, input);
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTreasuryCreditReversal.read")(function* (
        outputs: StripeTreasuryCreditReversalOutputs,
      ) {
        const input: GetTreasuryCreditReversalsCreditReversalInput =
          bindStripeTreasuryCreditReversalReadInput(outputs);
        const observed: GetTreasuryCreditReversalsCreditReversalOutput =
          yield* client.invoke(
            GetTreasuryCreditReversalsCreditReversalOperation,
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

export const stripeTreasuryCreditReversalResourceClientLayer = Layer.effect(
  StripeTreasuryCreditReversalResourceClient,
  StripeTreasuryCreditReversalResourceClient.make,
);
/**
 * The StripeTreasuryCreditReversalResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTreasuryCreditReversalResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("treasury-credit-reversal"),
});

/**
 * The StripeTreasuryCreditReversalResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTreasuryCreditReversalResource<
  Props = StripeTreasuryCreditReversalPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTreasuryCreditReversalResourceTypeSchema.Type,
  Props
> {
  /**
   * The TreasuryCreditReversalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TreasuryCreditReversalId() {
    return this.readOutput(
      "TreasuryCreditReversalId",
      StripeTreasuryCreditReversalOutputsSchema.fields.TreasuryCreditReversalId,
    );
  }
}

/**
 * The createStripeTreasuryCreditReversalDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTreasuryCreditReversalDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeTreasuryCreditReversalResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTreasuryCreditReversalResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTreasuryCreditReversalResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTreasuryCreditReversalResource(fields);
}
