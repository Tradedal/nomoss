import {
  awsBootstrapResources,
  awsBootstrapStackRuntimeLayer,
} from "@nomoss/aws-provider";
import {
  AwsAssetBucketName,
  AwsBootstrapQualifierName,
  AwsTarget,
  awsBootstrap,
  readAwsBootstrapParameter,
} from "@nomoss/aws-provider/bootstrap";
import {
  AwsAccountId,
  AwsPartition,
  AwsRegionName,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Console,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
} from "effect";
import { Command, Flag } from "effect/cli";
import {
  localState,
  ResourceStackOperations,
  ResourceStateStore,
} from "nomoss/core";
import { awsBootstrapLogicalIds } from "../../providers/aws/awsBootstrapResources.js";

class AwsBootstrapStateConflict extends Data.TaggedError(
  "AwsBootstrapStateConflict",
)<{ readonly message: string }> {}

const flags = {
  qualifier: Flag.String("qualifier").pipe(
    Flag.withSchema(AwsBootstrapQualifierName),
    Flag.optional,
    Flag.withDescription(
      "Select a separate bootstrap in this account and region",
    ),
  ),
  account: Flag.String("account").pipe(Flag.withSchema(AwsAccountId)),
  region: Flag.String("region").pipe(Flag.withSchema(AwsRegionName)),
  partition: Flag.String("partition").pipe(
    Flag.withDefault("aws"),
    Flag.withSchema(AwsPartition),
  ),
  trustedRoleArn: Flag.String("trusted-role-arn").pipe(
    Flag.withDescription("IAM role allowed to assume the bootstrap roles"),
  ),
  deployPolicyArn: Flag.String("deploy-policy-arn").pipe(
    Flag.withDescription("IAM policy to attach to the deploy role"),
  ),
  assetBucket: Flag.String("asset-bucket").pipe(
    Flag.withSchema(AwsAssetBucketName),
    Flag.optional,
    Flag.withDescription(
      "Use an existing bucket in the target account and region",
    ),
  ),
  stackName: Flag.String("stack-name").pipe(
    Flag.withSchema(
      Schema.String.check(Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9_-]*$/)),
    ),
    Flag.optional,
    Flag.withDescription(
      "Name of the existing Nomoss bootstrap stack to update",
    ),
  ),
};

const bootstrapTarget = ({
  account,
  region,
  partition,
  qualifier,
}: Command.Command.Config.Infer<typeof flags>) =>
  Option.match(qualifier, {
    onNone: () => ({ account, region, partition }),
    onSome: (qualifier) => ({ account, region, partition, qualifier }),
  });

const applyBootstrap = Effect.fn("AwsBootstrapCommand.apply")(function* (
  config: Command.Command.Config.Infer<typeof flags>,
) {
  const {
    account,
    region,
    qualifier,
    trustedRoleArn,
    deployPolicyArn,
    assetBucket,
    stackName,
  } = config;
  const input = bootstrapTarget(config);
  const target = yield* Schema.decodeEffect(AwsTarget)(input);
  const bootstrap = awsBootstrap(target);
  const name = Option.getOrElse(stackName, () =>
    Option.match(qualifier, {
      onNone: () => `nomoss-bootstrap-${account}-${region}`,
      onSome: (name) => `nomoss-bootstrap-${name}-${account}-${region}`,
    }),
  );

  const stacks = yield* ResourceStackOperations;
  const state = yield* ResourceStateStore;
  const owned = state.ownedResources(yield* state.readSavedStates(name));
  const installed = yield* readAwsBootstrapParameter(
    bootstrap.versionParameter.arn,
  );
  const { bucket, deploy, lookup, assetsParameter, versionParameter } =
    awsBootstrapLogicalIds;

  const ownsVersion = Arr.some(
    owned,
    ({ key }) => key.logicalId === versionParameter,
  );
  const belongsToTarget = Arr.every(owned, ({ key, props }) =>
    Match.value({ key: key.logicalId, props }).pipe(
      Match.when(
        { key: bucket, props: { BucketName: bootstrap.assetBucketName } },
        () => true,
      ),
      Match.when(
        { key: deploy, props: { RoleName: bootstrap.deploy.name } },
        () => true,
      ),
      Match.when(
        { key: lookup, props: { RoleName: bootstrap.lookup.name } },
        () => true,
      ),
      Match.when(
        {
          key: assetsParameter,
          props: { Name: bootstrap.assetBucketParameter.name },
        },
        () => true,
      ),
      Match.when(
        {
          key: versionParameter,
          props: { Name: bootstrap.versionParameter.name },
        },
        () => true,
      ),
      Match.orElse(() => false),
    ),
  );
  yield* new AwsBootstrapStateConflict({
    message: `Use the original Nomoss stack name and state for this AWS target. Stack "${name}" does not own this bootstrap installation.`,
  }).pipe(
    Effect.when(
      Effect.succeed(
        !belongsToTarget || (Option.isSome(installed) && !ownsVersion),
      ),
    ),
  );
  yield* new AwsBootstrapStateConflict({
    message: `This command applies bootstrap version ${bootstrap.versionParameter.value}. The existing installation reports ${Option.getOrElse(installed, () => "no version")}.`,
  }).pipe(
    Effect.when(
      Effect.succeed(
        Option.exists(
          installed,
          (version) => version !== bootstrap.versionParameter.value,
        ),
      ),
    ),
  );

  const resource = yield* stacks.Stack(
    name,
    awsBootstrapResources(input, {
      trustedRoleArn,
      deployPolicyArn,
      assetBucketName: Option.getOrUndefined(assetBucket),
    }),
  );
  const { outputs } = yield* stacks.renderPlanThenApply(resource);
  yield* Console.log(
    `Bootstrap version ${bootstrap.versionParameter.value} is ready in ${account}/${region}.\nDeploy role: ${outputs.deployRoleArn}\nLookup role: ${outputs.lookupRoleArn}\nLambda ZIP bucket: ${outputs.assetBucketName}`,
  );
});

/**
 * The account, region, and qualifier select the roles and SSM parameters.
 * Reuse the stack name and state when applying the same installation.
 *
 * @see ../../refs/effect/packages/effect/src/cli/Command.ts (Command.make)
 */
export const bootstrapCommand = Command.make("bootstrap", flags, (input) =>
  applyBootstrap(input).pipe(
    Effect.scoped,
    Effect.provide(
      awsBootstrapStackRuntimeLayer(bootstrapTarget(input)).pipe(
        Layer.provide(localState()),
      ),
    ),
  ),
).pipe(
  Command.withDescription(
    "Prepare an AWS account and region for Nomoss deployments",
  ),
);
