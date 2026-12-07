import { Array as Arr, Match, Option, Predicate, Record, Schema } from "effect";
import { StripePayload } from "../client/stripeClientModel.js";

export const stripeObservationField = "$stripeObserved";

/**
 * An interrupted webhook create can leave the stack with a Stripe ID and
 * signing secret before the first read completes. Those outputs on their
 * own are a valid checkpoint so the next apply can resume confirmation.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (StructWithRest)
 * @see ../../../core/resource/resourceLifecycle.ts (create)
 */
export const stripeLifecycleCheckpoint = Schema.StructWithRest(
  Schema.Struct({
    [stripeObservationField]: Schema.optionalKey(Schema.JsonObject),
  }),
  [StripePayload],
);

const isInactive = ({ active }: StripePayload) => active === false;
const hasReleasedLookupKey = ({ lookup_key }: StripePayload) =>
  lookup_key === null || lookup_key === "";

const priceRetired = Predicate.and(isInactive, hasReleasedLookupKey);

/**
 * Stripe keeps an archived Product readable by ID. The stack can release
 * ownership when the Product is inactive. Before replacing a Price, it also
 * needs an explicit release of the old lookup key. An omitted field leaves
 * open whether the new Price can claim that key.
 *
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (price.lookup_key, subscription.status, and terminal delete responses)
 * @see ../../../../tools/stripe/openapi-source.json (removal operations and values)
 */
export const stripeRetirementConfirmed = (
  operation: string | undefined,
  observed: StripePayload,
) =>
  Match.value(operation).pipe(
    Match.whenOr(
      "PostProductsId",
      "PostBillingPortalConfigurationsConfiguration",
      () => isInactive(observed),
    ),
    Match.when("PostPricesPrice", () => priceRetired(observed)),
    Match.when(
      "DeleteSubscriptionsSubscriptionExposedId",
      () => observed.status === "canceled",
    ),
    Match.whenOr(
      "DeleteTerminalConfigurationsConfiguration",
      "DeleteTerminalLocationsLocation",
      "DeleteTerminalReadersReader",
      () => observed.deleted === true,
    ),
    Match.orElse(() => false),
  );

/**
 * A portal read can omit the list of offers available to subscribers. Request
 * the expanded list so the stack can confirm changes to those offers.
 *
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (GetBillingPortalConfigurationsConfiguration and portal_subscription_update.products)
 */
export const stripeConfirmationReadParameters = (operation: string) =>
  Match.value(operation).pipe(
    Match.when("GetBillingPortalConfigurationsConfiguration", () => ({
      expand: ["features.subscription_update.products"],
    })),
    Match.orElse(() => ({})),
  );

const priceUpdateExpectation = (
  changes: StripePayload,
  prepared: StripePayload,
) =>
  Match.value(changes).pipe(
    Match.when({ transfer_lookup_key: true }, () => {
      const target = prepared.lookup_key ?? "";

      return Record.set(changes, "lookup_key", target);
    }),
    Match.when({ lookup_key: "" }, () =>
      Record.set(changes, "lookup_key", null),
    ),
    Match.orElse(() => changes),
    Record.remove("transfer_lookup_key"),
  );

/**
 * A lookup key transfer succeeds when the receiving Price reports the
 * requested key. Clearing the assignment succeeds when the Price reports
 * null, even though the request uses an empty string.
 *
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (PostPricesPrice.transfer_lookup_key and price.lookup_key)
 */
export const stripeUpdateExpectation = (
  operation: string,
  requested: StripePayload,
  prepared: StripePayload,
) => {
  const changes = Record.remove(requested, "metadata");

  return Match.value(operation).pipe(
    Match.when("PostPricesPrice", () =>
      priceUpdateExpectation(changes, prepared),
    ),
    Match.orElse(() => changes),
  );
};

const isObject = Schema.is(Schema.JsonObject);
const isArray = Schema.is(Schema.Array(Schema.Json));
const sameJson = Schema.toEquivalence(Schema.Json);

const metadataEntriesMatch = (
  requested: Schema.JsonObject,
  observed: Schema.JsonObject,
) =>
  Record.every(requested, (value, key) =>
    Match.value(value).pipe(
      Match.when("", () => !Record.has<string, Schema.Json>(observed, key)),
      Match.orElse(() => value === observed[key]),
    ),
  );

/**
 * An empty string sent for one metadata key instructs Stripe to remove it.
 * The read must show that key is gone, while other keys can remain. A request
 * to clear all metadata requires Stripe to return an empty record.
 *
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (PostPricesPrice.metadata)
 */
