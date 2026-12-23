import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetIssuingDisputesDisputeInput,
  GetIssuingDisputesDisputeOutput,
} from "@nomoss/stripe-sdk/issuingDisputes";
import {
  GetIssuingDisputesDisputeOperation,
  PostIssuingDisputesDisputeInput,
  PostIssuingDisputesDisputeOperation,
  type PostIssuingDisputesDisputeOutput,
  PostIssuingDisputesInput,
  PostIssuingDisputesOperation,
  type PostIssuingDisputesOutput,
} from "@nomoss/stripe-sdk/issuingDisputes";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeIssuingDisputePropsEntity } from "../resourceInputs/StripeIssuingDisputePropsEntitySchema.js";
import type { StripeIssuingDisputeProps } from "../resourceInputs/StripeIssuingDisputePropsSchema.js";
import {
  type StripeIssuingDisputeOutputs,
  StripeIssuingDisputeOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeIssuingDisputeOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeIssuingDisputeOutputs(
  state: Pick<PostIssuingDisputesOutput, "id">,
): StripeIssuingDisputeOutputs {
  const outputs: StripeIssuingDisputeOutputs = {
    IssuingDisputeId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeIssuingDisputeReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeIssuingDisputeReadInput(
  outputs: StripeIssuingDisputeOutputs,
): GetIssuingDisputesDisputeInput {
  const input: GetIssuingDisputesDisputeInput = {
    dispute: outputs.IssuingDisputeId,
  };

  return input;
}

/**
 * The StripeIssuingDisputeResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeIssuingDisputeResourceClient extends Context.Service<StripeIssuingDisputeResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/IssuingDispute/StripeIssuingDisputeResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeIssuingDispute.create")(function* (
        props: StripeIssuingDisputeProps,
      ) {
        const input: PostIssuingDisputesInput =
          yield* Schema.decodeUnknownEffect(PostIssuingDisputesInput)(props);
        const created: PostIssuingDisputesOutput = yield* client.invoke(
          PostIssuingDisputesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeIssuingDispute.read")(function* (
        outputs: StripeIssuingDisputeOutputs,
      ) {
        const input: GetIssuingDisputesDisputeInput =
          bindStripeIssuingDisputeReadInput(outputs);
        const observed: GetIssuingDisputesDisputeOutput = yield* client.invoke(
          GetIssuingDisputesDisputeOperation,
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
      const update = Effect.fn("StripeIssuingDispute.update")(function* (
        outputs: StripeIssuingDisputeOutputs,
        changes: Omit<PostIssuingDisputesDisputeInput, "dispute">,
      ) {
        const input: PostIssuingDisputesDisputeInput =
          yield* Schema.decodeEffect(PostIssuingDisputesDisputeInput)({
            ...changes,
            dispute: outputs.IssuingDisputeId,
          });
        const changed: PostIssuingDisputesDisputeOutput = yield* client.invoke(
          PostIssuingDisputesDisputeOperation,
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

export const stripeIssuingDisputeResourceClientLayer = Layer.effect(
  StripeIssuingDisputeResourceClient,
  StripeIssuingDisputeResourceClient.make,
);
/**
 * The StripeIssuingDisputeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeIssuingDisputeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("issuing-dispute"),
});

/**
 * The StripeIssuingDisputeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeIssuingDisputeResource<
  Props = StripeIssuingDisputePropsEntity,
> extends ResourceDeclaration<
  typeof StripeIssuingDisputeResourceTypeSchema.Type,
  Props
> {
  /**
   * The IssuingDisputeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IssuingDisputeId() {
    return this.readOutput(
      "IssuingDisputeId",
      StripeIssuingDisputeOutputsSchema.fields.IssuingDisputeId,
    );
  }
}

/**
 * The createStripeIssuingDisputeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeIssuingDisputeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeIssuingDisputeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeIssuingDisputeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeIssuingDisputeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeIssuingDisputeResource(fields);
}
