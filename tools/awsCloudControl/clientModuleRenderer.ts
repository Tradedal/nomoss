import { Array as Arr, Context, Effect, Option, String as Str } from "effect";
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
    make: Effect.sync(() => {
      const renderFile = ({
        name,
        imports,
        schemas,
        declarations,
      }: TypeScriptFileDefinition) => {
        const schemaSource = Option.map(
          Option.fromUndefinedOr(schemas),
          (module) => Str.trimEnd(module.print()),
        );

        const sections = Arr.flatten([
          [Arr.join(Arr.map(imports, print), "\n")],
          Option.toArray(schemaSource),
          Arr.map(declarations, print),
        ]);

        const source = `${Arr.join(
          Arr.filter(sections, (section) => section !== ""),
          "\n\n",
        )}\n`;

        return { name, source };
      };

      /**
       * The renderClientModule method gives the publisher the entry source
       * and the named companion files it imports. Effect registers the
       * schemas before the operation declarations that evaluate them.
       *
       * @see Effect Codegen (Module.print)
       */
      const renderClientModule = (definition: ClientModuleDefinition) => ({
        source: renderFile(definition.entry).source,
        dependencies: Arr.map(definition.dependencies, renderFile),
      });

      return { renderClientModule };
    }),
  },
) {}
