import {
  append,
  empty,
  flatMap as flatMapArray,
  isArray,
  join,
  match as matchArray,
} from "effect/Array";
import { flatMap, map, promise } from "effect/Effect";
import {
  exhaustive,
  string as matchString,
  value as matchValue,
  orElse,
  when,
} from "effect/Match";
import { isObject } from "effect/Predicate";
import { fromEntries, toEntries } from "effect/Record";
import {
  type Codec,
  type Decoder,
  decodeTo,
  encodeTo,
  encodeUnknownEffect,
  Record as RecordSchema,
  String as StringSchema,
  type StringTree,
  type TreeRecord,
  toCodecStringTree,
  Unknown as UnknownSchema,
} from "effect/Schema";
import { isVoid } from "effect/SchemaAST";
import { forbidden, forbiddenEncoding, transform } from "effect/SchemaGetter";
import { startsWith, substring } from "effect/String";
import { make as tuple } from "effect/Tuple";
import type { AwsHttpOperation } from "./awsClientModel.js";
import { bindAwsClient } from "./awsClientService.js";
import {
  AwsXmlDocument,
  awsXmlElement,
  readEc2QueryErrorDocument,
  readWrappedRestXmlErrorDocument,
  xmlStructure,
} from "./awsXmlDocument.js";

/**
 * The awsQueryRequestRuntime effect loads the form request encoder for
 * operations that use AWS Query or EC2 Query.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise)
 */
const awsQueryRequestRuntime = /* @__PURE__ */ promise(
  // biome-ignore lint/plugin/prevent-dynamic-imports: Only AWS Query calls need the form request codec.
  () => import("./awsQueryRequest.js"),
);

/**
 * The awsQueryOperationClient effect binds a named Query call to the transport
 * supplied by the application. Binding an individual call loads only the
 * request implementation needed for that call.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise and flatMap)
 */
export const awsQueryOperationClient = /* @__PURE__ */ flatMap(
  bindAwsClient,
  (client) =>
    awsQueryRequestRuntime.pipe(
      map(({ makeAwsQueryOperationClient }) =>
        makeAwsQueryOperationClient(client),
      ),
    ),
);

/**
 * The awsQueryClient effect binds a full Query client to the application's
 * transport. Its page streams retain the caller's filters while following
 * continuation tokens from the service.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/behavior-traits.rst (paginated)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (promise and flatMap)
 */
export const awsQueryClient = /* @__PURE__ */ flatMap(bindAwsClient, (client) =>
  // biome-ignore lint/plugin/prevent-dynamic-imports: Only full Query clients load the paginator.
  promise(() => import("./awsQueryPagination.js")).pipe(
    map(({ makeAwsQueryClient }) => makeAwsQueryClient(client)),
  ),
);

type FormField = readonly [string, string];
export type QueryProtocol = "awsQuery" | "ec2Query";

const fieldSegment = (name: string) =>
  matchValue(name).pipe(
    when(startsWith("@_"), substring(2)),
    orElse((name) => name),
  );

const isFormRecord = (
  tree: StringTree,
): tree is TreeRecord<string | undefined> => isObject(tree);

/**
 * The formFields helper gives each collection entry its position in
 * the form, starting at one. EC2 omits empty lists. AWS Query uses an
 * empty form value, which distinguishes an empty list from an omitted
 * input member.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Lists)
 * @see ../../../../refs/smithy/smithy-aws-protocol-tests/model/ec2Query/input-lists.smithy (Ec2EmptyQueryLists)
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Collections)
 */
const formFields = (
  protocol: QueryProtocol,
  tree: StringTree,
  path: ReadonlyArray<string> = [],
): ReadonlyArray<FormField> =>
  matchValue(tree).pipe(
    when(matchString, (text) => [tuple(join(path, "."), text)]),
    when(isArray<StringTree>, (rows) =>
      matchArray(rows, {
        onEmpty: () =>
          matchValue(protocol).pipe(
            when("ec2Query", () => empty<FormField>()),
            orElse(() => [tuple(join(path, "."), "")]),
          ),
        onNonEmpty: (rows) =>
          flatMapArray(rows, (row, index) =>
            formFields(protocol, row, append(path, String(index + 1))),
          ),
      }),
    ),
    when(isFormRecord, (fields) =>
      flatMapArray(toEntries(fields), ([name, value]) => {
        const segment = matchValue(protocol).pipe(
          when("awsQuery", () => fieldSegment(name)),
          orElse(() => name),
        );

        return formFields(protocol, value, append(path, segment));
      }),
    ),
    orElse(() => empty<FormField>()),
  );

