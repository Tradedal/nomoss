import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  CreateServiceLinkedRoleRequest,
  type GetServiceLinkedRoleDeletionStatusResponse,
  Role,
} from "@nomoss/aws-sdk/iam/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Schema, Struct } from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";

const identity = Schema.Struct({
  RoleName: Role.fields.RoleName.pipe(Schema.brand("IamServiceLinkedRoleName")),
  RoleId: Role.fields.RoleId.pipe(Schema.brand("IamServiceLinkedRoleId")),
});
const observation = identity.pipe(
  Schema.fieldsAssign(Struct.pick(Role.fields, ["Description"])),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("NoSuchEntity");

class ServiceLinkedRoleOwnershipConflict extends Data.TaggedError(
  "ServiceLinkedRoleOwnershipConflict",
)<{ readonly roleName: string }> {
  override get message() {
    return `IAM reports a different role ID for ${this.roleName}.`;
  }
}

class ServiceLinkedRoleDeletionFailed extends Data.TaggedError(
  "ServiceLinkedRoleDeletionFailed",
)<{
  readonly roleName: string;
  readonly task: GetServiceLinkedRoleDeletionStatusResponse;
}> {
  override get message() {
    return (
      this.task.Reason?.Reason ??
      `IAM could not remove the service-linked role ${this.roleName}.`
    );
  }
}

/**
 * IAM assigns the role name and lets the linked service block deletion
 * while resources still depend on it. Teardown reports the deletion task's
 * reason and retains the role for a retry when IAM rejects deletion.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreateServiceLinkedRole, DeleteServiceLinkedRole and GetServiceLinkedRoleDeletionStatus)
 */
export class ServiceLinkedRolePolicy extends Context.Service<ServiceLinkedRolePolicy>()(
  "@nomoss/aws-provider/management/iam/serviceLinkedRole/ServiceLinkedRolePolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ RoleName }) =>
            iam.getRole({ RoleName }).pipe(
              Effect.flatMap(({ Role }) => decode(Role)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.omit(seen, ["Description"]),
          ownership: {
            matches: (saved, seen) => saved.RoleId === seen.RoleId,
            onMismatch: ({ RoleName }) =>
              new ServiceLinkedRoleOwnershipConflict({ roleName: RoleName }),
          },
        },
        "3 minutes",
      );

      const destroy = Effect.fn("ServiceLinkedRole.destroy")(
        function* ({ RoleName }: typeof identity.Type) {
          const { DeletionTaskId } = yield* iam.deleteServiceLinkedRole({
            RoleName,
          });

          const task = yield* iam
            .getServiceLinkedRoleDeletionStatus({ DeletionTaskId })
            .pipe(
              stabilization.waitFor(
                ({ Status }) => Status === "SUCCEEDED" || Status === "FAILED",
                "3 minutes",
              ),
            );

          yield* new ServiceLinkedRoleDeletionFailed({
            roleName: RoleName,
            task,
          }).pipe(Effect.when(Effect.succeed(task.Status === "FAILED")));
        },
        Effect.catchIf(missing, () => Effect.void),
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          model.decodeProps(node, CreateServiceLinkedRoleRequest),
        create: (request) =>
          iam
            .createServiceLinkedRole(request)
            .pipe(Effect.flatMap(({ Role }) => decode(Role))),
        update: ({ Description }, { RoleName }) =>
          iam.updateRoleDescription({
            RoleName,
            Description: Description ?? "",
          }),
        matches: ({ Description }, observed) =>
          (Description ?? "") === (observed.Description ?? ""),
        destroy,
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    ServiceLinkedRolePolicy,
    ServiceLinkedRolePolicy.make,
  );
}
