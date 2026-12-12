# Release Nomoss

The release workflow validates the packages before Release Please creates a release or tag. It runs the project checks, packs all nine workspaces, scans the archives for private data and installs them in separate SDK and stack applications. Successful validation saves the archives with checksums as a workflow artifact. Publication uses those same files.

## Stable releases are paused

Pushes to `main` do not run the release workflow. Manual runs on `main` also leave release creation and npm staging disabled unless the operator explicitly selects `stable_release`. Keep that input false while stable releases are paused.

For an explicitly approved stable release, dispatch the workflow on `main` with `stable_release=true`. The first run validates the current package archives and lets Release Please open a release PR. Review the PR's version and changelog before merging. After the merge, dispatch the workflow again with the same explicit approval. It validates the release archives before creating the GitHub release and tag, then stages those verified archives with npm.

```sh
gh workflow run release.yml --ref main -f stable_release=true
```

The workflow gives the engine and each [workspace package](../application/provider-packages.md) the same version. npm trusted publishing for each package must permit `Tradedal/nomoss` to stage packages from `release.yml`.

In npm's **Staged Packages** tab, verify that all nine archives are present at the release version before approving any package. Check the archive contents and release notes for private project details. Approve `nomoss` and `@nomoss/aws-sdk-core` first, then the three SDKs. Approve `@nomoss/aws-credentials` and `@nomoss/aws-http-node` before the AWS provider. Approve the stack providers after their SDKs and other dependencies are available. Verify that each package's `latest` tag points to the approved version.

## Retry failed npm staging

Staging runs in its own job after the archive checks and GitHub release creation. If npm authentication or staging fails, correct the npm account or trusted-publisher settings, then rerun the failed job from the original workflow run:

```sh
gh run rerun <run-id> --failed
```

The job downloads the original verified archives and checks their checksums before staging. Keep the existing release tag, version manifest, and changelog entry for a transient staging failure. A staging retry uses the same package version. The artifact is retained for 90 days; recover its verified files before that period ends if staging remains blocked.

## Recover a release that failed archive validation

A GitHub release created before archive validation does not establish that npm received usable packages. Confirm the exact release tags and the registry and staged state for every package before removing failed release records. Preserve package versions that have already been published.

For an approved recovery of an unpublished version, keep the product changes and packaging correction. Remove only the failed GitHub releases and tags named in the recovery request. Restore the package version, Release Please manifest, and changelog to the previous valid release through a reviewed PR. Use Projen to regenerate its managed files. The next approved workflow run regenerates the release PR, and the merged candidate must pass archive verification before its tag is recreated.

## Dev releases

Push `dev` only when a dev release is requested. After archive validation, Release Please opens a prerelease PR against that branch. Check that its proposed version ends in `-dev` or `-dev.N` and is newer than the current npm `latest` version before merging.

The merge triggers validation of the new archives, release creation, and staging under npm's `dev` tag. Follow the same archive review and approval order for the preview. After approval, install a stack preview with `npm install nomoss@dev @nomoss/aws-provider@dev`. For direct AWS API calls, install `@nomoss/aws-sdk@dev`.
