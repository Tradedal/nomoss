# Resource output references and AWS lifecycle failures

## Tracker maintenance

Record the behavior and checks that establish completion. Consolidate completed tasks and record the branch, reviewed commit, integration target, and validation results at handoff under [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

The [Items API](../examples/items-api/README.md) needs the DynamoDB table name in each Lambda environment and the table ARN in each execution role. The Nomoss application reconstructs both values and adds a prerequisite from the table to the API stage. That prerequisite orders publication. It cannot supply either input or carry a replacement table's identity into the functions and roles. The same AWS run exposed failures during Lambda creation and stack removal. Fix the declaration API and the affected policies in this batch. Leave the deployed fixtures alone until cleanup is requested.

## Direction

Use the existing core output reference, dependency graph, and request resolver to carry the source identity and selected output from declaration through apply. Improve the public API and its documentation so application authors can express that connection at the property that consumes it. Keep applied output getters available to callers that read results after apply.

Use the shared lifecycle and bounded retry schedules for AWS readiness. A provider rejection must retain enough information to distinguish an operation that can finish after propagation from a configuration error that needs correction.

## Confirmed causes

The [declaration compiler](../tools/awsServiceResources/resourceDeclarations.ts#L419) expands entity inputs from provider relationship metadata. The [input transform](../tools/codegen/resourceInputSchemas.ts#L90) returns untouched subtrees when they have no relationship rules. The Lambda environment map and IAM inline policy document therefore give the caller no generated way to select a table output. The table's [applied output getter](../providers/aws/generated/resources/dynamodb/table.ts#L997) reads stack state immediately. Core already has the missing execution behavior: [graph registration](../src/core/resource/resourceGraphBuilder.ts#L85) records deferred output references, and [request resolution](../src/core/resource/resourceOutputResolver.ts#L293) substitutes the current source value. The [workaround](../examples/items-api/index.ts#L344) bypasses that path. This failure occurs before scheduling.

The hosted API mapping repeats the stage name and separately orders the mapping after the stage. The mapping accepts a name from AWS, and the declaration needs a way to obtain that name from the stage it references. The gateway and subnet association checks protect traffic readiness and represent a different requirement from references that supply provider request values.

AWS rejected one fresh VPC function because Lambda could not use its role to call EC2 `CreateNetworkInterface`. The [function policy](../providers/aws/management/lambda/functionPolicy.ts#L80) retries the role assumption rejection and does not recognize the observed permission propagation message. A separate function failed with `Expected string at ["Type"]`. The saved failure identifies the decoder path. The raw response for that request is unavailable, so its provider error and cause still need confirmation.

The [API Gateway domain policy](../providers/aws/management/apigatewayv2/domainName.ts#L228) confirms removal through API Gateway. ACM continued to report the test certificates in use after that confirmation. The [certificate policy](../providers/aws/management/acm/certificate.ts#L393) treats this rejection as terminal. A later stack destroy succeeded after ACM released the reference.

The [Lambda delete policy](../providers/aws/management/lambda/functionPolicy.ts#L624) confirms the function's absence. EC2 can still report its Lambda network interface as attached after the function's VPC configuration clears. The [VPC policy](../providers/aws/management/ec2/vpc.ts#L599) sends a delete request without a readiness rule for that provider-owned interface. Teardown needs to preserve the execution role until Lambda releases networking that depends on it. DNS validation records were also left behind. ACM intentionally retains them for certificate renewal or reuse, so cleanup must distinguish a record owned by a retired fixture from a record still used by another certificate.

## Completed work

- [x] Trace the missing dependency from the Items declarations through generation, graph registration, and request resolution. Record the separate AWS create and destroy failures above.
- [x] Generate a typed `output` selector on AWS resource entities and accept its references in string dictionaries and JSON policy documents. Use the original provider request schema after resolution. The Items functions consume the table name, IAM policies consume the table and function ARNs, and the mapping takes the stage entity. The [resource output guide](../docs/application/resource-outputs.md#values-for-dependent-requests) shows when to pass the entity, select an output, or read an applied getter.
- [x] Verify that replacing a Lambda worker updates the standing dispatcher's environment with the new ARN, and that missing or incompatible outputs leave the dispatcher undeployed. Verify that the Items read policy grants `dynamodb:GetItem` on the applied table's ARN. The [stack regression tests](../tests/aws/lambdaFunctionLifecycle.test.ts) exercise the generated declaration through apply and the AWS fixture. The [request resolution test](../tests/resourceOutputResolver.test.ts) uses the registered DynamoDB and IAM declarations to verify the completed policy.
- [x] Retry the confirmed Lambda VPC execution role rejection with the shared budget. The [Lambda fixture tests](../tests/aws/lambdaFunctionLifecycle.test.ts) reproduce the failed apply before the fix, exercise successful propagation, and check that a persistent rejection reports the AWS error and clears the pending create record.
- [x] Retry ACM certificate removal while ACM reports an association. The [ACM fixture test](../tests/aws/acmCertificateLifecycle.test.ts) verifies that a persistent association leaves the certificate owned in stack state and that a later destroy finishes after the provider releases the association.
- [x] Document retention of ACM DNS validation CNAMEs. The [certificate lifecycle contract](../docs/application/aws-resource-lifecycle-management.md#acm-validation-records) explains when an operator can remove a challenge record and how separately declared records keep their own ownership rules.
- [x] Decode Lambda REST JSON errors through the generated JSON codec. CloudTrail identified the `ListItems` request that failed at `Type` as `InvalidParameterValueException` during role propagation. The [Lambda fixture](../tests/aws/lambdaFunctionLifecycle.test.ts) verifies that an optional null `Type` still lets the role propagation policy retry. The original wire body was unavailable.
- [x] Save the last user's Lambda interface IDs before requesting deletion. Wait for EC2 to confirm release before completing its removal, with a 45 minute budget. The [stack teardown test](../tests/aws/lambdaFunctionLifecycle.test.ts) deletes two functions that share an interface, interrupts after 21 simulated minutes, and verifies that the retry can remove the subnet after AWS releases the interface. The [permission requirements](../docs/application/aws-resource-lifecycle-management.md#lambda-vpc-teardown) describe which credentials the wait uses.
- [x] Repeat the Items benchmark with fresh stacks. Both tools completed deploy and destroy. The isolated Nomoss destroy waited for AWS to release its shared network interface and completed without manual deletion. The December 9 measurements and traces are below.

## Tasks

- [ ] Determine why Lambda reported `InsufficientRolePermissions` on the failed fresh run despite the VPC access policy attachment and the successful permission dry run. The later isolated run succeeded with the same declaration.

## Items stack timings

A fresh deploy of the five route Items example in account `793106133212`, region `us-east-1`, took 262.40 seconds for Nomoss and 289.89 seconds for CDK. Both commands succeeded. CloudFormation reported 281.06 seconds between starting and completing stack creation.

Nomoss spent 220.60 seconds waiting for AWS to mark the `ListItems` function ready, within the 260.55 second `Items.run` span. [Nomoss deploy trace](http://127.0.0.1:16686/trace/dae3181819fae2473fcc21f9669cb481). The wait now records changes in the AWS state and reason codes. The benchmark trace predates that change, so the provider reason for this run remains unknown. The Lambda fixture verifies that a successful deploy retains the pending reason once across repeated polls and records the transition to ready.

Nomoss destroy stopped after 65.78 seconds when EC2 refused to remove subnet `subnet-09c3a887a735790c7`. Lambda listed no function or published version using the subnet, while EC2 still reported its Lambda interface `eni-07f221b61b294c358` attached. [Nomoss destroy trace](http://127.0.0.1:16686/trace/bc968037f95acba21c201eb3e360b40c).

CDK destroy succeeded in 1173.10 seconds. CloudFormation waited for the `CreateItem` Lambda deletion to finish before removing its execution role and subnet. Nomoss cleanup succeeded in a 17.52 second retry after AWS marked the original interface as an orphan and it was removed. [Nomoss cleanup trace](http://127.0.0.1:16686/trace/7499c0e75cd472b7166bbc7cb7a51ffa). The retry measures the remaining work after network release and manual cleanup.

EC2 confirmed that the Nomoss VPC was gone, CloudFormation confirmed CDK `DELETE_COMPLETE`, and ACM listed neither certificate. The benchmark code version was removed from S3. Route 53 reported change `C00561542NTA8VC3HI75O` as `INSYNC` and listed no records for either benchmark hostname.

### December 9 repeat

CDK deployed in 285.43 seconds and destroyed in 115.99 seconds. CloudFormation reported `DELETE_COMPLETE`.

Nomoss's first deploy stopped after 263.62 seconds on a `ListItems` role propagation rejection that the REST JSON decoder did not classify. After the codec fix, the same stack resumed and deployed in 25.65 seconds. The [first deploy trace](http://127.0.0.1:16686/trace/f3b43c93f09f656a9cd44b3fbe2d19a4) records 231.38 seconds between AWS reporting `UpdateItem` as `Pending / Creating` and reporting it as `Active`.

Nomoss destroyed the recovered stack in 1207.55 seconds. It retained the execution roles while the [network release span](http://127.0.0.1:16686/trace/a8d0c4a96bf8d09faa683ad28d902098?span=e496637bf73c9030) waited 1091.00 seconds for EC2 to stop reporting the shared interface. AWS released it and the same command completed teardown. EC2 confirmed that the VPC was gone.

A second fresh Nomoss deploy stopped after 93.31 seconds. AWS accepted the five create requests, then returned `Failed / InsufficientRolePermissions` from Lambda status reads. IAM showed the VPC access policy attached, and CloudTrail showed that an EC2 permission dry run for one role would have succeeded. These results leave the later failure unexplained. Nomoss destroyed that partial deployment in 96.86 seconds. [Failed deploy](http://127.0.0.1:16686/trace/c4291a420bb47d0b1e35f5a3b7e20744). [Destroy](http://127.0.0.1:16686/trace/ba99865a6bbce8e9d625260ed02c56db).

After the other fixtures were removed, the isolated Nomoss stack deployed in 270.74 seconds and destroyed in 1237.73 seconds. The [deploy trace](http://127.0.0.1:16686/trace/6fec8e6974bcd02d3647085a4261b801) measured 227.49 seconds waiting for `DeleteItem` to become active. The [destroy trace](http://127.0.0.1:16686/trace/778ca242ea49cb103f5a9145436e672c) measured 1118.96 seconds waiting for EC2 to release the shared interface. Nomoss completed both commands successfully, and EC2 and ACM confirmed that the VPC and certificate were gone.

## Validation

On `feat/acm-cloudfront-policies`, the resource output changes passed 67 tests across the AWS Lambda and ACM lifecycle suites, output resolution, stack lifecycle, planning, resource catalogs, and Stripe generation. The teardown and decoder changes passed 48 tests across the AWS Lambda lifecycle, AWS resource policies, AWS client, and stack lifecycle suites. The targeted Biome checks and the Effect type check passed. The work remains in the feature worktree.

## AWS fixture cleanup

Cleanup in account `793106133212` is complete for the test stacks below. The shared hosted zone and CDK bootstrap stack are outside this cleanup.

| Account and region | Stack | Verified result |
| --- | --- | --- |
| `793106133212`, `us-east-1` | `ActivityNomoss002033` | Nomoss finished destroy after Lambda released `eni-03bdbf5379a5c5c84`. EC2 and ACM confirmed that VPC `vpc-054172525189f035d` and certificate `086576b3-4108-400a-912a-16c7fcc76cb3` are gone. |
| `793106133212`, `us-east-2` | `EchoNomossDag231640` | ACM showed no remaining association for certificate `14e1f99a-d497-4f99-a167-969a4c447c6f`. Nomoss finished destroy, and EC2 confirmed that VPC `vpc-01cbb03e040798c95` is gone. |
| `793106133212`, `us-east-1` | `ItemsNomoss010200` | Lambda returned `ResourceNotFoundException` for `ItemsNomoss010200-CreateItem` and `ItemsNomoss010200-GetItem`. The local state file contained only those two failed creates and was removed. |
| `793106133212`, `us-east-1` and `us-east-2` | `ItemsCdk010200` and `EchoCdk222238` | The subnets still contained detached Lambda interfaces `eni-04f865ace01414f62` and `eni-02eda7eb2da4a72ec`. No Lambda function or published version used either subnet. CloudFormation reported `DELETE_COMPLETE` for both stacks after the interfaces were removed and deletion was retried. |

Route 53 accepted deletion of the identified validation CNAMEs under change `C0704213JF4JUQ9B5TIM`. S3 confirmed deletion of both uploaded Items code versions. The older `EchoNomoss221958-foundation` VPC request hit the account quota and has no saved VPC ID.

The submitted DNS cleanup batch lists the exact validation CNAMEs. For the stacks still listed above, the submitted names are `_9da5cc4feb73e297791e92d91e9d34c7.activitynomoss002033.nomoss-int.bestroman.com.`, `_b49237d1a29f0fd1fee05bcd292508a2.echonomossdag231640.nomoss-int.bestroman.com.`, `_c0de64e3772432f38e5f9dd2cda602d7.echocdk222238.nomoss-int.bestroman.com.`, `_2063631ba83f6112eac87a497c67d60b.itemscdk010200.nomoss-int.bestroman.com.`, and `_b6d198638fa915b820b2318c52754999.itemsnomoss010200.nomoss-int.bestroman.com.`.

## References

[Resource graph](../docs/application/resource-graph.md), [resource outputs](../docs/application/resource-outputs.md), [resource operations](../docs/application/resource-operations.md), and the [provider development workflow](../docs/development/effect-native-development.md) define how to extend the existing implementation.
