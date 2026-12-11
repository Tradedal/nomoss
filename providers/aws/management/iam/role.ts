import { makeIAMClient } from "@nomoss/aws/iam";
import { AttachRolePolicyRequest, Role, Tag } from "@nomoss/aws/iam/schemas";
import { AwsAccountId, AwsArn, AwsRegionName } from "@nomoss/aws/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Function as Fn,
  HashSet,
  JsonPatch,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
} from "effect";
import { Digest } from "effect/crypto";
import type { ResourceRemoval } from "nomoss/core/resource/lifecycle";
import {
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import type { ResourceEntryChanges } from "nomoss/core/resource/resourceEntries";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSRoleRequestSchema } from "../../generated/resources/iam/role.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { AwsResourceTags } from "../resourceTags.js";

const roleIdentity = Role.mapFields(({ RoleId, RoleName }) => ({
  RoleId: RoleId.pipe(Schema.brand("IamRoleId")),
  RoleName: RoleName.pipe(Schema.brand("IamRoleName")),
  Arn: AwsArn,
}));
type RoleIdentity = typeof roleIdentity.Type;

const roleObservation = roleIdentity.mapFields((identity) => ({
  ...identity,
  current: Schema.optionalKey(Role),
}));
type RoleObservation = typeof roleObservation.Type;

const policyDocument = Schema.fromJsonString(Schema.JsonObject);

// IAM percent encodes the JSON returned by GetRole and GetRolePolicy.
// Comparing the decoded objects prevents formatting from causing a write.
// See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole and GetRolePolicy).
const returnedPolicy = Schema.StringFromUriComponent.pipe(
  Schema.decodeTo(policyDocument),
);

const isPolicyObject = Schema.is(Schema.JsonObject);
const isStatementList = Schema.is(Schema.Array(Schema.Json));
const isSingleConditionValue = Schema.is(
  Schema.Tuple([Schema.Union([Schema.String, Schema.Finite, Schema.Boolean])]),
);

/**
 * The normalizePolicyConditions function treats a scalar and a list containing
 * that same value as the same condition. IAM can return either representation
 * after a write, so a role can be confirmed when its permissions match.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole and GetRolePolicy)
 * @see https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html (condition_value_list)
 */
const normalizePolicyConditions = (policy: Schema.JsonObject) => {
  const normalizeOperator = (operator: Schema.Json) =>
    Match.value(operator).pipe(
      Match.when(isPolicyObject, (keys) =>
        Record.map(keys, (value) =>
          Match.value(value).pipe(
            Match.when(isSingleConditionValue, ([only]) => only),
            Match.orElse(() => value),
          ),
        ),
      ),
      Match.orElse(() => operator),
    );

  const normalizeStatement = (statement: Schema.Json) =>
    Match.value(statement).pipe(
      Match.when(isPolicyObject, (object) =>
        Match.value(object.Condition).pipe(
          Match.when(isPolicyObject, (condition) => ({
            ...object,
            Condition: Record.map(condition, normalizeOperator),
          })),
          Match.orElse(() => object),
        ),
      ),
      Match.orElse(() => statement),
    );

  const normalized: Schema.JsonObject = Record.map(policy, (value, key) =>
    Match.value(key).pipe(
      Match.when("Statement", () =>
        Match.value(value).pipe(
          Match.when(isStatementList, (statements) =>
            Arr.map(statements, normalizeStatement),
          ),
          Match.orElse(() => normalizeStatement(value)),
        ),
      ),
      Match.orElse(() => value),
    ),
  );

  return normalized;
};

const policyEqual = (desired: Schema.JsonObject, observed: Schema.JsonObject) =>
  JsonPatch.get(
    normalizePolicyConditions(desired),
    normalizePolicyConditions(observed),
  ).length === 0;

type InlinePolicy = {
  readonly name: string;
  readonly document: Schema.JsonObject;
};

const policyName = ({ name }: InlinePolicy) => name;
const samePolicy = (expected: InlinePolicy, actual: InlinePolicy) =>
  policyEqual(expected.document, actual.document);

