import { Config, Context, Effect, Layer, Schema } from "effect";
import { HttpClient, HttpClientRequest } from "effect/http";
import { HttpApiClient } from "effect/http-api";
import { ClearStreetApi } from "./generated/api.js";

export { ClearStreetApi };

const Environment = Schema.Literals(["development", "production"]);
const Token = Schema.RedactedFromValue(Schema.Trim.check(Schema.isNonEmpty()));

const origins = {
  development: "https://api-dev.clearstreet.com",
  production: "https://api.clearstreet.com",
};

/**
 * The ClearStreetClientConfig service requires an explicit environment.
 * Supply a JWT issued for that environment without the Bearer prefix.
 *
 * @see https://docs.clearstreet.com/openapi.yaml (servers and BearerAuth)
 */
export class ClearStreetClientConfig extends Context.Service<
  ClearStreetClientConfig,
  {
    readonly environment: typeof Environment.Type;
    readonly token: typeof Token.Type;
  }
>()("@nomoss/clearstreet-sdk/client/ClearStreetClientConfig") {}

/**
 * The clearStreetClientConfigFromEnv Layer rejects a missing environment
 * or an empty token before the application can send a request.
 *
 * @see ../../../refs/effect/packages/effect/src/Config.ts (schema)
 */
export const clearStreetClientConfigFromEnv = Layer.effect(
  ClearStreetClientConfig,
  Config.all({
    environment: Config.schema(Environment, "CLEARSTREET_ENVIRONMENT"),
    token: Config.schema(Token, "CLEARSTREET_TOKEN"),
  }),
);

/**
 * The ClearStreetClient service sends every operation through the application's
 * HTTP client with the JWT supplied when the Layer starts. Rebuild the Layer
 * with a fresh JWT when the token expires.
 *
 * @see ../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (make)
 * @see ../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (bearerToken)
 */
export class ClearStreetClient extends Context.Service<ClearStreetClient>()(
  "@nomoss/clearstreet-sdk/client/ClearStreetClient",
  {
    make: Effect.gen(function* () {
      const { environment, token } = yield* ClearStreetClientConfig;

      return yield* HttpApiClient.make(ClearStreetApi, {
        baseUrl: origins[environment],
        transformClient: HttpClient.mapRequest(
          HttpClientRequest.bearerToken(token),
        ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    ClearStreetClient,
    ClearStreetClient.make,
  );
}
