import * as Arr from "effect/Array";
import { concat as concatBytes } from "effect/Bytes";
import * as Cache from "effect/Cache";
import * as Context from "effect/Context";
import type * as CryptoError from "effect/crypto/CryptoError";
import * as Digest from "effect/crypto/Digest";
import * as Mac from "effect/crypto/Mac";
import * as SecureRandom from "effect/crypto/SecureRandom";
import {
  ecdsaP256,
  privateKeyFromCryptoKey,
  Signature,
  layerWebCrypto as signatureLayer,
} from "effect/crypto/Signature";
import { WebCrypto } from "effect/crypto/WebCrypto";
import * as Data from "effect/Data";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Hex from "effect/encoding/Hex";
import { pipe } from "effect/Function";
import {
  type HttpBody,
  type Stream as HttpStream,
  stream as streamingBody,
} from "effect/http/HttpBody";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import { range } from "effect/Iterable";
import * as Layer from "effect/Layer";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Order from "effect/Order";
import * as Record from "effect/Record";
import * as Redacted from "effect/Redacted";
import { liftPredicate as resultWhen } from "effect/Result";
import type { AwsCredentials } from "./awsClientConfig.js";
import {
  eventStreamPayloadHash,
  signAwsInputEvents,
} from "./awsEventStreamWriter.js";
import { encodeUri } from "./awsUriEncoding.js";

export { encodeUri } from "./awsUriEncoding.js";

export interface AwsSigningContext {
  readonly credentials: AwsCredentials;
  readonly unsignedPayload?: true | undefined;
  readonly authScheme?: "sigv4-s3express";
  readonly region: string;
  readonly regionSet?: ReadonlyArray<string> | undefined;
  readonly signingName: string;
  readonly disableDoubleEncoding?: boolean;
  readonly disableNormalizePath?: boolean;
}

export class AwsRequestSigningError extends Data.TaggedError(
  "AwsRequestSigningError",
)<{
  readonly message: string;
  readonly cause?: CryptoError.CryptoError;
}> {}

const algorithm = "AWS4-HMAC-SHA256";
const algorithmV4a = "AWS4-ECDSA-P256-SHA256";
const p256OrderMinusTwo =
  0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc63254fn;
const p256PrivateKeyPrefix = Uint8Array.of(
  0x30,
  0x41,
  0x02,
  0x01,
  0x00,
  0x30,
  0x13,
  0x06,
  0x07,
  0x2a,
  0x86,
  0x48,
  0xce,
  0x3d,
  0x02,
  0x01,
  0x06,
  0x08,
  0x2a,
  0x86,
  0x48,
  0xce,
  0x3d,
  0x03,
  0x01,
  0x07,
  0x04,
  0x27,
  0x30,
  0x25,
  0x02,
  0x01,
  0x01,
  0x04,
  0x20,
);
const scopeSuffix = "aws4_request";
const utf8 = new TextEncoder();
const queryOrder = Order.Tuple([Order.String, Order.String]);

class SigningKeyScope extends Data.Class<{
  readonly secret: Redacted.Redacted<string>;
  readonly date: string;
  readonly region: string;
  readonly service: string;
}> {}

class SigV4aIdentity extends Data.Class<{
  readonly secret: Redacted.Redacted<string>;
  readonly accessKeyId: string;
}> {}

/**
 * The signatureDer function converts WebCrypto's two fixed width integers
 * into the DER sequence that AWS accepts for a SigV4a signature.
 *
 * @see ../../../../refs/effect/packages/effect/src/crypto/Signature.ts (ecdsaP256)
 * @see ../../../../refs/distilled/packages/aws4signer/src/p256.ts (p1363ToDer)
 */
const signatureDer = (signature: Uint8Array) => {
  const integer = (bytes: Uint8Array) => {
    const first = Math.max(
      0,
      bytes.findIndex((byte) => byte !== 0),
    );
    const value = bytes.subarray(first);
    const pad = Number((value[0] & 0x80) !== 0);

    return concatBytes([
      Uint8Array.of(2, value.length + pad),
      new Uint8Array(pad),
      value,
    ]);
  };
  const values = concatBytes([
    integer(signature.subarray(0, 32)),
    integer(signature.subarray(32)),
  ]);

  return concatBytes([Uint8Array.of(0x30, values.length), values]);
};

