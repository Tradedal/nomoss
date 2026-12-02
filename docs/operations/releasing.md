# Release Nomoss

The `release` workflow accumulates conventional commits on `main` into a release PR. Use a `fix:` subject for a patch release and `feat:` for a minor release. A `feat!:` subject or a `BREAKING CHANGE:` footer produces a major release.

After a release PR merges, the workflow sets `@nomoss/aws` to the Nomoss release version, checks the project, and packs both packages. Yarn compiles the SDK in its [`prepack` hook](https://yarnpkg.com/advanced/lifecycle-scripts#prepack-and-postpack) and writes its version range into the Nomoss archive. The workflow installs the SDK archive in a standalone app and checks that Node can load the clients and TypeScript can resolve their declarations before submitting both archives for npm review.

In the npm settings for `@nomoss/aws` and `nomoss`, grant `Tradedal/nomoss` permission to run `npm stage publish` from `release.yml`. The workflow authenticates to npm through GitHub Actions OpenID Connect.

Approve `@nomoss/aws` first in npm's **Staged Packages** tab. Once that SDK version is available, approve `nomoss` so users can install it with its SDK dependency.

## Dev releases

Integrate and validate feature branches on local `dev` using [Worktree handoffs](../development/worktree-handoffs.md). When the user explicitly requests a dev release, push `dev`. Release Please opens a prerelease PR against that branch. Before merging it, check that the proposed version ends in `-dev` or `-dev.N` and is newer than npm's current `latest`.

The same `release.yml` workflow builds both packages and publishes them under npm's `dev` tag. Grant that workflow `npm publish` permission in the trusted publisher settings for both packages. Install a preview with `npm install nomoss@dev` or `npm install @nomoss/aws@dev`.
