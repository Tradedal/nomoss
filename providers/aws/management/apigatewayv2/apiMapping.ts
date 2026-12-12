import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  CreateApiMappingRequest,
  GetApiMappingResponseContent,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema, Stream, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSApiMappingRequestSchema } from "../../generated/resources/apigatewayv2/apimapping.js";

const identity = Schema.Struct({
  DomainName: Schema.NonEmptyString,
  ApiMappingId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiMappingId")),
});

const observation = identity.mapFields(
  Struct.assign({ Mapping: Schema.optionalKey(GetApiMappingResponseContent) }),
);
const decode = Schema.decodeUnknownEffect(observation);
const absent = AwsServiceError.hasCode("NotFoundException");

/**
 * The mapping ID identifies a path on one custom domain. Changing the API,
 * stage, or path can keep that ID. Moving to another domain creates a new
 * mapping before the stack removes the original.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdateApiMapping)
 */
export class ApiMappingPolicy extends Context.Service<ApiMappingPolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/apiMapping/ApiMappingPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;

      const lookup = (key: typeof identity.Type) =>
        gateway.getApiMapping(key).pipe(
          Effect.flatMap((Mapping) =>
            decode({ ...key, ApiMappingId: Mapping.apiMappingId, Mapping }),
          ),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["ApiMappingId", "DomainName"]),
        },
        "3 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSApiMappingRequestSchema).pipe(
          Effect.map(
            Struct.renameKeys({
              ApiId: "apiId",
              Stage: "stage",
              ApiMappingKey: "apiMappingKey",
            }),
          ),
          Effect.flatMap(Schema.decodeUnknownEffect(CreateApiMappingRequest)),
        );

      const matches = (
        desired: CreateApiMappingRequest,
        observed: typeof observation.Type,
      ) =>
        observed.Mapping?.apiId === desired.apiId &&
        observed.Mapping.stage === desired.stage &&
        (observed.Mapping.apiMappingKey ?? "") ===
          (desired.apiMappingKey ?? "");

      const create = Effect.fn("ApiMapping.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed } = yield* lifecycle.create(
          node,
          gateway.createApiMapping(desired).pipe(
            Effect.flatMap((response) =>
              decode({
                DomainName: desired.DomainName,
                ApiMappingId: response.apiMappingId,
              }),
            ),
          ),
          {
            checkpoint: observation,
            matches: (_, actual) => matches(desired, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("ApiMapping.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);

        const { ApiMappingId, DomainName } =
          yield* lifecycle.readForUpdate(current);

        yield* gateway.updateApiMapping({
          ApiMappingId,
          DomainName,
          apiId: desired.apiId,
          stage: desired.stage,
          apiMappingKey: desired.apiMappingKey ?? "",
        });

        const observations = yield* lifecycle.observeUpdate(node, {
          ApiMappingId,
          DomainName,
        });

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        gateway
          .deleteApiMapping(identity)
          .pipe(Effect.catchIf(absent, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(ApiMappingPolicy, ApiMappingPolicy.make);
}
