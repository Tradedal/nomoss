import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import * as Optic from "effect/Optic";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import * as Str from "effect/String";
import * as Tuple from "effect/Tuple";
import { type AwsOperation, AwsPagination } from "./awsClientModel.js";
import { AwsRequestInput as RequestInput } from "./awsClientService.js";

/**
 * The AwsContinuationToken schema keeps a nonempty token from an already
 * decoded page. Smithy's `paginated` trait allows a string or a map, so a
 * key map can continue a scan and an empty map ends it.
 */
const AwsContinuationToken = /* @__PURE__ */ Schema.Union([
  Schema.NonEmptyString,
  RequestInput.check(Schema.isMinProperties(1)),
]);

/**
 * The selectContinuationToken method prepares a reader for a Smithy
 * `outputToken` path such as `EngineDefaults.Marker`. Effect's
 * `Optic.at` handles an absent member along that path. A missing or
 * empty token means the current page is the last one.
 */
const selectContinuationToken = (path: string) => {
  const token = Arr.reduce<string, Optic.Optional<unknown, unknown>>(
    Str.split(path, "."),
    Optic.id<unknown>(),
    (focus, member) => focus.refine(Schema.is(RequestInput)).at(member),
  ).refine(Schema.is(AwsContinuationToken));

  return (page: unknown) => Result.getSuccess(Optic.getResult(page, token));
};

/**
 * The paginateOperation method keeps the original request filters for
 * every page. Smithy's `paginated` trait allows the caller's starting
 * token on the first request and uses the last reply's token thereafter.
 * Effect's `Stream.paginate` stops when there is no token or the caller
 * stops reading.
 */
export const paginateOperation = /* @__PURE__ */ Effect.fnUntraced(function* <
  I,
  O,
  E,
  R,
>(
  operation: Pick<AwsOperation, "pagination">,
  input: I,
  call: (input: typeof RequestInput.Type) => Effect.Effect<O, E, R>,
) {
  const { inputToken, outputToken } = yield* Schema.decodeUnknownEffect(
    AwsPagination,
  )(operation.pagination);
  const firstRequest = yield* Schema.decodeUnknownEffect(RequestInput)(input);

  const readToken = selectContinuationToken(outputToken);
  const nextRequest = (page: O) =>
    Option.map(readToken(page), (token) =>
      Record.set(firstRequest, inputToken, token),
    );
  const fetchPage = (request: typeof RequestInput.Type) =>
    call(request).pipe(
      Effect.map((page) => Tuple.make([page], nextRequest(page))),
    );

  return Stream.paginate(firstRequest, fetchPage);
}, Stream.unwrap);
