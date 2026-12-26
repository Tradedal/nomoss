import { contains, ensure, join } from "effect/Array";
import {
  all,
  filterOrFail,
  flatMap,
  fnUntraced,
  forEach,
  fromOption,
  map,
  mapError,
  succeed,
  undefined as succeedUndefined,
  try as tryEffect,
} from "effect/Effect";
import {
  empty as emptyBody,
  urlParams as formBody,
  json,
  stream as streamBody,
  text,
  uint8Array,
} from "effect/http/HttpBody";
import { DecodeError, HttpClientError } from "effect/http/HttpClientError";
import {
  appendUrlParams,
  type HttpClientRequest,
  make,
  setBody,
  setHeaders,
} from "effect/http/HttpClientRequest";
import type { HttpClientResponse } from "effect/http/HttpClientResponse";
import { hasBody } from "effect/http/HttpMethod";
import { toRecord } from "effect/http/UrlParams";
import {
  getEncodeToWithHeadersParts,
  getResponseEncodingSchema,
  isNoContent,
  type StreamUint8Array,
} from "effect/http-api/HttpApiSchema";
import { exhaustive, orElse, tagsExhaustive, value, when } from "effect/Match";
import {
  fromUndefinedOr,
  liftPredicate,
  map as mapOption,
  match,
} from "effect/Option";
import { isObject } from "effect/Predicate";
import { isEmptyRecord } from "effect/Record";
import {
  Array as ArraySchema,
  Uint8Array as BytesSchema,
  type Decoder,
  decodeUnknownEffect,
  type Encoder,
  encodeUnknownEffect,
  fromJsonString,
  Record as RecordSchema,
  String as StringSchema,
  toCodecJson,
  toCodecStringTree,
  Undefined,
  Union,
  Unknown,
} from "effect/Schema";
import { isNull, toEncoded } from "effect/SchemaAST";
import {
  type AwsHttpRequestFields,
  type AwsOperation,
  AwsRequestError,
} from "./awsClientModel.js";

const HttpFields = RecordSchema(
  StringSchema,
  Union([StringSchema, ArraySchema(StringSchema), Undefined]),
);
const decodeFields = decodeUnknownEffect(HttpFields);

const encodeProperties = (schema: Encoder<unknown> | undefined) =>
  fromUndefinedOr(schema).pipe(
    mapOption((field) => encodeUnknownEffect(toCodecStringTree(field))),
    match({
      onNone: () => (_: unknown) => succeed({}),
      onSome: (encode) => (input: unknown) =>
        encode(input).pipe(flatMap(decodeFields)),
    }),
  );

/**
 * Smithy supplies each URI label as a whole path segment. Encode it before
 * the transport expands a greedy label and signs the request. A dot segment
 * would be resolved by the URL parser and change the request.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpLabel)
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (make)
 */
const compilePath = (path: string) => {
  const segments = path.split("/");

  return (labels: typeof HttpFields.Type) =>
    forEach(segments, (segment) =>
      value(segment.startsWith(":")).pipe(
        when(true, () => {
          const name = segment.substring(1);
          const invalid = () =>
            new AwsRequestError({ message: `Invalid AWS path label: ${name}` });

          return liftPredicate(
            labels[name],
            (label): label is string =>
              typeof label === "string" && label !== "." && label !== "..",
          ).pipe(
            fromOption(invalid),
            flatMap((label) =>
              tryEffect({
                try: () => encodeURIComponent(label),
                catch: invalid,
              }),
            ),
          );
        }),
        orElse(() => succeed(segment)),
      ),
    ).pipe(map((encoded) => join(encoded, "/")));
};

const responseDocument = decodeUnknownEffect(fromJsonString(Unknown));

const readBody = (
  encoding: ReturnType<typeof getResponseEncodingSchema>,
  response: HttpClientResponse,
) =>
  value(encoding).pipe(
    tagsExhaustive({
      Text: () => response.text,
      Uint8Array: () =>
        map(response.arrayBuffer, (body) => new Uint8Array(body)),
      FormUrlEncoded: () => map(response.urlParamsBody, toRecord),
      Json: () =>
        flatMap(response.text, (text) =>
          value(text).pipe(
            when("", () => succeedUndefined),
            orElse(responseDocument),
          ),
        ),
    }),
  );

export const compileAwsResponse = <Output>(
  output: Decoder<Output>,
  textResponse = false,
) => {
  const encoding = getResponseEncodingSchema(output);
  const paired =
    textResponse || getEncodeToWithHeadersParts(output) !== undefined;
  const read = value(textResponse).pipe(
    when(true, () => (response: HttpClientResponse) => response.text),
    orElse(
      () => (response: HttpClientResponse) => readBody(encoding, response),
    ),
  );
  const codec: Decoder<Output> = value(
    encoding._tag === "Json" && !paired,
  ).pipe(
    when(true, () => toCodecJson(output)),
    orElse(() => output),
  );
  const decode = decodeUnknownEffect(codec);
  const encodesNull = encoding._tag === "Json" && isNull(toEncoded(codec.ast));
  const emptyStructure = encodesNull && isNoContent(output.ast);

  return (response: HttpClientResponse) =>
    read(response).pipe(
      map((body) =>
        value({ paired, body, encodesNull }).pipe(
          when({ paired: true }, () => ({ body, headers: response.headers })),
          when(
            () => emptyStructure && isObject(body) && isEmptyRecord(body),
            () => null,
          ),
          when(
            (input) => input.body === undefined && input.encodesNull,
            () => null,
          ),
          orElse(() => body),
        ),
      ),
      flatMap(decode),
    );
};

