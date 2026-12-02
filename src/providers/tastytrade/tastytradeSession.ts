import {
  Array as Arr,
  Clock,
  Config,
  ConfigProvider,
  Context,
  Data,
  Duration,
  Effect,
  Exit,
  FileSystem,
  Layer,
  Option,
  Schema,
} from "effect";
import { HttpClient, HttpClientRequest, HttpClientResponse } from "effect/http";
import {
  type HttpApi,
  HttpApiClient,
  type HttpApiGroup,
  OpenApi,
} from "effect/http-api";

const origins = {
  sandbox: "https://api.cert.tastyworks.com",
  production: "https://api.tastyworks.com",
} as const;

const brokerOrigins = [
  origins.sandbox,
  origins.production,
  "https://api.cert.tastytrade.com",
  "https://api.tastytrade.com",
];
const userAgent = "tastytrade-client/1.0";

const Environment = Schema.Literals(["sandbox", "production"]);
const Secret = Schema.RedactedFromValue(Schema.Trim.check(Schema.isNonEmpty()));
const RefreshRequest = Schema.Struct({
  grant_type: Schema.Literal("refresh_token"),
  client_secret: Secret,
  refresh_token: Secret,
});
const Token = Schema.Struct({
  access_token: Secret,
  expires_in: Schema.Finite,
  refresh_token: Schema.optionalKey(Schema.RedactedFromValue(Schema.String)),
  token_type: Schema.Literal("Bearer"),
});

/**
 * Supply credentials registered for the selected broker environment. The
 * OAuth exchange uses that broker even for API groups with their own server.
 *
 * @see ../../../tools/tastytrade/specs/accounts-and-customers.json (servers)
 */
export class TastytradeClientConfig extends Context.Service<
  TastytradeClientConfig,
  {
    readonly environment: typeof Environment.Type;
    readonly clientSecret: typeof Secret.Type;
    readonly refreshToken: typeof Secret.Type;
  }
>()("nomoss/providers/tastytrade/tastytradeSession/TastytradeClientConfig") {}

const credentialConfig = Config.all({
  environment: Config.schema(Environment, "TASTYTRADE_ENVIRONMENT"),
  clientSecret: Config.schema(Secret, "TASTYTRADE_CLIENT_SECRET"),
  refreshToken: Config.schema(Secret, "TASTYTRADE_REFRESH_TOKEN"),
});

/**
 * Shell settings take precedence per variable. ConfigProvider.orElse reads
 * the local file for keys the active provider does not define.
 *
 * @see ../../../refs/effect/packages/effect/src/ConfigProvider.ts (fromDotEnv and orElse)
 */
export const tastytradeClientConfigFromEnv = Layer.effect(
  TastytradeClientConfig,
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const primary = yield* ConfigProvider.ConfigProvider;
    const fallback = yield* ConfigProvider.fromDotEnv().pipe(
      Effect.when(fs.exists(".env")),
    );
    const provider = Option.match(fallback, {
      onNone: () => primary,
      onSome: (dotenv) => ConfigProvider.orElse(primary, dotenv),
    });

    return yield* credentialConfig.parse(provider);
  }),
);

/**
 * Callers can report this failure without including OAuth request or response
 * bodies, which contain credentials.
 */
export class TastytradeAuthenticationError extends Data.TaggedError(
  "TastytradeAuthenticationError",
)<{ readonly message: string }> {}

/**
 * Generated Tastytrade operations share an OAuth session that refreshes when
 * the provider-issued token expires. Dedicated services use the server named
 * in their API document and receive a bearer token from the selected broker.
 *
 * @see ../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (makeWith)
 */
export class TastytradeSession extends Context.Service<TastytradeSession>()(
  "nomoss/providers/tastytrade/tastytradeSession",
  {
    make: Effect.gen(function* () {
      const config = yield* TastytradeClientConfig;
      const http = yield* HttpClient.HttpClient;
      const clock = yield* Clock.Clock;
      const baseUrl = origins[config.environment];

      /**
       * The OAuth server expects credentials in a JSON body. schemaBodyJson
       * encodes the redacted values when it builds that body.
       *
       * @see ../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (schemaBodyJson)
       */
      const refresh = Effect.fn("TastytradeSession.refresh")(
        () =>
          HttpClientRequest.post(baseUrl).pipe(
            HttpClientRequest.appendUrl("oauth"),
            HttpClientRequest.appendUrl("token"),
            HttpClientRequest.acceptJson,
            HttpClientRequest.setHeader("User-Agent", userAgent),
            HttpClientRequest.schemaBodyJson(RefreshRequest)({
              grant_type: "refresh_token",
              client_secret: config.clientSecret,
              refresh_token: config.refreshToken,
            }),
            Effect.flatMap(http.execute),
            Effect.flatMap(HttpClientResponse.filterStatusOk),
            Effect.flatMap(HttpClientResponse.schemaBodyJson(Token)),
          ),
        Effect.mapError(
          () =>
            new TastytradeAuthenticationError({
              message:
                "Tastytrade OAuth refresh failed. Check the selected environment and its refresh credentials.",
            }),
        ),
        Effect.withTracerEnabled(false),
      );

      const acquire = Effect.fn("TastytradeSession.acquire")(function* () {
        const startedAt = yield* Clock.currentTimeMillis;
        const { access_token: accessToken, expires_in } = yield* refresh();

        return { accessToken, expiresAtMillis: startedAt + expires_in * 1_000 };
      });

      const session = yield* acquire().pipe(
        Effect.cachedWithTTL(
          Exit.match({
            onSuccess: ({ expiresAtMillis }) =>
              Duration.millis(
                Math.max(0, expiresAtMillis - clock.currentTimeMillisUnsafe()),
              ),
            onFailure: () => Duration.zero,
          }),
        ),
      );

      const authorize = Effect.fn("TastytradeSession.authorize")(
        (request: HttpClientRequest.HttpClientRequest) =>
          session.pipe(
            Effect.map(({ accessToken }) =>
              request.pipe(
                HttpClientRequest.acceptJson,
                HttpClientRequest.setHeader("User-Agent", userAgent),
                HttpClientRequest.bearerToken(accessToken),
              ),
            ),
          ),
      );

      const authenticated = HttpClient.mapRequestEffect(http, authorize);

      /**
       * Broker operations use the selected environment. The Backtesting API
       * declares its own server and accepts a bearer token from that broker.
       *
       * @see ../../../refs/effect/packages/effect/src/http-api/OpenApi.ts (Servers)
       * @see ../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (makeWith)
       */
      const makeClient = <
        Id extends string,
        Groups extends HttpApiGroup.Constraint,
      >(
        api: HttpApi.HttpApi<Id, Groups>,
      ) =>
        HttpApiClient.makeWith(api, {
          httpClient: authenticated,
          baseUrl: Context.getOption(api.annotations, OpenApi.Servers).pipe(
            Option.flatMap(
              Arr.findFirst(({ url }) => !Arr.contains(brokerOrigins, url)),
            ),
            Option.map(({ url }) => url),
            Option.getOrElse(() => baseUrl),
          ),
        });

      return { makeClient };
    }),
  },
) {
  static readonly layer = Layer.effect(
    TastytradeSession,
    TastytradeSession.make,
  );
}
