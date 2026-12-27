import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import { AwsProfile } from "@nomoss/aws-sdk-core/config";
import { Config, Console, Effect, Layer, Option } from "effect";
import { localState, ResourceStackOperations } from "nomoss/core";
import { AWSHostedZone } from "../../../providers/aws/generated/resources/route53/hostedzone.js";
import { AWSRecordSet } from "../../../providers/aws/generated/resources/route53/recordset.js";
import {
  awsNativeStackLayer,
  publicHostedZoneId,
} from "../../../providers/aws/runtime.js";
import { resourceStackOperationsLayer } from "../../../src/core/stack/resourceStackOperations.js";

const runtime = (profile: Option.Option<string>) =>
  resourceStackOperationsLayer.pipe(
    Layer.provideMerge(awsNativeStackLayer),
    Layer.provide([
      awsClientConfigurationLayerLive.pipe(
        Layer.provide(Layer.succeed(AwsProfile, profile)),
      ),
      localState(),
    ]),
    Layer.provide(NodeServices.layer),
  );

const hostedZone = (Name: string) =>
  AWSHostedZone({ logicalId: "IntegrationZone", props: { Name } }).pipe(
    Effect.map((zone) => () => zone.NameServers),
  );

const parentDelegation = (
  HostedZoneId: string,
  Name: string,
  ResourceRecords: ReadonlyArray<string>,
) =>
  AWSRecordSet({
    logicalId: "IntegrationDelegation",
    props: {
      HostedZoneId,
      Name,
      Type: "NS",
      TTL: "300",
      ResourceRecords,
    },
  }).pipe(Effect.map(() => () => undefined));

const provision = (parentName: string) => {
  const name = `nomoss-int.${parentName}`;

  return makeRoute53Client.pipe(
    Effect.flatMap((client) => publicHostedZoneId(client, parentName)),
    Effect.flatMap((parentZone) =>
      ResourceStackOperations.use((stacks) =>
        stacks
          .Stack(`integration-zone-${name}`, hostedZone(name))
          .pipe(Effect.flatMap(stacks.apply)),
      ).pipe(
        Effect.provide(runtime(Option.none())),
        Effect.flatMap(({ outputs }) =>
          ResourceStackOperations.use((stacks) =>
            stacks
              .Stack(
                `integration-delegation-${name}`,
                parentDelegation(parentZone, name, outputs),
              )
              .pipe(Effect.flatMap(stacks.apply)),
          ),
        ),
      ),
    ),
    Effect.andThen(Console.log(name)),
  );
};

const parent = Layer.unwrap(
  Config.option(
    Config.NonEmptyString("NOMOSS_AWS_INTEGRATION_DNS_PARENT_PROFILE"),
  ).pipe(Effect.map(runtime)),
);

Config.NonEmptyString("NOMOSS_AWS_INTEGRATION_DNS_PARENT_NAME").pipe(
  Effect.flatMap(provision),
  Effect.provide(parent),
  NodeRuntime.runMain,
);
