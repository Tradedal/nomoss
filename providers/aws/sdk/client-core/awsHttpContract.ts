import {
  Array as Arr,
  Option,
  pipe,
  Record,
  Schema,
  String as Str,
  Tuple,
} from "effect";
import { HttpApiEndpoint, HttpApiSchema } from "effect/http-api";
import { AwsJsonRpcPayload, type AwsOperation } from "./awsClientModel.js";

/**
 * The pathLabelPattern expression matches "{Name}" in a Smithy path such
 * as "/functions/{Name}/policy" so Effect can receive ":Name". A literal
 * segment such as "/policy" has no label to replace.
 *
 * @see Smithy HTTP protocol bindings, "httpLabel trait"; Effect HttpApiEndpoint.make.
 */
const pathLabelPattern = /\{([^}]+)\}/g;

/**
 * The HttpFields schema accepts the wire values of legacy header and query
 * members after their input codecs have encoded the modeled values.
 */
const HttpFields = Schema.Record(Schema.String, Schema.String);

/**
 * When restMetadata finds no REST declaration, the caller uses the
 * response schema's status and treats the input as a document.
 */
const restMetadata = ({
  rest,
  restXml,
}: Pick<AwsOperation, "rest" | "restXml">) =>
  Option.fromUndefinedOr(rest).pipe(
    Option.orElse(() => Option.fromUndefinedOr(restXml)),
  );

/**
 * A member without a legacy binding remains in the encoded document.
 * This includes RPC inputs, which contain no REST binding declarations.
 */
const legacyBindings = (rest: ReturnType<typeof restMetadata>) =>
  rest.pipe(
    Option.flatMap(({ bindings }) => Option.fromUndefinedOr(bindings)),
    Option.getOrElse(Record.empty),
  );

/**
 * The awsHttpEndpoint function lets a generated operation use Effect's HTTP
 * parameter encoders and status selection. A modeled success status retains
 * the generated output codec, so matching the body alone cannot make an
 * undeclared status count as success.
 *
 * @see Effect HttpApiEndpoint.make and HttpApiSchema.status.
 */
export const awsHttpEndpoint = <
  Name extends string,
  Success extends Schema.Top,
>(
  name: Name,
  operation: Omit<AwsOperation, "output"> & { readonly output: Success },
) => {
  const rest = restMetadata(operation);

  // Generated request codecs already own member selection. Older operation
  // definitions supply only the bindings, so Effect receives their wire names.
  const fields = Option.fromUndefinedOr(operation.requestFields).pipe(
    Option.getOrElse(() => ({
      params: pipe(
        Record.values(legacyBindings(rest)),
        Arr.filter(({ location }) => location === "LABEL"),
        Arr.map(({ name }) => Tuple.make(name, Schema.String)),
        Record.fromEntries,
      ),
      headers: HttpFields,
      query: HttpFields,
      payload: Option.getOrUndefined(
        Option.liftPredicate(
          AwsJsonRpcPayload,
          () => !Option.exists(rest, ({ body }) => body === false),
        ),
      ),
    })),
  );

  const success = Option.match(rest, {
    onNone: () => operation.output,
    onSome: ({ status }) =>
      Arr.map(Arr.ensure(status), (code) =>
        operation.output.pipe(HttpApiSchema.status(code)),
      ),
  });

  return HttpApiEndpoint.make(operation.method)(
    name,
    `/${Str.replace(pathLabelPattern, ":$1")(Str.slice(1)(operation.path))}`,
    {
      params: fields.params,
      headers: fields.headers,
      query: fields.query,
      payload: fields.payload,
      success,
    },
  );
};

/**
 * The awsHttpRequest function supplies Effect's request slots for older
 * operations that lack generated request codecs. It uses the wire names
 * from Smithy's HTTP bindings and leaves unbound members in the document.
 *
 * @see Smithy HTTP protocol bindings, "Message body"; Effect HttpApiClient request encoders.
 */
export const awsHttpRequest = (
  operation: AwsOperation,
  encoded: AwsJsonRpcPayload,
) => {
  const bindings = legacyBindings(restMetadata(operation));

  const boundFields = pipe(
    Record.toEntries(encoded),
    Arr.flatMap(([member, value]) =>
      Record.get(bindings, member).pipe(
        Option.map(({ location, name }) => ({
          location,
          name,
          value: String(value),
        })),
        Option.toArray,
      ),
    ),
    Arr.groupBy(({ location }) => location),
  );

  const fieldsFor = (location: "LABEL" | "HEADER" | "QUERY") =>
    Option.fromUndefinedOr(boundFields[location]).pipe(
      Option.map(Arr.map(({ name, value }) => Tuple.make(name, value))),
      Option.map(Record.fromEntries),
      Option.getOrElse(Record.empty),
    );

  return {
    params: fieldsFor("LABEL"),
    headers: fieldsFor("HEADER"),
    query: fieldsFor("QUERY"),
    payload: Record.filter(encoded, (_, name) => !Record.has(bindings, name)),
  };
};
