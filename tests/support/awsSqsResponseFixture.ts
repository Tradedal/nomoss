import * as Sqs from "@nomoss/aws-sdk/sqs/schemas";
import {
  Boolean as Bool,
  Effect,
  HashMap,
  Match,
  Option,
  Record,
  Ref,
  Schema,
} from "effect";
import type { HttpClientRequest } from "effect/http";

const missing = () =>
  Response.json(
    { __type: "QueueDoesNotExist", message: "Queue absent" },
    { status: 400 },
  );

/**
 * The makeAwsSqsResponseFixture operation lets tests seed a named queue and
 * observe subsequent writes through its URL. A deleted queue disappears from
 * both the name lookup and the attribute read.
 *
 * @see ../../refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (GetQueueUrl and SetQueueAttributes)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (modify)
 */
export const makeAwsSqsResponseFixture = Effect.fn("makeAwsSqsResponseFixture")(
  function* (origin: string, account: string) {
    const queues = yield* Ref.make(
      HashMap.empty<string, Sqs.QueueAttributeMap>(),
    );
    const url = (name: string) => `${origin}/${account}/${name}`;

    const seed = (name: string, attributes: Sqs.QueueAttributeMap) =>
      Ref.update(queues, HashMap.set(url(name), attributes));

    const respond = Effect.fn("AwsSqsResponseFixture.respond")(function* (
      request: HttpClientRequest.HttpClientRequest,
    ) {
      const target = request.headers["x-amz-target"];
      const body = yield* Schema.decodeUnknownEffect(Schema.Uint8Array)(
        Match.value(request.body).pipe(
          Match.tag("Uint8Array", ({ body }) => body),
          Match.orElse(() => undefined),
        ),
      ).pipe(Effect.orDie);

      const decode = <S extends Schema.Constraint>(schema: S) =>
        Schema.decodeUnknownEffect(
          Schema.fromJsonString(Schema.toType(schema)),
        )(new TextDecoder().decode(body)).pipe(Effect.orDie);

      // GetQueueUrl resolves a name in the selected account. All subsequent
      // SQS operations address the queue by the URL returned here.
      return yield* Match.value(target).pipe(
        Match.when("AmazonSQS.GetQueueUrl", () =>
          Effect.gen(function* () {
            const { QueueName, QueueOwnerAWSAccountId } = yield* decode(
              Sqs.GetQueueUrlRequest,
            );
            const QueueUrl = url(QueueName);
            const exists = HashMap.has(yield* Ref.get(queues), QueueUrl);

            return Bool.match(
              exists && (QueueOwnerAWSAccountId ?? account) === account,
              {
                onTrue: () => Response.json({ QueueUrl }),
                onFalse: missing,
              },
            );
          }),
        ),
        Match.when("AmazonSQS.GetQueueAttributes", () =>
          Effect.gen(function* () {
            const { QueueUrl } = yield* decode(Sqs.GetQueueAttributesRequest);

            return Option.match(HashMap.get(yield* Ref.get(queues), QueueUrl), {
              onNone: missing,
              onSome: (Attributes) => Response.json({ Attributes }),
            });
          }),
        ),
        Match.when("AmazonSQS.ListQueueTags", () =>
          Effect.gen(function* () {
            const { QueueUrl } = yield* decode(Sqs.ListQueueTagsRequest);

            return Option.match(HashMap.get(yield* Ref.get(queues), QueueUrl), {
              onSome: () => Response.json({ Tags: {} }),
              onNone: missing,
            });
          }),
        ),
        Match.when("AmazonSQS.SetQueueAttributes", () =>
          Effect.gen(function* () {
            const { QueueUrl, Attributes } = yield* decode(
              Sqs.SetQueueAttributesRequest,
            );

            return yield* Ref.modify(queues, (current) =>
              Option.match(HashMap.get(current, QueueUrl), {
                onNone: () => [missing(), current] as const,
                onSome: (previous) => {
                  const updated = Record.union(
                    previous,
                    Attributes,
                    (_, value) => value,
                  );

                  return [
                    Response.json({}),
                    HashMap.set(current, QueueUrl, updated),
                  ] as const;
                },
              }),
            );
          }),
        ),
        Match.when("AmazonSQS.DeleteQueue", () =>
          Effect.gen(function* () {
            const { QueueUrl } = yield* decode(Sqs.DeleteQueueRequest);

            return yield* Ref.modify(queues, (current) =>
              Option.match(HashMap.get(current, QueueUrl), {
                onSome: () =>
                  [
                    Response.json({}),
                    HashMap.remove(current, QueueUrl),
                  ] as const,
                onNone: () => [missing(), current] as const,
              }),
            );
          }),
        ),
        Match.orElse(() =>
          Effect.die(new Error(`Unexpected SQS request: ${target}`)),
        ),
      );
    });

    return { seed, respond };
  },
);