/**
 * The unsignedHeaders pattern matches headers that can change in transit,
 * such as "connection" or "proxy-authorization". AWS must receive the
 * same values for signed headers such as "host" and "x-amz-date".
 *
 * @see ../../../../refs/smithy-typescript/packages/signature-v4/src/getCanonicalHeaders.ts (headers excluded from signing)
 */
const unsignedHeaders =
  /^(?:authorization$|cache-control$|connection$|date$|expect$|from$|keep-alive$|max-forwards$|pragma$|referer$|te$|trailer$|transfer-encoding$|upgrade$|user-agent$|x-amzn-trace-id$|proxy-|sec-)/;

/**
 * The repeatedPathSeparators pattern lets SigV4 normalize a path such as
 * "/services//jobs" to "/services/jobs". A path with single separators
 * stays unchanged.
 *
 * @see ../../../../refs/smithy-typescript/packages/signature-v4/src/SignatureV4Base.ts (getCanonicalPath)
 */
const repeatedPathSeparators = /\/{2,}/g;

/** The timestampSeparators pattern reduces "2026-01-01T00:00:00.123Z" to "20260101T000000Z". */
const timestampSeparators = /[-:]|\.\d{3}/g;
/** The headerLineBreaks pattern lets a header value such as "a\r\nb" become "a b". */
const headerLineBreaks = /[\r\n]/g;
/** The headerSpaceRuns pattern turns "a\t b" into "a b" for the signature. */
const headerSpaceRuns = /[ \t]+/g;
/** The headerPadding pattern removes edge spaces from " value " and leaves "a b" unchanged. */
const headerPadding = /^ | $/g;

/**
 * The canonicalizeHeaders function gives the signature and Authorization
 * header the same sorted list of names. The canonical values are used
 * only for signing. The original values still go to AWS.
 */
const canonicalizeHeaders = (request: HttpClientRequest.HttpClientRequest) => {
  const headers = pipe(
    Record.toEntries<string, string>(request.headers),
    Arr.filter(([name]) => !unsignedHeaders.test(name)),
    Arr.sort(Order.mapInput(Order.String, ([name]: [string, string]) => name)),
  );
  const names = Arr.map(headers, ([name]) => name).join(";");
  const values = Arr.map(
    headers,
    ([name, value]) =>
      `${name}:${value.replace(headerLineBreaks, " ").replace(headerSpaceRuns, " ").replace(headerPadding, "")}\n`,
  ).join("");

  return { names, values };
};

/**
 * The canonicalizeTarget function uses the service's path rules when it
 * signs a URL. It sorts encoded query parameters so their original order
 * has no effect on the signature.
 *
 * @see ../../../../refs/smithy-typescript/packages/signature-v4/src/SignatureV4Base.ts (getCanonicalPath)
 */
const canonicalizeTarget = (url: URL, context: AwsSigningContext) => {
  const pathname = Match.value(context.disableNormalizePath).pipe(
    Match.when(true, () => url.pathname),
    Match.orElse(() => url.pathname.replace(repeatedPathSeparators, "/")),
  );

  const path = Match.value(context.disableDoubleEncoding).pipe(
    Match.when(true, () => pathname),
    Match.orElse(() => pathname.split("/").map(encodeUri).join("/")),
  );

  const query = Array.from(url.searchParams)
    .filter(([name]) => name.toLowerCase() !== "x-amz-signature")
    .map(([name, value]) => [encodeUri(name), encodeUri(value)] as const)
    .sort(queryOrder)
    .map(([name, value]) => `${name}=${value}`)
    .join("&");

  return { path, query };
};

/**
 * The AwsRequestSigner service lets the retrying client sign the same
 * serialized request with a different session on each attempt. The
 * caller supplies the current credentials and the AWS signing scope.
 */
