import { Context, Effect, Layer, Option, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeWebhookEndpointDeclarationPropsEntity } from "../resourceInputs/StripeWebhookEndpointDeclarationPropsEntitySchema.js";
import type { StripeWebhookEndpointRequestProps } from "../resourceInputs/StripeWebhookEndpointRequestPropsSchema.js";
import {
  type StripeWebhookEndpointOutputs,
  StripeWebhookEndpointOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetWebhookEndpointsWebhookEndpointInput,
  GetWebhookEndpointsWebhookEndpointOutput,
} from "@nomoss/stripe-sdk/webhookEndpoints";
import {
  GetWebhookEndpointsWebhookEndpointOperation,
  PostWebhookEndpointsInput,
  PostWebhookEndpointsOperation,
  type PostWebhookEndpointsOutput,
  PostWebhookEndpointsWebhookEndpointInput,
  PostWebhookEndpointsWebhookEndpointOperation,
  type PostWebhookEndpointsWebhookEndpointOutput,
} from "@nomoss/stripe-sdk/webhookEndpoints";

/**
 * The projectStripeWebhookEndpointOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeWebhookEndpointOutputs(
  state: Pick<PostWebhookEndpointsOutput, "id" | "secret">,
  previous?: StripeWebhookEndpointOutputs,
): StripeWebhookEndpointOutputs {
  const webhookSigningSecret = state.secret ?? previous?.WebhookSigningSecret;

  const outputs: StripeWebhookEndpointOutputs = Option.match(
    Option.fromNullishOr(webhookSigningSecret),
    {
      onNone: () => ({
        WebhookEndpointId: state.id,
      }),
      onSome: (webhookSigningSecretValue) => ({
        WebhookEndpointId: state.id,
        WebhookSigningSecret: webhookSigningSecretValue,
      }),
    },
  );

  return outputs;
}

/**
 * The bindStripeWebhookEndpointReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeWebhookEndpointReadInput(
  outputs: StripeWebhookEndpointOutputs,
): GetWebhookEndpointsWebhookEndpointInput {
  const input: GetWebhookEndpointsWebhookEndpointInput = {
    webhook_endpoint: outputs.WebhookEndpointId,
  };

  return input;
}

/**
 * The StripeWebhookEndpointResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeWebhookEndpointResourceClient extends Context.Service<StripeWebhookEndpointResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/WebhookEndpoint/StripeWebhookEndpointResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeWebhookEndpoint.create")(function* (
        props: StripeWebhookEndpointRequestProps,
      ) {
        const input: PostWebhookEndpointsInput =
          yield* Schema.decodeUnknownEffect(PostWebhookEndpointsInput)(props);
        const created: PostWebhookEndpointsOutput = yield* client.invoke(
          PostWebhookEndpointsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeWebhookEndpoint.read")(function* (
        outputs: StripeWebhookEndpointOutputs,
      ) {
        const input: GetWebhookEndpointsWebhookEndpointInput =
          bindStripeWebhookEndpointReadInput(outputs);
        const observed: GetWebhookEndpointsWebhookEndpointOutput =
          yield* client.invoke(
            GetWebhookEndpointsWebhookEndpointOperation,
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
      const update = Effect.fn("StripeWebhookEndpoint.update")(function* (
        outputs: StripeWebhookEndpointOutputs,
        changes: Omit<
          PostWebhookEndpointsWebhookEndpointInput,
          "webhook_endpoint"
        >,
      ) {
        const input: PostWebhookEndpointsWebhookEndpointInput =
          yield* Schema.decodeEffect(PostWebhookEndpointsWebhookEndpointInput)({
            ...changes,
            webhook_endpoint: outputs.WebhookEndpointId,
          });
        const changed: PostWebhookEndpointsWebhookEndpointOutput =
          yield* client.invoke(
            PostWebhookEndpointsWebhookEndpointOperation,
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

export const stripeWebhookEndpointResourceClientLayer = Layer.effect(
  StripeWebhookEndpointResourceClient,
  StripeWebhookEndpointResourceClient.make,
);
/**
 * The StripeWebhookEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeWebhookEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("webhook-endpoint"),
});

/**
 * The StripeWebhookEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeWebhookEndpointResource<
  Props = StripeWebhookEndpointDeclarationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeWebhookEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The WebhookEndpointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebhookEndpointId() {
    return this.readOutput(
      "WebhookEndpointId",
      StripeWebhookEndpointOutputsSchema.fields.WebhookEndpointId,
    );
  }

  /**
   * The WebhookSigningSecret getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebhookSigningSecret() {
    return this.readOutput(
      "WebhookSigningSecret",
      Schema.requiredKey(
        StripeWebhookEndpointOutputsSchema.fields.WebhookSigningSecret,
      ),
    );
  }
}

/**
 * The createStripeWebhookEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeWebhookEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeWebhookEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeWebhookEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeWebhookEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeWebhookEndpointResource(fields);
}
