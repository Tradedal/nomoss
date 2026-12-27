import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Schema } from "effect";
import {
  AWSInstance,
  type AWSInstanceProps,
} from "../../../../providers/aws/generated/resources/ec2/instance.js";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import {
  AWSVolume,
  type AWSVolumeResource,
} from "../../../../providers/aws/generated/resources/ec2/volume.js";
import { AWSVolumeAttachment } from "../../../../providers/aws/generated/resources/ec2/volumeattachment.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import {
  AWSDocument,
  type AWSDocumentResource,
} from "../../../../providers/aws/generated/resources/ssm/document.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const instanceType = "t3.micro";
const updatedUserData = Schema.encodeSync(Schema.StringFromBase64)("reporting");

const initialSettings = (
  scratch: AWSVolumeResource,
  report: AWSDocumentResource,
): AWSInstanceProps => ({
  Monitoring: false,
  InstanceInitiatedShutdownBehavior: "stop",
  CreditSpecification: { CPUCredits: "unlimited" },
  MetadataOptions: { HttpTokens: "required", HttpPutResponseHopLimit: 1 },
  PrivateDnsNameOptions: { EnableResourceNameDnsARecord: false },
  Volumes: [{ VolumeId: scratch, Device: "/dev/sdh" }],
  SsmAssociations: [{ DocumentName: report }],
});

const updatedSettings = (): AWSInstanceProps => ({
  Monitoring: true,
  InstanceInitiatedShutdownBehavior: "terminate",
  CreditSpecification: { CPUCredits: "standard" },
  UserData: updatedUserData,
  MetadataOptions: { HttpTokens: "required", HttpPutResponseHopLimit: 2 },
  PrivateDnsNameOptions: { EnableResourceNameDnsARecord: true },
  Volumes: [],
  SsmAssociations: [],
});

const dataDisk = Effect.fnUntraced(function* (
  AvailabilityZone: string,
  ImageId: string,
  settings: typeof initialSettings,
  Device?: string,
) {
  const network = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.82.0.0/16" },
  });

  const subnet = yield* AWSSubnet({
    logicalId: "PrivateSubnet",
    props: { VpcId: network, AvailabilityZone, CidrBlock: "10.82.1.0/24" },
  });

  const scratch = yield* AWSVolume({
    logicalId: "Scratch",
    props: { AvailabilityZone, VolumeType: "gp3", Size: 1 },
  });

  const report = yield* AWSDocument({
    logicalId: "Report",
    props: {
      DocumentType: "Command",
      DocumentFormat: "JSON",
      Content: {
        schemaVersion: "2.2",
        mainSteps: [
          {
            action: "aws:runShellScript",
            name: "report",
            inputs: { runCommand: ["date -u"] },
          },
        ],
      },
    },
  });

  const instanceSettings = settings(scratch, report);
  const instance = yield* AWSInstance({
    logicalId: "Server",
    props: {
      ImageId,
      InstanceType: instanceType,
      SubnetId: subnet,
      ...instanceSettings,
    },
  });

  const volume = yield* AWSVolume({
    logicalId: "Data",
    props: { AvailabilityZone, VolumeType: "gp3", Size: 1 },
  });

  yield* AWSVolumeAttachment({
    logicalId: "DataDisk",
    props: { InstanceId: instance, VolumeId: volume, Device },
  }).pipe(Effect.when(Effect.succeed(Device !== undefined)));

  return () => ({
    InstanceId: instance.InstanceId,
    VolumeId: volume.VolumeId,
    scratch: scratch.VolumeId,
    report: report.Name,
  });
});

