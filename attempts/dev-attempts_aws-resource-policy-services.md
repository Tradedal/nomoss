# Native AWS resource policy services

## Tracker maintenance

Record verified behavior under Completed work. Keep active provider gaps in the [AWS resource management tracker](dev-attempts_aws-resource-management-repair.md).

## Scope statement

Use named Effect services for IAM Role, Lambda Function, S3 Bucket, and the seven EC2 network policies. Keep the stack API and saved resource identities compatible.

## Direction

The shared lifecycle checks ownership and saves confirmed results. Each policy supplies the AWS operations that prove a change succeeded. The [generated registry](../providers/aws/generated/managementRegistry.ts) loads a policy by resource type, including when the resource is present only in saved state.

## Completed work

- [x] IAM Role, Lambda Function, S3 Bucket, and the EC2 network policies run through the shared lifecycle and AWS policy registry. The live provider checks and integration results are in the [AWS resource management tracker](dev-attempts_aws-resource-management-repair.md#completed-work).
- [x] The [shared tag service](../providers/aws/management/resourceTags.ts) uses the last applied declaration and the current provider response to keep tags added outside the stack.
- [x] The [IAM recovery case](../tests/aws/iamRoleRecovery.test.ts) and [policy resolution tests](../tests/aws/resourcePolicies.test.ts) use the production stack graph to exercise recovery and removal from saved state. The [development guide](../docs/development/effect-native-development.md#test-behavior-with-the-production-service-graph) explains how new cases provide AWS responses without replacing the policy or state services.

## Tasks

- [ ] Finish the [remaining AWS lifecycle cases](dev-attempts_aws-resource-management-repair.md#tasks), including Lambda image updates, IAM replacement recovery, and competing tag writes.
