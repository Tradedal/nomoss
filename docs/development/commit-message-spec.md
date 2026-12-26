# Commit messages

## Decide what belongs together

Before you stage files, describe the result a reviewer can verify. Start with the staged diff, then read the unstaged changes, new files and earlier commits that contribute to that result. Check the callers and the tests that exercise the complete operation. Keep draft corrections and progress notes in the worktree until the result is ready.

Commit the complete change in its source worktree. Include the implementation, any compatibility fixes it requires, and the tests, documentation and tracker updates that explain or verify it. Fold corrections from review into the same unpublished commit. A separate commit for each file or package forces the reviewer to reconstruct the change.

For example, if a stack operation passes an explicit `undefined` when no update is pending, include the type correction with the change that requires that call. A separate compatibility fix makes sense when an existing caller already fails and maintainers need the fix even if they revert the new operation.

For each proposed split, identify what a maintainer could keep if they reverted the other change. Keep independent fixes separate even when they touch the same file. Put a shared prerequisite first when it has a clear purpose of its own.

## Review commits before integration

Before you hand off work or advance `dev` or `main`, read each incoming subject, body and diff against its parent with `git show <commit>`. Then review the combined diff against the target. Check that each subject describes the full change and that the commit contains the evidence a reviewer needs to assess it. Exclude local artifacts.

Stop if a subject understates the change, several commits deliver one result, or a commit combines unrelated results. On the unpublished source branch, fold follow-up edits into the commit they correct and split independent changes. Compare the revised diff with the original work, repeat the affected checks and review each commit again. Obtain explicit approval before you rewrite published history or commits already on `dev` or `main`.

## Write the message

A maintainer who reads the history should be able to tell which change introduced a behavior and why the application needed it. Describe what a user or caller can now do. If the change fixes a failure, explain what triggered it and what happens in the same situation after the fix. Write continuous paragraphs in active voice and keep the explanation within the scope of the commit.

Write conventional commit subjects as release notes, including merge commits that Release Please includes. Name what users can do after the change or the problem it fixes. For example, use `feat(tastytrade): publish typed brokerage API clients`. Keep branch names and integration details in the handoff tracker.

Explain an implementation choice when it affects what a caller can rely on. For example, if two Effect services must share a state store, describe how the application supplies the same instance and what would fail with separate stores. Identify any schema that changes which values callers can supply. For a migration, name the previous API and its replacement.

Routine validation logs, file inventories, and accounts of the work do not belong in the message.
