import {
  Array as Arr,
  Context,
  Data,
  Effect,
  type JsonSchema,
  Match,
  Option,
  Record,
  Result,
  Schema,
  String as Str,
} from "effect";
import { type AwsOpenApiInvocation, XmlDocumentShape } from "./model.js";

type RestXml = NonNullable<AwsOpenApiInvocation["restXml"]>;

export type XmlPrefixHeaders = readonly [
  member: string,
  binding: RestXml["request"][string],
];

export type XmlValue =
  | { readonly _tag: "Scalar" }
  | { readonly _tag: "List"; readonly name: string; readonly item: XmlValue }
  | { readonly _tag: "Structure"; readonly members: ReadonlyArray<XmlMember> };

export interface XmlMember {
  readonly key: string;
  readonly name: string;
  readonly optional: boolean;
  readonly value: XmlValue;
}

export type XmlRequest =
  | { readonly _tag: "Bindings" }
  | {
      readonly _tag: "Payload";
      readonly member: string;
      readonly contentType: string;
      readonly encoding:
        | { readonly _tag: "Text" }
        | { readonly _tag: "Bytes" }
        | {
            readonly _tag: "Document";
            readonly root: NonNullable<RestXml["requestXmlRoot"]>;
            readonly value: XmlValue;
          };
    };

export type XmlResponse =
  | { readonly _tag: "Empty" }
  | {
      readonly _tag: "Headers";
      readonly names: Readonly<Record<string, string>>;
      readonly prefixHeaders: Option.Option<XmlPrefixHeaders>;
    }
  | { readonly _tag: "Document"; readonly value: XmlValue };

export interface RestXmlOperation {
  readonly bindings: RestXml;
  readonly request: XmlRequest | undefined;
  readonly requestPrefixHeaders: Option.Option<XmlPrefixHeaders>;
  readonly response: XmlResponse;
}

class UnsupportedRestXml extends Data.TaggedError("UnsupportedRestXml")<{
  readonly message: string;
}> {}

/**
 * The AwsRestXmlModelReader service reports unsupported layouts by operation
 * or member so a failed client build identifies which Smithy binding to inspect.
 */
