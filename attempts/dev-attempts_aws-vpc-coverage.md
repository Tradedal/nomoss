# Native AWS VPC coverage

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Use the AWS CDK VPC construct as the coverage inventory for native Nomoss stacks. Cover public, private with outbound access, and isolated subnet configurations, then cover the optional VPC workflows documented by CDK. The [CDK EC2 guide](../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/README.md#vpc) defines what applications can configure, and the [VPC implementation](../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/lib/vpc.ts) shows the resources and dependencies each configuration declares.

## Direction

CloudFormation Registry schemas supply resource properties, saved identifiers, and replacement rules. Smithy supplies native AWS requests and responses. CDK explains which resources must work together and which dependencies matter to the workload. Use shared lifecycle operations for persistence, confirmation, and teardown. Add a resource policy only for a provider decision that the existing lifecycle cannot express.

## Completed work

- [x] A stack can create a VPC and a subnet that consumes its VPC ID. The [live EC2 cases](../tests/aws/native/ec2/vpc.integration.test.ts) verify updates, moving a subnet to a successor VPC, and recovery from an overlapping CIDR rejection.
- [x] A stack can attach a declared subnet to either of two declared route tables. The [live routing case](../tests/aws/native/ec2/routeTable.integration.test.ts) verifies that the selected table and association ID change while the subnet ID remains available, and that teardown removes both tables.
- [x] A stack can own an unattached internet gateway. The [live gateway case](../tests/aws/native/ec2/internetGateway.integration.test.ts) verifies that the gateway keeps its ID and external tags when the stack removes its own tag, and that teardown removes the gateway.
- [x] A stack can give a public subnet an active default route through its internet gateway. The [live routing case](../tests/aws/native/ec2/routeTable.integration.test.ts) restores the route and the subnet's table association after replacing the VPC. It also uses the public `requireBefore` method to express the ordering between attachment and route without passing an output between them.
- [x] A changed reference can require replacement even when the dependent declaration stays the same. The [subnet regression](../tests/aws/ec2Replacement.test.ts) verifies that the subnet moves before the old VPC is removed. The live routing case also verifies that mutable settings can change on the same subnet when the VPC ID stays the same.

## Tasks

- [ ] Complete private subnet outbound routing. Manage Elastic IP allocation and NAT gateways, including the dependencies on the public subnet's routes. Verify an isolated subnet remains without an internet route and a private subnet gets its route through the NAT gateway. [CDK subnet types](../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/README.md#subnet-types)
- [ ] Cover VPC address allocation and dual stack. Catalog the Registry sources for VPC CIDR blocks and egress-only internet gateways before generating their declarations. Verify that a dual stack deployment assigns a valid IPv6 range to its subnet and that the IPv6 routes select the gateways requested by the application. [CDK dual stack](../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/README.md#dual-stack-configuration)
- [ ] Verify the optional VPC work that CDK declares for gateway and interface service connections, flow logs, and VPN routing. Record the required permissions and the resource dependencies for each variant. Verify the application can use the configured connection, receive logs, or observe the VPN routes before claiming coverage. [CDK VPC options](../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/README.md#special-vpc-configurations)
- [ ] Verify security group rules and restriction of the VPC default group. Retain rules owned outside the declaration and verify that the requested traffic is allowed or denied after an update. [CDK VPC default security group](../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/README.md#restricting-access-to-the-vpc-default-security-group)

## References

- [AWS CDK Service Specification](../refs/aws-cdk-service-spec/README.md) describes which source documents supply the generated CDK contracts.
- [AWS resource lifecycle requirements](../docs/application/resource-operations.md) describe the behavior that native policies must preserve.
