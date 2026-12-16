import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  ArnType,
  CreateGroupRequest,
  CreateInstanceProfileRequest,
  CreateUserRequest,
  Group,
  InstanceProfile,
  ListAttachedGroupPoliciesResponse,
  ListUserTagsResponse,
  PutGroupPolicyRequest,
  RoleNameType,
  Tag,
  User,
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
  pipe,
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
import { AWSGroupRequestSchema } from "../../generated/resources/iam/group.js";
import { AWSInstanceProfileRequestSchema } from "../../generated/resources/iam/instanceprofile.js";
import { AWSUserRequestSchema } from "../../generated/resources/iam/user.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";
import {
  policyDocument,
  policyEqual,
  returnedPolicy,
} from "./policyDocument.js";

const missing = AwsServiceError.hasCode("NoSuchEntity");
const groupIdentity = Schema.Struct({
  GroupName: Group.fields.GroupName.pipe(Schema.brand("IamGroupName")),
  GroupId: Group.fields.GroupId.pipe(Schema.brand("IamGroupId")),
  Arn: AwsArn,
});
const userIdentity = Schema.Struct({
  UserName: User.fields.UserName.pipe(Schema.brand("IamUserName")),
  UserId: User.fields.UserId.pipe(Schema.brand("IamUserId")),
  Arn: AwsArn,
});
const identity = Schema.Union([groupIdentity, userIdentity]);
const profileIdentity = Schema.Struct({
  InstanceProfileName: InstanceProfile.fields.InstanceProfileName.pipe(
    Schema.brand("IamInstanceProfileName"),
  ),
  InstanceProfileId: InstanceProfile.fields.InstanceProfileId.pipe(
    Schema.brand("IamInstanceProfileId"),
  ),
  Arn: AwsArn,
});
const inline = Schema.Struct({
  PolicyName: PutGroupPolicyRequest.fields.PolicyName,
  PolicyDocument: Schema.JsonObject,
});
const grants = Schema.Struct({
  Attached: Schema.Array(ArnType),
  Inline: Schema.Array(inline),
});
const grantFields = {
  Path: Group.fields.Path,
  Grants: Schema.optionalKey(grants),
};
const groupObservation = groupIdentity.pipe(Schema.fieldsAssign(grantFields));
const userObservation = userIdentity.pipe(
  Schema.fieldsAssign({
    ...grantFields,
    Details: Schema.optionalKey(
      Schema.Struct({
        Groups: Schema.Array(Group.fields.GroupName),
        Tags: Schema.toType(ListUserTagsResponse.fields.Tags),
        PermissionsBoundary: User.fields.PermissionsBoundary,
      }),
    ),
  }),
);
const observation = Schema.Union([groupObservation, userObservation]);
const attachedPolicyList = Schema.toType(
  Schema.requiredKey(ListAttachedGroupPoliciesResponse.fields.AttachedPolicies),
);

/**
 * A successful ListAttachedGroupPolicies or ListAttachedUserPolicies page
 * may omit the list member when it has no entries. An unread principal
 * has no Grants observation and cannot be reconciled.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (ListAttachedGroupPoliciesResponse and ListAttachedUserPoliciesResponse)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultKey)
 */
const attachedPolicyPage = Schema.Struct({
  AttachedPolicies: attachedPolicyList.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(Arr.empty())),
  ),
});

/**
 * The principalPath schema supplies the IAM root path when a declaration
 * omits Path. Removing a previously declared path therefore moves the
 * principal back to the root.
 *
 * @see ../../generated/resources/iam/group.ts (AWSGroupRequestSchema)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultKey)
 */
