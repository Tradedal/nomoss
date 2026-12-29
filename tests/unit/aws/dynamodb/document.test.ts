import type {
  GetItemOutput,
  PutItemInput,
} from "@nomoss/aws-sdk/dynamodb/schemas";
import { dynamoDbDocument } from "@nomoss/aws-sdk/dynamodb/utils";
import type { StreamRecord } from "@nomoss/aws-sdk/dynamodb-streams/schemas";
import { BigDecimal, DateTime, Schema } from "effect";
import { describe, expect, it } from "vitest";

const document = dynamoDbDocument();
const encode = Schema.encodeSync(document);
const decode = Schema.decodeSync(document);

describe("DynamoDB documents", () => {
  it("converts the same nested document for a write, a read and a stream image", () => {
    const input = {
      name: "oak",
      count: 3,
      details: {
        empty: "",
        active: false,
        note: null,
        children: [{ name: "acorn" }, 2],
        binary: new Uint8Array([0, 255]),
        names: new Set(["oak", "pine"]),
        counts: new Set([1, 2]),
        bytes: new Set([new Uint8Array([1]), new Uint8Array([2])]),
      },
    };

    const Item = encode(input);

    expect(Item).toEqual({
      name: { S: "oak" },
      count: { N: "3" },
      details: {
        M: {
          empty: { S: "" },
          active: { BOOL: false },
          note: { NULL: true },
          children: { L: [{ M: { name: { S: "acorn" } } }, { N: "2" }] },
          binary: { B: "AP8=" },
          names: { SS: ["oak", "pine"] },
          counts: { NS: ["1", "2"] },
          bytes: { BS: ["AQ==", "Ag=="] },
        },
      },
    });

    const request = { TableName: "trees", Item } satisfies PutItemInput;
    const reply = { Item: request.Item } satisfies GetItemOutput;
    const stream = { NewImage: request.Item } satisfies StreamRecord;

    expect(decode(reply.Item)).toEqual(input);
    expect(decode(stream.NewImage)).toEqual(input);
    expect(Object.hasOwn(decode(Item), "missing")).toBe(false);
  });

  it("preserves exact decimal and bigint values and rejects lossy number reads", () => {
    const Item = {
      count: { N: "9007199254740993" },
      fraction: { N: "0.12345678901234567890123456789" },
      numbers: { NS: ["1.5", "9007199254740993"] },
    };

    const result = decode(Item);

    expect(result.count).toEqual(BigDecimal.fromBigInt(9007199254740993n));
    expect(result.fraction).toEqual(
      BigDecimal.fromStringUnsafe(Item.fraction.N),
    );
    const encoded = encode(result);

    expect(encoded.count).toEqual(Item.count);
    expect(encoded.numbers).toEqual(Item.numbers);
    expect(decode(encoded).fraction).toEqual(result.fraction);
    expect(encode({ count: 9007199254740993n })).toEqual({ count: Item.count });
    expect(() => Schema.decodeSync(dynamoDbDocument("number"))(Item)).toThrow(
      /count/,
    );
    expect(() => encode({ count: 9007199254740992 })).toThrow(/count/);
  });

  it.each([
    undefined,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    DateTime.toDateUtc(DateTime.makeUnsafe(0)),
    new Set(),
    new Set([1, "oak"]),
  ])("reports the field path for %s", (unsupported) => {
    const encodeUnknown = Schema.encodeUnknownSync(document);

    expect(() => encodeUnknown({ details: { unsupported } })).toThrow(
      /unsupported/,
    );
  });
});
