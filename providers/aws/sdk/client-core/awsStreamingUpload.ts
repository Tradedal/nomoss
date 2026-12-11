import * as Effect from "effect/Effect";
import { setHeader } from "effect/http/HttpClientRequest";
import * as Match from "effect/Match";
import { fromUndefinedOr, match } from "effect/Option";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import type { AwsHttpRequestFields } from "./awsClientModel.js";
import {
  encodeAwsInputEvents,
  eventStreamPayloadHash,
} from "./awsEventStreamWriter.js";
import type { compileAwsHttpApi } from "./awsHttpCodec.js";

type Upload = Pick<
  NonNullable<AwsHttpRequestFields["streamPayload"]>,
  "member" | "input" | "events"
> &
  Pick<ReturnType<typeof compileAwsHttpApi>, "encodeRequest">;

/**
 * The chooseUpload helper preserves byte arrays for the buffered request
 * codec. An event stream uses a request signature that AWS can verify
 * before the application has finished producing events.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Events)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (isStream)
 */
export const chooseUpload = (
  fields: Readonly<Record<string, unknown>>,
  { member, input, events, encodeRequest }: Upload,
  encodeBuffered: () => ReturnType<Upload["encodeRequest"]>,
) => {
  const encodeStream = Effect.fnUntraced(function* (
    body: Stream.Stream<unknown, unknown, unknown>,
  ) {
    yield* Schema.decodeEffect(input)(fields);
    return yield* fromUndefinedOr(events).pipe(
      match({
        onNone: () => encodeRequest(fields, body),
        onSome: (events) =>
          encodeRequest(fields, encodeAwsInputEvents(body, events)).pipe(
            Effect.map(
              setHeader("x-amz-content-sha256", eventStreamPayloadHash),
            ),
          ),
      }),
    );
  });

  return Match.value(fields[member]).pipe(
    Match.when(Stream.isStream, encodeStream),
    Match.orElse(encodeBuffered),
  );
};
