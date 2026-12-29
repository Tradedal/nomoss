import * as BigDecimal from "effect/BigDecimal";
import * as Effect from "effect/Effect";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as SchemaIssue from "effect/SchemaIssue";
import * as SchemaTransformation from "effect/SchemaTransformation";
import {
  type AttributeValue,
  MapAttributeValue,
} from "./generated/clients/dynamodb/schemas.js";

export type DynamoDbNumber = number | bigint | BigDecimal.BigDecimal;

export type DynamoDbValue =
  | string
  | DynamoDbNumber
  | boolean
  | null
  | Uint8Array
  | ReadonlySet<string>
  | ReadonlySet<DynamoDbNumber>
  | ReadonlySet<Uint8Array>
  | ReadonlyArray<DynamoDbValue>
  | DynamoDbDocument;

export interface DynamoDbDocument {
  readonly [key: string]: DynamoDbValue;
}

const safeNumber = Schema.Finite.check(
  Schema.makeFilter(
    (value) => !Number.isInteger(value) || Number.isSafeInteger(value),
    { expected: "a finite number with safe integer precision" },
  ),
);

const nativeNumber = Schema.Union([
  safeNumber,
  Schema.BigInt,
  Schema.BigDecimal,
]);

// DynamoDB sends decimal numbers as strings. A JavaScript number is usable
// when its decimal representation preserves the stored value and any integer
// is within the safe integer range.
// See ../../../refs/aws-api-models/models/dynamodb/service/2012-08-10/dynamodb-2012-08-10.json (AttributeValue, N)
// and ../../../node_modules/effect/src/BigDecimal.ts (fromNumber and toNumberUnsafe).
const numberValue = (representation: "lossless" | "number") =>
  Schema.NonEmptyString.pipe(
    Schema.decodeTo(Schema.BigDecimalFromString),
    Schema.decodeTo(
      nativeNumber,
      SchemaTransformation.transformEffect<
        DynamoDbNumber,
        BigDecimal.BigDecimal
      >({
        decode: (decimal, options) => {
          const value = BigDecimal.toNumberUnsafe(decimal);
          const exact =
            Schema.is(safeNumber)(value) &&
            Option.exists(BigDecimal.fromNumber(value), (converted) =>
              BigDecimal.equals(decimal, converted),
            );

          return Match.value({ exact, representation }).pipe(
            Match.when({ exact: true }, () => Effect.succeed(value)),
            Match.when({ representation: "lossless" }, () =>
              Effect.succeed(decimal),
            ),
            Match.orElse(() =>
              Effect.fail(
                new SchemaIssue.InvalidValue(
                  {
                    expected:
                      "a decimal that preserves its value as a JavaScript number",
                  },
                  BigDecimal.format(decimal),
                  options,
                ),
              ),
            ),
          );
        },
        encode: (value) =>
          Effect.succeed(
            Match.value(value).pipe(
              Match.when(Match.number, BigDecimal.fromNumberUnsafe),
              Match.when(Match.bigint, BigDecimal.fromBigInt),
              Match.orElse((decimal) => decimal),
            ),
          ),
      }),
    ),
  );

const attribute = <K extends string, T, E>(
  key: K,
  member: Schema.Codec<T, E>,
) =>
  Schema.Record(Schema.Literal(key), member).pipe(
    Schema.decodeTo(
      Schema.toType(member),
      SchemaTransformation.transform({
        decode: (value) => value[key],
        encode: (value) => Record.singleton(key, value),
      }),
    ),
  );

// DynamoDB represents sets as arrays of distinct attribute strings. Effect's
// ReadonlySet JSON codec handles the array conversion and each member codec.
// See ../../../node_modules/effect/src/Schema.ts (ReadonlySet, toCodecJson).
const setValue = <T>(element: Schema.Codec<T, string>) =>
  Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .pipe(
      Schema.decodeTo(
        Schema.toCodecJson(
          Schema.ReadonlySet(element).check(Schema.isMinSize(1)),
        ),
      ),
    );

/**
 * The dynamoDbDocument codec accepts ordinary string-keyed documents as input
 * for Schema.encodeEffect and returns native values from Schema.decodeEffect.
 * The default representation returns a BigDecimal when a JavaScript number
 * cannot preserve a stored number. Pass "number" to reject such a value at
 * its field path. Use bigint or BigDecimal for precise input numbers.
 *
 * @see ../../../refs/aws-api-models/models/dynamodb/service/2012-08-10/dynamodb-2012-08-10.json (AttributeValue)
 * @see ../../../refs/aws-api-models/models/dynamodb-streams/service/2012-08-10/dynamodb-streams-2012-08-10.json (AttributeValue)
 * @see ../../../node_modules/effect/src/Schema.ts (decodeTo, suspend, Uint8ArrayFromBase64, ReadonlySet)
 */
export const dynamoDbDocument = (
  representation: "lossless" | "number" = "lossless",
): Schema.Codec<DynamoDbDocument, MapAttributeValue> => {
  const number = numberValue(representation);
  const value: Schema.Codec<DynamoDbValue, AttributeValue> = Schema.Union([
    attribute("S", Schema.String),
    attribute("N", number),
    attribute("B", Schema.Uint8ArrayFromBase64),
    attribute("SS", setValue(Schema.String)),
    attribute("NS", setValue(number)),
    attribute("BS", setValue(Schema.Uint8ArrayFromBase64)),
    attribute(
      "M",
      Schema.suspend(
        (): Schema.Codec<DynamoDbDocument, MapAttributeValue> => document,
      ),
    ),
    attribute("L", Schema.Array(Schema.suspend(() => value))),
    attribute(
      "NULL",
      Schema.Literal(true).pipe(
        Schema.decodeTo(
          Schema.Null,
          SchemaTransformation.transform({
            decode: () => null,
            encode: () => true as const,
          }),
        ),
      ),
    ),
    attribute("BOOL", Schema.Boolean),
  ]);

  const document = Schema.Record(
    Schema.String,
    Schema.suspend(() => value),
  ).check(
    Schema.isPropertyNames(Schema.String),
    Schema.makeFilter(
      (record) => {
        const prototype = Object.getPrototypeOf(record);

        return prototype === Object.prototype || prototype === null;
      },
      { expected: "a plain DynamoDB document" },
    ),
  );

  return MapAttributeValue.pipe(Schema.decodeTo(document));
};
