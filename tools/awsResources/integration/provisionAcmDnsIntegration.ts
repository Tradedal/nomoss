import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import { AwsProfile, AwsRegion } from "@nomoss/aws-sdk-core/config";
import { AwsAccountId, AwsRegionName } from "@nomoss/aws-sdk-core/model";
import { Config, Console, Data, Effect, Layer, Option, Schema } from "effect";
import { localState, ResourceStackOperations } from "nomoss/core";
import { AWSHostedZone } from "../../../providers/aws/generated/resources/route53/hostedzone.js";
import { AWSRecordSet } from "../../../providers/aws/generated/resources/route53/recordset.js";
import {
  AwsEnvironment,
  awsNativeStackLayer,
} from "../../../providers/aws/runtime.js";
import { resourceStackOperationsLayer } from "../../../src/core/stack/resourceStackOperations.js";

class AcmDnsFixtureInvalidTarget extends Data.TaggedError(
  "AcmDnsFixtureInvalidTarget",
)<{
  readonly message: string;
}> {}

const requireAccount = Effect.fn("AcmDnsIntegration.requireAccount")(function* (
  account: AwsAccountId,
) {
  const environment = yield* AwsEnvironment;
  const current = yield* environment.resolve();

  yield* Effect.fail(
    new AcmDnsFixtureInvalidTarget({
      message:
        "The selected AWS profile resolves to a different account than the configured DNS fixture target.",
    }),
  ).pipe(Effect.when(Effect.succeed(current.account !== account)));
});

const runtime = (profile: string, region: AwsRegionName) =>
  resourceStackOperationsLayer.pipe(
    Layer.provideMerge(awsNativeStackLayer),
    Layer.provide([
      awsClientConfigurationLayerLive.pipe(
        Layer.provide([
          Layer.succeed(AwsProfile, Option.some(profile)),
          Layer.succeed(AwsRegion, Option.some(region)),
        ]),
      ),
      localState(),
    ]),
    Layer.provide(NodeServices.layer),
  );

const verifyParent = Effect.fn("AcmDnsIntegration.verifyParent")(function* (
  Id: string,
  name: string,
) {
  const route53 = yield* makeRoute53Client;
  const { HostedZone } = yield* route53.getHostedZone({ Id });

  yield* Effect.fail(
    new AcmDnsFixtureInvalidTarget({
      message:
        "The configured parent zone must be public and match the configured parent domain.",
    }),
  ).pipe(
    Effect.when(
      Effect.succeed(
        HostedZone.Name !== `${name}.` ||
          HostedZone.Config?.PrivateZone === true,
      ),
    ),
  );
});

const hostedZone = (Name: string) =>
  AWSHostedZone({ logicalId: "IntegrationZone", props: { Name } }).pipe(
    Effect.map((zone) => () => ({
      Id: zone.Id,
      NameServers: zone.NameServers,
    })),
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

const delegates = (input: {
  readonly childProfile: string;
  readonly childAccount: AwsAccountId;
  readonly parentProfile: string;
  readonly parentAccount: AwsAccountId;
  readonly parentZoneId: string;
  readonly parentName: string;
  readonly region: AwsRegionName;
}) => {
  const Name = `nomoss-int.${input.parentName}`;
  const parent = runtime(input.parentProfile, input.region);
  const child = runtime(input.childProfile, input.region);

  const applyZone = () =>
    ResourceStackOperations.pipe(
      Effect.flatMap((stacks) =>
        stacks.Stack(`integration-zone-${Name}`, hostedZone(Name)).pipe(
          Effect.flatMap(stacks.apply),
          Effect.map(({ outputs }) => outputs),
        ),
      ),
    );

  return requireAccount(input.parentAccount).pipe(
    Effect.andThen(verifyParent(input.parentZoneId, input.parentName)),
    Effect.provide(parent),
    Effect.andThen(
      requireAccount(input.childAccount).pipe(
        Effect.andThen(applyZone()),
        Effect.provide(child),
      ),
    ),
    Effect.flatMap(({ Id, NameServers }) =>
      requireAccount(input.parentAccount).pipe(
        Effect.andThen(ResourceStackOperations),
        Effect.flatMap((stacks) =>
          stacks
            .Stack(
              `integration-delegation-${Name}`,
              parentDelegation(input.parentZoneId, Name, NameServers),
            )
            .pipe(Effect.flatMap(stacks.apply)),
        ),
        Effect.provide(parent),
        Effect.map(() => Id),
      ),
    ),
    Effect.flatMap((Id) => Console.log(`${Name}: ${Id}`)),
  );
};

Effect.gen(function* () {
  const childProfile = yield* Config.NonEmptyString(
    "NOMOSS_AWS_INTEGRATION_PROFILE",
  );
  const childAccount = yield* Config.schema(
    AwsAccountId,
    "NOMOSS_AWS_INTEGRATION_ACCOUNT",
  );
  const parentProfile = yield* Config.NonEmptyString(
    "NOMOSS_AWS_INTEGRATION_DNS_PARENT_PROFILE",
  );
  const parentAccount = yield* Config.schema(
    AwsAccountId,
    "NOMOSS_AWS_INTEGRATION_DNS_PARENT_ACCOUNT",
  );
  const parentZoneId = yield* Config.NonEmptyString(
    "NOMOSS_AWS_INTEGRATION_DNS_PARENT_ZONE_ID",
  );
  const parentName = yield* Config.NonEmptyString(
    "NOMOSS_AWS_INTEGRATION_DNS_PARENT_NAME",
  );
  const region = yield* Schema.decodeEffect(AwsRegionName)("us-east-1");

  return {
    childProfile,
    childAccount,
    parentProfile,
    parentAccount,
    parentZoneId,
    parentName,
    region,
  };
}).pipe(Effect.flatMap(delegates), NodeRuntime.runMain);
