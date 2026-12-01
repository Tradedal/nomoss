import { Effect, type FileSystem, type Path } from "effect";

/**
 * The makeGenerationWorkspace function gives each generation phase a private
 * directory under the checkout's ignored .nomoss directory. Parallel phases
 * can write files with the same names. Effect's FileSystem.makeTempDirectoryScoped
 * removes each directory when its owning scope closes.
 */
export const makeGenerationWorkspace = Effect.fn("makeGenerationWorkspace")(
  function* (fs: FileSystem.FileSystem, path: Path.Path, prefix: string) {
    const directory = path.resolve(".nomoss/codegen");

    yield* fs.makeDirectory(directory, { recursive: true });

    return yield* fs.makeTempDirectoryScoped({ directory, prefix });
  },
);
