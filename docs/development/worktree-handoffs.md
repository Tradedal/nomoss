# Hand off agent worktrees

## Prepare a handoff

1. Use a user-approved worktree and a separate branch for each deliverable. Start from local `dev` or the target branch the user names. If your work depends on another handoff, branch from its commit and record it in the tracker so it can be merged first.
2. Commit the completed changes and required generated files. Keep unrelated or unfinished changes outside the handoff. Validate the commit with checks that exercise the changed behavior.
3. Record the worktree path, source branch and commit, target branch, completed work, check results, and open items in the tracker. Update the commit and results if the source changes.

## Report progress

Tell the user what works and what happens next. The agent receiving the handoff takes it through review, merge, and validation on the target branch. If a check fails or integration has to wait, explain what needs to happen and who will do it. Ask the user for a decision when their input is needed. Keep worktree paths, branch names, and commit IDs in the tracker. Share them when the user asks for them or needs them to act.

For example: "Private subnet routing passed the local checks. I'll merge it into `dev` and run the routing tests there." After integration: "Private subnet routing is in `dev`, and the routing tests passed after the merge."

## Integrate and validate

1. Check that the primary checkout is on the target branch. Inspect staged and unstaged changes and resolve unrelated changes with their owner before merging.
2. Verify that the source branch still points to the reviewed commit and check its diff and commits against the target. Merge each handoff in its own merge commit. Follow the [commit message specification](commit-message-spec.md) when Release Please will use the subject in the release notes.
3. Rerun the relevant checks on the merge commit, including checks for shared code changed by other handoffs. Record the merge commit and results in the tracker. Keep the handoff open if a check fails and record what needs fixing.
4. A release request includes pushing the target branch. Follow the [release procedure](../operations/releasing.md) through publication and verification. For other handoffs, push only at the user's explicit request.
