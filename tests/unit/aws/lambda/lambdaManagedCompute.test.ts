import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { makeLambdaCoreClient } from "@nomoss/aws-sdk/lambda-core";
import { makeLambdaMicroVMsClient } from "@nomoss/aws-sdk/lambda-microvms";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSCapacityProvider } from "../../../../providers/aws/generated/resources/lambda/capacityprovider.js";
import { AWSFunction } from "../../../../providers/aws/generated/resources/lambda/function.js";
import { AWSMicrovmImage } from "../../../../providers/aws/generated/resources/lambda/microvmimage.js";
import { AWSNetworkConnector } from "../../../../providers/aws/generated/resources/lambda/networkconnector.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const subnet = "subnet-0123456789abcdef0";
const role = "arn:aws:iam::123456789012:role/reports-operator";

const reports = Effect.fnUntraced(function* (MaxVCpuCount: number) {
  const capacity = yield* AWSCapacityProvider({
    logicalId: "ReportCapacity",
    props: {
      CapacityProviderName: "reports-capacity",
      VpcConfig: { SubnetIds: [subnet], SecurityGroupIds: [] },
      PermissionsConfig: { CapacityProviderOperatorRoleArn: role },
      CapacityProviderScalingConfig: { MaxVCpuCount },
    },
  });
  const worker = yield* AWSFunction({
    logicalId: "Reports",
    props: {
      FunctionName: "reports-worker",
      Role: role,
      Runtime: "nodejs24.x",
      Handler: "index.handler",
      Code: { ZipFile: 'exports.handler = async () => "reports";' },
      CapacityProviderConfig: {
        LambdaManagedInstancesCapacityProviderConfig: {
          CapacityProviderArn: capacity,
        },
      },
    },
  });

  return () => ({
    capacityArn: capacity.Arn,
    name: capacity.CapacityProviderName,
    workerArn: worker.Arn,
  });
});

/**
 * REVIEW_Q: Use awsIntegrationStackLayer in a region with Lambda Managed Instances.
 * Apply a capacity provider and function with live VPC and IAM resources.
 * Reapply the vCPU limit, read both original ARNs and the attachment, and
 * invoke a published version attached to that provider before teardown.
 */
it.effect(
  "Increasing the Lambda capacity provider vCPU limit preserves the provider ARN and function attachment",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const name = "reports-capacity";
      const initial = yield* stacks.Stack(name, reports(8));
      const { outputs: original } = yield* stacks.apply(initial);
      const readProvider = lambda.getCapacityProvider({
        CapacityProviderName: original.name,
      });
      const readWorker = lambda.getFunctionConfiguration({
        FunctionName: original.workerArn,
      });

      assert.strictEqual(
        (yield* readProvider).CapacityProvider.CapacityProviderScalingConfig
          ?.MaxVCpuCount,
        8,
      );

      const increased = yield* stacks.Stack(name, reports(12));
      const { outputs: updated } = yield* stacks.apply(increased);
      assert.strictEqual(updated.capacityArn, original.capacityArn);
      assert.strictEqual(updated.workerArn, original.workerArn);
      assert.strictEqual(
        (yield* readProvider).CapacityProvider.CapacityProviderScalingConfig
          ?.MaxVCpuCount,
        12,
      );
      assert.strictEqual(
        (yield* readWorker).CapacityProviderConfig
          ?.LambdaManagedInstancesCapacityProviderConfig.CapacityProviderArn,
        original.capacityArn,
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(
          yield* Effect.flip(readProvider),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);

const imageStack = Effect.fnUntraced(function* (
  artifact: "initial" | "revised",
  protocol: "IPv4" | "DualStack",
) {
  const connector = yield* AWSNetworkConnector({
    logicalId: "PrivateReportsNetwork",
    props: {
      Name: "reports-egress",
      Configuration: {
        VpcEgressConfiguration: {
          SubnetIds: [subnet],
          NetworkProtocol: protocol,
          AssociatedComputeResourceTypes: ["MicroVm"],
        },
      },
    },
  });
  const image = yield* AWSMicrovmImage({
    logicalId: "ReportsImage",
    props: {
      Name: "reports-image",
      BaseImageArn: "arn:aws:lambda:us-east-1:aws:microvm-image:al2023-1",
      BuildRoleArn: role,
      CodeArtifact: { Uri: `s3://report-artifacts/${artifact}.zip` },
      EgressNetworkConnectors: [connector],
    },
  });

  return () => ({
    imageArn: image.ImageArn,
    version: image.LatestActiveImageVersion,
    connectorArn: connector.Arn,
  });
});

/**
 * REVIEW_Q: Use awsIntegrationStackLayer in an account with Lambda MicroVM access.
 * Apply a real build artifact and VPC connector, then apply the second artifact
 * and dual-stack configuration. Read the new active image version at the same
 * image ARN and verify its artifact and unchanged connector before teardown.
 */
it.effect(
  "Updating a Lambda MicroVM image artifact activates a new version and keeps the VPC connector as it changes to dual stack",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const microvms = yield* makeLambdaMicroVMsClient;
      const core = yield* makeLambdaCoreClient;
      const name = "reports-microvm";
      const initial = yield* stacks.Stack(name, imageStack("initial", "IPv4"));
      const { outputs: original } = yield* stacks.apply(initial);
      const readConnector = core.getNetworkConnector({
        Identifier: original.connectorArn,
      });

      const revised = yield* stacks.Stack(
        name,
        imageStack("revised", "DualStack"),
      );
      const { outputs: updated } = yield* stacks.apply(revised);
      const active = yield* microvms.getMicrovmImageVersion({
        imageIdentifier: updated.imageArn,
        imageVersion: updated.version,
      });

      assert.strictEqual(updated.imageArn, original.imageArn);
      assert.notStrictEqual(updated.version, original.version);
      assert.deepStrictEqual(active.codeArtifact, {
        uri: "s3://report-artifacts/revised.zip",
      });
      assert.deepStrictEqual(active.egressNetworkConnectors, [
        original.connectorArn,
      ]);
      assert.strictEqual(
        (yield* readConnector).Configuration?.VpcEgressConfiguration
          .NetworkProtocol,
        "DualStack",
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(
          yield* Effect.flip(readConnector),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);
