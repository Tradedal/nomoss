import { assert, it } from "@effect/vitest";
import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { Effect, Schema } from "effect";
import { AWSResourcePolicy } from "../../../../providers/aws/generated/resources/organizations/resourcepolicy.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";

it.effect(
  "An external permissions change prevents a resource policy overwrite and removal and preserves ownership",
  () =>
    Effect.gen(function* () {
      const aws = yield* makeOrganizationsClient;
      const stacks = yield* ResourceStackOperations;
      const store = yield* ResourceStateStore;
      const stackName = "delegation";
      const document = (action: string) => ({
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { AWS: "111122223333" },
            Action: action,
            Resource: "*",
          },
        ],
      });
      const declare = (action: string) =>
        stacks.Stack(
          stackName,
          AWSResourcePolicy({
            logicalId: "Delegation",
            props: { Content: document(action) },
          }).pipe(Effect.map((policy) => () => policy.Id)),
        );
      const created = yield* stacks.apply(
        yield* declare("organizations:DescribePolicy"),
      );
      assert.strictEqual(created.outputs, "rp-abcd");
      const external = yield* Schema.encodeEffect(
        Schema.fromJsonString(Schema.JsonObject),
      )(document("organizations:ListPolicies"));
      yield* aws.putResourcePolicy({ Content: external });
      const rejected = yield* stacks
        .apply(yield* declare("organizations:ListRoots"))
        .pipe(Effect.flip);
      assert.nestedPropertyVal(
        rejected,
        "cause._tag",
        "ResourcePolicyChangeRejected",
      );
      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );
      const removal = yield* stacks.apply(empty).pipe(Effect.flip);
      assert.nestedPropertyVal(
        removal,
        "cause._tag",
        "ResourcePolicyChangeRejected",
      );
      const { ResourcePolicy } = yield* aws.describeResourcePolicy({});
      assert.strictEqual(ResourcePolicy?.Content, external);
      assert.lengthOf(
        store.ownedResources(yield* store.readSavedStates(stackName)),
        1,
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
