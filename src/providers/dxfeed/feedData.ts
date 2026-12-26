import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
  Tuple,
} from "effect";
import {
  type FeedConfigMessage,
  type FeedDataMessage,
  FeedEvent,
} from "./generated/messages.js";

/**
 * The InvalidFeedData error tells readers that the client rejected a
 * whole batch on their channel. Even valid records from that batch are
 * absent from the stream.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedDataMessage)
 */
export class InvalidFeedData extends Data.TaggedError("InvalidFeedData")<{
  readonly channel: number;
  readonly reason: string;
}> {}

const decodeEvent = Schema.decodeUnknownEffect(FeedEvent);

/**
 * The isFull helper can identify the format from the first item because
 * the FeedDataMessage schema requires one format for the entire batch.
 * A FULL batch starts with an event object and a COMPACT batch starts
 * with the name of an event type.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedDataMessage)
 * @see ../../../refs/effect/packages/effect/src/Predicate.ts (isObject)
 */
const isFull = (
  data: FeedDataMessage["data"],
): data is ReadonlyArray<FeedEvent> => Predicate.isObject(data[0]);

/**
 * The decodeGroup function requires an array of values after each event
 * name. The message schema checks each element separately, so it can accept
 * a batch that ends with an event name alone.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedDataMessage)
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (Tuple and decodeUnknownEffect)
 */
const decodeGroup = Schema.decodeUnknownEffect(
  Schema.Tuple([Schema.String, Schema.Array(Schema.Json)]),
);

/**
 * The compactEvents function decodes a whole batch under one channel
 * configuration. A single invalid record fails the batch before a reader can
 * apply a partial update.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedDataMessage and FeedConfigMessage)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (forEach)
 */
const compactEvents = Effect.fn("dxLink.compactEvents")(function* (
  config: FeedConfigMessage,
  data: ReadonlyArray<unknown>,
) {
  const invalid = (reason: string) =>
    new InvalidFeedData({ channel: config.channel, reason });

  /**
   * The readGroup function uses the field list for one event type to
   * determine how many values belong to a record. Duplicate field names
   * would cause one value to overwrite another.
   *
   * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage)
   * @see ../../../refs/effect/packages/effect/src/Record.ts (fromEntries)
   * @see ../../../refs/effect/packages/effect/src/Array.ts (chunksOf)
   */
  const readGroup = Effect.fnUntraced(function* (
    group: ReadonlyArray<unknown>,
  ) {
    const [eventType, values] = yield* decodeGroup(group).pipe(
      Effect.mapError(() => invalid("Expected an event type and its values")),
    );

    const fields = yield* Option.fromUndefinedOr(config.eventFields).pipe(
      Option.flatMap(Record.get(eventType)),
      Effect.fromOption(() => invalid(`Missing fields for ${eventType}`)),
      Effect.filterOrFail(Arr.isReadonlyArrayNonEmpty, () =>
        invalid(`Empty field list for ${eventType}`),
      ),
      Effect.filterOrFail(
        (names) => Arr.dedupe(names).length === names.length,
        () => invalid(`Duplicate fields for ${eventType}`),
      ),
    );

    const incomplete = values.length % fields.length !== 0;

    yield* Effect.fail(invalid(`Incomplete ${eventType} record`)).pipe(
      Effect.when(Effect.succeed(incomplete)),
    );

    /**
     * The rows array preserves the position of every compact field.
     * Array.chunksOf separates records before the decoder omits null values
     * so a missing price cannot shift the fields that follow.
     *
     * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedDataMessage)
     * @see ../../../refs/effect/packages/effect/src/Array.ts (chunksOf and zip)
     */
    const rows = Arr.chunksOf(values, fields.length);

    return yield* Effect.forEach(rows, (row) => {
      const pairs = Arr.zip(fields, row);
      const present = Arr.filter(pairs, ([, value]) =>
        Predicate.isNotNull(value),
      );
      const record = Record.fromEntries(
        Arr.prepend(present, Tuple.make("eventType", eventType)),
      );

      return decodeEvent(record).pipe(
        Effect.mapError(() => invalid(`Invalid ${eventType} record`)),
        Effect.filterOrFail(
          (event) => event.eventType === eventType,
          () => invalid(`Mismatched event type for ${eventType}`),
        ),
      );
    });
  });

  const groups = yield* Effect.forEach(Arr.chunksOf(data, 2), readGroup);

  return Arr.flatten(groups);
});

/**
 * The decodeFeedData function interprets compact events in the field
 * order that dxFeed announced for this channel. A new FEED_CONFIG
 * replaces the order only for the event types it names. Other types
 * keep their previous order.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage and FeedDataMessage)
 * @see ../../../refs/effect/packages/effect/src/Stream.ts (mapAccumEffect)
 */
export const decodeFeedData = Effect.fn("dxLink.decodeFeedData")(function* (
  previous: Option.Option<FeedConfigMessage>,
  message: FeedConfigMessage | FeedDataMessage,
) {
  const { channel } = message;

  const invalid = (reason: string) => new InvalidFeedData({ channel, reason });

  return yield* Match.value(message).pipe(
    Match.when({ type: "FEED_CONFIG" }, (config) => {
      /**
       * The eventFields map keeps the field order for event types that
       * dxFeed omits from a configuration update. Record.union gives the new
       * order priority for every type the update names.
       *
       * @see ../../../refs/effect/packages/effect/src/Record.ts (union)
       * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedConfigMessage)
       */
      const eventFields = Record.union(
        Option.getOrUndefined(previous)?.eventFields ?? {},
        config.eventFields ?? {},
        (_, fields) => fields,
      );

      const { type, aggregationPeriod, dataFormat } = config;

      const current = Option.some(
        Struct.assign(config, {
          type,
          channel,
          aggregationPeriod,
          dataFormat,
          eventFields,
        }),
      );

      return Effect.succeed(Tuple.make(current, []));
    }),
    Match.orElse((batch) =>
      Effect.gen(function* () {
        const config = yield* Effect.fromOption(previous, () =>
          invalid("FEED_DATA arrived before FEED_CONFIG"),
        );

        const { data } = batch;

        const events = yield* Match.value(config.dataFormat).pipe(
          Match.when("FULL", () =>
            Effect.succeed(data).pipe(
              Effect.filterOrFail(isFull, () =>
                invalid("Expected FULL events"),
              ),
            ),
          ),
          Match.when("COMPACT", () => compactEvents(config, data)),
          Match.exhaustive,
        );

        return Tuple.make(previous, events);
      }),
    ),
  );
});
