import { Effect } from "effect";
import packageManifest from "nomoss/package.json" with { type: "json" };

export {
  defineStack,
  nomossCliCommand,
  stackCommandRuntimeLayer,
  stackCommands,
  stackLifecycleCommands,
  stackStateCommand,
  withStackCommands,
} from "./cliCommand.js";
export { renderCliFailure } from "./cliDiagnostics.js";

/**
 * nomossCliVersion reads the installed package version for application command
 * entry points. Version output then identifies the Nomoss build that
 * executes the command tree.
 */
export const nomossCliVersion = Effect.succeed(packageManifest.version);
