import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetForwardingRequestsIdInput,
  GetForwardingRequestsIdOutput,
} from "@nomoss/stripe-sdk/forwardingRequests";
import {
  GetForwardingRequestsIdOperation,
  PostForwardingRequestsInput,
  PostForwardingRequestsOperation,
  type PostForwardingRequestsOutput,
} from "@nomoss/stripe-sdk/forwardingRequests";
import type { StripeForwardingRequestPropsEntity } from "../resourceInputs/StripeForwardingRequestPropsEntitySchema.js";
import type { StripeForwardingRequestProps } from "../resourceInputs/StripeForwardingRequestPropsSchema.js";
import {
  type StripeForwardingRequestOutputs,
  StripeForwardingRequestOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeForwardingRequestOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeForwardingRequestOutputs(
  state: Pick<PostForwardingRequestsOutput, "id">,
): StripeForwardingRequestOutputs {
  const outputs: StripeForwardingRequestOutputs = {
    ForwardingRequestId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeForwardingRequestReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeForwardingRequestReadInput(
  outputs: StripeForwardingRequestOutputs,
): GetForwardingRequestsIdInput {
  const input: GetForwardingRequestsIdInput = {
    id: outputs.ForwardingRequestId,
  };

  return input;
}

/**
 * The StripeForwardingRequestResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeForwardingRequestResourceClient extends Context.Service<StripeForwardingRequestResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ForwardingRequest/StripeForwardingRequestResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeForwardingRequest.create")(function* (
        props: StripeForwardingRequestProps,
      ) {
        const input: PostForwardingRequestsInput =
          yield* Schema.decodeUnknownEffect(PostForwardingRequestsInput)(props);
        const created: PostForwardingRequestsOutput = yield* client.invoke(
          PostForwardingRequestsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeForwardingRequest.read")(function* (
        outputs: StripeForwardingRequestOutputs,
      ) {
        const input: GetForwardingRequestsIdInput =
          bindStripeForwardingRequestReadInput(outputs);
        const observed: GetForwardingRequestsIdOutput = yield* client.invoke(
          GetForwardingRequestsIdOperation,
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

export const stripeForwardingRequestResourceClientLayer = Layer.effect(
  StripeForwardingRequestResourceClient,
  StripeForwardingRequestResourceClient.make,
);
/**
 * The StripeForwardingRequestResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeForwardingRequestResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("forwarding-request"),
});

/**
 * The StripeForwardingRequestResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeForwardingRequestResource<
  Props = StripeForwardingRequestPropsEntity,
> extends ResourceDeclaration<
  typeof StripeForwardingRequestResourceTypeSchema.Type,
  Props
> {
  /**
   * The ForwardingRequestId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ForwardingRequestId() {
    return this.readOutput(
      "ForwardingRequestId",
      StripeForwardingRequestOutputsSchema.fields.ForwardingRequestId,
    );
  }
}

/**
 * The createStripeForwardingRequestDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeForwardingRequestDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeForwardingRequestResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeForwardingRequestResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeForwardingRequestResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeForwardingRequestResource(fields);
}
