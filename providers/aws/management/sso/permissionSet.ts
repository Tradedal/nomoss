import { makeSSOAdminClient } from "@nomoss/aws-sdk/sso-admin";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  IdentityCenterMismatch,
  makeWaitForOperation,
  receipt,
} from "./operations.js";
import {
  customerDifference,
  makePermissionLookup,
  makePreparePermission,
  matchesPermission,
  observation,
  permissionIdentity,
  sameInline,
  sameLimit,
  tagDifference,
} from "./permissionSetState.js";

/**
 * AWS provisions a permission set on the first assignment. Subsequent changes
 * require a separate provisioning request for accounts that already use it.
 * A retry must finish provisioning even when the policy writes succeeded.
 *
 * @see ../../../../refs/aws-api-models/models/sso-admin/service/2020-07-20/sso-admin-2020-07-20.json (CreateAccountAssignment, UpdatePermissionSet and ProvisionPermissionSet)
 */
export class PermissionSetPolicy extends Context.Service<PermissionSetPolicy>()(
  "@nomoss/aws-provider/management/sso/permissionSet/PermissionSetPolicy",
  {
    make: Effect.gen(function* () {
      const sso = yield* makeSSOAdminClient;
      const resources = yield* ResourceLifecycle;
      const lookup = yield* makePermissionLookup;
      const preparePermission = yield* makePreparePermission;
      const wait = yield* makeWaitForOperation;
      const identity = (value: typeof observation.Type) =>
        Struct.pick(value, ["InstanceArn", "PermissionSetArn"]);
      const lifecycle = resources.forResource(
        {
          identity: permissionIdentity,
          lookup,
          projectOutputs: identity,
          ownership: {
            matches: (saved, live) => Equal.equals(saved, identity(live)),
            onMismatch: () =>
              new IdentityCenterMismatch({
                message:
                  "The returned permission set ARN differs from the saved ARN.",
              }),
          },
        },
        "5 minutes",
      );

      const prepare = Effect.fn("PermissionSetPolicy.prepare")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const desired = yield* preparePermission(node);
        const previous = yield* update.pipe(
          Option.map((u) => preparePermission(u.current)),
          Effect.transposeOption,
        );
        yield* Effect.fail(
          new IdentityCenterMismatch({
            message:
              "UpdatePermissionSet cannot clear a description or relay URL. Keep the value or replace the permission set.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Option.exists(
                previous,
                ({ request }) =>
                  (request.Description !== undefined &&
                    desired.request.Description === undefined) ||
                  (request.RelayState !== undefined &&
                    desired.request.RelayState === undefined),
              ),
            ),
          ),
        );
        return desired;
      });

      const configure = Effect.fn("PermissionSetPolicy.configure")(function* (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        observed: typeof observation.Type,
      ) {
        const key = identity(observed);
        const live = yield* Effect.fromOption(
          Option.fromUndefinedOr(observed.settings),
        );
        const { request, managed, customer, limit, inline, document, tags } =
          desired;
        yield* sso
          .updatePermissionSet(
            Struct.assign(
              key,
              Struct.pick(request, [
                "Description",
                "RelayState",
                "SessionDuration",
              ]),
            ),
          )
          .pipe(
            Effect.when(Effect.succeed(!Equal.equals(request, live.request))),
          );

        yield* Effect.forEach(
          Arr.difference(live.managed, managed),
          (ManagedPolicyArn) =>
            sso.detachManagedPolicyFromPermissionSet({
              ...key,
              ManagedPolicyArn,
            }),
          { discard: true },
        );
        yield* Effect.forEach(
          customerDifference(live.customer, customer),
          (CustomerManagedPolicyReference) =>
            sso.detachCustomerManagedPolicyReferenceFromPermissionSet({
              ...key,
              CustomerManagedPolicyReference,
            }),
          { discard: true },
        );
        yield* Effect.forEach(
          Arr.difference(managed, live.managed),
          (ManagedPolicyArn) =>
            sso.attachManagedPolicyToPermissionSet({
              ...key,
              ManagedPolicyArn,
            }),
          { discard: true },
        );
        yield* Effect.forEach(
          customerDifference(customer, live.customer),
          (CustomerManagedPolicyReference) =>
            sso.attachCustomerManagedPolicyReferenceToPermissionSet({
              ...key,
              CustomerManagedPolicyReference,
            }),
          { discard: true },
        );

        yield* Option.match(Option.fromUndefinedOr(limit), {
          onNone: () => sso.deletePermissionsBoundaryFromPermissionSet(key),
          onSome: (PermissionsBoundary) =>
            sso.putPermissionsBoundaryToPermissionSet({
              ...key,
              PermissionsBoundary,
            }),
        }).pipe(Effect.when(Effect.succeed(!sameLimit(limit, live.limit))));

        yield* Option.match(document, {
          onNone: () => sso.deleteInlinePolicyFromPermissionSet(key),
          onSome: (InlinePolicy) =>
            sso.putInlinePolicyToPermissionSet({ ...key, InlinePolicy }),
        }).pipe(Effect.when(Effect.succeed(!sameInline(inline, live.inline))));

        const target = {
          InstanceArn: key.InstanceArn,
          ResourceArn: key.PermissionSetArn,
        };
        const TagKeys = Arr.difference(
          Arr.map(live.tags, (t) => t.Key),
          Arr.map(tags, (t) => t.Key),
        );
        const Tags = tagDifference(tags, live.tags);
        yield* sso
          .untagResource({ ...target, TagKeys })
          .pipe(
            Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(TagKeys))),
          );
        yield* sso
          .tagResource({ ...target, Tags })
          .pipe(Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(Tags))));
      });

      const assigned = (key: typeof permissionIdentity.Type) =>
        sso.listAccountsForProvisionedPermissionSetPages(key).pipe(
          Stream.filter((page) => (page.AccountIds?.length ?? 0) > 0),
          Stream.runHead,
          Effect.map(Option.isSome),
        );

      return lifecycle.direct({
        checkpoint: observation,
        verifyRead: true,
        prepare,
        definitiveRejection: AwsServiceError.hasCode("ConflictException"),
        create: Effect.fnUntraced(function* ({ request, tags }) {
          const { PermissionSet } = yield* sso.createPermissionSet({
            ...request,
            Tags: tags,
          });
          return yield* Schema.decodeUnknownEffect(permissionIdentity)({
            InstanceArn: request.InstanceArn,
            PermissionSetArn: PermissionSet?.PermissionSetArn,
          });
        }),
        configureAfterCreate: configure,
        matches: matchesPermission,
        update: Effect.fnUntraced(function* (desired, observed) {
          const key = identity(observed);
          yield* configure(desired, observed);
          yield* Effect.gen(function* () {
            const result = yield* sso.provisionPermissionSet({
              ...key,
              TargetType: "ALL_PROVISIONED_ACCOUNTS",
            });
            const { RequestId } = yield* Schema.decodeUnknownEffect(receipt)(
              result.PermissionSetProvisioningStatus,
            );
            yield* sso
              .describePermissionSetProvisioningStatus({
                InstanceArn: key.InstanceArn,
                ProvisionPermissionSetRequestId: RequestId,
              })
              .pipe(
                Effect.map((r) => r.PermissionSetProvisioningStatus),
                wait,
              );
          }).pipe(Effect.when(assigned(key)));
        }),
        destroy: Effect.fnUntraced(function* (key) {
          yield* Effect.fail(
            new IdentityCenterMismatch({
              message:
                "Remove account assignments before deleting this permission set.",
            }),
          ).pipe(Effect.when(assigned(key)));
          yield* sso.deletePermissionSet(key);
        }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    PermissionSetPolicy,
    PermissionSetPolicy.make,
  );
}
