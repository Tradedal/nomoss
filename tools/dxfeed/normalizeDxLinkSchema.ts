import { Array as Arr, JsonSchema, Match, Schema } from "effect";

const isFeedData = Schema.is(
  Schema.Struct({
    type: Schema.Struct({ const: Schema.Literal("FEED_DATA") }),
    events: Schema.JsonObject,
  }),
);

const isEvent = Schema.is(
  Schema.Struct({
    eventType: Schema.Struct({ const: Schema.String }),
  }),
);

const regular = "#/components/schemas/FeedRegularSubscription";

const isSubscription = Schema.is(
  Schema.Struct({
    oneOf: Schema.Array(Schema.Struct({ $ref: Schema.String })),
  }),
);

const isCompactRow = Schema.is(
  Schema.Struct({
    type: Schema.Literal("array"),
    items: Schema.Struct({
      oneOf: Schema.Tuple([
        Schema.Struct({ type: Schema.Literal("string") }),
        Schema.Struct({ type: Schema.Literal("number") }),
      ]),
    }),
  }),
);

/**
 * The subscriptionVariant helper makes the regular subscription exclude
 * requests with a source or a start time. Otherwise an order book or a
 * time series would also match the regular branch of `oneOf`.
 *
 * The restriction applies only within FeedSubscription because the two
 * specialized schemas inherit their type and symbol from the regular one.
 *
 * @see specs/asyncapi.yml (FeedSubscription and FeedRegularSubscription)
 */
const subscriptionVariant = (variant: { readonly $ref: string }) =>
  Match.value(variant.$ref).pipe(
    Match.when(regular, () => ({
      allOf: [
        variant,
        {
          type: "object",
          properties: { source: false, fromTime: false },
        },
      ],
    })),
    Match.orElse(() => variant),
  );

const normalizeProperties = (schema: JsonSchema.JsonSchema) =>
  Match.value(schema.properties).pipe(
    Match.when(isFeedData, ({ events, ...fields }) => ({
      ...schema,
      properties: { ...fields, data: events },
    })),

    Match.when(isEvent, () => ({
      ...schema,
      required: ["eventType", ...Arr.ensure(schema.required ?? [])],
    })),

    Match.orElse(() => schema),
  );

/**
 * The normalizeDxLinkSchema function reconciles the dxLink schemas with
 * the messages that the server sends. The FeedDataMessage schema names
 * the batch `events`, but the required field and the examples use `data`.
 *
 * The client also needs `eventType` to distinguish events that share
 * optional fields. Without that discriminator, a record could match
 * several event types.
 *
 * @see specs/asyncapi.yml (FeedDataMessage and FeedEvent)
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (FromJsonSchemaOptions.onEnter)
 */
export const normalizeDxLinkSchema = (schema: JsonSchema.JsonSchema) =>
  Match.value(schema).pipe(
    // The dxLink schema importer needs OpenAPI conversion only for component
    // references. A conversion of the whole document would also copy the
    // base Message example into specialized messages.
    // See refs/effect/packages/effect/src/JsonSchema.ts (fromSchemaOpenApi3_1).
    Match.when(
      { $ref: Match.string },
      () => JsonSchema.fromSchemaOpenApi3_1(schema).schema,
    ),

    Match.when(isSubscription, ({ oneOf }) => ({
      ...schema,
      oneOf: Arr.map(oneOf, subscriptionVariant),
    })),

    // The compact event schema must accept null for an absent price and
    // a boolean for a trade flag. Only the channel's field order tells
    // the decoder which type each position requires.
    // See specs/asyncapi.yml (FeedDataMessage and TradeEvent).
    Match.when(
      () => isCompactRow(schema),
      () => ({
        ...schema,
        items: { type: ["string", "number", "boolean", "null"] },
      }),
    ),

    Match.orElse(() => normalizeProperties(schema)),
  );
