import { assert, it } from "@effect/vitest";
import { makeEFSClient } from "@nomoss/aws-sdk/efs";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSSecurityGroup } from "../../../../providers/aws/generated/resources/ec2/securitygroup.js";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { AWSAccessPoint } from "../../../../providers/aws/generated/resources/efs/accesspoint.js";
import { AWSFileSystem } from "../../../../providers/aws/generated/resources/efs/filesystem.js";
import { AWSMountTarget } from "../../../../providers/aws/generated/resources/efs/mounttarget.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const directory = Effect.fnUntraced(function* (
  team: "Reports" | "Invoices",
  Path: string,
  IpAddress: string,
) {
  const network = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.85.0.0/16" },
  });

  const subnet = yield* AWSSubnet({
    logicalId: "Storage",
    props: { VpcId: network, CidrBlock: "10.85.1.0/24" },
  });

  const group = (logicalId: string, CidrIp: string) =>
    AWSSecurityGroup({
      logicalId,
      props: {
        GroupDescription: `NFS clients for ${logicalId}`,
        VpcId: network,
        SecurityGroupIngress: [
          { IpProtocol: "tcp", FromPort: 2049, ToPort: 2049, CidrIp },
        ],
      },
    });

  const reports = yield* group("Reports", "10.85.2.0/24");
  const invoices = yield* group("Invoices", "10.85.3.0/24");
  const groups = { Reports: reports, Invoices: invoices };

  const settings = {
    Reports: {
      LifecyclePolicies: [{ TransitionToIA: "AFTER_30_DAYS" }],
      FileSystemTags: [{ Key: "Archive", Value: "monthly" }],
    },
    Invoices: {},
  };

  const files = yield* AWSFileSystem({
    logicalId: "Files",
    props: { Encrypted: true, ...settings[team] },
  });

  const target = yield* AWSMountTarget({
    logicalId: "Mount",
    props: {
      FileSystemId: files,
      SubnetId: subnet,
      SecurityGroups: [groups[team]],
      IpAddress,
    },
  });

  const point = yield* AWSAccessPoint({
    logicalId: "Directory",
    props: {
      FileSystemId: files,
      AccessPointTags: [{ Key: "Team", Value: team }],
      PosixUser: { Uid: "1001", Gid: "1002", SecondaryGids: ["1003"] },
      RootDirectory: {
        Path,
        CreationInfo: {
          OwnerUid: "1001",
          OwnerGid: "1002",
          Permissions: "0750",
        },
      },
    },
  });

  return () => ({
    file: files.FileSystemId,
    arn: files.Arn,
    point: point.AccessPointId,
    pointArn: point.Arn,
    mount: target.Id,
    reports: reports.GroupId,
    invoices: invoices.GroupId,
  });
});

it.live(
  "An EFS mount keeps its ID for group changes and gets a new ID at another address in the same subnet",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("efs");
      const efs = yield* makeEFSClient;
      const state = yield* ResourceStateStore;

      const apply = (...settings: Parameters<typeof directory>) =>
        stacks
          .Stack(name, directory(...settings))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply(
        "Reports",
        "/daily",
        "10.85.1.10",
      );

      const FileSystemId = yield* Effect.fromNullishOr(original.file);
      const MountTargetId = yield* Effect.fromNullishOr(original.mount);
      const AccessPointId = yield* Effect.fromNullishOr(original.point);

      const file = efs.describeFileSystems({ FileSystemId });
      const storage = efs.describeLifecycleConfiguration({ FileSystemId });
      const groups = efs.describeMountTargetSecurityGroups({ MountTargetId });
      const point = efs.describeAccessPoints({ AccessPointId });

      assert.deepInclude((yield* file).FileSystems?.[0], {
        Encrypted: true,
        FileSystemArn: original.arn,
        NumberOfMountTargets: 1,
      });
      assert.deepStrictEqual((yield* storage).LifecyclePolicies, [
        { TransitionToIA: "AFTER_30_DAYS" },
      ]);
      assert.deepStrictEqual((yield* groups).SecurityGroups, [
        original.reports,
      ]);

      assert.deepInclude((yield* point).AccessPoints?.[0], {
        AccessPointArn: original.pointArn,
        FileSystemId,
        PosixUser: { Uid: 1001, Gid: 1002, SecondaryGids: [1003] },
        RootDirectory: {
          Path: "/daily",
          CreationInfo: { OwnerUid: 1001, OwnerGid: 1002, Permissions: "0750" },
        },
      });

      const external = { Key: "Department", Value: "Finance" };

      yield* efs.tagResource({ ResourceId: FileSystemId, Tags: [external] });

      const { outputs: updated } = yield* apply(
        "Invoices",
        "/daily",
        "10.85.1.10",
      );

      const tags = (yield* file).FileSystems?.[0]?.Tags ?? [];

      assert.deepStrictEqual(updated, original);
      assert.deepStrictEqual((yield* groups).SecurityGroups, [
        original.invoices,
      ]);
      assert.isEmpty((yield* storage).LifecyclePolicies ?? []);
      assert.deepInclude(tags, external);
      assert.isFalse(tags.some(({ Key }) => Key === "Archive"));
      assert.deepInclude((yield* point).AccessPoints?.[0]?.Tags ?? [], {
        Key: "Team",
        Value: "Invoices",
      });

      const { outputs: moved } = yield* apply(
        "Invoices",
        "/monthly",
        "10.85.1.11",
      );

      assert.strictEqual(moved.file, FileSystemId);
      assert.notStrictEqual(moved.mount, MountTargetId);
      assert.notStrictEqual(moved.point, AccessPointId);

      const { MountTargets } = yield* efs.describeMountTargets({
        FileSystemId,
      });
      const { AccessPoints } = yield* efs.describeAccessPoints({
        FileSystemId,
      });

      assert.lengthOf(MountTargets ?? [], 1);
      assert.deepInclude(MountTargets?.[0], {
        MountTargetId: moved.mount,
        IpAddress: "10.85.1.11",
        LifeCycleState: "available",
      });

      assert.lengthOf(AccessPoints ?? [], 1);
      assert.strictEqual(AccessPoints?.[0]?.AccessPointId, moved.point);
      assert.strictEqual(AccessPoints?.[0]?.RootDirectory?.Path, "/monthly");

      const saved = yield* state.loadResources(name);

      assert.deepInclude(
        saved.find(({ key }) => key.logicalId === "Mount")?.outputs,
        { Id: moved.mount },
      );
      assert.deepInclude(
        saved.find(({ key }) => key.logicalId === "Directory")?.outputs,
        {
          AccessPointId: moved.point,
          Arn: moved.pointArn,
        },
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isTrue(
        AwsServiceError.hasCode("FileSystemNotFound")(
          yield* file.pipe(Effect.flip),
        ),
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 1_200_000 },
);
