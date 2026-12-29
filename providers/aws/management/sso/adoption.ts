import { Effect, Equal, Match, Option, Schema, Struct } from "effect";
import { ResourceGraphStore, ResourceStackOperations } from "nomoss/core";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  AWSAssignmentRequestSchema,
  type AWSAssignmentResource,
} from "../../generated/resources/sso/assignment.js";
import type { AWSPermissionSetResource } from "../../generated/resources/sso/permissionset.js";
import { assignmentIdentity, makeAssignmentLookup } from "./assignment.js";
import { IdentityCenterMismatch } from "./operations.js";
import {
  makePermissionLookup,
  makePreparePermission,
  matchesPermission,
  permissionIdentity,
} from "./permissionSetState.js";

/**
 * A permission set's description omits the policies that determine effective
 * access. Check each policy collection before recording the existing ARN.
 *
 * @see ../../../../refs/aws-api-models/models/sso-admin/service/2020-07-20/sso-admin-2020-07-20.json (DescribePermissionSet, ListManagedPoliciesInPermissionSet, ListCustomerManagedPolicyReferencesInPermissionSet, GetInlinePolicyForPermissionSet and GetPermissionsBoundaryForPermissionSet)
 */
export const adoptPermissionSet = Effect.fn("adoptPermissionSet")(function* (
  resource: AWSPermissionSetResource,
  arn: string,
) {
  const stacks = yield* ResourceStackOperations;
  const prepare = yield* makePreparePermission;
  const lookup = yield* makePermissionLookup;
  const identity = yield* Schema.decodeEffect(permissionIdentity)({
    InstanceArn: resource.props.InstanceArn,
    PermissionSetArn: arn,
  });
  const read = Effect.fnUntraced(function* (node: ResourceNode) {
    const desired = yield* prepare(node);
    const observed = yield* lookup(identity);
    return yield* Effect.succeed(identity).pipe(
      Effect.filterOrFail(
        () =>
          Option.exists(
            observed,
            (live) =>
              live.PermissionSetArn === arn && matchesPermission(desired, live),
          ),
        () =>
          new IdentityCenterMismatch({
            message:
              "Identity Center settings differ from " +
              node.key.logicalId +
              ".",
          }),
      ),
    );
  });
  yield* stacks.requireAdoption(resource.key, identity, read);
  return resource;
});

/**
 * The resolved permission set must match the selected ARN. A principal can
 * hold several grants on one account, so the account alone cannot identify
 * the assignment.
 *
 * @see ../../../../refs/aws-api-models/models/sso-admin/service/2020-07-20/sso-admin-2020-07-20.json (ListAccountAssignments and AccountAssignment)
 */
export const adoptAccountAssignment = Effect.fn("adoptAccountAssignment")(
  function* (resource: AWSAssignmentResource) {
    const stacks = yield* ResourceStackOperations;
    const model = yield* ResourceModel;
    const graph = yield* ResourceGraphStore;
    const lookup = yield* makeAssignmentLookup;
    const arn = yield* Match.value(resource.props.PermissionSetArn).pipe(
      Match.when(Match.string, (value) => Effect.succeed(value)),
      Match.orElse(({ key }) =>
        graph.adoption(key).pipe(
          Effect.flatMap(Schema.decodeUnknownEffect(permissionIdentity)),
          Effect.map((selection) => selection.PermissionSetArn),
        ),
      ),
    );

    const identity = yield* Schema.decodeEffect(assignmentIdentity)(
      Struct.assign(resource.props, { PermissionSetArn: arn }),
    );
    const read = Effect.fnUntraced(function* (node: ResourceNode) {
      const props = yield* model.decodeProps(node, AWSAssignmentRequestSchema);
      const found = yield* lookup(identity);
      return yield* Effect.succeed(identity).pipe(
        Effect.filterOrFail(
          () => Equal.equals(props, identity) && Option.isSome(found),
          () =>
            new IdentityCenterMismatch({
              message: `Identity Center did not confirm ${node.key.logicalId}.`,
            }),
        ),
      );
    });

    yield* stacks.requireAdoption(resource.key, identity, read);
    return resource;
  },
);
