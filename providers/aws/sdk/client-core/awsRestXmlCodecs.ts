import {
  Array as Arr,
  Effect,
  Match,
  Option,
  Record,
  Schema,
  SchemaAST,
  SchemaGetter,
  SchemaIssue,
  SchemaParser,
  SchemaTransformation,
  String as Str,
  Struct,
} from "effect";
import { HttpApiSchema } from "effect/http-api";
import XMLBuilder from "fast-xml-builder";
import { XMLParser } from "fast-xml-parser";
import { AwsEventPayloadText } from "./awsHttpContract.js";

export { AwsEventPayloadText } from "./awsHttpContract.js";

// A list element with only an xmlns or xmlns:xsi declaration still has no
// members. A modeled attribute such as xsi:type remains available to its schema.
// See refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlNamespace).
// See node_modules/fast-xml-parser/src/fxp.d.ts (ignoreAttributes).
const xmlNamespaceDeclaration = /^xmlns(?::|$)/;

const xmlLocalName = (name: string) => name.substring(name.indexOf(":") + 1);

const xmlParser = new XMLParser({
  attributeNamePrefix: "@_",
  ignoreAttributes: [xmlNamespaceDeclaration],
  parseTagValue: false,
  transformTagName: xmlLocalName,
  trimValues: false,
});

/**
 * Query and REST XML codecs need the original text to distinguish a string
 * such as "001" from an integer. Malformed XML fails before either protocol
 * selects elements from the response. Element lookups use local names so
 * a prefixed Query envelope uses the same codec. Qualified attributes keep
 * their names so the S3 ACL decoder can read `xsi:type`.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (XML shape serialization)
 * @see ../../../../node_modules/fast-xml-parser/src/fxp.d.ts (XMLParser.parse, ignoreAttributes and transformTagName)
 */
export const AwsXmlDocument = Schema.String.pipe(
  Schema.decodeTo(Schema.Unknown, {
    decode: SchemaGetter.transformEffect((text, options) =>
      Effect.try({
        try: (): unknown => xmlParser.parse(text, true),
        catch: () =>
          new SchemaIssue.InvalidValue(
            { message: "Invalid AWS XML response" },
            text,
            options,
          ),
      }),
    ),
    encode: SchemaGetter.forbiddenEncoding,
  }),
);

// Whitespace inside a container with no child elements does not supply a
// member value. Scalar codecs keep the text returned by the XML parser.
// See ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (XML shape serialization)
// and ../../../../node_modules/effect/src/Schema.ts (Trim).
const emptyXmlContent = Schema.Trim.check(Schema.isMaxLength(0));

const emptyXmlList = emptyXmlContent.pipe(
  Schema.decodeTo(
    Schema.Tuple([]),
    SchemaTransformation.transform({
      decode: () => [] as const,
      encode: () => "",
    }),
  ),
);

const emptyQueryMap = Schema.Record(Schema.String, Schema.Never).pipe(
  Schema.decodeTo(
    Schema.Tuple([]),
    SchemaTransformation.transform({
      decode: () => [] as const,
      encode: () => Record.empty<string, never>(),
    }),
  ),
);

// ArrayEnsure encodes a singleton as one value. Query form keys require an
// index even for a singleton. XML replies can still contain one unwrapped row.
// See refs/effect/packages/effect/src/Schema.ts (ArrayEnsure) and
// refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Collections).
const collectionRows = <S extends Schema.Constraint>(item: S, query: boolean) =>
  Match.value(query).pipe(
    Match.when(true, () =>
      Schema.Union([Schema.Array(item), Schema.ArrayEnsure(item)]),
    ),
    Match.orElse(() => Schema.ArrayEnsure(item)),
  );

/**
 * The awsXmlElement factory requires the modeled XML element and returns its
 * content. The element can have a wire name that differs from the schema name.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlName)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Record and decodeTo)
 */
export const awsXmlElement = <
  const Name extends string,
  L extends Schema.Constraint,
  E,
  RD,
  RE,
>(
  name: Name,
  field: Schema.ConstraintCodec<NoInfer<L["Encoded"]>, E, RD, RE>,
  logical: L,
) =>
  Schema.Record(Schema.Literal(name), field).pipe(
    Schema.decodeTo(logical, {
      decode: SchemaGetter.transform((node) => node[name]),
      encode: SchemaGetter.transform((value) => Record.singleton(name, value)),
    }),
  );

