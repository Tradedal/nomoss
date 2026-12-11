import * as Effect from "effect/Effect";
import { AwsClientConfigurationError } from "../client-core/awsClientConfigurationError.js";

export const credentialModuleLoadError = () =>
  new AwsClientConfigurationError({
    message: "Could not load the selected AWS credential provider.",
  });

/**
 * The loadCredentialProvider function returns an acquisition effect for one
 * credential source. The first lookup loads the provider and initializes it
 * through the caller's Layer. Concurrent lookups share that acquisition;
 * the provider still decides when its credentials need renewal.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (tryPromise and cached)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (buildWithMemoMap)
 */
export const loadCredentialProvider = Effect.fnUntraced(function* <
  Module,
  Provider,
  Error,
  Requirements,
>(
  load: () => Promise<Module>,
  initialize: (module: Module) => Effect.Effect<Provider, Error, Requirements>,
) {
  return yield* Effect.tryPromise({
    try: load,
    catch: credentialModuleLoadError,
  }).pipe(Effect.flatMap(initialize), Effect.cached);
});
