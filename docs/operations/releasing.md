# Release Nomoss

Work accumulates on `dev`. A preview lets users try the changes so far. A stable release delivers the completed work, including changes shipped in earlier previews.

**Preview:** When the user says "publish preview", carry it through GitHub publication and npm verification. If the agent sees a useful reason for a preview, explain what users could try and ask once whether to publish. Either approval covers the entire preview.

**Stable:** When the work is complete, gather all changes since each package's last stable release into one changelog for review. Include work that never appeared in a preview. Agree on scope, versions and release notes with the user before publishing.

## Required cleanup for both channels

The releasing agent must complete these steps before pushing a preview or presenting a stable release for approval. Fix outstanding findings and rerun the affected checks. If a required check fails or approved work is missing, stop publication and report the blocker.

1. The releasing agent identifies and gathers all completed work. Review `git status -sb`, staged and unstaged changes, untracked files and agent handoffs. Include code, tests, documentation, examples and media without asking the user to list files. Preserve unrelated edits and anything explicitly held back.
2. Approval clears a review hold. For example, once the user accepts a staged demo GIF, commit that recording, update the README link and verify the published file. The user has already decided to include it.
3. Apply the [code review checklist](../development/review-code.md) to the combined diff. Remove obsolete code, duplicate tests and assertions that only repeat fixture inputs. Follow the [testing guide](../development/testing.md) for test placement, labels and evidence.
4. Apply the [documentation checklist](../development/review-docs.md) to the public docs, examples and release notes. Update affected coverage tables and remove private project details. Leave historical records in `attempts/` unchanged.
5. Review `git log --oneline origin/dev..dev`. Squash unpublished fixups, reversals and repeated edits into one commit per coherent change. Write [commit messages](../development/commit-message-spec.md) that explain the behavior users gain. Keep published history intact.
6. [Check the completed change](../development/testing.md#check-the-completed-change) on the consolidated revision. Confirm that it contains every approved deliverable. Report what changed, what passed and any exclusions.

## Dev releases

Push the consolidated work with `git push origin dev:dev`. Review the Release Please PR against the changes since each package's previous preview. Check that only affected packages advance, then merge the PR and follow the GitHub run through npm staging.

Each preview must end in `-dev` or `-dev.N` and exceed that package's npm `latest`. If stable has caught up, set the next patch preview with a `Release-As:` footer on the relevant package's commit.

## Stable releases

1. Compare the cleaned candidate with each package's last stable release. Show the user one proposal with the scope, exclusions, cleanup results, each affected package's current and proposed version, and the exact changelog readers will see.
2. Resolve the user's feedback and get approval for the final proposal. That approval covers publication and verification. Reopen the review only if the scope, versions or release notes change.
3. Promote the approved changes to `main`, keeping its stable version manifest. Push and run `gh workflow run release.yml --ref main -f stable_release=true`. Match the Release Please PR to the approved versions and changelog, merge it, then run the same command again.

## Verify and report

Match staged package names and versions to the GitHub releases. Check archives and notes for private data. In npm's **Staged Packages**, approve dependencies before their consumers. After approval, verify `npm view <package> dist-tags` and install the released version.

Report the branch and commit, the packages published under `dev` or `latest`, and anything still pending. Say **staged** while npm approval is pending. For docs or media, open the public README link and verify the file itself. A docs-only push can finish without a package release.

If staging fails, correct the cause and run `gh run rerun <run-id> --failed` to reuse the verified archives. Preserve existing tags and published versions.
