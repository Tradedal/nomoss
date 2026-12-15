import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { Effect, Exit, Layer, Option, Schema } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import {
  AWSRole,
  type AWSRoleProps,
} from "../../../../providers/aws/generated/resources/iam/role.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import { NomossTracingLive } from "../../../../src/core/runtime/tracing.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const integrationLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
  Layer.merge(NomossTracingLive),
);

const trustPolicy = (service: string) => ({
  Version: "2012-10-17",
  Statement: [
    {
      Effect: "Allow",
      Principal: { Service: service },
      Action: "sts:AssumeRole",
    },
  ],
});

const entityMissing = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("NoSuchEntity"),
    modeledName: Schema.Literal("NoSuchEntityException"),
    statusCode: Schema.Literal(404),
  }),
);

it.live(
  "A workload changes its role trust and inline policy, then removes the policy and role",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const iam = yield* makeIAMClient;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-role-${yield* random.uuidV4()}`;

      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );
      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const policyName = "ReportRead";
      const reportPermission = (folder: string) => ({
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Action: "s3:GetObject",
            Resource: `arn:aws:s3:::${stackName}/${folder}/*`,
          },
        ],
      });
      const declare = (
        service: string,
        Policies: NonNullable<
          Parameters<typeof AWSRole>[0]["props"]["Policies"]
        >,
      ) =>
        stacks.Stack(
          stackName,
          AWSRole({
            logicalId: "WorkloadRole",
            props: {
              RoleName: stackName,
              AssumeRolePolicyDocument: trustPolicy(service),
              Policies,
            },
          }).pipe(
            Effect.map((role) => () => ({
              RoleName: role.RoleName,
              RoleId: role.RoleId,
              Arn: role.Arn,
            })),
          ),
        );

      const decodePolicy = Schema.StringFromUriComponent.pipe(
        Schema.decodeTo(Schema.fromJsonString(Schema.JsonObject)),
      );
      const readTrustPolicy = Effect.fnUntraced(function* (RoleName: string) {
        const { Role } = yield* iam.getRole({ RoleName });
        const encoded = yield* Effect.fromOption(
          Option.fromUndefinedOr(Role.AssumeRolePolicyDocument),
        );
        return yield* Schema.decodeEffect(decodePolicy)(encoded);
      });

      const readPermissions = (RoleName: string) =>
        iam
          .getRolePolicy({ RoleName, PolicyName: policyName })
          .pipe(
            Effect.flatMap(({ PolicyDocument }) =>
              Schema.decodeEffect(decodePolicy)(PolicyDocument),
            ),
          );

      const initialPolicy = reportPermission("draft");
      const initial = yield* declare("ec2.amazonaws.com", [
        {
          PolicyName: policyName,
          PolicyDocument: initialPolicy,
        },
      ]);
      const created = yield* stacks.apply(initial);
      const { RoleName } = created.outputs;

      assert.strictEqual(RoleName, stackName);
      assert.deepStrictEqual(
        yield* readTrustPolicy(RoleName),
        trustPolicy("ec2.amazonaws.com"),
      );
      assert.deepStrictEqual(yield* readPermissions(RoleName), initialPolicy);

      const observed = yield* stacks.reconcile(initial);

      assert.deepStrictEqual(observed.missing, []);
      assert.deepStrictEqual(
        observed.resources.map(({ outputs }) => outputs),
        [created.outputs],
      );

      const updatedPolicy = reportPermission("published");
      const updatedDocument = yield* Schema.encodeEffect(
        Schema.fromJsonString(Schema.JsonObject),
      )(updatedPolicy);
      const next = yield* declare("lambda.amazonaws.com", [
        {
          PolicyName: policyName,
          PolicyDocument: updatedDocument,
        },
      ]);
      const updated = yield* stacks.apply(next);

      assert.deepStrictEqual(updated.outputs, created.outputs);
      assert.deepStrictEqual(
        yield* readTrustPolicy(RoleName),
        trustPolicy("lambda.amazonaws.com"),
      );
      assert.deepStrictEqual(yield* readPermissions(RoleName), updatedPolicy);

      const withoutPolicy = yield* declare("lambda.amazonaws.com", []);
      const cleared = yield* stacks.apply(withoutPolicy);
      const missingPolicy = yield* iam
        .getRolePolicy({ RoleName, PolicyName: policyName })
        .pipe(Effect.flip);

      assert.deepStrictEqual(cleared.outputs, created.outputs);
      assert.isTrue(entityMissing(missingPolicy));

      yield* stacks.destroy(empty);
      const deleted = yield* iam.getRole({ RoleName }).pipe(Effect.flip);
      const saved = yield* state.readSavedStates(stackName);

      assert.isTrue(entityMissing(deleted));
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(
      Effect.scoped,
      Effect.withSpan("IamRoleIntegration.changePermissions"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

/**
 * IAM roles use a single tag for different spellings of a key. The stack
 * must apply the new spelling and keep the unrelated tag on the same role.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (TagRole and ListRoleTags)
 */
it.live(
  "A role tag changes spelling at the same role ID and keeps its external tag",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const iam = yield* makeIAMClient;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-role-tags-${yield* random.uuidV4()}`;

      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );
      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const declare = (Tags: NonNullable<AWSRoleProps["Tags"]>) =>
        stacks.Stack(
          stackName,
          AWSRole({
            logicalId: "ReportRole",
            props: {
              RoleName: stackName,
              AssumeRolePolicyDocument: trustPolicy("lambda.amazonaws.com"),
              Tags,
            },
          }).pipe(
            Effect.map((role) => () => ({
              RoleName: role.RoleName,
              RoleId: role.RoleId,
            })),
          ),
        );

      const initial = yield* declare([
        { Key: "Department", Value: "Reports" },
        { Key: "Stage", Value: "Draft" },
      ]);
      const { outputs: original } = yield* stacks.apply(initial);
      const { RoleName } = original;
      const external = { Key: "Audit", Value: "Retained" };

      yield* iam.tagRole({ RoleName, Tags: [external] });

      const declared = { Key: "department", Value: "Reports" };
      const revised = yield* declare([declared]);
      const { outputs: updated } = yield* stacks.apply(revised);
      const { Tags } = yield* iam.listRoleTags({ RoleName });

      assert.deepStrictEqual(updated, original);
      assert.sameDeepMembers([...Tags], [declared, external]);

      yield* stacks.destroy(empty);

      const deleted = yield* iam.getRole({ RoleName }).pipe(Effect.flip);
      const saved = yield* state.readSavedStates(stackName);

      assert.isTrue(entityMissing(deleted));
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(
      Effect.scoped,
      Effect.withSpan("IamRoleIntegration.changeTagSpelling"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "Withdrawing a role description and session limit restores their defaults at the same role ID",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const iam = yield* makeIAMClient;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-role-settings-${yield* random.uuidV4()}`;

      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const declare = (
        settings: Pick<AWSRoleProps, "Description" | "MaxSessionDuration">,
      ) =>
        stacks.Stack(
          stackName,
          AWSRole({
            logicalId: "WorkloadRole",
            props: {
              RoleName: stackName,
              AssumeRolePolicyDocument: trustPolicy("lambda.amazonaws.com"),
              ...settings,
            },
          }).pipe(
            Effect.map((role) => () => ({
              RoleName: role.RoleName,
              RoleId: role.RoleId,
            })),
          ),
        );

      const initial = yield* declare({
        Description: "Draft reports",
        MaxSessionDuration: 7200,
      });
      const created = yield* stacks.apply(initial);
      const { RoleName, RoleId } = created.outputs;
      const { Role: original } = yield* iam.getRole({ RoleName });

      assert.strictEqual(original.RoleId, RoleId);
      assert.strictEqual(original.Description, "Draft reports");
      assert.strictEqual(original.MaxSessionDuration, 7200);

      const next = yield* declare({
        Description: "Published reports",
        MaxSessionDuration: 7200,
      });
      const updated = yield* stacks.apply(next);
      const { Role: published } = yield* iam.getRole({ RoleName });

      assert.deepStrictEqual(updated.outputs, created.outputs);
      assert.strictEqual(published.RoleId, RoleId);
      assert.strictEqual(published.Description, "Published reports");
      assert.strictEqual(published.MaxSessionDuration, 7200);

      const withoutSettings = yield* declare({});
      const cleared = yield* stacks.apply(withoutSettings);
      const { Role: defaults } = yield* iam.getRole({ RoleName });

      assert.deepStrictEqual(cleared.outputs, created.outputs);
      assert.strictEqual(defaults.RoleId, RoleId);
      assert.strictEqual(defaults.Description ?? "", "");
      assert.strictEqual(defaults.MaxSessionDuration, 3600);

      yield* stacks.destroy(empty);

      const deleted = yield* iam.getRole({ RoleName }).pipe(Effect.flip);
      const saved = yield* state.readSavedStates(stackName);

      assert.isTrue(entityMissing(deleted));
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(
      Effect.scoped,
      Effect.withSpan("IamRoleIntegration.restoreSettings"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A workload moves to a new IAM role and retires the previous role",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-role-path-${yield* random.uuidV4()}`;

      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );
      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const placeRole = (RoleName: string, Path: string) =>
        stacks.Stack(
          stackName,
          AWSRole({
            logicalId: "ReportWriter",
            props: {
              RoleName,
              Path,
              AssumeRolePolicyDocument: trustPolicy("lambda.amazonaws.com"),
            },
          }).pipe(
            Effect.map((role) => () => ({
              RoleName: role.RoleName,
              RoleId: role.RoleId,
            })),
          ),
        );
      const initial = yield* placeRole(stackName, "/reports-draft/");
      const created = yield* stacks.apply(initial);

      const nextName = `${stackName}-published`;
      const moved = yield* placeRole(nextName, "/reports-published/");
      const plan = yield* stacks.planPrepared(moved);
      const replaced = yield* stacks.applyPrepared(plan);
      const { Role } = yield* iam.getRole({
        RoleName: replaced.outputs.RoleName,
      });
      const retired = yield* iam
        .getRole({ RoleName: created.outputs.RoleName })
        .pipe(Effect.flip);

      assert.strictEqual(replaced.outputs.RoleName, nextName);
      assert.notStrictEqual(replaced.outputs.RoleId, created.outputs.RoleId);
      assert.strictEqual(Role.RoleId, replaced.outputs.RoleId);
      assert.strictEqual(Role.Path, "/reports-published/");
      assert.isTrue(entityMissing(retired));

      yield* stacks.destroy(empty);
      const deleted = yield* iam
        .getRole({ RoleName: replaced.outputs.RoleName })
        .pipe(Effect.flip);

      assert.isTrue(entityMissing(deleted));
    }).pipe(
      Effect.scoped,
      Effect.withSpan("IamRoleIntegration.changePath"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);
