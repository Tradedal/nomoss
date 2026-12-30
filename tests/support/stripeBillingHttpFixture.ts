import { Array as Arr, Effect, Match, Option, Result } from "effect";
import { HttpClient, HttpClientRequest, HttpClientResponse } from "effect/http";

const productsPath = "/v1/products";
const pricesPath = "/v1/prices";
const objectDefaults = { created: 1, livemode: false, metadata: {} };

export const stripeBillingWebhookId = "we_mixed";

type BillingObject = {
  readonly id: string;
  readonly object: string;
  readonly product?: string;
  readonly [field: string]: unknown;
};

/**
 * The catalog offers one monthly price for each product. Stripe groups price
 * IDs by product in the portal. A missing offer or a price paired with the
 * wrong product would leave subscribers unable to select the intended offer.
 *
 * @see ../../refs/stripe-openapi/latest/openapi.spec3.json (PostBillingPortalConfigurations, features.subscription_update.products)
 */
const portalOffers = (
  form: URLSearchParams,
  objects: ReadonlyMap<string, BillingObject>,
) => {
  const products = Arr.filter(
    Arr.fromIterable(objects.values()),
    ({ object }) => object === "product",
  );
  const prefix = "features[subscription_update][products]";

  const offers = Arr.map(products, (_, index) => {
    const offer = `${prefix}[${index}]`;

    return Option.all({
      product: Option.fromNullOr(form.get(`${offer}[product]`)),
      price: Option.fromNullOr(form.get(`${offer}[prices][0]`)),
    }).pipe(
      Option.filter(
        ({ product, price }) =>
          objects.get(`${pricesPath}/${price}`)?.product === product &&
          form.get(`${offer}[prices][1]`) === null,
      ),
      Option.map(({ product, price }) => ({
        product,
        prices: [price],
        adjustable_quantity: { enabled: false, minimum: 1, maximum: null },
      })),
    );
  });

  return Option.all(offers).pipe(
    Option.filter(
      (offers) =>
        new Set(Arr.map(offers, ({ product }) => product)).size ===
          products.length &&
        form.get(`${prefix}[${products.length}][product]`) === null,
    ),
  );
};

const portalFeatures = {
  customer_update: { enabled: false, allowed_updates: [] },
  invoice_history: { enabled: true },
  payment_method_update: { enabled: true },
  subscription_cancel: {
    enabled: false,
    cancellation_reason: { enabled: false, options: [] },
    mode: "at_period_end",
    proration_behavior: "none",
  },
  subscription_pause: {
    enabled: false,
    duration: { interval_options: [], type: "indefinite" },
  },
};

const createProduct = (form: URLSearchParams, id: string) =>
  Result.fromNullishOr(
    form.get("name"),
    () => "A billing offer requires a product name",
  ).pipe(
    Result.map((name) => ({
      ...objectDefaults,
      id,
      object: "product",
      active: true,
      images: [],
      marketing_features: [],
      name,
      updated: 1,
    })),
  );

const createPrice = (
  form: URLSearchParams,
  id: string,
  objects: ReadonlyMap<string, BillingObject>,
) => {
  const product = form.get("product");
  const offer = Option.all({
    product: Option.fromNullOr(product).pipe(
      Option.filter((id) => objects.has(`${productsPath}/${id}`)),
    ),
    currency: Option.fromNullOr(form.get("currency")),
    interval: Option.fromNullOr(form.get("recurring[interval]")),
    unitAmount: Option.fromNullOr(form.get("unit_amount")),
  });

  return Result.fromOption(
    offer,
    () =>
      `A monthly price for ${product} requires a known product, currency, interval, and amount`,
  ).pipe(
    Result.map(({ product, currency, interval, unitAmount }) => ({
      ...objectDefaults,
      id,
      object: "price",
      active: form.get("active") === "true",
      billing_scheme: "per_unit",
      currency,
      product,
      type: "recurring",
      recurring: { interval, interval_count: 1, usage_type: "licensed" },
      unit_amount: Number(unitAmount),
    })),
  );
};