const principalPath = Schema.withDecodingDefaultKey<typeof Group.fields.Path>(
  Effect.succeed("/"),
)(Group.fields.Path);
const groupProps = AWSGroupRequestSchema.mapFields((fields) =>
  Struct.assign(fields, {
    Path: principalPath,
    ManagedPolicyArns: Schema.Array(ArnType).pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(Arr.empty())),
    ),
    Policies: Schema.requiredKey(fields.Policies).pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(Arr.empty())),
    ),
  }),
);
const userProps = AWSUserRequestSchema.mapFields((fields) =>
  Struct.assign(fields, {
    Path: principalPath,
    ManagedPolicyArns: groupProps.fields.ManagedPolicyArns,
    Policies: Schema.requiredKey(fields.Policies).pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(Arr.empty())),
    ),
    Groups: Schema.Array(Group.fields.GroupName).pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(Arr.empty())),
    ),
    Tags: Schema.Array(Tag).pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(Arr.empty())),
    ),
  }),
);

const profileObservation = profileIdentity.pipe(
  Schema.fieldsAssign({
    Roles: Schema.optionalKey(Schema.Array(RoleNameType)),
  }),
);
const principalId = (principal: typeof identity.Type) =>
  Match.value(principal).pipe(
    Match.when({ GroupId: Match.string }, ({ GroupId }) => GroupId),
    Match.orElse(({ UserId }) => UserId),
  );
const principalName = (principal: typeof identity.Type) =>
  Match.value(principal).pipe(
    Match.when({ GroupName: Match.string }, ({ GroupName }) => GroupName),
    Match.orElse(({ UserName }) => UserName),
  );

class PrincipalOwnershipConflict extends Data.TaggedError(
  "PrincipalOwnershipConflict",
)<{ readonly arn: string }> {
  override get message() {
    return `The IAM identity at ${this.arn} no longer matches the saved resource.`;
  }
}

class ProfileRoleConflict extends Data.TaggedError("ProfileRoleConflict")<{
  readonly profileName: string;
}> {
  override get message() {
    return `IAM instance profile ${this.profileName} has a role attached outside this stack.`;
  }
}

class UserLoginProfileUnsupported extends Data.TaggedError(
  "UserLoginProfileUnsupported",
) {
  override get message() {
    return "Manage console credentials through a service that protects passwords before writing stack state.";
  }
}

