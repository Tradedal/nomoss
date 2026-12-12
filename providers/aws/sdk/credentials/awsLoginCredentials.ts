// The CLI caches a SEC1 PEM key. Node imports that format and supplies an
// existing CryptoKey to Effect's Signature service.
// See refs/effect/packages/effect/src/crypto/Signature.ts (privateKeyFromCryptoKey).
// @effect-diagnostics-next-line nodeBuiltinImport:off
import { createPrivateKey, createPublicKey } from "node:crypto";
import { makeCreateOAuth2Token } from "@nomoss/aws-sdk/signin";
import {
  AwsClientConfigurationError,
  AwsCredentials,
  AwsRegion,
  AwsSessionToken,
  AwsSharedProfiles,
} from "@nomoss/aws-sdk-core/config";
import * as Clock from "effect/Clock";
import * as Config from "effect/Config";
import * as Context from "effect/Context";
import * as Digest from "effect/crypto/Digest";
import * as SecureRandom from "effect/crypto/SecureRandom";
import * as Signature from "effect/crypto/Signature";
import * as DateTime from "effect/DateTime";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Base64Url from "effect/encoding/Base64Url";
import * as FileSystem from "effect/FileSystem";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientError from "effect/http/HttpClientError";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as Layer from "effect/Layer";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Path from "effect/Path";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as Semaphore from "effect/Semaphore";
import {
  awsCredentialExchangeRegion,
  makeAwsCredentialExchangeClientLayer,
} from "./awsCredentialExchange.js";

/**
 * The cachedSession schema requires temporary signing credentials and their
 * expiration so the SDK can decide whether AWS Sign-In must renew them.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-login/src/types.ts (LoginToken.accessToken)
 */
const cachedSession = AwsCredentials.pipe(
  Schema.fieldsAssign({
    expiration: Schema.DateFromString,
    sessionToken: AwsSessionToken,
  }),
  Schema.encodeKeys({ expiration: "expiresAt" }),
);

/**
 * The loginCache schema requires the proof key and refresh token from the
 * same sign-in. The SDK preserves other CLI fields when it saves a renewal.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-login/src/types.ts (LoginToken)
 */
const loginCache = Schema.Struct({
  accessToken: Schema.JsonObject,
  clientId: Schema.NonEmptyString,
  refreshToken: Schema.NonEmptyString,
  dpopKey: Schema.NonEmptyString,
});

const cacheDocument = Schema.fromJsonString(Schema.JsonObject);
const renewalWindow = Duration.toMillis("5 minutes");

/**
 * The publicProofKey schema limits the DPoP header to the coordinates AWS
 * uses to verify an ES256 signature.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-login/src/types.ts (DpopHeader)
 */
const publicProofKey = Schema.Struct({
  kty: Schema.Literal("EC"),
  crv: Schema.Literal("P-256"),
  x: Schema.NonEmptyString,
  y: Schema.NonEmptyString,
});

/**
 * Accept one EC private key from the CLI cache. Reject additional PEM
 * blocks before the Node parser can select a key from the document.
 *
 * @see ../../../../refs/effect/packages/effect/src/crypto/KeyFormat.ts (fromPem)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Trim and isPattern)
 */
const signInPrivateKey = Schema.Trim.check(
  Schema.isPattern(
    /^-----BEGIN EC PRIVATE KEY-----\r?\n[A-Za-z0-9+/=\r\n]+-----END EC PRIVATE KEY-----$/,
  ),
);

/**
 * Each proof binds the CLI's P-256 key to one HTTP attempt through its
 * method, URL, timestamp, and unique identifier. Node reads the PEM and
 * exports the public coordinates. Effect signs with the private CryptoKey.
 *
 * @see ../../../../refs/effect/packages/effect/src/crypto/Signature.ts (privateKeyFromCryptoKey and sign)
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-login/src/LoginCredentialsFetcher.ts (generateDpop)
 */
