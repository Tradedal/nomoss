# AWS resource lifecycle management

When a stack changes an [AWS resource](../providers/aws-resource-coverage.md), Nomoss must decide whether it can update the existing object and how to confirm that AWS applied the change. The planner uses the CloudFormation Registry schema to identify properties that require replacement. The resource policy selects the AWS requests and checks their results.

## AWS resource declarations

The Registry classifies properties by who supplies the value and when it can change. AWS supplies read-only values. AWS can omit write-only values from later reads, so Nomoss retains the values the stack supplied. A change to a create-only property requires a new resource.

Pass a resource entity when the AWS declaration has a relationship for that property. The [resource graph contract](../stacks.md) explains which source types are accepted and when Nomoss resolves their outputs. The resource policy determines what it must ask AWS to do.

## IAM role updates

Suppose the last deployment attached policies for logging and billing to an IAM role. Now the application removes the billing policy from `ManagedPolicyArns`. The planner must decide whether the existing role can change in place. The IAM policy must then determine which of the live attachments the stack owns.

### Role replacement criteria

The [generated role declaration](../../providers/aws/generated/resources/iam/role.ts#L83) records the CloudFormation Registry properties that require replacement. AWS requires a new role if you change `Path` or `RoleName`. Both are unchanged here, so the [planner](../../src/core/stack/planner.ts) proposes an update. The ARN of the role stays the same.

### Policy attachment ownership

The [stack lifecycle](../../src/core/stack/resourceStackLifecycle.ts) sends the last applied declaration and the desired declaration to the [IAM role policy](../../providers/aws/management/iam/role.ts#L296). The policy reads the attachments from IAM and [compares entries](../../src/core/resource/resourceEntries.ts) by policy ARN. Suppose an administrator also attached a monitoring policy outside the stack.

| Policy | Last applied | Desired | Attached in IAM | Action |
| --- | --- | --- | --- | --- |
| Logging | Yes | Yes | Yes | Keep the attachment. |
| Billing | Yes | No | Yes | Detach it using the role name and policy ARN. |
| Monitoring | No | No | Yes | Leave the administrator's attachment in place. |

Billing qualifies for removal because the earlier deployment managed it and the new declaration omits it. If IAM already reports it absent on a retry, the comparison skips the detach call. Another provider can use the same comparison for a collection whose entries have stable keys.

After the write, the policy reads the attachments again to confirm that logging remains and billing is gone. Core checks that the policy reported an update to the role before it saves the new declaration. A deletion result would fail the action and preserve the previous declaration for recovery.

## AWS request execution

To detach the billing policy, the role service calls a [generated IAM operation](generation-architecture.md#api-clients). The shared client checks the request against the generated schema and selects the service address for the region. After AWS responds, the client validates the response. The role policy still has to check the actual attachments before the stack can treat the update as complete.

## Ownership and recovery after an AWS operation fails

When you [adopt an existing resource by ARN](resource-operations.md#aws-resource-adoption-by-arn), Nomoss reads it from AWS to verify which object the stack will manage. The declaration provides the read operation for both deployment and reconciliation. Nomoss saves the verified identifier and outputs. Both created and adopted resources use the saved `retainOnDelete` setting. A value of `true` releases ownership on removal. Otherwise the stack requests deletion through the resource policy.

### Confirmation and retries

Nomoss checks resource status immediately after a change. While the provider reports that the change is pending, the shared policy doubles the delay between checks from a base of one second up to ten seconds. It adds random variation to spread requests from concurrent operations. Each resource sets the deadline for confirmation.

Some AWS rejections report that a prerequisite is still pending, for example when Route 53 must complete another change in the same zone. The resource policy selects the rejection it can retry. The shared retry schedule starts at 200 milliseconds, doubles up to a base of five seconds, and varies each delay. When the next retry would exceed the operation's retry budget, Nomoss returns the AWS rejection.

Saved Cloud Control records remain readable for inspection. Stack commands reject those records because their identifiers were issued for a different API and cannot be used to change or remove native AWS resources.

## Lambda VPC teardown

Functions and published versions that use the same subnet and security groups can share a Lambda network interface. Nomoss lists those versions before it deletes a function. When the function is the last user of an interface, Nomoss saves the interface ID and waits up to 45 minutes until EC2 confirms its removal. The stack keeps the function's removal open during the wait, which keeps its execution role and network dependencies available. A retry resumes the wait from saved state even after Lambda has removed the function.

The credentials for the stack need `lambda:ListFunctions` to check for other users and `ec2:DescribeNetworkInterfaces` to confirm that AWS released the interface. The function's own execution role needs the EC2 permissions Lambda uses to release it. See [Lambda VPC documentation](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html#configuration-vpc-enis).

## ACM validation records

When Nomoss deletes an ACM certificate, it leaves the DNS validation CNAME in place. ACM can reuse the record for replacement certificates and can depend on it to renew a surviving certificate. A certificate declaration may also have reused a record that existed before apply. Remove a validation CNAME separately after you verify who owns the DNS record and confirm that no other certificate uses it. A separately declared Route 53 record follows its own lifecycle and ownership rules.
