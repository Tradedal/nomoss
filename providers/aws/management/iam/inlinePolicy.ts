import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  GetGroupPolicyRequest,
  GetRolePolicyRequest,
  GetUserPolicyRequest,
} from "@nomoss/aws-sdk/iam/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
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
import { AWSGroupPolicyRequestSchema } from "../../generated/resources/iam/grouppolicy.js";
import { AWSRolePolicyRequestSchema } from "../../generated/resources/iam/rolepolicy.js";
import { AWSUserPolicyRequestSchema } from "../../generated/resources/iam/userpolicy.js";
import {
  policyDocument,
  policyEqual,
  returnedPolicy,
} from "./policyDocument.js";

const declaration = Schema.Union([
  AWSGroupPolicyRequestSchema,
  AWSRolePolicyRequestSchema,
  AWSUserPolicyRequestSchema,
]);

// The identity schema keeps the principal and the policy name together.
// IAM permits the same inline policy name on several principals.
// See ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetGroupPolicy, GetRolePolicy and GetUserPolicy).
const policyName = GetRolePolicyRequest.fields.PolicyName.pipe(
  Schema.brand("IamInlinePolicyName"),
);
const group = GetGroupPolicyRequest.mapFields(
  Struct.assign({ PolicyName: policyName }),
);
const role = GetRolePolicyRequest.mapFields(
  Struct.assign({ PolicyName: policyName }),
);
const user = GetUserPolicyRequest.mapFields(
  Struct.assign({ PolicyName: policyName }),
);
const identity = Schema.Union([group, role, user]);
type Identity = typeof identity.Type;

const documentField = { document: Schema.optionalKey(Schema.JsonObject) };
const observation = Schema.Union([
  group.mapFields(Struct.assign(documentField)),
  role.mapFields(Struct.assign(documentField)),
  user.mapFields(Struct.assign(documentField)),
]);

const matches = (document: Schema.JsonObject, seen: typeof observation.Type) =>
  seen.document !== undefined && policyEqual(document, seen.document);

const missing = AwsServiceError.hasCode("NoSuchEntity");

class InlinePolicyConflict extends Data.TaggedError("InlinePolicyConflict")<{
  readonly identity: Identity;
}> {
  override get message() {
    return `IAM policy ${this.identity.PolicyName} already exists or changed outside this stack.`;
  }
}

class InlinePolicyCreateRejected extends Data.TaggedError(
  "InlinePolicyCreateRejected",
)<{ readonly cause: unknown }> {}

/**
 * The IamInlinePolicy service manages one named policy on a role, group or
 * user. IAM overwrites an existing document on Put. Creation therefore
 * requires absence, and later writes require a document the stack owns.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (PutRolePolicy, PutGroupPolicy and PutUserPolicy)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create and remove)
 */
export class IamInlinePolicy extends Context.Service<IamInlinePolicy>()(
  "@nomoss/aws-provider/management/iam/inlinePolicy/IamInlinePolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      // The operations helper selects the IAM principal from the saved identity.
      // Teardown can address the original policy after the declaration disappears.
      const operations = (key: Identity) =>
        Match.value(key).pipe(
          Match.when({ RoleName: Match.string }, (role) => ({
            get: iam.getRolePolicy(role),
            put: (PolicyDocument: string) =>
              iam.putRolePolicy(Struct.assign(role, { PolicyDocument })),
            remove: iam.deleteRolePolicy(role),
          })),
          Match.when({ GroupName: Match.string }, (group) => ({
            get: iam.getGroupPolicy(group),
            put: (PolicyDocument: string) =>
              iam.putGroupPolicy(Struct.assign(group, { PolicyDocument })),
            remove: iam.deleteGroupPolicy(group),
          })),
          Match.orElse((user) => ({
            get: iam.getUserPolicy(user),
            put: (PolicyDocument: string) =>
              iam.putUserPolicy(Struct.assign(user, { PolicyDocument })),
            remove: iam.deleteUserPolicy(user),
          })),
        );

      const lookup = Effect.fn("IamInlinePolicy.lookup")(
        function* (key: Identity) {
          const reply = yield* operations(key).get;

          const actual = yield* Schema.decodeUnknownEffect(identity)(reply);
          const PolicyDocument = yield* Schema.decodeEffect(returnedPolicy)(
            reply.PolicyDocument,
          );

          return Option.some(
            observation.make(
              Struct.assign(actual, { document: PolicyDocument }),
            ),
          );
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: (seen) => Struct.omit(seen, ["document"]),
          ownership: {
            matches: (saved, actual) =>
              Equal.equals(saved, Struct.omit(actual, ["document"])),
            onMismatch: (key) => new InlinePolicyConflict({ identity: key }),
          },
        },
        "2 minutes",
      );

      const prepare = Effect.fn("IamInlinePolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, declaration);
        const key = yield* Schema.decodeUnknownEffect(identity)(props);
        const text = yield* Schema.encodeEffect(policyDocument)(
          props.PolicyDocument,
        );

        return { key, text, document: props.PolicyDocument };
      });

      const create = Effect.fn("IamInlinePolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { key, text, document } = yield* prepare(node);

        // The create operation records only the identity. A retry after Put
        // must verify the document even when the checkpoint omits it.
        const { observed } = yield* lifecycle.create(
          node,
          lookup(key).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new InlinePolicyConflict({ identity: key }),
            ),
            Effect.mapError(
              (cause) => new InlinePolicyCreateRejected({ cause }),
            ),
            Effect.andThen(operations(key).put(text)),
            Effect.map(() => observation.make(key)),
          ),
          {
            checkpoint: observation,
            definitiveRejection: (failure) =>
              failure instanceof InlinePolicyCreateRejected,
            matches: (_, seen) => matches(document, seen),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("IamInlinePolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, actual, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
          actual: lifecycle.readForUpdate(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        // The update operation accepts the desired document on retry when IAM
        // completed the previous write before the stack saved its result.
        const applied = matches(desired.document, actual);

        yield* Effect.fail(
          new InlinePolicyConflict({ identity: previous.key }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              !Equal.equals(desired.key, previous.key) ||
                (!applied && !matches(previous.document, actual)),
            ),
          ),
        );

        yield* operations(desired.key)
          .put(desired.text)
          .pipe(Effect.when(Effect.succeed(!applied)));

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired.document, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        Effect.fnUntraced(function* ({
          identity: key,
          node,
          pendingUpdate,
          observed,
        }) {
          const saved = yield* prepare(node);
          const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
            Option.map(prepare),
            Effect.transposeOption,
          );

          const owned = (candidate: typeof saved) =>
            Equal.equals(candidate.key, key) &&
            matches(candidate.document, observed);

          yield* Effect.fail(new InlinePolicyConflict({ identity: key })).pipe(
            Effect.when(
              Effect.succeed(!owned(saved) && !Option.exists(pending, owned)),
            ),
          );

          yield* operations(key).remove.pipe(
            Effect.catchIf(missing, () => Effect.void),
          );
        }),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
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
  static readonly layer = Layer.effect(IamInlinePolicy, IamInlinePolicy.make);
}
