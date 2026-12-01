import {
  Array as Arr,
  Effect,
  Option,
  pipe,
  Schema,
  String as Str,
} from "effect";
import { HttpClientRequest } from "effect/http";
import { HttpApiEndpoint, HttpApiSchema } from "effect/http-api";
import {
  type AwsHttpRequestFields,
  type AwsOperation,
  AwsRequestError,
} from "./awsClientModel.js";
import { encodeUri } from "./awsRequestSigner.js";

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
      onSome: ({ status }) =>
        Arr.map(Arr.ensure(status), (code) =>
          output.pipe(HttpApiSchema.status(code)),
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
