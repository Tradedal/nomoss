import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import * as Api from "@nomoss/aws-sdk/ssm/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Option, Schema, Stream } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSMaintenanceWindowTargetRequestSchema } from "../../generated/resources/ssm/maintenancewindowtarget.js";
import { containsSettings } from "../resourceRequest.js";

const identity = Schema.Struct({
  WindowId: Api.MaintenanceWindowId.pipe(
    Schema.brand("AwsMaintenanceWindowId"),
  ),
  WindowTargetId: Api.MaintenanceWindowTargetId.pipe(
    Schema.brand("AwsMaintenanceWindowTargetId"),
  ),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    target: Schema.optionalKey(Api.MaintenanceWindowTarget),
  }),
);
const missing = AwsServiceError.hasCode("DoesNotExistException");
const decode = Schema.decodeUnknownEffect(observation);

class WindowTargetTypeChanged extends Data.TaggedError(
  "WindowTargetTypeChanged",
)<{ readonly message: string }> {}

/**
 * The window and target IDs identify a registration. SSM can reject
 * deregistration while a maintenance task still uses the target.
 *
 * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (RegisterTargetWithMaintenanceWindow, DescribeMaintenanceWindowTargets, UpdateMaintenanceWindowTarget, DeregisterTargetFromMaintenanceWindow)
 */
export class SsmMaintenanceWindowTargetPolicy extends Context.Service<SsmMaintenanceWindowTargetPolicy>()(
  "@nomoss/aws-provider/management/ssm/maintenanceWindowTarget/SsmMaintenanceWindowTargetPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeSSMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ WindowId, WindowTargetId }) =>
            client.describeMaintenanceWindowTargetsPages({ WindowId }).pipe(
              Stream.flatMap(({ Targets }) =>
                Stream.fromIterable(Targets ?? []),
              ),
              Stream.filter(
                (target) => target.WindowTargetId === WindowTargetId,
              ),
              Stream.runHead,
              Effect.flatMap(
                Option.match({
                  onNone: () => Effect.succeedNone,
                  onSome: (target) =>
                    decode({ ...target, target }).pipe(Effect.asSome),
                }),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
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
          projectOutputs: ({ WindowId, WindowTargetId }) => ({
            WindowId,
            WindowTargetId,
          }),
        },
        "3 minutes",
      );

      const prepareChange = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSMaintenanceWindowTargetRequestSchema,
        );

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSMaintenanceWindowTargetRequestSchema),
          ),
          Effect.transposeOption,
        );

        const changesType = Option.exists(
          prior,
          (previous) => previous.ResourceType !== props.ResourceType,
        );

        yield* Effect.fail(
          new WindowTargetTypeChanged({
            message:
              "Register a new window target for a different resource type.",
          }),
        ).pipe(Effect.when(Effect.succeed(changesType)));

        return yield* Schema.decodeUnknownEffect(
          Api.RegisterTargetWithMaintenanceWindowRequest,
        )(props);
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare: prepareChange,
        create: (request) =>
          client
            .registerTargetWithMaintenanceWindow(request)
            .pipe(
              Effect.flatMap((result) =>
                decode({ ...result, WindowId: request.WindowId }),
              ),
            ),
        matches: (request, { target }) => containsSettings(request, target),

        update: (request, { WindowTargetId }) =>
          Schema.decodeEffect(Api.UpdateMaintenanceWindowTargetRequest)({
            ...request,
            WindowTargetId,
            Replace: true,
          }).pipe(Effect.flatMap(client.updateMaintenanceWindowTarget)),

        destroy: (id) =>
          client
            .deregisterTargetFromMaintenanceWindow({ ...id, Safe: true })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SsmMaintenanceWindowTargetPolicy,
    SsmMaintenanceWindowTargetPolicy.make,
  );
}
