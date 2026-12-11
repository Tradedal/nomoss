import * as Digest from "effect/crypto/Digest";
import * as Effect from "effect/Effect";
import * as Base64 from "effect/encoding/Base64";
import * as Headers from "effect/http/Headers";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Str from "effect/String";
import { type AwsHttpOperation, AwsRequestError } from "./awsClientModel.js";
import { awsCrc32Bytes } from "./awsCrc32.js";

/**
 * A streamed body requires a checksum supplied by the caller. For a buffered
 * body, add the checksum before signing so the signature covers the header.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/aws-core.rst (HTTP request checksums)
 */
export const includeAwsChecksum = Effect.fn("AwsHttpTransport.includeChecksum")(
  (
    request: HttpClientRequest.HttpClientRequest,
    operation: Pick<AwsHttpOperation, "name">,
    { algorithmHeader }: NonNullable<AwsHttpOperation["requestChecksum"]>,
    digest: Digest.Digest["Service"],
  ) => {
    const selection = Option.fromUndefinedOr(algorithmHeader);
    const algorithm = Option.match(selection, {
      onNone: () => "MD5",
      onSome: (name) => request.headers[Str.toLowerCase(name)] ?? "CRC32",
    });

    const header = Option.match(selection, {
      onNone: () => "content-md5",
      onSome: () => `x-amz-checksum-${Str.toLowerCase(algorithm)}`,
    });

    const selected = Option.match(selection, {
      onNone: () => request,
      onSome: (name) => HttpClientRequest.setHeader(request, name, algorithm),
    });

    // A caller can supply the checksum header for a streamed upload.
    // Effect.suspend defers the body check so Effect.when can skip it
    // when that header is present.
    // See ../../../../refs/effect/packages/effect/src/Effect.ts (suspend and when).
    return Effect.suspend(() =>
      Match.value(request.body).pipe(
        Match.tag("Uint8Array", ({ body }) => Effect.succeed(body)),
        Match.tag("Empty", () => Effect.succeed(new Uint8Array())),
        Match.orElse(() =>
          Effect.fail(
            new AwsRequestError({
              message: `${operation.name} requires a checksum for an in-memory body`,
            }),
          ),
        ),
      ),
    ).pipe(
      Effect.flatMap((body) =>
        Match.value(algorithm).pipe(
          Match.when("CRC32", () => awsCrc32Bytes(body)),
          Match.when("SHA1", () => digest.digest(Digest.sha1, body)),
          Match.when("SHA256", () => digest.digest(Digest.sha256, body)),
          Match.when("MD5", () => digest.digest(Digest.md5, body)),
          Match.orElse(() =>
            Effect.fail(
              new AwsRequestError({
                message: `${operation.name} uses an unsupported checksum algorithm: ${algorithm}`,
              }),
            ),
          ),
        ),
      ),
      Effect.when(Effect.succeed(!Headers.has(request.headers, header))),

      Effect.map(
        Option.match({
          onNone: () => selected,
          onSome: (bytes) =>
            HttpClientRequest.setHeader(selected, header, Base64.encode(bytes)),
        }),
      ),
    );
  },
);
