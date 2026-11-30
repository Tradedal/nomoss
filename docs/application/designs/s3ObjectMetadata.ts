/**
 * An exporter writes inventory.csv to the reports bucket. It records which
 * system supplied the figures so a reader can check their origin without
 * downloading the CSV. In the proposed SDK the exporter supplies
 * Metadata: { source: "inventory" } to PutObject. S3 carries that entry in
 * the HTTP header x-amz-meta-source: inventory. A later HeadObject call must
 * return the entry under Metadata, alongside the report's ordinary ContentType.
 *
 * Read the request bindings for PutObject and the response bindings for
 * HeadObject from x-aws-rest-xml. The generator's AwsRestXmlRequest schema
 * validates both records with AwsXmlBindings. For a HEADER binding, use its
 * name as the HTTP name of that member. For a PREFIX_HEADERS binding, look
 * up the target map and use the binding's name as the prefix for its keys.
 * These two operations declare the same bindings for ContentType and Metadata,
 * so the example below uses the same codec in both directions.
 *
 * @see refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutObjectRequest and HeadObjectOutput)
 * @see refs/smithy/smithy-aws-protocol-tests/model/restXml/http-prefix-headers.smithy (HttpPrefixHeadersArePresent and HttpPrefixHeadersAreNotPresent)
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

// Proposed generated code for the fields used by the exporter. Smithy binds
// Bucket and Key to the path and Body to the payload. Derive the path schema
// with mapFields and Struct.pick so the caller's labels retain their codecs.
// See refs/effect/packages/effect/SCHEMA.md (Deriving Structs).
const metadataMap = Schema.Record(Schema.String, Schema.String);
const putInput = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String,
  Body: Schema.Uint8Array,
  ContentType: Schema.optionalKey(Schema.String),
  Metadata: Schema.optionalKey(metadataMap),
});

const params = putInput.mapFields(Struct.pick(["Bucket", "Key"]));
const ordinaryHeaders = putInput.mapFields(Struct.pick(["ContentType"]));

// Metadata has no fixed list of keys. Schema.Record selects HTTP names that
// match the template, then applies the key codec to each match. This lets an
// exporter use "content-type" as a metadata key: x-amz-meta-content-type
// belongs to Metadata while content-type still describes the CSV itself.
// See refs/effect/packages/effect/SCHEMA.md (Key Transformations).
const prefix = "x-amz-meta-";
const metadataKey = Schema.TemplateLiteral([prefix, metadataMap.key]).pipe(
  Schema.decodeTo(
    metadataMap.key,
    SchemaTransformation.transform({
      decode: (name) => name.substring(prefix.length),
      encode: (key) => `${prefix}${key}` as const,
    }),
  ),
);

const headerFields = ordinaryHeaders.pipe(
  Schema.fieldsAssign({
    Metadata: Schema.optionalKey(Schema.Record(metadataKey, metadataMap.value)),
  }),
  Schema.encodeKeys({ ContentType: "content-type" }),
);

// S3 returns ordinary headers and metadata in a single record. The modeled
// Metadata field needs access to that record so its key schema can select the
// matching entries. A HEAD response with no matching names therefore returns
// an empty map. On PUT, the field codec has already prefixed the names before
// they join the ordinary headers. An omitted Metadata field adds no headers.
// See refs/effect/packages/effect/SCHEMA.md (decodeTo and encodeKeys).
const headers = Schema.Record(Schema.String, Schema.String).pipe(
  Schema.decodeTo(
    headerFields,
    SchemaTransformation.transform({
      decode: (wire): typeof headerFields.Encoded =>
        Struct.assign(wire, { Metadata: wire }),
      encode: ({ Metadata, ...ordinary }) =>
        Struct.assign(ordinary, Metadata ?? {}),
    }),
  ),
);

// The PutObject URI supplies x-id=PutObject. Only the payload encoder receives
// the CSV bytes; asUint8Array preserves them in the body. The header codec
// supplies the exporter's explicit content-type after Effect encodes the body.
// See refs/effect/packages/effect/src/http-api/HttpApiClient.ts (makeClient).
const put = HttpApiEndpoint.put("putObject", "/:Bucket/:Key", {
  params,
  headers,
  query: { "x-id": Schema.Literal("PutObject") },
  payload: putInput.fields.Body.pipe(HttpApiSchema.asUint8Array()),
  success: HttpApiSchema.Empty(200),
});

const head = HttpApiEndpoint.head("headObject", "/:Bucket/:Key", {
  params,
  success: HttpApiSchema.WithHeaders(HttpApiSchema.Empty(200), headers),
});

const api = HttpApi.make("S3").add(
  HttpApiGroup.make("S3", { topLevel: true }).add(put, head),
);

// The generated HeadObject method returns the fields S3 supplied on HTTP 200.
// WithHeaders pairs the empty body with decoded headers, so the SDK can return
// those fields directly. Effect handles the HTTP status through the declared
// success schema. See refs/effect/packages/effect/src/http-api/HttpApiSchema.ts
// (WithHeaders, "Adding response headers to a success schema").
const makeS3 = (transport: HttpClient.HttpClient) =>
  Effect.gen(function* () {
    const http = yield* HttpApiClient.makeWith(api, { httpClient: transport });

    const putObject = (input: typeof putInput.Type) =>
      http.putObject({
        params: input,
        headers: input,
        payload: input.Body,
        query: { "x-id": "PutObject" },
      });

    const headObject = (input: typeof params.Type) =>
      http
        .headObject({ params: input })
        .pipe(Effect.map((response) => response.headers));

    return { putObject, headObject };
  });

/**
 * The labelInventoryReport application function uses the exporter's signed
 * S3 transport for both calls. Running putObject writes the CSV bytes with
 * content-type: text/csv and x-amz-meta-source: inventory. Running headObject
 * for the same key retrieves ContentType: "text/csv" and
 * Metadata: { source: "inventory" }. S3's request ID is an ordinary response
 * header and has no entry in the exporter's metadata map.
 */
export const labelInventoryReport = (transport: HttpClient.HttpClient) =>
  Effect.gen(function* () {
    const s3 = yield* makeS3(transport);
    const report = { Bucket: "reports", Key: "inventory.csv" };

    yield* s3.putObject({
      ...report,
      Body: new TextEncoder().encode("sku,count\n"),
      ContentType: "text/csv",
      Metadata: { source: "inventory" },
    });

    return yield* s3.headObject(report);
  });
