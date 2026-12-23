import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTestHelpersTestClocksTestClockInput,
  GetTestHelpersTestClocksTestClockOutput,
} from "@nomoss/stripe-sdk/testHelpersTestClocks";
import {
  GetTestHelpersTestClocksTestClockOperation,
  PostTestHelpersTestClocksInput,
  PostTestHelpersTestClocksOperation,
  type PostTestHelpersTestClocksOutput,
  PostTestHelpersTestClocksTestClockAdvanceInput,
  PostTestHelpersTestClocksTestClockAdvanceOperation,
  type PostTestHelpersTestClocksTestClockAdvanceOutput,
} from "@nomoss/stripe-sdk/testHelpersTestClocks";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTestHelpersTestClockPropsEntity } from "../resourceInputs/StripeTestHelpersTestClockPropsEntitySchema.js";
import type { StripeTestHelpersTestClockProps } from "../resourceInputs/StripeTestHelpersTestClockPropsSchema.js";
import {
  type StripeTestHelpersTestClockOutputs,
  StripeTestHelpersTestClockOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTestHelpersTestClockOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTestHelpersTestClockOutputs(
  state: Pick<PostTestHelpersTestClocksOutput, "id">,
): StripeTestHelpersTestClockOutputs {
  const outputs: StripeTestHelpersTestClockOutputs = {
    TestHelpersTestClockId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTestHelpersTestClockReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTestHelpersTestClockReadInput(
  outputs: StripeTestHelpersTestClockOutputs,
): GetTestHelpersTestClocksTestClockInput {
  const input: GetTestHelpersTestClocksTestClockInput = {
    test_clock: outputs.TestHelpersTestClockId,
  };

  return input;
}

/**
 * The StripeTestHelpersTestClockResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTestHelpersTestClockResourceClient extends Context.Service<StripeTestHelpersTestClockResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TestHelpersTestClock/StripeTestHelpersTestClockResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTestHelpersTestClock.create")(function* (
        props: StripeTestHelpersTestClockProps,
      ) {
        const input: PostTestHelpersTestClocksInput =
          yield* Schema.decodeUnknownEffect(PostTestHelpersTestClocksInput)(
            props,
          );
        const created: PostTestHelpersTestClocksOutput = yield* client.invoke(
          PostTestHelpersTestClocksOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTestHelpersTestClock.read")(function* (
        outputs: StripeTestHelpersTestClockOutputs,
      ) {
        const input: GetTestHelpersTestClocksTestClockInput =
          bindStripeTestHelpersTestClockReadInput(outputs);
        const observed: GetTestHelpersTestClocksTestClockOutput =
          yield* client.invoke(
            GetTestHelpersTestClocksTestClockOperation,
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
      const update = Effect.fn("StripeTestHelpersTestClock.update")(function* (
        outputs: StripeTestHelpersTestClockOutputs,
        changes: Omit<
          PostTestHelpersTestClocksTestClockAdvanceInput,
          "test_clock"
        >,
      ) {
        const input: PostTestHelpersTestClocksTestClockAdvanceInput =
          yield* Schema.decodeEffect(
            PostTestHelpersTestClocksTestClockAdvanceInput,
          )({
            ...changes,
            test_clock: outputs.TestHelpersTestClockId,
          });
        const changed: PostTestHelpersTestClocksTestClockAdvanceOutput =
          yield* client.invoke(
            PostTestHelpersTestClocksTestClockAdvanceOperation,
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

export const stripeTestHelpersTestClockResourceClientLayer = Layer.effect(
  StripeTestHelpersTestClockResourceClient,
  StripeTestHelpersTestClockResourceClient.make,
);
/**
 * The StripeTestHelpersTestClockResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTestHelpersTestClockResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("test-helpers-test-clock"),
});

/**
 * The StripeTestHelpersTestClockResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTestHelpersTestClockResource<
  Props = StripeTestHelpersTestClockPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTestHelpersTestClockResourceTypeSchema.Type,
  Props
> {
  /**
   * The TestHelpersTestClockId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TestHelpersTestClockId() {
    return this.readOutput(
      "TestHelpersTestClockId",
      StripeTestHelpersTestClockOutputsSchema.fields.TestHelpersTestClockId,
    );
  }
}

/**
 * The createStripeTestHelpersTestClockDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTestHelpersTestClockDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTestHelpersTestClockResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTestHelpersTestClockResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTestHelpersTestClockResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTestHelpersTestClockResource(fields);
}
