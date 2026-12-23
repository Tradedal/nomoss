import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetEntitlementsFeaturesIdInput,
  GetEntitlementsFeaturesIdOutput,
} from "@nomoss/stripe-sdk/entitlementsFeatures";
import {
  GetEntitlementsFeaturesIdOperation,
  PostEntitlementsFeaturesIdInput,
  PostEntitlementsFeaturesIdOperation,
  type PostEntitlementsFeaturesIdOutput,
  PostEntitlementsFeaturesInput,
  PostEntitlementsFeaturesOperation,
  type PostEntitlementsFeaturesOutput,
} from "@nomoss/stripe-sdk/entitlementsFeatures";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeEntitlementsFeaturePropsEntity } from "../resourceInputs/StripeEntitlementsFeaturePropsEntitySchema.js";
import type { StripeEntitlementsFeatureProps } from "../resourceInputs/StripeEntitlementsFeaturePropsSchema.js";
import {
  type StripeEntitlementsFeatureOutputs,
  StripeEntitlementsFeatureOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeEntitlementsFeatureOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeEntitlementsFeatureOutputs(
  state: Pick<PostEntitlementsFeaturesOutput, "id">,
): StripeEntitlementsFeatureOutputs {
  const outputs: StripeEntitlementsFeatureOutputs = {
    EntitlementsFeatureId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeEntitlementsFeatureReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeEntitlementsFeatureReadInput(
  outputs: StripeEntitlementsFeatureOutputs,
): GetEntitlementsFeaturesIdInput {
  const input: GetEntitlementsFeaturesIdInput = {
    id: outputs.EntitlementsFeatureId,
  };

  return input;
}

/**
 * The StripeEntitlementsFeatureResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeEntitlementsFeatureResourceClient extends Context.Service<StripeEntitlementsFeatureResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/EntitlementsFeature/StripeEntitlementsFeatureResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeEntitlementsFeature.create")(function* (
        props: StripeEntitlementsFeatureProps,
      ) {
        const input: PostEntitlementsFeaturesInput =
          yield* Schema.decodeUnknownEffect(PostEntitlementsFeaturesInput)(
            props,
          );
        const created: PostEntitlementsFeaturesOutput = yield* client.invoke(
          PostEntitlementsFeaturesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeEntitlementsFeature.read")(function* (
        outputs: StripeEntitlementsFeatureOutputs,
      ) {
        const input: GetEntitlementsFeaturesIdInput =
          bindStripeEntitlementsFeatureReadInput(outputs);
        const observed: GetEntitlementsFeaturesIdOutput = yield* client.invoke(
          GetEntitlementsFeaturesIdOperation,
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
      const update = Effect.fn("StripeEntitlementsFeature.update")(function* (
        outputs: StripeEntitlementsFeatureOutputs,
        changes: Omit<PostEntitlementsFeaturesIdInput, "id">,
      ) {
        const input: PostEntitlementsFeaturesIdInput =
          yield* Schema.decodeEffect(PostEntitlementsFeaturesIdInput)({
            ...changes,
            id: outputs.EntitlementsFeatureId,
          });
        const changed: PostEntitlementsFeaturesIdOutput = yield* client.invoke(
          PostEntitlementsFeaturesIdOperation,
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

export const stripeEntitlementsFeatureResourceClientLayer = Layer.effect(
  StripeEntitlementsFeatureResourceClient,
  StripeEntitlementsFeatureResourceClient.make,
);
/**
 * The StripeEntitlementsFeatureResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeEntitlementsFeatureResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("entitlements-feature"),
});

/**
 * The StripeEntitlementsFeatureResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeEntitlementsFeatureResource<
  Props = StripeEntitlementsFeaturePropsEntity,
> extends ResourceDeclaration<
  typeof StripeEntitlementsFeatureResourceTypeSchema.Type,
  Props
> {
  /**
   * The EntitlementsFeatureId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntitlementsFeatureId() {
    return this.readOutput(
      "EntitlementsFeatureId",
      StripeEntitlementsFeatureOutputsSchema.fields.EntitlementsFeatureId,
    );
  }
}

/**
 * The createStripeEntitlementsFeatureDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeEntitlementsFeatureDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeEntitlementsFeatureResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeEntitlementsFeatureResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeEntitlementsFeatureResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeEntitlementsFeatureResource(fields);
}
