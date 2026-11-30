import { AwsXmlMembers } from "@nomoss/aws/model";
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
type XmlMemberTraits = XmlMembers[string];

type XmlBinding = readonly [
  member: string,
  binding: RestXml["request"][string],
];

export type XmlPrefixHeaders = XmlBinding;

export interface XmlSchema {
  readonly ast: SchemaAST.AST;
  readonly path: string;
  readonly traits: (component: string) => XmlMembers | undefined;
  readonly members?: XmlMembers | undefined;
  readonly member?: XmlMemberTraits | undefined;
  readonly fields?: ReadonlyArray<string>;
  readonly parents: HashSet.HashSet<SchemaAST.AST>;
}

export interface XmlMember {
  readonly key: string;
  readonly name: string;
  readonly optional: boolean;
  readonly attribute?: boolean | undefined;
  readonly eventPayload?: XmlMemberTraits["eventPayload"];
  readonly value: XmlSchema;
}

class UnsupportedRestXml extends Data.TaggedError("UnsupportedRestXml")<{
  readonly message: string;
}> {}

const unsupported = (path: string, reason: string) =>
  new UnsupportedRestXml({ message: `${path}: ${reason}` });

// Effect's Suspend.thunk returns the target schema. Code emission fails if
// the target is an ancestor, because an inline codec cannot refer to itself.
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
        Match.orElse(() => resolveXmlSchema({ ...schema, ast: target })),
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

const xmlChild = (
  { ast, parents, path, traits }: XmlSchema,
  child: SchemaAST.AST,
  name: string,
  { member, members }: Pick<XmlSchema, "member" | "members"> = {},
): XmlSchema => ({
  ast: child,
  path: `${path}.${name}`,
  traits,
  member,
  members,
  parents: HashSet.add(parents, ast),
});

