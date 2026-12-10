import * as Effect from "effect/Effect";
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
 * The generated streaming input checks the surrounding fields before the
 * request uses the stream as its body. A byte array uses the buffered codec.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (isStream)
 */
export const chooseUpload = (
  fields: Readonly<Record<string, unknown>>,
  { member, input, encodeRequest }: Upload,
  encodeBuffered: () => ReturnType<Upload["encodeRequest"]>,
) => {
  const body = fields[member];
  return Stream.isStream(body)
    ? Schema.decodeEffect(input)(fields).pipe(
        Effect.flatMap(() => encodeRequest(fields, body)),
      )
    : encodeBuffered();
};
