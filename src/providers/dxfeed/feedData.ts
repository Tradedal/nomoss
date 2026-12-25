import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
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

const decodeGroup = Schema.decodeUnknownEffect(
  Schema.Tuple([Schema.String, Schema.Array(Schema.Json)]),
);

const compactEvents = Effect.fn("dxLink.compactEvents")(function* (
  config: FeedConfigMessage,
  data: ReadonlyArray<unknown>,
) {
  const invalid = (reason: string) =>
    new InvalidFeedData({ channel: config.channel, reason });

  const readGroup = Effect.fnUntraced(function* (
    group: ReadonlyArray<unknown>,
  ) {
    const [eventType, values] = yield* decodeGroup(group).pipe(
      Effect.mapError(() => invalid("Expected an event type and its values")),
    );

    const fields = yield* Record.get(config.eventFields ?? {}, eventType).pipe(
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

    // A compact record reserves a position for each field, even when its
    // value is null. If the decoder skips a position, it assigns every
    // later value to the wrong field.
    // See tools/dxfeed/specs/asyncapi.yml (FeedDataMessage, compact mode).
    const rows = Arr.chunksOf(values, fields.length);

    return yield* Effect.forEach(rows, (row) => {
      const pairs = Arr.zip(fields, row);
      const present = Arr.filter(pairs, ([, value]) => value !== null);
      const record = Record.fromEntries([
        ["eventType", eventType] as const,
        ...present,
      ]);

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
      const eventFields = {
        ...Option.getOrUndefined(previous)?.eventFields,
        ...config.eventFields,
      };

      return Effect.succeed([
        Option.some({ ...config, eventFields }),
        [],
      ] as const);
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

        return [previous, events] as const;
      }),
    ),
  );
});
