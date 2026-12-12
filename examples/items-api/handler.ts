import { awsClientFetchLayerFromEnvironment } from "@nomoss/aws-sdk";
import { makeDynamoDBClient } from "@nomoss/aws-sdk/dynamodb";
import type { AttributeValue } from "@nomoss/aws-sdk/dynamodb/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Config, Effect, Match, Option, Schema } from "effect";
import { SecureRandom } from "effect/crypto";

const request = Schema.Struct({
  requestContext: Schema.Struct({
    http: Schema.Struct({
      method: Schema.Literals(["GET", "POST", "PATCH", "DELETE"]),
    }),
  }),
  pathParameters: Schema.optionalKey(
    Schema.Struct({ id: Schema.NonEmptyString }),
  ),
  body: Schema.optionalKey(Schema.String),
});
const decodeItemInput = Schema.decodeUnknownEffect(
  Schema.fromJsonString(
    Schema.Struct({
      name: Schema.Trimmed.check(
        Schema.isMinLength(1),
        Schema.isMaxLength(120),
      ),
    }),
  ),
);
const reply = (statusCode: number, value?: Schema.Json) => {
  const body = Option.match(Option.fromUndefinedOr(value), {
    onNone: () => "",
    onSome: JSON.stringify,
  });

  return { statusCode, headers: { "content-type": "application/json" }, body };
};
const missing = () => reply(404, { error: "Item not found" });
const textValue = (value: AttributeValue | undefined) =>
  Match.value(value).pipe(
    Match.when({ S: Match.string }, ({ S }) => S),
    Match.orElse(() => ""),
  );
const storedItem = (item: Readonly<Record<string, AttributeValue>>) => ({
  itemId: textValue(item.itemId),
  name: textValue(item.name),
});
const findId = (id?: string) =>
  Option.fromUndefinedOr(id).pipe(Effect.fromOption);

const run = Effect.fn("Items.handle")(function* (input: unknown) {
  const event = yield* Schema.decodeUnknownEffect(request)(input);
  const db = yield* makeDynamoDBClient;
  const TableName = yield* Config.NonEmptyString("ITEMS_TABLE");
  const id = event.pathParameters?.id;

  const list = Effect.fnUntraced(function* () {
    return yield* db
      .scan({ TableName, ConsistentRead: true })
      .pipe(
        Effect.map(({ Items = [] }) =>
          reply(200, { items: Items.map(storedItem) }),
        ),
      );
  });
  const create = Effect.fnUntraced(function* () {
    const { name } = yield* decodeItemInput(event.body);
    const random = yield* SecureRandom.SecureRandom;
    const itemId = yield* random.uuidV4();

    yield* db.putItem({
      TableName,
      Item: { itemId: { S: itemId }, name: { S: name } },
    });

    return reply(201, { itemId, name });
  });
  const get = Effect.fnUntraced(function* () {
    const itemId = yield* findId(id);
    const { Item } = yield* db.getItem({
      TableName,
      ConsistentRead: true,
      Key: { itemId: { S: itemId } },
    });

    return Option.match(Option.fromUndefinedOr(Item), {
      onNone: missing,
      onSome: (item) => reply(200, storedItem(item)),
    });
  });
  const update = Effect.fnUntraced(function* () {
    const itemId = yield* findId(id);
    const { name } = yield* decodeItemInput(event.body);

    yield* db.updateItem({
      TableName,
      Key: { itemId: { S: itemId } },
      ConditionExpression: "attribute_exists(itemId)",
      UpdateExpression: "SET #name = :name",
      ExpressionAttributeNames: { "#name": "name" },
      ExpressionAttributeValues: { ":name": { S: name } },
    });

    return reply(204);
  });
  const remove = Effect.fnUntraced(function* () {
    const itemId = yield* findId(id);

    yield* db.deleteItem({
      TableName,
      Key: { itemId: { S: itemId } },
      ConditionExpression: "attribute_exists(itemId)",
    });

    return reply(204);
  });

  return yield* Match.value(event.requestContext.http.method).pipe(
    Match.when("GET", () =>
      Option.match(Option.fromUndefinedOr(id), { onNone: list, onSome: get }),
    ),
    Match.when("POST", create),
    Match.when("PATCH", update),
    Match.when("DELETE", remove),
    Match.exhaustive,
  );
});

export const handler = (input: unknown) =>
  run(input).pipe(
    Effect.catchTags({
      SchemaError: () =>
        Effect.succeed(reply(400, { error: "Invalid request" })),
      NoSuchElementError: () =>
        Effect.succeed(reply(400, { error: "Missing item ID" })),
    }),
    Effect.catchIf(
      AwsServiceError.hasCode("ConditionalCheckFailedException"),
      () => Effect.succeed(missing()),
    ),
    Effect.provide([
      awsClientFetchLayerFromEnvironment,
      SecureRandom.layerWebCrypto,
    ]),
    Effect.runPromise,
  );
