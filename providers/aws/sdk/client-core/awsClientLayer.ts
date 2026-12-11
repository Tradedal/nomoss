import * as SecureRandom from "effect/crypto/SecureRandom";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import type { AwsOperation } from "./awsClientModel.js";
import { AwsClient, AwsRequestInput } from "./awsClientService.js";
import { AwsHttpTransport } from "./awsHttpTransport.js";

/**
 * The makeAwsClient effect supplies tokens for generated operations that allow
 * AWS to deduplicate a request. A test or platform can supply its own secure
 * random service and HTTP transport through the caller's Layer.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/behavior-traits.rst (idempotencyToken)
 * @see ../../../../refs/effect/packages/effect/src/crypto/SecureRandom.ts (uuidV4)
 */
export const makeAwsClient = /* @__PURE__ */ Effect.gen(function* () {
  const transport = yield* AwsHttpTransport;
  const random = yield* SecureRandom.SecureRandom;

  /**
   * The prepareInput operation supplies any missing idempotency tokens
   * before transport retries begin. A caller can supply a token to reuse it
   * across separate calls.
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

/**
 * The makeAwsClientLayer factory creates a client for an independent set of
 * AWS request settings. Credential exchanges use it so their requests stay
 * separate from application URL overrides while the runtime can share the
 * signer and retry policy.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide and MemoMap)
 */
export const makeAwsClientLayer = () =>
  Layer.effect(AwsClient, makeAwsClient).pipe(
    Layer.provide([AwsHttpTransport.makeLayer(), SecureRandom.layerWebCrypto]),
  );

/**
 * The awsClientLayer Layer binds generated calls to the application's
 * AwsClientConfig and HttpClient services. Clients in the same runtime can
 * provide it once and share those service instances.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect and provide)
 */
export const awsClientLayer = /* @__PURE__ */ makeAwsClientLayer();
