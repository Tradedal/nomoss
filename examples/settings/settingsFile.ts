import { Effect, Layer, Schema } from "effect";
import { annotateResourceSchema, ResourceGraphBuilder } from "nomoss/core";
import { providerResourceCommandPolicyLayerLive } from "nomoss/providers/commands";
import { jsonFileResourcePolicyRegistration } from "nomoss/providers/file";

const documentSchema = Schema.Struct({ greeting: Schema.NonEmptyString });
const propsSchema = annotateResourceSchema(
  Schema.Struct({
    ...documentSchema.fields,
    outputPath: Schema.NonEmptyString,
  }),
  {
    provider: "file",
    service: "json",
    resource: "settings",
    operation: "create",
    stateSecretOutputKeys: [],
  },
);
const outputsSchema = Schema.Struct({ path: Schema.NonEmptyString });

export const settingsProvider = providerResourceCommandPolicyLayerLive.pipe(
  Layer.provideMerge(
    jsonFileResourcePolicyRegistration({
      propsSchema,
      documentSchema,
      outputsSchema,
      file: { pathProperty: "outputPath", pathOutput: "path" },
    }),
  ),
);

/**
 * The settingsFile declaration keeps the path in saved state. Only fields in
 * the document schema appear in the application's JSON file.
 *
 * @see ../../src/providers/file/jsonFile.ts (JsonFile.write)
 * @see ../../refs/effect/packages/effect/src/Schema.ts (Struct)
 */
export const settingsFile = Effect.fn("settingsFile")(function* (
  props: typeof propsSchema.Type,
) {
  const graph = yield* ResourceGraphBuilder;
  const file = yield* graph.resource({ logicalId: "Settings" });

  yield* file.register({ propsSchema, outputsSchema, props });
});
