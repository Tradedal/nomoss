// NodeHttpServer.layer takes the Node listener factory.
// See refs/effect/packages/platform/node/src/NodeHttpServer.ts (layer).
// @effect-diagnostics-next-line nodeBuiltinImport:off
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import { Layer, pipe } from "effect";
import { HttpRouter, HttpServerResponse } from "effect/http";

const report = "/tests/support/awsPerformance/index.html";
const files = [
  report,
  "/tests/support/awsPerformance/results.json",
  "/.nomoss/aws-client-bundle-sizes.json",
  "/.nomoss/aws-client-live-performance.json",
] as const;

const routes = Layer.mergeAll(
  HttpRouter.add("GET", "/", HttpServerResponse.redirect(report)),
  ...files.map((path) =>
    HttpRouter.add(
      "GET",
      path,
      HttpServerResponse.file(
        fileURLToPath(new URL(`../..${path}`, import.meta.url)),
        {
          headers: { "cache-control": "no-store" },
        },
      ),
    ),
  ),
);

pipe(
  HttpRouter.serve(routes),
  Layer.provide(
    NodeHttpServer.layer(createServer, { host: "127.0.0.1", port: 3005 }),
  ),
  Layer.launch,
  NodeRuntime.runMain,
);
