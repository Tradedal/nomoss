import {
  Array as Arr,
  Context,
  Effect,
  Match,
  Option,
  Predicate,
  pipe,
  Record,
  Schema,
  SchemaGetter,
  SchemaIssue,
  SchemaParser,
  SchemaTransformation,
  String as Str,
  Struct,
} from "effect";
import { HttpClientRequest } from "effect/http";
import { HttpApiEndpoint, HttpApiSchema } from "effect/http-api";
import {
  type AwsHttpRequestFields,
  type AwsOperation,
  AwsRequestError,
} from "./awsClientModel.js";
import { encodeUri } from "./awsRequestSigner.js";

type HttpQuery = Readonly<Record<string, unknown>>;

/**
 * An operation's HTTP version applies only while the live client executes
 * that call. Other calls keep their usual transport.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-json-1_1-protocol.rst (eventStreamHttp)
 */
export const AwsHttpVersion = Context.Reference<Option.Option<"h2">>(
  "@nomoss/aws/http-version",
  { defaultValue: Option.none },
);

/**
 * Malformed UTF-8 fails before the JSON or XML decoder reads an event body.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Events)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeTo)
 */
export const AwsEventPayloadText = Schema.Uint8Array.pipe(
  Schema.decodeTo(Schema.String, {
    decode: SchemaGetter.transformEffect((bytes, options) =>
      Effect.try({
        try: () => new TextDecoder("utf-8", { fatal: true }).decode(bytes),
        catch: () =>
          new SchemaIssue.InvalidValue(
            { message: "Invalid UTF-8 in an AWS event payload" },
            bytes,
            options,
          ),
      }),
    ),
    encode: SchemaGetter.forbiddenEncoding,
  }),
);

const decodeNamedQuery = SchemaParser.decodeUnknownEffect(
  Schema.declare(Predicate.isReadonlyObject, {
    expected: "a record of query parameters",
  }),
);

/**
 * The awsHttpQueryParams codec lets a client send additional query
 * parameters using the operation's modeled map. An `extensions` entry in
 * API Gateway GetExport becomes a query parameter. A named parameter takes
 * precedence when its HTTP name matches a map key.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpQueryParams serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (query encoding)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeTo and toCodecStringTree)
 * @see ../../../../refs/effect/packages/effect/src/SchemaParser.ts (encodeUnknownEffect and decodeUnknownEffect return issues for schema transformations)
 * @see ../../../../refs/effect/packages/effect/src/Predicate.ts (isReadonlyObject)
 */
export const awsHttpQueryParams = <const Member extends string>(
  map: Schema.Encoder<Readonly<Partial<Record<Member, HttpQuery | null>>>>,
  member: Member,
  named: Schema.Encoder<HttpQuery> = Schema.Struct({}),
) => {
  const query = Schema.Record(Schema.String, Schema.Unknown);
  const encodeMap = SchemaParser.encodeUnknownEffect(map);
  const encodeNamed = SchemaParser.encodeUnknownEffect(
    Schema.toCodecStringTree(named),
  );

  return query.pipe(
    Schema.encodeTo(query, {
      decode: SchemaGetter.forbiddenEncoding,
      encode: SchemaGetter.transformEffect((input, options) =>
        Effect.gen(function* () {
          const { mapped, explicit } = yield* Effect.all({
            mapped: encodeMap(input, options),
            explicit: encodeNamed(input, options),
          });
          const namedParams = yield* decodeNamedQuery(explicit, options);

          return Struct.assign(mapped[member] ?? {}, namedParams);
        }),
      ),
    }),
  );
};

/**
 * The awsHttpBlobRequest codec sends the caller's bytes as the entire body,
 * so SigV4 signs those same bytes. Omitting an optional blob sends an empty
 * body.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asUint8Array)
 */
export const awsHttpBlobRequest = <Input extends Schema.Encoder<unknown>>(
  input: Input,
  select: (value: Input["Type"]) => Uint8Array | undefined,
  contentType = "application/octet-stream",
) =>
  Schema.toType(input).pipe(
    Schema.encodeTo(Schema.Uint8Array, {
      encode: SchemaGetter.transform(
        (value) => select(value) ?? new Uint8Array(),
      ),
      decode: SchemaGetter.forbiddenEncoding,
    }),
    HttpApiSchema.asUint8Array({ contentType }),
  );

/**
 * The awsHttpBlobBody codec gives a buffered HTTP response its modeled
 * member name. It keeps bytes intact even when AWS labels them as JSON.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asUint8Array)
 */
