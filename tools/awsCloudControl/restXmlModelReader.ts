import { AwsXmlMembers } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Function as Fn,
  HashSet,
  type JsonSchema,
  Match,
  Option,
  Record,
  Result,
  Schema,
  SchemaAST,
  String as Str,
} from "effect";
import type { AwsOpenApiInvocation } from "./model.js";

type RestXml = NonNullable<AwsOpenApiInvocation["restXml"]>;
type XmlMembers = typeof AwsXmlMembers.Type;

type XmlBinding = readonly [
  member: string,
  binding: RestXml["request"][string],
];

export type XmlPrefixHeaders = XmlBinding;

interface XmlSchema {
  readonly ast: SchemaAST.AST;
  readonly path: string;
  readonly traits: (component: string) => XmlMembers | undefined;
  readonly members?: XmlMembers | undefined;
  readonly parents: HashSet.HashSet<SchemaAST.AST>;
}

interface XmlMember {
  readonly key: string;
  readonly name: string;
  readonly optional: boolean;
}

class UnsupportedRestXml extends Data.TaggedError("UnsupportedRestXml")<{
  readonly message: string;
}> {}

const unsupported = (path: string, reason: string) =>
  new UnsupportedRestXml({ message: `${path}: ${reason}` });

// Effect's Suspend.thunk resolves a referenced component before the reader
// looks for the member that supplies the HTTP or event payload.
const resolveXmlSchema = (
  schema: XmlSchema,
): Result.Result<XmlSchema, UnsupportedRestXml> =>
  Match.value(schema.ast).pipe(
    Match.tag("Suspend", (ast) => {
      const target = ast.thunk();

      return Match.value(HashSet.has(schema.parents, target)).pipe(
        Match.when(true, () =>
          Result.fail(unsupported(schema.path, "recursive XML component")),
        ),
        Match.orElse(() =>
          resolveXmlSchema({
            ...schema,
            ast: target,
            parents: HashSet.add(schema.parents, ast),
          }),
        ),
      );
    }),
    Match.orElse(() => Result.succeed(schema)),
  );

const xmlMembers = ({ ast, members, traits }: XmlSchema) =>
  members ??
  Option.fromUndefinedOr(SchemaAST.resolveIdentifier(ast)).pipe(
    Option.map(traits),
    Option.getOrUndefined,
  );

const xmlMember = (
  members: XmlMembers | undefined,
  { name, type }: SchemaAST.PropertySignature,
): XmlMember => {
  const key = String(name);
  const member = members?.[key];

  return {
    key,
    name: member?.name ?? key,
    optional: SchemaAST.isOptional(type),
  };
};

/**
 * The xmlSchemaMember function fails when a Smithy binding names a field
 * absent from the imported schema. An emitter needs the field's optional
 * status to find the Effect schema for its value.
 *
 * @see Effect SchemaAST (Objects and PropertySignature)
 * @see Smithy IDL, HTTP bindings (httpPayload trait)
 */
const xmlSchemaMember = (schema: XmlSchema, key: string) =>
  Result.flatMap(resolveXmlSchema(schema), (schema) =>
    Match.value(schema.ast).pipe(
      Match.tag("Objects", ({ propertySignatures }) =>
        Arr.findFirst(propertySignatures, ({ name }) => name === key),
      ),
      Match.orElse(() => Option.none<SchemaAST.PropertySignature>()),
      Result.fromOption(() =>
        unsupported(schema.path, `missing XML member ${key}`),
      ),
      Result.map((field) => xmlMember(xmlMembers(schema), field)),
    ),
  );

export type XmlRequest =
  | { readonly _tag: "Bindings" }
  | {
      readonly _tag: "Document";
      readonly members: ReadonlyArray<string>;
      readonly contentType: string;
      readonly root: NonNullable<RestXml["requestXmlRoot"]>;
    }
  | {
      readonly _tag: "Payload";
      readonly member: string;
      readonly required: boolean;
      readonly contentType: string;
      readonly encoding:
        | { readonly _tag: "Text" }
        | { readonly _tag: "Bytes"; readonly streaming: boolean }
        | {
            readonly _tag: "Document";
            readonly root: NonNullable<RestXml["requestXmlRoot"]>;
          };
    };

