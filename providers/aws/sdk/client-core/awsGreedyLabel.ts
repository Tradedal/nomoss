import {
  appendAll,
  every,
  isArrayNonEmpty,
  join,
  map as mapArray,
  splitAt,
  unprepend,
} from "effect/Array";
import {
  filterOrFail,
  flatMap,
  fn,
  fromOption,
  map as mapEffect,
  mapError,
} from "effect/Effect";
import { pipe } from "effect/Function";
import { type HttpClientRequest, setUrl } from "effect/http/HttpClientRequest";
import {
  filter as filterOption,
  liftPredicate,
  map as mapOption,
} from "effect/Option";
import { decodeEffect, StringFromUriComponent } from "effect/Schema";
import { split } from "effect/String";
import { AwsRequestError } from "./awsClientModel.js";
import { encodeUri } from "./awsUriEncoding.js";

/**
 * Run the encodeGreedyLabel function before the transport adds the service
 * URL and signs the request. AWS expects the slash in a greedy label such as
 * "reports/nov.csv" to remain a path separator. Dot segments fail because URL
 * normalization could direct the request to a different object.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpLabel serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (StringFromUriComponent decodes that component before its slashes are restored)
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (setUrl preserves the rest of the request when given a string)
 */
export const encodeGreedyLabel = fn("awsHttpContract.encodeGreedyLabel")(
  (request: HttpClientRequest, index: number) => {
    // Smithy's UriPattern.parse omits the empty segment before the first slash.
    // See ../../../../refs/smithy/smithy-model/src/main/java/software/amazon/smithy/model/pattern/UriPattern.java.
    const [prefix, fromLabel] = splitAt(split(request.url, "/"), index + 1);

    return liftPredicate(fromLabel, isArrayNonEmpty).pipe(
      filterOption(() => isArrayNonEmpty(prefix)),
      mapOption(unprepend),
      fromOption(
        () =>
          new AwsRequestError({ message: "Missing encoded AWS greedy label" }),
      ),
      flatMap(([encoded, suffix]) =>
        decodeEffect(StringFromUriComponent)(encoded).pipe(
          mapError(
            () =>
              new AwsRequestError({
                message: "Invalid encoded AWS greedy label",
              }),
          ),
          mapEffect(split("/")),
          filterOrFail(
            every((part) => part !== "." && part !== ".."),
            () =>
              new AwsRequestError({
                message: "AWS greedy labels cannot contain a dot segment",
              }),
          ),
          mapEffect((parts) => {
            const path = pipe(
              prefix,
              appendAll(mapArray(parts, encodeUri)),
              appendAll(suffix),
              join("/"),
            );

            return setUrl(request, path);
          }),
        ),
      ),
    );
  },
);
