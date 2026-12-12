import { all, gen, succeed, try as tryEffect } from "effect/Effect";
import { asUint8Array } from "effect/http-api/HttpApiSchema";
import { fromUndefinedOr, match } from "effect/Option";
import { isReadonlyObject } from "effect/Predicate";
import { singleton } from "effect/Record";
import {
  declare,
  decodeTo,
  type Encoder,
  encodeTo,
  Literal,
  optionalKey,
  Record as RecordSchema,
  String as StringSchema,
  toCodecStringTree,
  toType,
  Uint8Array as Uint8ArraySchema,
  Unknown as UnknownSchema,
} from "effect/Schema";
import {
  forbiddenEncoding,
  transform,
  transformEffect,
} from "effect/SchemaGetter";
import { InvalidValue } from "effect/SchemaIssue";
import { decodeUnknownEffect, encodeUnknownEffect } from "effect/SchemaParser";
import { transform as transformSchema } from "effect/SchemaTransformation";
import { assign } from "effect/Struct";

type HttpQuery = Readonly<Record<string, unknown>>;

/**
 * Malformed UTF-8 fails before the JSON or XML decoder reads an event body.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Events)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeTo)
 */
export const AwsEventPayloadText = Uint8ArraySchema.pipe(
  decodeTo(StringSchema, {
    decode: transformEffect((bytes, options) =>
      tryEffect({
        try: () => new TextDecoder("utf-8", { fatal: true }).decode(bytes),
        catch: () =>
          new InvalidValue(
            { message: "Invalid UTF-8 in an AWS event payload" },
            bytes,
            options,
          ),
      }),
    ),
    encode: forbiddenEncoding,
  }),
);

const decodeNamedQuery = decodeUnknownEffect(
  declare(isReadonlyObject, {
    expected: "a record of query parameters",
  }),
);

/**
 * The awsHttpQueryParams codec lets a client send additional query
 * parameters using the operation's modeled map. An `extensions` entry in
 * API Gateway GetExport becomes a query parameter. A named parameter takes
 * precedence when its HTTP name matches a map key.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpQueryParams serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (appendUrlParams)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeTo and toCodecStringTree)
 * @see ../../../../refs/effect/packages/effect/src/SchemaParser.ts (encodeUnknownEffect and decodeUnknownEffect return issues for schema transformations)
 * @see ../../../../refs/effect/packages/effect/src/Predicate.ts (isReadonlyObject)
 */
export const awsHttpQueryParams = <const Member extends string>(
  map: Encoder<Readonly<Partial<Record<Member, HttpQuery | null>>>>,
  member: Member,
  named?: Encoder<HttpQuery>,
) => {
  const query = RecordSchema(StringSchema, UnknownSchema);
  const encodeMap = encodeUnknownEffect(map);
  const encodeNamed = fromUndefinedOr(named).pipe(
    match({
      onNone: () => () => succeed({}),
      onSome: (schema) => encodeUnknownEffect(toCodecStringTree(schema)),
    }),
  );

  return query.pipe(
    encodeTo(query, {
      decode: forbiddenEncoding,
      encode: transformEffect((input, options) =>
        gen(function* () {
          const { mapped, explicit } = yield* all({
            mapped: encodeMap(input, options),
            explicit: encodeNamed(input, options),
          });
          const namedParams = yield* decodeNamedQuery(explicit, options);

          return assign(mapped[member] ?? {}, namedParams);
        }),
      ),
    }),
  );
};

/**
 * The awsHttpBlobRequest codec sends the caller's bytes as the entire body,
 * so SigV4 signs those same bytes. Omitting an optional blob sends an empty
 * body.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asUint8Array)
 */
export const awsHttpBlobRequest = <Input extends Encoder<unknown>>(
  input: Input,
  select: (value: Input["Type"]) => Uint8Array | undefined,
  contentType = "application/octet-stream",
) =>
  toType(input).pipe(
    encodeTo(Uint8ArraySchema, {
      encode: transform((value) => select(value) ?? new Uint8Array()),
      decode: forbiddenEncoding,
    }),
    asUint8Array({ contentType }),
  );

/**
 * The awsHttpBlobBody codec gives a buffered HTTP response its modeled
 * member name. It keeps bytes intact even when AWS labels them as JSON.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload serialization rules)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asUint8Array)
 */
export const awsHttpBlobBody = <const Member extends string>(
  member: Member,
  contentType = "application/octet-stream",
) =>
  Uint8ArraySchema.pipe(
    decodeTo(
      RecordSchema(Literal(member), optionalKey(Uint8ArraySchema)),
      transformSchema({
        decode: (bytes): Readonly<Partial<Record<Member, Uint8Array>>> =>
          singleton(member, bytes),
        encode: (value) => value[member] ?? new Uint8Array(),
      }),
    ),
    asUint8Array({ contentType }),
  );

/**
 * The awsHttpRequiredBlobBody codec keeps an empty byte array as the
 * response member when the service returns an empty body. A caller can read
 * the member without checking whether AWS supplied bytes.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeTo)
 */
export const awsHttpRequiredBlobBody = <const Member extends string>(
  member: Member,
  contentType: string,
) =>
  Uint8ArraySchema.pipe(
    decodeTo(
      RecordSchema(Literal(member), Uint8ArraySchema),
      transformSchema({
        decode: (bytes): Readonly<Record<Member, Uint8Array>> =>
          singleton(member, bytes),
        encode: (value) => value[member],
      }),
    ),
    asUint8Array({ contentType }),
  );

export { AwsHttpVersion } from "./awsHttpVersion.js";
