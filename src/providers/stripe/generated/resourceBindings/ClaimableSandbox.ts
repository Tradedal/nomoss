import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2CoreClaimableSandboxesIdInput,
  GetV2CoreClaimableSandboxesIdOutput,
} from "@nomoss/stripe-sdk/coreClaimableSandboxes";
import {
  GetV2CoreClaimableSandboxesIdOperation,
  PostV2CoreClaimableSandboxesInput,
  PostV2CoreClaimableSandboxesOperation,
  type PostV2CoreClaimableSandboxesOutput,
} from "@nomoss/stripe-sdk/coreClaimableSandboxes";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeClaimableSandboxPropsEntity } from "../resourceInputs/StripeClaimableSandboxPropsEntitySchema.js";
import type { StripeClaimableSandboxProps } from "../resourceInputs/StripeClaimableSandboxPropsSchema.js";
import {
  type StripeClaimableSandboxOutputs,
  StripeClaimableSandboxOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeClaimableSandboxOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeClaimableSandboxOutputs(
  state: Pick<PostV2CoreClaimableSandboxesOutput, "id">,
): StripeClaimableSandboxOutputs {
  const outputs: StripeClaimableSandboxOutputs = {
    ClaimableSandboxId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeClaimableSandboxReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeClaimableSandboxReadInput(
  outputs: StripeClaimableSandboxOutputs,
): GetV2CoreClaimableSandboxesIdInput {
  const input: GetV2CoreClaimableSandboxesIdInput = {
    id: outputs.ClaimableSandboxId,
  };

  return input;
}

/**
 * The StripeClaimableSandboxResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeClaimableSandboxResourceClient extends Context.Service<StripeClaimableSandboxResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ClaimableSandbox/StripeClaimableSandboxResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeClaimableSandbox.create")(function* (
        props: StripeClaimableSandboxProps,
      ) {
        const input: PostV2CoreClaimableSandboxesInput =
          yield* Schema.decodeUnknownEffect(PostV2CoreClaimableSandboxesInput)(
            props,
          );
        const created: PostV2CoreClaimableSandboxesOutput =
          yield* client.invoke(PostV2CoreClaimableSandboxesOperation, input);
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeClaimableSandbox.read")(function* (
        outputs: StripeClaimableSandboxOutputs,
      ) {
        const input: GetV2CoreClaimableSandboxesIdInput =
          bindStripeClaimableSandboxReadInput(outputs);
        const observed: GetV2CoreClaimableSandboxesIdOutput =
          yield* client.invoke(GetV2CoreClaimableSandboxesIdOperation, input);
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeClaimableSandboxResourceClientLayer = Layer.effect(
  StripeClaimableSandboxResourceClient,
  StripeClaimableSandboxResourceClient.make,
);
/**
 * The StripeClaimableSandboxResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeClaimableSandboxResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("core"),
  resource: Schema.tag("claimable-sandbox"),
});

/**
 * The StripeClaimableSandboxResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeClaimableSandboxResource<
  Props = StripeClaimableSandboxPropsEntity,
> extends ResourceDeclaration<
  typeof StripeClaimableSandboxResourceTypeSchema.Type,
  Props
> {
  /**
   * The ClaimableSandboxId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClaimableSandboxId() {
    return this.readOutput(
      "ClaimableSandboxId",
      StripeClaimableSandboxOutputsSchema.fields.ClaimableSandboxId,
    );
  }
}

/**
 * The createStripeClaimableSandboxDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeClaimableSandboxDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeClaimableSandboxResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeClaimableSandboxResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeClaimableSandboxResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeClaimableSandboxResource(fields);
}
