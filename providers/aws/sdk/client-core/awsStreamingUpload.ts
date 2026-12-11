import * as Effect from "effect/Effect";
import * as Match from "effect/Match";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import type { AwsHttpRequestFields } from "./awsClientModel.js";
import type { compileAwsHttpApi } from "./awsHttpCodec.js";

type Upload = Pick<
  NonNullable<AwsHttpRequestFields["streamPayload"]>,
  "member" | "input"
> &
  Pick<ReturnType<typeof compileAwsHttpApi>, "encodeRequest">;

/**
 * The chooseUpload helper checks the modeled input before it hands a stream
 * to the request encoder. A byte array uses the buffered codec.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (isStream)
 */
export const chooseUpload = (
  fields: Readonly<Record<string, unknown>>,
  { member, input, encodeRequest }: Upload,
  encodeBuffered: () => ReturnType<Upload["encodeRequest"]>,
) => {
  const encodeStream = Effect.fnUntraced(function* (
    body: Stream.Stream<unknown, unknown, unknown>,
  ) {
    yield* Schema.decodeEffect(input)(fields);
    return yield* encodeRequest(fields, body);
  });

  return Match.value(fields[member]).pipe(
    Match.when(Stream.isStream, encodeStream),
    Match.orElse(encodeBuffered),
  );
};
