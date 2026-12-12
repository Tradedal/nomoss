import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetPaymentMethodConfigurationsConfigurationInput,
  GetPaymentMethodConfigurationsConfigurationOutput,
} from "@nomoss/stripe-sdk/paymentMethodConfigurations";
import {
  GetPaymentMethodConfigurationsConfigurationOperation,
  PostPaymentMethodConfigurationsConfigurationInput,
  PostPaymentMethodConfigurationsConfigurationOperation,
  type PostPaymentMethodConfigurationsConfigurationOutput,
  PostPaymentMethodConfigurationsInput,
  PostPaymentMethodConfigurationsOperation,
  type PostPaymentMethodConfigurationsOutput,
} from "@nomoss/stripe-sdk/paymentMethodConfigurations";
import type { StripePaymentMethodConfigurationPropsEntity } from "../resourceInputs/StripePaymentMethodConfigurationPropsEntitySchema.js";
import type { StripePaymentMethodConfigurationProps } from "../resourceInputs/StripePaymentMethodConfigurationPropsSchema.js";
import {
  type StripePaymentMethodConfigurationOutputs,
  StripePaymentMethodConfigurationOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripePaymentMethodConfigurationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripePaymentMethodConfigurationOutputs(
  state: Pick<PostPaymentMethodConfigurationsOutput, "id">,
): StripePaymentMethodConfigurationOutputs {
  const outputs: StripePaymentMethodConfigurationOutputs = {
    PaymentMethodConfigurationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripePaymentMethodConfigurationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripePaymentMethodConfigurationReadInput(
  outputs: StripePaymentMethodConfigurationOutputs,
): GetPaymentMethodConfigurationsConfigurationInput {
  const input: GetPaymentMethodConfigurationsConfigurationInput = {
    configuration: outputs.PaymentMethodConfigurationId,
  };

  return input;
}

/**
 * The StripePaymentMethodConfigurationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripePaymentMethodConfigurationResourceClient extends Context.Service<StripePaymentMethodConfigurationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/PaymentMethodConfiguration/StripePaymentMethodConfigurationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripePaymentMethodConfiguration.create")(
        function* (props: StripePaymentMethodConfigurationProps) {
          const input: PostPaymentMethodConfigurationsInput =
            yield* Schema.decodeUnknownEffect(
              PostPaymentMethodConfigurationsInput,
            )(props);
          const created: PostPaymentMethodConfigurationsOutput =
            yield* client.invoke(
              PostPaymentMethodConfigurationsOperation,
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
      const read = Effect.fn("StripePaymentMethodConfiguration.read")(
        function* (outputs: StripePaymentMethodConfigurationOutputs) {
          const input: GetPaymentMethodConfigurationsConfigurationInput =
            bindStripePaymentMethodConfigurationReadInput(outputs);
          const observed: GetPaymentMethodConfigurationsConfigurationOutput =
            yield* client.invoke(
              GetPaymentMethodConfigurationsConfigurationOperation,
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
      const update = Effect.fn("StripePaymentMethodConfiguration.update")(
        function* (
          outputs: StripePaymentMethodConfigurationOutputs,
          changes: Omit<
            PostPaymentMethodConfigurationsConfigurationInput,
            "configuration"
          >,
        ) {
          const input: PostPaymentMethodConfigurationsConfigurationInput =
            yield* Schema.decodeEffect(
              PostPaymentMethodConfigurationsConfigurationInput,
            )({
              ...changes,
              configuration: outputs.PaymentMethodConfigurationId,
            });
          const changed: PostPaymentMethodConfigurationsConfigurationOutput =
            yield* client.invoke(
              PostPaymentMethodConfigurationsConfigurationOperation,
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

export const stripePaymentMethodConfigurationResourceClientLayer = Layer.effect(
  StripePaymentMethodConfigurationResourceClient,
  StripePaymentMethodConfigurationResourceClient.make,
);
/**
 * The StripePaymentMethodConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripePaymentMethodConfigurationResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("payment-method-configuration"),
  },
);

/**
 * The StripePaymentMethodConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripePaymentMethodConfigurationResource<
  Props = StripePaymentMethodConfigurationPropsEntity,
> extends ResourceDeclaration<
  typeof StripePaymentMethodConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The PaymentMethodConfigurationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PaymentMethodConfigurationId() {
    return this.readOutput(
      "PaymentMethodConfigurationId",
      StripePaymentMethodConfigurationOutputsSchema.fields
        .PaymentMethodConfigurationId,
    );
  }
}

/**
 * The createStripePaymentMethodConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripePaymentMethodConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripePaymentMethodConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripePaymentMethodConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripePaymentMethodConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripePaymentMethodConfigurationResource(fields);
}
