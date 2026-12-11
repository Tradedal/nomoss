import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import * as Xml from "effect/encoding/Xml";
import * as Filter from "effect/Filter";
import { pipe } from "effect/Function";
import * as Match from "effect/Match";
import * as Predicate from "effect/Predicate";
import * as Record from "effect/Record";
import type * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import * as Struct from "effect/Struct";

export const xmlLocalName = (name: string) =>
  name.substring(name.indexOf(":") + 1);

// A list element with only an xmlns or xmlns:xsi declaration still has no
// members. A modeled attribute such as xsi:type remains available to its schema.
// See refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlNamespace).
// See refs/effect/packages/effect/src/encoding/Xml.ts (StartElement attributes).
const xmlNamespaceDeclaration = /^xmlns(?::|$)/;

/**
 * The generated Smithy codecs read one child as a property and repeated
 * siblings as an array. Namespace declarations do not populate the object.
 * A qualified attribute stays available under its modeled name, and
 * character data keeps its original string representation.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (lists and structures)
 * @see ../../../../refs/effect/packages/effect/src/encoding/Xml.ts (Element)
 */
const projectXmlElement = (element: Xml.Element): Schema.Json => {
  const [text, children] = Arr.partition(
    element.children,
    Filter.fromPredicate((child: string | Xml.Element): child is string =>
      Predicate.isString(child),
    ),
  );
  const content = text.join("");
  const fields = pipe(
    element.attributes,
    Record.filter((_, name) => !xmlNamespaceDeclaration.test(name)),
    Record.mapKeys((name) => `@_${name}`),
    Struct.assign(
      pipe(
        children,
        Arr.groupBy(({ name }) => xmlLocalName(name)),
        Record.map(([first, ...rest]) =>
          Arr.match(rest, {
            onEmpty: () => projectXmlElement(first),
            onNonEmpty: () => [
              projectXmlElement(first),
              ...Arr.map(rest, projectXmlElement),
            ],
          }),
        ),
      ),
    ),
  );

  return Match.value({
    hasFields: !Record.isEmptyRecord(fields),
    content,
  }).pipe(
    Match.when({ hasFields: false }, () => content),
    Match.when({ content: "" }, () => fields),
    Match.orElse(() => Record.set(fields, "#text", content)),
  );
};

const decodeXml = Xml.decodeString({ maxDepth: 100, maxTokenSize: Infinity });
const collectXmlRoot = Xml.elements<Xml.XmlError>(["*"], {
  maxElementSize: Infinity,
});

export const readAwsXml = (text: string) =>
  Stream.make(text).pipe(
    Stream.pipeThroughChannel(decodeXml),
    Stream.pipeThroughChannel(collectXmlRoot),
    Stream.runCollect,
    Effect.flatMap((roots) => Effect.fromOption(Arr.head(roots))),
    Effect.map((root) =>
      Record.singleton(xmlLocalName(root.name), projectXmlElement(root)),
    ),
  );
