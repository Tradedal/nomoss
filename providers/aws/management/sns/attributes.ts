import type {
  SubscriptionAttributesMap,
  TopicAttributesMap,
} from "@nomoss/aws-sdk/sns/schemas";
import { Effect, Option, Record, Schema } from "effect";

const document = Schema.fromJsonString(Schema.JsonObject);
const parse = Schema.decodeOption(document);
const json = Schema.encodeEffect(document);
const sameDocument = Schema.toEquivalence(document);

/**
 * The SNS attribute maps carry JSON documents and booleans as strings.
 * The generated resource schemas also accept documents as JSON text.
 *
 * @see ../../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (SubscribeInput and CreateTopicInput)
 */
export const encodeAttributes = (properties: Schema.JsonObject) =>
  Effect.forEach(Record.toEntries(properties), ([key, value]) =>
    Schema.decodeUnknownOption(Schema.JsonObject)(value).pipe(
      Option.match({
        onSome: (object) => json(object),
        onNone: () => Effect.succeed(String(value)),
      }),
      Effect.map((encoded) => [key, encoded] as const),
    ),
  ).pipe(Effect.map(Record.fromEntries));

/**
 * SNS leaves omitted attributes unchanged. Only settings withdrawn by
 * this stack receive their service defaults.
 *
 * @see ../../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (SetSubscriptionAttributes and SetTopicAttributes)
 */
export const reconcileAttributes = (
  desired: TopicAttributesMap | SubscriptionAttributesMap,
  previous: TopicAttributesMap | SubscriptionAttributesMap,
  defaults: Readonly<Record<string, string>>,
) => {
  const resets = Record.map(
    Record.filter(previous, (_, key) => !Record.has(desired, key)),
    (_, key) => defaults[key] ?? "",
  );
  const expected = { ...resets, ...desired };

  const changes = (actual: Readonly<Record<string, string>>) =>
    Record.filter(expected, (value, key) => {
      const observed = actual[key] ?? defaults[key] ?? "";

      return (
        value !== observed &&
        !Option.exists(parse(value), (object) =>
          Option.exists(parse(observed), (result) =>
            sameDocument(object, result),
          ),
        )
      );
    });

  return {
    changes,
    matches: (actual: Readonly<Record<string, string>>) =>
      Record.isEmptyRecord(changes(actual)),
  };
};
