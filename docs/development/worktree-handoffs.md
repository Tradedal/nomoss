# Branch and worktree handoffs

Every change starts on a named branch. Submit changes to code, documentation and examples through an implementation pull request (PR) so reviewers can inspect the complete diff before it reaches `dev`.

## Create a branch

From the repository root, check which branch owns any local work and fetch the current integration branch. The example uses `dev` and a branch named for a change to the recovery guide. Substitute the target the user names if it differs.

```sh
git status -sb
git fetch origin dev
git switch --no-track -c docs/stack-recovery origin/dev
git status -sb
```

Confirm that the second status shows the new branch and that existing edits retain their staged or unstaged state. If the branch switch would overwrite work, stop and resolve ownership with the user. Use a separate worktree only with explicit approval. The branch identifies the work in either checkout.

If a change depends on an open PR, branch from its reviewed commit and target that PR's branch for the initial review. Link the two PRs. Before you merge into `dev`, check that reviewers have seen the complete change and that the current diff contains only the intended work.

## Implementation pull request

Before you share the branch, review the [code](review-code.md) or [documentation](review-docs.md) and run the [checks for the change](testing.md#final-validation). Inspect the staged diff for unrelated edits, private repository links and credentials. Commit only the files in scope with a [message that describes the result](commit-message-spec.md).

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
