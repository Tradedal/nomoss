import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  AddUserToGroupRequest,
  Group,
  PutGroupPolicyRequest,
  UserNameType,
} from "@nomoss/aws-sdk/iam/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSPolicyRequestSchema } from "../../generated/resources/iam/policy.js";
import { AWSUserToGroupAdditionRequestSchema } from "../../generated/resources/iam/usertogroupaddition.js";
import { makeAwsResourceName } from "../resourceName.js";
import {
  policyDocument,
  policyEqual,
  returnedPolicy,
} from "./policyDocument.js";
import {
  policyFields,
  policyPrincipals,
  target,
  targetKey,
} from "./policyPrincipals.js";

const missing = AwsServiceError.hasCode("NoSuchEntity");
const declaration = AWSPolicyRequestSchema.pipe(policyFields);
const membership = AWSUserToGroupAdditionRequestSchema.pipe(
  Schema.fieldsAssign({
    GroupName: AddUserToGroupRequest.fields.GroupName,
    Users: Schema.Array(UserNameType),
  }),
);

const policyIdentity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("IamPolicyAttachmentId")),
});
const policyCheckpoint = policyIdentity.pipe(
  Schema.fieldsAssign({
    Targets: Schema.Array(target),
    PolicyName: PutGroupPolicyRequest.fields.PolicyName,
    Document: Schema.JsonObject,
  }),
);
const policyObservation = policyCheckpoint.pipe(
  Schema.fieldsAssign({
    Existing: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Target: target,
          Document: Schema.JsonObject,
        }),
      ),
    ),
  }),
);
const membershipIdentity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("IamMembershipAttachmentId")),
  GroupName: AddUserToGroupRequest.fields.GroupName,
  GroupId: Group.fields.GroupId.pipe(Schema.brand("IamGroupId")),
});
const membershipCheckpoint = membershipIdentity.pipe(
  Schema.fieldsAssign({ Owned: Schema.Array(UserNameType) }),
);
const membershipObservation = membershipCheckpoint.pipe(
  Schema.fieldsAssign({
    Members: Schema.optionalKey(Schema.Array(UserNameType)),
  }),
);

class IamAttachmentConflict extends Data.TaggedError("IamAttachmentConflict")<{
  readonly subject: string;
}> {
  override get message() {
    return `IAM reports independently managed grants for ${this.subject}.`;
  }
}

/**
 * The IAM Policy declaration represents several inline policies that use
 * the same name and document. IAM gives each principal its own copy and
 * provides no group ID for those copies. The stack records the target
 * names and checks each document before changing or withdrawing it.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetGroupPolicy, GetRolePolicy and GetUserPolicy)
 */
