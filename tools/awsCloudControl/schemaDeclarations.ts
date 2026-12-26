import {
  Array as Arr,
  Boolean as Bool,
  Option,
  Result,
  Schema,
  type SchemaRepresentation,
} from "effect";
import { requireValue } from "../codegen/schemaEmission.js";
import type { SchemaConstructor } from "../codegen/schemaEmitter.js";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import { access, call } from "../codegen/typeScriptNodes.js";

const readXml = Schema.decodeUnknownOption(
  Schema.Struct({
    parameters: Schema.Array(Schema.Json),
    revealCodec: Schema.Boolean,
  }),
);
const readKeys = Schema.decodeUnknownOption(
  Schema.Record(Schema.String, Schema.String),
);

const xml = (name: string): SchemaConstructor => ({
  kind: "call",
  module: "@nomoss/aws-sdk/rest-xml-codecs",
  name,
  emit: (factoryName, child, payload, path) =>
    readXml(payload).pipe(
      requireValue(path, "Invalid XML codec arguments"),
      Result.map(({ parameters, revealCodec }) => {
        const value = call(factoryName, [
          child,
          ...Arr.map(parameters, jsonExpression),
        ]);

        return Bool.match(revealCodec, {
          onTrue: () => call(access("Schema", "revealCodec"), [value]),
          onFalse: () => value,
        });
      }),
    ),
});

/**
 * The representation payload carries the wire arguments already selected by
 * the model reader. The decoded type still comes from the child schema when
 * XML or a form uses different field names.
 *
 * @see ../../refs/effect/packages/effect/src/SchemaRepresentation.ts (Declaration and RepresentationAnnotation)
 * @see ../../refs/effect/packages/effect/src/Schema.ts (encodeKeys and revealCodec)
 */
export const awsSchemaConstructors = {
  AwsDownloadBody: {
    kind: "value",
    module: "@nomoss/aws-sdk-core/model",
    name: "AwsDownloadBody",
  },
  AwsUploadBody: {
    kind: "value",
    module: "@nomoss/aws-sdk-core/model",
    name: "AwsUploadBody",
  },
  awsEventStreamInput: {
    kind: "call",
    module: "@nomoss/aws-sdk-core/event-stream",
    name: "awsEventStreamInput",
  },
  awsXmlEmptyStructure: xml("awsXmlEmptyStructure"),
  awsXmlList: xml("awsXmlList"),
  awsXmlMap: xml("awsXmlMap"),
  awsXmlNamespace: xml("awsXmlNamespace"),
  awsXmlOptionalStructure: xml("awsXmlOptionalStructure"),
  awsXmlStruct: xml("awsXmlStruct"),
  optionalRestJsonMember: {
    kind: "call",
    module: "@nomoss/aws-sdk-core/json-codecs",
    name: "optionalRestJsonMember",
  },
  encodeKeys: {
    kind: "call",
    module: "effect/Schema",
    name: "encodeKeys",
    emit: (factoryName, child, payload, path) =>
      readKeys(payload).pipe(
        requireValue(path, "Invalid form key mapping"),
        Result.map((keys) =>
          call(access(child, "pipe"), [
            call(factoryName, [jsonExpression(keys)]),
          ]),
        ),
      ),
  },
} satisfies Readonly<Record<string, SchemaConstructor>>;

export const awsSchemaDeclaration = (
  id: keyof typeof awsSchemaConstructors,
  child: Option.Option<SchemaRepresentation.Representation>,
  payload: Schema.Json = null,
): SchemaRepresentation.Declaration => ({
  _tag: "Declaration",
  checks: [],
  typeParameters: Option.toArray(child),
  representation: { id, payload },
});