export class AwsRequestSigner extends Context.Service<AwsRequestSigner>()(
  "@nomoss/aws/sdk/client-core/awsRequestSigner",
  {
    make: Effect.gen(function* () {
      const digest = yield* Digest.Digest;
      const mac = yield* Mac.Mac;
      const asymmetric = yield* Signature;
      const crypto = yield* WebCrypto;

      const signHmac = (key: Uint8Array, data: string) =>
        Mac.key(Mac.hmacSha256, key).pipe(
          Effect.flatMap((key) => mac.sign(key, utf8.encode(data))),
        );

      // AWS derives the key from the secret and signing scope. Effect Cache
      // shares concurrent derivations, while Redacted keeps the secret out of
      // diagnostics. A failed lookup remains eligible for another attempt.
      // See refs/smithy-typescript/packages/signature-v4/src/credentialDerivation.ts
      // and refs/effect/packages/effect/src/Cache.ts (makeWith).
      const signingKeys = yield* Cache.makeWith(
        ({ secret, date, region, service }: SigningKeyScope) =>
          Effect.reduce(
            [date, region, service, scopeSuffix],
            () => utf8.encode(`AWS4${Redacted.value(secret)}`),
            signHmac,
          ).pipe(
            Effect.flatMap((bytes) => Mac.key(Mac.hmacSha256, bytes)),
            Effect.withSpan("AwsRequestSigner.deriveSigningKey"),
          ),
        {
          capacity: 64,
          timeToLive: Exit.match({
            onSuccess: () => "15 minutes",
            onFailure: () => 0,
          }),
        },
      );

      // The multiRegionKeys cache uses the AWS identity as its key because
      // a SigV4a key can sign requests to several regions and services.
      // See refs/smithy-typescript/packages/signature-v4a/src/credentialDerivation.ts
      // and refs/effect/packages/effect/src/crypto/Signature.ts (privateKeyFromCryptoKey).
      const multiRegionKeys = yield* Cache.makeWith(
        Effect.fnUntraced(function* ({ secret, accessKeyId }: SigV4aIdentity) {
          const hmac = yield* Mac.key(
            Mac.hmacSha256,
            utf8.encode(`AWS4A${Redacted.value(secret)}`),
          );
          const prefix = utf8.encode(
            `\0\0\0\x01${algorithmV4a}\0${accessKeyId}`,
          );
          const scalar = yield* Effect.findFirstFilter(
            range(1, 254),
            (counter) =>
              mac
                .sign(
                  hmac,
                  concatBytes([prefix, Uint8Array.of(counter, 0, 0, 1, 0)]),
                )
                .pipe(
                  Effect.map((bytes) => BigInt(`0x${Hex.encode(bytes)}`)),
                  Effect.map(
                    resultWhen(
                      (value) => value <= p256OrderMinusTwo,
                      () => undefined,
                    ),
                  ),
                ),
          ).pipe(
            Effect.flatMap(Effect.fromOption),
            Effect.mapError(
              () =>
                new AwsRequestSigningError({
                  message: "AWS SigV4a key derivation failed",
                }),
            ),
          );
          const key = yield* Effect.fromResult(
            Hex.decode((scalar + 1n).toString(16).padStart(64, "0")),
          ).pipe(
            Effect.mapError(
              () =>
                new AwsRequestSigningError({
                  message: "Invalid AWS SigV4a private key",
                }),
            ),
          );
          const privateKey = yield* Effect.tryPromise({
            try: () =>
              crypto.subtle.importKey(
                "pkcs8",
                concatBytes([p256PrivateKeyPrefix, key]),
                { name: "ECDSA", namedCurve: "P-256" },
                false,
                ["sign"],
              ),
            catch: () =>
              new AwsRequestSigningError({
                message: "WebCrypto cannot import the AWS SigV4a key",
              }),
          });

          return yield* privateKeyFromCryptoKey(ecdsaP256, privateKey);
        }),
        {
          capacity: 64,
          timeToLive: Exit.match({
            onSuccess: () => "15 minutes",
            onFailure: () => 0,
          }),
        },
      );

      /**
       * The hashPayload method supplies the value SigV4 signs for the body.
       * For an HTTPS stream it uses UNSIGNED-PAYLOAD so the HTTP client can
       * consume the stream once. An unserialized body or a stream over HTTP
       * fails before the transport sends it.
       *
       * @see AWS SigV4 payload hashing; Effect Digest.digestHex.
       */
      const hashPayload = Effect.fn("AwsRequestSigner.hashPayload")(
        (body: HttpBody, protocol: string) =>
          Match.value(body).pipe(
            Match.tag("Empty", () =>
              digest.digestHex(Digest.sha256, new Uint8Array()),
            ),
            Match.tag("Uint8Array", (value) =>
              digest.digestHex(Digest.sha256, value.body),
            ),
            Match.tag("Stream", () =>
              Effect.succeed("UNSIGNED-PAYLOAD").pipe(
                Effect.filterOrFail(
                  () => protocol === "https:",
                  () =>
                    new AwsRequestSigningError({
                      message: "Streaming AWS signatures require HTTPS",
                    }),
                ),
              ),
            ),
            Match.orElse(() =>
              Effect.fail(
                new AwsRequestSigningError({
                  message: "AWS request signing requires a serialized body",
                }),
              ),
            ),
          ),
      );

      const formatTimestamp = (date: DateTime.Utc) =>
        DateTime.formatIso(date).replace(timestampSeparators, "");
      /**
       * The signFrame helper uses the UTC date in each frame's timestamp.
       * A frame sent after midnight uses the new date in its signing scope.
       *
       * @see ../../../../refs/smithy-typescript/packages/signature-v4/src/SignatureV4.ts (signEvent)
       */
      const signFrame = Effect.fnUntraced(function* (
        secret: Redacted.Redacted<string>,
        region: string,
        service: string,
        now: DateTime.Utc,
        priorSignature: string,
        headers: Uint8Array,
        payload: Uint8Array,
      ) {
        const timestamp = formatTimestamp(now);
        const date = timestamp.substring(0, 8);
        const scope = [date, region, service, scopeSuffix].join("/");
        const hashes = yield* Effect.all({
          headers: digest.digestHex(Digest.sha256, headers),
          payload: digest.digestHex(Digest.sha256, payload),
        });
        const key = yield* Cache.get(
          signingKeys,
          new SigningKeyScope({
            date,
            secret,
            region,
            service,
          }),
        );
        const data = utf8.encode(
          [
            "AWS4-HMAC-SHA256-PAYLOAD",
            timestamp,
            scope,
            priorSignature,
            hashes.headers,
            hashes.payload,
          ].join("\n"),
        );

        return yield* mac.sign(key, data);
      });

      /**
       * The signRequest service method returns a request whose signature
       * applies to the URL and bytes supplied by the caller. A body that
       * still needs serialization fails before the caller can send it.
       *
       * @see ../../../../refs/smithy-typescript/packages/signature-v4/src/SignatureV4Base.ts (createCanonicalRequest)
       * @see ../../../../refs/effect/packages/effect/src/crypto/Mac.ts (key and sign)
       */
      const signRequest = Effect.fn("AwsRequestSigner.signRequest")(
        function* (
          request: HttpClientRequest.HttpClientRequest,
          context: AwsSigningContext,
        ) {
          const url = yield* HttpClientRequest.toUrl(request).pipe(
            Effect.fromOption,
            Effect.mapError(
              () =>
                new AwsRequestSigningError({
                  message: "Invalid AWS request URL",
                }),
            ),
          );

          const events = Option.liftPredicate(
            request.body,
            (body): body is HttpStream =>
              body._tag === "Stream" &&
              request.headers["x-amz-content-sha256"] ===
                eventStreamPayloadHash,
          );
          // The SigV4 canonical request uses the same marker for buffered and
          // streamed input when Smithy exempts the payload. Streams still
          // require HTTPS and signed event frames retain their own marker.
          // See ../../../../refs/smithy/docs/source-2.0/aws/aws-auth.rst (aws.auth#unsignedPayload)
          // and ../../../../refs/effect/packages/effect/src/Match.ts (when).
          const hashed = yield* Match.value({
            unsignedPayload: context.unsignedPayload,
            body: request.body._tag,
          }).pipe(
            Match.when(
              { unsignedPayload: true, body: Match.is("Empty", "Uint8Array") },
              () => Effect.succeed("UNSIGNED-PAYLOAD"),
            ),
            Match.orElse(() => hashPayload(request.body, url.protocol)),
          );
          const payloadHash = Option.match(events, {
            onNone: () => hashed,
            onSome: () => eventStreamPayloadHash,
          });
          const timestamp = formatTimestamp(yield* DateTime.now);

          const date = timestamp.substring(0, 8);
          const regionSet = Option.fromUndefinedOr(context.regionSet);
          const signing = Option.match(regionSet, {
            onNone: () => ({
              algorithm,
              scope: [
                date,
                context.region,
                context.signingName,
                scopeSuffix,
              ].join("/"),
            }),
            onSome: () => ({
              algorithm: algorithmV4a,
              scope: [date, context.signingName, scopeSuffix].join("/"),
            }),
          });

          const sessionToken = Option.fromUndefinedOr(
            context.credentials.sessionToken,
          );
          const tokenHeader = Match.value(context.authScheme).pipe(
            Match.when("sigv4-s3express", () => "x-amz-s3session-token"),
            Match.when(undefined, () => "x-amz-security-token"),
            Match.exhaustive,
          );

          const prepared = request.pipe(
            HttpClientRequest.removeHeader("x-amz-security-token"),
            HttpClientRequest.removeHeader("x-amz-s3session-token"),
            HttpClientRequest.removeHeader("x-amz-region-set"),
            HttpClientRequest.setHeaders({
              host: url.host,
              "x-amz-date": timestamp,
              "x-amz-content-sha256": payloadHash,
            }),
            (request) =>
              Option.match(sessionToken, {
                onNone: () => request,
                onSome: (token) =>
                  HttpClientRequest.setHeader(request, tokenHeader, token),
              }),
            (request) =>
              Option.match(regionSet, {
                onNone: () => request,
                onSome: (regions) =>
                  HttpClientRequest.setHeader(
                    request,
                    "x-amz-region-set",
                    regions.join(","),
                  ),
              }),
          );

          const headers = canonicalizeHeaders(prepared);
          const target = canonicalizeTarget(url, context);

          const canonicalRequest = [
            request.method,
            target.path,
            target.query,
            headers.values,
            headers.names,
            payloadHash,
          ].join("\n");

          const requestHash = yield* digest.digestHex(
            Digest.sha256,
            utf8.encode(canonicalRequest),
          );

          const bytesToSign = utf8.encode(
            [signing.algorithm, timestamp, signing.scope, requestHash].join(
              "\n",
            ),
          );

          const secret = Redacted.make(context.credentials.secretAccessKey);
          const signature = yield* Option.match(regionSet, {
            onNone: () =>
              Cache.get(
                signingKeys,
                new SigningKeyScope({
                  secret,
                  date,
                  region: context.region,
                  service: context.signingName,
                }),
              ).pipe(Effect.flatMap((key) => mac.sign(key, bytesToSign))),
            onSome: () =>
              Cache.get(
                multiRegionKeys,
                new SigV4aIdentity({
                  secret,
                  accessKeyId: context.credentials.accessKeyId,
                }),
              ).pipe(
                Effect.flatMap((key) => asymmetric.sign(key, bytesToSign)),
                Effect.map(signatureDer),
              ),
          });

          const authorized = HttpClientRequest.setHeader(
            prepared,
            "authorization",
            `${signing.algorithm} Credential=${context.credentials.accessKeyId}/${signing.scope}, SignedHeaders=${headers.names}, Signature=${Hex.encode(signature)}`,
          );

          return Option.match(events, {
            onNone: () => authorized,
            onSome: (body) =>
              HttpClientRequest.setBody(
                authorized,
                streamingBody(
                  signAwsInputEvents(
                    body.stream,
                    signature,
                    (date, prior, headers, payload) =>
                      signFrame(
                        secret,
                        context.region,
                        context.signingName,
                        date,
                        prior,
                        headers,
                        payload,
                      ),
                  ),
                  body.contentType,
                ),
              ),
          });
        },
        Effect.catchTag("CryptoError", (cause) =>
          Effect.fail(
            new AwsRequestSigningError({
              message: "AWS request signing failed",
              cause,
            }),
          ),
        ),
      );

      return { hashPayload, signRequest };
    }).pipe(Effect.withSpan("AwsRequestSigner.initialize")),
  },
) {}

/**
 * The awsRequestSignerLayer Layer lets applications sign a prepared request
 * without opening an HTTP connection. A modeled region set selects the
 * asymmetric SigV4a signature.
 *
 * @see ../../../../refs/effect/packages/effect/src/crypto/Mac.ts (layerWebCrypto)
 * @see ../../../../refs/effect/packages/effect/src/crypto/Digest.ts (layerWebCrypto)
 * @see ../../../../refs/effect/packages/effect/src/crypto/Signature.ts (layerWebCrypto)
 */
export const awsRequestSignerLayer = Layer.effect(
  AwsRequestSigner,
  AwsRequestSigner.make,
).pipe(
  Layer.provide([
    Digest.layerWebCrypto,
    Mac.layerWebCrypto.pipe(Layer.provide(SecureRandom.layerWebCrypto)),
    signatureLayer.pipe(Layer.provide(SecureRandom.layerWebCrypto)),
  ]),
);