export type XmlResponse =
  | { readonly _tag: "Empty" }
  | {
      readonly _tag: "Headers";
      readonly names: Readonly<Record<string, string>>;
      readonly prefixHeaders: Option.Option<XmlPrefixHeaders>;
    }
  | {
      readonly _tag: "Stream";
      readonly member: string;
      readonly names: Readonly<Record<string, string>>;
      readonly prefixHeaders: Option.Option<XmlPrefixHeaders>;
    }
  | {
      readonly _tag: "EventStream";
      readonly events: Readonly<Record<string, XmlEvent>>;
      readonly contentType: string;
    }
  | {
      readonly _tag: "Payload";
      readonly member: string;
      readonly headers: Readonly<Record<string, string>>;
      readonly type: "string" | "blob";
      readonly contentType: string;
    }
  | {
      readonly _tag: "Document";
      readonly headers: Readonly<Record<string, string>>;
      readonly members: ReadonlyArray<string>;
      readonly layout: XmlDocumentLayout;
    };

type XmlEvent =
  | { readonly _tag: "Empty" }
  | {
      readonly _tag: "blob" | "string" | "structure";
      readonly component: string;
      readonly member: XmlMember;
      readonly root: string;
    };

type XmlDocumentLayout =
  | { readonly _tag: "Wrapped"; readonly root: string }
  | {
      readonly _tag: "Payload";
      readonly member: XmlMember;
      readonly allowEmpty: boolean;
    };

export interface RestXmlOperation {
  readonly bindings: RestXml;
  readonly request: XmlRequest | undefined;
  readonly requestPrefixHeaders: Option.Option<XmlPrefixHeaders>;
  readonly response: XmlResponse;
}

