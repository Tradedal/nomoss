import { makeSSOAdminClient } from "@nomoss/aws-sdk/sso-admin";
import {
  InstanceArn,
  PermissionSetArn,
  PrincipalId,
  PrincipalType,
  TargetId,
  TargetType,
} from "@nomoss/aws-sdk/sso-admin/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  Stream,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceCommandRemoval,
} from "nomoss/core/resource/resourceCommandPolicy";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSAssignmentRequestSchema } from "../../generated/resources/sso/assignment.js";
import { makeAwsCreateAttempt } from "../createAttempt.js";
import {
  IdentityCenterMismatch,
  makeWaitForOperation,
  receipt,
} from "./operations.js";

export const assignmentIdentity = Schema.Struct({
  InstanceArn: InstanceArn.pipe(Schema.brand("IdentityCenterInstanceArn")),
  PermissionSetArn: PermissionSetArn.pipe(Schema.brand("PermissionSetArn")),
  PrincipalId: PrincipalId.pipe(Schema.brand("IdentityCenterPrincipalId")),
  PrincipalType,
  TargetType,
  TargetId: TargetId.pipe(Schema.brand("IdentityCenterTargetId")),
});

const uncertain = () =>
  new AssignmentSubmissionUnknown({
    message:
      "The stack cannot confirm which assignment request AWS accepted. Check the original request before submitting another.",
  });

class AssignmentSubmissionUnknown extends Data.TaggedError(
  "AssignmentSubmissionUnknown",
)<{ readonly message: string }> {}

const missing = AwsServiceError.hasCode("ResourceNotFoundException");

export const makeAssignmentLookup = Effect.gen(function* () {
  const sso = yield* makeSSOAdminClient;
  return Effect.fn("IdentityCenter.lookupAssignment")(function* (
    key: typeof assignmentIdentity.Type,
  ) {
    return yield* sso
      .listAccountAssignmentsPages({
        InstanceArn: key.InstanceArn,
        AccountId: key.TargetId,
        PermissionSetArn: key.PermissionSetArn,
      })
      .pipe(
        Stream.filter(({ AccountAssignments }) =>
          Arr.some(
            AccountAssignments ?? [],
            (a) =>
              a.AccountId === key.TargetId &&
              a.PermissionSetArn === key.PermissionSetArn &&
              a.PrincipalId === key.PrincipalId &&
              a.PrincipalType === key.PrincipalType,
          ),
        ),
        Stream.runHead,
        Effect.map(Option.map(() => key)),
        Effect.catchIf(missing, () =>
          Effect.succeed(Option.none<typeof assignmentIdentity.Type>()),
        ),
      );
  });
});

/**
 * Every assignment field identifies the grant. A change creates a new grant
 * before removing the old one. An existing grant needs explicit adoption.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-sso-assignment.json (createOnlyProperties)
 * @see ../../../../refs/aws-api-models/models/sso-admin/service/2020-07-20/sso-admin-2020-07-20.json (ListAccountAssignments, CreateAccountAssignment and DeleteAccountAssignment)
 */
export class AssignmentPolicy extends Context.Service<AssignmentPolicy>()(
  "@nomoss/aws-provider/management/sso/assignment/AssignmentPolicy",
  {
    make: Effect.gen(function* () {
      const sso = yield* makeSSOAdminClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const lookup = yield* makeAssignmentLookup;
      const wait = yield* makeWaitForOperation;
      const attempt = yield* makeAwsCreateAttempt(uncertain);
      const lifecycle = resources.forResource(
        { identity: assignmentIdentity, lookup },
        "5 minutes",
      );

      return lifecycle.direct({
        checkpoint: assignmentIdentity,
        verifyRead: true,
        prepare: (node: ResourceNode) =>
          model.decodeProps(node, AWSAssignmentRequestSchema).pipe(
            Effect.flatMap(Schema.decodeEffect(assignmentIdentity)),
            Effect.map((key) => ({ node, key })),
          ),
        definitiveRejection: (error) =>
          error._tag === "IdentityCenterMismatch" ||
          AwsServiceError.hasCode("ConflictException")(error),
        create: Effect.fnUntraced(function* ({ node, key }) {
          const creation = yield* ResourceCommandCreation.pipe(
            Effect.flatMap((context) => Effect.fromOption(context, uncertain)),
          );
          const saved = yield* attempt(node, key);
          const submit = Effect.fnUntraced(function* () {
            yield* Effect.fail(uncertain()).pipe(
              Effect.when(Effect.succeed(saved.replay)),
            );
            const owner = yield* creation.findOwner((candidate) =>
              Option.contains(
                Schema.decodeUnknownOption(assignmentIdentity)(
                  candidate.outputs,
                ),
                key,
              ),
            );
            const existing = yield* lookup(key);
            yield* Effect.fail(
              new IdentityCenterMismatch({
                message:
                  "The account assignment already exists or belongs to another stack.",
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(Option.isSome(owner) || Option.isSome(existing)),
              ),
            );

            yield* saved.record;
            return yield* Effect.uninterruptibleMask((restore) =>
              restore(sso.createAccountAssignment(key)).pipe(
                Effect.flatMap((result) =>
                  Schema.decodeUnknownEffect(receipt)(
                    result.AccountAssignmentCreationStatus,
                  ),
                ),
                Effect.tap(creation.recordReceipt),
              ),
            );
          });
          const accepted = yield* Option.match(
            creation.attempt.pipe(
              Option.flatMap((a) => Option.fromUndefinedOr(a.receipt)),
            ),
            {
              onSome: Schema.decodeUnknownEffect(receipt),
              onNone: submit,
            },
          );

          yield* sso
            .describeAccountAssignmentCreationStatus({
              InstanceArn: key.InstanceArn,
              AccountAssignmentCreationRequestId: accepted.RequestId,
            })
            .pipe(
              Effect.map((r) => r.AccountAssignmentCreationStatus),
              wait,
            );
          return key;
        }),
        matches: ({ key }, live) => Equal.equals(key, live),
        destroy: Effect.fnUntraced(function* (key) {
          const removal = yield* ResourceCommandRemoval.pipe(
            Effect.flatMap((context) => Effect.fromOption(context, uncertain)),
          );
          const accepted = yield* Option.match(removal.checkpoint, {
            onSome: Schema.decodeUnknownEffect(receipt),
            onNone: () =>
              Effect.uninterruptibleMask((restore) =>
                restore(sso.deleteAccountAssignment(key)).pipe(
                  Effect.flatMap((result) =>
                    Schema.decodeUnknownEffect(receipt)(
                      result.AccountAssignmentDeletionStatus,
                    ),
                  ),
                  Effect.tap(removal.record),
                ),
              ),
          });
          yield* sso
            .describeAccountAssignmentDeletionStatus({
              InstanceArn: key.InstanceArn,
              AccountAssignmentDeletionRequestId: accepted.RequestId,
            })
            .pipe(
              Effect.map((r) => r.AccountAssignmentDeletionStatus),
              wait,
            );
        }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(AssignmentPolicy, AssignmentPolicy.make);
}