const compileBody = (payload: NonNullable<AwsHttpRequestFields["payload"]>) => {
  const encoding = getResponseEncodingSchema(payload);
  const codec: Encoder<unknown> = value(encoding._tag).pipe(
    when("Json", () => toCodecJson(payload)),
    orElse(() => payload),
  );
  const encode = encodeUnknownEffect(codec);
  const invalid = () =>
    new AwsRequestError({ message: "Invalid encoded AWS request body" });
  const encodeJson = (body: unknown, contentType: string) =>
    json(body, contentType).pipe(mapError(invalid));
  // A JSON document always produces at least one character. Empty JSON text
  // denotes an omitted payload here, so the request has no body.
  // See refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)
  // and refs/effect/packages/effect/src/http/HttpBody.ts (empty).
  const encodeText = (body: unknown, contentType: string) =>
    decodeUnknownEffect(StringSchema)(body).pipe(
      map((body) =>
        value({ body, contentType }).pipe(
          when({ body: "", contentType: "application/json" }, () => emptyBody),
          orElse(() => text(body, contentType)),
        ),
      ),
      mapError(invalid),
    );

  return (request: HttpClientRequest, input: unknown) =>
    encode(input).pipe(
      flatMap((body) => {
        const encoded: ReturnType<typeof encodeText> = value(encoding).pipe(
          tagsExhaustive({
            Text: ({ contentType }) => encodeText(body, contentType),
            Uint8Array: ({ contentType }) =>
              decodeUnknownEffect(BytesSchema)(body).pipe(
                map((body) => uint8Array(body, contentType)),
                mapError(invalid),
              ),
            FormUrlEncoded: ({ contentType }) =>
              decodeFields(body).pipe(
                map((body) => formBody(body, contentType)),
                mapError(invalid),
              ),
            Json: ({ contentType }) => encodeJson(body, contentType),
          }),
        );

        return encoded;
      }),
      map((body) => setBody(request, body)),
    );
};

const compilePayload = (
  method: AwsOperation["method"],
  payload: AwsHttpRequestFields["payload"],
  stream: StreamUint8Array | undefined,
) =>
  fromUndefinedOr(stream).pipe(
    match({
      onSome: (stream) => {
        const decode = decodeUnknownEffect(stream);

        return (request: HttpClientRequest, input: unknown) =>
          decode(input).pipe(
            map((body) =>
              setBody(request, streamBody(body, stream.contentType)),
            ),
          );
      },
      onNone: () =>
        fromUndefinedOr(payload).pipe(
          match({
            onNone: () => (request: HttpClientRequest, _input: unknown) =>
              succeed(request),
            onSome: (payload) =>
              value(hasBody(method)).pipe(
                when(true, () => compileBody(payload)),
                when(false, () => {
                  const encode = encodeProperties(payload);

                  return (request: HttpClientRequest, input: unknown) =>
                    encode(input).pipe(
                      map((fields) => appendUrlParams(request, fields)),
                    );
                }),
                exhaustive,
              ),
          }),
        ),
    }),
  );

/**
 * The generated codecs encode the modeled components before the AWS transport
 * signs the request. A response code member accepts any successful HTTP
 * status. Other calls require a declared status before decoding the body.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (http and httpResponseCode)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toCodecJson and toCodecStringTree)
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (setHeaders and appendUrlParams)
 */
export const compileAwsHttpApi = (
  operation: AwsOperation,
  { params, headers, query, payload }: AwsHttpRequestFields,
  stream?: StreamUint8Array,
) => {
  const encodeParams = encodeProperties(params);
  const encodePath = compilePath(operation.path);
  const encodeHeaders = encodeProperties(headers);
  const encodeQuery = encodeProperties(query);
  const encodePayload = compilePayload(operation.method, payload, stream);
  const rest = operation.rest ?? operation.restXml;
  const status = ensure(rest?.status ?? 200);

  const encodeRequest = fnUntraced(function* (fields: unknown, body: unknown) {
    const { path, headers, query } = yield* all({
      path: encodeParams(fields).pipe(flatMap(encodePath)),
      headers: encodeHeaders(fields),
      query: encodeQuery(fields),
    });
    const request = make(operation.method)(path);
    const withBody = yield* encodePayload(request, body);

    return withBody.pipe(setHeaders(headers), appendUrlParams(query));
  });

  const acceptResponse = (response: HttpClientResponse) =>
    succeed(response).pipe(
      filterOrFail(
        ({ status: code }) =>
          rest?.responseCode !== undefined || contains(status, code),
        () =>
          new HttpClientError({
            reason: new DecodeError({
              request: response.request,
              response,
              description: "undeclared status code",
            }),
          }),
      ),
    );

  return { encodeRequest, acceptResponse };
};
