import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2SignalsAccountEvaluationsIdInput,
  GetV2SignalsAccountEvaluationsIdOutput,
} from "@nomoss/stripe-sdk/signalsAccountEvaluations";
import {
  GetV2SignalsAccountEvaluationsIdOperation,
  PostV2SignalsAccountEvaluationsInput,
  PostV2SignalsAccountEvaluationsOperation,
  type PostV2SignalsAccountEvaluationsOutput,
} from "@nomoss/stripe-sdk/signalsAccountEvaluations";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeAccountEvaluationPropsEntity } from "../resourceInputs/StripeAccountEvaluationPropsEntitySchema.js";
import type { StripeAccountEvaluationProps } from "../resourceInputs/StripeAccountEvaluationPropsSchema.js";
import {
  type StripeAccountEvaluationOutputs,
  StripeAccountEvaluationOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeAccountEvaluationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeAccountEvaluationOutputs(
  state: Pick<PostV2SignalsAccountEvaluationsOutput, "id">,
): StripeAccountEvaluationOutputs {
  const outputs: StripeAccountEvaluationOutputs = {
    AccountEvaluationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeAccountEvaluationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeAccountEvaluationReadInput(
  outputs: StripeAccountEvaluationOutputs,
): GetV2SignalsAccountEvaluationsIdInput {
  const input: GetV2SignalsAccountEvaluationsIdInput = {
    id: outputs.AccountEvaluationId,
  };

  return input;
}

/**
 * The StripeAccountEvaluationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeAccountEvaluationResourceClient extends Context.Service<StripeAccountEvaluationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/AccountEvaluation/StripeAccountEvaluationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeAccountEvaluation.create")(function* (
        props: StripeAccountEvaluationProps,
      ) {
        const input: PostV2SignalsAccountEvaluationsInput =
          yield* Schema.decodeUnknownEffect(
            PostV2SignalsAccountEvaluationsInput,
          )(props);
        const created: PostV2SignalsAccountEvaluationsOutput =
          yield* client.invoke(PostV2SignalsAccountEvaluationsOperation, input);
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeAccountEvaluation.read")(function* (
        outputs: StripeAccountEvaluationOutputs,
      ) {
        const input: GetV2SignalsAccountEvaluationsIdInput =
          bindStripeAccountEvaluationReadInput(outputs);
        const observed: GetV2SignalsAccountEvaluationsIdOutput =
          yield* client.invoke(
            GetV2SignalsAccountEvaluationsIdOperation,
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

export const stripeAccountEvaluationResourceClientLayer = Layer.effect(
  StripeAccountEvaluationResourceClient,
  StripeAccountEvaluationResourceClient.make,
);
/**
 * The StripeAccountEvaluationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeAccountEvaluationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("signals"),
  resource: Schema.tag("account-evaluation"),
});

/**
 * The StripeAccountEvaluationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeAccountEvaluationResource<
  Props = StripeAccountEvaluationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeAccountEvaluationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountEvaluationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountEvaluationId() {
    return this.readOutput(
      "AccountEvaluationId",
      StripeAccountEvaluationOutputsSchema.fields.AccountEvaluationId,
    );
  }
}

/**
 * The createStripeAccountEvaluationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeAccountEvaluationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeAccountEvaluationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeAccountEvaluationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeAccountEvaluationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeAccountEvaluationResource(fields);
}
