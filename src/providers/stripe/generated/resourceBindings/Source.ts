import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetSourcesSourceInput,
  GetSourcesSourceOutput,
} from "@nomoss/stripe-sdk/sources";
import {
  GetSourcesSourceOperation,
  PostSourcesInput,
  PostSourcesOperation,
  type PostSourcesOutput,
  PostSourcesSourceInput,
  PostSourcesSourceOperation,
  type PostSourcesSourceOutput,
} from "@nomoss/stripe-sdk/sources";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeSourcePropsEntity } from "../resourceInputs/StripeSourcePropsEntitySchema.js";
import type { StripeSourceProps } from "../resourceInputs/StripeSourcePropsSchema.js";
import {
  type StripeSourceOutputs,
  StripeSourceOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeSourceOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeSourceOutputs(
  state: Pick<PostSourcesOutput, "id">,
): StripeSourceOutputs {
  const outputs: StripeSourceOutputs = {
    SourceId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeSourceReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeSourceReadInput(
  outputs: StripeSourceOutputs,
): GetSourcesSourceInput {
  const input: GetSourcesSourceInput = {
    source: outputs.SourceId,
  };

  return input;
}

/**
 * The StripeSourceResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeSourceResourceClient extends Context.Service<StripeSourceResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Source/StripeSourceResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeSource.create")(function* (
        props: StripeSourceProps,
      ) {
        const input: PostSourcesInput =
          yield* Schema.decodeUnknownEffect(PostSourcesInput)(props);
        const created: PostSourcesOutput = yield* client.invoke(
          PostSourcesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeSource.read")(function* (
        outputs: StripeSourceOutputs,
      ) {
        const input: GetSourcesSourceInput = bindStripeSourceReadInput(outputs);
        const observed: GetSourcesSourceOutput = yield* client.invoke(
          GetSourcesSourceOperation,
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
      const update = Effect.fn("StripeSource.update")(function* (
        outputs: StripeSourceOutputs,
        changes: Omit<PostSourcesSourceInput, "source">,
      ) {
        const input: PostSourcesSourceInput = yield* Schema.decodeEffect(
          PostSourcesSourceInput,
        )({
          ...changes,
          source: outputs.SourceId,
        });
        const changed: PostSourcesSourceOutput = yield* client.invoke(
          PostSourcesSourceOperation,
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

export const stripeSourceResourceClientLayer = Layer.effect(
  StripeSourceResourceClient,
  StripeSourceResourceClient.make,
);
/**
 * The StripeSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("source"),
});

/**
 * The StripeSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeSourceResource<
  Props = StripeSourcePropsEntity,
> extends ResourceDeclaration<
  typeof StripeSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The SourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceId() {
    return this.readOutput(
      "SourceId",
      StripeSourceOutputsSchema.fields.SourceId,
    );
  }
}

/**
 * The createStripeSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeSourceResource(fields);
}
