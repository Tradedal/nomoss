import { makeIAMClient } from "@nomoss/aws/iam";
import {
  AttachRolePolicyRequest,
  Role,
  type Tag,
} from "@nomoss/aws/iam/schemas";
import { AwsAccountId, AwsArn, AwsRegionName } from "@nomoss/aws/model";
import {
  Array as Arr,
  Data,
  Effect,
  Function as Fn,
  HashSet,
  JsonPatch,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  prepareResourceEntries,
  reconcileNamedResourceEntries,
  reconcileResourceEntries,
} from "nomoss/core/resource/resourceEntries";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSRoleOutputsSchema,
  AWSRoleRequestSchema,
  AWSRoleResourceSchema,
} from "../../generated/resources/iam/role.js";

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

// GetRole and GetRolePolicy encode their policy documents. Decode both forms
// before comparison so JSON formatting does not cause a policy update.
// See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRole and GetRolePolicy).
const policyDocument = Schema.fromJsonString(Schema.JsonObject);
const returnedPolicy = Schema.StringFromUriComponent.pipe(
  Schema.decodeTo(policyDocument),
);
const policyEqual = (desired: Schema.JsonObject, observed: Schema.JsonObject) =>
  JsonPatch.get(desired, observed).length === 0;

type InlinePolicy = {
  readonly name: string;
  readonly document: Schema.JsonObject;
};
const policyName = ({ name }: InlinePolicy) => name;
const samePolicy = (expected: InlinePolicy, actual: InlinePolicy) =>
  policyEqual(expected.document, actual.document);
const tagKey = ({ Key }: Tag) => Str.toLowerCase(Key);
const sameTag = (expected: Tag, actual: Tag) =>
  expected.Key === actual.Key && expected.Value === actual.Value;

// IAM uses the same ARN type for attachment requests and observations.
// The account field contains "aws" for policies published by AWS and an
// account ID for policies managed in an AWS account.
// See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json
// (AttachRolePolicy, AttachRolePolicyRequest.PolicyArn, and AttachedPolicy.PolicyArn).
const attachedPolicyArn = AttachRolePolicyRequest.fields.PolicyArn.pipe(
  Schema.brand("IamAttachedPolicyArn"),
);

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
 * The makeIamRoleManagement factory gives the stack a policy that checks
 * RoleId because IAM can reuse a deleted role's name. If the ID differs
 * from the saved ID, Nomoss keeps its record and stops before it changes
 * the other role.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (Role, GetRole, and DeleteRole)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (ResourceLifecycle.make)
 */
