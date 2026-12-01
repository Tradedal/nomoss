import { Option, Predicate, Schema, SchemaGetter } from "effect";
import { HttpApiSchema } from "effect/http-api";

export {
  awsHttpBlobBody,
  awsHttpBlobRequest,
  awsHttpQueryParams,
} from "./awsHttpContract.js";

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
 * The optionalRestJsonMember codec lets callers treat explicit null and
 * omission as the same reply for an optional REST JSON structure member.
 * When the caller supplies a value, the original member schema encodes it.
 *
 * @see Smithy protocol tests, RestJsonDoesntDeserializeNullStructureValues; Effect SchemaGetter.transformOptional.
 */
export const optionalRestJsonMember = <Field extends Schema.Top>(
  field: Field,
) =>
  Schema.optionalKey(Schema.NullOr(field)).pipe(
    Schema.decodeTo(Schema.optionalKey(Schema.toType(field)), {
      decode: SchemaGetter.transformOptional((value) =>
        Option.filter(value, Predicate.isNotNull),
      ),
      encode: SchemaGetter.passthroughSupertype(),
    }),
  );
