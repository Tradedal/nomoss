import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import * as Api from "@nomoss/aws-sdk/ssm/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSMaintenanceWindowTaskRequestSchema } from "../../generated/resources/ssm/maintenancewindowtask.js";
import { containsSettings } from "../resourceRequest.js";

const identity = Schema.Struct({
  WindowId: Api.MaintenanceWindowId.pipe(
    Schema.brand("AwsMaintenanceWindowId"),
  ),
  WindowTaskId: Api.MaintenanceWindowTaskId.pipe(
    Schema.brand("AwsMaintenanceWindowTaskId"),
  ),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    task: Schema.optionalKey(Api.GetMaintenanceWindowTaskResult),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("DoesNotExistException");

const registration = Api.RegisterTaskWithMaintenanceWindowRequest.mapFields(
  (fields) => ({
    ...fields,
    TaskInvocationParameters: Schema.optionalKey(
      Api.MaintenanceWindowTaskInvocationParameters.pipe(
        Schema.encodeKeys({
          Automation: "MaintenanceWindowAutomationParameters",
          Lambda: "MaintenanceWindowLambdaParameters",
          RunCommand: "MaintenanceWindowRunCommandParameters",
          StepFunctions: "MaintenanceWindowStepFunctionsParameters",
        }),
      ),
    ),
  }),
);

/**
 * A task belongs to one window. SSM assigns its task ID on registration.
 * A replacement update clears optional settings removed from the declaration
 * while keeping that registration and its task ID.
 *
 * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (RegisterTaskWithMaintenanceWindow, GetMaintenanceWindowTask, UpdateMaintenanceWindowTaskRequest.Replace, DeregisterTaskFromMaintenanceWindow)
 */
export class SsmMaintenanceWindowTaskPolicy extends Context.Service<SsmMaintenanceWindowTaskPolicy>()(
  "@nomoss/aws-provider/management/ssm/maintenanceWindowTask/SsmMaintenanceWindowTaskPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeSSMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (id) =>
            client.getMaintenanceWindowTask(id).pipe(
              Effect.flatMap((task) => decode({ ...task, task })),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ WindowTaskId }) =>
              new ResourceIdentityMismatch({
                property: "WindowTaskId",
                expected: WindowTaskId,
                actual: null,
              }),
          },
          projectOutputs: ({ WindowId, WindowTaskId }) => ({
            WindowId,
            WindowTaskId,
          }),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSMaintenanceWindowTaskRequestSchema,
        );

        return yield* Schema.decodeUnknownEffect(registration)(props);
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: (request) =>
          client
            .registerTaskWithMaintenanceWindow(request)
            .pipe(
              Effect.flatMap(({ WindowTaskId }) =>
                decode({ WindowId: request.WindowId, WindowTaskId }),
              ),
            ),
        matches: (request, { task }) => containsSettings(request, task),

        update: (request, { WindowTaskId }) =>
          Schema.decodeEffect(Api.UpdateMaintenanceWindowTaskRequest)({
            ...request,
            WindowTaskId,
            Replace: true,
          }).pipe(Effect.flatMap(client.updateMaintenanceWindowTask)),

        destroy: (id) =>
          client
            .deregisterTaskFromMaintenanceWindow(id)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SsmMaintenanceWindowTaskPolicy,
    SsmMaintenanceWindowTaskPolicy.make,
  );
}
