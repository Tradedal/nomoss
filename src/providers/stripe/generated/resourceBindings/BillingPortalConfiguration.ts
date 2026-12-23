import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetBillingPortalConfigurationsConfigurationInput,
  GetBillingPortalConfigurationsConfigurationOutput,
} from "@nomoss/stripe-sdk/billingPortalConfigurations";
import {
  GetBillingPortalConfigurationsConfigurationOperation,
  PostBillingPortalConfigurationsConfigurationInput,
  PostBillingPortalConfigurationsConfigurationOperation,
  type PostBillingPortalConfigurationsConfigurationOutput,
  PostBillingPortalConfigurationsInput,
  PostBillingPortalConfigurationsOperation,
  type PostBillingPortalConfigurationsOutput,
} from "@nomoss/stripe-sdk/billingPortalConfigurations";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeBillingPortalConfigurationPropsEntity } from "../resourceInputs/StripeBillingPortalConfigurationPropsEntitySchema.js";
import type { StripeBillingPortalConfigurationProps } from "../resourceInputs/StripeBillingPortalConfigurationPropsSchema.js";
import {
  type StripeBillingPortalConfigurationOutputs,
  StripeBillingPortalConfigurationOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeBillingPortalConfigurationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeBillingPortalConfigurationOutputs(
  state: Pick<PostBillingPortalConfigurationsOutput, "id">,
): StripeBillingPortalConfigurationOutputs {
  const outputs: StripeBillingPortalConfigurationOutputs = {
    BillingPortalConfigurationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeBillingPortalConfigurationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeBillingPortalConfigurationReadInput(
  outputs: StripeBillingPortalConfigurationOutputs,
): GetBillingPortalConfigurationsConfigurationInput {
  const input: GetBillingPortalConfigurationsConfigurationInput = {
    configuration: outputs.BillingPortalConfigurationId,
  };

  return input;
}

/**
 * The StripeBillingPortalConfigurationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeBillingPortalConfigurationResourceClient extends Context.Service<StripeBillingPortalConfigurationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/BillingPortalConfiguration/StripeBillingPortalConfigurationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeBillingPortalConfiguration.create")(
        function* (props: StripeBillingPortalConfigurationProps) {
          const input: PostBillingPortalConfigurationsInput =
            yield* Schema.decodeUnknownEffect(
              PostBillingPortalConfigurationsInput,
            )(props);
          const created: PostBillingPortalConfigurationsOutput =
            yield* client.invoke(
              PostBillingPortalConfigurationsOperation,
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
      const read = Effect.fn("StripeBillingPortalConfiguration.read")(
        function* (outputs: StripeBillingPortalConfigurationOutputs) {
          const input: GetBillingPortalConfigurationsConfigurationInput =
            bindStripeBillingPortalConfigurationReadInput(outputs);
          const observed: GetBillingPortalConfigurationsConfigurationOutput =
            yield* client.invoke(
              GetBillingPortalConfigurationsConfigurationOperation,
              input,
            );
          return observed;
        },
      );

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeBillingPortalConfiguration.update")(
        function* (
          outputs: StripeBillingPortalConfigurationOutputs,
          changes: Omit<
            PostBillingPortalConfigurationsConfigurationInput,
            "configuration"
          >,
        ) {
          const input: PostBillingPortalConfigurationsConfigurationInput =
            yield* Schema.decodeEffect(
              PostBillingPortalConfigurationsConfigurationInput,
            )({
              ...changes,
              configuration: outputs.BillingPortalConfigurationId,
            });
          const changed: PostBillingPortalConfigurationsConfigurationOutput =
            yield* client.invoke(
              PostBillingPortalConfigurationsConfigurationOperation,
              input,
            );
          return changed;
        },
      );

      return {
        create,
        read,
        update,
      };
    }),
  },
) {}

export const stripeBillingPortalConfigurationResourceClientLayer = Layer.effect(
  StripeBillingPortalConfigurationResourceClient,
  StripeBillingPortalConfigurationResourceClient.make,
);
/**
 * The StripeBillingPortalConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeBillingPortalConfigurationResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("billing-portal-configuration"),
  },
);

/**
 * The StripeBillingPortalConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeBillingPortalConfigurationResource<
  Props = StripeBillingPortalConfigurationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeBillingPortalConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The BillingPortalConfigurationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingPortalConfigurationId() {
    return this.readOutput(
      "BillingPortalConfigurationId",
      StripeBillingPortalConfigurationOutputsSchema.fields
        .BillingPortalConfigurationId,
    );
  }
}

/**
 * The createStripeBillingPortalConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeBillingPortalConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeBillingPortalConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBillingPortalConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeBillingPortalConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeBillingPortalConfigurationResource(fields);
}
