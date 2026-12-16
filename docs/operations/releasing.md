# Release Nomoss

Work accumulates on `dev`. The releasing agent gathers completed work, cleans it up and verifies publication.

**Preview:** A request to publish authorizes the full preview, including the push to `dev`. If the agent proposes a preview, explain what users could try and ask once whether to publish.

**Stable:** Prepare the completed work for review. Get the user's approval of the scope, package versions and changelog before pushing to `main`.

## Required cleanup for both channels

1. Run `git worktree list` and inspect `git status -sb` in each active checkout. Review staged, unstaged and untracked files and reconcile completed [agent handoffs](../development/worktree-handoffs.md) with local `dev`. A release request includes staging and committing all completed changes in scope. Preserve unrelated edits, unfinished drafts and explicit holds.
2. Include approved documentation, examples and media without asking the user to name files. Approval ends a review hold. For example, commit the approved demo GIF and point the README at that recording.
3. Review `git log --oneline origin/dev..dev`. Keep distinct features and fixes separate. Fold unpublished corrections, reversals and repeated edits into the change they belong to. Preserve published history and write [commit messages](../development/commit-message-spec.md) that describe the result for users.
4. Apply the [code](../development/review-code.md), [testing](../development/testing.md) and [documentation](../development/review-docs.md) standards to the combined diff. Remove obsolete code and redundant tests. Update coverage tables and check public content for private details. Leave historical records in `attempts/` unchanged.
5. [Validate the consolidated revision](../development/testing.md#check-the-completed-change) against the intended deliverables. Fix omissions and failed checks before proceeding. Report any blocker that remains.

## Dev releases

Push with `git push origin dev:dev`. Review the Release Please PR against the changes since each package's last preview. Only affected packages should advance. Each version must end in `-dev` or `-dev.N` and exceed that package's npm `latest`. If stable has caught up, use a `Release-As:` footer on the relevant package's commit to start the next patch preview.

Merge the verified PR. GitHub automatically creates the preview and stages its packages. If only docs or media changed and no release PR opens, verify the public files and report the push.

## Stable releases

1. Compare each package with its last stable release, including changes from every preview and work that skipped preview. Present one proposal with the scope, exclusions, cleanup results, current and proposed versions, and the exact consolidated changelog.
2. Incorporate feedback and obtain approval once. Reopen review only if the scope, versions or changelog change.
3. Promote the approved changes to `main`, preserving its stable version manifest. Push and run `gh workflow run release.yml --ref main -f stable_release=true`. Check the Release Please PR against the proposal, merge it and run the same command again.

## Verify and report

The agent checks the GitHub releases, archive contents and staged package versions. If staging fails, fix the cause and run `gh run rerun <run-id> --failed` to reuse the verified archives.

Report **staged** while the user approves packages in npm's **Staged Packages**, dependencies first. After approval, the agent verifies `npm view <package> dist-tags` and installs the exact version. Use `dev` for previews and `latest` for stable releases.

Report the branch, commit, published packages and versions, and anything pending. Verify public README links against the approved assets before reporting them live.
