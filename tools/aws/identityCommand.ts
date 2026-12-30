import { AwsEnvironment } from "@nomoss/aws-provider";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { Console, Effect, Layer } from "effect";
import { Command } from "effect/cli";

const environment = AwsEnvironment.layer.pipe(
  Layer.provide(awsClientLayer),
  Layer.provide(awsClientConfigurationLayerLive),
);

export const identityCommand = Command.make("whoami", {}, () =>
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
);
