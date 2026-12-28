# Develop the CMS

The [public module](../src/index.ts) exports the models, reference schemas, service and errors that applications use. [ContentManagement](../src/contentManagement.ts) keeps model decoders for a single build. [ContentGraphStore](../src/contentGraphStore.ts) records declarations and ordered links. Use the same graph for indexing and validation. Register documents in sequence because graph updates read the current index before they write it.

## Check a local change

Use Node.js 24 or later and Yarn 4.17.1 from the repository root. The workspace resolves the public import to TypeScript source.

```sh
yarn install --immutable
yarn node --import tsx packages/cms/examples/article.mts
yarn node --import tsx packages/cms/examples/trails.mts
yarn exec biome check packages/cms/src packages/cms/examples tools/package-workspaces.ts
yarn typecheck:tsgo
```

The article prints its title. The trail example prints the target reference for `ridge`. The [usage guide](usage.md) shows how to check the diagnostic for a missing target.

## Check the archive

The [workspace configuration](../../../tools/package-workspaces.ts) defines the public exports and dependencies. The [Projen project](../../../.projenrc.ts) reads the release manifests and generates the workspace files. Run `yarn projen` from the repository root after you edit those definitions. Follow the [release procedure](../../../docs/operations/releasing.md) for version changes.

After a public API or packaging change, run `yarn workspace @nomoss/cms pack --out "$PWD/.nomoss/review-tmp/cms.tgz"` from the repository root. Create `.nomoss/review-tmp` first if needed. Inspect the archive with `tar -tzf .nomoss/review-tmp/cms.tgz`. Check that both export paths in the package manifest exist and that the archive contains the examples, usage guide, README and license.

Install the archive in a clean consumer under `.nomoss/review-tmp`. Use the Effect peer version from the package manifest and the workspace TypeScript compiler. Check that both examples compile against the installed declarations and run with the installed JavaScript. Compare their output with the workspace examples. Remove the temporary consumer and archive after the check.
