import { Effect } from "effect";
import { settingsFile } from "./settingsFile.js";

export const settingsStack = {
  name: "example-settings",
  resources: Effect.gen(function* () {
    yield* settingsFile({
      outputPath: ".nomoss/examples/settings.json",
      greeting: "Hello",
    });

    return () => undefined;
  }),
};
