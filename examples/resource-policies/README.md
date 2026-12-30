# Resource policies: protect a production network

The [stack](nomoss.run.ts) marks the `DemoNetwork` VPC with `lifecycle: { protected: true }`. The [policy](prevent-destroy.cedar) blocks deletion of protected resources when the deployment target is `prod`. You can try the production rule in a sandbox because your AWS profile selects the account independently of the policy target.

## Create the stack in an AWS sandbox

Choose a profile in `~/.aws/config` that specifies a region. Replace `sandbox` with its name in both the `AwsProfile` setting in [nomoss.run.ts](nomoss.run.ts) and the command below. From the repository root, check which account you'll use:

```sh
cd examples/resource-policies
aws sts get-caller-identity --profile sandbox
```

Run the remaining commands from the example directory. The stack defaults to the `prod` target. Continue with `create` if the plan shows one new VPC. This output comes from a live deployment in `us-east-1`.

```console
$ yarn nomoss diff
Stack "resource-policies"
  aws:ec2:vpc/DemoNetwork  create

$ yarn nomoss create
Stack "resource-policies"
Resources
[+] aws:ec2:vpc/DemoNetwork
  aws:ec2:vpc/DemoNetwork  create running  0s
  ✓ aws:ec2:vpc/DemoNetwork  created  3s
Stack "resource-policies" deployed in 3.0s.
Resources: 1 created, 0 updated, 0 replaced, 0 deleted, 0 unchanged.
```

## Try to delete the network

```console
$ yarn nomoss delete
Stack "resource-policies" failed
Policy "preventDestroy" does not allow deletion of resource "DemoNetwork" in the "prod" environment.
```

The command exits with status 1 because the policy excludes protected production resources. Run `reconcile` to check the saved VPC against AWS.

```console
$ yarn nomoss reconcile
Reconciled stack "resource-policies"
[=] aws:ec2:vpc/DemoNetwork reconciled
```

A separate EC2 lookup by the saved VPC ID returned `available`.

## Remove protection and delete the stack

Keep the same AWS profile and the `prod` target. In [the stack](nomoss.run.ts), change the VPC's lifecycle setting to `lifecycle: { protected: false }`. Leave the VPC declaration in place. The policy still uses the saved value until you run `update`.

```console
$ yarn nomoss diff
Stack "resource-policies"
  aws:ec2:vpc/DemoNetwork  disable deletion protection
```

Run `yarn nomoss update`. Check that the summary reports one update, no replacements and no deletions. The same VPC still exists. To delete the example stack, run `yarn nomoss delete`. Set `protected` back to `true` before you repeat the example.
