import { Effect, Match, Option, Ref, Schema } from "effect";
import type { HttpClientRequest } from "effect/http";

const missing = () =>
  Response.json(
    { message: "Missing resource" },
    {
      status: 404,
      headers: { "x-amzn-errortype": "NotFoundException" },
    },
  );

/**
 * The tests need an existing certificate and an API cache that rejects
 * duplicate creation. Each stack gets its own domain, target and cache.
 *
 * @see ../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (DomainNameConfig, ApiAssociation, CreateApiCache and UpdateApiCache)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (get and set)
 */
export const makeAwsAppSyncResponseFixture = Effect.fnUntraced(function* (
  account: string,
  region: string,
) {
  const record = Effect.fnUntraced(function* (name: string) {
    const value = yield* Ref.make(Option.none<Schema.JsonObject>());
    const read = Ref.get(value).pipe(
      Effect.map(
        Option.match({
          onNone: missing,
          onSome: (entry) => Response.json({ [name]: entry }),
        }),
      ),
    );
    const save = (entry: Schema.JsonObject) =>
      Ref.set(value, Option.some(entry)).pipe(Effect.andThen(read));
    const clear = Ref.set(value, Option.none()).pipe(
      Effect.map(() => Response.json({})),
    );

    return { value, read, save, clear };
  });

  const domain = yield* record("domainNameConfig");
  const target = yield* record("apiAssociation");
  const cache = yield* record("apiCache");
  const domainName = "reports.example.org";
  const root = "/v1/domainnames";
  const host = `${root}/${domainName}`;
  const link = `${host}/apiassociation`;
  const storage = "/v1/apis/reports/ApiCaches";

  const createCache = (input: Schema.JsonObject) =>
    Ref.get(cache.value).pipe(
      Effect.flatMap(
        Option.match({
          onNone: () => cache.save({ ...input, status: "AVAILABLE" }),
          onSome: () =>
            Effect.succeed(
              Response.json(
                { message: "Cache already exists" },
                { status: 409 },
              ),
            ),
        }),
      ),
    );
  const updateCache = (input: Schema.JsonObject) =>
    Ref.get(cache.value).pipe(
      Effect.flatMap(
        Option.match({
          onNone: () => Effect.succeed(missing()),
          onSome: (current) => cache.save({ ...current, ...input }),
        }),
      ),
    );

  return Effect.fnUntraced(function* (
    { body, method }: HttpClientRequest.HttpClientRequest,
    url: URL,
  ) {
    const input = yield* Match.value(body).pipe(
      Match.tag("Uint8Array", ({ body }) =>
        Schema.decodeEffect(Schema.fromJsonString(Schema.JsonObject))(
          new TextDecoder().decode(body),
        ).pipe(Effect.orDie),
      ),
      Match.orElse(() => Effect.succeed({})),
    );
    return yield* Match.value(`${method} ${url.pathname}`).pipe(
      Match.when(`POST ${root}`, () =>
        domain.save({
          ...input,
          domainNameArn: `arn:aws:appsync:${region}:${account}:domainnames/${domainName}`,
          appsyncDomainName: "reports.cloudfront.net",
          hostedZoneId: "ZREPORTS",
        }),
      ),
      Match.when(`GET ${host}`, () => domain.read),
      Match.when(`DELETE ${host}`, () => domain.clear),
      Match.when(`POST ${link}`, () =>
        target.save({ ...input, domainName, associationStatus: "SUCCESS" }),
      ),
      Match.when(`GET ${link}`, () => target.read),
      Match.when(`DELETE ${link}`, () => target.clear),
      Match.when(`POST ${storage}`, () => createCache(input)),
      Match.when(`POST ${storage}/update`, () => updateCache(input)),
      Match.when(`GET ${storage}`, () => cache.read),
      Match.when(`DELETE ${storage}`, () => cache.clear),
      Match.orElse(() =>
        Effect.die(
          new Error(`Unexpected AppSync request: ${method} ${url.pathname}`),
        ),
      ),
    );
  });
});