export class IamPolicy extends Context.Service<IamPolicy>()(
  "@nomoss/aws-provider/management/iam/attachments/IamPolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const resource = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const makeName = yield* makeAwsResourceName;

      const outputs = (seen: typeof policyObservation.Type) =>
        Struct.omit(seen, ["Existing"]);

      const targets = yield* policyPrincipals;

      const operations = (principal: typeof target.Type, PolicyName: string) =>
        Match.value(principal).pipe(
          Match.when({ GroupName: Match.string }, (group) => ({
            get: iam.getGroupPolicy({ ...group, PolicyName }),
            put: (PolicyDocument: string) =>
              iam.putGroupPolicy({ ...group, PolicyName, PolicyDocument }),
            delete: iam.deleteGroupPolicy({ ...group, PolicyName }),
          })),
          Match.when({ RoleName: Match.string }, (role) => ({
            get: iam.getRolePolicy({ ...role, PolicyName }),
            put: (PolicyDocument: string) =>
              iam.putRolePolicy({ ...role, PolicyName, PolicyDocument }),
            delete: iam.deleteRolePolicy({ ...role, PolicyName }),
          })),
          Match.orElse((user) => ({
            get: iam.getUserPolicy({ ...user, PolicyName }),
            put: (PolicyDocument: string) =>
              iam.putUserPolicy({ ...user, PolicyName, PolicyDocument }),
            delete: iam.deleteUserPolicy({ ...user, PolicyName }),
          })),
        );

      const get = (Target: typeof target.Type, name: string) =>
        operations(Target, name).get.pipe(
          Effect.flatMap(
            ({
              PolicyDocument,
            }: Pick<PutGroupPolicyRequest, "PolicyDocument">) =>
              Schema.decodeEffect(returnedPolicy)(PolicyDocument),
          ),
          Effect.map((Document) => ({ Target, Document })),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lookup = Effect.fn("IamPolicy.lookup")(function* (
        _: typeof policyIdentity.Type,
        node: ResourceNode,
      ) {
        const saved = yield* model.decodeOutputs(node, policyCheckpoint);
        const records = yield* Effect.forEach(saved.Targets, (target) =>
          get(target, saved.PolicyName),
        );

        return Option.some(
          policyObservation.make({ ...saved, Existing: Arr.getSomes(records) }),
        );
      });

      const lifecycle = resource.forResource(
        { identity: policyIdentity, lookup, projectOutputs: outputs },
        "2 minutes",
      );

      const prepare = Effect.fn("IamPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model
          .decodeProps(node, AWSPolicyRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeEffect(declaration)));
        const expected = yield* targets.prepare(props);

        const PolicyName = yield* Schema.decodeEffect(
          PutGroupPolicyRequest.fields.PolicyName,
        )(props.PolicyName);
        const Document = props.PolicyDocument;
        const text = yield* Schema.encodeEffect(policyDocument)(Document);

        return { PolicyName, Document, text, Targets: Record.values(expected) };
      });

      const matches = (
        expected: typeof policyCheckpoint.Type,
        actual: typeof policyObservation.Type,
      ) =>
        expected.Targets.length === actual.Existing?.length &&
        expected.Targets.every((target) =>
          actual.Existing?.some(
            ({ Target, Document }) =>
              targetKey(Target) === targetKey(target) &&
              policyEqual(expected.Document, Document),
          ),
        );

      const putAll = Effect.fn("IamPolicy.putAll")(
        (desired: Effect.Success<ReturnType<typeof prepare>>) =>
          Effect.forEach(
            desired.Targets,
            (principal) =>
              operations(principal, desired.PolicyName).put(desired.text),
            { discard: true },
          ),
      );

      const create = Effect.fn("IamPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const Id = yield* makeName(node).pipe(
          Effect.flatMap(Schema.decodeEffect(policyIdentity.fields.Id)),
        );

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          Effect.forEach(desired.Targets, (target) =>
            get(target, desired.PolicyName),
          ).pipe(
            Effect.filterOrFail(
              (observed) => observed.every(Option.isNone),
              () => new IamAttachmentConflict({ subject: desired.PolicyName }),
            ),
            Effect.map(() =>
              policyCheckpoint.make({
                Id,
                PolicyName: desired.PolicyName,
                Targets: desired.Targets,
                Document: desired.Document,
              }),
            ),
          ),
          { checkpoint: policyCheckpoint },
        );

        const foreign = observed.outputs.Existing?.find(
          ({ Document }) => !policyEqual(Document, desired.Document),
        );

        yield* Option.fromUndefinedOr(foreign).pipe(
          Option.map(
            ({ Target }) =>
              new IamAttachmentConflict({ subject: targetKey(Target) }),
          ),
          Effect.transposeOption,
        );

        yield* putAll(desired);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matches({ Id, ...desired }, outputs)),
          lifecycle.confirmCreated,
        );
      });

      const plan = Effect.fn("IamPolicy.plan")(function* (
        saved: typeof policyObservation.Type,
        desired: Effect.Success<ReturnType<typeof prepare>> | undefined,
      ) {
        const oldTargets = Record.fromIterableBy(saved.Targets, targetKey);
        const old = yield* Effect.fromOption(
          Option.fromUndefinedOr(saved.Existing),
        );
        const requested = Option.fromUndefinedOr(desired);
        const principals = Arr.flatMap(
          Option.toArray(requested),
          (policy) => policy.Targets,
        );
        const newTargets = Record.fromIterableBy(principals, targetKey);

        const sameName = desired?.PolicyName === saved.PolicyName;
        const additions = principals.filter(
          (target) => !sameName || !Record.has(oldTargets, targetKey(target)),
        );
        const removed = old.filter(
          ({ Target }) =>
            !sameName || !Record.has(newTargets, targetKey(Target)),
        );

        const changedExternally = old.find(
          ({ Target, Document }) =>
            !policyEqual(saved.Document, Document) &&
            !(
              sameName &&
              Record.has(newTargets, targetKey(Target)) &&
              policyEqual(desired.Document, Document)
            ),
        );

        yield* Option.fromUndefinedOr(changedExternally).pipe(
          Option.map(
            ({ Target }) =>
              new IamAttachmentConflict({ subject: targetKey(Target) }),
          ),
          Effect.transposeOption,
        );

        yield* requested.pipe(
          Option.map(({ PolicyName }) =>
            Effect.forEach(additions, (target) => get(target, PolicyName)).pipe(
              Effect.filterOrFail(
                (policies) => policies.every(Option.isNone),
                () => new IamAttachmentConflict({ subject: PolicyName }),
              ),
            ),
          ),
          Effect.transposeOption,
        );

        return removed;
      });

      const removeAll = Effect.fn("IamPolicy.removeAll")(
        (
          name: string,
          entries: ReadonlyArray<{ readonly Target: typeof target.Type }>,
        ) =>
          Effect.forEach(
            entries,
            ({ Target }) =>
              operations(Target, name).delete.pipe(
                Effect.catchIf(missing, () => Effect.void),
              ),
            { discard: true },
          ),
      );

      const update = Effect.fn("IamPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const saved = yield* lifecycle.readForUpdate(current);
        const removed = yield* plan(saved, desired).pipe(
          Effect.catchTag("IamAttachmentConflict", (cause) =>
            Effect.fail(new ResourceUpdateRejected({ cause })),
          ),
        );

        yield* putAll(desired);
        yield* removeAll(saved.PolicyName, removed);

        const next = policyCheckpoint.make({
          Id: saved.Id,
          PolicyName: desired.PolicyName,
          Document: desired.Document,
          Targets: desired.Targets,
        });
        const read = yield* lifecycle.observeUpdate(node, next);

        return yield* read.pipe(
          Stream.filter(({ outputs }) => matches(next, outputs)),
          Stream.filterEffect(() =>
            Effect.forEach(removed, ({ Target }) =>
              get(Target, saved.PolicyName),
            ).pipe(Effect.map((remaining) => remaining.every(Option.isNone))),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ observed }) =>
          plan(observed, undefined).pipe(
            Effect.flatMap((removed) =>
              removeAll(observed.PolicyName, removed),
            ),
          ),
        ({ Existing }) => Existing?.length === 0,
      );

      const execute = Effect.fn("IamPolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Update: update,
            Read: lifecycle.observe,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(IamPolicy, IamPolicy.make);
}

