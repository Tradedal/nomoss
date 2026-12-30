# Protect resources from deletion in production

A change to a resource can force a deployment to delete and replace it. If you need to keep the original instance in production, mark it as protected and write a policy that blocks deletion in `prod`. The same policy can let you tear down a development stack.

## Mark a resource as protected

Set `lifecycle.protected` alongside the resource properties:

```ts
const network = AWSVPC({
  logicalId: "Network",
  lifecycle: { protected: true },
  props: { CidrBlock: "10.78.0.0/16" },
});
```

Apply the change while the resource is still in your stack. Nomoss saves the flag with the instance, so the policy can check it even after you remove the declaration. To mark a group of resources together, apply `withLifecycle({ protected: true })` to the declaration that creates them.

## Write the policy

Keep your rules in your application's `.cedar` files. The [resource schema](../../policies/resource.cedarschema) defines the values those rules can use. For example, if you deploy the protected network above with `resourcePolicyLayer("prod")`, a request to delete it gives your policy these values:

| Policy expression | Example value | Where it comes from |
| --- | --- | --- |
| `principal` | `Deployment::"prod"` | The deployment target identifies the deployment that requested the change. |
| `action` | `Action::"Delete"` | Nomoss checks deletion even when it happens as part of a replacement. |
| `context.environment` | `"prod"` | The target you passed to `resourcePolicyLayer`. |
| `resource.logicalId` | `"Network"` | The name you gave the resource in the stack. |
| `resource.provider` | `"aws"` | The provider in the resource type `aws:ec2:vpc`. |
| `resource.service` | `"ec2"` | The service that manages the resource. |
| `resource.resourceType` | `"vpc"` | The type within that service. |
| `resource.protected` | `true` | The protection flag saved when you applied the stack. An instance with no saved flag has the value `false`. |

During replacement, the original network and its replacement share the logical ID `Network`. Nomoss gives each instance a distinct `Resource` identity and checks the saved flag of the instance it is about to delete. A rule that matches `resource.logicalId == "Network"` applies to both instances.

The [request builder](../../src/core/resource/resourceDeletionPolicy.ts) supplies only these resource attributes. Adding a field to the schema alone cannot make a property such as the network's CIDR block available to a policy.

The [example policy](../../examples/resource-policies/prevent-destroy.cedar) allows deletion except when the target is `prod` and the resource is protected. This is the only policy in the example. If you add other rules that permit deletion, use an explicit `forbid` for protected production resources so those rules cannot override the protection.

To change which resources the deployment can delete, edit the policy files. For instance, you can use `resource.logicalId` to keep a particular resource during a migration even if its declaration has no protection flag.

## Run the stack with your policy

Give each file a name that you will recognize in a denial. The [Cedar Layer](../../src/core/cedarPolicy.ts) reads the files through Effect's filesystem service and validates the rules against the schema when the runtime starts. Relative paths start at the deployment process's working directory. Each rule file below contains one policy.

```ts
import { Layer } from "effect";
import { cedarPolicyLayer, resourcePolicyLayer } from "nomoss/cedar";

const policies = cedarPolicyLayer({
  schema: "policies/resource.cedarschema",
  policies: {
    preventDestroy: "examples/resource-policies/prevent-destroy.cedar",
  },
});

const runtime = resourcePolicyLayer("prod").pipe(
  Layer.provide(policies),
  Layer.provideMerge(stackRuntime),
);
```

Use this runtime for both stack operations and direct SDK calls. The [resource binding](../../src/core/cedar.ts) supplies the deployment target to Cedar. In `dev`, the same policy allows deletion. Rebuild the runtime after you edit a rule. A missing file or an invalid policy stops setup, and a policy evaluation error stops the request.

A production deployment can update a protected instance in place. If the plan would remove it, replace it or destroy its stack, Nomoss names the resource and stops before applying any changes. If you omit the policy Layer, the stack refuses to remove a marked instance.

## Try the resource policies example

The [resource policies example](../../examples/resource-policies/README.md) walks through a live AWS deployment. You can run the stack in a sandbox, see which rule blocks deletion and check that the network still exists. The example keeps its policy files beside the stack.

## When a change is blocked

Restore the declaration if you removed it by mistake. If the provider requires a replacement, keep the existing resource and give the new one a different logical ID. You can then move your application to the new resource while the original stays protected.

To delete a protected resource intentionally, keep its declaration in the stack and set `lifecycle: { protected: false }`. Run `yarn nomoss diff` and check that the only planned change is to disable deletion protection. Run `yarn nomoss update` to save that change. Until the update succeeds, the policy still sees the resource as protected.

You can now remove the declaration and run `yarn nomoss update` again to delete that resource, or run `yarn nomoss delete` to delete the entire stack. If you need a replacement, make the change that requires it in this second step. Omitting the lifecycle setting cannot clear protection.

## Which requests Nomoss checks

The [stack](../../src/core/stack/resourceStackLifecycle.ts) checks the plan again before execution. Provider commands carry the saved resource identity into SDK requests, even when the provider retires a resource through an update. Each AWS retry checks the saved state again.

Direct SDK calls need the protected provider runtime. The [AWS provider](../../providers/aws/management/deletionPolicy.ts) looks up the SDK operation in the [generated management registry](../../providers/aws/generated/managementRegistry.ts). CloudFormation lists the permissions its delete handler needs, including calls it makes to check progress. The generator excludes permissions shared with the resource's other handlers and known reads from the same service. This lets Nomoss recognize operations such as `CloseAccount` even though their names contain no reference to deletion.

CloudFormation can also list cleanup operations or omit handler permissions altogether. A matching permission triggers a check, as does an HTTP `DELETE` request. Nomoss needs the request to identify one saved instance by its primary identifier. If the SDK uses different field names or targets several instances, Nomoss can reject the request before it reaches AWS. Use the stack for removals where the mapping is incomplete.

The [Stripe provider](../../src/providers/stripe/management/resourcePolicy.ts) checks HTTP `DELETE` requests and the removal operations and parameters declared in its resource definitions. A checked request must identify exactly one saved instance.

Direct calls that use other operations can fall outside those checks. The policy runs inside Nomoss. It cannot stop a change made in a provider console or through a separate client.