const xmlMember = (
  schema: XmlSchema,
  members: XmlMembers | undefined,
  { name, type }: SchemaAST.PropertySignature,
): XmlMember => {
  const key = String(name);
  const member = members?.[key];

  return {
    key,
    name: member?.name ?? key,
    optional: SchemaAST.isOptional(type),
    attribute: member?.attribute,
    eventPayload: member?.eventPayload,
    value: xmlChild(schema, type, key, { member }),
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
export const xmlSchemaMember = (schema: XmlSchema, key: string) =>
  Result.flatMap(resolveXmlSchema(schema), (schema) =>
    Match.value(schema.ast).pipe(
      Match.tag("Objects", ({ propertySignatures }) =>
        Arr.findFirst(propertySignatures, ({ name }) => name === key),
      ),
      Match.orElse(() => Option.none<SchemaAST.PropertySignature>()),
      Result.fromOption(() =>
        unsupported(schema.path, `missing XML member ${key}`),
      ),
      Result.map((field) => xmlMember(schema, xmlMembers(schema), field)),
    ),
  );

type XmlSchemaMatcher<A> = {
  readonly scalar: (text: boolean) => A;
  readonly list: (name: string, item: XmlSchema, flattened: boolean) => A;
  readonly map: (
    key: string,
    name: string,
    value: XmlSchema,
    flattened: boolean,
  ) => A;
  readonly structure: (
    members: ReadonlyArray<XmlMember>,
    namespace: XmlMemberTraits["namespace"],
  ) => A;
  readonly union: (
    variants: ReadonlyArray<{
      readonly key: string;
      readonly value: XmlSchema;
    }>,
  ) => A;
};

/**
 * The matchXmlSchema function needs the traits of the Smithy member that
 * owns a list. If the member is flattened, each entry uses that member's
 * element name. In a wrapped list, each entry uses the list item's name.
 *
 * @see Effect SchemaAST (Suspend, Objects, Arrays, Union and isOptional)
 * @see Smithy IDL, XML bindings (List serialization and Map serialization)
 */
export const matchXmlSchema = <A>(
  input: XmlSchema,
  match: XmlSchemaMatcher<A>,
): Result.Result<A, UnsupportedRestXml> =>
  Result.flatMap(resolveXmlSchema(input), (schema) => {
    const { ast, fields, member, path } = schema;
    const members = xmlMembers(schema);
    const flattened = member?.flattened === true;
    const isText = (type: SchemaAST.AST) =>
      SchemaAST.isString(type) ||
      (SchemaAST.isLiteral(type) && typeof type.literal === "string");

    return Match.value(ast).pipe(
      Match.tag("Arrays", ({ rest }) =>
        Option.all({
          item: Arr.head(rest),
          name: Option.fromUndefinedOr(member?.item),
        }).pipe(
          Result.fromOption(() => unsupported(path, "missing XML list entry")),
          Result.map(({ item, name }) =>
            match.list(name, xmlChild(schema, item, name), flattened),
          ),
        ),
      ),
      Match.tag("Objects", ({ propertySignatures, indexSignatures }) =>
        Option.match(Option.fromUndefinedOr(member?.map), {
          onSome: ({ key, value }) =>
            Arr.head(indexSignatures).pipe(
              Result.fromOption(() =>
                unsupported(path, "missing XML map entry"),
              ),
              Result.map(({ type }) =>
                match.map(key, value, xmlChild(schema, type, value), flattened),
              ),
            ),
          onNone: () =>
            Result.succeed(
              match.structure(
                Arr.filterMap(propertySignatures, (field) =>
                  Result.liftPredicate(
                    field,
                    ({ name }) =>
                      fields === undefined ||
                      Arr.contains(fields, String(name)),
                    Fn.constVoid,
                  ).pipe(
                    Result.map((field) => xmlMember(schema, members, field)),
                  ),
                ),
                member?.namespace,
              ),
            ),
        }),
      ),
      Match.tag("Union", ({ types }) => {
        // Smithy's JsonSchemaShapeVisitor.unionShape puts the member name in
        // the title of each ONE_OF alternative. Effect's SchemaAST.resolveTitle
        // recovers that name for the generated choice between members.
        const variants = Option.all(
          Arr.map(types, (type) =>
            Option.fromUndefinedOr(SchemaAST.resolveTitle(type)).pipe(
              Option.filter(() => SchemaAST.isObjects(type)),
              Option.map((key) => ({
                key,
                value: xmlChild(schema, type, key, { members }),
              })),
            ),
          ),
        );

        return Result.succeed(
          Option.match(variants, {
            onSome: match.union,
            onNone: () => match.scalar(Arr.every(types, isText)),
          }),
        );
      }),
      Match.tag("String", "Literal", "Number", "Boolean", (type) =>
        Result.succeed(match.scalar(isText(type))),
      ),
      Match.orElse(({ _tag }) =>
        Result.fail(unsupported(path, `unsupported XML schema ${_tag}`)),
      ),
    );
  });

export type XmlRequest =
  | { readonly _tag: "Bindings" }
  | {
      readonly _tag: "Document";
      readonly members: ReadonlyArray<string>;
      readonly contentType: string;
      readonly root: NonNullable<RestXml["requestXmlRoot"]>;
      readonly value: XmlSchema;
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
            readonly value: XmlSchema;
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
      readonly event: XmlMember;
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

type XmlDocumentLayout =
  | { readonly _tag: "Wrapped"; readonly value: XmlSchema }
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
        { name, input, requestMediaType, hasRequestBody }: AwsOpenApiInvocation,
        bindings: RestXml,
        readDocument: ReturnType<typeof documentReader>,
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
                      const shape = yield* readDocument(input);

                      return {
                        _tag: "Document",
                        members,
                        contentType: requestMediaType,
                        root,
                        value: { ...shape, fields: members },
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
                    const document = yield* readDocument(input);
                    const { value } = yield* xmlSchemaMember(document, member);

                    return {
                      _tag: "Document",
                      root,
                      value: { ...value, member: undefined },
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
                value: { ...shape, fields: members },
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

      const readResponse = (
        {
          name,
          successMediaTypes,
          successStatus,
          output,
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
              hasPrefixHeaders: false,
              hasHeaders: false,
              wholeBody: { binding: { type: "union", streaming: true } },
            },
            ({ output, mediaType, wholeBody }) =>
              readDocument(output).pipe(
                Result.flatMap((schema) =>
                  xmlSchemaMember(schema, wholeBody.member),
                ),
                Result.map(
                  (event): XmlResponse => ({
                    _tag: "EventStream",
                    event,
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
          const request = yield* readRequest(operation, bindings, readDocument);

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
