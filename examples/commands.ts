import { NodeHttpClient } from "@effect/platform-node";
import { AwsProviderLive, AwsRegion } from "@nomoss/aws-provider";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import { providers } from "@nomoss/stripe-provider";
import { Config, Layer, Option } from "effect";
import { Command } from "effect/cli";
import {
  stackCommandRuntimeLayer,
  stackCommands,
  withStackCommands,
} from "nomoss/cli";
import { localState } from "nomoss/core";
import { notesStack } from "./appsync-notes/stack.js";
import { bootstrapCommand } from "./aws/bootstrapCommand.js";
import { identityCommand } from "./aws/cli.js";
import { roleVerificationStack } from "./aws/roleVerificationStack.js";
import { itemsStack, itemsTarget } from "./items-api/index.js";
import { queueStack } from "./queue/application.js";
import { settingsStack } from "./settings/application.js";
import { settingsProvider } from "./settings/settingsFile.js";
import { stateMachineStack } from "./state-machine/application.js";
import { billingStack } from "./stripe-billing/application.js";
import { tastytradeCommands } from "./tastytrade/commands.js";

const aws = AwsProviderLive.pipe(
  Layer.provide(awsClientConfigurationLayerLive),
);

const runtime = <A, E, R>(provider: Layer.Layer<A, E, R>) =>
  stackCommandRuntimeLayer.pipe(
    Layer.provideMerge(provider),
    Layer.provide(localState()),
  );

const awsRuntime = runtime(aws);
const items = stackCommands(itemsStack);
const billing = stackCommands(billingStack);
const billingRuntime = runtime(providers());

export const exampleCommands = Command.make("nomoss").pipe(
  Command.withDescription("Run the Nomoss examples"),
  Command.withSubcommands([
    Command.make("settings").pipe(
      Command.withDescription("Publish a local JSON settings file"),
      withStackCommands(settingsStack),
      Command.provide(runtime(settingsProvider)),
    ),
    Command.make("queue").pipe(
      Command.withDescription("Manage an Amazon SQS queue"),
      withStackCommands(queueStack),
      Command.provide(
        awsRuntime.pipe(
          Layer.provide(
            Layer.succeed(
              AwsRegion,
              Option.some(AwsRegionName.make("us-east-1")),
            ),
          ),
        ),
      ),
    ),
    Command.make("state-machine").pipe(
      Command.withDescription("Deploy a workflow with its own IAM role"),
      withStackCommands(stateMachineStack),
      Command.provide(awsRuntime),
    ),
    Command.make("appsync-notes").pipe(
      Command.withDescription(
        "Deploy a notes API with Cognito author and reviewer access",
      ),
      withStackCommands(notesStack),
      Command.provide(awsRuntime),
    ),
    Command.make("items-api").pipe(
      Command.withDescription("Deploy an authenticated HTTP API"),
      Command.withSubcommands([
        items.diff.pipe(Command.provide(itemsTarget)),
        items.dependencies.pipe(Command.provide(itemsTarget)),
        items.create.pipe(Command.provide(itemsTarget)),
        items.update.pipe(Command.provide(itemsTarget)),
        items.reconcile.pipe(Command.provide(itemsTarget)),
        items.delete.pipe(Command.provide(itemsTarget)),
        items.state.pipe(
          Command.provide(
            Layer.effectDiscard(Config.NonEmptyString("ITEMS_STACK")),
          ),
        ),
      ]),
      Command.provide(awsRuntime),
    ),
    Command.make("stripe-billing").pipe(
      Command.withDescription("Manage Stripe membership billing"),
      Command.withSubcommands([
        billing.diff.pipe(Command.provide(billingRuntime)),
        billing.dependencies.pipe(Command.provide(billingRuntime)),
        billing.create.pipe(Command.provide(billingRuntime)),
        billing.update.pipe(Command.provide(billingRuntime)),
        billing.reconcile.pipe(Command.provide(billingRuntime)),
        billing.delete.pipe(Command.provide(billingRuntime)),
        billing.state.pipe(Command.provide(billingRuntime)),
      ]),
    ),
    tastytradeCommands.pipe(Command.provide(NodeHttpClient.layerUndici)),
    identityCommand,
    Command.make("test-role").pipe(
      Command.withDescription("Manage the role for credential tests"),
      withStackCommands(roleVerificationStack),
      Command.provide(awsRuntime),
    ),
    bootstrapCommand,
  ]),
);
