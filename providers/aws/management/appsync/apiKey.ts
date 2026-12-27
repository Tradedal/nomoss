import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { ApiKey, CreateApiKeyRequest } from "@nomoss/aws-sdk/appsync/schemas";
import { Context, Effect, Layer, Option, Schema, Stream } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSApiKeyOutputsSchema as outputs,
  AWSApiKeyRequestSchema as props,
} from "../../generated/resources/appsync/apikey.js";
import { resourceRequest } from "../resourceRequest.js";
import { AppSyncFailure, absent } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    ApiKeyId: Schema.requiredKey(outputs.fields.ApiKeyId).pipe(
      Schema.brand("AppSyncKeyId"),
    ),
    ApiKey: Schema.requiredKey(outputs.fields.ApiKey),
    Arn: Schema.requiredKey(outputs.fields.Arn),
  }),
);
const observation = identity.pipe(
  Schema.fieldsAssign({
    key: Schema.optionalKey(ApiKey),
    apiId: Schema.optionalKey(Schema.String),
  }),
);

/**
 * The AppSyncApiKeyPolicy service uses the credential itself as the ID.
 * Each output containing the ID requires secret storage. Reads search
 * all pages for that ID because descriptions need not be unique. AppSync
 * rounds expiration down to the hour.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (ApiKey, ListApiKeys, UpdateApiKey)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncApiKeyPolicy extends Context.Service<AppSyncApiKeyPolicy>()(
  "@nomoss/aws-provider/management/appsync/apiKey/AppSyncApiKeyPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;
      const target = yield* environment.resolve();
      const declared = (node: ResourceNode) => model.decodeProps(node, props);

      const project = Effect.fnUntraced(function* (apiId: string, key: ApiKey) {
        const id = yield* Effect.fromNullishOr(key.id);
        const Arn = yield* environment.formatArn(target, {
          service: "appsync",
          resource: `apis/${apiId}/apikeys/${id}`,
        });

        return yield* Schema.decodeEffect(identity)({
          ApiKeyId: id,
          ApiKey: id,
          Arn,
        });
      });
      const lookup = Effect.fnUntraced(function* (
        saved: typeof identity.Type,
        node: ResourceNode,
      ) {
        const { ApiId: apiId } = yield* declared(node);

        return yield* client.listApiKeysPages({ apiId }).pipe(
          Stream.flatMap(({ apiKeys }) => Stream.fromIterable(apiKeys ?? [])),
          Stream.filter(({ id }) => id === saved.ApiKeyId),
          Stream.mapEffect((key) =>
            Schema.decodeEffect(observation)({ ...saved, key, apiId }),
          ),
          Stream.runHead,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );
      });
      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ ApiKeyId, ApiKey, Arn }) => ({
            ApiKeyId,
            ApiKey,
            Arn,
          }),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const desired = yield* declared(node);
        const previous = yield* update.pipe(
          Option.map(({ current }) => declared(current)),
          Effect.transposeOption,
        );

        // Only CreateApiKeyRequest defines a seven-day default. The
        // stack cannot restore it by omitting expires on an update.
        // See refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json
        // (CreateApiKeyRequest and UpdateApiKeyRequest) and
        // refs/effect/packages/effect/src/Effect.ts (when).
        const removedExpiry =
          desired.Expires === undefined &&
          Option.exists(previous, (prior) => prior.Expires !== undefined);

        yield* Effect.fail(
          new AppSyncFailure({
            message: "Supply a new Expires value to change the API key expiry.",
          }),
        ).pipe(Effect.when(Effect.succeed(removedExpiry)));

        return yield* Schema.decodeEffect(resourceRequest(CreateApiKeyRequest))(
          desired,
        );
      });

      return lifecycle.direct({
        checkpoint: identity,
        verifyRead: true,
        prepare,
        create: (request) =>
          client.createApiKey(request).pipe(
            Effect.flatMap(({ apiKey }) => Effect.fromNullishOr(apiKey)),
            Effect.flatMap((key) => project(request.apiId, key)),
          ),
        update: (request, saved) =>
          client.updateApiKey({
            ...request,
            id: saved.ApiKeyId,
            description: request.description ?? "",
          }),
        matches: (request, { key }) =>
          key !== undefined &&
          (request.description ?? "") === (key.description ?? "") &&
          (request.expires === undefined ||
            Math.floor(request.expires / 3600) * 3600 === key.expires),
        destroy: ({ ApiKeyId: id }, seen) =>
          Effect.fromNullishOr(seen.apiId).pipe(
            Effect.flatMap((apiId) => client.deleteApiKey({ apiId, id })),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncApiKeyPolicy,
    AppSyncApiKeyPolicy.make,
  );
}
