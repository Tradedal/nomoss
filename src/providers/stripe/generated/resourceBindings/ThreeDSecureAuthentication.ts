import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeThreeDSecureAuthenticationPropsEntity } from "../resourceInputs/StripeThreeDSecureAuthenticationPropsEntitySchema.js";
import type { StripeThreeDSecureAuthenticationProps } from "../resourceInputs/StripeThreeDSecureAuthenticationPropsSchema.js";
import {
  type StripeThreeDSecureAuthenticationOutputs,
  StripeThreeDSecureAuthenticationOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetThreeDSecureAuthenticationsAuthenticationInput,
  GetThreeDSecureAuthenticationsAuthenticationOutput,
} from "@nomoss/stripe-sdk/threeDSecureAuthentications";
import {
  GetThreeDSecureAuthenticationsAuthenticationOperation,
  PostThreeDSecureAuthenticationsInput,
  PostThreeDSecureAuthenticationsOperation,
  type PostThreeDSecureAuthenticationsOutput,
} from "@nomoss/stripe-sdk/threeDSecureAuthentications";

/**
 * The projectStripeThreeDSecureAuthenticationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeThreeDSecureAuthenticationOutputs(
  state: Pick<PostThreeDSecureAuthenticationsOutput, "id">,
): StripeThreeDSecureAuthenticationOutputs {
  const outputs: StripeThreeDSecureAuthenticationOutputs = {
    ThreeDSecureAuthenticationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeThreeDSecureAuthenticationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeThreeDSecureAuthenticationReadInput(
  outputs: StripeThreeDSecureAuthenticationOutputs,
): GetThreeDSecureAuthenticationsAuthenticationInput {
  const input: GetThreeDSecureAuthenticationsAuthenticationInput = {
    authentication: outputs.ThreeDSecureAuthenticationId,
  };

  return input;
}

/**
 * The StripeThreeDSecureAuthenticationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeThreeDSecureAuthenticationResourceClient extends Context.Service<StripeThreeDSecureAuthenticationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ThreeDSecureAuthentication/StripeThreeDSecureAuthenticationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeThreeDSecureAuthentication.create")(
        function* (props: StripeThreeDSecureAuthenticationProps) {
          const input: PostThreeDSecureAuthenticationsInput =
            yield* Schema.decodeUnknownEffect(
              PostThreeDSecureAuthenticationsInput,
            )(props);
          const created: PostThreeDSecureAuthenticationsOutput =
            yield* client.invoke(
              PostThreeDSecureAuthenticationsOperation,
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
      const read = Effect.fn("StripeThreeDSecureAuthentication.read")(
        function* (outputs: StripeThreeDSecureAuthenticationOutputs) {
          const input: GetThreeDSecureAuthenticationsAuthenticationInput =
            bindStripeThreeDSecureAuthenticationReadInput(outputs);
          const observed: GetThreeDSecureAuthenticationsAuthenticationOutput =
            yield* client.invoke(
              GetThreeDSecureAuthenticationsAuthenticationOperation,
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

export const stripeThreeDSecureAuthenticationResourceClientLayer = Layer.effect(
  StripeThreeDSecureAuthenticationResourceClient,
  StripeThreeDSecureAuthenticationResourceClient.make,
);
/**
 * The StripeThreeDSecureAuthenticationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeThreeDSecureAuthenticationResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("three-dsecure-authentication"),
  },
);

/**
 * The StripeThreeDSecureAuthenticationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeThreeDSecureAuthenticationResource<
  Props = StripeThreeDSecureAuthenticationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeThreeDSecureAuthenticationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ThreeDSecureAuthenticationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ThreeDSecureAuthenticationId() {
    return this.readOutput(
      "ThreeDSecureAuthenticationId",
      StripeThreeDSecureAuthenticationOutputsSchema.fields
        .ThreeDSecureAuthenticationId,
    );
  }
}

/**
 * The createStripeThreeDSecureAuthenticationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeThreeDSecureAuthenticationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeThreeDSecureAuthenticationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeThreeDSecureAuthenticationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeThreeDSecureAuthenticationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeThreeDSecureAuthenticationResource(fields);
}
