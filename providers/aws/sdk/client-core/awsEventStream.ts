import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import type { HttpClientResponse } from "effect/http/HttpClientResponse";
import * as Layer from "effect/Layer";
import * as Stream from "effect/Stream";
import type { AwsServiceDefinition } from "./awsClientModel.js";

/**
 * The AwsEventMessage interface leaves payload decoding to the operation.
 * For example, an inventory import can write Records bytes directly and
 * apply an XML schema only when it needs a Stats event.
 */
export interface AwsEventMessage {
  readonly eventType: string;
  readonly payload: Uint8Array;
}

/**
 * Read within the scope that opened the response. AWS can reject the
 * stream after sending records, so the application may receive an
 * AwsServiceError after it starts writing records. A truncated or damaged
 * message fails with an HTTP decoding error.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (unwrap)
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Format and Error Events)
 */
export const readAwsEventStream = (
  service: AwsServiceDefinition,
  operation: string,
  response: HttpClientResponse,
) =>
  Stream.unwrap(
    Effect.promise(() => import("./awsEventStreamReader.js")).pipe(
      Effect.map(({ readAwsEventStream }) =>
        readAwsEventStream(service, operation, response),
      ),
    ),
  );

/**
 * A clean close means the response ended between complete messages. The
 * operation decides whether the application needs a final event before it
 * reports completion.
 */
export class AwsEventStream extends Context.Service<AwsEventStream>()(
  "@nomoss/aws/sdk/client-core/awsEventStream",
  {
    make: Effect.sync(() => ({ read: readAwsEventStream })),
  },
) {
  static readonly layer = /* @__PURE__ */ Layer.effect(
    AwsEventStream,
    AwsEventStream.make,
  );
}
