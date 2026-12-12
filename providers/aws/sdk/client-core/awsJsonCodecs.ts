import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Option from "effect/Option";
import * as Predicate from "effect/Predicate";
import * as Schema from "effect/Schema";
import * as SchemaGetter from "effect/SchemaGetter";
import * as SchemaParser from "effect/SchemaParser";
import { AwsEventPayloadText } from "./awsHttpContract.js";

export {
  awsHttpBlobBody,
  awsHttpBlobRequest,
  awsHttpQueryParams,
  awsHttpRequiredBlobBody,
} from "./awsHttpContract.js";

/**
 * CloudTrail tag keys can contain multibyte characters. This check applies
 * the modeled code point limit alongside each field's own pattern and
 * minimum length.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/constraint-traits.rst (length trait)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (isMaxCodePoints)
 */
export const max128CodePoints = Schema.isMaxCodePoints(128);

/**
 * The awsJsonRpcEmptyOutput schema factory lets a caller treat an empty body
 * and a JSON object as the same successful result for an operation with no
 * modeled output. The caller receives void in either case.
 *
 * @see AWS JSON 1.0, "Empty body serialization"; Effect HttpApiSchema.asText.
 */
export const awsJsonRpcEmptyOutput = (contentType: string) =>
  Schema.Union([
    Schema.Literal(""),
    Schema.fromJsonString(Schema.Struct({})),
  ]).pipe(
    Schema.decodeTo(Schema.Void, {
      decode: SchemaGetter.transform(() => undefined),
      encode: SchemaGetter.transform(() => ""),
    }),
    HttpApiSchema.asText({ contentType }),
  );

/**
 * Each verified frame body must contain JSON that satisfies the event
 * member's schema before the application receives the value.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-json-1_1-protocol.rst (Shape serialization)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString)
 */
export const awsJsonEventPayload = <Payload extends Schema.Top>(
  payload: Payload,
) => AwsEventPayloadText.pipe(Schema.decodeTo(Schema.fromJsonString(payload)));

const NoJsonPayload = /* @__PURE__ */ Schema.Literal("").pipe(
  Schema.decodeTo(Schema.Undefined, {
    decode: SchemaGetter.transform(() => undefined),
    encode: SchemaGetter.transform(() => "" as const),
  }),
);

/**
 * The JSON text codec distinguishes an omitted HTTP payload from a JSON null.
 * An omitted member produces empty text. A present member uses the canonical
 * JSON codec for its modeled fields.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString and toCodecJson)
 */
export const awsJsonPayloadText = <Payload extends Schema.Top>(
  payload: Payload,
) =>
  Schema.Union([
    NoJsonPayload,
    Schema.fromJsonString(Schema.toCodecJson(payload)),
  ]);

/**
 * The optionalRestJsonMember schema omits a null structure member when the
 * HTTP API derives its JSON codec. A stack can omit the same property, but
 * a supplied value must satisfy the modeled type. The isomorphism exposes
 * that type to the declaration compiler before JSON conversion.
 *
 * @see ../../../../refs/smithy/smithy-aws-protocol-tests/model/restJson1/json-structs.smithy (RestJsonDoesntDeserializeNullStructureValues)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Declaration.toCodecJson and Declaration.toCodecIso)
 */
export const optionalRestJsonMember = <Field extends Schema.Top>(
  field: Field,
) =>
  Schema.declareConstructor<Field["Type"], Field["Encoded"], Field["Iso"]>()(
    [field],
    ([member]) => {
      const decode = SchemaParser.decodeUnknownEffect(member);

      return (input, _ast, options) => decode(input, options);
    },
    {
      toCodecIso: ([member]) =>
        Schema.link<Field["Type"]>()(member, {
          decode: SchemaGetter.passthrough(),
          encode: SchemaGetter.passthrough(),
        }),
      toCodecJson: ([member]) =>
        Schema.link<Field["Encoded"]>()(
          Schema.optionalKey(Schema.NullOr(member)),
          {
            decode: SchemaGetter.transformOptional(
              Option.filter(Predicate.isNotNull),
            ),
            encode: SchemaGetter.passthroughSupertype(),
          },
        ),
      toCodecStringTree: ([member]) =>
        Schema.link<Field["Encoded"]>()(Schema.optionalKey(member), {
          decode: SchemaGetter.passthrough(),
          encode: SchemaGetter.passthrough(),
        }),
    },
  );
