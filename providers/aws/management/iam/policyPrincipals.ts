import {
  AttachGroupPolicyRequest,
  AttachRolePolicyRequest,
  AttachUserPolicyRequest,
} from "@nomoss/aws-sdk/iam/schemas";
import {
  Effect,
  Equivalence,
  Match,
  Schema,
  String as Str,
  Struct,
} from "effect";
import { AwsResourceEntries } from "../resourceEntries.js";
import { policyDocument } from "./policyDocument.js";

const group = AttachGroupPolicyRequest.mapFields(Struct.pick(["GroupName"]));
const role = AttachRolePolicyRequest.mapFields(Struct.pick(["RoleName"]));
const user = AttachUserPolicyRequest.mapFields(Struct.pick(["UserName"]));

/**
 * IAM permits a group, a role and a user to share a name. The saved
 * principal must identify which IAM operation can remove its grant.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (ListEntitiesForPolicy)
 */
export const target = Schema.Union([group, role, user]);

/**
 * IAM can omit a principal category from a page of policy attachments.
 * Each returned entry needs a name before the stack can compare grants.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (ListEntitiesForPolicyResponse)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultKey)
 */
export const membershipPage = Schema.Struct({
  PolicyGroups: Schema.Array(group).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
  PolicyRoles: Schema.Array(role).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
  PolicyUsers: Schema.Array(user).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
});

/**
 * An omitted principal list contributes no grants. Validate each name
 * against its IAM operation before writing any part of the policy.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fieldsAssign and withDecodingDefaultKey)
 */
const fields = {
  Groups: Schema.Array(AttachGroupPolicyRequest.fields.GroupName).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
  Roles: Schema.Array(AttachRolePolicyRequest.fields.RoleName).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
  Users: Schema.Array(AttachUserPolicyRequest.fields.UserName).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
  PolicyDocument: Schema.Union([Schema.JsonObject, policyDocument]),
};

export const policyFields = Schema.fieldsAssign(fields);

/**
 * IAM principal names are case insensitive within each kind of principal.
 * The key keeps a change in spelling from withdrawing an existing grant.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreateGroup, CreateRole and CreateUser)
 */
export const targetKey = (principal: typeof target.Type) =>
  Match.value(principal).pipe(
    Match.when(
      { GroupName: Match.string },
      ({ GroupName }) => `group:${Str.toLowerCase(GroupName)}`,
    ),
    Match.when(
      { RoleName: Match.string },
      ({ RoleName }) => `role:${Str.toLowerCase(RoleName)}`,
    ),
    Match.orElse(({ UserName }) => `user:${Str.toLowerCase(UserName)}`),
  );

/**
 * Inline and managed policies use the same ownership keys for declared
 * principals and the grants IAM returns on a subsequent read.
 *
 * @see ../../../../refs/effect/packages/effect/src/Equivalence.ts (mapInput)
 */
export const policyPrincipals = Effect.map(AwsResourceEntries, (entries) => {
  const principals = entries.forEntries(
    "IAM principals",
    targetKey,
    Equivalence.mapInput(Equivalence.String, targetKey),
  );

  const prepare = ({
    Groups,
    Roles,
    Users,
  }: Schema.Struct.Type<typeof fields>) =>
    principals.prepare([
      ...Groups.map((GroupName) => ({ GroupName })),
      ...Roles.map((RoleName) => ({ RoleName })),
      ...Users.map((UserName) => ({ UserName })),
    ]);

  return { prepare, compare: principals.compare };
});
