import { Array as Arr, Effect, Option } from "effect";
import type { ApiErrorDetail, ResponseMetadata } from "./generated/api.js";

/**
 * The pageItems function returns the items and optional next request for
 * Stream.paginate. Clear Street requires the original filters on every page.
 * Instrument events arrive grouped by date, so each page retains its groups.
 * A response that reports an error fails the stream with the request ID.
 *
 * @see ../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see ../../../refs/effect/packages/effect/src/Array.ts (ensure)
 * @see https://docs.clearstreet.com/openapi.yaml (ResponseMetadata and InstrumentAllEventsData)
 */
export const pageItems = <Filters, Item>(
  filters: Filters,
  page: {
    readonly data: ReadonlyArray<Item> | Item;
    readonly metadata: ResponseMetadata;
    readonly error?: ApiErrorDetail | null;
  },
) =>
  Option.match(Option.fromNullishOr(page.error), {
    onSome: (error) => Effect.fail({ error, metadata: page.metadata }),

    onNone: () => {
      const next = Option.map(
        Option.fromNullishOr(page.metadata.next_page_token),
        (page_token) => ({ ...filters, page_token }),
      );

      return Effect.succeed([Arr.ensure(page.data), next] as const);
    },
  });
