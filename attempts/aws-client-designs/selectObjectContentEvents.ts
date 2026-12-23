/**
 * The selectObjectContentEvents walkthrough lets an inventory importer query
 * the sku column in reports/inventory.csv. The same query gives a preview
 * and a full importer control over how long they read the response.
 */
import { Data, Effect, Schema, SchemaGetter, Stream, Struct } from "effect";
import { HttpClient } from "effect/http";
import {
  HttpApi,
  HttpApiClient,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api";

// Proposed generator output for the inventory query.

const path = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.Literal("inventory.csv"),
});
const query = Schema.Struct({
  Expression: Schema.String,
  ExpressionType: Schema.Literal("SQL"),
  InputSerialization: Schema.Struct({
    CSV: Schema.Struct({ FileHeaderInfo: Schema.Literal("USE") }),
  }),
  OutputSerialization: Schema.Struct({ CSV: Schema.Struct({}) }),
});
type SelectInput = typeof path.Type & typeof query.Type;

const namespace = "http://s3.amazonaws.com/doc/2006-03-01/";
const document = Schema.Struct({
  SelectObjectContentRequest: query.pipe(
    Schema.fieldsAssign({ "@_xmlns": Schema.Literal(namespace) }),
  ),
});

/**
 * The EventStreamServiceError class lets callers handle a query failure
 * that S3 sends after the HTTP response opens. The code identifies the
 * service failure, for example InternalError.
 */
export class EventStreamServiceError extends Data.TaggedError(
  "EventStreamServiceError",
)<{ readonly code: string; readonly message: string }> {}

/**
 * The EventStreamFrameError class reports a response message the protocol
 * reader could not decode. Its cause preserves the reader's error so callers
 * can distinguish a damaged message from a query failure.
 */
export class EventStreamFrameError extends Data.TaggedError(
  "EventStreamFrameError",
)<{ readonly cause: unknown }> {}

// The EventMessage type lets a caller interpret each payload using the
// event name from SelectObjectContentEventStream. For example, a Stats
// event carries the original XML bytes so the caller can choose how to
// read its byte counts.
type EventMessage = {
  readonly eventType: string;
  readonly payload: Uint8Array;
};

// The ReadEventMessages function type lets the client pass an HTTP body to a
// protocol reader without collecting it. The reader assembles messages as
// the consumer pulls, exposes each :event-type and its payload bytes, and
// reports error messages with their :error-code and :error-message values.
// See Smithy's Amazon Event Stream specification, "Message Events" and
// "Unmodeled Error Events".
type ReadEventMessages = <E>(
  body: Stream.Stream<Uint8Array, E>,
) => Stream.Stream<
  EventMessage,
  E | EventStreamServiceError | EventStreamFrameError
>;

type ClientDependencies = {
  readonly transport: HttpClient.HttpClient;
  readonly xml: Schema.Codec<unknown, string>;
  readonly readEventMessages: ReadEventMessages;
};

/**
 * The makeSelectionClient function lets the caller run inventory queries
 * with its AWS transport. The caller supplies a transport that resolves
 * the S3 URL and signs the request and a reader that can decode the Amazon
 * Event Stream response.
 */
export const makeSelectionClient = ({
  transport,
  xml,
  readEventMessages,
}: ClientDependencies) => {
  // The payload codec takes the caller's SQL and CSV settings. The XML
  // codec must interpret @_xmlns as the root's xmlns attribute, whose
  // value comes from the service's xmlNamespace trait. HttpApiSchema.asText
  // sends the document as application/xml. See the AWS REST XML specification,
  // "XML shape serialization" and "Content-Type".
  const payload = query.pipe(
    Schema.encodeTo(xml.pipe(Schema.decodeTo(document)), {
      encode: SchemaGetter.transform((settings): typeof document.Type => ({
        SelectObjectContentRequest: Struct.assign(settings, {
          "@_xmlns": namespace,
        } as const),
      })),
      decode: SchemaGetter.forbidden(() => "Request encoder"),
    }),
    HttpApiSchema.asText({ contentType: "application/xml" }),
  );

  // The selectObjectContent HTTP declaration takes POST and the fixed
  // select and select-type parameters from the Smithy http trait. The
  // example uses inventory.csv because Effect's HttpApiClient encodes one
  // path segment per parameter and the modeled Key+ can span segments.
  // See Smithy's "HTTP bindings", particularly "Greedy labels".
  // SelectObjectContentOutput binds its streaming Payload to the HTTP body,
  // which Effect's HttpApiSchema.StreamUint8Array exposes as byte chunks.
  const selectObjectContent = HttpApiEndpoint.post(
    "selectObjectContent",
    "/:Bucket/:Key",
    {
      params: path,
      query: { select: Schema.Literal(""), "select-type": Schema.Literal("2") },
      payload,
      success: HttpApiSchema.StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
    },
  );
  const api = HttpApi.make("inventory").add(
    HttpApiGroup.make("queries", { topLevel: true }).add(selectObjectContent),
  );
  const client = HttpApiClient.makeWith(api, {
    httpClient: HttpClient.withScope(transport),
  });

  return {
    /**
     * The selectObjectContent method opens the HTTP response when the caller
     * runs the stream. Each run sends a fresh request. Stream.unwrap gives
     * that request the stream's scope, and HttpClient.withScope releases
     * the response when the consumer stops. An HTTP or protocol failure
     * terminates the stream with that failure.
     */
    selectObjectContent: (input: SelectInput) =>
      client.pipe(
        Effect.flatMap((http) =>
          http.selectObjectContent({
            params: Struct.pick(input, ["Bucket", "Key"]),
            query: { select: "", "select-type": "2" },
            payload: Struct.omit(input, ["Bucket", "Key"]),
          }),
        ),
        Stream.unwrap,
        readEventMessages,
      ),
  };
};

// Application code.

// The local transport fixture supplies one complete message per HTTP chunk.
// Smithy TypeScript's EventStreamCodec.decode can read each fixture message.

/**
 * The inventoryEvents function gives the caller the events from the sku
 * query. The query uses FileHeaderInfo USE so SQL can reference sku by its
 * CSV header, as described by the S3 model's CSVInput shape.
 *
 * Use Stream.runHead to read one event and release the response. Use
 * Stream.runForEach with a handler to process events in order. An End event
 * confirms completion, as described by the S3 model's EndEvent shape. The
 * caller decides how to handle a response that closes before End.
 */
export const inventoryEvents = (dependencies: ClientDependencies) =>
  makeSelectionClient(dependencies).selectObjectContent({
    Bucket: "reports",
    Key: "inventory.csv",
    Expression: "SELECT s.sku FROM S3Object s",
    ExpressionType: "SQL",
    InputSerialization: { CSV: { FileHeaderInfo: "USE" } },
    OutputSerialization: { CSV: {} },
  });
