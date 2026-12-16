import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  CreatePolicyRequest,
  Policy,
  PolicyVersion,
} from "@nomoss/aws-sdk/iam/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSManagedPolicyRequestSchema } from "../../generated/resources/iam/managedpolicy.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import {
  policyDocument,
  policyEqual,
  returnedPolicy,
} from "./policyDocument.js";
import {
  membershipPage,
  policyFields,
  policyPrincipals,
  target,
} from "./policyPrincipals.js";

const missing = AwsServiceError.hasCode("NoSuchEntity");
const versionId = PolicyVersion.fields.VersionId.schema.pipe(
  Schema.brand("IamManagedPolicyVersionId"),
);
const identity = Schema.Struct({
  PolicyArn: AwsArn,
  PolicyId: Policy.fields.PolicyId.schema.pipe(
    Schema.brand("IamManagedPolicyId"),
  ),
});
const declaration = AWSManagedPolicyRequestSchema.pipe(policyFields);

const checkpoint = identity.pipe(
  Schema.fieldsAssign({
    DefaultVersionId: versionId,
    OwnedVersions: Schema.Array(versionId),
    AttachmentCount: Policy.fields.AttachmentCount,
    CreateDate: Policy.fields.CreateDate,
    IsAttachable: Policy.fields.IsAttachable,
    PermissionsBoundaryUsageCount: Policy.fields.PermissionsBoundaryUsageCount,
    UpdateDate: Policy.fields.UpdateDate,
  }),
);
const observation = checkpoint.pipe(
  Schema.fieldsAssign({
    Document: Schema.optionalKey(Schema.JsonObject),
    Attached: Schema.optionalKey(Schema.Array(target)),
  }),
);
const outputs = (seen: typeof observation.Type) =>
  Struct.omit(seen, ["Attached", "Document"]);

class ManagedPolicyConflict extends Data.TaggedError("ManagedPolicyConflict")<{
  readonly policyArn: string;
}> {
  override get message() {
    return `IAM reports a policy version or identity changed outside this stack at ${this.policyArn}.`;
  }
}

/**
 * The stack preserves a managed policy ARN when its document changes by
 * publishing a new default version. It retires versions it created and
 * detaches only the principals from its declaration. An independently
 * assigned policy version or attachment can prevent deletion.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreatePolicyVersion, ListEntitiesForPolicy and DeletePolicy)
 */