/**
 * The form helper supplies the AWS action and service version even
 * for requests with no input members. Without them, AWS cannot select
 * the operation and version from the shared POST path.
 *
 * Bound operations already have the HTTP encoder. A caller using the
 * descriptor directly acquires that same encoder through the Query runtime.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-serialization.rst.template (Request serialization)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toCodecStringTree)
 */
const form = <S extends Codec<unknown, unknown>>(
  input: S,
  action: string,
  version: string,
  protocol: QueryProtocol,
) => {
  const fields = toCodecStringTree(input).pipe(
    encodeTo(RecordSchema(StringSchema, StringSchema), {
      encode: transform((value) =>
        fromEntries([
          tuple("Action", action),
          tuple("Version", version),
          ...formFields(protocol, value),
        ]),
      ),
      decode: forbidden(() => "Query request encoder only"),
    }),
  );

  const encode = encodeUnknownEffect(fields);

  return (
    value: unknown,
    requestEncoder = awsQueryRequestRuntime.pipe(
      map(({ makeQueryHttpRequest }) => makeQueryHttpRequest),
    ),
  ) =>
    encode(value).pipe(
      flatMap((entries) =>
        requestEncoder.pipe(
          map((constructRequest) => constructRequest(protocol, entries)),
        ),
      ),
    );
};

/**
 * The response helper reads modeled XML fields directly from the EC2
 * response element. AWS Query requires a nested result element for a
 * modeled output, even when that structure has no members. An operation
 * with a void output needs only the response element.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Response serialization)
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Response serialization)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeTo)
 */
const response = <S extends Decoder<unknown>>(
  output: S,
  name: string,
  protocol: QueryProtocol,
) => {
  const body = matchValue(isVoid(output.ast)).pipe(
    when(true, () =>
      UnknownSchema.pipe(
        decodeTo(UnknownSchema, {
          decode: transform(() => undefined),
          encode: forbiddenEncoding,
        }),
      ),
    ),
    when(false, () =>
      matchValue(protocol).pipe(
        when("ec2Query", () => UnknownSchema),
        orElse(() =>
          awsXmlElement(`${name}Result`, xmlStructure, UnknownSchema),
        ),
      ),
    ),
    exhaustive,
  );

  const envelope = awsXmlElement(`${name}Response`, body, UnknownSchema);

  return AwsXmlDocument.pipe(
    decodeTo(envelope),
    decodeTo(toCodecStringTree(output)),
  );
};

/**
 * The operation method lets generated clients prepare calls against
 * a specific service version. EC2 clients pass ec2Query explicitly
 * so the call uses EC2's form and XML rules. Existing clients that
 * pass only a version use AWS Query.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Identification for claiming and Response serialization)
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Lists and Response serialization)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toCodecStringTree)
 */
export const awsQueryOperation = (
  version: string,
  protocol: QueryProtocol = "awsQuery",
) => {
  const readErrorDocument = matchValue(protocol).pipe(
    when("ec2Query", () => readEc2QueryErrorDocument),
    orElse(() => readWrappedRestXmlErrorDocument),
  );

  return <
    Input extends Codec<unknown, unknown>,
    Output extends Decoder<unknown>,
  >(
    contract: Omit<
      AwsHttpOperation,
      "method" | "path" | "requestFields" | "readErrorDocument"
    > & {
      readonly input: Input;
      readonly output: Output;
    },
  ) => ({
    ...contract,
    method: "POST" as const,
    path: "/" as const,
    makeRequest: form(contract.input, contract.name, version, protocol),
    output: response(contract.output, contract.name, protocol),
    readErrorDocument,
  });
};