// IAM uses the same ARN type for attachment requests and observations.
// The account field contains "aws" for policies published by AWS and an
// account ID for policies managed in an AWS account.
// See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json
// (AttachRolePolicy, AttachRolePolicyRequest.PolicyArn, and AttachedPolicy.PolicyArn).
const attachedPolicyArn = AttachRolePolicyRequest.fields.PolicyArn.pipe(
  Schema.brand("IamAttachedPolicyArn"),
);
type AttachedPolicyArn = typeof attachedPolicyArn.Type;

const missingRole = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    statusCode: Schema.Literal(404),
    code: Schema.Literal("NoSuchEntity"),
    modeledName: Schema.Literal("NoSuchEntityException"),
  }),
);

class IamRoleOwnershipMismatch extends Data.TaggedError(
  "IamRoleOwnershipMismatch",
)<{
  readonly roleName: string;
  readonly roleId: string;
}> {
  override get message() {
    return `IAM role ${this.roleName} no longer has saved ID ${this.roleId}`;
  }
}

const roleNameSeed = Schema.fromJsonString(
  Schema.Tuple([
    AwsAccountId,
    AwsRegionName,
    Schema.String,
    Schema.String,
    Schema.Int,
  ]),
);

/**
 * The IamRolePolicy service requires the saved RoleId to match the role
 * IAM returns by name. IAM can reuse a deleted role's name. If the ID
 * differs, Nomoss keeps the saved record and stops before making changes.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (Role.RoleId and GetRole)
 * @see ../../../../refs/effect/migration/services.md (Context.Service with make)
 */
