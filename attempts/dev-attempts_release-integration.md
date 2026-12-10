# Release integration

## Tracker maintenance

Record each reviewed source commit, its merge into local `dev`, and the checks that passed after the merge. Keep open work together with the dependencies and validation it needs. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

Separate the changes in `.nomoss/worktrees/protocols-and-resources` on `feat/acm-cloudfront-policies` into commits with release note subjects that describe a user-visible change. That checkout is the recovery copy. Integration targets `dev` in the primary checkout.

## Direction

Use one branch per deliverable and validate the files in each proposed commit before merging. Keep source, required generated files, and behavior tests together. Projen owns the manifests and configuration that span deliverables.

## Completed work

- [x] Preserve AWS primary identifiers when an update leaves the source resource in place. The API Gateway regression keeps the domain mapping unchanged after a route edit. Source `fix/aws-stable-primary-identifiers`, commit `258a96fe`; merged into `dev` at `2d583170`. Four planner tests passed on the source and merge.
- [x] Start each stack action when its own prerequisites finish and a provider slot is free. Independent actions can record their results while another operation is waiting or has failed. Source `perf/stack-resource-scheduling`, commit `496ddf3a`; merged into `dev` at `d24e896b`. The planner and stack lifecycle suites passed all 25 tests on the source and merge.
- [x] Retry ACM certificate deletion while AWS reports an association. When the retry budget runs out, the fixture confirmed that the next destroy still owns the certificate and can finish when ACM releases it. Source `fix/acm-certificate-removal`, commit `3dd8b63b`; merged into `dev` at `a62c98df`. The ACM lifecycle test passed on the source and merge.
- [x] Interrupt a stack declaration when its application runtime closes. Source `fix/stack-runtime-shutdown`, commit `8dc53bc6`; merged into `dev` at `5e5ec92a`. The stack lifecycle suite passed 22 tests on the source and merge.
- [x] Resolve dependent inputs from output references and keep prerequisites that only control execution order out of request resolution. Source `feat/acm-cloudfront-policies`, commit `8a0fcb48`; merged into `dev` at `783aa733`. The resolver and stack lifecycle suites passed 25 tests on the merge.
- [x] Save the cleanup data a provider policy needs to resume removal. Source `feat/acm-cloudfront-policies`, commit `8044b969`; merged into `dev` at `9532e532`. The resolver, stack lifecycle, and ACM suites passed 26 tests on the merge.
- [x] Generate typed output selectors for AWS resources. The resolver test verifies that an IAM policy uses the applied DynamoDB table ARN. Source `feat/acm-cloudfront-policies`, commit `b219df1d`; merged into `dev` at `c54b822e`. The resolver, planner, stack lifecycle, and ACM suites passed 31 tests on the merge.

## Tasks

- [ ] Separate the Effect version upgrade from the SDK entry points and the dependencies for the CDK and AWS SDK comparisons. Validate the generated manifests and lockfile against the matching Projen source in each batch.
- [ ] Integrate shared AWS retry policies and the Lambda VPC removal workflow. Include the generated EC2 operation that observes network interfaces, then verify that Lambda removal resumes from the saved checkpoint after interruption.
- [ ] Group native resource coverage by the operation that applications can use, then add the Items API example. Verify that its Lambda settings consume the applied DynamoDB table name.
- [ ] Group the AWS SDK work by published transport and credential behavior, generated operation code, and benchmark tooling. Validate the package imports and repeat the bundle measurement with each batch that changes runtime dependencies.
- [ ] Review the typed schema emitter separately from the AWS and Stripe generated output. The generator check flags direct reads of object properties and union members in `tools/codegen/schemaExpressionEmitter.ts`. Resolve those reads before merging a batch that depends on that emitter.
