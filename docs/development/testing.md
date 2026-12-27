# How to test Nomoss

Choose a test that can detect the failure a caller would see. For an SQS timeout update, an SDK test can check the value sent to AWS. To establish that the next deployment can still find the queue, apply the change through the stack and compare the saved URL before and after the update.

## Test coverage and evidence

Identify a defect that could change the public result. Check existing evidence first. An assertion about a private representation or an internal call sequence can fail after a harmless refactor. Assert the observable result instead. Keep production APIs and Layer inputs driven by application needs. Use library documentation for guarantees supplied by the library.

### Resource management coverage

For routine, low-level resource management changes, you **must not** add, extend or rerun unit or integration tests. The same restriction applies to broader suites that exercise the change. Review the code, run scoped lint and the project type check, then stop.

A change is routine when it follows an established lifecycle and existing evidence accounts for the result a caller will see. For example, a new declaration can use the same identity and ownership rules as other resources. Verify its generated mapping against the provider contract. The shared lifecycle tests already cover those rules.

For other resource management changes, identify a specific regression, the result a caller would observe and what existing evidence leaves uncertain. If there is no such gap, stop.

When a gap exists, run the smallest existing case that can resolve it. Add a case only if existing coverage misses that outcome. For example, the [IAM policy tests](../../tests/unit/aws/iam/inlinePolicy.test.ts) exercise how teardown handles a policy changed outside the stack. The fixture supplies the external change. Nomoss decides whether to remove the policy and its ownership record.

