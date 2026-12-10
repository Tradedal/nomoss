import * as SecureRandom from "effect/crypto/SecureRandom";
import * as Context from "effect/Context";
import * as Digest from "effect/crypto/Digest";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import type { AwsOperation } from "./awsClientModel.js";
import { AwsClient, AwsRequestInput } from "./awsClientService.js";
import { makeAwsHttpTransport } from "./awsHttpTransport.js";
import { awsRequestSignerLayer } from "./awsRequestSigner.js";
import { awsResponseDecoderLayer } from "./awsResponseDecoder.js";
import { AwsRetryPolicy } from "./awsRetryPolicy.js";

export {
  AwsClientConfig,
  AwsClientConfiguration,
  AwsCredentials,
} from "./awsClientConfig.js";

/**
 * Each instance captures its client's HTTP and AWS settings. Clients built in
 * the same Effect scope share the signer, rejection decoder, and retry policy.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide and MemoMap)
 */
export class AwsHttpTransport extends Context.Service<AwsHttpTransport>()(
  "@nomoss/aws/sdk/client-core/awsClientLayer/AwsHttpTransport",
  { make: makeAwsHttpTransport },
) {
  static readonly makeLayer = () =>
    Layer.effect(AwsHttpTransport, AwsHttpTransport.make).pipe(
      Layer.provide([
        awsResponseDecoderLayer,
        awsRequestSignerLayer,
        Digest.layerWebCrypto,
        AwsRetryPolicy.layer,
      ]),
    );

  static readonly layer = /* @__PURE__ */ AwsHttpTransport.makeLayer();
}

export const makeAwsClient = /* @__PURE__ */ Effect.gen(function* () {
  const transport = yield* AwsHttpTransport;
  const random = yield* SecureRandom.SecureRandom;

  /**
   * A retry uses the same idempotency token as the original attempt. A caller
   * can also provide a token to reuse it across separate calls.
   */
  const prepareInput = Effect.fn("AwsClient.prepareInput")(function* (
    operation: Pick<AwsOperation, "idempotencyTokens">,
    input: unknown,
  ) {
    const fields = yield* Schema.decodeUnknownEffect(AwsRequestInput)(input);
    const missing = (operation.idempotencyTokens ?? []).filter(
      (member) => !Record.has(fields, member),
    );

    const tokens = yield* Effect.forEach(missing, (member) =>
      random.uuidV4().pipe(Effect.map((token) => [member, token] as const)),
    );

    return { ...fields, ...Record.fromEntries(tokens) };
  });

  return { forOperation: transport.forOperation, prepareInput };
});

export const makeAwsClientLayer = () =>
  Layer.effect(AwsClient, makeAwsClient).pipe(
    Layer.provide([AwsHttpTransport.makeLayer(), SecureRandom.layerWebCrypto]),
  );

export const awsClientLayer = /* @__PURE__ */ makeAwsClientLayer();
