# Commit messages

A maintainer who reads the history should be able to tell which change introduced a behavior and why the application needed it. Describe what a user or caller can now do. If the change fixes a failure, explain what triggered it and what happens in the same situation after the fix. Write continuous paragraphs in active voice and keep the explanation within the scope of the commit.

Write conventional commit subjects as release notes, including merge commits that Release Please includes. Name what users can do after the change or the problem it fixes. For example, use `feat(tastytrade): publish typed brokerage API clients`. Keep branch names and integration details in the handoff tracker.

Explain an implementation choice when it affects what a caller can rely on. For example, if two Effect services must share a state store, describe how the application supplies the same instance and what would fail with separate stores. Identify any schema that changes which values callers can supply. For a migration, name the previous API and its replacement.

Routine validation logs, file inventories, and accounts of the work do not belong in the message.