const createPortal = (
  form: URLSearchParams,
  objects: ReadonlyMap<string, BillingObject>,
) => {
  const offersEnabled =
    form.get("features[subscription_update][enabled]") === "true";
  const offers = portalOffers(form, objects).pipe(
    Option.filter(() => offersEnabled),
  );

  return Result.fromOption(
    offers,
    () =>
      "The portal must enable subscription updates and offer a price for each product",
  ).pipe(
    Result.map((products) => ({
      ...objectDefaults,
      id: "bpc_mixed",
      object: "billing_portal.configuration",
      active: true,
      business_profile: {},
      features: {
        ...portalFeatures,
        subscription_update: {
          enabled: true,
          default_allowed_updates: ["price"],
          proration_behavior: "none",
          products,
          schedule_at_period_end: { conditions: [] },
          trial_update_behavior: "continue_trial",
        },
      },
      is_default: false,
      login_page: { enabled: false },
      updated: 1,
    })),
  );
};

const createWebhook = (
  form: URLSearchParams,
  webhookUrl: string,
  webhookEvent: string,
) => {
  const matchesCallback = form.get("url") === webhookUrl;
  const matchesEvents =
    form.get("enabled_events[0]") === webhookEvent &&
    form.get("enabled_events[1]") === null;

  return Match.value(matchesCallback && matchesEvents).pipe(
    Match.when(true, () =>
      Result.succeed({
        ...objectDefaults,
        id: stripeBillingWebhookId,
        object: "webhook_endpoint",
        enabled_events: [webhookEvent],
        status: "enabled",
        url: webhookUrl,
      }),
    ),
    Match.orElse(() =>
      Result.fail("The webhook requires the billing callback URL and event"),
    ),
  );
};

/**
 * A portal may use the product and price IDs issued in this test run. Its
 * confirmation reads must see the offers Stripe accepted from the request.
 *
 * @see ../../refs/effect/packages/effect/src/http/HttpClient.ts (make)
 */
export const makeStripeBillingHttpClient = (
  webhookUrl: string,
  webhookEvent: string,
  requiredKey?: string,
) =>
  Effect.sync(() => {
    const objects = new Map<string, BillingObject>();

    return HttpClient.make((request, url) => {
      const path = url.pathname;
      const reply = (body: unknown, status = 200) =>
        HttpClientResponse.fromWeb(request, Response.json(body, { status }));
      const reject = (message: string, status = 400) =>
        reply({ error: { type: "invalid_request_error", message } }, status);

      const create = Effect.fnUntraced(function* () {
        const web = yield* HttpClientRequest.toWeb(request).pipe(Effect.orDie);
        const form = new URLSearchParams(
          yield* Effect.promise(() => web.text()),
        );

        const requested: Result.Result<BillingObject, string> = Match.value(
          path,
        ).pipe(
          Match.when(productsPath, () =>
            createProduct(form, `prod_${objects.size + 1}`),
          ),
          Match.when(pricesPath, () =>
            createPrice(form, `price_${objects.size + 1}`, objects),
          ),
          Match.when("/v1/billing_portal/configurations", () =>
            createPortal(form, objects),
          ),
          Match.when("/v1/webhook_endpoints", () =>
            createWebhook(form, webhookUrl, webhookEvent),
          ),
          Match.orElse(() =>
            Result.fail(`Unsupported Stripe request: POST ${path}`),
          ),
        );

        return Result.match(requested, {
          onFailure: (message) => reject(message),
          onSuccess: (object) => {
            objects.set(`${path}/${object.id}`, object);

            // The signing secret is available for state recovery only from
            // the create response. Later reads return the stored webhook.
            const created = Match.value(object.object).pipe(
              Match.when("webhook_endpoint", () => ({
                ...object,
                secret: "whsec_mixed",
              })),
              Match.orElse(() => object),
            );

            return reply(created);
          },
        });
      });

      return Match.value(request.method).pipe(
        Match.when("GET", () => {
          const object = Option.fromUndefinedOr(objects.get(path));
          const response = Option.match(object, {
            onNone: () => reject(`Unknown Stripe object: ${path}`, 404),
            onSome: (object) => reply(object),
          });

          return Effect.succeed(response);
        }),
        Match.when("POST", () =>
          Match.value(requiredKey).pipe(
            Match.when(undefined, () => create()),
            Match.when(
              (key) => request.headers.authorization === `Bearer ${key}`,
              () => create(),
            ),
            Match.orElse(() => Effect.succeed(reject("Invalid API key", 401))),
          ),
        ),
        Match.orElse(() =>
          Effect.succeed(
            reject(
              `Unsupported Stripe request: ${request.method} ${path}`,
              405,
            ),
          ),
        ),
      );
    });
  });
