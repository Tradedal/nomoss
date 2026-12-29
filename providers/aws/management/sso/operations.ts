import {
  type AccountAssignmentOperationStatus,
  UUId,
} from "@nomoss/aws-sdk/sso-admin/schemas";
import { Data, Effect, flow, Schema } from "effect";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";

export class IdentityCenterMismatch extends Data.TaggedError(
  "IdentityCenterMismatch",
)<{
  readonly message: string;
}> {}

export const receipt = Schema.Struct({
  RequestId: UUId.pipe(Schema.brand("IdentityCenterRequestId")),
});

/**
 * AWS accepts an assignment or provisioning request before the account role
 * changes. A terminal failure includes the reason that the stack must report.
 *
 * @see ../../../../refs/aws-api-models/models/sso-admin/service/2020-07-20/sso-admin-2020-07-20.json (DescribeAccountAssignmentCreationStatus, DescribeAccountAssignmentDeletionStatus and DescribePermissionSetProvisioningStatus)
 */
export const makeWaitForOperation = Effect.gen(function* () {
  const stabilization = yield* ResourceStabilization;
  return flow(
    stabilization.waitFor(
      (state: AccountAssignmentOperationStatus | undefined) =>
        state?.Status !== "IN_PROGRESS",
      "10 minutes",
    ),
    Effect.filterOrFail(
      (status: AccountAssignmentOperationStatus | undefined) =>
        status?.Status === "SUCCEEDED",
      (status) =>
        new IdentityCenterMismatch({
          message:
            status?.FailureReason ??
            "Identity Center did not confirm the request.",
        }),
    ),
  );
});
