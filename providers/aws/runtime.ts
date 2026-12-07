import {
  AwsRegion,
  awsClientConfigLayerFromProvider,
} from "@nomoss/aws/config";
import {
  awsAssumeRoleCredentialsLayer,
  awsClientConfigurationLayerLive,
  awsDefaultCredentialsLayer,
  awsHttpClientLayer,
} from "@nomoss/aws/credentials";
import { Data, Effect, Layer, Option, Schema } from "effect";
import { Command } from "effect/cli";
import { stackCommandRuntimeLayer, stackCommands } from "nomoss/cli";
import { resourceStackRuntimeLayer } from "nomoss/core/runtime/stackRuntimeLayer";
import { providerResourceCommandPolicyLayerLive } from "nomoss/providers/commands";
import {
  AwsTarget,
  awsBootstrap,
  requireAwsBootstrap,
} from "./awsBootstrap.js";
import { AwsEnvironment } from "./awsEnvironment.js";
import { awsResourcePoliciesLayer } from "./management/resourcePolicies.js";
import { awsResourceLifecycleLayer } from "./stack.js";

export { AwsClientConfig, AwsRegion } from "@nomoss/aws/config";
export { awsClientConfigLayer } from "@nomoss/aws/credentials";
export {
  AwsTarget,
  awsBootstrap,
  requireAwsBootstrap,
} from "./awsBootstrap.js";
export { awsBootstrapResources } from "./awsBootstrapResources.js";
export {
  AwsEnvironment,
  type AwsResolvedEnvironment,
} from "./awsEnvironment.js";
export {
  type EventBridgeLambdaTarget,
  eventBridgeRuleWithLambdaTargets,
} from "./eventBridgeLambda.js";

export const awsServiceResourceCommandLayer = awsResourcePoliciesLayer.pipe(
  Layer.provideMerge(awsResourceLifecycleLayer),
);

export const AwsProviderLive = providerResourceCommandPolicyLayerLive.pipe(
  Layer.provideMerge(awsServiceResourceCommandLayer),
);

/**
 * The awsNativeStackLayer Layer connects native command execution to core's
 * stack runtime. Applications supply state storage, the secret policy, AWS
 * configuration, and HTTP transport in the same graph as their declarations.
 */
export const awsNativeStackLayer = resourceStackRuntimeLayer.pipe(
  Layer.provideMerge(AwsProviderLive),
);

/**
 * The awsNativeStackLayerLive Layer lets a stack execute native AWS commands
 * with environment credentials and fetch transport. The application supplies
 * state storage and its secret policy through the same runtime.
 */
export const awsNativeStackLayerLive = awsNativeStackLayer.pipe(
  Layer.provide(awsClientConfigurationLayerLive),
);

const targetStackRuntime = (
  input: typeof AwsTarget.Encoded,
  role: "lookup" | "deploy",
) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const target = yield* Schema.decodeEffect(AwsTarget)(input);
      const bootstrap = awsBootstrap(target);

      const credentials = awsAssumeRoleCredentialsLayer(target.region, {
        RoleArn: bootstrap[role].arn,
        RoleSessionName: `nomoss-${role}`,
      }).pipe(Layer.provide(awsDefaultCredentialsLayer));

      const config = awsClientConfigLayerFromProvider.pipe(
        Layer.provide(credentials),
        Layer.provideMerge(awsHttpClientLayer),
        Layer.provide(Layer.succeed(AwsRegion, Option.some(target.region))),
      );

      const runtime = stackCommandRuntimeLayer.pipe(
        Layer.provideMerge(AwsProviderLive),
        Layer.provide(config),
      );

      // Layer.provideMerge gives the version check and the command the same
      // generated clients. Command.provide waits for the check to succeed.
      // See refs/effect/packages/effect/src/Layer.ts (provideMerge).
      return Layer.effectDiscard(requireAwsBootstrap(bootstrap)).pipe(
        Layer.provideMerge(runtime),
      );
    }),
  );

/**
 * Use this for an application command that changes AWS state outside the
 * stack lifecycle. The command waits for the deploy role and bootstrap
 * version check before it can call a provider service.
 *
 * @see ../../refs/effect/packages/effect/src/cli/Command.ts (provide)
 */
export const awsDeploymentTargetLayer = (target: typeof AwsTarget.Encoded) =>
  targetStackRuntime(target, "deploy");

/**
 * The withAwsStackCommands function uses the bootstrapped lookup role for
 * read commands and the deploy role for commands that change resources. A
 * command checks the version marker before it evaluates the declaration or
 * runs a lifecycle action from saved state. State inspection works offline.
 *
 * @see ../../refs/effect/packages/effect/src/cli/Command.ts (Command.provide)
 */
export const withAwsStackCommands = <Output, Error, Requirements>(
  stack: Parameters<typeof stackCommands<Output, Error, Requirements>>[0] & {
    readonly target: typeof AwsTarget.Encoded;
  },
) => {
  const commands = stackCommands(stack);
  const lookup = targetStackRuntime(stack.target, "lookup");
  const deploy = targetStackRuntime(stack.target, "deploy");
  const state = stackCommandRuntimeLayer.pipe(
    Layer.provideMerge(AwsProviderLive),
    Layer.provide(awsClientConfigurationLayerLive),
  );

  return Command.withSubcommands([
    commands.diff.pipe(Command.provide(lookup)),
    commands.dependencies.pipe(Command.provide(lookup)),
    commands.create.pipe(Command.provide(deploy)),
    commands.update.pipe(Command.provide(deploy)),
    commands.reconcile.pipe(Command.provide(lookup)),
    commands.delete.pipe(Command.provide(deploy)),
    commands.state.pipe(Command.provide(state)),
  ]);
};

class WrongAwsBootstrapTarget extends Data.TaggedError(
  "WrongAwsBootstrapTarget",
)<{ readonly message: string }> {}

/**
 * The awsBootstrapStackRuntimeLayer function uses the caller's credentials
 * to initialize a target before its bootstrap roles exist. An STS identity
 * from a different AWS account or partition stops the command.
 *
 * @see ../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (GetCallerIdentity)
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsBootstrapStackRuntimeLayer = (
  input: typeof AwsTarget.Encoded,
) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const target = yield* Schema.decodeEffect(AwsTarget)(input);

      const runtime = stackCommandRuntimeLayer.pipe(
        Layer.provideMerge(AwsProviderLive),
        Layer.provide(awsClientConfigurationLayerLive),
        Layer.provide(Layer.succeed(AwsRegion, Option.some(target.region))),
      );

      return Layer.effectDiscard(
        AwsEnvironment.use((aws) =>
          aws.resolve().pipe(
            Effect.filterOrFail(
              ({ account, partition }) =>
                account === target.account && partition === target.partition,
              ({ account, partition }) =>
                new WrongAwsBootstrapTarget({
                  message: `Select AWS account ${target.account} in ${target.partition} before bootstrapping. STS identified ${account} in ${partition}.`,
                }),
            ),
          ),
        ),
      ).pipe(Layer.provideMerge(runtime));
    }),
  );
