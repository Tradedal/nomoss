import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Context, Effect, Layer } from "effect";
import { KeyValueStore } from "effect/persistence";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { ResourceDeletionPolicy } from "../../../../src/core/resource/resourceDeletionPolicy.js";
import {
  makeAwsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";
import { deploymentPolicy } from "../../../support/resourcePolicy.js";

const runtime = deploymentPolicy("dev").pipe(
  Layer.provideMerge(
    makeAwsIntegrationStackLayer(undefined, KeyValueStore.layerMemory),
  ),
);

it.live(
  "Cedar blocks a direct DeleteVpc in prod and EC2 confirms the VPC still exists",
  () =>
    Effect.gen(function* () {
      const prod = yield* Layer.build(deploymentPolicy("prod"));
      const ec2 = yield* makeEC2Client;
      const { deploy } = yield* openAwsIntegrationStack("cedar");
      const id = yield* deploy(
        AWSVPC({
          logicalId: "DemoNetwork",
          lifecycle: { protected: true },
          props: { CidrBlock: "10.78.0.0/16" },
        }).pipe(Effect.map((vpc) => () => vpc.VpcId)),
      );
      const read = () => ec2.describeVpcs({ VpcIds: [id] });
      assert.strictEqual((yield* read()).Vpcs?.[0]?.VpcId, id);
      yield* Effect.log(
        "EC2: the temporary VPC exists and is marked as protected.",
      );

      const denial = yield* ec2
        .deleteVpc({ VpcId: id })
        .pipe(
          Effect.provideService(
            ResourceDeletionPolicy,
            Context.get(prod, ResourceDeletionPolicy),
          ),
          Effect.flip,
        );
      const reason = String(denial).match(
        /Policy "preventDestroy" blocks deletion of resource "DemoNetwork" in the "prod" environment\./,
      );
      assert.isNotNull(reason);
      yield* Effect.log("Nomoss SDK DeleteVpc:", reason?.[0]);

      assert.strictEqual((yield* read()).Vpcs?.[0]?.VpcId, id);
      yield* Effect.log(
        "EC2: the same VPC still exists after the denied request.",
      );
      return { ec2, id };
    }).pipe(
      Effect.scoped,
      Effect.flatMap(({ ec2, id }) =>
        ec2.describeVpcs({
          Filters: [{ Name: "vpc-id", Values: [id] }],
        }),
      ),
      Effect.tap((removed) => {
        assert.isEmpty(removed.Vpcs ?? []);
        return Effect.log(
          "Cleanup under dev: EC2 confirms the temporary VPC is gone.",
        );
      }),
      Effect.provide(runtime),
    ),
  180_000,
);
