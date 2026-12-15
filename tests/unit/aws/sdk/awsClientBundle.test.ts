import { fileURLToPath } from "node:url";
import { Match } from "effect";
import { build } from "esbuild";
import { expect, it } from "vitest";
import { readObjectMetadata } from "../../../support/awsBrowserClient.js";

it("ships a signed S3 metadata reader without the multipart upload request schema", async () => {
  const {
    outputFiles: [bundle],
  } = await build({
    entryPoints: [
      fileURLToPath(
        new URL("../../../support/awsBrowserClient.ts", import.meta.url),
      ),
    ],
    bundle: true,
    platform: "browser",
    format: "esm",
    minify: true,
    write: false,
  });

  expect(bundle.text).not.toContain("AbortMultipartUploadRequest");
  const fetch: typeof globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const allowed =
      request.method === "HEAD" &&
      new URL(request.url).pathname.endsWith("/report.pdf") &&
      request.headers
        .get("authorization")
        ?.includes("Credential=browser-session/") &&
      request.headers.get("x-amz-security-token") === "fixture-session-token";

    return Match.value(allowed).pipe(
      Match.when(
        true,
        () =>
          new Response(null, {
            headers: {
              "content-length": "2048",
              "content-type": "application/pdf",
            },
          }),
      ),
      Match.orElse(() => new Response(null, { status: 403 })),
    );
  };

  await expect(readObjectMetadata(fetch)).resolves.toMatchObject({
    ContentLength: 2048,
    ContentType: "application/pdf",
  });
});
