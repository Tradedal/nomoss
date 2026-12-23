/**
 * A report publisher asks for inventory-reports in eu-west-1. It can continue
 * when it already owns the bucket. It needs a different name when the bucket
 * is unavailable. Both replies have HTTP status 409.
 */
import { Effect, Schema, SchemaGetter } from "effect";
import type { HttpClient } from "effect/http";
import {
  HttpApi,
  HttpApiClient,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api";

// Proposed generator output for creating a general purpose bucket in eu-west-1.

const bucketConfiguration = Schema.Struct({
  LocationConstraint: Schema.Literal("eu-west-1"),
});

const namespace = "http://s3.amazonaws.com/doc/2006-03-01/";

// The configurationDocument schema uses the httpPayload member's xmlName
// for the root and the service's xmlNamespace for its xmlns attribute.
// See CreateBucketRequest in refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
// and "XML shape serialization" in refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst.
const configurationDocument = Schema.Struct({
  CreateBucketConfiguration: Schema.Struct({
    "@_xmlns": Schema.Literal(namespace),
    ...bucketConfiguration.fields,
  }),
});

const bucketHeaders = Schema.Struct({
  Location: Schema.optionalKey(Schema.String),
  BucketArn: Schema.optionalKey(Schema.String),
}).pipe(
  Schema.encodeKeys({ Location: "location", BucketArn: "x-amz-bucket-arn" }),
);

// The conflict schema lets the caller distinguish the two modeled errors
// on HTTP 409. CreateBucket names both error shapes, and each declares
// httpError 409. REST XML noErrorWrapping places Code under the Error root.
// See refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst
// ("Error response serialization") and refs/effect/packages/effect/src/Schema.ts (encodeKeys).
const conflict = Schema.Union([
  Schema.TaggedStruct("BucketAlreadyOwnedByYou", {
    Message: Schema.optionalKey(Schema.String),
  }).pipe(Schema.encodeKeys({ _tag: "Code" })),
  Schema.TaggedStruct("BucketAlreadyExists", {
    Message: Schema.optionalKey(Schema.String),
  }).pipe(Schema.encodeKeys({ _tag: "Code" })),
]);
const conflictDocument = Schema.Struct({ Error: conflict });

type XmlDocument = Schema.Codec<unknown, string>;

/**
 * The makeBucketClient function takes the application's signed HTTP client
 * and REST XML codec. The codec represents attributes with an @_ prefix
 * and keeps element text as strings. Those settings let the operation
 * supply the namespace and compare the error code from the response.
 * See refs/effect/packages/effect/src/http-api/HttpApiClient.ts (makeWith).
 */
const makeBucketClient = (
  transport: HttpClient.HttpClient,
  xml: XmlDocument,
) => {
  const payload = xml.pipe(
    Schema.decodeTo(configurationDocument),
    Schema.decodeTo(bucketConfiguration, {
      decode: SchemaGetter.transform(({ CreateBucketConfiguration }) => ({
        LocationConstraint: CreateBucketConfiguration.LocationConstraint,
      })),
      encode: SchemaGetter.transform(
        (configuration): typeof configurationDocument.Type => ({
          CreateBucketConfiguration: { "@_xmlns": namespace, ...configuration },
        }),
      ),
    }),
    HttpApiSchema.asText({ contentType: "application/xml" }),
  );

  // The error schema decodes one XML document for HTTP 409 and exposes its
  // modeled choices on the Effect failure channel. An unfamiliar Code fails
  // schema validation. See refs/effect/packages/effect/src/http-api/HttpApiSchema.ts
  // (asText, status) and refs/effect/packages/effect/src/http-api/HttpApiClient.ts
  // (makeWith).
  const error = xml.pipe(
    Schema.decodeTo(conflictDocument),
    Schema.decodeTo(Schema.toType(conflict), {
      decode: SchemaGetter.transform((document) => document.Error),
      encode: SchemaGetter.transform((failure) => ({ Error: failure })),
    }),
    HttpApiSchema.asText({ contentType: "application/xml" }),
    HttpApiSchema.status(409),
  );

  // The createBucket declaration takes PUT /{Bucket} and HTTP 200 from the
  // CreateBucket http trait. The Smithy prelude defines http and httpLabel
  // in refs/smithy/smithy-model/src/main/resources/software/amazon/smithy/model/loader/prelude.smithy.
  // CreateBucketOutput declares the two optional response headers.
  const createBucket = HttpApiEndpoint.put("createBucket", "/:Bucket", {
    params: { Bucket: Schema.String },
    payload,
    success: HttpApiSchema.WithHeaders(HttpApiSchema.Empty(200), bucketHeaders),
    error,
  });
  const api = HttpApi.make("reports").add(
    HttpApiGroup.make("buckets", { topLevel: true }).add(createBucket),
  );

  return HttpApiClient.makeWith(api, { httpClient: transport }).pipe(
    Effect.map((client) => ({
      createBucket: (input: {
        readonly Bucket: string;
        readonly CreateBucketConfiguration: typeof bucketConfiguration.Type;
      }) =>
        client
          .createBucket({
            params: { Bucket: input.Bucket },
            payload: input.CreateBucketConfiguration,
          })
          .pipe(Effect.map(({ headers }) => headers)),
    })),
  );
};

// Application code. For a local run, supply an HttpClient that serves the
// example replies below. Supply a codec that reads with XMLParser
// (parseTagValue: false) and writes with XMLBuilder (ignoreAttributes: false).

/**
 * The prepareReportBucket function gives the publisher a location when AWS
 * returns one for a new bucket. On a conflict, the publisher can proceed
 * when it owns the bucket and can ask for another name when it is unavailable.
 * Other failures reach the caller. See refs/effect/packages/effect/src/Effect.ts
 * (catchTags).
 */
export const prepareReportBucket = (
  transport: HttpClient.HttpClient,
  xml: XmlDocument,
) =>
  makeBucketClient(transport, xml).pipe(
    Effect.flatMap((client) =>
      client.createBucket({
        Bucket: "inventory-reports",
        CreateBucketConfiguration: { LocationConstraint: "eu-west-1" },
      }),
    ),
    Effect.map(({ Location }) => ({ _tag: "Created" as const, Location })),
    Effect.catchTags({
      BucketAlreadyOwnedByYou: () =>
        Effect.succeed({ _tag: "AlreadyOwned" } as const),
      BucketAlreadyExists: () =>
        Effect.succeed({ _tag: "ChooseAnotherName" } as const),
    }),
  );

// HTTP 409 with <Error><Code>BucketAlreadyOwnedByYou</Code></Error>
// parses to { Error: { Code: "BucketAlreadyOwnedByYou" } }. The SDK fails
// with { _tag: "BucketAlreadyOwnedByYou" }; the publisher gets AlreadyOwned.
// With BucketAlreadyExists in the same XML field, it gets ChooseAnotherName.
