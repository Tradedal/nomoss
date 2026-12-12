import { makeApiGatewayV2Client } from "@nomoss/aws/apigatewayv2";
import {
  CreateModelRequest,
  GetModelResponseContent,
  UpdateModelRequest,
} from "@nomoss/aws/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws/model";
import { Context, Effect, Equal, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSModelRequestSchema } from "../../generated/resources/apigatewayv2/model.js";

const identity = Schema.Struct({
  ApiId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2ApiId")),
  ModelId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2ModelId")),
});
const observation = identity.mapFields(
  Struct.assign({ model: Schema.optionalKey(GetModelResponseContent) }),
);
const missing = AwsServiceError.hasCode("NotFoundException");
const document = Schema.fromJsonString(Schema.JsonObject);

/**
 * The GatewayModelPolicy service manages a WebSocket request model within
 * one API. API Gateway accepts a JSON string and can reformat it on read.
 * Confirmation compares the decoded schema with the declared object.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateModelRequest and GetModelResponse)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString)
 */
export class GatewayModelPolicy extends Context.Service<GatewayModelPolicy>()(
  "@nomoss/aws/management/apigatewayv2/model/GatewayModelPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (key) =>
            gateway.getModel(key).pipe(
              Effect.flatMap((reply) =>
                Schema.decodeUnknownEffect(observation)({
                  ApiId: key.ApiId,
                  ModelId: reply.modelId,
                  model: reply,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.pick(seen, ["ApiId", "ModelId"]),
          ownership: {
            matches: (saved, actual) => saved.ModelId === actual.ModelId,
            onMismatch: ({ ModelId }) =>
              new ResourceIdentityMismatch({
                property: "ModelId",
                expected: ModelId,
                actual: null,
              }),
          },
        },
        "3 minutes",
      );

      const prepare = Effect.fn("GatewayModelPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSModelRequestSchema);
        const schema = yield* Schema.encodeEffect(document)(props.Schema);

        // The model policy sends the same defaults on create and update.
        // A PATCH that omits a withdrawn description would keep the old text.
        const request = yield* Schema.decodeUnknownEffect(CreateModelRequest)({
          ApiId: props.ApiId,
          name: props.Name,
          description: props.Description ?? "",
          contentType: props.ContentType ?? "application/json",
          schema,
        });

        return { request, schema: props.Schema };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          gateway.createModel(request).pipe(
            Effect.flatMap((reply) =>
              Schema.decodeUnknownEffect(identity)({
                ApiId: request.ApiId,
                ModelId: reply.modelId,
              }),
            ),
          ),
        update: ({ request }, saved) =>
          Schema.decodeUnknownEffect(UpdateModelRequest)(
            Struct.assign(request, {
              ApiId: saved.ApiId,
              ModelId: saved.ModelId,
            }),
          ).pipe(Effect.flatMap(gateway.updateModel)),
        matches: ({ request, schema }, { model }) =>
          model?.name === request.name &&
          (model.description ?? "") === request.description &&
          model.contentType === request.contentType &&
          Option.exists(
            Schema.decodeUnknownOption(document)(model.schema),
            (actual) => Equal.equals(schema, actual),
          ),
        destroy: (key) =>
          gateway
            .deleteModel(key)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayModelPolicy,
    GatewayModelPolicy.make,
  );
}
