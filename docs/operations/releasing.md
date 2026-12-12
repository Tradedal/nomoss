# Release Nomoss

The `release` workflow accumulates conventional commits on `main` into a release PR. Use a `fix:` subject for a patch release and `feat:` for a minor release. A `feat!:` subject or a `BREAKING CHANGE:` footer produces a major release.

After a release PR merges, the workflow gives `nomoss`, `@nomoss/aws`, `@nomoss/stripe`, and `@nomoss/tastytrade` the same version. Yarn compiles each package in its [`prepack` hook](https://yarnpkg.com/advanced/lifecycle-scripts#prepack-and-postpack). The workflow installs the archives in separate projects to check that the SDKs work on their own and that AWS and Stripe work with the stack engine.

In the npm settings for each package, grant `Tradedal/nomoss` permission to run `npm stage publish` from `release.yml`. The workflow authenticates to npm through GitHub Actions OpenID Connect.

Approve the staged packages in npm's **Staged Packages** tab. Publish `nomoss` before AWS and Stripe so stack users can install the matching version required by the providers.

## Dev releases

Integrate and validate feature branches on local `dev` using [Worktree handoffs](../development/worktree-handoffs.md). When the user explicitly requests a dev release, push `dev`. Release Please opens a prerelease PR against that branch. Before merging it, check that the proposed version ends in `-dev` or `-dev.N` and is newer than npm's current `latest`.

`release.yml` builds all four packages and stages them with the `dev` tag. In npm's **Staged Packages** tab, verify the preview version and tag before approving each package. Approve `nomoss` before AWS and Stripe so stack users can install the matching version required by the providers. After approval, install a preview with `npm install nomoss@dev`, or add a provider such as `npm install @nomoss/aws@dev`.

## First release of a package

npm requires the package to exist before a maintainer can [configure a trusted publisher](https://docs.npmjs.com/cli/commands/npm-trust/). A maintainer can [stage the first public preview](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/) from a verified archive with `npm stage publish <archive> --access public --tag dev`. Configure `release.yml` as the trusted publisher after npm creates the package. Later previews use the workflow.
