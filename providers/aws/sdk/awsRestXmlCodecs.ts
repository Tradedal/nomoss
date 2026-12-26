import { AwsEventPayloadText } from "@nomoss/aws-sdk-core/http-contract";
import {
  AwsXmlDocument,
  awsXmlElement,
  xmlLocalName,
} from "@nomoss/aws-sdk-core/xml-document";
import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as SchemaAST from "effect/SchemaAST";
import * as SchemaGetter from "effect/SchemaGetter";
import * as SchemaParser from "effect/SchemaParser";
import * as SchemaTransformation from "effect/SchemaTransformation";
import * as Str from "effect/String";
import * as Struct from "effect/Struct";
import XMLBuilder from "fast-xml-builder";

export { AwsEventPayloadText } from "@nomoss/aws-sdk-core/http-contract";
export {
  awsQueryClient,
  awsQueryOperation,
  awsQueryOperationClient,
} from "@nomoss/aws-sdk-core/query-codec";
export {
  AwsXmlDocument,
  awsXmlElement,
  readRestXmlErrorDocument,
  readWrappedRestXmlErrorDocument,
} from "@nomoss/aws-sdk-core/xml-document";

// Whitespace inside a container with no child elements does not supply a
// member value. Scalar codecs keep the text returned by the XML parser.
// See ../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (XML shape serialization)
// and ../../../node_modules/effect/src/Schema.ts (Trim).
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

// The XML link retains optional keys for HTTP requests. The ISO link exposes
// the same modeled fields to declaration generation without XML wrapper
// elements.
// See refs/effect/packages/effect/src/Schema.ts (declareConstructor, toCodecIso and toCodecStringTree).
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
      toCodecIso: ([type]) =>
        new SchemaAST.Link(type.ast, SchemaTransformation.passthrough()),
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
 * @see ../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (structure serialization)
 * @see ../../../node_modules/effect/src/Schema.ts (toCodecStringTree)
 */
export const awsXmlEmptyStructure = <S extends Schema.Constraint>(schema: S) =>
  xmlEncoded(schema, () =>
    xmlStructure.pipe(Schema.decodeTo(Schema.toCodecStringTree(schema))),
  );

/**
 * CloudFront returns an empty ContentSecurityPolicy element when the policy
 * omits that header. A populated element must supply both the directives and
 * the override flag. Only the XML response can use empty text for absence.
 *
 * @see ../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (ResponseHeadersPolicyContentSecurityPolicy)
 * @see ../../../refs/effect/packages/effect/src/SchemaGetter.ts (transformOptional)
 */
export const awsXmlOptionalStructure = <S extends Schema.Constraint>(
  schema: S,
) =>
  xmlEncoded(schema, () =>
    Schema.optionalKey(Schema.Union([emptyXmlContent, xmlFields])).pipe(
      Schema.decodeTo(Schema.optionalKey(xmlFields), {
        decode: SchemaGetter.transformOptional(
          Option.filter(Schema.is(xmlFields)),
        ),
        encode: SchemaGetter.passthroughSupertype(),
      }),
      Schema.decodeTo(Schema.optionalKey(Schema.toCodecStringTree(schema))),
    ),
  );

/**
 * A list wrapper can contain one child, several children, or no children.
 * A flattened list uses the surrounding member element for every child.
 * The list schema still checks the resulting collection.
 *
 * @see ../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (List serialization)
 * @see ../../../node_modules/effect/src/Schema.ts (ArrayEnsure)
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
 * @see ../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (Map serialization)
 * @see ../../../node_modules/effect/src/Schema.ts (encodeKeys and decodeTo)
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

// Builder only configures a writer. Read-only applications can omit it when
// none of their operations send an XML request body.
// See node_modules/fast-xml-builder/src/fxb.js (Builder).
const xmlWriter = /* @__PURE__ */ new XMLBuilder({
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
 * @see ../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlNamespace)
 * @see ../../../node_modules/effect/src/Schema.ts (decodeTo)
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
 * @see ../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (XML namespaces)
 * @see ../../../node_modules/effect/src/Schema.ts (toCodecStringTree and encodeTo)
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
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (Struct.mapFields)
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
 * @see ../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlName and xmlAttribute)
 * @see ../../../node_modules/effect/src/Schema.ts (encodeKeys and Struct.mapFields)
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
 * @see ../../../refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload trait)
 * @see ../../../node_modules/effect/src/Schema.ts (toCodecStringTree)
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
 * The XML response arrives as text. After parsing the document, the codec
 * validates its members against the operation's modeled output.
 *
 * @see ../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asText)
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
 * @see ../../../refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst (XML shape serialization)
 * @see ../../../node_modules/effect/src/Schema.ts (toCodecStringTree)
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
 * @see ../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)
 * @see ../../../node_modules/effect/src/Schema.ts (decodeTo)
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
