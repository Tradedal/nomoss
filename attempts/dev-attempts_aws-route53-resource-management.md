# Manage public DNS with Route 53

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

Nomoss needs to manage an existing public hosted zone while preserving its zone ID, name servers, records, and consumer access. The registrar workflow covers explicit domain acquisition, registration status, and adoption of the public zone that serves the registration. The registrar workflow uses offline fixtures only and permits no live purchases or AWS requests.

## Direction

A Route 53 policy addresses changes by saved ID and waits for AWS to confirm propagation. Adoption must verify the account and look for an existing ownership claim before writing a tag or saving ownership. A registrar name-server change is a separate operation from writing an NS record in a parent zone.

The registrar request can incur a charge and the Smithy model supplies no request token. Keep acquisition outside stack apply and preserve the submission record if the response is uncertain. Use the registrar's name servers and the AWS account to identify the public zone before the stack claims its separate hosted zone ID.

## Completed work

- [x] The [live Route 53 suite](../tests/aws/native/route53/dns.integration.test.ts) confirmed that stacks can create, update, and remove public hosted zones and simple TXT and NS records. Updates kept the zone and record IDs. Teardown removed the declared objects and preserved an unrelated record. The registry can load both policies on demand. Private zone associations, query logging, and health check resources remain separate work.
- [x] A [record set](../providers/aws/generated/resources/route53/recordset.ts) can take a hosted zone entity for `HostedZoneId`. A literal ID still works for an existing zone; name lookup requires one matching public zone. A parent delegation can use child name servers from a prior apply.
- [x] The [generated client](../tools/awsServiceResources/sources/route-53.json) accepts the delegation set path AWS returns and validates bare IDs for requests.
- [x] A stack can [adopt an existing public hosted zone](../docs/application/resource-operations.md#adopt-a-public-hosted-zone) by account and zone ID. The live test confirmed that adoption preserves the hosted zone ID, reusable delegation set, name servers, records, and external tags. The next plan was empty, and a second stack could not claim the same zone.
- [x] A stack can [adopt retained record sets](../docs/application/resource-operations.md#adopt-an-existing-record-set) for all 17 Route 53 record types. The isolated integration case preserved every stored record and an alias DNS answer, rejected a mismatch and a competing claim in the same state store, and updated one weighted variant without changing its neighbors.
- [x] Plans show a replacement when a record's type or routing identifier changes. A TTL change updates the existing record. Apply creates a new record when replacing one that Nomoss adopted. Commit `8be12f64` from `feat/route53-record-adoption` in `.nomoss/worktrees/protocols-and-resources` was merged into local `dev` as `3b95686c`. All 22 tests in the [planner](../tests/resourcePlanner.test.ts) and [stack lifecycle](../tests/resourceStackLifecycle.test.ts) suites passed on the merge, as did the project type check.
- [x] [Explicit domain acquisition](../docs/application/resource-operations.md#register-a-domain-and-adopt-its-public-hosted-zone) records the submission before sending one native request. A missing reply leaves the attempt available for recovery through AWS operation history. Existing registration details can identify a hosted zone without a purchase. The stack retains the zone and registration on teardown.

The earlier Route 53 tests adopted a known zone ID without checking the registrar. The [offline registrar cases](../tests/aws/domainRegistrations.test.ts) establish that a new zone can become visible after an initial scan and that the stack adopts its existing ID despite same-name zones on other pages. They verify that the stack refuses to claim a zone when two public zones serve the same delegation. They also verify that ownership remains exclusive after retained teardown and that submitting the same purchase after an uncertain reply results in one registration request.

The implementation is in commit `632441f7` on `feat/aws-remaining-sdk-clients` in `.nomoss/worktrees/aws-remaining-sdk-clients`. Scoped Biome and Effect type checks passed. `vitest run --pool forks tests/aws/domainRegistrations.test.ts tests/aws/adoption.test.ts` passed all nine cases using offline fixtures. The receiving agent owns review and validation before any integration into local `dev`.

## Tasks

### Manage reusable delegation sets

- [ ] Give reusable delegation sets their own lifecycle for stacks that need to manage the set itself. Require AWS to confirm that no hosted zone still uses a set before it can be removed.

### Delegate a child zone in one apply

A parent NS record needs the parent zone ID and all name servers assigned to the child. The parent ID already resolves from a hosted zone entity.

- [ ] Let the generated record declaration take the child's complete `NameServers` list as `ResourceRecords`. The [metadata importer](../tools/awsResources/awsResourceMetadata.ts#L242) treats an array relationship as a reference for one member, so the manifest trial produced a nested list that request validation rejects. Obtain approval before extending the generator. A single apply should create the zones and publish the returned child name servers in the parent.

### Deferred recovery after interruption

Route 53 can accept a write before the stack saves its reply. The next run needs evidence of the accepted change and its ownership.

- [ ] Keep ownership available when a reply is lost or adoption stops before state is saved. A record can appear in a list before propagation, and matching values alone cannot establish ownership. Repeating a hosted zone create with the same caller reference does not recover the change ID required by `GetChange`. Use provider evidence to resume the same operation or stop safely with ownership intact.

## References

- The checked-in Route 53 Smithy model documents `CreateHostedZone`, `ChangeResourceRecordSets`, and `GetChange`. Look for it in the worktree's `refs/` first, then in the primary checkout's `refs/`.
- The [resource management guide](../docs/development/effect-native-development.md#develop-resource-management) covers implementation. The [AWS testing procedure](../docs/development/testing.md#test-aws-workflows) covers verification in an isolated account.
