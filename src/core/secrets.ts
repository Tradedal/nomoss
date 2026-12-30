import {
  Array as Arr,
  ConfigProvider,
  Effect,
  Option,
  Record,
  Redacted,
} from "effect";

/**
 * The secretConfigLayer function requires every selected secret before the
 * provider starts. A failed read stops setup even when the shell defines
 * the same key. Other settings still come from the application's configuration.
 * Each value stays redacted until a consumer requests its exact key.
 *
 * @see ../../refs/effect/packages/effect/src/ConfigProvider.ts (make and layerAdd with asPrimary)
 */
export const secretConfigLayer = <E, R>(
  secrets: Readonly<
    Record<string, Effect.Effect<Redacted.Redacted<string>, E, R>>
  >,
) =>
  ConfigProvider.layerAdd(
    Effect.all(secrets).pipe(
      Effect.map((values) =>
        ConfigProvider.make((path) =>
          Effect.succeed(
            Arr.head(path).pipe(
              Option.filter(
                (key): key is string =>
                  path.length === 1 && typeof key === "string",
              ),
              Option.flatMap((key) => Record.get(values, key)),
              Option.map((value) =>
                ConfigProvider.makeValue(Redacted.value(value)),
              ),
              Option.getOrUndefined,
            ),
          ),
        ),
      ),
    ),
    { asPrimary: true },
  );
