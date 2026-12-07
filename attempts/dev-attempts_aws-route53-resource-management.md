# Manage public DNS with Route 53

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

Nomoss needs to manage an existing public hosted zone while preserving its zone ID, name servers, records, and consumer access. Test adoption with disposable resources in an isolated AWS account.

On `dev`, an application can declare a [hosted zone](../providers/aws/generated/resources/route53/hostedzone.ts) and [record sets](../providers/aws/generated/resources/route53/recordset.ts) in a Nomoss stack. Applying either resource fails before sending a Route 53 request because the [AWS registry](../providers/aws/management/resourcePolicies.ts) has no handler for its resource type. The [generated client](../providers/aws/sdk/generated/clients/route-53/client.ts) supplies the AWS operations that those handlers will call.

## Direction

Use the existing [resource lifecycle](../docs/application/resource-operations.md) to keep a stack change pending until AWS confirms the result. Routine updates and deletes use the saved resource identity, and AWS evaluates the caller's access. During explicit adoption, check for a prior claim before writing Nomoss ownership tags.

Register the Route 53 resource types through the existing AWS registry. Before changing how registration or the lifecycle works, show which AWS requirement the existing API cannot express and what fails in the public stack workflow. Get review of that gap before changing shared code. Before proposing a Route 53 rule for another resource type, verify that its workload needs the same rule. Keep other AWS resource repairs and generator changes that affect the whole catalog in separate tasks.

Let Effect infer the result, failure, and service types from the operations it composes. Remove helpers and aliases that only forward those types. Separate decisions and AWS calls with blank lines. Place comments beside the decision they explain and cite the AWS rule or repository contract that supports it. Use the [code review checklist](../docs/development/review-code.md) before marking the workflow complete.

## Completed work

All tasks below are open.

## Tasks

- [ ] Create a public hosted zone through the stack API. Wait for Route 53 to report `INSYNC` before declaring the zone ready. Verify that a comment update preserves its ID and name servers. On teardown, confirm that AWS removed the zone before Nomoss clears its saved record.
- [ ] Publish and update a TXT record and a parent NS record that delegates to a child zone. Support a zone declared in the stack and an existing zone selected by ID. Use the current record values AWS requires for deletion and verify that unrelated records survive updates and teardown.
- [ ] Adopt an existing hosted zone by AWS account and zone ID. Require explicit takeover when another stack has claimed it. Verify that a retry after an interrupted state save recovers the same zone ID and preserves name servers, DNS records, and unrelated tags.
- [ ] Verify the application's DNS access across AWS accounts. Confirm that the configured IAM role can change permitted records and that AWS denies a change outside its grants. If the application shares DNS outputs through SSM and RAM, verify that the receiving account can read the advanced parameter by ARN and that withdrawing the share removes access.
- [ ] Check the application's remaining CDK declarations to establish which other Route 53 features are needed before adding management. Review aliases, routing policies, private zone associations, query logging, reusable delegation sets, and registrar name servers wherever they appear. Treat a registrar name server change as a separate operation from editing an NS record in the parent zone.

## References

- The checked-in Route 53 Smithy model documents `CreateHostedZone`, `ChangeResourceRecordSets`, and `GetChange`. Look for it in the worktree's `refs/` first, then in the primary checkout's `refs/`.
- The [resource management guide](../docs/development/effect-native-development.md#develop-resource-management) covers implementation. The [AWS testing procedure](../docs/development/testing.md#test-aws-workflows) covers verification in an isolated account.