const makeSignInProof = Effect.fnUntraced(function* (
  pem: string,
  signer: Signature.Signature["Service"],
  random: SecureRandom.SecureRandom["Service"],
) {
  const key = yield* Schema.decodeEffect(signInPrivateKey)(pem).pipe(
    Effect.flatMap((key) =>
      Effect.try(() => {
        const privateKey = createPrivateKey({
          key,
          format: "pem",
          type: "sec1",
        });

        return {
          privateKey: privateKey.toCryptoKey(
            { name: "ECDSA", namedCurve: "P-256" },
            false,
            ["sign"],
          ),
          publicKey: createPublicKey(privateKey).export({ format: "jwk" }),
        };
      }),
    ),
  );
  const privateKey = yield* Signature.privateKeyFromCryptoKey(
    Signature.ecdsaP256,
    key.privateKey,
  );
  const jwk = yield* Schema.decodeUnknownEffect(publicProofKey)(key.publicKey);

  const header = yield* Schema.encodeEffect(cacheDocument)({
    alg: "ES256",
    typ: "dpop+jwt",
    jwk,
  });
  const protectedHeader = Base64Url.encode(header);

  return Effect.fnUntraced(function* (
    request: HttpClientRequest.HttpClientRequest,
  ) {
    const url = yield* Schema.decodeEffect(Schema.URLFromString)(request.url);
    const jti = yield* random.uuidV4();
    const now = yield* Clock.currentTimeMillis;

    const payload = yield* Schema.encodeEffect(cacheDocument)({
      jti,
      htm: request.method,
      htu: `${url.origin}${url.pathname}`,
      iat: Math.floor(now / 1000),
    });
    const message = `${protectedHeader}.${Base64Url.encode(payload)}`;

    const signature = yield* signer.sign(
      privateKey,
      new TextEncoder().encode(message),
    );

    return `${message}.${Base64Url.encode(signature)}`;
  });
});

const signInProof = Context.Reference<
  Option.Option<Effect.Success<ReturnType<typeof makeSignInProof>>>
>("@nomoss/aws/credentials/awsLoginCredentials/signInProof", {
  defaultValue: Option.none,
});

const attachSignInProof = Effect.fnUntraced(
  function* (request: HttpClientRequest.HttpClientRequest) {
    const prove = yield* signInProof.pipe(Effect.flatMap(Effect.fromOption));
    const proof = yield* prove(request);

    return HttpClientRequest.setHeader(request, "DPoP", proof);
  },
  (effect, request) =>
    effect.pipe(
      Effect.mapError(
        () =>
          new HttpClientError.HttpClientError({
            reason: new HttpClientError.TransportError({
              request,
              description: "Could not prove possession of the AWS Sign-In key.",
            }),
          }),
      ),
    ),
);

/**
 * The signInTransport Layer attaches the proof after the generated client
 * resolves the AWS address. Each HTTP attempt receives a fresh proof for its
 * method and URL, while the base client still supplies the transport.
 *
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (makeWith)
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-login/src/LoginCredentialsFetcher.ts (createDPoPInterceptor)
 */
const signInTransport = Layer.effect(
  HttpClient.HttpClient,
  Effect.map(HttpClient.HttpClient, (http) =>
    HttpClient.makeWith(
      (prepared) =>
        http.postprocess(prepared.pipe(Effect.flatMap(attachSignInProof))),
      http.preprocess,
    ),
  ),
);

/**
 * Callers of the AwsLoginCredentials service wait for a renewal to save its
 * rotated refresh token before reading the CLI cache again.
 */