export class IamRolePolicy extends Context.Service<IamRolePolicy>()(
  "@nomoss/aws/management/iam/role/IamRolePolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const environment = yield* AwsEnvironment;
      const digest = yield* Digest.Digest;
      const entries = yield* AwsResourceEntries;
      const resourceLifecycle = yield* ResourceLifecycle;

      const inlinePolicies = entries.forEntries(
        "Policies",
        policyName,
        samePolicy,
      );
      const managedPolicies = entries.forEntries(
        "ManagedPolicyArns",
        Fn.identity<AttachedPolicyArn>,
        Str.Equivalence,
      );
      const tagService = yield* AwsResourceTags;

      // IAM role tag keys share one slot across spellings. Keep the declared
      // spelling in TagRole requests when the stack changes the key's case.
      // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (TagRole).
      const tags = tagService.forResource({
        declared: Schema.Array(Tag),
        observed: Schema.Array(Tag),
        key: ({ Key }) => Str.toLowerCase(Key),
      });

      const lifecycle = resourceLifecycle.forResource(
        {
          identity: roleIdentity,
          lookup: ({ RoleName }) =>
            iam.getRole({ RoleName }).pipe(
              Effect.flatMap(({ Role }) =>
                Schema.decodeUnknownEffect(roleObservation)({
                  ...Role,
                  current: Role,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missingRole, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, observed) => saved.RoleId === observed.RoleId,
            onMismatch: ({ RoleName, RoleId }) =>
              new IamRoleOwnershipMismatch({
                roleName: RoleName,
                roleId: RoleId,
              }),
          },
          projectOutputs: ({ RoleName, RoleId, Arn }) => ({
            RoleName,
            RoleId,
            Arn,
          }),
        },
        "2 minutes",
      );

      const generatedName = Effect.fn("IamRole.generatedName")(function* (
        node: ResourceNode,
      ) {
        const { account, region } = yield* environment.resolve();
        const stackName = yield* ResourceCommandStackName.pipe(
          Effect.flatMap(Effect.fromOption),
        );

        const seed = yield* Schema.encodeEffect(roleNameSeed)([
          account,
          region,
          stackName,
          node.key.logicalId,
          resourceGeneration(node),
        ]);

        const hash = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(seed),
        );

        return `nomoss-${Str.takeLeft(48)(hash)}`;
      });

      const decodeDeclaredPolicy = (document: Schema.JsonObject | string) =>
        Match.value(document).pipe(
          Match.when(Match.string, (text) =>
            Schema.decodeEffect(policyDocument)(text),
          ),
          Match.orElse((object) => Effect.succeed(object)),
        );

      const prepare = Effect.fn("IamRole.prepare")(function* (
        node: ResourceNode,
      ) {
        const {
          AssumeRolePolicyDocument,
          ManagedPolicyArns = [],
          Policies = [],
          Tags,
          ...properties
        } = yield* model.decodeProps(node, AWSRoleRequestSchema);

        const trust = yield* decodeDeclaredPolicy(AssumeRolePolicyDocument);
        const inline = yield* Effect.forEach(
          Policies,
          ({ PolicyName, PolicyDocument }) =>
            decodeDeclaredPolicy(PolicyDocument).pipe(
              Effect.map((document) => ({ name: PolicyName, document })),
            ),
        );

        const policies = yield* inlinePolicies.prepare(inline);
        const attachments = yield* Effect.forEach(ManagedPolicyArns, (arn) =>
          Schema.decodeEffect(attachedPolicyArn)(arn),
        ).pipe(Effect.flatMap(managedPolicies.prepare));
        const roleTags = yield* tags.prepare(Tags ?? []);

        return {
          properties,
          trust,
          policies,
          attachments,
          tags: roleTags,
          includeTagsOnCreate: Tags !== undefined,
        };
      });

      type RoleConfiguration = Effect.Success<ReturnType<typeof prepare>>;

      /**
       * The readAttachmentArns function reads every IAM page. A caller deciding
       * whether to attach or detach a policy needs the complete list.
       *
       * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (ListAttachedRolePoliciesResponse)
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runCollect)
       */
      const readAttachmentArns = Effect.fn("IamRole.readAttachmentArns")(
        (RoleName: RoleIdentity["RoleName"]) =>
          iam.listAttachedRolePoliciesPages({ RoleName }).pipe(
            Stream.runCollect,
            Effect.map(
              Arr.flatMap(({ AttachedPolicies = [] }) => AttachedPolicies),
            ),
            Effect.flatMap((attached) =>
              Effect.forEach(attached, ({ PolicyArn }) =>
                Schema.decodeUnknownEffect(attachedPolicyArn)(PolicyArn),
              ),
            ),
          ),
      );

      // DetachRolePolicy and DeleteRolePolicy can report NoSuchEntity after
      // a policy is removed. Both callers can treat that entry as absent.
      // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json
      // (DetachRolePolicy and DeleteRolePolicy).
      const detachManagedPolicy = Effect.fn("IamRole.detachManagedPolicy")(
        (RoleName: RoleIdentity["RoleName"], PolicyArn: AttachedPolicyArn) =>
          iam
            .detachRolePolicy({ RoleName, PolicyArn })
            .pipe(Effect.catchIf(missingRole, () => Effect.void)),
      );

      const deleteInlinePolicy = Effect.fn("IamRole.deleteInlinePolicy")(
        (RoleName: RoleIdentity["RoleName"], PolicyName: string) =>
          iam
            .deleteRolePolicy({ RoleName, PolicyName })
            .pipe(Effect.catchIf(missingRole, () => Effect.void)),
      );

      const reconcileAttachments = Effect.fn("IamRole.reconcileAttachments")(
        function* (
          { RoleName }: RoleIdentity,
          desired: RoleConfiguration["attachments"],
          previous: RoleConfiguration["attachments"],
        ) {
          const comparison = managedPolicies.compare(desired, previous);
          const read = readAttachmentArns(RoleName);

          const apply = Effect.fnUntraced(function* ({
            changed,
            removed,
          }: ResourceEntryChanges<AttachedPolicyArn>) {
            yield* Effect.forEach(
              removed,
              (PolicyArn) => detachManagedPolicy(RoleName, PolicyArn),
              { discard: true },
            );

            yield* Effect.forEach(
              changed,
              (PolicyArn) => iam.attachRolePolicy({ RoleName, PolicyArn }),
              { discard: true },
            );
          });

          yield* read.pipe(comparison.planChanges, Stream.runForEach(apply));

          return comparison.confirmed(read);
        },
      );

      const readRolePolicies = Effect.fn("IamRole.readRolePolicies")(
        (RoleName: RoleIdentity["RoleName"], names: ReadonlyArray<string>) =>
          Effect.forEach(names, (PolicyName) =>
            iam.getRolePolicy({ RoleName, PolicyName }).pipe(
              Effect.flatMap(({ PolicyName, PolicyDocument }) =>
                Schema.decodeEffect(returnedPolicy)(PolicyDocument).pipe(
                  Effect.map((document) => ({ name: PolicyName, document })),
                ),
              ),
              Effect.asSome,
              Effect.catchIf(missingRole, () => Effect.succeedNone),
              inlinePolicies.verifyKey(PolicyName),
            ),
          ).pipe(Effect.map(Arr.getSomes)),
      );

      const reconcilePolicies = Effect.fn("IamRole.reconcilePolicies")(
        function* (
          { RoleName }: RoleIdentity,
          desired: RoleConfiguration["policies"],
          previous: RoleConfiguration["policies"],
        ) {
          const names = Arr.union(Record.keys(desired), Record.keys(previous));
          const comparison = inlinePolicies.compare(desired, previous);
          const read = readRolePolicies(RoleName, names);

          const apply = Effect.fnUntraced(function* ({
            changed,
            removed,
          }: ResourceEntryChanges<InlinePolicy>) {
            yield* Effect.forEach(
              removed,
              ({ name }) => deleteInlinePolicy(RoleName, name),
              { discard: true },
            );

            yield* Effect.forEach(
              changed,
              ({ name: PolicyName, document }) =>
                Schema.encodeEffect(policyDocument)(document).pipe(
                  Effect.flatMap((PolicyDocument) =>
                    iam.putRolePolicy({
                      RoleName,
                      PolicyName,
                      PolicyDocument,
                    }),
                  ),
                ),
              { discard: true },
            );
          });

          yield* read.pipe(comparison.planChanges, Stream.runForEach(apply));

          return comparison.confirmed(read);
        },
      );

      const readRoleTags = Effect.fn("IamRole.readRoleTags")(
        (RoleName: RoleIdentity["RoleName"]) =>
          iam
            .listRoleTagsPages({ RoleName })
            .pipe(
              Stream.runCollect,
              Effect.map(Arr.flatMap(({ Tags }) => Tags)),
            ),
      );

      const reconcileTags = Effect.fn("IamRole.reconcileTags")(function* (
        { RoleName }: RoleIdentity,
        desired: RoleConfiguration["tags"],
        previous: RoleConfiguration["tags"],
      ) {
        const change = tags.reconcile(desired, previous);
        const read = readRoleTags(RoleName);

        yield* read.pipe(
          change.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  iam.untagRole({
                    RoleName,
                    TagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
                UpsertTags: ({ tags }) => iam.tagRole({ RoleName, Tags: tags }),
              }),
            ),
          ),
        );

        return change.confirm(read);
      });

      const trustMatches = (desired: Schema.JsonObject, role: Role) =>
        Option.fromUndefinedOr(role.AssumeRolePolicyDocument).pipe(
          Option.map(Schema.decodeEffect(returnedPolicy)),
          Effect.transposeOption,
          Effect.map(
            Option.exists((document) => policyEqual(desired, document)),
          ),
        );

      const reconcileTrust = Effect.fn("IamRole.reconcileTrust")(function* (
        current: Role,
        desired: Schema.JsonObject,
      ) {
        const { RoleName } = current;

        yield* Schema.encodeEffect(policyDocument)(desired).pipe(
          Effect.flatMap((PolicyDocument) =>
            iam.updateAssumeRolePolicy({ RoleName, PolicyDocument }),
          ),
          Effect.when(
            trustMatches(desired, current).pipe(Effect.map((same) => !same)),
          ),
        );

        return (role: Role) => trustMatches(desired, role);
      });

      const reconcileSettings = Effect.fn("IamRole.reconcileSettings")(
        function* (
          current: Role,
          desired: RoleConfiguration["properties"],
          previous?: RoleConfiguration["properties"],
        ) {
          const { RoleName } = current;

          const { Description, MaxSessionDuration, PermissionsBoundary, Path } =
            desired;

          // UpdateRole preserves omitted settings. When the stack withdraws
          // a description or session limit, restore the creation defaults.
          // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreateRoleRequest and UpdateRoleRequest).
          const description = Option.fromUndefinedOr(Description).pipe(
            Option.orElse(() =>
              Option.map(
                Option.fromUndefinedOr(previous?.Description),
                () => "",
              ),
            ),
          );
          const duration = Option.fromUndefinedOr(MaxSessionDuration).pipe(
            Option.orElse(() =>
              Option.map(
                Option.fromUndefinedOr(previous?.MaxSessionDuration),
                () => 3600,
              ),
            ),
          );
          const managesPermissions =
            PermissionsBoundary !== undefined ||
            previous?.PermissionsBoundary !== undefined;

          const descriptionChange = Option.filter(
            description,
            (value) => value !== (current.Description ?? ""),
          );
          const durationChange = Option.filter(
            duration,
            (value) => value !== current.MaxSessionDuration,
          );

          // A description-only change keeps using UpdateRoleDescription so
          // callers with that IAM permission can still make the change.
          // UpdateRole accepts both fields when the session limit changes.
          // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json
          // (UpdateRoleDescription and UpdateRoleRequest).
          yield* Option.match(durationChange, {
            onNone: () =>
              descriptionChange.pipe(
                Option.map((Description) =>
                  iam.updateRoleDescription({ RoleName, Description }),
                ),
                Effect.transposeOption,
              ),
            onSome: (MaxSessionDuration) =>
              Option.match(descriptionChange, {
                onNone: () => iam.updateRole({ RoleName, MaxSessionDuration }),
                onSome: (Description) =>
                  iam.updateRole({ RoleName, MaxSessionDuration, Description }),
              }),
          });

          yield* Option.fromUndefinedOr(PermissionsBoundary).pipe(
            Option.match({
              onNone: () => iam.deleteRolePermissionsBoundary({ RoleName }),
              onSome: (PermissionsBoundary) =>
                iam.putRolePermissionsBoundary({
                  RoleName,
                  PermissionsBoundary,
                }),
            }),
            Effect.when(
              Effect.succeed(
                managesPermissions &&
                  current.PermissionsBoundary?.PermissionsBoundaryArn !==
                    PermissionsBoundary,
              ),
            ),
          );

          return (role: Role) =>
            role.Path === (Path ?? "/") &&
            Option.match(description, {
              onNone: Fn.constTrue,
              onSome: (Description) => (role.Description ?? "") === Description,
            }) &&
            Option.match(duration, {
              onNone: Fn.constTrue,
              onSome: (MaxSessionDuration) =>
                role.MaxSessionDuration === MaxSessionDuration,
            }) &&
            (!managesPermissions ||
              role.PermissionsBoundary?.PermissionsBoundaryArn ===
                PermissionsBoundary);
        },
      );

      const configure = Effect.fn("IamRole.configure")(function* (
        observed: RoleObservation,
        desired: RoleConfiguration,
        previous?: RoleConfiguration,
      ) {
        const current = yield* Effect.fromNullishOr(observed.current);

        const trustConfirmed = yield* reconcileTrust(current, desired.trust);
        const settingsConfirmed = yield* reconcileSettings(
          current,
          desired.properties,
          previous?.properties,
        );
        const attachmentsConfirmed = yield* reconcileAttachments(
          observed,
          desired.attachments,
          previous?.attachments ?? {},
        );
        const policiesConfirmed = yield* reconcilePolicies(
          observed,
          desired.policies,
          previous?.policies ?? {},
        );
        const tagsConfirmed = yield* reconcileTags(
          observed,
          desired.tags,
          previous?.tags ?? {},
        );

        return ({ current }: RoleObservation) =>
          Option.fromUndefinedOr(current).pipe(
            Option.filter(settingsConfirmed),
            Option.map((role) =>
              Effect.all([
                trustConfirmed(role),
                attachmentsConfirmed,
                policiesConfirmed,
                tagsConfirmed,
              ]).pipe(Effect.map(Arr.every(Boolean))),
            ),
            Effect.transposeOption,
            Effect.map(Option.getOrElse(Fn.constFalse)),
          );
      });

      const submit = Effect.fn("IamRole.submit")(function* (
        node: ResourceNode,
        { properties, trust, tags, includeTagsOnCreate }: RoleConfiguration,
      ) {
        const RoleName = yield* Option.fromUndefinedOr(
          properties.RoleName,
        ).pipe(
          Option.match({
            onNone: () => generatedName(node),
            onSome: Effect.succeed,
          }),
        );

        const AssumeRolePolicyDocument =
          yield* Schema.encodeEffect(policyDocument)(trust);

        return yield* iam
          .createRole({
            ...properties,
            RoleName,
            AssumeRolePolicyDocument,
            ...Match.value(includeTagsOnCreate).pipe(
              Match.when(true, () => ({ Tags: Record.values(tags) })),
              Match.orElse(() => ({})),
            ),
          })
          .pipe(
            Effect.flatMap(({ Role }) =>
              Schema.decodeUnknownEffect(roleObservation)(Role),
            ),
          );
      });

      /**
       * The destroy service method removes policies named by the last applied
       * declaration or an unfinished update. IAM reports DeleteConflict when
       * a policy or instance profile attached outside the stack still uses
       * the role. The caller can remove that association and retry.
       *
       * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (DeleteRole)
       * @see ../../../../docs/application/resource-operations.md (Remove a resource)
       */
      const destroy = lifecycle.remove(
        Effect.fn("IamRole.destroy")(
          function* ({
            identity,
            node,
            pendingUpdate,
          }: ResourceRemoval & { readonly identity: RoleIdentity }) {
            const { RoleName } = identity;
            const applied = yield* model.decodeProps(
              node,
              AWSRoleRequestSchema,
            );

            const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
              Option.map((request) =>
                model.decodeProps(request, AWSRoleRequestSchema),
              ),
              Effect.transposeOption,
            );

            // DeleteRole requires the inline and managed policies to be
            // removed first. An unfinished update may have added a policy,
            // so teardown uses both declarations to determine ownership.
            // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (DeleteRole).
            const declarations = Arr.prepend(Option.toArray(pending), applied);
            const attachments = HashSet.fromIterable(
              Arr.flatMap(
                declarations,
                ({ ManagedPolicyArns = [] }) => ManagedPolicyArns,
              ),
            );
            const policies = HashSet.fromIterable(
              Arr.flatMap(declarations, ({ Policies = [] }) =>
                Arr.map(Policies, ({ PolicyName }) => PolicyName),
              ),
            );

            yield* readAttachmentArns(RoleName).pipe(
              Effect.map(Arr.filter((arn) => HashSet.has(attachments, arn))),
              Effect.flatMap((arns) =>
                Effect.forEach(
                  arns,
                  (PolicyArn) => detachManagedPolicy(RoleName, PolicyArn),
                  { discard: true },
                ),
              ),
              Effect.when(Effect.succeed(HashSet.size(attachments) > 0)),
            );

            yield* iam.listRolePoliciesPages({ RoleName }).pipe(
              Stream.runCollect,
              Effect.map(Arr.flatMap(({ PolicyNames }) => PolicyNames)),
              Effect.map(Arr.filter((name) => HashSet.has(policies, name))),
              Effect.flatMap((names) =>
                Effect.forEach(
                  names,
                  (PolicyName) => deleteInlinePolicy(RoleName, PolicyName),
                  { discard: true },
                ),
              ),
              Effect.when(Effect.succeed(HashSet.size(policies) > 0)),
            );

            yield* iam.deleteRole({ RoleName });
          },
          // The shared lifecycle reads the role again before it releases
          // the saved ID, including when an IAM lookup reports absence.
          // See src/core/resource/resourceLifecycle.ts (ResourceLifecycle.remove).
          Effect.catchIf(missingRole, () => Effect.void),
        ),
      );

      /**
       * The create service method reports success after IAM confirms the
       * declared configuration. A retry uses the saved role ID to finish any
       * configuration that was still pending after IAM created the role.
       *
       * @see ../../../../docs/application/resource-operations.md (Create a resource)
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
       */
      const create = Effect.fn("IamRole.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          submit(node, desired),
          { checkpoint: roleObservation },
        );

        const confirmsConfiguration = yield* configure(
          observed.outputs,
          desired,
        );

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => confirmsConfiguration(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The update service method uses the last applied declaration to decide
       * which entries the stack can remove. A policy document with invalid
       * JSON fails before any write, leaving the caller free to correct it
       * and retry with the same role.
       *
       * @see ../../../../docs/application/resource-operations.md (Update a resource)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (mapError)
       */
      const update = Effect.fn("IamRole.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);

        const confirmsConfiguration = yield* configure(
          observed,
          desired,
          previous,
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => confirmsConfiguration(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * The read service method distinguishes confirmed absence from a failed
       * request. The stack can discard the saved ID after confirmed absence.
       *
       * @see ../../../../docs/application/resource-operations.md (Read a saved resource)
       * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole)
       */
      const read = lifecycle.observe;

      /**
       * The execute service method accepts a command from the stack and keeps
       * that command on the failure when its action is unsupported.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (commandAction)
       */
      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(IamRolePolicy, IamRolePolicy.make);
}
