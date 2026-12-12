import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { AwsEnvironment } from "@nomoss/aws-provider";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { Console, Effect, Layer } from "effect";
import { Command } from "effect/cli";
import {
  nomossCliVersion,
  renderCliFailure,
  stackCommandRuntimeLayer,
  withStackCommands,
} from "nomoss/cli";
import { roleVerificationStack } from "./roleVerificationStack.js";

const environment = AwsEnvironment.layer.pipe(
  Layer.provide(awsClientLayer),
  Layer.provide(awsClientConfigurationLayerLive),
);

NodeRuntime.runMain(
  nomossCliVersion.pipe(
    Effect.flatMap((version) =>
      Command.make("nomoss-aws").pipe(
        Command.withSubcommands([
          Command.make("whoami", {}, () =>
            AwsEnvironment.pipe(
              Effect.flatMap((aws) => aws.resolve()),
              Effect.flatMap(({ principalArn, account, region }) =>
                Console.log(
                  `ARN: ${principalArn}\nAccount: ${account}\nRegion: ${region}`,
                ),
              ),
            ),
          ).pipe(
            Command.withDescription("Show the AWS identity Nomoss uses"),
            Command.provide(environment),
          ),
          Command.make("test-role").pipe(
            Command.withDescription(
              "Manage an IAM role for testing credentials",
            ),
            withStackCommands(roleVerificationStack),
            Command.provide(
              stackCommandRuntimeLayer.pipe(
                Layer.provideMerge(roleVerificationStack.providers),
                Layer.provide(roleVerificationStack.state),
              ),
            ),
          ),
        ]),
        Command.run({ version }),
      ),
    ),
    Effect.provide(NodeServices.layer),
    Effect.tapCause(renderCliFailure),
  ),
  { disableErrorReporting: true },
);
