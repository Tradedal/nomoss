import { Context, Layer } from "effect";
import { makeTastytradeApiClients } from "./generated/index.js";
import { TastytradeSession } from "./tastytradeSession.js";

/**
 * Generated account, market, and trading calls share the OAuth session for
 * the supplied broker environment. Each API group retains its generated
 * request, result, and error types.
 *
 * @see ../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (makeWith)
 */
export class TastytradeClient extends Context.Service<TastytradeClient>()(
  "nomoss/providers/tastytrade/tastytradeClient",
  { make: makeTastytradeApiClients },
) {
  static readonly layer = Layer.effect(
    TastytradeClient,
    TastytradeClient.make,
  ).pipe(Layer.provide(TastytradeSession.layer));
}
