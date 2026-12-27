import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import type { FunctionConfiguration } from "@nomoss/aws-sdk/appsync/schemas";
import { Context, Effect, Layer, Schema } from "effect";
import {
  AWSFunctionConfigurationOutputsSchema as outputs,
  AWSFunctionConfigurationRequestSchema as props,
} from "../../generated/resources/appsync/functionconfiguration.js";
import { containsSettings } from "../resourceRequest.js";
import { appSyncText, functionConfiguration } from "./requests.js";
import { appSyncResource } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    FunctionArn: Schema.requiredKey(outputs.fields.FunctionArn),
    FunctionId: Schema.requiredKey(outputs.fields.FunctionId).pipe(
      Schema.brand("AppSyncFunctionId"),
    ),
  }),
);
const project = (fn: FunctionConfiguration) =>
  Schema.decodeUnknownEffect(identity)({
    FunctionId: fn.functionId,
    FunctionArn: fn.functionArn,
  });

/**
 * A pipeline refers to a function by ID. Editing its code or
 * changing its data source keeps the ID used by existing resolvers.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (GetFunction, UpdateFunction, DeleteFunction)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncFunctionConfigurationPolicy extends Context.Service<AppSyncFunctionConfigurationPolicy>()(
  "@nomoss/aws-provider/management/appsync/functionConfiguration/AppSyncFunctionConfigurationPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const text = yield* appSyncText;
      const read = Effect.fnUntraced(function* (
        { FunctionId: functionId }: typeof identity.Type,
        { ApiId: apiId }: typeof props.Type,
      ) {
        const result = yield* client.getFunction({ apiId, functionId });
        const reply = yield* Effect.fromNullishOr(result.functionConfiguration);
        const saved = yield* project(reply);

        return { outputs: saved, reply: { maxBatchSize: 0, ...reply, apiId } };
      });
      const { settings, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) =>
          a.FunctionId === b.FunctionId && a.FunctionArn === b.FunctionArn,
      );
      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node, update) =>
          settings(node, update, { MaxBatchSize: 0 }).pipe(
            Effect.flatMap(text.templates),
            Effect.flatMap(Schema.decodeUnknownEffect(functionConfiguration)),
          ),
        create: (request) =>
          client.createFunction(request).pipe(
            Effect.flatMap(({ functionConfiguration }) =>
              Effect.fromNullishOr(functionConfiguration),
            ),
            Effect.flatMap(project),
          ),
        update: (request, { FunctionId: functionId }) =>
          client.updateFunction({ ...request, functionId }),
        matches: (request, { reply }) => containsSettings(request, reply),
        destroy: ({ FunctionId: functionId }, seen) =>
          Effect.fromNullishOr(seen.reply).pipe(
            Effect.flatMap(({ apiId }) =>
              client.deleteFunction({ apiId, functionId }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncFunctionConfigurationPolicy,
    AppSyncFunctionConfigurationPolicy.make,
  );
}
