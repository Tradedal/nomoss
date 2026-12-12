import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTreasuryDebitReversalPropsEntity } from "../resourceInputs/StripeTreasuryDebitReversalPropsEntitySchema.js";
import type { StripeTreasuryDebitReversalProps } from "../resourceInputs/StripeTreasuryDebitReversalPropsSchema.js";
import {
  type StripeTreasuryDebitReversalOutputs,
  StripeTreasuryDebitReversalOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTreasuryDebitReversalsDebitReversalInput,
  GetTreasuryDebitReversalsDebitReversalOutput,
} from "@nomoss/stripe-sdk/treasuryDebitReversals";
import {
  GetTreasuryDebitReversalsDebitReversalOperation,
  PostTreasuryDebitReversalsInput,
  PostTreasuryDebitReversalsOperation,
  type PostTreasuryDebitReversalsOutput,
} from "@nomoss/stripe-sdk/treasuryDebitReversals";

/**
 * The projectStripeTreasuryDebitReversalOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTreasuryDebitReversalOutputs(
  state: Pick<PostTreasuryDebitReversalsOutput, "id">,
): StripeTreasuryDebitReversalOutputs {
  const outputs: StripeTreasuryDebitReversalOutputs = {
    TreasuryDebitReversalId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTreasuryDebitReversalReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTreasuryDebitReversalReadInput(
  outputs: StripeTreasuryDebitReversalOutputs,
): GetTreasuryDebitReversalsDebitReversalInput {
  const input: GetTreasuryDebitReversalsDebitReversalInput = {
    debit_reversal: outputs.TreasuryDebitReversalId,
  };

  return input;
}

/**
 * The StripeTreasuryDebitReversalResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTreasuryDebitReversalResourceClient extends Context.Service<StripeTreasuryDebitReversalResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TreasuryDebitReversal/StripeTreasuryDebitReversalResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTreasuryDebitReversal.create")(function* (
        props: StripeTreasuryDebitReversalProps,
      ) {
        const input: PostTreasuryDebitReversalsInput =
          yield* Schema.decodeUnknownEffect(PostTreasuryDebitReversalsInput)(
            props,
          );
        const created: PostTreasuryDebitReversalsOutput = yield* client.invoke(
          PostTreasuryDebitReversalsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTreasuryDebitReversal.read")(function* (
        outputs: StripeTreasuryDebitReversalOutputs,
      ) {
        const input: GetTreasuryDebitReversalsDebitReversalInput =
          bindStripeTreasuryDebitReversalReadInput(outputs);
        const observed: GetTreasuryDebitReversalsDebitReversalOutput =
          yield* client.invoke(
            GetTreasuryDebitReversalsDebitReversalOperation,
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

export const stripeTreasuryDebitReversalResourceClientLayer = Layer.effect(
  StripeTreasuryDebitReversalResourceClient,
  StripeTreasuryDebitReversalResourceClient.make,
);
/**
 * The StripeTreasuryDebitReversalResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTreasuryDebitReversalResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("treasury-debit-reversal"),
});

/**
 * The StripeTreasuryDebitReversalResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTreasuryDebitReversalResource<
  Props = StripeTreasuryDebitReversalPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTreasuryDebitReversalResourceTypeSchema.Type,
  Props
> {
  /**
   * The TreasuryDebitReversalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TreasuryDebitReversalId() {
    return this.readOutput(
      "TreasuryDebitReversalId",
      StripeTreasuryDebitReversalOutputsSchema.fields.TreasuryDebitReversalId,
    );
  }
}

/**
 * The createStripeTreasuryDebitReversalDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTreasuryDebitReversalDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTreasuryDebitReversalResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTreasuryDebitReversalResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTreasuryDebitReversalResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTreasuryDebitReversalResource(fields);
}
