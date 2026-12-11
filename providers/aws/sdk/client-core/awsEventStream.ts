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
 * The readAwsEventStream function can return records before an AwsServiceError
 * arrives. A truncated or damaged message fails with an HTTP decoding error.
 * Consume the stream within the scope that opened the response.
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
    // biome-ignore lint/plugin/prevent-dynamic-imports: Only event stream responses need the frame reader.
    Effect.promise(() => import("./awsEventStreamReader.js")).pipe(
      Effect.map(({ readAwsEventStream }) =>
        readAwsEventStream(service, operation, response),
      ),
    ),
  );

/**
 * The AwsEventStream service treats a response that ends between complete
 * messages as a clean close. An operation that requires a final event must
 * check for that event before it reports completion.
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
