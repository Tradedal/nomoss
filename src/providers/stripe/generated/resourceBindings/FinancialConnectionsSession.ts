import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetFinancialConnectionsSessionsSessionInput,
  GetFinancialConnectionsSessionsSessionOutput,
} from "@nomoss/stripe-sdk/financialConnectionsSessions";
import {
  GetFinancialConnectionsSessionsSessionOperation,
  PostFinancialConnectionsSessionsInput,
  PostFinancialConnectionsSessionsOperation,
  type PostFinancialConnectionsSessionsOutput,
} from "@nomoss/stripe-sdk/financialConnectionsSessions";
import type { StripeFinancialConnectionsSessionPropsEntity } from "../resourceInputs/StripeFinancialConnectionsSessionPropsEntitySchema.js";
import type { StripeFinancialConnectionsSessionProps } from "../resourceInputs/StripeFinancialConnectionsSessionPropsSchema.js";
import {
  type StripeFinancialConnectionsSessionOutputs,
  StripeFinancialConnectionsSessionOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeFinancialConnectionsSessionOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeFinancialConnectionsSessionOutputs(
  state: Pick<PostFinancialConnectionsSessionsOutput, "id">,
): StripeFinancialConnectionsSessionOutputs {
  const outputs: StripeFinancialConnectionsSessionOutputs = {
    FinancialConnectionsSessionId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeFinancialConnectionsSessionReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeFinancialConnectionsSessionReadInput(
  outputs: StripeFinancialConnectionsSessionOutputs,
): GetFinancialConnectionsSessionsSessionInput {
  const input: GetFinancialConnectionsSessionsSessionInput = {
    session: outputs.FinancialConnectionsSessionId,
  };

  return input;
}

/**
 * The StripeFinancialConnectionsSessionResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeFinancialConnectionsSessionResourceClient extends Context.Service<StripeFinancialConnectionsSessionResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/FinancialConnectionsSession/StripeFinancialConnectionsSessionResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeFinancialConnectionsSession.create")(
        function* (props: StripeFinancialConnectionsSessionProps) {
          const input: PostFinancialConnectionsSessionsInput =
            yield* Schema.decodeUnknownEffect(
              PostFinancialConnectionsSessionsInput,
            )(props);
          const created: PostFinancialConnectionsSessionsOutput =
            yield* client.invoke(
              PostFinancialConnectionsSessionsOperation,
              input,
            );
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeFinancialConnectionsSession.read")(
        function* (outputs: StripeFinancialConnectionsSessionOutputs) {
          const input: GetFinancialConnectionsSessionsSessionInput =
            bindStripeFinancialConnectionsSessionReadInput(outputs);
          const observed: GetFinancialConnectionsSessionsSessionOutput =
            yield* client.invoke(
              GetFinancialConnectionsSessionsSessionOperation,
              input,
            );
          return observed;
        },
      );

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeFinancialConnectionsSessionResourceClientLayer =
  Layer.effect(
    StripeFinancialConnectionsSessionResourceClient,
    StripeFinancialConnectionsSessionResourceClient.make,
  );
/**
 * The StripeFinancialConnectionsSessionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeFinancialConnectionsSessionResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("financial-connections-session"),
  });

/**
 * The StripeFinancialConnectionsSessionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeFinancialConnectionsSessionResource<
  Props = StripeFinancialConnectionsSessionPropsEntity,
> extends ResourceDeclaration<
  typeof StripeFinancialConnectionsSessionResourceTypeSchema.Type,
  Props
> {
  /**
   * The FinancialConnectionsSessionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FinancialConnectionsSessionId() {
    return this.readOutput(
      "FinancialConnectionsSessionId",
      StripeFinancialConnectionsSessionOutputsSchema.fields
        .FinancialConnectionsSessionId,
    );
  }
}

/**
 * The createStripeFinancialConnectionsSessionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeFinancialConnectionsSessionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeFinancialConnectionsSessionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeFinancialConnectionsSessionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeFinancialConnectionsSessionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeFinancialConnectionsSessionResource(fields);
}
