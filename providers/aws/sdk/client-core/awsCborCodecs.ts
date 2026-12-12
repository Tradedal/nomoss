import { Encoder } from "cbor-x";
import * as Effect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schema from "effect/Schema";
import * as SchemaGetter from "effect/SchemaGetter";
import * as SchemaIssue from "effect/SchemaIssue";

// RPC v2 structures use ordinary maps and blobs use untagged byte strings.
// The encoder retains tag 1 for Date values, including fractional seconds.
// See cbor-x README (useRecords and tagUint8Array) and
// ../../../../refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst (Shape serialization).
const cbor = new Encoder({ useRecords: false, tagUint8Array: false });

/**
 * Buffered requests and responses carry one CBOR value. The HTTP client
 * signs the encoded bytes and validates decoded fields against the operation
 * schema. Malformed binary data produces a schema issue.
 *
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asUint8Array)
 * @see ../../../../refs/effect/packages/effect/src/SchemaGetter.ts (transformEffect)
 */
export const awsCborPayload = <S extends Schema.Top>(schema: S) =>
  Schema.Uint8Array.pipe(
    Schema.decodeTo(schema, {
      decode: SchemaGetter.transformEffect((bytes, options) =>
        Effect.try({
          try: (): unknown => cbor.decode(bytes),
          catch: () =>
            new SchemaIssue.InvalidValue(
              { expected: "a CBOR document" },
              bytes,
              options,
            ),
        }),
      ),
      encode: SchemaGetter.transformEffect((value, options) =>
        Effect.try({
          try: () => cbor.encode(value),
          catch: () =>
            new SchemaIssue.InvalidValue(
              { expected: "a CBOR value" },
              value,
              options,
            ),
        }),
      ),
    }),
    HttpApiSchema.asUint8Array({ contentType: "application/cbor" }),
  );