const principalPolicy = Effect.fn("IamPrincipal.policy")(function* (
  kind: "group" | "user",
) {
  const iam = yield* makeIAMClient;
  const model = yield* ResourceModel;
  const resources = yield* ResourceLifecycle;
  const entries = yield* AwsResourceEntries;
  const resourceTags = yield* AwsResourceTags;
  const generateName = yield* makeAwsResourceName;

  const policies = entries.forEntries(
    "Policies",
    ({ PolicyName }: typeof inline.Type) => PolicyName,
    (expected, actual) =>
      policyEqual(expected.PolicyDocument, actual.PolicyDocument),
  );
  const attached = entries.forEntries<ArnType>(
    "ManagedPolicyArns",
    (arn: ArnType) => arn,
    Schema.toEquivalence(ArnType),
  );
  const memberships = entries.forEntries(
    "Groups",
    (name: string) => Str.toLowerCase(name),
    (a, b) => Str.toLowerCase(a) === Str.toLowerCase(b),
  );
  const tags = resourceTags.forResource({
    declared: Schema.Array(Tag),
    observed: Schema.Array(Tag),
    key: ({ Key }) => Str.toLowerCase(Key),
    equivalent: Schema.toEquivalence(Tag),
  });

  const operations = (name: string) =>
    Match.value(kind).pipe(
      Match.when("group", () => ({
        listAttached: iam.listAttachedGroupPoliciesPages({ GroupName: name }),
        listInline: iam.listGroupPoliciesPages({ GroupName: name }),
        getInline: (PolicyName: string) =>
          iam
            .getGroupPolicy({ GroupName: name, PolicyName })
            .pipe(Effect.map(({ PolicyDocument }) => PolicyDocument)),
        putInline: (PolicyName: string, PolicyDocument: string) =>
          iam.putGroupPolicy({ GroupName: name, PolicyName, PolicyDocument }),
        deleteInline: (PolicyName: string) =>
          iam.deleteGroupPolicy({ GroupName: name, PolicyName }),
        attach: (PolicyArn: string) =>
          iam.attachGroupPolicy({ GroupName: name, PolicyArn }),
        detach: (PolicyArn: string) =>
          iam.detachGroupPolicy({ GroupName: name, PolicyArn }),
        setPath: (NewPath: string) =>
          iam.updateGroup({ GroupName: name, NewPath }),
        destroy: iam.deleteGroup({ GroupName: name }),
      })),
      Match.orElse(() => ({
        listAttached: iam.listAttachedUserPoliciesPages({ UserName: name }),
        listInline: iam.listUserPoliciesPages({ UserName: name }),
        getInline: (PolicyName: string) =>
          iam
            .getUserPolicy({ UserName: name, PolicyName })
            .pipe(Effect.map(({ PolicyDocument }) => PolicyDocument)),
        putInline: (PolicyName: string, PolicyDocument: string) =>
          iam.putUserPolicy({ UserName: name, PolicyName, PolicyDocument }),
        deleteInline: (PolicyName: string) =>
          iam.deleteUserPolicy({ UserName: name, PolicyName }),
        attach: (PolicyArn: string) =>
          iam.attachUserPolicy({ UserName: name, PolicyArn }),
        detach: (PolicyArn: string) =>
          iam.detachUserPolicy({ UserName: name, PolicyArn }),
        setPath: (NewPath: string) =>
          iam.updateUser({ UserName: name, NewPath }),
        destroy: iam.deleteUser({ UserName: name }),
      })),
    );
  const collectGrants = Effect.fn("IamPrincipal.collectGrants")(function* (
    name: string,
  ) {
    const ops = operations(name);
    const Attached = yield* ops.listAttached.pipe(
      Stream.mapEffect((page) => Schema.decodeEffect(attachedPolicyPage)(page)),
      Stream.flatMap(({ AttachedPolicies }) =>
        Stream.fromIterable(AttachedPolicies),
      ),
      // ListAttachedGroupPolicies returns AWS managed policies with an "aws"
      // account field, as shown in the AttachGroupPolicy example in
      // refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json.
      Stream.mapEffect(({ PolicyArn }) =>
        Schema.decodeUnknownEffect(ArnType)(PolicyArn),
      ),
      Stream.runCollect,
    );

    const names = yield* ops.listInline.pipe(
      Stream.flatMap(({ PolicyNames }) => Stream.fromIterable(PolicyNames)),
      Stream.runCollect,
    );
    const statements = yield* Effect.forEach(names, (PolicyName) =>
      ops.getInline(PolicyName).pipe(
        Effect.flatMap(Schema.decodeEffect(returnedPolicy)),
        Effect.map((PolicyDocument) => ({ PolicyName, PolicyDocument })),
        Effect.asSome,
        Effect.catchIf(missing, () => Effect.succeedNone),
      ),
    );

    return { Attached, Inline: Arr.getSomes(statements) };
  });

  const readGroup = (GroupName: string) =>
    iam
      .getGroup({ GroupName, MaxItems: 1 })
      .pipe(Effect.map(({ Group }) => Group));
  const readUser = Effect.fn("IamPrincipal.readUser")(function* (
    UserName: string,
  ) {
    const { User } = yield* iam.getUser({ UserName });
    const Groups = yield* iam.listGroupsForUserPages({ UserName }).pipe(
      Stream.flatMap(({ Groups }) => Stream.fromIterable(Groups)),
      Stream.map(({ GroupName }) => GroupName),
      Stream.runCollect,
    );

    // GetUser supplies principal metadata. ListUserTags confirms the
    // complete collection, including an empty list for an untagged user.
    // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (ListUserTagsResponse).
    const Tags = yield* iam.listUserTagsPages({ UserName }).pipe(
      Stream.flatMap(({ Tags }) => Stream.fromIterable(Tags)),
      Stream.runCollect,
    );

    const Details = Struct.assign(Struct.pick(User, ["PermissionsBoundary"]), {
      Groups,
      Tags,
    });

    return { ...User, Details };
  });

  const lookup = Effect.fn("IamPrincipal.lookup")(
    function* (key: typeof identity.Type) {
      const principal = yield* Match.value(key).pipe(
        Match.when({ GroupName: Match.string }, ({ GroupName }) =>
          readGroup(GroupName),
        ),
        Match.orElse(({ UserName }) => readUser(UserName)),
      );
      const Grants = yield* collectGrants(principalName(key));

      const seen = yield* Schema.decodeUnknownEffect(observation)({
        ...principal,
        Grants,
      });

      return Option.some(seen);
    },
    Effect.catchIf(missing, () => Effect.succeedNone),
  );

  const outputs = (seen: typeof observation.Type) =>
    Match.value(seen).pipe(
      Match.when({ GroupName: Match.string }, (group) =>
        Struct.pick(group, ["GroupName", "GroupId", "Arn", "Path"]),
      ),
      Match.orElse((user) =>
        Struct.pick(user, ["UserName", "UserId", "Arn", "Path"]),
      ),
    );
  const lifecycle = resources.forResource(
    {
      identity,
      lookup,
      projectOutputs: outputs,
      ownership: {
        matches: (saved, actual) => principalId(saved) === principalId(actual),
        onMismatch: ({ Arn }) => new PrincipalOwnershipConflict({ arn: Arn }),
      },
    },
    "2 minutes",
  );

  const readGroupProps = (node: ResourceNode) =>
    model.decodeProps(node, AWSGroupRequestSchema).pipe(
      Effect.flatMap(Schema.decodeEffect(groupProps)),
      Effect.map((props) => ({ ...props, _tag: "Group" as const })),
    );
  const readUserProps = (node: ResourceNode) =>
    model.decodeProps(node, AWSUserRequestSchema).pipe(
      Effect.flatMap(Schema.decodeEffect(userProps)),
      Effect.map((props) => ({ ...props, _tag: "User" as const })),
    );

  const prepare = Effect.fn("IamPrincipal.prepare")(function* (
    node: ResourceNode,
  ) {
    const props = yield* Match.value(kind).pipe(
      Match.when("group", () => readGroupProps(node)),
      Match.orElse(() => readUserProps(node)),
    );
    const user = Match.value(props).pipe(
      Match.tag("User", (user) => user),
      Match.orElse(() => undefined),
    );
    yield* Option.fromUndefinedOr(user?.LoginProfile).pipe(
      Option.map(() => new UserLoginProfileUnsupported()),
      Effect.transposeOption,
    );

    const declaredName = Match.value(props).pipe(
      Match.tagsExhaustive({
        Group: ({ GroupName }) => GroupName,
        User: ({ UserName }) => UserName,
      }),
    );
    const name = yield* resolveAwsResourceName(
      generateName,
      node,
      declaredName,
    );
    const { Path, Policies, ManagedPolicyArns } = props;

    const policiesToApply = yield* Effect.forEach(
      Policies,
      ({ PolicyName, PolicyDocument }) =>
        Match.value(PolicyDocument).pipe(
          Match.when(Match.string, Schema.decodeEffect(policyDocument)),
          Match.orElse(Effect.succeed),
          Effect.flatMap((PolicyDocument) =>
            Schema.decodeUnknownEffect(inline)({ PolicyName, PolicyDocument }),
          ),
        ),
    ).pipe(Effect.flatMap(policies.prepare));
    const attachments = yield* attached.prepare(ManagedPolicyArns);
    const groups = yield* Option.match(Option.fromUndefinedOr(user), {
      onNone: () => Effect.succeed(Record.empty<string, string>()),
      onSome: ({ Groups }) => memberships.prepare(Groups),
    });
    const userTags = yield* Option.match(Option.fromUndefinedOr(user), {
      onNone: () => Effect.succeed(Record.empty<string, Tag>()),
      onSome: ({ Tags }) => tags.prepare(Tags),
    });

    const createRequest = yield* Match.value(kind).pipe(
      Match.when("group", () =>
        Schema.decodeUnknownEffect(CreateGroupRequest)({
          GroupName: name,
          Path,
        }),
      ),
      Match.orElse(() =>
        pipe(
          Option.match(Option.fromUndefinedOr(user?.PermissionsBoundary), {
            onNone: () => ({ UserName: name, Path }),
            onSome: (PermissionsBoundary) => ({
              UserName: name,
              Path,
              PermissionsBoundary,
            }),
          }),
          Schema.decodeUnknownEffect(CreateUserRequest),
        ),
      ),
    );

    return {
      name,
      Path,
      policies: policiesToApply,
      attachments,
      groups,
      tags: userTags,
      permissions: user?.PermissionsBoundary,
      createRequest,
    };
  });
  type Desired = Effect.Success<ReturnType<typeof prepare>>;
  const noGrants = { policies: {}, attachments: {}, groups: {}, tags: {} };

  const reconcile = Effect.fn("IamPrincipal.reconcile")(function* (
    seen: typeof observation.Type,
    desired: Pick<
      Desired,
      | "name"
      | "Path"
      | "policies"
      | "attachments"
      | "groups"
      | "tags"
      | "permissions"
    >,
    previous: typeof noGrants & Partial<Desired>,
    pendingPolicies: Desired["policies"] = noGrants.policies,
  ) {
    const ops = operations(desired.name);
    const { Attached, Inline } = yield* Effect.fromOption(
      Option.fromUndefinedOr(seen.Grants),
    );
    const inlineChanges = policies.compare(desired.policies, previous.policies);
    const attachmentChanges = attached.compare(
      desired.attachments,
      previous.attachments,
    );
    const groupChanges = memberships.compare(desired.groups, previous.groups);
    const tagChanges = tags.reconcile(desired.tags, previous.tags);

    yield* inlineChanges.planChanges(Effect.succeed(Inline)).pipe(
      Stream.runForEach(
        Effect.fnUntraced(function* ({ removed, changed }) {
          yield* Effect.forEach(
            removed,
            Effect.fnUntraced(function* (policy) {
              const matches = (prior: typeof inline.Type) =>
                policyEqual(prior.PolicyDocument, policy.PolicyDocument);
              const owned = Option.exists(
                Record.get(previous.policies, policy.PolicyName),
                matches,
              );
              const pending = Option.exists(
                Record.get(pendingPolicies, policy.PolicyName),
                matches,
              );

              yield* new PrincipalOwnershipConflict({ arn: seen.Arn }).pipe(
                Effect.when(Effect.succeed(!owned && !pending)),
              );

              yield* ops
                .deleteInline(policy.PolicyName)
                .pipe(Effect.catchIf(missing, () => Effect.void));
            }),
            { discard: true },
          );

          yield* Effect.forEach(
            changed,
            ({ PolicyName, PolicyDocument }) =>
              Schema.encodeEffect(policyDocument)(PolicyDocument).pipe(
                Effect.flatMap((text) => ops.putInline(PolicyName, text)),
              ),
            { discard: true },
          );
        }),
      ),
    );

    yield* attachmentChanges
      .planChanges(Effect.succeed(Attached))
      .pipe(
        Stream.runForEach(({ removed, changed }) =>
          Effect.forEach(
            removed,
            (arn) =>
              ops.detach(arn).pipe(Effect.catchIf(missing, () => Effect.void)),
            { discard: true },
          ).pipe(
            Effect.andThen(() =>
              Effect.forEach(changed, ops.attach, { discard: true }),
            ),
          ),
        ),
      );

    yield* ops
      .setPath(desired.Path)
      .pipe(Effect.when(Effect.succeed(seen.Path !== desired.Path)));

    const configureUser = Effect.fnUntraced(function* (
      user: typeof userObservation.Type,
    ) {
      const { UserName } = user;
      const { Groups, Tags, PermissionsBoundary } = yield* Effect.fromOption(
        Option.fromUndefinedOr(user.Details),
      );

      yield* groupChanges
        .planChanges(Effect.succeed(Groups))
        .pipe(
          Stream.runForEach(({ removed, changed }) =>
            Effect.forEach(
              removed,
              (GroupName) =>
                iam
                  .removeUserFromGroup({ UserName, GroupName })
                  .pipe(Effect.catchIf(missing, () => Effect.void)),
              { discard: true },
            ).pipe(
              Effect.andThen(() =>
                Effect.forEach(
                  changed,
                  (GroupName) => iam.addUserToGroup({ UserName, GroupName }),
                  { discard: true },
                ),
              ),
            ),
          ),
        );

      yield* tagChanges.planWrites.incremental(Effect.succeed(Tags)).pipe(
        Stream.runForEach(({ _tag, tags }) =>
          Match.value(_tag).pipe(
            Match.when("RemoveTags", () =>
              iam.untagUser({
                UserName,
                TagKeys: tags.map(({ Key }) => Key),
              }),
            ),
            Match.orElse(() => iam.tagUser({ UserName, Tags: tags })),
          ),
        ),
      );

      const actualPermissions = PermissionsBoundary?.PermissionsBoundaryArn;

      yield* Option.fromUndefinedOr(desired.permissions).pipe(
        Option.filter((arn) => arn !== actualPermissions),
        Option.map((PermissionsBoundary) =>
          iam.putUserPermissionsBoundary({ UserName, PermissionsBoundary }),
        ),
        Effect.transposeOption,
      );

      const removePermissions =
        desired.permissions === undefined &&
        previous.permissions !== undefined &&
        actualPermissions !== undefined;

      yield* new PrincipalOwnershipConflict({ arn: seen.Arn }).pipe(
        Effect.when(Effect.succeed(previous.permissions !== actualPermissions)),
        Effect.andThen(() => iam.deleteUserPermissionsBoundary({ UserName })),
        Effect.when(Effect.succeed(removePermissions)),
      );
    });

    yield* Match.value(seen).pipe(
      Match.when({ UserName: Match.string }, (user) => Option.some(user)),
      Match.orElse(() => Option.none()),
      Option.map(configureUser),
      Effect.transposeOption,
    );

    return (actual: typeof observation.Type) =>
      actual.Path === desired.Path &&
      Option.exists(
        Option.fromUndefinedOr(actual.Grants),
        ({ Attached, Inline }) =>
          inlineChanges.matches(Inline) && attachmentChanges.matches(Attached),
      ) &&
      ("GroupName" in actual ||
        Option.exists(
          Option.fromUndefinedOr(actual.Details),
          ({ Tags, Groups, PermissionsBoundary }) =>
            tagChanges.matches(Tags) &&
            groupChanges.matches(Groups) &&
            ((desired.permissions === undefined &&
              previous.permissions === undefined) ||
              PermissionsBoundary?.PermissionsBoundaryArn ===
                desired.permissions),
        ));
  });

  const submitGroup = (request: CreateGroupRequest) =>
    iam.createGroup(request).pipe(Effect.map(({ Group }) => Group));
  const submitUser = (request: CreateUserRequest) =>
    iam.createUser(request).pipe(Effect.map(({ User }) => User));

  const create = Effect.fn("IamPrincipal.create")(function* ({
    node,
  }: {
    readonly node: ResourceNode;
  }) {
    const desired = yield* prepare(node);

    const { observed, afterConfiguration } = yield* lifecycle.create(
      node,
      Match.value(desired.createRequest).pipe(
        Match.when({ GroupName: Match.string }, submitGroup),
        Match.orElse(submitUser),
        Effect.flatMap(Schema.decodeUnknownEffect(observation)),
      ),
      { checkpoint: observation },
    );

    const matches = yield* reconcile(observed.outputs, desired, noGrants);

    return yield* afterConfiguration.pipe(
      Stream.filter(({ outputs }) => matches(outputs)),
      lifecycle.confirmCreated,
    );
  });

  const update = Effect.fn("IamPrincipal.update")(function* ({
    node,
    current,
  }: ResourceUpdate) {
    const { desired, previous } = yield* Effect.all({
      desired: prepare(node),
      previous: prepare(current),
    }).pipe(Effect.mapError((cause) => new ResourceUpdateRejected({ cause })));

    const observed = yield* lifecycle.readForUpdate(current);
    const matches = yield* reconcile(observed, desired, previous);

    const read = yield* lifecycle.observeUpdate(node, outputs(observed));

    return yield* read.pipe(
      Stream.filter(({ outputs }) => matches(outputs)),
      lifecycle.confirmUpdate,
    );
  });

  const destroy = lifecycle.remove(({ node, pendingUpdate, observed }) =>
    Effect.gen(function* () {
      const previous = yield* prepare(node);
      const pending = yield* Option.match(
        Option.fromUndefinedOr(pendingUpdate),
        {
          onNone: () => Effect.succeed(previous),
          onSome: prepare,
        },
      );

      const name = principalName(observed);
      const combined = {
        ...previous,
        policies: { ...pending.policies, ...previous.policies },
        attachments: { ...previous.attachments, ...pending.attachments },
        groups: { ...previous.groups, ...pending.groups },
        tags: { ...previous.tags, ...pending.tags },
      };

      yield* reconcile(
        observed,
        {
          ...noGrants,
          name,
          Path: observed.Path,
          permissions: undefined,
        },
        combined,
        pending.policies,
      );

      yield* operations(name).destroy;
    }).pipe(Effect.catchIf(missing, () => Effect.void)),
  );

  const execute = Effect.fn("IamPrincipal.execute")(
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
});

/**
 * The group ID lets a stack detect reuse of its IAM name. Updates may move
 * the same group to a different path and reconcile the policies the stack
 * declares. A name reused by another group fails the ownership check.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetGroup, UpdateGroup and ListAttachedGroupPolicies)
 */
export class GroupPolicy extends Context.Service<GroupPolicy>()(
  "@nomoss/aws-provider/management/iam/principals/GroupPolicy",
  { make: principalPolicy("group") },
) {
  static readonly layer = Layer.effect(GroupPolicy, GroupPolicy.make);
}

/**
 * An IAM user can have policies and group memberships managed outside the
 * stack. Changing its declaration withdraws only grants the stack declared
 * before the change. Console credentials need a service that protects
 * passwords before the stack writes state.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetUser and ListGroupsForUser)
 */
export class UserPolicy extends Context.Service<UserPolicy>()(
  "@nomoss/aws-provider/management/iam/principals/UserPolicy",
  { make: principalPolicy("user") },
) {
  static readonly layer = Layer.effect(UserPolicy, UserPolicy.make);
}

/**
 * An IAM instance profile allows one role. A change removes the previous
 * declared role before adding the next one. The stack retains the profile
 * and refuses to remove a role attached independently.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (AddRoleToInstanceProfile and RemoveRoleFromInstanceProfile)
 */
export class InstanceProfilePolicy extends Context.Service<InstanceProfilePolicy>()(
  "@nomoss/aws-provider/management/iam/principals/InstanceProfilePolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generateName = yield* makeAwsResourceName;

      const outputs = (seen: typeof profileObservation.Type) =>
        Struct.omit(seen, ["Roles"]);
      const lookup = ({ InstanceProfileName }: typeof profileIdentity.Type) =>
        iam.getInstanceProfile({ InstanceProfileName }).pipe(
          Effect.flatMap(({ InstanceProfile }) =>
            Schema.decodeUnknownEffect(profileObservation)({
              ...InstanceProfile,
              Roles: InstanceProfile.Roles.map(({ RoleName }) => RoleName),
            }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );
      const lifecycle = resources.forResource(
        {
          identity: profileIdentity,
          lookup,
          projectOutputs: outputs,
          ownership: {
            matches: (saved, seen) =>
              saved.InstanceProfileId === seen.InstanceProfileId,
            onMismatch: ({ Arn }) =>
              new PrincipalOwnershipConflict({ arn: Arn }),
          },
        },
        "2 minutes",
      );

      const prepare = Effect.fn("InstanceProfile.prepare")(function* (
        node: ResourceNode,
      ) {
        const { InstanceProfileName, Roles, Path } = yield* model.decodeProps(
          node,
          AWSInstanceProfileRequestSchema,
        );

        const profileName = yield* resolveAwsResourceName(
          generateName,
          node,
          InstanceProfileName,
        );

        const request = yield* pipe(
          Option.match(Option.fromUndefinedOr(Path), {
            onNone: () => ({ InstanceProfileName: profileName }),
            onSome: (Path) => ({ InstanceProfileName: profileName, Path }),
          }),
          Schema.decodeUnknownEffect(CreateInstanceProfileRequest),
        );
        const roles = yield* Schema.decodeUnknownEffect(
          Schema.Array(RoleNameType).check(Schema.isMaxLength(1)),
        )(Roles);

        return { request, RoleName: roles[0] };
      });

      const setRole = Effect.fn("InstanceProfile.setRole")(function* (
        { InstanceProfileName, Roles }: typeof profileObservation.Type,
        next: string | undefined,
        previous: ReadonlyArray<string | undefined>,
      ) {
        const roles = yield* Effect.fromOption(Option.fromUndefinedOr(Roles));
        const attached = roles[0];

        yield* Option.fromUndefinedOr(attached).pipe(
          Option.map((RoleName) =>
            new ProfileRoleConflict({ profileName: InstanceProfileName }).pipe(
              Effect.when(Effect.succeed(!previous.includes(RoleName))),
              Effect.andThen(() =>
                iam.removeRoleFromInstanceProfile({
                  InstanceProfileName,
                  RoleName,
                }),
              ),
            ),
          ),
          Effect.transposeOption,
          Effect.andThen(() =>
            Option.fromUndefinedOr(next).pipe(
              Option.map((RoleName) =>
                iam.addRoleToInstanceProfile({ InstanceProfileName, RoleName }),
              ),
              Effect.transposeOption,
            ),
          ),
          Effect.when(Effect.succeed(attached !== next)),
        );
      });

      const create = Effect.fn("InstanceProfile.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          iam.createInstanceProfile(desired.request).pipe(
            Effect.flatMap(({ InstanceProfile }) =>
              Schema.decodeUnknownEffect(profileObservation)({
                ...InstanceProfile,
                Roles: InstanceProfile.Roles.map(({ RoleName }) => RoleName),
              }),
            ),
          ),
          { checkpoint: profileIdentity },
        );

        yield* setRole(observed.outputs, desired.RoleName, []);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) =>
            Option.exists(
              Option.fromUndefinedOr(outputs.Roles),
              (roles) => roles[0] === desired.RoleName,
            ),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("InstanceProfile.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const saved = yield* lifecycle.readForUpdate(current);

        yield* setRole(saved, desired.RoleName, [previous.RoleName]).pipe(
          Effect.catchTag("ProfileRoleConflict", (cause) =>
            Effect.fail(new ResourceUpdateRejected({ cause })),
          ),
        );

        const read = yield* lifecycle.observeUpdate(node, outputs(saved));

        return yield* read.pipe(
          Stream.filter(({ outputs }) =>
            Option.exists(
              Option.fromUndefinedOr(outputs.Roles),
              (roles) => roles[0] === desired.RoleName,
            ),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity, observed, node, pendingUpdate }) =>
          Effect.gen(function* () {
            const previous = yield* prepare(node);
            const pending = yield* Option.match(
              Option.fromUndefinedOr(pendingUpdate),
              {
                onNone: () => Effect.succeed(previous),
                onSome: prepare,
              },
            );

            yield* setRole(observed, undefined, [
              previous.RoleName,
              pending.RoleName,
            ]);

            yield* iam.deleteInstanceProfile(identity);
          }).pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("InstanceProfile.execute")(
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
    InstanceProfilePolicy,
    InstanceProfilePolicy.make,
  );
}
