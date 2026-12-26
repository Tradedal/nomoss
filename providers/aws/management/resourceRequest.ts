import {
  Effect,
  Equal,
  Match,
  Predicate,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";

/**
 * AWS can return defaults alongside the requested nested settings.
 * Each declared field must match the live value before a write is confirmed.
 *
 * @see ../../../refs/effect/packages/effect/src/Record.ts (isSubrecordBy)
 */
export const containsSettings = (expected: unknown, actual: unknown): boolean =>
  Match.value({ expected, actual }).pipe(
    Match.when(
      { expected: Predicate.isObject, actual: Predicate.isObject },
      ({ expected, actual }) =>
        Record.isSubrecordBy(containsSettings)(expected, actual),
    ),
    Match.orElse(({ expected, actual }) => Equal.equals(expected, actual)),
  );

/**
 * The resourceRequest helper lets a policy decode stack properties with
 * the SDK request schema. By default, the codec reads routeKey from
 * RouteKey. A policy can supply an alias when capitalization would give
 * two values the same name. For example, Amplify takes SourceJobId as
 * the jobId to retry and returns the new execution's ID as JobId.
 *
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 * @see ../../../refs/effect/packages/effect/src/String.ts (capitalize)
 */
export const resourceRequest = <
  S extends Schema.Top & { readonly fields: Schema.Struct.Fields },
>(
  sdk: S,
  aliases: Partial<Record<keyof S["fields"] & string, string>> = {},
) =>
  sdk.pipe(
    Schema.encodeKeys(
      Record.map<string, Schema.Constraint, string>(
        sdk.fields,
        (_, name) => aliases[name] ?? Str.capitalize(name),
      ),
    ),
  );

/**
 * Some AWS reads return the child ID and omit the parent supplied in the
 * request path. A policy can attach the known parent to the typed SDK
 * reply before validating the observation it will use for confirmation.
 *
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys, encodeEffect and decodeUnknownEffect)
 * @see ../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetProductPageRequest and GetProductPageResponse)
 */
export const resourceResponse = <
  Reply extends Schema.Top & { readonly fields: Schema.Struct.Fields },
  Observation extends Schema.Top,
>(
  response: Reply,
  observation: Observation,
) => {
  const encode = Schema.encodeEffect(resourceRequest(response));
  const decode = Schema.decodeUnknownEffect(observation);

  return (reply: Reply["Type"], context: object) =>
    encode(reply).pipe(
      Effect.map(Struct.assign(context)),
      Effect.flatMap(decode),
    );
};