export const awsHttpBlobBody = <const Member extends string>(
  member: Member,
  contentType = "application/octet-stream",
) =>
  Schema.Uint8Array.pipe(
    Schema.decodeTo(
      Schema.Record(
        Schema.Literal(member),
        Schema.optionalKey(Schema.Uint8Array),
      ),
      SchemaTransformation.transform({
        decode: (bytes): Readonly<Partial<Record<Member, Uint8Array>>> =>
          Record.singleton(member, bytes),
        encode: (value) => value[member] ?? new Uint8Array(),
      }),
    ),
    HttpApiSchema.asUint8Array({ contentType }),
  );

/**
 * Run the encodeGreedyLabel function before the transport adds the service
 * URL and signs the request. AWS expects the slash in a greedy label such as
 * "reports/nov.csv" to remain a path separator. Dot segments fail because URL
 * normalization could direct the request to a different object.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpLabel serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (compilePath encodes each label as one component)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (StringFromUriComponent decodes that component before its slashes are restored)
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (setUrl preserves the rest of the request when given a string)
 */
export const encodeGreedyLabel = Effect.fn("awsHttpContract.encodeGreedyLabel")(
  (request: HttpClientRequest.HttpClientRequest, index: number) => {
    // Smithy's UriPattern.parse omits the empty segment before the first slash.
    // See ../../../../refs/smithy/smithy-model/src/main/java/software/amazon/smithy/model/pattern/UriPattern.java.
    const [prefix, fromLabel] = Arr.splitAt(
      Str.split(request.url, "/"),
      index + 1,
    );

    return Option.liftPredicate(fromLabel, Arr.isArrayNonEmpty).pipe(
      Option.filter(() => Arr.isArrayNonEmpty(prefix)),
      Option.map(Arr.unprepend),
      Effect.fromOption(
        () =>
          new AwsRequestError({ message: "Missing encoded AWS greedy label" }),
      ),
      Effect.flatMap(([encoded, suffix]) =>
        Schema.decodeEffect(Schema.StringFromUriComponent)(encoded).pipe(
          Effect.mapError(
            () =>
              new AwsRequestError({
                message: "Invalid encoded AWS greedy label",
              }),
          ),
          Effect.map(Str.split("/")),
          Effect.filterOrFail(
            Arr.every((part) => part !== "." && part !== ".."),
            () =>
              new AwsRequestError({
                message: "AWS greedy labels cannot contain a dot segment",
              }),
          ),
          Effect.map((parts) => {
            const path = pipe(
              prefix,
              Arr.appendAll(Arr.map(parts, encodeUri)),
              Arr.appendAll(suffix),
              Arr.join("/"),
            );

            return HttpClientRequest.setUrl(request, path);
          }),
        ),
      ),
    );
  },
);

/**
 * The awsHttpEndpoint function lets a generated client decode the response
 * with the operation's output codec for each modeled REST success status.
 * RPC operations keep the codec's status. Supply a stream payload schema
 * when the modeled upload member contains a stream. The ordinary payload
 * codec handles buffered uploads.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (the http trait declares the success code)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiEndpoint.ts (make accepts a schema or a list of success schemas)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (status assigns a success code to an existing codec)
 */
export const awsHttpEndpoint = <
  Name extends string,
  Success extends Schema.Top,
>(
  name: Name,
  operation: Omit<AwsOperation, "output"> & { readonly output: Success },
  { params, headers, query, payload }: AwsHttpRequestFields,
  streamPayload?: HttpApiSchema.StreamUint8Array,
) => {
  const { method, path, output, rest, restXml } = operation;
  const success = Option.fromUndefinedOr(rest).pipe(
    Option.orElse(() => Option.fromUndefinedOr(restXml)),
    Option.match({
      onNone: () => output,
      onSome: ({ status, ...binding }) =>
        Arr.map(
          Match.value(binding).pipe(
            Match.when({ responseCode: Match.string }, () =>
              Arr.range(200, 299),
            ),
            Match.orElse(() => Arr.ensure(status)),
          ),
          (code) => output.pipe(HttpApiSchema.status(code)),
        ),
    }),
  );
  const requestPayload = Option.getOrElse(
    Option.fromUndefinedOr(streamPayload),
    () => payload,
  );

  return HttpApiEndpoint.make(method)(name, path, {
    params,
    headers,
    query,
    payload: requestPayload,
    success,
  });
};