export class AwsLoginCredentials extends Context.Service<AwsLoginCredentials>()(
  "@nomoss/aws-credentials/awsLoginCredentials",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const digest = yield* Digest.Digest;
      const signer = yield* Signature.Signature;
      const random = yield* SecureRandom.SecureRandom;
      const profiles = yield* AwsSharedProfiles;
      const createOAuth2Token = yield* makeCreateOAuth2Token();

      const cacheAccess = yield* Semaphore.make(1);

      /**
       * The renewSession operation saves both the new AWS credentials and the
       * rotated refresh token before returning the signing session.
       *
       * @see ../../../../refs/aws-sdk-js-v3/codegen/sdk-codegen/aws-models/signin.json (CreateOAuth2Token)
       * @see ../../../../refs/effect/packages/effect/src/FileSystem.ts (makeTempFileScoped and rename)
       */
      const renewSession = Effect.fnUntraced(function* (
        file: string,
        contents: Schema.JsonObject,
        cache: typeof loginCache.Type,
        region: Option.Option<string>,
      ) {
        const configuredRegion = yield* Effect.fromOption(region).pipe(
          Effect.flatMap(Schema.decodeEffect(awsCredentialExchangeRegion)),
        );

        const proof = yield* makeSignInProof(cache.dpopKey, signer, random);

        const reply = yield* createOAuth2Token({
          tokenInput: {
            clientId: cache.clientId,
            grantType: "refresh_token",
            refreshToken: cache.refreshToken,
          },
        }).pipe(
          Effect.provideService(signInProof, Option.some(proof)),
          Effect.provideService(AwsRegion, Option.some(configuredRegion)),
          Effect.provideService(FetchHttpClient.RequestInit, {
            redirect: "error",
          }),
        );

        const now = yield* DateTime.now;
        const expiresAt = DateTime.toDateUtc(
          DateTime.add(now, { seconds: reply.expiresIn }),
        );
        const { accessKeyId, secretAccessKey, sessionToken } =
          reply.accessToken;
        const accessToken = {
          accessKeyId,
          secretAccessKey,
          sessionToken,
          expiresAt: expiresAt.toISOString(),
        };
        const credentials =
          yield* Schema.decodeEffect(cachedSession)(accessToken);

        const savedAccessToken = Record.union(
          cache.accessToken,
          accessToken,
          (_stored, renewed) => renewed,
        );

        const renewal = {
          accessToken: savedAccessToken,
          refreshToken: reply.refreshToken,
        };
        const updatedDocument = Record.union(
          contents,
          renewal,
          (_stored, renewed) => renewed,
        );
        const updated =
          yield* Schema.encodeEffect(cacheDocument)(updatedDocument);

        const temporary = yield* fs.makeTempFileScoped({
          directory: path.dirname(file),
          prefix: "nomoss-login-",
        });
        yield* fs.chmod(temporary, 0o600);
        yield* fs.writeFileString(temporary, updated);
        yield* fs.rename(temporary, file);

        return credentials;
      }, Effect.scoped);

      /**
       * The readSession operation rechecks expiration after it obtains the
       * cache permit. The CLI renews credentials within five minutes of expiry.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-login/src/LoginCredentialsFetcher.ts (REFRESH_THRESHOLD)
       */
      const readSession = Effect.fnUntraced(function* (
        file: string,
        region: Option.Option<string>,
      ) {
        const contents = yield* fs
          .readFileString(file)
          .pipe(Effect.flatMap(Schema.decodeEffect(cacheDocument)));
        const cache = yield* Schema.decodeUnknownEffect(loginCache)(contents);

        const credentials = yield* Schema.decodeUnknownEffect(cachedSession)(
          cache.accessToken,
        );
        const now = yield* Clock.currentTimeMillis;
        const remaining = credentials.expiration.getTime() - now;

        return yield* Match.value(remaining).pipe(
          Match.when(
            (remaining) => remaining <= renewalWindow,
            () => renewSession(file, contents, cache, region),
          ),
          Match.orElse(() => Effect.succeed(credentials)),
        );
      }, cacheAccess.withPermit);

      const resolveCliCacheDirectory = Effect.fnUntraced(function* () {
        const home = yield* profiles.resolveHome();

        return path.join(home, ".aws", "login", "cache");
      });

      /**
       * The resolveCredentials method finds the cached session by its
       * login_session identifier. If the session cannot be used or renewed,
       * the error names the profile and tells the user how to sign in again.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromLoginCredentials)
       * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-login/src/LoginCredentialsFetcher.ts (getTokenFilePath)
       */
      const resolveCredentials = Effect.fn(
        "AwsLoginCredentials.resolveCredentials",
      )(
        function* (
          _profile: string,
          session: string,
          region: Option.Option<string>,
        ) {
          const configured = yield* Config.option(
            Config.NonEmptyString("AWS_LOGIN_CACHE_DIRECTORY"),
          );

          const directory = yield* Option.match(configured, {
            onSome: Effect.succeed,
            onNone: resolveCliCacheDirectory,
          });

          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(session),
          );

          return yield* readSession(
            path.join(directory, `${hash}.json`),
            region,
          );
        },
        (effect, profile) =>
          effect.pipe(
            Effect.withTracerEnabled(false),
            Effect.mapError(
              () =>
                new AwsClientConfigurationError({
                  message: `AWS login credentials for profile "${profile}" are unavailable. Sign in again with aws login.`,
                }),
            ),
          ),
      );

      return { resolveCredentials };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AwsLoginCredentials,
    AwsLoginCredentials.make,
  ).pipe(
    Layer.provide(
      makeAwsCredentialExchangeClientLayer().pipe(
        Layer.provide(signInTransport),
      ),
    ),
    Layer.provide(Signature.layerWebCrypto),
    Layer.provide(SecureRandom.layerWebCrypto),
  );
}
