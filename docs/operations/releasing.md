# Nomoss releases

A preview lets users try the packages built from changes reviewed on `dev`. A stable release promotes an approved set of changes to `main`. Both use the [release workflow](../../.github/workflows/release.yml). The implementation pull request is where reviewers check the changes themselves. Release Please opens a separate pull request for versions and changelogs.

For a preview, confirm what users will be able to try and obtain publication approval if the user has not already requested it. Follow the [branch review procedure](../development/worktree-handoffs.md) for each implementation. Before you merge, name the source and target branches and confirm that review, checks and merge authorization are complete.

For a stable release, obtain approval for the scope, package versions and changelog before you promote the changes to `main`.

## Release preparation

1. Run `git worktree list` and check `git status -sb` in each active checkout. Compare the [handoffs](../development/worktree-handoffs.md) with the changes already merged into `dev`. Submit outstanding work on its own branch for review. Preserve unrelated edits, unfinished drafts and explicit holds.
2. Include approved documentation, examples and media in the release scope. [Verify the images](#verify-readme-images) that readers will see on GitHub and npm.
3. Review the commits in each implementation PR before you merge. Keep distinct features and fixes separate. Combine unpublished corrections with the change they belong to. Preserve published history and write [commit messages](../development/commit-message-spec.md) that describe the result for users.
4. Apply the [code](../development/review-code.md), [testing](../development/testing.md) and [documentation](../development/review-docs.md) standards to the combined diff. Remove obsolete code and redundant tests. Update coverage tables and check public content for private details. Leave historical records in `attempts/` unchanged.
5. [Validate the consolidated revision](../development/testing.md#final-validation) against the intended deliverables. Fix omissions and failed checks before you proceed. Report any blocker that remains.

### Verify README images

From the repository root, compare each changed image at the exact URL in the README with the approved local file. For example, to check the project logo:

```sh
curl -fsSL https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png | cmp - media/nomoss-logo.png
```

If the files match, `cmp` exits with status 0 and prints nothing. If they differ, check the [revision and path](../development/spec-writing.md#images-on-github-and-npm) in the URL. Inspect the rendered README to confirm that each image loads and the diagram labels remain legible at the displayed width.

## Dev releases

When an implementation PR merges into `dev`, the release workflow runs automatically. Review the Release Please PR against the changes since each package's last preview. Only affected packages should advance. For every changed package, the build checks its previous preview in the target branch and its stable version in the `main` manifest. If stable has caught up, the next preview starts the next patch with `-dev`. Otherwise the preview advances its prerelease number. For example, when Nomoss is stable at `0.0.18` and the AWS provider at `0.0.17`, their next previews are respectively `0.0.19-dev` and `0.0.18-dev`.

Release Please applies a [`Release-As:` footer](https://github.com/googleapis/release-please#how-do-i-change-the-version-number) to every affected package in that commit. Never place this footer on a commit that changes multiple packages. Keep the implementation together and resolve version differences for each package during release PR preparation. Use the [component-specific release command](https://github.com/googleapis/release-please/blob/main/docs/cli.md#with-a-manifest-config) if a package needs an explicit version override. The release PR must pass its package version check before merging. The staging job also verifies each proposed preview against npm's published stable version.

Once reviewers approve the change, checks pass and the user authorizes the merge, merge the Release Please PR into `dev`. GitHub automatically creates the preview and stages its packages. If only docs or media changed and no release PR opens, verify the public files and report the push.

## Stable releases

1. Compare each package with its last stable release, including changes from every preview and work that skipped preview. Present one proposal with the scope, exclusions, cleanup results, current and proposed versions, and the exact consolidated changelog.
2. Incorporate feedback and obtain approval once. Reopen review only if the scope, versions or changelog change.
3. Open a promotion PR against `main` and preserve its stable version manifest. After reviewers approve the change, checks pass and the authorized merge completes, run `gh workflow run release.yml --ref main -f stable_release=true`. Compare the Release Please PR with the approved proposal. Once that PR has passed review and checks and its merge is authorized, merge it into `main` and run the same command again.

## Release verification

Compare the GitHub release, archive contents and staged package versions with the approved versions and changelog. If staging fails, fix the cause and run `gh run rerun <run-id> --failed` to reuse the verified archives.

Report **staged** while the user approves packages in npm's **Staged Packages**, dependencies first. After approval, run `npm view <package> dist-tags` and install the exact version. Use `dev` for previews and `latest` for stable releases.

Report the branch, commit, published packages and versions, and anything pending. Verify public README links against the approved assets before you report them live.
