import { assert, it } from "@effect/vitest";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Schema } from "effect";
import { AWSGroup } from "../../../../providers/aws/generated/resources/iam/group.js";
import { AWSManagedPolicy } from "../../../../providers/aws/generated/resources/iam/managedpolicy.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const grant = (action: string) => ({
  Version: "2012-10-17",
  Statement: [{ Effect: "Allow", Action: action, Resource: "*" }],
});

const workload = Effect.fnUntraced(function* (
  GroupName: string,
  Path: string,
  action: string,
  publish: boolean,
) {
  const publishPolicy = yield* AWSManagedPolicy({
    logicalId: "Publish",
    props: { PolicyDocument: grant(action) },
  });

  const ManagedPolicyArns = Match.value(publish).pipe(
    Match.when(true, () => [publishPolicy]),
    Match.orElse(() => []),
  );
  const group = yield* AWSGroup({
    logicalId: "Reporters",
    props: {
      GroupName,
      Path,
      ManagedPolicyArns,
      Policies: [{ PolicyName: "Reports", PolicyDocument: grant(action) }],
    },
  });

  return () => ({
    GroupName: group.GroupName,
    PolicyArn: publishPolicy.PolicyArn,
  });
});

it.live(
  "Updating an IAM group through the stack preserves policies attached outside the stack",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("reporting");
      const iam = yield* makeIAMClient;
      const state = yield* ResourceStateStore;

      const externalArn = "arn:aws:iam::aws:policy/ReadOnlyAccess";
      const independent = grant("s3:GetBucketLocation");
      const encode = Schema.encodeEffect(
        Schema.fromJsonString(Schema.JsonObject),
      );
      const decode = Schema.decodeEffect(
        Schema.StringFromUriComponent.pipe(
          Schema.decodeTo(Schema.fromJsonString(Schema.JsonObject)),
        ),
      );
      const apply = (path: string, action: string, publish: boolean) =>
        stacks
          .Stack(name, workload(name, path, action, publish))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply(
        "/draft/",
        "s3:ListBucket",
        true,
      );
      const { GroupName, PolicyArn } = original;
      const before = yield* iam.getGroup({ GroupName });
      const initialAttachments = yield* iam.listAttachedGroupPolicies({
        GroupName,
      });

      assert.strictEqual(before.Group.Path, "/draft/");
      assert.deepEqual(
        initialAttachments.AttachedPolicies?.map((policy) => policy.PolicyArn),
        [PolicyArn],
      );

      yield* iam.attachGroupPolicy({ GroupName, PolicyArn: externalArn });
      yield* Effect.addFinalizer(() =>
        iam.detachGroupPolicy({ GroupName, PolicyArn: externalArn }).pipe(
          Effect.catchIf(
            AwsServiceError.hasCode("NoSuchEntity"),
            () => Effect.void,
          ),
          Effect.orDie,
        ),
      );

      yield* iam.putGroupPolicy({
        GroupName,
        PolicyName: "Audit",
        PolicyDocument: yield* encode(independent),
      });
      yield* Effect.addFinalizer(() =>
        iam.deleteGroupPolicy({ GroupName, PolicyName: "Audit" }).pipe(
          Effect.catchIf(
            AwsServiceError.hasCode("NoSuchEntity"),
            () => Effect.void,
          ),
          Effect.orDie,
        ),
      );

      const { outputs: updated } = yield* apply(
        "/published/",
        "s3:GetObject",
        false,
      );

      const current = yield* iam.getGroup({ GroupName });
      const managed = yield* iam.getPolicy({ PolicyArn });
      const attached = yield* iam.listAttachedGroupPolicies({ GroupName });
      const report = yield* iam.getGroupPolicy({
        GroupName,
        PolicyName: "Reports",
      });
      const audit = yield* iam.getGroupPolicy({
        GroupName,
        PolicyName: "Audit",
      });

      const VersionId = yield* Schema.decodeUnknownEffect(Schema.String)(
        managed.Policy?.DefaultVersionId,
      );
      const version = yield* iam.getPolicyVersion({ PolicyArn, VersionId });
      const document = yield* Schema.decodeUnknownEffect(Schema.String)(
        version.PolicyVersion?.Document,
      );

      assert.strictEqual(updated.PolicyArn, original.PolicyArn);
      assert.strictEqual(current.Group.GroupId, before.Group.GroupId);
      assert.strictEqual(current.Group.Path, "/published/");
      assert.deepEqual(
        yield* decode(report.PolicyDocument),
        grant("s3:GetObject"),
      );
      assert.deepEqual(yield* decode(document), grant("s3:GetObject"));
      assert.deepEqual(yield* decode(audit.PolicyDocument), independent);
      assert.deepEqual(
        attached.AttachedPolicies?.map(({ PolicyArn }) => PolicyArn),
        [externalArn],
      );

      yield* iam.deleteGroupPolicy({ GroupName, PolicyName: "Audit" });
      yield* iam.detachGroupPolicy({ GroupName, PolicyArn: externalArn });
      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      const missing = AwsServiceError.hasCode("NoSuchEntity");
      assert.isTrue(
        missing(yield* iam.getGroup({ GroupName }).pipe(Effect.flip)),
      );
      assert.isTrue(
        missing(yield* iam.getPolicy({ PolicyArn }).pipe(Effect.flip)),
      );
      assert.isEmpty(state.ownedResources(yield* state.readSavedStates(name)));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  180_000,
);
