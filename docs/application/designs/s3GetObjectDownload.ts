/**
 * GetObject: the generated S3 method returns before the object has downloaded.
 *
 * An inventory importer opens inventory.csv in the example bucket reports. It
 * checks the HTTP Content-Type header before it reads a byte. For a CSV file
 * it reads the column names and leaves the rows in S3's response unread.
 *
 * Generator input: the S3 model declares GetObjectOutput.Body as an httpPayload
 * whose target, StreamingBlob, carries the streaming trait. ContentType is a
 * separate optional string member with httpHeader("Content-Type").
 *
 * Implementation notes: emit StreamUint8Array for that payload. Emit a header
 * schema from the httpHeader members and attach it to the stream with
 * WithHeaders. Use each Smithy member name on the public result and its HTTP
 * name on the wire. The code below shows the one header the importer uses.
 *
 * @see refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetObjectOutput, StreamingBlob)
 * @see refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (WithHeaders, StreamUint8Array)
 */
import { MIMEType } from "node:util";
import { Effect, Option, Schema, Stream } from "effect";
import { HttpClient } from "effect/http";
import {
  HttpApi,
  HttpApiClient,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api";

// Proposed generator output for the SDK. Effect uses this declaration to turn
// the response header into ContentType and expose the HTTP body as a stream
// of byte chunks. The example request uses an object key with one path segment.
const objectHeaders = Schema.Struct({
  ContentType: Schema.optionalKey(Schema.String),
}).pipe(Schema.encodeKeys({ ContentType: "content-type" }));

const getObject = HttpApiEndpoint.get("getObject", "/:Bucket/:Key", {
  params: { Bucket: Schema.String, Key: Schema.String },
  query: { "x-id": Schema.Literal("GetObject") },
  success: HttpApiSchema.WithHeaders(
    HttpApiSchema.StreamUint8Array(),
    objectHeaders,
  ),
});

const s3 = HttpApi.make("S3").add(
  HttpApiGroup.make("S3", { topLevel: true }).add(getObject),
);

// The generated method exposes the S3 result as { ContentType, Body }. Effect
// decodes the headers before it returns that object. Body still refers to the
// open HTTP response. withScope makes the AWS transport abort the outstanding
// request when the caller leaves its scope, even if it never reads Body.
// See refs/effect/packages/effect/src/http/HttpClient.ts (withScope).
export const makeDownloadClient = (awsTransport: HttpClient.HttpClient) =>
  HttpApiClient.makeWith(s3, {
    httpClient: HttpClient.withScope(awsTransport),
  }).pipe(
    Effect.map((http) => ({
      getObject: (params: { Bucket: string; Key: string }) =>
        http
          .getObject({ params, query: { "x-id": "GetObject" } })
          .pipe(
            Effect.map(({ headers, body }) => ({ ...headers, Body: body })),
          ),
    })),
  );

// Application code. The SDK exposes the original header. The importer accepts
// "TEXT/CSV; charset=utf-8" as CSV and skips a missing or malformed header.
const mediaType = Option.liftThrowable(
  (header: string) => new MIMEType(header).essence,
);

// The caller supplies its signed AWS transport. If S3 sends "sku," in one
// chunk and "count\n" in the next, the importer returns Some("sku,count").
// For a non-CSV object it returns None without a body read. Both paths leave
// the scope here, so neither can leave the download open.
export const firstReportLine = (awsTransport: HttpClient.HttpClient) =>
  Effect.scoped(
    Effect.gen(function* () {
      const client = yield* makeDownloadClient(awsTransport);
      const { ContentType, Body } = yield* client.getObject({
        Bucket: "reports",
        Key: "inventory.csv",
      });

      const csv = Option.contains(mediaType(ContentType ?? ""), "text/csv");
      return yield* Body.pipe(
        Stream.when(Effect.succeed(csv)),
        Stream.decodeText(),
        Stream.splitLines,
        Stream.runHead,
      );
    }),
  );