Use an integration test only when the unresolved outcome depends on the provider. For example, an SNS subscription can exist while its queue policy prevents delivery. Send a message through the deployed subscription and check whether it reaches the queue. Run [long workflows](#provider-propagation-tests) on demand when the question requires them.

## Test objectives

Choose the smallest operation that can establish the missing fact. A pure rule can be checked with ordinary inputs. To verify how a provider response becomes an observation or a tagged failure, give the responsible service the raw response. For reconciliation, supply the observation and check which record survives.

### Generator tests

Run the production generator on a known source. Verify the public declaration, schema or operation contract. A deterministic snapshot is appropriate when the complete artifact is the result a consumer receives. Review the changed contract before you accept a new snapshot. See [generated metadata checks](#generated-metadata-checks) for the commands.

### SDK tests

Call the public SDK method that an application imports. Check the result or error the caller receives. Check the request when the requirement depends on the parameters sent to the provider or the identity that signs it. The [SQS SDK integration test](../../tests/integration/sdk/aws/awsServiceResources.integration.test.ts#L470) covers queue creation, a visibility change, and removal through calls to the generated client.

### CLI tests

Run the public command with the arguments an operator uses. Check how the command interprets the arguments and what it reports on success or failure. To verify exit codes or interruption, launch the executable and observe the process. For live progress, compare the displayed timing with elapsed time and verify that updates stop when the command ends. The [CLI contract](../cli/stack-commands.md) specifies what the operator should see.

### Nomoss runtime tests

Use the stack or state API to exercise behavior Nomoss owns across providers. The [planner tests](../../tests/unit/core/stack/resourcePlanner.test.ts) check which actions a deployment requires. The [recovery tests](../../tests/unit/core/stack/resourceStackRecovery.test.ts) check what the next plan retains after a failure. The [progress tests](../../tests/unit/core/stack/resourceStackProgress.test.ts) check what the operator sees as those actions complete.

### Resource management tests

Exercise the public stack API. The [S3 case](../../tests/integration/aws/s3/bucket.integration.test.ts#L331) removes the CORS rules from an existing bucket and verifies that the bucket still has versioning enabled. To establish that an update preserved identity, read the bucket by its original ID and compare it with the saved record. After removal, check both the provider and the store. Include independently owned objects when the scenario requires them to survive.

<a id="structure-resource-management-tests"></a>

## Resource management test structure

Keep a sequence together when later steps depend on a saved identity. Give independent outcomes separate cases with their own stack names, provider objects and cleanup so Vitest can run files in parallel. Put stable configuration in a named fixture when it obscures the edit the test makes.

Write the starting condition, the public operation and the expected result in separate groups with blank lines between them. For an unsuccessful update, verify what remains active and what the stack permits next. For a permission change, exercise the operation that depends on the permission.

To verify a managed integration, create the resources and their supporting policies through the stack. Then exercise the application path they provide. For example, invoke the route after you remove a Lambda environment variable and check that the function's response reflects the removal. A provider configuration read alone cannot establish what the application observes while the change propagates.

### Resource graph tests

To verify dependency order, apply a [workflow and its execution role](../../examples/state-machine/application.ts) through `ResourceStackOperations.apply`. Have the shared provider fixture return a known role ARN. Check that the workflow request waits for the confirmed role and contains that ARN. The [stack lifecycle tests](../../tests/unit/core/stack/resourceStackLifecycle.test.ts) exercise execution with controlled provider results.

To verify recovery, let the role succeed and the workflow fail. Read the saved role identity and the unfinished action through the state service. Prepare a fresh plan against that store and apply it. Verify that the workflow uses the saved role and that the stack records the completed workflow. A final destroy should remove the workflow before its role and release both records.

## Shared test fixtures

A reusable fixture connects the production models and provider services needed to call a public operation, then supplies controlled data and external behavior for that call. Scenarios shared by tests of the same service belong with that service's domain. Reusable test Layers belong beside their live Layers with a TestLayer suffix. A single-use input can remain in its test.

Fixtures control external behavior while the production contracts continue to validate it. Use the production `ResourceStateStore` with `KeyValueStore.layerMemory` in resource state tests so saved values pass through actual serialization and lifecycle transitions. HTTP fixtures capture native requests and return native responses through the generated provider request and response contracts.

Provide one Layer graph for each test group so operations within a constructed graph share the same stateful services. `Layer.provide` supplies a Layer's internal dependencies, and `Layer.provideMerge` also exposes those services to the test when assertions need to call them. Compose the graph with all required services available before a dependent Layer is constructed.

For an offline AWS stack test, provide [the native AWS stack Layer](../../providers/aws/runtime.ts) with a controlled transport. Supply the composed Layer once to the program returned by [`it.effect`](https://github.com/Effect-TS/effect/blob/289a53f7b1fc40049219c6e69022db2fb859c356/packages/vitest/README.md). Give independent cases fresh state.

A provider fixture selects its response from the incoming operation and resource identity. Unexpected requests fail the fixture. For example, a Lambda response that confirms a particular function is missing is available only to a configuration read for that function's ARN. A transport that returns the same response to any request can let a reconciliation test pass while the policy reads the wrong resource. When a fixture accepts a write, later reads reflect the change under the provider's visibility rules. Configure failures or delayed visibility through the fixture's API so the test can retry against the same records.

Use the existing provider fixture. If it lacks a response needed to exercise a Nomoss decision, extend the shared fixture with that response. If the question concerns how the provider actually behaves, follow the [integration test criteria](#resource-management-coverage). A new test case may supply its own input values. It may not install an ad hoc transport, replace a production service on the path the test claims to exercise, or rebuild the application's Layer graph to make a scenario pass. [Test resource graph behavior](#resource-graph-tests)

## Asynchronous Effect tests

The program returned to `it.effect` owns the work that the test needs to complete and the assertions about its result. Keep them in one terminating `Effect.gen` expression or declarative pipeline so the test runner waits for that work. For an expected tagged failure, use Effect failure combinators to obtain the error as a value that an assertion can inspect.

An asynchronous assertion needs evidence that the operation reached the state under examination. Coordinate that work with deterministic signals and the test clock, then observe completion and cleanup through the public operation. Direct fiber control is appropriate when the behavior under test is interruption or the lifetime of a shared fiber.

## Test directories

Place offline cases under `tests/unit/` in the directory for the service or domain they exercise. The default Vitest configuration selects that tree. A case can use several Nomoss services there when controlled inputs or provider responses establish the outcome.

Place cases that need AWS, Stripe, the macOS Keychain, or a checked-out provider reference under `tests/integration/`. The integration configuration selects files ending in `.integration.test.ts`. For example, AWS resource workflows live in `tests/integration/aws/` and SDK checks that call several AWS services live in `tests/integration/sdk/aws/`. Keep reusable fixtures in `tests/support/`.

Name a service test after the service with the suffix `.test.ts`. Group related cases by capability in `describe`. Name each case for the action and observable outcome, including timing conditions when elapsed time determines success.

Run integration files with `vitest.integration.config.ts` because `vitest.config.ts` excludes them. The macOS Keychain test also requires that configuration. Its cleanup must remove the test credential and state file when the test scope ends.

## Generated metadata checks

Run the catalog and resource input tests to check contracts generated from small OpenAPI documents through production services. These cases verify which fields source references and composed schemas make required, and which relationship alternatives and parameter types the contracts accept. They also check generated names, which data the contracts retain, and which inputs pass native Effect schemas. Their inputs are part of the tests, so they require neither a source checkout nor provider credentials.

```sh
yarn exec vitest run tests/unit/codegen/resourceCatalogs.test.ts tests/unit/stripe/stripeClientGenerator.test.ts --pool forks
```

The [queue catalog test](../../tests/integration/codegen/resourceCatalogs.integration.test.ts) compares the generated output names and identifiers with a snapshot. It reads `refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-sqs-queue.json` from the local AWS CDK service specification checkout. Check that the file is present before you run the test:

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/codegen/resourceCatalogs.integration.test.ts --pool forks
```

After an intentional mapping change, run the same command with `--update` and review `tests/integration/codegen/__snapshots__/resourceCatalogs.integration.test.ts.snap`. Regenerate the affected declarations. If the mapping changes which identity the provider accepts on a subsequent read, run the integration case that reads the resource by its saved identity.

Compare the emitted contracts with the AWS Queue Registry definition, the corrected Stripe document and the local `BillingConfigurationExport` schema when those inputs change. Check entity alternatives, retained outputs and saved identities. An invalid output policy must prevent publication. Use a separate stack workflow for a requirement about reload, replacement or teardown.

## Provider propagation tests

The regular integration run omits cases tagged `long`, even when you select a service or file. Use that tag for workflows that wait several minutes for provider changes or teardown. CloudFront signing key rotation waits for the same distribution to serve and then reject signed requests. The tagged Route 53 workflows wait for record changes to reach the name servers. The Application Load Balancer workflow waits until AWS creates the load balancer. After deletion, it waits until EC2 releases the subnets. The Lambda alias rollback and the check that reads the preconfigured CloudFront site remain in the regular run.

```sh
NOMOSS_LONG_INTEGRATION=1 yarn exec vitest run --config vitest.integration.config.ts --pool forks --tags-filter=long
```

To run a single service's long cases, put its integration directory before `--tags-filter=long`. To list the selected cases, replace `run` with `list --no-static-parse`. That mode loads the test registrations so Vitest can apply the options passed through Effect Vitest's `it.live`.

## AWS credential tests

When you change [credential selection](../../providers/aws/sdk/credentials/README.md), first run the offline suite from the repository root. It checks which role signs the request, whether concurrent calls share session renewal and whether an invalid profile fails before the client contacts AWS.

```sh
yarn exec vitest run tests/unit/aws/credentials/awsRoleProfiles.test.ts tests/unit/aws/credentials/awsNativeCredentials.test.ts tests/unit/aws/sdk/awsClient.test.ts --pool forks
```

<a id="create-a-role-for-live-verification"></a>

### IAM role for live verification

To check which identity signs a live AWS request, use the [verification stack](../../examples/aws/roleVerificationStack.ts) in a test account. Set `NOMOSS_AWS_TEST_TRUSTED_ROLE_ARN` to the full IAM ARN of the role your source profile uses, including its path. Select an AWS profile that can manage IAM roles in the test account. The stack grants the specified IAM role permission to assume the test role. It attaches no permissions policies to the test role because `GetCallerIdentity` needs none.

```sh
export AWS_PROFILE=your-admin-profile
export NOMOSS_AWS_TEST_TRUSTED_ROLE_ARN=arn:aws:iam::123456789012:role/teams/CredentialTester
yarn nomoss test-role diff --detailed
yarn nomoss test-role create
```

Add a shared profile that uses the role ARN printed by `create`. Its `source_profile` must resolve to the IAM role you put in the trust policy, and that principal must be allowed to call `sts:AssumeRole` on the test role.

```ini
[profile nomoss-credential-test]
region = us-east-1
source_profile = your-source-profile
role_arn = arn:aws:iam::123456789012:role/replace-with-arn-from-create
```

Run the identity check with the new profile. The account and role name in the returned STS assumed role ARN should match the IAM role you created. The session name follows the role name.

```sh
AWS_PROFILE=nomoss-credential-test yarn nomoss whoami
```

Use the original provisioning profile and state store to remove the role, even if verification failed. Check that the stack is empty and remove the temporary profile from your AWS configuration.

```sh
AWS_PROFILE=your-admin-profile yarn nomoss test-role delete
yarn nomoss test-role state list
```

<a id="test-aws-workflows"></a>

## AWS workflow tests

Set `NOMOSS_AWS_INTEGRATION_PROFILE` to your local AWS profile. Set `NOMOSS_AWS_INTEGRATION_REGION` to select a region; it defaults to `us-east-1`. To validate resources in AWS, supply live provider Layers and verify the resources through provider reads. Effect Vitest's it.live selects live test services, such as the clock. The Layers supplied to the test determine which provider it calls.

### Client verification

To validate the generated clients before you use them in a stack, set `NOMOSS_AWS_INTEGRATION_ACCOUNT` and `NOMOSS_AWS_INTEGRATION_ARN` to the account and caller ARN you expect STS to return. Set `NOMOSS_AWS_INTEGRATION_ROLE_NAME` and `NOMOSS_AWS_INTEGRATION_ROLE_ARN` to an existing role the profile can read. The IAM check also looks up a fresh name to verify that AWS reports an absent role. Run the two read-only checks from the repository root:

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/sdk/aws/awsServiceResources.integration.test.ts -t 'Generated AWS client validation'
```

Omit the name filter to include the SQS SDK case. Use the [tracing procedure](../operations/tracing.md) to inspect the identity and role checks in Jaeger.

To run the Route 53 SDK test, set `NOMOSS_AWS_INTEGRATION_PROFILE` and `NOMOSS_AWS_INTEGRATION_ACCOUNT` for the test account. The test checks the account in STS before it creates an undelegated `.test` hosted zone. It changes one TXT record and removes the zone when the test scope ends.

```sh
NOMOSS_LONG_INTEGRATION=1 yarn exec vitest run --config vitest.integration.config.ts tests/integration/aws/route53/sdk.integration.test.ts --tags-filter=long
```

### Stack deployment tests

Set `NOMOSS_AWS_INTEGRATION_ACCOUNT` to the account ID for your test profile. The [stack fixture](../../tests/support/awsResourceIntegrationFixture.ts) compares it with the account that STS reports before it creates resources. If cleanup fails, keep the saved stack state so you can retry removal.

Give each AWS case a unique resource name where AWS requires one. Include the initial deployment and subsequent changes to that object in the same case. In a rejection phase, specify both the diagnostic and which provider values must survive.

For a deployment that should leave the stack up to date, pass the declaration to `deploy` on the [stack fixture](../../tests/support/awsResourceIntegrationFixture.ts). It applies the stack, reconciles it with AWS and checks that the next plan has no changes. Compare the returned outputs across deployments and verify the application outcome separately.

Use `deployChange` with a provider read and the expected values before and after an update. The [Application Auto Scaling case](../../tests/integration/aws/applicationautoscaling/service.integration.test.ts) first checks that AWS has the scheduled action. It then removes the schedule from the stack and checks that the action disappeared. Checking only the final state would miss a failure to create the schedule.

Run the following command from the repository root. Replace the directory with a service directory or suite path to narrow the run. Use `-t` with a case name to select one resource.

```sh
NOMOSS_AWS_INTEGRATION_PROFILE=your-integration-profile yarn exec vitest run --config vitest.integration.config.ts tests/integration/aws/ --pool forks --reporter=verbose
```

The [Systems Manager maintenance test](../../tests/integration/aws/ssm/maintenanceWindow.integration.test.ts) requires the existing `AWSServiceRoleForAmazonSSM` role. The test checks the role with `iam:GetRole` before it registers the task. It schedules the window in the future and selects an empty fleet.

The [CloudWatch metric stream test](../../tests/integration/aws/cloudwatch/metricStream.integration.test.ts) creates its own Firehose delivery stream, two S3 buckets and two IAM roles. The test profile needs permission to create and pass those roles. Run this workflow with the [long tests](#provider-propagation-tests).

### CloudFront fixture for S3 content

Set `NOMOSS_AWS_INTEGRATION_PROFILE` and `NOMOSS_AWS_INTEGRATION_ACCOUNT` for the isolated integration account in `us-east-1`. Use a public hosted zone delegated to that account. Set `NOMOSS_AWS_INTEGRATION_DNS_NAME` to the delegated name and `NOMOSS_AWS_INTEGRATION_DNS_ZONE_ID` to its hosted zone ID.

To create the delegated zone, set `NOMOSS_AWS_INTEGRATION_DNS_PARENT_NAME`, `NOMOSS_AWS_INTEGRATION_DNS_PARENT_ZONE_ID`, `NOMOSS_AWS_INTEGRATION_DNS_PARENT_PROFILE`, and `NOMOSS_AWS_INTEGRATION_DNS_PARENT_ACCOUNT` for the parent zone. Run `node --import tsx tools/awsResources/integration/provisionAcmDnsIntegration.ts`. Nomoss creates the child zone in the integration account and writes its NS record in the parent account. The command prints the child zone name and ID for the test.

Run `node --import tsx tools/awsResources/integration/provisionCloudFrontIntegration.ts` to create the distribution through Nomoss. To adopt a disabled distribution that matches the fixture declaration, set `NOMOSS_AWS_INTEGRATION_CLOUDFRONT_DISTRIBUTION_ID` to that ID for setup and later tests. Keep `.nomoss/state` between runs. Subsequent setup runs return the saved distribution ID.

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/aws/cloudfront/distribution.integration.test.ts --pool forks
```

On the first run, Nomoss requests the ACM certificate and waits for CloudFront to deploy the origin configuration. Later runs reuse the distribution, certificate, bucket, and DNS alias. Each run uploads a fresh HTML object and reads it over HTTP and HTTPS at the delegated name. The test also checks that S3 denies direct access. It removes the object when it ends.

<a id="compare-sdk-speed-on-aws"></a>

## AWS SDK performance benchmarks

The [published comparison](../benchmarks/aws-sdk.md#bundle-size-and-startup) reports how much code each SDK loads and how long an application waits for a response. To repeat the comparison, build one client for each operation and time paired requests to the same AWS resources. The AWS SDK builds and live requests use `@aws-sdk/client-lambda` for `GetFunctionConfiguration`, `@aws-sdk/client-s3` for `HeadObject`, and `@aws-sdk/client-sts` for `GetCallerIdentity`.

Run `yarn exec vitest run tests/unit/aws/sdk/awsClientPerformance.test.ts --pool forks` from the repository root. It writes the minified size of one Node ESM build per SDK and operation to `.nomoss/aws-client-bundle-sizes.json`. A bundle includes the entry and files reachable through its imports, including credential code loaded on demand.

For live request timings, set `NOMOSS_AWS_INTEGRATION_PROFILE`, `NOMOSS_AWS_INTEGRATION_ACCOUNT`, and `NOMOSS_AWS_INTEGRATION_REGION`. Set `NOMOSS_AWS_BENCHMARK_BUCKET` and `NOMOSS_AWS_BENCHMARK_KEY` to an existing S3 object and `NOMOSS_AWS_BENCHMARK_FUNCTION` to an existing Lambda function in that region. The benchmark uses the same credential session for both SDKs.

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/sdk/aws/awsClientPerformance.integration.test.ts --pool forks
```

The first pair checks that both SDKs read the same target and warms up their connections. The benchmark alternates SDK order for the next 30 pairs and writes median and p95 request times to `.nomoss/aws-client-live-performance.json`.

After both benchmarks finish, start the report server from the repository root:

```sh
node --import tsx tools/awsResources/serveAwsPerformance.ts
```

Open the [local report](http://127.0.0.1:3005/) to compare bundle sizes and request times.

## Stripe workflow tests

The billing suites use a price replacement to test what happens to the portal and published application IDs. The [local fixtures](#shared-test-fixtures) can establish when to retain a saved record or secret. Use a live sandbox when the test needs Stripe to confirm which price the portal offers.

### Sandbox configuration

Supply `STRIPE_API_KEY` from your secret manager or shell environment. The suite accepts sandbox secret keys and sandbox restricted keys with the prefixes described in [Stripe's API key documentation](https://docs.stripe.com/keys). A restricted key must allow the provider operations exercised by the suite. Keep account identifiers, secret-manager locations, and credentials outside repository files. Run the suite explicitly in a trusted environment and keep provider credentials out of public pull-request jobs.

When AWS Secrets Manager holds the key, use the configured profile, region, secret identifier and JSON field for the test environment. Extract that field from `SecretString` and pass it as `STRIPE_API_KEY` to the test command. Use the AWS profile to authorize secret retrieval and the extracted Stripe key to authorize provider requests.

```sh
yarn test:integration:stripe
```

### Expected results

The [billing application tests](../../tests/integration/stripe/applications.integration.test.ts) check that each portal offer refers to the current price for its product. After a price replacement, compare the new price ID with the portal selection and the exported configuration. For a fractional price or a missing dependency, verify that Nomoss rejects the declaration and preserves the applied resources.

Live cases exercise the generated Coupon, TaxRate, and ShippingRate clients as well as the Customer, Product, and Price stack workflow. Their provider reads verify creation, updates, and removal against the service.

The billing export workflow reconciles provider resources and validates the published application file through production policies. It checks that a webhook's saved secret survives reconciliation when the provider omits that secret from its read response. Teardown removes the managed resources and the exported file.

### Cleanup after a sandbox run

Each run uses unique names and marks the objects it creates with an integration ID. If the run fails, cleanup destroys resources identified in saved state. It retains that state if teardown fails and removes the local state file after successful cleanup. If Nomoss cannot decode a creation response, the provider may have created an object whose ID was never saved. Locate that object by its integration metadata so you can remove it.

Cleanup deletes Stripe Customer objects, coupons, and webhooks and deactivates the other Stripe objects exercised by the suite. The workflows leave account settings and other resources unchanged and create no payments or subscriptions.

## Final validation

For implementation work, follow the [linting workflow](linting.md) to lint the files you changed and run the project compiler. For resource management, apply the [coverage criteria](#resource-management-coverage) before you run any behavior test. For other implementation work, run the smallest relevant behavior test.

For documentation changes, read the complete prose against the applicable contract and verify its links and examples. Biome, TypeScript, and Vitest are unnecessary for prose changes.

## Test and verification reports

For an automated test, give the suite or case, the command, and the result. Say whether it used fixtures or a live provider, and identify any new or changed case. Report an ad hoc SDK call as a manual check and name the operation and observed result. Keep that check separate from the automated test count. When existing tests pass, report the behavior those cases already cover.
