import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { AwsRegion } from "@nomoss/aws-sdk-core/config";
import { Data, Effect, Layer, Match, Option, Schema } from "effect";
import { Command } from "effect/cli";
import { stackCommandRuntimeLayer, stackCommands } from "nomoss/cli";
import {
  ResourceStackDeclarationFailed,
  ResourceStackOperations,
} from "nomoss/core";
import { resourceStackRuntimeLayer } from "nomoss/core/runtime/stackRuntimeLayer";
import { providerResourceCommandPolicyLayerLive } from "nomoss/providers/commands";
import { AwsTarget, awsTargetClientLayer } from "./awsBootstrap.js";
import { AwsEnvironment } from "./awsEnvironment.js";
import { awsClientConfigurationLayerLive } from "./clientConfiguration.js";
import { awsDeletionPolicyLayer } from "./management/deletionPolicy.js";
import { awsResourcePoliciesLayer } from "./management/resourcePolicies.js";
import { awsResourceLifecycleLayer } from "./stack.js";

export { awsClientConfigLayer } from "@nomoss/aws-credentials";
export { AwsClientConfig, AwsRegion } from "@nomoss/aws-sdk-core/config";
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
  publishAwsLambdaAsset,
  publishLambdaDirectory,
} from "./management/lambda/publishDirectory.js";
export { OrganizationHierarchy } from "./management/organizations/hierarchy.js";
export {
  OrganizationSettingsSchema,
  organizationSettings,
} from "./management/organizations/settings.js";
export { DomainAcquisition } from "./management/route53/domainAcquisition.js";
export { DomainRegistrations } from "./management/route53/domains.js";
export { publicHostedZoneId } from "./management/route53/publicHostedZone.js";
export { readSecretString, SecretStringUnavailable } from "./secretsManager.js";

const awsResourceCommandLayer = Layer.merge(
  awsResourcePoliciesLayer,
  awsDeletionPolicyLayer,
).pipe(Layer.provideMerge(awsResourceLifecycleLayer));

export const awsServiceResourceCommandLayer = awsResourceCommandLayer.pipe(
  Layer.provideMerge(awsClientLayer),
);

const awsProviderLayer = providerResourceCommandPolicyLayerLive.pipe(
  Layer.provideMerge(awsResourceCommandLayer),
);

export const AwsProviderLive = awsProviderLayer.pipe(
  Layer.provideMerge(awsClientLayer),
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
  capability: "roles" | "assets",
) =>
  stackCommandRuntimeLayer.pipe(
    Layer.provideMerge(awsProviderLayer),
    Layer.provideMerge(awsTargetClientLayer(input, role, capability)),
  );

/**
 * The awsStackLayer function lets a dependent stack read the outputs of
 * its prerequisites. A diff reads the last saved outputs. A deployment
 * applies the displayed plan and saves the outputs before the next stack
 * starts.
 *
 * Pass the same prerequisite layer to each consumer with Layer.provide.
 * Effect runs that prerequisite once. Each stack still has its own resource
 * graph and can assume a role in a different account.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (effectDiscard and provide)
 * @see ../../docs/stacks.md (Deploy dependent AWS stacks together)
 */
export const awsStackLayer = <Output, Error, Requirements>(
  stack: {
    readonly name: string;
    readonly resources: Effect.Effect<() => Output, Error, Requirements>;
    readonly target: typeof AwsTarget.Encoded;
    readonly bootstrap?: "assets";
  },
  operation: "diff" | "deploy",
) => {
  const runtime = Match.value(operation).pipe(
    Match.when("diff", () =>
      targetStackRuntime(stack.target, "lookup", "roles"),
    ),
    Match.when("deploy", () =>
      targetStackRuntime(stack.target, "deploy", stack.bootstrap ?? "roles"),
    ),
    Match.exhaustive,
  );

  // The awsStackLayer function needs the same Assets instance for the
  // planner and the Lambda policy. With local provision, LayerMap.make
  // inherits the stack's memoization map and can reuse the planner's ZIP
  // when the AWS provider loads the policy during apply.
  // See ../../refs/effect/packages/effect/src/Effect.ts (provide, options.local)
  // and ../../refs/effect/packages/effect/src/LayerMap.ts (make).
  return Layer.effectDiscard(
    Effect.gen(function* () {
      const operations = yield* ResourceStackOperations;
      const prepared = yield* operations
        .Stack(stack.name, stack.resources)
        .pipe(ResourceStackDeclarationFailed.forStack(stack.name));

      yield* Match.value(operation).pipe(
        Match.when("diff", () => operations.renderDiff(prepared)),
        Match.when("deploy", () => operations.renderPlanThenApply(prepared)),
        Match.exhaustive,
      );
    }).pipe(Effect.provide(runtime, { local: true })),
  );
};

/**
 * The withAwsStackCommands function uses the bootstrapped lookup role for
 * read commands and the deploy role for commands that change resources. A
 * command checks the version marker before it evaluates the declaration or
 * runs a lifecycle action from saved state. Set bootstrap to "assets" to
 * require a target with the shared ZIP bucket before create or update. State
 * inspection works offline.
 *
 * @see ../../refs/effect/packages/effect/src/cli/Command.ts (Command.provide)
 */
export const withAwsStackCommands = <
  Output,
  Error,
  Requirements,
  OutputError = never,
  OutputServices = never,
>(
  stack: Parameters<
    typeof stackCommands<
      Output,
      Error,
      Requirements,
      OutputError,
      OutputServices
    >
  >[0] & {
    readonly target: typeof AwsTarget.Encoded;
    readonly bootstrap?: "assets";
  },
) => {
  const commands = stackCommands(stack);
  const lookup = targetStackRuntime(stack.target, "lookup", "roles");
  const deploy = targetStackRuntime(
    stack.target,
    "deploy",
    stack.bootstrap ?? "roles",
  );
  const teardown = targetStackRuntime(stack.target, "deploy", "roles");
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
    commands.delete.pipe(Command.provide(teardown)),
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
