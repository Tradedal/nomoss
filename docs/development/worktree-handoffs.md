# Branch and worktree handoffs

Each change starts on a named branch. The user can review several branches together on local `dev` in the primary checkout. Changes to `dev` on GitHub require an implementation pull request (PR).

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

## Complete the work in its worktree

Give each branch a scope the user can review and accept as a whole. For example, develop the Clear Street SDK and AWS client improvements on separate branches. Group AWS resource coverage on one branch or split it by workflows that can ship independently.

Check for changes to local `dev` regularly, especially after another branch merges and before final review. Run `git log --oneline HEAD..dev` in the source worktree. If the command prints nothing, the branch already includes `dev` and needs no update.

When `dev` advances, bring its changes into the source worktree promptly. Rebase unpublished work onto `dev` or merge `dev` into the source branch to preserve shared commits. Check status before and after changing history. Resolve conflicts in the source worktree and repeat the checks affected by the integration.

Finish the implementation, tests, documentation and review corrections in that worktree. [Organize the commits by result](commit-message-spec.md#decide-what-belongs-together) and [fold related corrections into the same commit](commit-message-spec.md#avoid-commit-churn) before handing off the branch.

## Review work on local dev

Integrate one completed branch at a time. Each branch must start at the current tip of local `dev`. The first-parent history shows one entry per completed scope. Leave all remotes untouched.

Run `git worktree list` and check `git status -sb` in each checkout. If a branch switch or merge would disturb local edits, stop and report the affected files. In the primary checkout, record the starting commit with `git rev-parse dev`.

Compare the proposed branches with `git log --oneline dev..<branch>` and choose the order their dependencies require. Resolve duplicate or unrelated changes on the source branches. Run `git switch dev` in the primary checkout.

Repeat these steps for each branch in order:

1. In the source worktree, run `git log --reverse --oneline --parents dev..HEAD`. If the log is empty, the work is already on `dev`. Otherwise, the first feature commit must have the current tip of `dev` as its only parent. If the branch starts at an older commit, run `git rebase dev` on the unpublished branch and check the parent again. Stop before you rewrite shared history without approval.
2. [Review each commit and the combined diff](commit-message-spec.md#review-commits-before-integration) against the current `dev`. Repeat checks affected by the update. Record the reviewed tip with `git rev-parse HEAD` and count the commits with `git rev-list --count dev..HEAD`.
3. Name the source branch, reviewed tip and local target. In the primary checkout, check `git status -sb` and confirm that `dev` still points to the parent you checked. If it moved, return to step 1.
4. For one commit, run `git merge --ff-only <reviewed-tip>`. For several commits, write a [merge subject and body](commit-message-spec.md#write-the-merge-message) and run `git merge --no-ff -m "<subject>" -m "<body>" <reviewed-tip>`. Never cherry-pick individual commits onto `dev`.
5. Check `git status -sb` and run `git log --graph --oneline --decorate <starting-commit>^..dev`. Each branch must rejoin `dev` before the next one starts. Read `git log --first-parent --format=full <starting-commit>..dev` to verify that each completed scope appears once with a descriptive subject and body.

For example, merge the AWS resource branch to keep its individual workflows together. Rebase the single adaptive retry commit onto that merge and fast-forward `dev` to it. Rebase the Clear Street SDK commit onto the retry commit and fast-forward again.

Run the [relevant checks](testing.md#final-validation) on the combined result. Leave the primary checkout on `dev` and give the user the starting commit, final commit and test results. Keep each source branch available for feedback and any later PR.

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