export class AwsRestXmlModelReader extends Context.Service<AwsRestXmlModelReader>()(
  "nomoss/tools/awsCloudControl/restXmlModelReader/AwsRestXmlModelReader",
  {
    make: Effect.sync(() => {
      const decodeShape = Schema.decodeUnknownResult(XmlDocumentShape);

      const unsupported = (path: string, reason: string) =>
        new UnsupportedRestXml({ message: `${path}: ${reason}` });

      // Smithy allows one httpPrefixHeaders member per structure. The
      // required trait and the wire prefix come from that member's binding.
      // See Smithy IDL, HTTP bindings (httpPrefixHeaders trait).
      const readPrefixHeaders = (bindings: RestXml["request"]) =>
        Arr.findFirst(
          Record.toEntries(bindings),
          ([, binding]) => binding.location === "PREFIX_HEADERS",
        );

      const valueReader = (
        definitions: JsonSchema.Definitions,
        direction: "request" | "response",
      ) => {
        const requestScalars = Match.is(
          "string",
          "integer",
          "number",
          "boolean",
        );

        const scalar = Match.value(direction).pipe(
          Match.when("request", () => requestScalars),
          Match.when("response", () => Match.is("string")),
          Match.exhaustive,
        );

        const readValue = (
          source: unknown,
          path: string,
          listItem?: string,
          ancestors: ReadonlyArray<string> = [],
        ): Result.Result<XmlValue, Schema.SchemaError | UnsupportedRestXml> =>
          Result.gen(function* () {
            const shape = yield* decodeShape(source);

            return yield* Match.value(shape).pipe(
              Match.when({ $ref: Match.string }, ({ $ref }) => {
                const name = $ref.replace("#/components/schemas/", "");

                return Record.get(definitions, name).pipe(
                  Option.filter(() => !Arr.contains(ancestors, name)),
                  Result.fromOption(() =>
                    unsupported(
                      path,
                      `missing or recursive XML component ${$ref}`,
                    ),
                  ),
                  Result.flatMap((component) =>
                    readValue(
                      component,
                      path,
                      listItem,
                      Arr.append(ancestors, name),
                    ),
                  ),
                );
              }),
              Match.when({ type: scalar }, () =>
                Result.succeed<XmlValue>({ _tag: "Scalar" }),
              ),
              Match.when({ type: "array" }, ({ items }) =>
                Result.gen(function* () {
                  const name = yield* Option.fromUndefinedOr(listItem).pipe(
                    Result.fromOption(() =>
                      unsupported(path, "missing XML list entry name"),
                    ),
                  );

                  const item = yield* readValue(
                    items,
                    path,
                    undefined,
                    ancestors,
                  );

                  return { _tag: "List", name, item } satisfies XmlValue;
                }),
              ),
              Match.when(
                { type: "object", properties: Match.defined },
                (structure) => readStructure(structure, path, ancestors),
              ),
              Match.orElse(({ type }) =>
                Result.fail(
                  unsupported(
                    path,
                    `unsupported XML shape ${type ?? "without a type"}`,
                  ),
                ),
              ),
            );
          });

        const readStructure = (
          {
            properties,
            awsXmlMembers,
            required = [],
          }: typeof XmlDocumentShape.Type & {
            readonly properties: Readonly<Record<string, unknown>>;
          },
          path: string,
          ancestors: ReadonlyArray<string>,
        ) => {
          const members = Arr.map(
            Record.toEntries(properties),
            ([key, child]) => {
              const member = awsXmlMembers?.[key];
              const memberPath = `${path}.${key}`;

              const hasUnsupportedTraits =
                member?.attribute || member?.flattened || member?.map;

              return Result.filterOrFail(
                Result.succeed(child),
                () => !hasUnsupportedTraits,
                () => unsupported(memberPath, "unsupported XML traits"),
              ).pipe(
                Result.flatMap((child) =>
                  readValue(child, memberPath, member?.item, ancestors),
                ),
                Result.map(
                  (value): XmlMember => ({
                    key,
                    name: member?.name ?? key,
                    optional: !Arr.contains(required, key),
                    value,
                  }),
                ),
              );
            },
          );

          return Result.map(
            Result.all(members),
            (members): XmlValue => ({ _tag: "Structure", members }),
          );
        };

        return readValue;
      };

      const readRequest = (
        operation: AwsOpenApiInvocation,
        bindings: RestXml,
        definitions: JsonSchema.Definitions,
      ) => {
        const payload = Arr.findFirst(
          Record.toEntries(bindings.request),
          ([, field]) => field.location === "PAYLOAD",
        );

        const explicitPayload = Option.all({
          payload,
          contentType: Option.fromUndefinedOr(operation.requestMediaType),
        });

        return Option.match(explicitPayload, {
          onNone: () => {
            const supportedBindings = Arr.every(
              Record.values(bindings.request),
              ({ location }) =>
                Arr.contains(
                  ["LABEL", "QUERY", "HEADER", "PREFIX_HEADERS"],
                  location,
                ),
            );
            const canGenerateFields =
              !operation.hasRequestBody && supportedBindings;

            const request = Option.liftPredicate<XmlRequest>(
              { _tag: "Bindings" },
              () => canGenerateFields,
            );

            return Result.succeed(Option.getOrUndefined(request));
          },
          onSome: ({ payload: [member, binding], contentType }) =>
            Result.gen(function* () {
              const path = `${operation.name}.${member}`;
              const encoding = yield* Match.value(binding.type).pipe(
                Match.when("string", () =>
                  Result.succeed({ _tag: "Text" } as const),
                ),
                Match.when("blob", () =>
                  Result.succeed({ _tag: "Bytes" } as const),
                ),
                Match.when("structure", () =>
                  Result.gen(function* () {
                    const root = yield* Result.fromOption(
                      Option.fromUndefinedOr(bindings.requestXmlRoot),
                      () => unsupported(path, "missing XML root"),
                    );

                    const component = yield* Result.fromOption(
                      Arr.last(binding.target.split("#")),
                      () => unsupported(path, "missing XML payload shape"),
                    );

                    const value = yield* valueReader(definitions, "request")(
                      definitions[component],
                      path,
                    );

                    return { _tag: "Document", root, value } as const;
                  }),
                ),
                Match.orElse(() =>
                  Result.fail(
                    unsupported(
                      path,
                      `unsupported httpPayload target ${binding.target}`,
                    ),
                  ),
                ),
              );

              return {
                _tag: "Payload",
                member,
                contentType,
                encoding,
              } satisfies XmlRequest;
            }),
        });
      };

      const readResponse = (
        operation: AwsOpenApiInvocation,
        bindings: RestXml,
        definitions: JsonSchema.Definitions,
      ) =>
        Result.gen(function* () {
          const { name, successMediaTypes, successStatus, output } = operation;
          const locations = Arr.map(
            Record.values(bindings.response),
            ({ location }) => location,
          );

          // Smithy HTTP bindings place each member in a header or the response
          // document. The current decoder supports one of those locations per response.
          const isBodyless = Arr.isReadonlyArrayEmpty(successMediaTypes);
          const supportedLocations = Match.value(isBodyless).pipe(
            Match.when(true, () => ["HEADER", "PREFIX_HEADERS"]),
            Match.orElse(() => ["DOCUMENT"]),
          );

          const failure = () => {
            const mediaTypes =
              Arr.join(successMediaTypes, ", ") || "empty body";
            const members = Arr.join(Arr.dedupe(locations), ", ");

            return unsupported(
              name,
              `unsupported HTTP ${successStatus} success bindings (${mediaTypes}; ${members})`,
            );
          };

          yield* Result.filterOrFail(
            Result.succeed(locations),
            Arr.every((location) => Arr.contains(supportedLocations, location)),
            failure,
          );

          return yield* Match.value(isBodyless).pipe(
            Match.when(true, () => {
              // Effect's Headers.fromInput normalizes names to lowercase.
              // The decoder uses these names to find the values while
              // returning the members under their Smithy names.
              const ordinary = Record.filter(
                bindings.response,
                ({ location }) => location === "HEADER",
              );
              const names = Record.map(ordinary, ({ name }) =>
                Str.toLowerCase(name),
              );
              const prefixHeaders = readPrefixHeaders(bindings.response);

              return Result.succeed(
                Match.value(
                  Record.isEmptyRecord(names) && Option.isNone(prefixHeaders),
                ).pipe(
                  Match.when(true, (): XmlResponse => ({ _tag: "Empty" })),
                  Match.orElse(
                    (): XmlResponse => ({
                      _tag: "Headers",
                      names,
                      prefixHeaders,
                    }),
                  ),
                ),
              );
            }),
            Match.orElse(() => {
              const isXmlDocument =
                successMediaTypes.length === 1 &&
                successMediaTypes[0] === "application/xml";

              return Option.fromNullOr(output).pipe(
                Option.filter(() => isXmlDocument),
                Result.fromOption(failure),
                Result.flatMap((component) =>
                  valueReader(definitions, "response")(
                    definitions[component],
                    name,
                  ),
                ),
                Result.map(
                  (value): XmlResponse => ({ _tag: "Document", value }),
                ),
              );
            }),
          );
        });

      /**
       * The readOperation method resolves an operation's XML request and response
       * layouts. A recursive reference fails here because the supported XML codecs
       * require a finite document layout.
       *
       * @see Smithy IDL, Protocol traits (XML bindings).
       * @see Effect Schema.decodeUnknownResult.
       */
      const readOperation = (
        operation: AwsOpenApiInvocation,
        bindings: RestXml,
        definitions: JsonSchema.Definitions,
      ) =>
        Result.gen(function* () {
          const request = yield* readRequest(operation, bindings, definitions);

          const response = yield* readResponse(
            operation,
            bindings,
            definitions,
          );

          const requestPrefixHeaders = readPrefixHeaders(bindings.request);

          return {
            bindings,
            request,
            requestPrefixHeaders,
            response,
          } satisfies RestXmlOperation;
        });

      return { readOperation };
    }),
  },
) {}
