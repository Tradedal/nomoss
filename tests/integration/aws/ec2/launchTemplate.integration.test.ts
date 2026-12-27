import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSLaunchTemplate } from "../../../../providers/aws/generated/resources/ec2/launchtemplate.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

it.live(
  "Removing the instance type publishes a new launch template version and preserves the default",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("launch");
      const ec2 = yield* makeEC2Client;

      const apply = (settings: { readonly InstanceType?: string }) =>
        stacks
          .Stack(
            name,
            AWSLaunchTemplate({
              logicalId: "Worker",
              props: {
                LaunchTemplateName: name,
                LaunchTemplateData: {
                  ...settings,
                  MetadataOptions: { HttpTokens: "required" },
                },
              },
            }).pipe(
              Effect.map((template) => () => ({
                id: template.LaunchTemplateId,
                latest: template.LatestVersionNumber,
                defaultVersion: template.DefaultVersionNumber,
              })),
            ),
          )
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: initial } = yield* apply({ InstanceType: "t3.micro" });
      const LaunchTemplateId = yield* Effect.fromNullishOr(initial.id);

      const read = ec2.describeLaunchTemplateVersions({ LaunchTemplateId });

      const { outputs: revised } = yield* apply({});

      const { LaunchTemplateVersions } = yield* read;
      const previous = LaunchTemplateVersions?.find(
        (version) => version.DefaultVersion,
      );
      const latest = LaunchTemplateVersions?.find(
        (version) => version.VersionNumber?.toString() === revised.latest,
      );

      assert.strictEqual(revised.id, initial.id);
      assert.strictEqual(revised.defaultVersion, initial.defaultVersion);
      assert.notStrictEqual(revised.latest, initial.latest);

      assert.strictEqual(
        previous?.LaunchTemplateData?.InstanceType,
        "t3.micro",
      );
      assert.strictEqual(
        latest?.LaunchTemplateData?.MetadataOptions?.HttpTokens,
        "required",
      );
      assert.isUndefined(latest?.LaunchTemplateData?.InstanceType);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const missing = yield* read.pipe(Effect.flip);

      assert.isTrue(
        AwsServiceError.hasCode(
          "InvalidLaunchTemplateId.NotFound",
          "InvalidLaunchTemplateId.NotFoundException",
        )(missing),
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
