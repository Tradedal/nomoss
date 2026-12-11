import {
  DiffMethod,
  NonInteractiveIoHost,
  StackSelectionStrategy,
  Toolkit,
} from "@aws-cdk/toolkit-lib";
import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { Config, Effect, FileSystem, Match } from "effect";
import { bundleHandler, workload } from "../workload.js";
import { buildCdkApp } from "./app.js";

Effect.gen(function* () {
  const settings = yield* Config.all({
    account: Config.NonEmptyString("ITEMS_ACCOUNT"),
    zoneId: Config.NonEmptyString("ITEMS_ZONE_ID"),
    zoneName: Config.NonEmptyString("ITEMS_ZONE_NAME"),
    domain: Config.NonEmptyString("ITEMS_DOMAIN"),
    name: Config.NonEmptyString("ITEMS_STACK"),
    toolkitStackName: Config.NonEmptyString("ITEMS_TOOLKIT_STACK").pipe(
      Config.withDefault("CDKToolkit"),
    ),
    path: Config.NonEmptyString("ITEMS_PATH").pipe(
      Config.withDefault("/items"),
    ),
    region: Config.NonEmptyString("AWS_REGION").pipe(
      Config.withDefault(workload.region),
    ),
  });

  const fs = yield* FileSystem.FileSystem;
  const asset = `.nomoss/review-tmp/items-api-bundle/${settings.name}`;
  const code = yield* Effect.tryPromise(bundleHandler);

  yield* fs.makeDirectory(asset, { recursive: true });
  yield* fs.writeFileString(`${asset}/index.js`, code);

  const toolkit = new Toolkit({
    toolkitStackName: settings.toolkitStackName,
    ioHost: new NonInteractiveIoHost({ isCI: true }),
    color: false,
    emojis: false,
  });

  const assembly = yield* Effect.tryPromise(() =>
    toolkit.fromAssemblyBuilder(
      async ({ outdir, context }) =>
        buildCdkApp(settings, { outdir, context }, asset),
      {
        outdir: `.nomoss/review-tmp/items-api-cdk/${settings.name}`,
        clobberEnv: false,
        resolveDefaultEnvironment: false,
      },
    ),
  );
  const stacks = { strategy: StackSelectionStrategy.ALL_STACKS };

  yield* Match.value(process.argv[2]).pipe(
    Match.when("--destroy", () =>
      Effect.tryPromise(() => toolkit.destroy(assembly, { stacks })),
    ),
    Match.when("--diff", () =>
      Effect.tryPromise(() =>
        toolkit.diff(assembly, { stacks, method: DiffMethod.TemplateOnly() }),
      ),
    ),
    Match.orElse(() =>
      Effect.tryPromise(() =>
        toolkit.deploy(assembly, {
          stacks,
          deploymentMethod: {
            method: "hotswap",
            fallback: { method: "direct" },
          },
        }),
      ),
    ),
  );
}).pipe(Effect.provide(NodeServices.layer), NodeRuntime.runMain);
