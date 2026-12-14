import type { FunctionCode } from "@nomoss/aws-sdk/lambda/schemas";
import { Effect, HashMap, Match, Option, Ref, Schema } from "effect";
import { Digest } from "effect/crypto";
import { Base64 } from "effect/encoding";
import type { HttpClientRequest } from "effect/http";

const parameterName = Schema.fromJsonString(
  Schema.Struct({ Name: Schema.String }),
);

/**
 * The makeAwsBootstrapAssetFixture function lets Lambda retrieve the exact
 * version that S3 accepted. A conditional write to an existing key returns a
 * conflict so a test can exercise the production checksum check on reuse.
 *
 * @see ../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutObject and HeadObject)
 * @see ../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (GetParameter)
 */
export const makeAwsBootstrapAssetFixture = Effect.fn(
  "makeAwsBootstrapAssetFixture",
)(function* (account: string, region: string) {
  const digest = yield* Digest.Digest;
  const bucket = `fixtures-assets-${account}-${region}`;
  const stored = yield* Ref.make(
    HashMap.empty<
      string,
      {
        readonly bytes: Uint8Array;
        readonly checksum: string;
      }
    >(),
  );

  const parameter = Effect.fnUntraced(function* (body: Uint8Array) {
    const { Name } = yield* Schema.decodeEffect(parameterName)(
      new TextDecoder().decode(body),
    ).pipe(Effect.orDie);
    return Match.value(Name).pipe(
      Match.when(
        `arn:aws:ssm:${region}:${account}:parameter/nomoss/bootstrap/default/version`,
        () => Response.json({ Parameter: { Value: "2" } }),
      ),
      Match.when(
        `arn:aws:ssm:${region}:${account}:parameter/nomoss/bootstrap/default/assets-bucket`,
        () => Response.json({ Parameter: { Value: bucket } }),
      ),
      Match.orElse(() =>
        Response.json(
          { __type: "ParameterNotFound", message: Name },
          { status: 400 },
        ),
      ),
    );
  });

  const get = (key: string) =>
    Ref.get(stored).pipe(Effect.map(HashMap.get(key)));

  const head = (key: string) =>
    get(key).pipe(
      Effect.map(
        Option.match({
          onNone: () => new Response(null, { status: 404 }),
          onSome: ({ checksum }) =>
            new Response(null, {
              headers: {
                "x-amz-checksum-sha256": checksum,
                "x-amz-version-id": checksum,
              },
            }),
        }),
      ),
    );

  const put = (key: string, bytes: Uint8Array) =>
    digest.digest(Digest.sha256, bytes).pipe(
      Effect.map(Base64.encode),
      Effect.flatMap((checksum) =>
        Ref.modify(stored, (objects) =>
          Match.value(HashMap.has(objects, key)).pipe(
            Match.when(
              true,
              () =>
                [
                  new Response(
                    "<Error><Code>PreconditionFailed</Code></Error>",
                    { status: 412 },
                  ),
                  objects,
                ] as const,
            ),
            Match.orElse(
              () =>
                [
                  new Response(null, {
                    headers: { "x-amz-version-id": checksum },
                  }),
                  HashMap.set(objects, key, { bytes, checksum }),
                ] as const,
            ),
          ),
        ),
      ),
    );

  const respond = (request: HttpClientRequest.HttpClientRequest, url: URL) => {
    const key = decodeURIComponent(url.pathname.substring(1));

    return Match.value({ method: request.method, body: request.body }).pipe(
      Match.when({ method: "HEAD" }, () => head(key)),
      Match.when({ method: "PUT", body: { _tag: "Uint8Array" } }, ({ body }) =>
        put(key, body.body),
      ),
      Match.orElse(() =>
        Effect.die(new Error(`Unexpected S3 request ${request.method} ${key}`)),
      ),
    );
  };

  const lookup = ({ S3Bucket, S3Key, S3ObjectVersion }: FunctionCode) =>
    Option.fromUndefinedOr(S3Key).pipe(
      Option.filter(() => S3Bucket === bucket),
      Option.map(get),
      Effect.transposeOption,
      Effect.map(Option.flatten),
      Effect.map(Option.filter(({ checksum }) => checksum === S3ObjectVersion)),
      Effect.flatMap(Effect.fromOption),
      Effect.map(({ checksum }) => checksum),
    );

  return {
    bucket,
    parameter,
    respond,
    lookup,
    stored,
  };
});