/**
 * IAM represents membership on the group. This declaration owns the
 * memberships it introduces and preserves memberships already present
 * when the stack starts managing the group assignment.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetGroup, AddUserToGroup and RemoveUserFromGroup)
 */
export class UserToGroupAdditionPolicy extends Context.Service<UserToGroupAdditionPolicy>()(
  "@nomoss/aws-provider/management/iam/attachments/UserToGroupAdditionPolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const makeName = yield* makeAwsResourceName;

      const outputs = (seen: typeof membershipObservation.Type) =>
        Struct.omit(seen, ["Members"]);

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, membership);

      const read = Effect.fn("UserToGroupAddition.readGroup")(function* (
        GroupName: string,
      ) {
        const pages = yield* iam
          .getGroupPages({ GroupName })
          .pipe(Stream.runCollect);

        const { Group } = yield* Effect.fromOption(Arr.head(pages));

        const GroupId = yield* Schema.decodeEffect(
          membershipIdentity.fields.GroupId,
        )(Group.GroupId);

        const Members = pages.flatMap(({ Users }) =>
          Users.map(({ UserName }) => UserName),
        );

        return { GroupId, Members };
      });

      const lookup = Effect.fn("UserToGroupAddition.lookup")(
        function* (
          { GroupName }: typeof membershipIdentity.Type,
          node: ResourceNode,
        ) {
          const saved = yield* model.decodeOutputs(node, membershipCheckpoint);
          const actual = yield* read(GroupName);

          return Option.some(
            membershipObservation.make({ ...saved, ...actual }),
          );
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );

      const lifecycle = resources.forResource(
        {
          identity: membershipIdentity,
          lookup,
          projectOutputs: outputs,
          ownership: {
            matches: (saved, actual) => saved.GroupId === actual.GroupId,
            onMismatch: ({ GroupName }) =>
              new IamAttachmentConflict({ subject: GroupName }),
          },
        },
        "2 minutes",
      );

      const includes = (users: ReadonlyArray<string>, user: string) =>
        users.some(
          (member) => Str.toLowerCase(member) === Str.toLowerCase(user),
        );

      const change = Effect.fn("UserToGroupAddition.change")(function* (
        GroupName: string,
        add: ReadonlyArray<string>,
        remove: ReadonlyArray<string>,
      ) {
        yield* Effect.forEach(
          add,
          (UserName) => iam.addUserToGroup({ GroupName, UserName }),
          { discard: true },
        );

        yield* Effect.forEach(
          remove,
          (UserName) =>
            iam
              .removeUserFromGroup({ GroupName, UserName })
              .pipe(Effect.catchIf(missing, () => Effect.void)),
          { discard: true },
        );
      });

      const create = Effect.fn("UserToGroupAddition.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { GroupName, Users } = yield* prepare(node);
        const Id = yield* makeName(node).pipe(
          Effect.flatMap(Schema.decodeEffect(membershipIdentity.fields.Id)),
        );

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          read(GroupName).pipe(
            Effect.map(({ GroupId, Members }) => ({
              Id,
              GroupName,
              GroupId,
              Owned: Users.filter((user) => !includes(Members, user)),
            })),
          ),
          { checkpoint: membershipCheckpoint },
        );
        const members = yield* Effect.fromOption(
          Option.fromUndefinedOr(observed.outputs.Members),
        );
        const missingUsers = observed.outputs.Owned.filter(
          (user) => !includes(members, user),
        );

        yield* change(GroupName, missingUsers, []);

        return yield* afterConfiguration.pipe(
          Stream.filter(
            ({ outputs: { Members } }) =>
              Members !== undefined &&
              Users.every((user) => includes(Members, user)),
          ),
          lifecycle.confirmCreated,
        );
      });
      const update = Effect.fn("UserToGroupAddition.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const saved = yield* lifecycle.readForUpdate(current);

        const groupChanged =
          Str.toLowerCase(desired.GroupName) !==
          Str.toLowerCase(saved.GroupName);

        yield* new ResourceUpdateRejected({
          cause: new IamAttachmentConflict({ subject: desired.GroupName }),
        }).pipe(Effect.when(Effect.succeed(groupChanged)));

        const already = yield* Effect.fromOption(
          Option.fromUndefinedOr(saved.Members),
        );
        const add = desired.Users.filter((user) => !includes(already, user));
        const remove = saved.Owned.filter(
          (user) => includes(already, user) && !includes(desired.Users, user),
        );

        yield* change(saved.GroupName, add, remove);

        const Owned = desired.Users.filter(
          (user) => includes(saved.Owned, user) || includes(add, user),
        );

        const observed = yield* lifecycle.observeUpdate(
          node,
          Struct.assign(outputs(saved), { Owned }),
        );

        return yield* observed.pipe(
          Stream.filter(({ outputs }) => {
            const members = outputs.Members;

            return (
              members !== undefined &&
              desired.Users.every((user) => includes(members, user)) &&
              remove.every((user) => !includes(members, user))
            );
          }),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity: { GroupName }, observed }) =>
          change(GroupName, [], observed.Owned),
        ({ Owned, Members }) =>
          Members !== undefined &&
          Owned.every((user) => !includes(Members, user)),
      );

      const execute = Effect.fn("UserToGroupAddition.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Update: update,
            Read: lifecycle.observe,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    UserToGroupAdditionPolicy,
    UserToGroupAdditionPolicy.make,
  );
}
