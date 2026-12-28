import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import * as Api from "@nomoss/aws-sdk/ssm/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ssmResourceTags } from "./resourceTags.js";

const identity = Api.DeleteMaintenanceWindowRequest.mapFields(
  ({ WindowId }) => ({
    WindowId: WindowId.pipe(Schema.brand("AwsMaintenanceWindowId")),
  }),
);

const settingsSchema = Api.CreateMaintenanceWindowRequest.mapFields((fields) =>
  Struct.omit(fields, ["Tags", "ClientToken"]),
);
const sameSettings = Schema.toEquivalence(settingsSchema);

const observation = identity.pipe(
  Schema.fieldsAssign({
    window: Schema.optionalKey(Api.GetMaintenanceWindowResult),
    Tags: Schema.optionalKey(Schema.Array(Api.Tag)),
  }),
);
const missing = AwsServiceError.hasCode("DoesNotExistException");
const decode = Schema.decodeUnknownEffect(observation);

/**
 * A schedule change preserves the window ID and its registered targets.
 *
 * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (CreateMaintenanceWindow, UpdateMaintenanceWindow, GetMaintenanceWindow, DeleteMaintenanceWindow)
 */
export class SsmMaintenanceWindowPolicy extends Context.Service<SsmMaintenanceWindowPolicy>()(
  "@nomoss/aws-provider/management/ssm/maintenanceWindow/SsmMaintenanceWindowPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeSSMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* ssmResourceTags("MaintenanceWindow");

      const observe = Effect.fnUntraced(function* (
        window: Api.GetMaintenanceWindowResult,
      ) {
        const id = yield* Schema.decodeUnknownEffect(identity)(window);

        const Tags = yield* tags.list(id.WindowId);

        return yield* decode({ ...id, window, Tags });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (id) =>
            client.getMaintenanceWindow(id).pipe(
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ WindowId }) =>
              new ResourceIdentityMismatch({
                property: "WindowId",
                expected: WindowId,
                actual: null,
              }),
          },
          projectOutputs: ({ WindowId }) => ({ WindowId }),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const request = yield* model.decodeProps(
          node,
          Api.CreateMaintenanceWindowRequest,
        );

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, Api.CreateMaintenanceWindowRequest),
          ),
          Effect.transposeOption,
        );

        const change = yield* tags.reconcile(
          request.Tags,
          Option.getOrUndefined(prior)?.Tags,
        );

        const settings = Struct.omit(request, ["Tags", "ClientToken"]);

        return { request, change, settings };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          client.createMaintenanceWindow(request).pipe(Effect.flatMap(decode)),
        matches: ({ settings, change }, { window, Tags }) =>
          Option.exists(
            Schema.decodeUnknownOption(settingsSchema)(window),
            (actual) => sameSettings(settings, actual),
          ) && change.matches(Tags ?? []),

        /**
         * Replace clears fields that the declaration dropped. SSM also
         * expects the current enabled state when replacing a schedule.
         *
         * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (UpdateMaintenanceWindowRequest.Replace)
         */
        update: Effect.fnUntraced(function* (
          { settings, change },
          { WindowId, window, Tags },
        ) {
          const request = yield* Schema.decodeEffect(
            Api.UpdateMaintenanceWindowRequest,
          )({
            ...settings,
            WindowId,
            Replace: true,
            Enabled: window?.Enabled,
          });

          yield* client.updateMaintenanceWindow(request);

          yield* change.apply(WindowId, Tags);
        }),

        destroy: (id) =>
          client
            .deleteMaintenanceWindow(id)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SsmMaintenanceWindowPolicy,
    SsmMaintenanceWindowPolicy.make,
  );
}
