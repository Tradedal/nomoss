import { Array as Arr, Context, Effect, Option, Path } from "effect";
import { Project } from "ts-morph";
import { addSchemaModuleImports } from "../codegen/schemaModuleImports.js";
import { print } from "../codegen/typeScriptNodes.js";
import type {
  ClientModuleDefinition,
  TypeScriptFileDefinition,
} from "./clientModuleDefinition.js";

/**
 * The AwsClientModuleRenderer service can render a definition again with
 * the same schema names. Callers can inspect the source before submitting
 * the entry and companions for validation together.
 */
export class AwsClientModuleRenderer extends Context.Service<AwsClientModuleRenderer>()(
  "nomoss/tools/awsCloudControl/clientModuleRenderer/AwsClientModuleRenderer",
  {
    make: Effect.gen(function* () {
      const path = yield* Path.Path;
      const entryProject = new Project({
        useInMemoryFileSystem: true,
        skipLoadingLibFiles: true,
      });

      const renderFile = ({
        name,
        imports,
        declarations,
      }: TypeScriptFileDefinition) => {
        const sections = Arr.flatten([
          [Arr.join(Arr.map(imports, print), "\n")],
          Arr.map(declarations, print),
        ]);

        const source = `${Arr.join(
          Arr.filter(sections, (section) => section !== ""),
          "\n\n",
        )}\n`;

        return { name, source };
      };

      const renderClientModule = (definition: ClientModuleDefinition) => {
        const entry = renderFile(definition.entry);
        // An entry imports only the public Effect modules its generated
        // operations use. TypeScript resolves those references even when a
        // service omits a protocol feature. See
        // node_modules/ts-morph/lib/ts-morph.d.ts (SourceFile.organizeImports).
        const source = entryProject
          .createSourceFile(entry.name, entry.source, { overwrite: true })
          .organizeImports()
          .getFullText();
        const rendered = Arr.map(definition.dependencies, renderFile);
        const dependencies = Option.match(
          Option.fromUndefinedOr(definition.schemaOwners),
          {
            onNone: () => rendered,
            onSome: (owners) =>
              Arr.map(rendered, ({ name, source }) => {
                const module = entryProject.createSourceFile(name, source, {
                  overwrite: true,
                });

                addSchemaModuleImports(path, module, owners);

                return {
                  name,
                  source: module.organizeImports().getFullText(),
                };
              }),
          },
        );

        return {
          entry: { ...entry, source },
          dependencies,
          stats: definition.stats,
        };
      };

      return { renderClientModule };
    }),
  },
) {}
