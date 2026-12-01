import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { awsClientLayer } from "@nomoss/aws";
import { awsClientConfigurationLayerLive } from "@nomoss/aws/credentials";
import { Console, Effect, Layer } from "effect";
import { Command } from "effect/cli";
import { nomossCliVersion, renderCliFailure } from "nomoss/cli";
import { AwsEnvironment } from "nomoss/providers/aws";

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
        ]),
        Command.run({ version }),
      ),
    ),
    Effect.provide(NodeServices.layer),
    Effect.tapCause(renderCliFailure),
  ),
  { disableErrorReporting: true },
);