it.live(
  "Moving an EBS disk to another device preserves the instance and volume until the stack removes them",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("ebs-device");
      const state = yield* ResourceStateStore;
      const ec2 = yield* makeEC2Client;
      const ssm = yield* makeSSMClient;

      const { Parameter } = yield* ssm.getParameter({
        Name: "/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64",
      });
      const image = yield* Effect.fromNullishOr(Parameter?.Value);

      const { InstanceTypeOfferings } =
        yield* ec2.describeInstanceTypeOfferings({
          LocationType: "availability-zone",
          Filters: [{ Name: "instance-type", Values: [instanceType] }],
        });
      const zone = yield* Effect.fromNullishOr(
        InstanceTypeOfferings?.[0]?.Location,
      );

      const apply = (settings: typeof initialSettings, device?: string) =>
        stacks
          .Stack(name, dataDisk(zone, image, settings, device))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply(initialSettings, "/dev/sdf");
      const VolumeId = yield* Effect.fromNullishOr(original.VolumeId);
      const InstanceId = yield* Effect.fromNullishOr(original.InstanceId);

      const read = ec2.describeVolumes({ VolumeIds: [VolumeId] });
      const scratch = ec2.describeVolumes({ VolumeIds: [original.scratch] });
      const reports = ssm.listAssociations({
        AssociationFilterList: [{ key: "Name", value: original.report }],
      });

      const saved = Effect.fnUntraced(function* () {
        const nodes = yield* state.loadResources(name);

        return nodes.filter(({ key }) => key.logicalId === "DataDisk");
      });

      const checkDevice = Effect.fnUntraced(function* (Device: string) {
        const { Volumes } = yield* read;
        const attachments = Volumes?.[0]?.Attachments;

        assert.lengthOf(attachments ?? [], 1);
        assert.deepInclude(attachments?.[0], {
          InstanceId,
          VolumeId,
          Device,
          State: "attached",
        });

        const records = yield* saved();

        assert.lengthOf(records, 1);
        assert.deepInclude(records[0].props, { InstanceId, VolumeId, Device });
        assert.deepStrictEqual(records[0].outputs, { InstanceId, VolumeId });
      });

      yield* checkDevice("/dev/sdf");

      const { Volumes: temporary } = yield* scratch;
      const { Associations } = yield* reports;

      assert.deepInclude(temporary?.[0]?.Attachments?.[0], {
        InstanceId,
        Device: "/dev/sdh",
        State: "attached",
      });
      assert.lengthOf(Associations ?? [], 1);
      assert.deepStrictEqual(Associations?.[0]?.Targets, [
        { Key: "InstanceIds", Values: [InstanceId] },
      ]);

      const { outputs: monitored } = yield* apply(updatedSettings, "/dev/sdf");

      const running = yield* ec2.describeInstances({
        InstanceIds: [InstanceId],
      });
      const server = running.Reservations?.[0]?.Instances?.[0];

      const shutdown = yield* ec2.describeInstanceAttribute({
        InstanceId,
        Attribute: "instanceInitiatedShutdownBehavior",
      });

      const userData = yield* ec2.describeInstanceAttribute({
        InstanceId,
        Attribute: "userData",
      });

      const credits = yield* ec2.describeInstanceCreditSpecifications({
        InstanceIds: [InstanceId],
      });

      assert.strictEqual((yield* scratch).Volumes?.[0]?.State, "available");
      assert.isEmpty((yield* reports).Associations ?? []);

      assert.deepStrictEqual(monitored, original);
      assert.strictEqual(server?.State?.Name, "running");
      assert.strictEqual(
        shutdown.InstanceInitiatedShutdownBehavior?.Value,
        "terminate",
      );
      assert.strictEqual(userData.UserData?.Value, updatedUserData);
      assert.strictEqual(
        credits.InstanceCreditSpecifications?.[0]?.CpuCredits,
        "standard",
      );
      assert.strictEqual(server?.Monitoring?.State, "enabled");
      assert.deepInclude(server?.MetadataOptions, {
        State: "applied",
        HttpPutResponseHopLimit: 2,
      });
      assert.strictEqual(
        server?.PrivateDnsNameOptions?.EnableResourceNameDnsARecord,
        true,
      );

      yield* checkDevice("/dev/sdf");

      const { outputs: moved } = yield* apply(updatedSettings, "/dev/sdg");

      assert.deepStrictEqual(moved, original);

      yield* checkDevice("/dev/sdg");

      const { outputs: detached } = yield* apply(updatedSettings);

      const { Volumes } = yield* read;

      assert.deepStrictEqual(detached, original);
      assert.strictEqual(Volumes?.[0]?.State, "available");
      assert.isEmpty(Volumes?.[0]?.Attachments ?? []);

      assert.isEmpty(yield* saved());

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isEmpty(yield* state.loadResources(name));

      const missing = yield* read.pipe(Effect.flip);

      assert.isTrue(AwsServiceError.hasCode("InvalidVolume.NotFound")(missing));
      assert.isTrue(
        AwsServiceError.hasCode("InvalidVolume.NotFound")(
          yield* scratch.pipe(Effect.flip),
        ),
      );

      const { Reservations } = yield* ec2.describeInstances({
        Filters: [
          { Name: "instance-id", Values: [InstanceId] },
          {
            Name: "instance-state-name",
            Values: [
              "pending",
              "running",
              "stopping",
              "stopped",
              "shutting-down",
            ],
          },
        ],
      });

      assert.isEmpty(Reservations ?? []);
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 1_200_000 },
);