/**
 * The awsRestXmlEventPayload factory decodes a structured event payload
 * through the same XML parser as an HTTP body. The selected event's schema
 * still decides which fields the caller receives.
 *
 * @see Smithy IDL, Streaming (eventPayload trait).
 * @see Effect Schema (decodeTo).
 */
export const awsRestXmlEventPayload = <S extends Schema.Decoder<unknown>>(
  payload: S,
) =>
  AwsEventPayloadText.pipe(
    Schema.decodeTo(AwsXmlDocument),
    Schema.decodeTo(payload),
  );

const xmlFields = Schema.Record(Schema.String, Schema.Unknown);

const xmlStructure = Schema.Union([
  emptyXmlContent.pipe(
    Schema.decodeTo(xmlFields, {
      decode: SchemaGetter.transform(() => ({})),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  ),
  xmlFields,
]);

// The canonical schema still validates application values. A suspended XML
// link lets Effect retain optional keys when it derives the wire codec.
// See node_modules/effect/src/Schema.ts (declareConstructor and toCodecStringTree).
const xmlEncoded = <S extends Schema.Constraint>(
  logical: S,
  wire: () => Schema.Constraint,
) =>
  Schema.declareConstructor<S["Type"]>()(
    [Schema.toType(logical)],
    ([type]) =>
      (input, _declaration, options) =>
        SchemaParser.decodeUnknownEffect(type)(input, options),
    {
      toCodecStringTree: () =>
        new SchemaAST.Link(
          Schema.suspend(wire).ast,
          SchemaTransformation.passthrough(),
        ),
    },
  );

/**
 * An empty structure can carry meaning through the presence of its XML element.
 * The generated schema still restricts the object to its modeled members.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (structure serialization)
 * @see ../../../../node_modules/effect/src/Schema.ts (toCodecStringTree)
 */
export const awsXmlEmptyStructure = <S extends Schema.Constraint>(schema: S) =>
  xmlEncoded(schema, () =>
    xmlStructure.pipe(Schema.decodeTo(Schema.toCodecStringTree(schema))),
  );

/**
 * A list wrapper can contain one child, several children, or no children.
 * A flattened list uses the surrounding member element for every child.
 * The list schema still checks the resulting collection.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (List serialization)
 * @see ../../../../node_modules/effect/src/Schema.ts (ArrayEnsure)
 */
export const awsXmlList = <Item extends Schema.Constraint>(
  list: Schema.$Array<Item>,
  item?: string | null,
  query = false,
) => {
  const rows = collectionRows(Schema.toCodecStringTree(list.value), query);
  const wire = Option.match(Option.fromNullishOr(item), {
    onNone: () => rows,
    onSome: (item) =>
      Schema.Union([
        emptyXmlList,
        awsXmlElement(item, rows, Schema.toType(rows)),
      ]),
  });

  return xmlEncoded(list, () => wire);
};

/**
 * Map entry names belong to the Smithy member that declares the map.
 * Each decoded value uses the same value schema as the logical record.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (Map serialization)
 * @see ../../../../node_modules/effect/src/Schema.ts (encodeKeys and decodeTo)
 */
export const awsXmlMap = <Value extends Schema.Constraint>(
  map: Schema.$Record<Schema.String, Value>,
  key: string,
  value: string,
  flattened: boolean,
  query = false,
) => {
  const entry = Schema.Struct({
    key: Schema.String,
    value: Schema.toCodecStringTree(map.value).pipe(
      Schema.decodeTo(Schema.Unknown),
    ),
  }).pipe(Schema.encodeKeys({ key, value }));
  const rows = collectionRows(entry, query);
  const entries = Match.value(flattened).pipe(
    Match.when(true, () => rows),
    Match.orElse(() =>
      Schema.Union([
        emptyXmlList,
        awsXmlElement("entry", rows, Schema.toType(rows)),
      ]),
    ),
  );
  const formEntries = Match.value(query).pipe(
    Match.when(true, () => Schema.Union([emptyQueryMap, entries])),
    Match.orElse(() => entries),
  );
  const wire = formEntries.pipe(
    Schema.decodeTo(Schema.Record(Schema.String, Schema.Unknown), {
      decode: SchemaGetter.transform((rows) =>
        Record.fromEntries(
          Arr.map(rows, ({ key, value }) => [key, value] as const),
        ),
      ),
      encode: SchemaGetter.transform((record) =>
        Record.collect(record, (key, value) => ({ key, value })),
      ),
    }),
  );

  return xmlEncoded(map, () => wire);
};

const xmlWriter = new XMLBuilder({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

interface XmlNamespace {
  readonly prefix?: string | undefined;
  readonly uri: string;
}

const xmlns = ({ prefix, uri }: XmlNamespace) => {
  const name = Option.fromUndefinedOr(prefix).pipe(
    Option.map((prefix) => `@_xmlns:${prefix}`),
    Option.getOrElse(() => "@_xmlns"),
  );

  return Record.singleton(name, uri);
};

/**
 * Namespace declarations apply to the member element that owns the Smithy
 * trait. The XML builder can then emit qualified attribute names on it.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlNamespace)
 * @see ../../../../node_modules/effect/src/Schema.ts (decodeTo)
 */
export const awsXmlNamespace = <S extends Schema.Constraint>(
  schema: S,
  namespace: XmlNamespace,
) => {
  const namespaced = xmlFields.pipe(
    Schema.decodeTo(xmlFields, {
      decode: SchemaGetter.passthrough(),
      encode: SchemaGetter.transform((fields) =>
        Struct.assign(xmlns(namespace), fields),
      ),
    }),
  );

  return xmlEncoded(schema, () =>
    namespaced.pipe(Schema.decodeTo(Schema.toCodecStringTree(schema))),
  );
};

/**
 * A modeled XML body contains only its selected request members. An absent
 * optional payload sends no body. The root namespace applies to emitted XML.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (XML namespaces)
 * @see ../../../../node_modules/effect/src/Schema.ts (toCodecStringTree and encodeTo)
 */
export const awsRestXmlRequest = <
  Input extends Schema.Encoder<unknown>,
  Body extends Schema.Encoder<unknown>,
>(
  input: Input,
  body: Body,
  root: {
    readonly name: string;
    readonly namespace?: XmlNamespace | undefined;
  },
  contentType: string,
  select?: (value: Input["Type"]) => unknown,
) => {
  const encode = SchemaParser.encodeUnknownEffect(
    Schema.toCodecStringTree(body),
  );
  const readFields = SchemaParser.decodeUnknownEffect(xmlFields);
  const name = Option.fromUndefinedOr(root.namespace?.prefix).pipe(
    Option.map((prefix) => `${prefix}:${root.name}`),
    Option.getOrElse(() => root.name),
  );

  return Schema.toType(input).pipe(
    Schema.encodeTo(Schema.String, {
      encode: SchemaGetter.transformEffect((value, options) => {
        const body = Option.match(Option.fromUndefinedOr(select), {
          onNone: () => value,
          onSome: (select) => select(value),
        });

        return Option.fromUndefinedOr(body).pipe(
          Effect.fromOption,
          Effect.flatMap((body) => encode(body, options)),
          Effect.flatMap((encoded) => readFields(encoded, options)),
          Effect.map((fields) =>
            Option.match(Option.fromUndefinedOr(root.namespace), {
              onNone: () => fields,
              onSome: (namespace) => Struct.assign(xmlns(namespace), fields),
            }),
          ),
          Effect.map((fields) =>
            xmlWriter.build(Record.singleton(name, fields)),
          ),
          Effect.catchTag("NoSuchElementError", () => Effect.succeed("")),
        );
      }),
      decode: SchemaGetter.forbiddenEncoding,
    }),
    HttpApiSchema.asText({ contentType }),
  );
};

/**
 * The AwsXmlStruct type preserves the struct fields a generated operation can
 * select for its body and headers. It names the shared shape so TypeScript
 * can emit declarations for nested XML structs without expanding each view.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Struct.mapFields)
 */
export type AwsXmlStruct<Fields extends Schema.Struct.Fields> = ReturnType<
  typeof xmlEncoded<Schema.Struct<Fields>>
> & {
  readonly fields: Fields;
  readonly mapFields: Schema.Struct<Fields>["mapFields"];
  readonly xmlFields: <K extends keyof Fields>(
    members: ReadonlyArray<K>,
  ) => ReturnType<typeof xmlEncoded<Schema.Struct<Readonly<Pick<Fields, K>>>>>;
};

/**
 * A shape's encoded names apply only to the XML body. HTTP bindings can
 * select fields from the struct and apply their own names for headers.
 * An empty XML element still has to satisfy the shape's required fields.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlName and xmlAttribute)
 * @see ../../../../node_modules/effect/src/Schema.ts (encodeKeys and Struct.mapFields)
 */
export const awsXmlStruct = <Fields extends Schema.Struct.Fields>(
  struct: Schema.Struct<Fields>,
  names: Readonly<Record<string, string>> = {},
): AwsXmlStruct<Fields> => {
  const prefixed = Record.fromEntries(
    Arr.getSomes(
      Arr.map(Record.values(names), (wire) => {
        const localName = xmlLocalName(wire);

        return Option.liftPredicate(
          [localName, wire] as const,
          () => localName !== wire && !Str.startsWith("@_")(wire),
        );
      }),
    ),
  );

  const structure = Match.value(Record.isEmptyRecord(prefixed)).pipe(
    Match.when(true, () => xmlStructure),
    Match.orElse(() =>
      xmlStructure.pipe(
        Schema.decodeTo(xmlFields, {
          decode: SchemaGetter.transform(Struct.renameKeys(prefixed)),
          encode: SchemaGetter.passthrough(),
        }),
      ),
    ),
  );

  const encoded = <F extends Schema.Struct.Fields>(schema: Schema.Struct<F>) =>
    xmlEncoded(schema, () =>
      structure.pipe(
        Schema.decodeTo(
          Match.value(Record.isEmptyRecord(names)).pipe(
            Match.when(true, () => Schema.toCodecStringTree(schema)),
            Match.orElse(() =>
              schema.pipe(Schema.encodeKeys(names), Schema.toCodecStringTree),
            ),
          ),
        ),
      ),
    );

  return Object.assign(encoded(struct), {
    fields: struct.fields,
    mapFields: struct.mapFields.bind(struct),
    xmlFields: <K extends keyof Fields>(members: ReadonlyArray<K>) =>
      encoded(struct.mapFields(Struct.pick(members))),
  });
};

/**
 * The awsRestXmlStructuredEvent factory requires the modeled payload root.
 * The payload schema still checks required fields when the element is empty.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload trait)
 * @see ../../../../node_modules/effect/src/Schema.ts (toCodecStringTree)
 */
export const awsRestXmlStructuredEvent = <S extends Schema.Decoder<unknown>>(
  root: string,
  payload: S,
) =>
  awsRestXmlEventPayload(
    awsXmlElement(root, xmlStructure, Schema.Unknown).pipe(
      Schema.decodeTo(Schema.toCodecStringTree(payload)),
    ),
  );

/**
 * The awsRestXmlOutput codec factory lets HttpApiClient select an XML
 * response by media type and then validate it with the modeled output.
 *
 * @see Effect HttpApiSchema.asText.
 */
export const awsRestXmlOutput = <S extends Schema.Decoder<unknown>>(
  output: S,
) =>
  AwsXmlDocument.pipe(
    Schema.decodeTo(output),
    HttpApiSchema.asText({ contentType: "application/xml" }),
  );

/**
 * A REST XML reply has a modeled root outside the output fields. A different
 * root fails before the output schema interprets the members.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst (XML shape serialization)
 * @see ../../../../node_modules/effect/src/Schema.ts (toCodecStringTree)
 */
export const awsRestXmlDocument = <S extends Schema.Decoder<unknown>>(
  root: string,
  output: S,
) =>
  awsRestXmlOutput(
    awsXmlElement(root, Schema.Unknown, Schema.Unknown).pipe(
      Schema.decodeTo(Schema.toCodecStringTree(output)),
    ),
  );

/**
 * The XML root is the payload value itself. An empty S3 location element
 * represents an omitted location when the output member is optional.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)
 * @see ../../../../node_modules/effect/src/Schema.ts (decodeTo)
 */
export const awsRestXmlPayload = <S extends Schema.Decoder<unknown>>(
  root: string,
  member: string,
  output: S,
  omitEmpty: boolean,
) => {
  const value = awsXmlElement(root, Schema.Unknown, Schema.Unknown).pipe(
    Schema.decodeTo(Schema.Unknown, {
      decode: SchemaGetter.transform((value) =>
        Match.value(omitEmpty && value === "").pipe(
          Match.when(true, () => Record.empty()),
          Match.orElse(() => Record.singleton(member, value)),
        ),
      ),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  );

  return awsRestXmlOutput(
    value.pipe(Schema.decodeTo(Schema.toCodecStringTree(output))),
  );
};