export class AwsRestXmlModelReader extends Context.Service<AwsRestXmlModelReader>()(
  "nomoss/tools/awsCloudControl/restXmlModelReader/AwsRestXmlModelReader",
  {
    make: Effect.sync(() => {
      const readPrefixHeaders = (bindings: RestXml["request"]) =>
        Arr.findFirst(
          Record.toEntries(bindings),
          ([, binding]) => binding.location === "PREFIX_HEADERS",
        );

      /**
       * The memberTraitsReader method gives the compiler and the XML emitter
       * the same eventPayload trait. The trait tells both consumers that
       * Records carries bytes even though OpenAPI describes the blob as text.
       *
       * @see Smithy JsonSchemaMapper.updateSchema and IDL, Streaming (eventPayload trait)
       */
      const memberTraitsReader = (definitions: JsonSchema.Definitions) => {
        const decode = Schema.decodeUnknownSync(AwsXmlMembers);
        const componentTraits = Fn.memoize((schema: JsonSchema.JsonSchema) =>
          Option.map(Option.fromUndefinedOr(schema.awsXmlMembers), decode),
        );

        return (component: string) =>
          Record.get(definitions, component).pipe(
            Option.flatMap(componentTraits),
            Option.getOrUndefined,
          );
      };

      /**
       * The documentReader method takes the component name from the operation
       * so it can find XML traits for the root. Effect assigns identifiers to
       * referenced components, and those identifiers locate the traits for
       * nested structures.
       *
       * @see Smithy JsonSchemaMapper.updateSchema and MemberShape.getMemberTrait
       * @see Effect SchemaRepresentation.fromJsonSchemaMultiDocument
       */
      const documentReader =
        (
          traits: ReturnType<typeof memberTraitsReader>,
          roots: Readonly<Record<string, SchemaAST.AST>>,
        ) =>
        (component: string): Result.Result<XmlSchema, UnsupportedRestXml> =>
          Record.get(roots, component).pipe(
            Result.fromOption(() =>
              unsupported(component, "missing XML component"),
            ),
            Result.map((ast) => ({
              ast,
              path: component,
              traits,
              members: traits(component),
              parents: HashSet.empty<SchemaAST.AST>(),
            })),
          );

      const readRequest = (
        { name, requestMediaType, hasRequestBody }: AwsOpenApiInvocation,
        bindings: RestXml,
      ) => {
        const fields = Record.toEntries(bindings.request);
        const payload = Arr.findFirst(
          fields,
          ([, field]) => field.location === "PAYLOAD",
        );
        const members = Arr.filterMap(fields, ([key, { location }]) =>
          Result.liftPredicate(
            key,
            () => location === "DOCUMENT",
            Fn.constVoid,
          ),
        );

        return Option.match(
          Option.all({
            payload,
            contentType: Option.fromUndefinedOr(requestMediaType),
          }),
          {
            onNone: () =>
              Match.value({
                requestMediaType,
                hasRequestBody,
                empty: Arr.isReadonlyArrayEmpty(members),
              }).pipe(
                Match.when(
                  { requestMediaType: "application/xml", empty: false },
                  ({ requestMediaType }) =>
                    Result.gen(function* () {
                      const root = yield* Result.fromOption(
                        Option.fromUndefinedOr(bindings.requestXmlRoot),
                        () => unsupported(name, "missing XML root"),
                      );

                      return {
                        _tag: "Document",
                        members,
                        contentType: requestMediaType,
                        root,
                      } satisfies XmlRequest;
                    }),
                ),
                Match.when({ hasRequestBody: false }, () =>
                  Result.succeed(
                    Option.liftPredicate<XmlRequest>({ _tag: "Bindings" }, () =>
                      Arr.every(fields, ([, { location }]) =>
                        Arr.contains(
                          ["LABEL", "QUERY", "HEADER", "PREFIX_HEADERS"],
                          location,
                        ),
                      ),
                    ).pipe(Option.getOrUndefined),
                  ),
                ),
                Match.orElse(() => Result.succeed(undefined)),
              ),
            onSome: ({ payload: [member, binding], contentType }) => {
              const path = `${name}.${member}`;
              const encoding = Match.value(binding.type).pipe(
                Match.when("string", () =>
                  Result.succeed({ _tag: "Text" } as const),
                ),
                Match.when("blob", () =>
                  Result.succeed({
                    _tag: "Bytes",
                    streaming: binding.streaming === true,
                  } as const),
                ),
                Match.when(Match.is("structure", "union"), () =>
                  Result.gen(function* () {
                    const root = yield* Result.fromOption(
                      Option.fromUndefinedOr(bindings.requestXmlRoot),
                      () => unsupported(path, "missing XML root"),
                    );

                    return {
                      _tag: "Document",
                      root,
                    } as const;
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

              return Result.map(
                encoding,
                (encoding): XmlRequest => ({
                  _tag: "Payload",
                  member,
                  required: binding.required === true,
                  contentType,
                  encoding,
                }),
              );
            },
          },
        );
      };

      /**
       * The readResponseDocument method reads `<LocationConstraint>` at the
       * root of a GetBucketLocation response. In a wrapped response, the
       * members appear inside the root.
       *
       * @see Smithy Amazon S3 customizations, aws.customizations#s3UnwrappedXmlOutput.
       */
      const readResponseDocument = (
        component: string,
        bindings: RestXml,
        headers: Readonly<Record<string, string>>,
        {
          members,
          payload,
        }: {
          readonly members: ReadonlyArray<string>;
          readonly payload: Option.Option<XmlBinding>;
        },
        readDocument: ReturnType<typeof documentReader>,
        failure: () => UnsupportedRestXml,
      ) =>
        Result.gen(function* () {
          const shape = yield* readDocument(component);
          const unwrapped = bindings.unwrappedXmlOutput === true;
          const layout = yield* Option.match(payload, {
            onNone: () =>
              Result.succeed<XmlDocumentLayout>({
                _tag: "Wrapped",
                root: bindings.outputXmlName,
              }),
            onSome: ([key, binding]) =>
              xmlSchemaMember(shape, key).pipe(
                Result.filterOrFail(
                  () =>
                    members.length === 1 &&
                    (unwrapped ||
                      binding.type === "structure" ||
                      binding.type === "union"),
                  failure,
                ),
                Result.map(
                  (member): XmlDocumentLayout => ({
                    _tag: "Payload",
                    allowEmpty: unwrapped && member.optional,
                    member: { ...member, name: bindings.outputXmlName },
                  }),
                ),
              ),
          });

          return {
            _tag: "Document",
            headers,
            members,
            layout,
          } satisfies XmlResponse;
        });

      /**
       * The readEvent helper preserves the target component and the one member
       * that supplies the frame payload. It rejects a nonempty event with no
       * explicit payload because that event needs a document codec for the
       * whole structure.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload trait)
       */
      const readEvent = (
        component: string,
        readDocument: ReturnType<typeof documentReader>,
      ) =>
        Result.gen(function* () {
          const shape = yield* readDocument(component);
          const payload = Arr.findFirst(
            Record.toEntries(shape.members ?? {}),
            ([key, traits]) =>
              Option.fromUndefinedOr(traits.eventPayload).pipe(
                Option.map(({ type, root }) => ({ key, type, root })),
              ),
          );
          const failure = () =>
            unsupported(
              component,
              "event fields require a supported payload binding",
            );

          return yield* Option.match(payload, {
            onNone: () =>
              Result.liftPredicate<XmlEvent, UnsupportedRestXml>(
                { _tag: "Empty" },
                () =>
                  SchemaAST.isObjects(shape.ast) &&
                  Arr.isReadonlyArrayEmpty(shape.ast.propertySignatures),
                failure,
              ),
            onSome: ({ key, type, root }) =>
              Match.value(type).pipe(
                Match.when(Match.is("blob", "string", "structure"), (_tag) =>
                  Result.map(
                    xmlSchemaMember(shape, key),
                    (member): XmlEvent => ({
                      _tag,
                      component,
                      member,
                      root,
                    }),
                  ),
                ),
                Match.orElse(() => Result.fail(failure())),
              ),
          });
        });

      const readResponse = (
        {
          name,
          successMediaTypes,
          successStatus,
          output,
          eventStream,
        }: AwsOpenApiInvocation,
        bindings: RestXml,
        readDocument: ReturnType<typeof documentReader>,
      ) => {
        const fields = Arr.groupBy(
          Record.toEntries(bindings.response),
          ([, { location }]) => location,
        );

        const {
          HEADER = [],
          PREFIX_HEADERS = [],
          PAYLOAD = [],
          DOCUMENT = [],
          ...unsupportedFields
        } = fields;

        const headers = Record.fromEntries(
          Arr.map(HEADER, ([key, { name }]) => [key, Str.toLowerCase(name)]),
        );
        const prefixHeaders = Arr.head(PREFIX_HEADERS);

        const body = Arr.appendAll(DOCUMENT, PAYLOAD);
        const payload = Arr.head(PAYLOAD);

        const mediaType = Arr.head(successMediaTypes).pipe(
          Option.filter(
            () => successMediaTypes.length === 1 && output !== null,
          ),
          Option.getOrUndefined,
        );

        const failure = () => {
          const media = Arr.join(successMediaTypes, ", ") || "empty body";
          const locations = Arr.join(Record.keys(fields), ", ");

          return unsupported(
            name,
            `unsupported HTTP ${successStatus} success bindings (${media}; ${locations})`,
          );
        };

        return Match.value({
          supported: Record.isEmptyRecord(unsupportedFields),
          bodyless:
            Arr.isReadonlyArrayEmpty(successMediaTypes) &&
            Arr.isReadonlyArrayEmpty(body),
          mediaType,
          output,
          eventStream,
          hasPrefixHeaders: Option.isSome(prefixHeaders),
          hasHeaders: !Record.isEmptyRecord(headers),
          wholeBody: payload.pipe(
            Option.filter(() => body.length === 1),
            Option.map(([member, binding]) => ({ member, binding })),
            Option.getOrUndefined,
          ),
        }).pipe(
          Match.when({ supported: false }, () => Result.fail(failure())),

          Match.when({ bodyless: true }, () =>
            Result.succeed<XmlResponse>(
              Match.value(
                Record.isEmptyRecord(headers) && Option.isNone(prefixHeaders),
              ).pipe(
                Match.when(true, () => ({ _tag: "Empty" as const })),
                Match.orElse(() => ({
                  _tag: "Headers" as const,
                  names: headers,
                  prefixHeaders,
                })),
              ),
            ),
          ),

          // Smithy's httpPayload puts a streaming blob in the whole body.
          // The client can return the headers before it reads the stream.
          // See Smithy IDL, Streaming (streaming trait) and HTTP bindings (httpPayload).
          Match.when(
            {
              mediaType: Match.string,
              wholeBody: { binding: { type: "blob", streaming: true } },
            },
            ({ wholeBody }) =>
              Result.succeed<XmlResponse>({
                _tag: "Stream",
                names: headers,
                prefixHeaders,
                member: wholeBody.member,
              }),
          ),

          Match.when(
            {
              mediaType: "application/vnd.amazon.eventstream",
              output: Match.string,
              eventStream: Match.defined,
              hasPrefixHeaders: false,
              hasHeaders: false,
              wholeBody: { binding: { type: "union", streaming: true } },
            },
            ({ mediaType, eventStream }) =>
              Result.all(
                Record.map(eventStream.events, (component) =>
                  readEvent(component, readDocument),
                ),
              ).pipe(
                Result.map(
                  (events): XmlResponse => ({
                    _tag: "EventStream",
                    events,
                    contentType: mediaType,
                  }),
                ),
              ),
          ),

          Match.when(
            {
              mediaType: Match.string,
              hasPrefixHeaders: false,
              wholeBody: { binding: { type: Match.is("string", "blob") } },
            },
            ({ wholeBody, mediaType }) =>
              Result.succeed<XmlResponse>({
                _tag: "Payload",
                member: wholeBody.member,
                headers,
                type: wholeBody.binding.type,
                contentType: mediaType,
              }),
          ),

          Match.when(
            {
              mediaType: "application/xml",
              hasPrefixHeaders: false,
              output: Match.string,
            },
            ({ output }) =>
              readResponseDocument(
                output,
                bindings,
                headers,
                {
                  members: Arr.map(body, ([key]) => key),
                  payload: payload.pipe(
                    Option.orElse(() =>
                      Arr.head(DOCUMENT).pipe(
                        Option.filter(
                          () => bindings.unwrappedXmlOutput === true,
                        ),
                      ),
                    ),
                  ),
                },
                readDocument,
                failure,
              ),
          ),

          Match.orElse(() => Result.fail(failure())),
        );
      };

      /**
       * The readOperation method distinguishes structured XML from fields
       * that occupy the body as plain text or bytes. A bucket policy arrives
       * as raw text, so its client can return the policy string as supplied.
       *
       * @see Smithy IDL, HTTP bindings (httpPayload and httpHeader).
       */
      const readOperation = (
        operation: AwsOpenApiInvocation,
        bindings: RestXml,
        readDocument: ReturnType<typeof documentReader>,
      ) =>
        Result.gen(function* () {
          const request = yield* readRequest(operation, bindings);

          const response = yield* readResponse(
            operation,
            bindings,
            readDocument,
          );

          const requestPrefixHeaders = readPrefixHeaders(bindings.request);

          return {
            bindings,
            request,
            requestPrefixHeaders,
            response,
          } satisfies RestXmlOperation;
        });

      return { readOperation, documentReader, memberTraitsReader };
    }),
  },
) {}