export class ManagedPolicyPolicy extends Context.Service<ManagedPolicyPolicy>()(
  "@nomoss/aws-provider/management/iam/managedPolicy/ManagedPolicyPolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resource = yield* ResourceLifecycle;
      const makeName = yield* makeAwsResourceName;
      const attachments = yield* policyPrincipals;

      const membership = (PolicyArn: string) =>
        iam
          .listEntitiesForPolicyPages({
            PolicyArn,
            PolicyUsageFilter: "PermissionsPolicy",
          })
          .pipe(
            Stream.mapEffect((page) =>
              Schema.decodeUnknownEffect(membershipPage)(page),
            ),
            Stream.flatMap(({ PolicyGroups, PolicyRoles, PolicyUsers }) =>
              Stream.fromIterable([
                ...PolicyGroups,
                ...PolicyRoles,
                ...PolicyUsers,
              ]),
            ),
            Stream.runCollect,
          );

      const read = Effect.fn("ManagedPolicy.lookup")(
        function* ({ PolicyArn }: typeof identity.Type, node: ResourceNode) {
          const saved = yield* model.decodeOutputs(node, checkpoint);

          const reply = yield* iam.getPolicy({ PolicyArn });
          const actual = yield* Schema.decodeUnknownEffect(checkpoint)({
            ...reply.Policy,
            PolicyArn: reply.Policy?.Arn,
            OwnedVersions: saved.OwnedVersions,
          });

          const { PolicyVersion } = yield* iam.getPolicyVersion({
            PolicyArn,
            VersionId: actual.DefaultVersionId,
          });
          const Document = yield* Schema.decodeUnknownEffect(returnedPolicy)(
            PolicyVersion?.Document,
          );

          const Attached = yield* membership(PolicyArn);

          return Option.some(
            observation.make({ ...actual, Document, Attached }),
          );
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );

      const lifecycle = resource.forResource(
        {
          identity,
          lookup: read,
          projectOutputs: outputs,
          ownership: {
            matches: (saved, seen) => saved.PolicyId === seen.PolicyId,
            onMismatch: ({ PolicyArn }) =>
              new ManagedPolicyConflict({ policyArn: PolicyArn }),
          },
        },
        "2 minutes",
      );

      const prepare = Effect.fn("ManagedPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model
          .decodeProps(node, AWSManagedPolicyRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeEffect(declaration)));
        const targets = yield* attachments.prepare(props);

        const PolicyName = yield* resolveAwsResourceName(
          makeName,
          node,
          props.ManagedPolicyName,
        );
        const PolicyDocument = yield* Schema.encodeEffect(policyDocument)(
          props.PolicyDocument,
        );
        const request = yield* Schema.decodeUnknownEffect(CreatePolicyRequest)({
          ...props,
          PolicyName,
          PolicyDocument,
        });

        return { targets, document: props.PolicyDocument, request };
      });

      const attach = (PolicyArn: string, principal: typeof target.Type) =>
        Match.value(principal).pipe(
          Match.when({ GroupName: Match.string }, (principal) =>
            iam.attachGroupPolicy({ PolicyArn, ...principal }),
          ),
          Match.when({ RoleName: Match.string }, (principal) =>
            iam.attachRolePolicy({ PolicyArn, ...principal }),
          ),
          Match.orElse((principal) =>
            iam.attachUserPolicy({ PolicyArn, ...principal }),
          ),
        );

      const detach = (PolicyArn: string, principal: typeof target.Type) =>
        Match.value(principal).pipe(
          Match.when({ GroupName: Match.string }, (principal) =>
            iam.detachGroupPolicy({ PolicyArn, ...principal }),
          ),
          Match.when({ RoleName: Match.string }, (principal) =>
            iam.detachRolePolicy({ PolicyArn, ...principal }),
          ),
          Match.orElse((principal) =>
            iam.detachUserPolicy({ PolicyArn, ...principal }),
          ),
          Effect.catchIf(missing, () => Effect.void),
        );

      const configure = Effect.fn("ManagedPolicy.configure")(function* (
        seen: typeof observation.Type,
        desired: Effect.Success<ReturnType<typeof prepare>>["targets"],
        previous: Effect.Success<ReturnType<typeof prepare>>["targets"] = {},
      ) {
        const compare = attachments.compare(desired, previous);

        yield* compare
          .planChanges(Effect.fromOption(Option.fromUndefinedOr(seen.Attached)))
          .pipe(
            Stream.runForEach(({ removed, changed }) =>
              Effect.forEach(
                removed,
                (principal) => detach(seen.PolicyArn, principal),
                { discard: true },
              ).pipe(
                Effect.andThen(() =>
                  Effect.forEach(
                    changed,
                    (principal) => attach(seen.PolicyArn, principal),
                    { discard: true },
                  ),
                ),
              ),
            ),
          );

        return (next: typeof observation.Type) =>
          next.Attached !== undefined && compare.matches(next.Attached);
      });

      const create = Effect.fn("ManagedPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          iam.createPolicy(desired.request).pipe(
            Effect.flatMap(({ Policy }) =>
              Schema.decodeUnknownEffect(checkpoint)({
                ...Policy,
                PolicyArn: Policy?.Arn,
                OwnedVersions: [Policy?.DefaultVersionId],
              }),
            ),
          ),
          { checkpoint },
        );

        const matches = yield* configure(observed.outputs, desired.targets);

        return yield* afterConfiguration.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.Document !== undefined &&
              policyEqual(desired.document, outputs.Document) &&
              matches(outputs),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("ManagedPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const seen = yield* lifecycle.readForUpdate(current);
        const currentIsDesired =
          seen.Document !== undefined &&
          policyEqual(desired.document, seen.Document);
        const currentIsPrevious =
          seen.Document !== undefined &&
          policyEqual(previous.document, seen.Document);
        const versionConflict =
          !currentIsDesired &&
          (!currentIsPrevious ||
            !seen.OwnedVersions.includes(seen.DefaultVersionId));

        yield* new ResourceUpdateRejected({
          cause: new ManagedPolicyConflict({ policyArn: seen.PolicyArn }),
        }).pipe(Effect.when(Effect.succeed(versionConflict)));

        const nextVersion = yield* iam
          .createPolicyVersion({
            PolicyArn: seen.PolicyArn,
            PolicyDocument: desired.request.PolicyDocument,
            SetAsDefault: true,
          })
          .pipe(
            Effect.flatMap(({ PolicyVersion }) =>
              Schema.decodeUnknownEffect(versionId)(PolicyVersion?.VersionId),
            ),
            Effect.when(Effect.succeed(!currentIsDesired)),
            Effect.map(Option.getOrElse(() => seen.DefaultVersionId)),
          );

        const matches = yield* configure(
          seen,
          desired.targets,
          previous.targets,
        );

        const OwnedVersions = Arr.dedupe([...seen.OwnedVersions, nextVersion]);
        const live = yield* lifecycle.observeUpdate(
          node,
          Struct.assign(outputs(seen), { OwnedVersions }),
        );
        const result = yield* live.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.DefaultVersionId === nextVersion &&
              outputs.Document !== undefined &&
              policyEqual(desired.document, outputs.Document) &&
              matches(outputs),
          ),
          lifecycle.confirmUpdate,
        );

        yield* Effect.forEach(
          seen.OwnedVersions.filter((id) => id !== nextVersion),
          (VersionId) =>
            iam
              .deletePolicyVersion({ PolicyArn: seen.PolicyArn, VersionId })
              .pipe(Effect.catchIf(missing, () => Effect.void)),
          { discard: true },
        );

        return result;
      });

      const destroy = lifecycle.remove(
        ({ identity: { PolicyArn }, observed, node, pendingUpdate }) =>
          Effect.gen(function* () {
            const previous = yield* prepare(node);
            const additional = yield* Option.fromUndefinedOr(
              pendingUpdate,
            ).pipe(
              Option.map(prepare),
              Effect.transposeOption,
              Effect.map(
                Option.match({
                  onNone: () => ({}),
                  onSome: ({ targets }) => targets,
                }),
              ),
            );

            yield* configure(
              observed,
              {},
              { ...previous.targets, ...additional },
            );

            yield* Effect.forEach(
              observed.OwnedVersions.filter(
                (id) => id !== observed.DefaultVersionId,
              ),
              (VersionId) =>
                iam
                  .deletePolicyVersion({ PolicyArn, VersionId })
                  .pipe(Effect.catchIf(missing, () => Effect.void)),
              { discard: true },
            );

            yield* iam.deletePolicy({ PolicyArn });
          }).pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("ManagedPolicy.execute")(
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
  static readonly layer = Layer.effect(
    ManagedPolicyPolicy,
    ManagedPolicyPolicy.make,
  );
}
