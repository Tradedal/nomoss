import { Effect, Schema } from "effect";
import { ResourceStackOperations } from "nomoss/core";
import {
  projectStripeBillingPortalConfigurationOutputs,
  type StripeBillingPortalConfigurationResource,
  StripeBillingPortalConfigurationResourceClient,
} from "../generated/resourceBindings/BillingPortalConfiguration.js";
import {
  projectStripePriceOutputs,
  type StripePriceResource,
  StripePriceResourceClient,
} from "../generated/resourceBindings/Price.js";
import {
  projectStripeProductOutputs,
  type StripeProductResource,
  StripeProductResourceClient,
} from "../generated/resourceBindings/Product.js";
import {
  projectStripeWebhookEndpointOutputs,
  type StripeWebhookEndpointResource,
  StripeWebhookEndpointResourceClient,
} from "../generated/resourceBindings/WebhookEndpoint.js";

type BillingResource =
  | StripeProductResource<unknown>
  | StripePriceResource<unknown>
  | StripeBillingPortalConfigurationResource<unknown>
  | StripeWebhookEndpointResource<unknown>;

/**
 * The adoptStripeResource function selects an existing billing object by ID.
 * Pass the declaration and the same ID on subsequent deployments. The stack
 * reads Stripe before recording ownership and rejects a different returned ID
 * or a competing claim. Stripe returns a webhook secret only at creation, so
 * the receiver keeps the signing secret it already uses.
 *
 * @see ../../../core/stack/resourceStackOperations.ts (requireAdoption)
 * @see ../generated/resourceBindings (read and project outputs)
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (webhook_endpoint.secret)
 */
export const adoptStripeResource = Effect.fn("adoptStripeResource")(function* (
  resource: BillingResource,
  id: string,
) {
  const stacks = yield* ResourceStackOperations;
  const selected = yield* Schema.decodeEffect(Schema.NonEmptyString)(id);

  const readers = {
    product: Effect.gen(function* () {
      const client = yield* StripeProductResourceClient.make;
      const identity = { ProductId: selected };

      yield* stacks.requireAdoption(
        resource.key,
        identity,
        client.read(identity).pipe(Effect.map(projectStripeProductOutputs)),
      );
    }),
    price: Effect.gen(function* () {
      const client = yield* StripePriceResourceClient.make;
      const identity = { PriceId: selected };

      yield* stacks.requireAdoption(
        resource.key,
        identity,
        client.read(identity).pipe(Effect.map(projectStripePriceOutputs)),
      );
    }),
    "billing-portal-configuration": Effect.gen(function* () {
      const client = yield* StripeBillingPortalConfigurationResourceClient.make;
      const identity = { BillingPortalConfigurationId: selected };

      yield* stacks.requireAdoption(
        resource.key,
        identity,
        client
          .read(identity)
          .pipe(Effect.map(projectStripeBillingPortalConfigurationOutputs)),
      );
    }),
    "webhook-endpoint": Effect.gen(function* () {
      const client = yield* StripeWebhookEndpointResourceClient.make;
      const identity = { WebhookEndpointId: selected };

      yield* stacks.requireAdoption(
        resource.key,
        identity,
        client
          .read(identity)
          .pipe(Effect.map(projectStripeWebhookEndpointOutputs)),
      );
    }),
  };

  yield* readers[resource.resourceType.resource];
});
