import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetApplePayDomainsDomainInput,
  GetApplePayDomainsDomainOutput,
} from "@nomoss/stripe-sdk/applePayDomains";
import {
  GetApplePayDomainsDomainOperation,
  PostApplePayDomainsInput,
  PostApplePayDomainsOperation,
  type PostApplePayDomainsOutput,
} from "@nomoss/stripe-sdk/applePayDomains";
import type { StripeApplePayDomainPropsEntity } from "../resourceInputs/StripeApplePayDomainPropsEntitySchema.js";
import type { StripeApplePayDomainProps } from "../resourceInputs/StripeApplePayDomainPropsSchema.js";
import {
  type StripeApplePayDomainOutputs,
  StripeApplePayDomainOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeApplePayDomainOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeApplePayDomainOutputs(
  state: Pick<PostApplePayDomainsOutput, "id">,
): StripeApplePayDomainOutputs {
  const outputs: StripeApplePayDomainOutputs = {
    ApplePayDomainId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeApplePayDomainReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeApplePayDomainReadInput(
  outputs: StripeApplePayDomainOutputs,
): GetApplePayDomainsDomainInput {
  const input: GetApplePayDomainsDomainInput = {
    domain: outputs.ApplePayDomainId,
  };

  return input;
}

/**
 * The StripeApplePayDomainResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeApplePayDomainResourceClient extends Context.Service<StripeApplePayDomainResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ApplePayDomain/StripeApplePayDomainResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeApplePayDomain.create")(function* (
        props: StripeApplePayDomainProps,
      ) {
        const input: PostApplePayDomainsInput =
          yield* Schema.decodeUnknownEffect(PostApplePayDomainsInput)(props);
        const created: PostApplePayDomainsOutput = yield* client.invoke(
          PostApplePayDomainsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeApplePayDomain.read")(function* (
        outputs: StripeApplePayDomainOutputs,
      ) {
        const input: GetApplePayDomainsDomainInput =
          bindStripeApplePayDomainReadInput(outputs);
        const observed: GetApplePayDomainsDomainOutput = yield* client.invoke(
          GetApplePayDomainsDomainOperation,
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

export const stripeApplePayDomainResourceClientLayer = Layer.effect(
  StripeApplePayDomainResourceClient,
  StripeApplePayDomainResourceClient.make,
);
/**
 * The StripeApplePayDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeApplePayDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("apple-pay-domain"),
});

/**
 * The StripeApplePayDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeApplePayDomainResource<
  Props = StripeApplePayDomainPropsEntity,
> extends ResourceDeclaration<
  typeof StripeApplePayDomainResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplePayDomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplePayDomainId() {
    return this.readOutput(
      "ApplePayDomainId",
      StripeApplePayDomainOutputsSchema.fields.ApplePayDomainId,
    );
  }
}

/**
 * The createStripeApplePayDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeApplePayDomainDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeApplePayDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeApplePayDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeApplePayDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeApplePayDomainResource(fields);
}
