# Branch and worktree handoffs

Each change starts on a named branch. The user can review several branches together on local `dev` in the primary checkout. Changes to `dev` on GitHub require an implementation pull request (PR).

## Review work on local dev

When the user asks to see completed work on the primary checkout's `dev` branch, use local Git history. Skip the fetch and PR steps. Leave all remotes untouched.

Run `git worktree list` to identify the primary checkout and each source branch. Check `git status -sb` in each checkout. Keep unfinished edits in their source worktrees. If the primary checkout has edits that a branch switch or merge would disturb, stop and report the affected files.

In the primary checkout, run `git log --oneline dev..<commit>` for each proposed tip. [Review the commits](commit-message-spec.md#review-commits-before-integration) from all source worktrees together. Check whether separate branches contain parts of the same fix or duplicate a prerequisite. Resolve overlaps on the source branches before you advance `dev`.

Name the source commits and local target. Run `git switch dev`. Use `git merge --ff-only <commit>` when the reviewed commits extend local `dev` in a straight line. For branches that diverge, use `git cherry-pick` to apply the reviewed commits in dependency order. Check status before and after each change to local history.

Run the [relevant checks](testing.md#final-validation) on the combined result. Leave the primary checkout on `dev` and give the user the starting commit, final commit and test results. Keep each source branch available for feedback. If the user later requests a PR, submit the relevant source branch.

## Create a branch

From the repository root, check which branch owns any local work. For local work, use the agreed base commit already in the checkout. The example below assumes the user authorized remote access and uses `dev` as the base for a change to the recovery guide.

```sh
git status -sb
git fetch origin dev
git switch --no-track -c docs/stack-recovery origin/dev
git status -sb
```

Confirm that the second status shows the new branch and that existing edits retain their staged or unstaged state. If the branch switch would overwrite work, stop and resolve ownership with the user. Use a separate worktree only with explicit approval. The branch identifies the work in either checkout.

If a change depends on an open PR, branch from its reviewed commit and target that PR's branch for the initial review. Link the two PRs. Before you merge into `dev`, check that reviewers have seen the complete change and that the current diff contains only the intended work.

## Implementation pull request

Before you share the branch, review the [code](review-code.md) or [documentation](review-docs.md) and run the [checks for the change](testing.md#final-validation). Inspect the staged diff for unrelated edits, private repository links and credentials. [Review each commit and the combined change](commit-message-spec.md#review-commits-before-integration) before you push.

When the user asks for a PR, compare the committed work with the target. For the recovery guide, the comparison should contain just the instructions and examples needed to recover the stack.

```sh
git log --oneline origin/dev..HEAD
git diff --stat origin/dev...HEAD
git diff --check origin/dev...HEAD
```

Confirm the source branch with `git branch --show-current` before you push. Run the following commands on the example branch. In the PR description, explain the problem, what readers can do after the change and how you verified it.

```sh
git push -u origin docs/stack-recovery
gh pr create --base dev --head docs/stack-recovery --title "chore(docs): explain how to resume a failed stack update"
```

Check the PR's source, target and changed files on GitHub. When the request is to open a PR, send the user its link and leave it open. A request for a preview also requires this review before the work enters `dev`.

## Integration and validation

Reviewers check the proposed diff and validation results for the latest commit. Push corrections to the source branch and repeat affected checks. If the target changes, review the combined result before you merge.

Once review is complete, the checks pass and the user has authorized integration, name the source and target and merge the PR through GitHub. Fetch the target and verify the merge result there. If validation fails after the merge, submit a correction through a new PR. The [release procedure](../operations/releasing.md) starts with the reviewed changes on `dev`.

<a id="report-progress"></a>

## Progress reports

When a change is ready for review, give the user the source branch. Link the PR if one is open. Explain what the checks established about the requested behavior. If a check fails, describe what the failure prevents and who can resolve it.

For an active tracker, record the source branch, reviewed commit, target, PR and validation results beside the relevant task. Include the worktree path if another agent needs that checkout. After integration, record the merge commit and any remaining checks. Leave closed trackers unchanged.
