import {
  CreateModelRequest,
  GetModelResponseContent,
  UpdateModelRequest,
} from "@nomoss/aws/apigatewayv2/schemas";
import { awsJsonEventPayload } from "@nomoss/aws/json-codecs";
import {
  Boolean as Bool,
  Effect,
  HashMap,
  Match,
  Number as Num,
  Option,
  Ref,
  Schema,
  String as Str,
  Struct,
} from "effect";
import { type HttpClientRequest, HttpServerResponse } from "effect/http";

const collection = Schema.Tuple([
  Schema.Literal(""),
  Schema.Literal("v2"),
  Schema.Literal("apis"),
  Schema.NonEmptyString,
  Schema.Literal("models"),
]);

const member = Schema.Tuple([...collection.elements, Schema.NonEmptyString]);

const decodeCreate = Schema.decodeEffect(
  awsJsonEventPayload(CreateModelRequest.mapFields(Struct.omit(["ApiId"]))),
);

const decodeUpdate = Schema.decodeEffect(
  awsJsonEventPayload(
    UpdateModelRequest.mapFields(Struct.omit(["ApiId", "ModelId"])),
  ),
);

const reply = HttpServerResponse.schemaJson(GetModelResponseContent);

const rejected = (code: string, status: number) =>
  HttpServerResponse.json(
    { message: code },
    { status, headers: { "x-amzn-errortype": code } },
  );

const missing = rejected("NotFoundException", 404);

/**
 * The makeAwsApiGatewayResponseFixture operation lets a test interrupt the
 * first read after API Gateway accepts a model. A second create with the
 * same name in that API conflicts, so recovery requires the saved model ID.
 *
 * @see ../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateModel and GetModel)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (getAndSet and modify)
 */
export const makeAwsApiGatewayResponseFixture = Effect.gen(function* () {
  const models = yield* Ref.make(
    HashMap.empty<string, GetModelResponseContent>(),
  );
  const sequence = yield* Ref.make(0);
  const rejectRead = yield* Ref.make(false);

  const create = Effect.fn("ApiGatewayFixture.create")(function* (
    path: string,
    body: Uint8Array,
  ) {
    const input = yield* decodeCreate(body);
    const id = yield* Ref.updateAndGet(sequence, Num.increment);
    const model = Struct.assign(input, { modelId: `model${id}` });

    return yield* Ref.modify(models, (current) => {
      const duplicate = HashMap.some(
        current,
        (saved, key) =>
          Str.startsWith(key, `${path}/`) && saved.name === input.name,
      );

      return Bool.match(duplicate, {
        onTrue: () => [rejected("ConflictException", 409), current] as const,
        onFalse: () =>
          [
            reply(model, { status: 201 }),
            HashMap.set(current, `${path}/${model.modelId}`, model),
          ] as const,
      });
    }).pipe(Effect.flatten);
  });

  const read = Effect.fn("ApiGatewayFixture.read")(function* (path: string) {
    const denied = yield* Ref.getAndSet(rejectRead, false);
    const current = yield* Ref.get(models);

    return yield* Bool.match(denied, {
      onTrue: () => rejected("AccessDeniedException", 403),
      onFalse: () =>
        Option.match(HashMap.get(current, path), {
          onNone: () => missing,
          onSome: (model) => reply(model),
        }),
    });
  });

  const update = Effect.fn("ApiGatewayFixture.update")(function* (
    path: string,
    body: Uint8Array,
  ) {
    const change = yield* decodeUpdate(body);

    return yield* Ref.modify(models, (current) =>
      Option.match(HashMap.get(current, path), {
        onNone: () => [missing, current] as const,
        onSome: (previous) => {
          const model = Struct.assign(previous, change);

          // UpdateModel returned 201 for a live WebSocket API. The generated
          // client uses the correction in tools/awsServiceResources/sources/apigatewayv2.json
          // (apigatewayv2-update-model-status).
          return [
            reply(model, { status: 201 }),
            HashMap.set(current, path, model),
          ] as const;
        },
      }),
    ).pipe(Effect.flatten);
  });

  const remove = (path: string) =>
    Ref.modify(models, (current) =>
      Bool.match(HashMap.has(current, path), {
        onTrue: () =>
          [
            Effect.succeed(HttpServerResponse.empty({ status: 204 })),
            HashMap.remove(current, path),
          ] as const,
        onFalse: () => [missing, current] as const,
      }),
    ).pipe(Effect.flatten);

  /**
   * The respond method accepts POST on the API's model collection. Reads,
   * edits and deletions require a model ID in that same API.
   *
   * @see ../../refs/effect/packages/effect/src/Match.ts (when)
   * @see ../../refs/effect/packages/effect/src/http/HttpServerResponse.ts (schemaJson and toWeb)
   */
  const respond = Effect.fn("ApiGatewayFixture.respond")(
    (request: HttpClientRequest.HttpClientRequest, url: URL) => {
      const path = url.pathname;
      const segments = Str.split(path, "/");

      return Match.value({
        method: request.method,
        collection: Schema.is(collection)(segments),
        member: Schema.is(member)(segments),
        body: request.body,
      }).pipe(
        Match.when(
          {
            method: "POST",
            collection: true,
            body: { _tag: "Uint8Array" },
          },
          ({ body }) => create(path, body.body),
        ),
        Match.when({ method: "GET", member: true }, () => read(path)),
        Match.when(
          {
            method: "PATCH",
            member: true,
            body: { _tag: "Uint8Array" },
          },
          ({ body }) => update(path, body.body),
        ),
        Match.when({ method: "DELETE", member: true }, () => remove(path)),
        Match.orElse(() =>
          Effect.die(
            new Error(
              `Unexpected API Gateway request: ${request.method} ${path}`,
            ),
          ),
        ),
        Effect.map(HttpServerResponse.toWeb),
        Effect.orDie,
      );
    },
  );

  return { respond, rejectNextModelRead: Ref.set(rejectRead, true) };
});
