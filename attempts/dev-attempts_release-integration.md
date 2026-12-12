# Release integration

## Tracker maintenance

Record each reviewed source commit, its merge into local `dev`, and the checks that passed after the merge. Keep open work together with the dependencies and validation it needs. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

Separate the changes in `.nomoss/worktrees/protocols-and-resources` on `feat/acm-cloudfront-policies` into commits with release note subjects that describe a user-visible change. That checkout is the recovery copy. Integration targets `dev` in the primary checkout. This tracker also records changes to the release procedure for those commits.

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
- [x] Publish AWS operation clients with shared signing, retry, and credentials for Node and Fetch. Source `feat/acm-cloudfront-policies`, commit `cdd15b91`; merged into `dev` at `7538f38a`. The same batch brings in the Effect version, package exports, Projen configuration, and lockfile. Yarn installed the locked dependencies, and the AWS client generator guard passed.
- [x] Register the native API Gateway v2, Cognito, DynamoDB, and VPC endpoint policies. Lambda teardown resumes using the saved EC2 interface IDs. Source `feat/acm-cloudfront-policies`, commit `2c79b698`; merged into `dev` at `729f84ac`. The AWS client and resource lifecycle suites passed 70 tests on the merge.
- [x] Regenerate the Stripe client and use the shared module publisher. Source `feat/acm-cloudfront-policies`, commit `c5b3e4cb`; merged into `dev` at `7ffcd5ca`. The Stripe and module publisher suites passed 10 tests on the merge.
- [x] Add the Items API example for Nomoss and CDK. The Lambda environment and IAM policy declarations use the DynamoDB resource's selected outputs. Source `feat/acm-cloudfront-policies`, commit `1295b08e`; merged into `dev` at `a2852cfd`. The earlier live runs are recorded in [the resource lifecycle tracker](dev-attempts_resource-output-references-and-aws-lifecycle.md).
- [x] Add the paired SDK benchmarks and update the SDK transport diagram. Source `feat/acm-cloudfront-policies`, commits `dccbe95a` and `8ab17444`; merged into `dev` at `7ae7f449` and `f59f4af3`. Both local bundle checks passed. The compiler fix for the split XML reader is commit `cae31bc4`, merged at `233360d3`.
- [x] Use a static import for the XML reader. Source `feat/acm-cloudfront-policies`, commit `e3dadcc4`; merged into `dev` at `b801d5d6`. Scoped lint and all 140 non-integration tests passed on the merge.
- [x] Stage all four preview packages for approval under npm's `dev` tag. The previous [preview run](https://github.com/Tradedal/nomoss/actions/runs/48800591148) failed when the Stripe trusted publisher rejected direct publication. Source `fix/npm-staged-preview`, commit `bccc173b`, in `.nomoss/worktrees/npm-staged-preview` targets `dev`. Projen regenerated the workflow; the workflow parsed as YAML, both staging scripts passed shell syntax checks, and a comparison against the prior workflow confirmed that stable staging and the preview version checks were unchanged.

## Tasks

- [ ] Continue bundle and live latency measurements in the [AWS SDK tracker](dev-attempts_aws-client-packages.md). Record the remaining gap before claiming parity with AWS SDK v3.
- [ ] Integrate the staged preview workflow on `dev` and stage a preview newer than the current stable release. Confirm that npm lists all four archives with the same version and the `dev` tag before a maintainer approves the packages. Follow the [dev release procedure](../docs/operations/releasing.md#dev-releases).