export const stripeMetadataMatches = (
  requested: Schema.Json | undefined,
  observed: Schema.Json | undefined,
) =>
  Match.value([requested, observed] as const).pipe(
    Match.when([undefined, Match.any], () => true),
    Match.when(["", isObject], ([, observed]) =>
      Record.isEmptyRecord(observed),
    ),
    Match.when([isObject, isObject], ([requested, observed]) =>
      Match.value(requested).pipe(
        Match.when(Record.isEmptyRecord, () => Record.isEmptyRecord(observed)),
        Match.orElse((entries) => metadataEntriesMatch(entries, observed)),
      ),
    ),
    Match.orElse(() => false),
  );

/**
 * A Product update names its default price by ID. Stripe can return the whole
 * Price on a read, in which case its ID is the value that confirms the change.
 *
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (product.default_price)
 */
export const stripeUpdateObservation = (
  operation: string,
  observed: StripePayload,
) =>
  Match.value(operation).pipe(
    Match.when("PostProductsId", () =>
      Match.value(observed.default_price).pipe(
        Match.when(isObject, (price) =>
          Record.get<string, Schema.Json>(price, "id").pipe(
            Option.map((id) => Record.set(observed, "default_price", id)),
            Option.getOrElse(() => observed),
          ),
        ),
        Match.orElse(() => observed),
      ),
    ),
    Match.orElse(() => observed),
  );

const requestedPropertiesMatch = (
  requested: Schema.JsonObject,
  observed: Schema.JsonObject,
) =>
  Record.every(requested, (value, key) => {
    const actual = Record.get<string, Schema.Json>(observed, key);

    return Option.exists(actual, (read) =>
      stripeRequestedValuesMatch(value, read),
    );
  });

const requestedItemsMatch = (
  requested: ReadonlyArray<Schema.Json>,
  observed: ReadonlyArray<Schema.Json>,
) => {
  const sameLength = requested.length === observed.length;

  return (
    sameLength &&
    Arr.every(requested, (value, index) =>
      Option.exists(Arr.get(observed, index), (read) =>
        stripeRequestedValuesMatch(value, read),
      ),
    )
  );
};

/**
 * A billing portal can still offer an old plan if its price remains in the
 * returned list alongside every requested price. Confirm the full list in
 * order. For an object, confirm the fields the application set and let
 * Stripe retain the other fields.
 *
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (portal_subscription_update_product)
 */
export const stripeRequestedValuesMatch = (
  requested: Schema.Json,
  observed: Schema.Json,
): boolean =>
  Match.value([requested, observed] as const).pipe(
    Match.when([isObject, isObject], ([requested, observed]) =>
      requestedPropertiesMatch(requested, observed),
    ),
    Match.when([isArray, isArray], ([requested, observed]) =>
      requestedItemsMatch(requested, observed),
    ),
    Match.orElse(([requested, observed]) => sameJson(requested, observed)),
  );

const readListCandidate = (
  observed: ReadonlyArray<Schema.Json>,
  requested: ReadonlyArray<Schema.Json>,
) => {
  // A new position can reuse response fields from the current list for
  // schema validation. An empty current list supplies no example.
  const readExample = Arr.head(observed);

  return Arr.map(requested, (value, index) => {
    const previousItem = Arr.get(observed, index).pipe(
      Option.filter(Predicate.isNotNull),
    );
    const observedItem = Option.orElse(previousItem, () => readExample);

    return stripeReadCandidate(Option.getOrUndefined(observedItem), value);
  });
};

/**
 * The stack uses this hypothetical read to reject an update it could never
 * confirm. For example, adding a product to a billing portal can leave
 * quantity settings to Stripe, even though the read schema requires them.
 * Supply the current read and the proposed changes so the schema can check
 * the proposed result without requiring those settings in the declaration.
 *
 * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (portal_subscription_update_product)
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (union)
 */
export const stripeReadCandidate = (
  observed: Schema.Json | undefined,
  requested: Schema.Json,
): Schema.Json =>
  Match.value([observed, requested] as const).pipe(
    Match.when([isObject, isObject], ([observed, requested]) =>
      Record.union(observed, requested, stripeReadCandidate),
    ),
    Match.when([isArray, isArray], ([observed, requested]) =>
      readListCandidate(observed, requested),
    ),
    Match.orElse(([, requested]) => requested),
  );