export const makeIamRoleManagement = Effect.gen(function* () {
  const iam = yield* makeIAMClient;
  const model = yield* ResourceModel;
  const environment = yield* AwsEnvironment;
  const digest = yield* Digest.Digest;

  yield* model.registerOutputsSchema(
    AWSRoleResourceSchema,
    AWSRoleOutputsSchema,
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

  const policy = (document: Schema.JsonObject | string) =>
    Match.value(document).pipe(
      Match.when(Match.string, (text) =>
        Schema.decodeEffect(policyDocument)(text),
      ),
      Match.orElse((object) => Effect.succeed(object)),
    );

  const prepare = Effect.fn("IamRole.prepare")(function* (node: ResourceNode) {
    const {
      AssumeRolePolicyDocument,
      ManagedPolicyArns = [],
      Policies = [],
      Tags,
      ...properties
    } = yield* model.decodeProps(node, AWSRoleRequestSchema);

    const trust = yield* policy(AssumeRolePolicyDocument);
    const inline = yield* Effect.forEach(
      Policies,
      ({ PolicyName, PolicyDocument }) =>
        policy(PolicyDocument).pipe(
          Effect.map((document) => ({ name: PolicyName, document })),
        ),
    );
    const policies = yield* prepareResourceEntries(
      "Policies",
      inline,
      policyName,
      samePolicy,
    );
    const attachments = yield* Effect.forEach(ManagedPolicyArns, (arn) =>
      Schema.decodeEffect(attachedPolicyArn)(arn),
    ).pipe(
      Effect.flatMap((arns) =>
        prepareResourceEntries(
          "ManagedPolicyArns",
          arns,
          Fn.identity,
          Str.Equivalence,
        ),
      ),
    );
    const tags = yield* prepareResourceEntries(
      "Tags",
      Tags ?? [],
      tagKey,
      sameTag,
    );

    return {
      properties,
      trust,
      policies,
      attachments,
      tags,
      declaredTags: Tags,
    };
  });
  type RoleConfiguration = Effect.Success<ReturnType<typeof prepare>>;

  const lookup = ({ RoleName }: RoleIdentity) =>
    iam.getRole({ RoleName }).pipe(
      Effect.flatMap(({ Role }) =>
        Schema.decodeUnknownEffect(roleObservation)({ ...Role, current: Role }),
      ),
      Effect.asSome,
      Effect.catchIf(missingRole, () => Effect.succeedNone),
    );

  const lifecycle = yield* ResourceLifecycle.make(
    {
      identity: roleIdentity,
      lookup,
      ownership: {
        matches: (saved, observed) => saved.RoleId === observed.RoleId,
        onMismatch: ({ RoleName, RoleId }) =>
          new IamRoleOwnershipMismatch({ roleName: RoleName, roleId: RoleId }),
      },
      projectOutputs: ({ RoleName, RoleId, Arn }) => ({
        RoleName,
        RoleId,
        Arn,
      }),
    },
    "2 minutes",
  );

  const ignoreMissing = <A, E, R>(effect: Effect.Effect<A, E, R>) =>
    effect.pipe(Effect.catchIf(missingRole, () => Effect.void));

  /**
   * The readAttachmentArns operation gives update and teardown the complete
   * set of attached policies before they start detaching any of them. IAM
   * can return the set across several pages, so one page cannot establish
   * whether a requested policy is attached.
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

  const reconcileAttachments = (
    { RoleName }: RoleIdentity,
    desired: RoleConfiguration["attachments"],
    previous: RoleConfiguration["attachments"],
  ) =>
    reconcileResourceEntries(desired, previous, {
      key: Fn.identity,
      equivalent: Str.Equivalence,
      read: readAttachmentArns(RoleName),
      write: (changed, removed) =>
        Effect.forEach(
          removed,
          (PolicyArn) =>
            ignoreMissing(iam.detachRolePolicy({ RoleName, PolicyArn })),
          { discard: true },
        ).pipe(
          Effect.flatMap(() =>
            Effect.forEach(
              changed,
              (PolicyArn) => iam.attachRolePolicy({ RoleName, PolicyArn }),
              { discard: true },
            ),
          ),
        ),
    });

  const reconcilePolicies = (
    { RoleName }: RoleIdentity,
    desired: RoleConfiguration["policies"],
    previous: RoleConfiguration["policies"],
  ) =>
    reconcileNamedResourceEntries(desired, previous, {
      key: policyName,
      equivalent: samePolicy,
      // GetRolePolicy returns the provider's name with the document so
      // reconciliation can verify the response belongs to the requested entry.
      // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRolePolicyResponse).
      get: (PolicyName) =>
        iam.getRolePolicy({ RoleName, PolicyName }).pipe(
          Effect.flatMap(({ PolicyName, PolicyDocument }) =>
            Schema.decodeEffect(returnedPolicy)(PolicyDocument).pipe(
              Effect.map((document) => ({ name: PolicyName, document })),
            ),
          ),
          Effect.asSome,
          Effect.catchIf(missingRole, () => Effect.succeedNone),
        ),
      put: ({ name: PolicyName, document }) =>
        Schema.encodeEffect(policyDocument)(document).pipe(
          Effect.flatMap((PolicyDocument) =>
            iam.putRolePolicy({ RoleName, PolicyName, PolicyDocument }),
          ),
        ),
      remove: ({ name: PolicyName }) =>
        ignoreMissing(iam.deleteRolePolicy({ RoleName, PolicyName })),
    });

  const reconcileTags = (
    { RoleName }: RoleIdentity,
    desired: RoleConfiguration["tags"],
    previous: RoleConfiguration["tags"],
  ) =>
    reconcileResourceEntries(desired, previous, {
      key: tagKey,
      equivalent: sameTag,
      read: iam
        .listRoleTagsPages({ RoleName })
        .pipe(Stream.runCollect, Effect.map(Arr.flatMap(({ Tags }) => Tags))),
      write: (changed, removed) =>
        iam
          .untagRole({ RoleName, TagKeys: Arr.map(removed, ({ Key }) => Key) })
          .pipe(
            Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(removed))),
            Effect.andThen(
              iam
                .tagRole({ RoleName, Tags: changed })
                .pipe(
                  Effect.when(
                    Effect.succeed(Arr.isReadonlyArrayNonEmpty(changed)),
                  ),
                ),
            ),
          ),
    });

  const configure = Effect.fn("IamRole.configure")(function* (
    observed: RoleObservation,
    desired: RoleConfiguration,
    previous?: RoleConfiguration,
  ) {
    const { RoleName } = observed;
    const { Description, MaxSessionDuration, PermissionsBoundary, Path } =
      desired.properties;
    const current = yield* Effect.fromOption(
      Option.fromUndefinedOr(observed.current),
    );

    // UpdateRole leaves omitted settings in force. Restore the IAM defaults
    // when the stack withdraws a description or its session limit.
    // See refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreateRoleRequest and UpdateRoleRequest).
    const desiredDescription =
      Description ??
      Option.map(
        Option.fromUndefinedOr(previous?.properties.Description),
        () => "",
      ).pipe(Option.getOrUndefined);
    const desiredDuration =
      MaxSessionDuration ??
      Option.map(
        Option.fromUndefinedOr(previous?.properties.MaxSessionDuration),
        () => 3600,
      ).pipe(Option.getOrUndefined);
    const managePermissions =
      PermissionsBoundary !== undefined ||
      previous?.properties.PermissionsBoundary !== undefined;
    const checkTrust = (role: Role) =>
      Option.fromUndefinedOr(role.AssumeRolePolicyDocument).pipe(
        Option.map((document) => Schema.decodeEffect(returnedPolicy)(document)),
        Effect.transposeOption,
        Effect.map(
          Option.exists((document) => policyEqual(desired.trust, document)),
        ),
      );

    yield* Schema.encodeEffect(policyDocument)(desired.trust).pipe(
      Effect.flatMap((PolicyDocument) =>
        iam.updateAssumeRolePolicy({ RoleName, PolicyDocument }),
      ),
      Effect.when(checkTrust(current).pipe(Effect.map((same) => !same))),
    );

    yield* Option.fromUndefinedOr(desiredDescription).pipe(
      Option.filter(
        (Description) => Description !== (current.Description ?? ""),
      ),
      Option.map((Description) =>
        iam.updateRoleDescription({ RoleName, Description }),
      ),
      Effect.transposeOption,
    );
    yield* Option.fromUndefinedOr(desiredDuration).pipe(
      Option.filter(
        (MaxSessionDuration) =>
          MaxSessionDuration !== current.MaxSessionDuration,
      ),
      Option.map((MaxSessionDuration) =>
        iam.updateRole({ RoleName, MaxSessionDuration }),
      ),
      Effect.transposeOption,
    );

    yield* Option.match(Option.fromUndefinedOr(PermissionsBoundary), {
      onNone: () => iam.deleteRolePermissionsBoundary({ RoleName }),
      onSome: (PermissionsBoundary) =>
        iam.putRolePermissionsBoundary({ RoleName, PermissionsBoundary }),
    }).pipe(
      Effect.when(
        Effect.succeed(
          managePermissions &&
            current.PermissionsBoundary?.PermissionsBoundaryArn !==
              PermissionsBoundary,
        ),
      ),
    );

    const attachments = yield* reconcileAttachments(
      observed,
      desired.attachments,
      previous?.attachments ?? {},
    );
    const policies = yield* reconcilePolicies(
      observed,
      desired.policies,
      previous?.policies ?? {},
    );
    const tags = yield* reconcileTags(
      observed,
      desired.tags,
      previous?.tags ?? {},
    );

    return (result: RoleObservation) =>
      Option.fromUndefinedOr(result.current).pipe(
        Option.filter(
          (role) =>
            role.Path === (Path ?? "/") &&
            (desiredDescription === undefined ||
              (role.Description ?? "") === desiredDescription) &&
            (desiredDuration === undefined ||
              role.MaxSessionDuration === desiredDuration) &&
            (!managePermissions ||
              role.PermissionsBoundary?.PermissionsBoundaryArn ===
                PermissionsBoundary),
        ),
        Option.map((role) =>
          Effect.all([
            checkTrust(role),
            attachments(),
            policies(),
            tags(),
          ]).pipe(Effect.map(Arr.every(Boolean))),
        ),
        Effect.transposeOption,
        Effect.map(Option.getOrElse(() => false)),
      );
  });

  const submit = Effect.fn("IamRole.submit")(function* (node: ResourceNode) {
    const { properties, trust, tags, declaredTags } = yield* prepare(node);
    const { RoleName: declaredName, ...request } = properties;
    const RoleName = yield* Option.match(Option.fromUndefinedOr(declaredName), {
      onNone: () => generatedName(node),
      onSome: Effect.succeed,
    });
    const AssumeRolePolicyDocument =
      yield* Schema.encodeEffect(policyDocument)(trust);
    const create = { ...request, RoleName, AssumeRolePolicyDocument };
    const { Role } = yield* Option.match(Option.fromUndefinedOr(declaredTags), {
      onNone: () => iam.createRole(create),
      onSome: () => iam.createRole({ ...create, Tags: Record.values(tags) }),
    });

    return yield* Schema.decodeUnknownEffect(roleObservation)(Role);
  });

  /**
   * The remove operation can delete a role after an interrupted update. IAM
   * requires the role to have no attached policies before deletion. The
   * operation uses policy names and ARNs from the last confirmed declaration
   * and the unfinished request to find policies Nomoss may have added.
   * The caller must remove policies attached outside Nomoss.
   *
   * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (DeleteRole)
   * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (ListRolePoliciesResponse)
   * @see ../../../../refs/effect/packages/effect/src/HashSet.ts (has)
   */
  const remove = lifecycle.remove(
    Effect.fn("IamRole.remove")(function* ({ identity, node, pendingUpdate }) {
      const { RoleName } = identity;
      const applied = yield* model.decodeProps(node, AWSRoleRequestSchema);
      const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
        Option.map((request) =>
          model.decodeProps(request, AWSRoleRequestSchema),
        ),
        Effect.transposeOption,
      );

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
            (PolicyArn) =>
              ignoreMissing(iam.detachRolePolicy({ RoleName, PolicyArn })),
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
            (PolicyName) =>
              ignoreMissing(iam.deleteRolePolicy({ RoleName, PolicyName })),
            { discard: true },
          ),
        ),
        Effect.when(Effect.succeed(HashSet.size(policies) > 0)),
      );

      yield* ignoreMissing(iam.deleteRole({ RoleName }));
    }),
  );

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(submit, {
        checkpoint: roleObservation,
        configure: (node, observed) =>
          prepare(node).pipe(
            Effect.flatMap((desired) => configure(observed, desired)),
          ),
      }),
      Read: (command) => lifecycle.observe(command),
      Update: Effect.fnUntraced(function* ({ node, current }: ResourceUpdate) {
        // IAM role updates decode the trust document and inline policies
        // before the first write. The stack can accept a corrected declaration
        // after this validation fails because this attempt changed no AWS data.
        // See refs/effect/packages/effect/src/Effect.ts (mapError).
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);

        const accepts = yield* configure(observed, desired, previous);

        return yield* lifecycle.confirmUpdate(node, current.outputs, accepts);
      }),
      Destroy: remove,
    }),
  );
});
