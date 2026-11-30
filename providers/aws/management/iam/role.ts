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
} from "../../../../src/core/resource/model.js";
import { ResourceCommandStackName } from "../../../../src/core/resource/resourceCommandPolicy.js";
import {
  prepareResourceEntries,
  reconcileNamedResourceEntries,
  reconcileResourceEntries,
} from "../../../../src/core/resource/resourceEntries.js";
import { ResourceLifecycle } from "../../../../src/core/resource/resourceLifecycle.js";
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
 * IAM can assign the same role name to a different object after deletion. The
 * lifecycle checks the saved RoleId before changing that name or releasing
 * ownership. Observations may include provider settings for confirmation;
 * applied outputs preserve the identity that dependent resources receive.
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

  const reconcileAttachments = (
    { RoleName }: RoleIdentity,
    desired: RoleConfiguration["attachments"],
    previous: RoleConfiguration["attachments"],
  ) =>
    reconcileResourceEntries(desired, previous, {
      key: Fn.identity,
      equivalent: Str.Equivalence,
      read: iam.listAttachedRolePoliciesPages({ RoleName }).pipe(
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

  const remove = lifecycle.remove(
    ({ RoleName }) => ignoreMissing(iam.deleteRole({ RoleName })),
    {
      cleanup: (observed, node) =>
        prepare(node).pipe(
          Effect.flatMap(({ attachments, policies }) =>
            Effect.all(
              [
                reconcileAttachments(observed, {}, attachments),
                reconcilePolicies(observed, {}, policies),
              ],
              { discard: true },
            ),
          ),
        ),
    },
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
      Update: lifecycle.update(
        lifecycle.observedUpdate(
          (node, current) =>
            Effect.all({ desired: prepare(node), previous: prepare(current) }),
          (observed, { desired, previous }) =>
            configure(observed, desired, previous),
        ),
      ),
      Destroy: remove,
    }),
  );
});
