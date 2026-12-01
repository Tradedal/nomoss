/**
 * The getBucketTaggingResponseDecoding walkthrough lets an inventory
 * application read the team identifier for the reports bucket. The
 * identifier "001" must retain its leading zeros when S3 returns it in XML.
 *
 * AbortMultipartUpload has a different success contract. The S3 model
 * declares HTTP 204 and binds RequestCharged to x-amz-request-charged.
 * That operation reads the headers and leaves the body untouched.
 */
import { Effect, Schema, SchemaTransformation, Struct } from "effect";
import type { HttpClient } from "effect/http";
import {
  HttpApi,
  HttpApiClient,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api";

// Proposed generator output.

const input = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});
const tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1)),
  Value: Schema.String,
});
const output = Schema.Struct({ TagSet: Schema.Array(tag) });

// The tagSetFromXml schema gives the caller an array for every tag set.
// The S3 model's TagSet list names each XML entry Tag. When the XML parser
// returns one object, Effect's Schema.ArrayEnsure uses it as the first
// element. An empty TagSet element yields an empty array.
const tagSetFromXml = Schema.Union([
  Schema.Struct({ Tag: Schema.ArrayEnsure(tag) }).pipe(
    Schema.decodeTo(
      output.fields.TagSet,
      SchemaTransformation.transform({
        decode: Struct.get("Tag"),
        encode: (Tag) => ({ Tag }),
      }),
    ),
  ),
  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
    Schema.decodeTo(
      Schema.Tuple([]),
      SchemaTransformation.transform({
        decode: () => [] as const,
        encode: () => "",
      }),
    ),
  ),
]);

// The response codec lets the caller read TagSet directly. For example,
// the parser returns { Tagging: { TagSet: { Tag: { Key: "team", Value: "001" } } } }.
// The caller receives { TagSet: [{ Key: "team", Value: "001" }] }.
// The GetBucketTaggingOutput shape supplies the Tagging root through xmlName.
const response = Schema.Struct({
  Tagging: Schema.Struct({ TagSet: tagSetFromXml }),
}).pipe(
  Schema.decodeTo(
    output,
    SchemaTransformation.transform({
      decode: Struct.get("Tagging"),
      encode: (Tagging) => ({ Tagging }),
    }),
  ),
);

type XmlDocument = Schema.Codec<unknown, string>;

/**
 * The makeTaggingClient function gives the caller a getBucketTagging method
 * that sends requests through its signed transport. The supplied XML codec
 * keeps element text as strings, so identifiers retain their spelling when
 * the method decodes the response.
 */
export const makeTaggingClient = (
  transport: HttpClient.HttpClient,
  xml: XmlDocument,
) => {
  // The getBucketTagging HTTP declaration takes the path label and the fixed
  // tagging query key from the Smithy http trait. ExpectedBucketOwner binds
  // to a header when supplied. Effect's HttpApiSchema.asText lets the XML
  // codec read the response selected by the modeled HTTP status.
  const getBucketTagging = HttpApiEndpoint.get("getBucketTagging", "/:Bucket", {
    params: input.mapFields(Struct.pick(["Bucket"])),
    query: { tagging: Schema.Literal("") },
    headers: input
      .mapFields(Struct.pick(["ExpectedBucketOwner"]))
      .pipe(
        Schema.encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    success: xml.pipe(
      Schema.decodeTo(response),
      HttpApiSchema.asText({ contentType: "application/xml" }),
      HttpApiSchema.status(200),
    ),
  });
  const api = HttpApi.make("bucketTags").add(
    HttpApiGroup.make("buckets", { topLevel: true }).add(getBucketTagging),
  );

  return HttpApiClient.makeWith(api, { httpClient: transport }).pipe(
    Effect.map((client) => ({
      getBucketTagging: (request: typeof input.Type) =>
        client.getBucketTagging({
          params: request,
          headers: request,
          query: { tagging: "" },
        }),
    })),
  );
};

// Application code.

/**
 * The readReportTags function lets the inventory application read the tags
 * for reports. Running the effect sends GET /reports?tagging; the
 * application's request leaves x-amz-expected-bucket-owner absent.
 */
export const readReportTags = (
  transport: HttpClient.HttpClient,
  xml: XmlDocument,
) =>
  makeTaggingClient(transport, xml).pipe(
    Effect.flatMap(({ getBucketTagging }) =>
      getBucketTagging({ Bucket: "reports" }),
    ),
  );
