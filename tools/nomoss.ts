import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { Effect, Layer } from "effect";
import { Command } from "effect/cli";
import { nomossCliVersion, renderCliFailure } from "nomoss/cli";
import { NomossTracingLive } from "nomoss/core";
import { bootstrapCommand } from "./aws/bootstrapCommand.js";
import { identityCommand } from "./aws/identityCommand.js";
import { fileCommands } from "./stackCommands.js";

const command = Command.make("nomoss").pipe(
  Command.withSubcommands([...fileCommands, identityCommand, bootstrapCommand]),
);

NodeRuntime.runMain(
  nomossCliVersion.pipe(
    Effect.flatMap((version) => Command.run(command, { version })),
    Effect.provide(Layer.merge(NomossTracingLive, NodeServices.layer)),
    Effect.tapCause(renderCliFailure),
  ),
  { disableErrorReporting: true },
);
