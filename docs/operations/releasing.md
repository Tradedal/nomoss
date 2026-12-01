# Release Nomoss

The `release` workflow accumulates conventional commits on `main` into a release PR. Use a `fix:` subject for a patch release and `feat:` for a minor release. A `feat!:` subject or a `BREAKING CHANGE:` footer produces a major release.

After a release PR merges, the workflow sets `@nomoss/aws` to the Nomoss release version, checks the project, and packs both packages. Yarn compiles the SDK in its [`prepack` hook](https://yarnpkg.com/advanced/lifecycle-scripts#prepack-and-postpack) and writes its version range into the Nomoss archive. The workflow installs the SDK archive in a standalone app and checks that Node can load the clients and TypeScript can resolve their declarations before submitting both archives for npm review.

In the npm settings for `@nomoss/aws` and `nomoss`, grant `Tradedal/nomoss` permission to run `npm stage publish` from `release.yml`. The workflow authenticates to npm through GitHub Actions OpenID Connect.

Approve `@nomoss/aws` first in npm's **Staged Packages** tab. Once that SDK version is available, approve `nomoss` so users can install it with its SDK dependency.
