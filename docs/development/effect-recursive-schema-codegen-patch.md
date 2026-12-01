# Effect patch for recursive schema generation

The Yarn resolution in [.projenrc.ts](../../.projenrc.ts) applies the [Effect 4.1.7 patch](../../.yarn/patches/effect-recursive-schema-codegen.patch). In that release, `Codegen.Module.addSchemas` annotates a suspended codec as `Codec<Decoded>`, which also sets its encoded type to `Decoded`. AppSync can send `null` for an optional field that the decoded object omits. The patch emits `Codec<Decoded, unknown>` so the generated TypeScript accepts that codec. [Effect issue #11245](https://github.com/Effect-TS/effect/issues/11245) contains a minimal reproduction.

When Effect ships the fix, update `effectVersion` in `.projenrc.ts`, remove the resolution and its comment, and delete the patch file. Run `yarn projen` to regenerate the package manifest and `yarn install` to update the lockfile. Verify that generation and type checking succeed for AppSync `GetDataSourceIntrospection` with the unpatched dependency:

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/appsync.json --operation GetDataSourceIntrospection
```

Delete this document once the command succeeds.
