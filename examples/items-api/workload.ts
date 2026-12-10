import { fileURLToPath } from "node:url";
import { build } from "esbuild";

export const workload = {
  region: "us-east-1",
  vpcCidr: "10.84.0.0/16",
  subnetCidr: "10.84.0.0/24",
  retention: 7,
  runtime: "nodejs24.x",
  memoryMiB: 256,
  timeoutSeconds: 10,
  handler: "index.handler",
  stage: "$default",
  rolePolicy: "service-role/AWSLambdaVPCAccessExecutionRole",
} as const;

export const routes = [
  { id: "ListItems", method: "GET", path: "/items", action: "dynamodb:Scan" },
  {
    id: "CreateItem",
    method: "POST",
    path: "/items",
    action: "dynamodb:PutItem",
  },
  {
    id: "GetItem",
    method: "GET",
    path: "/items/{id}",
    action: "dynamodb:GetItem",
  },
  {
    id: "UpdateItem",
    method: "PATCH",
    path: "/items/{id}",
    action: "dynamodb:UpdateItem",
  },
  {
    id: "DeleteItem",
    method: "DELETE",
    path: "/items/{id}",
    action: "dynamodb:DeleteItem",
  },
] as const;

export async function bundleHandler() {
  const bundle = await build({
    entryPoints: [fileURLToPath(new URL("./handler.ts", import.meta.url))],
    bundle: true,
    platform: "node",
    format: "cjs",
    target: "node24",
    minify: true,
    write: false,
  });

  return bundle.outputFiles[0].text;
}
