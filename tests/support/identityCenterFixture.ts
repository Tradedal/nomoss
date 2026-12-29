import {
  AttachManagedPolicyToPermissionSetRequest,
  CreateAccountAssignmentRequest,
} from "@nomoss/aws-sdk/sso-admin/schemas";
import { Array as Arr, Effect, Match, Option, Ref, Schema } from "effect";

export const makeIdentityCenterFixture = Effect.gen(function* () {
  const exists = yield* Ref.make(false);
  const policies = yield* Ref.make<ReadonlyArray<string>>([]);
  const access = yield* Ref.make<ReadonlyArray<string>>([]);
  const grant = yield* Ref.make(Option.none<CreateAccountAssignmentRequest>());
  const failure = yield* Ref.make(false);
  const interrupted = yield* Ref.make(false);
  const PermissionSet = {
    Name: "Reports",
    PermissionSetArn:
      "arn:aws:sso:::permissionSet/ssoins-0123456789abcdef/ps-0123456789abcdef",
  };
  const pending = {
    Status: "IN_PROGRESS",
    RequestId: "12345678-1234-1234-1234-123456789abc",
  };
  const done = { Status: "SUCCEEDED" };

  const respond = Effect.fnUntraced(function* (
    target: string | undefined,
    body: Uint8Array,
  ) {
    const text = new TextDecoder().decode(body);
    const current = yield* Ref.get(policies);
    const assignments = Option.toArray(yield* Ref.get(grant));
    const provision = Ref.set(access, current);
    const valid = yield* Ref.get(exists);
    const policy = Schema.decodeEffect(
      Schema.fromJsonString(AttachManagedPolicyToPermissionSetRequest),
    )(text).pipe(Effect.orDie);
    const CreatePermissionSet = () =>
      Ref.set(exists, true).pipe(Effect.map(() => ({ PermissionSet })));
    const DeletePermissionSet = () =>
      Ref.set(exists, false).pipe(Effect.map(() => ({})));
    const AttachManagedPolicyToPermissionSet = () =>
      policy.pipe(
        Effect.flatMap(({ ManagedPolicyArn }) =>
          Ref.update(policies, Arr.append(ManagedPolicyArn)),
        ),
        Effect.map(() => ({})),
      );
    const DetachManagedPolicyFromPermissionSet = () =>
      policy.pipe(
        Effect.flatMap(({ ManagedPolicyArn }) =>
          Ref.update(
            policies,
            Arr.filter((arn: string) => arn !== ManagedPolicyArn),
          ),
        ),
        Effect.map(() => ({})),
      );
    const CreateAccountAssignment = () =>
      Schema.decodeEffect(
        Schema.fromJsonString(CreateAccountAssignmentRequest),
      )(text).pipe(
        Effect.orDie,
        Effect.flatMap((a) => Ref.set(grant, Option.some(a))),
        Effect.map(() => ({ AccountAssignmentCreationStatus: pending })),
      );
    const DescribeAccountAssignmentCreationStatus = () =>
      provision.pipe(
        Effect.map(() => ({ AccountAssignmentCreationStatus: done })),
      );
    const DescribeAccountAssignmentDeletionStatus = () =>
      Ref.set(grant, Option.none()).pipe(
        Effect.andThen(Ref.set(access, [])),
        Effect.map(() => ({ AccountAssignmentDeletionStatus: done })),
      );
    const DescribePermissionSetProvisioningStatus = () =>
      Ref.getAndSet(failure, false).pipe(
        Effect.flatMap(
          Match.type<boolean>().pipe(
            Match.when(true, () =>
              Effect.succeed({
                PermissionSetProvisioningStatus: {
                  Status: "FAILED",
                  FailureReason: "Account unavailable",
                },
              }),
            ),
            Match.orElse(() =>
              provision.pipe(
                Effect.map(() => ({ PermissionSetProvisioningStatus: done })),
              ),
            ),
          ),
        ),
      );
    const result = yield* Match.value(target).pipe(
      Match.when("SWBExternalService.CreatePermissionSet", CreatePermissionSet),
      Match.when("SWBExternalService.DescribePermissionSet", () =>
        Effect.succeed({ PermissionSet }),
      ),
      Match.when("SWBExternalService.DeletePermissionSet", DeletePermissionSet),
      Match.when("SWBExternalService.ListManagedPoliciesInPermissionSet", () =>
        Effect.succeed({
          AttachedManagedPolicies: Arr.map(current, (Arn) => ({ Arn })),
        }),
      ),
      Match.when(
        "SWBExternalService.AttachManagedPolicyToPermissionSet",
        AttachManagedPolicyToPermissionSet,
      ),
      Match.when(
        "SWBExternalService.DetachManagedPolicyFromPermissionSet",
        DetachManagedPolicyFromPermissionSet,
      ),
      Match.when("SWBExternalService.GetInlinePolicyForPermissionSet", () =>
        Effect.succeed({ InlinePolicy: "" }),
      ),
      Match.when(
        Match.is(
          "SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet",
          "SWBExternalService.GetPermissionsBoundaryForPermissionSet",
          "SWBExternalService.ListTagsForResource",
        ),
        () => Effect.succeed({}),
      ),
      Match.when("SWBExternalService.ListAccountAssignments", () =>
        Effect.succeed({
          AccountAssignments: Arr.map(assignments, (a) => ({
            ...a,
            AccountId: a.TargetId,
          })),
        }),
      ),
      Match.when(
        "SWBExternalService.ListAccountsForProvisionedPermissionSet",
        () =>
          Effect.succeed({
            AccountIds: Arr.map(assignments, (a) => a.TargetId),
          }),
      ),
      Match.when(
        "SWBExternalService.CreateAccountAssignment",
        CreateAccountAssignment,
      ),
      Match.when(
        "SWBExternalService.DescribeAccountAssignmentCreationStatus",
        DescribeAccountAssignmentCreationStatus,
      ),
      Match.when("SWBExternalService.DeleteAccountAssignment", () =>
        Effect.succeed({ AccountAssignmentDeletionStatus: pending }),
      ),
      Match.when(
        "SWBExternalService.DescribeAccountAssignmentDeletionStatus",
        DescribeAccountAssignmentDeletionStatus,
      ),
      Match.when("SWBExternalService.ProvisionPermissionSet", () =>
        Effect.succeed({ PermissionSetProvisioningStatus: pending }),
      ),
      Match.when(
        "SWBExternalService.DescribePermissionSetProvisioningStatus",
        DescribePermissionSetProvisioningStatus,
      ),
      Match.orElse(() =>
        Effect.die(
          new Error(`Unexpected Identity Center operation: ${target}`),
        ),
      ),
    );
    const lost = yield* Ref.getAndSet(interrupted, false).pipe(
      Effect.when(
        Effect.succeed(
          target ===
            "SWBExternalService.DescribeAccountAssignmentCreationStatus",
        ),
      ),
    );
    return Match.value({
      target,
      valid,
      lost: Option.contains(lost, true),
    }).pipe(
      Match.when({ lost: true }, () =>
        Response.json(
          { __type: "AccessDeniedException", Message: "Status unavailable" },
          {
            status: 403,
            headers: { "x-amzn-errortype": "AccessDeniedException" },
          },
        ),
      ),
      Match.when(
        { target: "SWBExternalService.DescribePermissionSet", valid: false },
        () =>
          Response.json(
            {
              __type: "ResourceNotFoundException",
              Message: "Permission set removed",
            },
            {
              status: 400,
              headers: { "x-amzn-errortype": "ResourceNotFoundException" },
            },
          ),
      ),
      Match.orElse(() => Response.json(result)),
    );
  });
  return {
    respond,
    access: Ref.get(access),
    failNextRollout: Ref.set(failure, true),
    interruptStatus: Ref.set(interrupted, true),
  };
});
