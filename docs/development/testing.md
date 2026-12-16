# Test Nomoss behavior

Nomoss tests exercise public service operations with the dependencies used by applications. Fixtures control external behavior through the services responsible for it, and assertions inspect the result promised to the caller. Effect Vitest runs that program and releases its scoped dependencies when the test or the group that owns them finishes.

## Where tests live

Place offline cases under `tests/unit/` in the directory for the service or domain they exercise. The default Vitest configuration selects that tree. A case can use several Nomoss services there when controlled inputs or provider responses establish the outcome.

Place cases that need AWS, Stripe, the macOS Keychain, or a checked-out provider reference under `tests/integration/`. The integration configuration selects files ending in `.integration.test.ts`. For example, AWS resource workflows live in `tests/integration/aws/` and SDK checks that call several AWS services live in `tests/integration/sdk/aws/`. Keep reusable fixtures in `tests/support/`.

## Run workflows that wait for provider propagation

The regular integration run omits cases tagged `long`, even when you select a service or file. Use that tag for workflows that wait several minutes for provider changes or teardown. CloudFront signing key rotation waits for the same distribution to serve and then reject signed requests. The tagged Route 53 workflows wait for record changes to reach the name servers. The Application Load Balancer workflow waits for provisioning and for EC2 to release the subnets after deletion. The Lambda alias rollback and the check that reads the preconfigured CloudFront site remain in the regular run.

```sh
NOMOSS_LONG_INTEGRATION=1 yarn exec vitest run --config vitest.integration.config.ts --pool forks --tags-filter=long
```

To run a single service's long cases, put its integration directory before `--tags-filter=long`. To inspect the selected cases without running them, replace `run` with `list --no-static-parse`. That mode loads the test registrations so Vitest can apply the options passed through Effect Vitest's `it.live`.

## Choose evidence for the required behavior

Choose an observation that proves the result claimed by the test. For example, a claim that apply saved a resource needs a read of that saved value after the public apply operation completes. A claim about dependency order needs an observation that the dependent operation proceeds after its prerequisite completes. The test label and assertions should describe that same result so a failure identifies which promised behavior is absent.

A service test belongs in a file named after the service with the suffix .test.ts. Its describe block groups a capability, and each test label names that capability and explains its outcome under the relevant initial condition or trigger. Put the scenario and any conditions on elapsed time in that sentence and the test body so the name identifies what failed under those conditions.

The required result determines which operation a test exercises. A pure domain rule can be checked with input values and its result or failure. Provider translation needs a response passed through the production provider service, followed by an assertion about the observation or failure it returns. Reconciliation needs controlled provider observations and a check of saved state. An apply workflow needs the production service call so assertions can follow provider actions in dependency order, read saved lifecycle transitions, and verify resource cleanup.

For resource management changes, [decide whether testing is necessary](#choose-resource-management-coverage) before selecting a suite.

A regression test must fail for a realistic defect in the production operation and pass when that operation delivers the required result. Assertions that observe that result must remain valid after an internal refactor. Library documentation provides evidence for library guarantees, so new tests are needed when the unresolved question concerns Nomoss behavior.

Assertions about a private representation or a sequence of implementation steps can reject an equivalent implementation after a refactor. Such tests are prohibited because the required result for callers remains the same. Check that result through the production API. Changes to a production API or data passed through application Layers need an application consumer's requirement. Access for a test alone does not justify them.

When a complete generated artifact establishes the required result, capture it through the production generator in a snapshot test. The output must be deterministic so a changed snapshot identifies a change to the code its consumers receive. Review that generated contract and its behavior before you accept new expectations.

## What each test proves

Name the operation under test and the result a caller can observe. The operation determines what the test covers. A fixture can reproduce a known provider response, while a live run shows how the operation behaves with the provider in that environment.

### SDK tests

Call the public SDK method that an application imports. Check the result or error the caller receives. Check the request when the requirement depends on the parameters sent to the provider or the identity that signs it. The [SQS SDK integration test](../../tests/integration/sdk/aws/awsServiceResources.integration.test.ts#L475) covers queue creation, a visibility change, and removal through calls to the generated client.

### CLI tests

Run the public command with the arguments an operator uses. Check how the command interprets the arguments and what it reports on success or failure. To verify exit codes or interruption, launch the executable and observe the process. For live progress, compare the displayed timing with elapsed time and verify that updates stop when the command ends. The [CLI contract](../application/cli-workflow.md) specifies what the operator should see.

### Resource management tests

For a stack workflow, declare a resource and run the lifecycle operation through the public stack API. Read the provider to confirm the change and inspect saved state to verify what Nomoss records about the resource. For an update that preserves identity, read the resource using its original ID. For teardown, verify that the owned resource and its saved record are gone. Include independently owned resources in the assertions when the scenario requires them to survive. The [S3 resource test](../../tests/integration/aws/s3/bucket.integration.test.ts#L180) applies a bucket declaration and updates it before destroying the stack.

#### Choose resource management coverage

For routine, low-level resource management changes, you **must not** add, extend or rerun unit or integration tests. This rule also covers running a broader suite to exercise the change. Review the code, run scoped lint and the project type check, then stop.

A change is routine when it follows an established lifecycle and existing evidence accounts for the result a caller will see. For example, a new declaration can use the same identity and ownership rules as other resources. Verify its generated mapping against the provider contract. The shared lifecycle tests already cover those rules.

For other resource management changes, identify a specific regression, the result a caller would observe and what existing evidence leaves uncertain. If there is no such gap, stop.

When a gap exists, run the smallest existing case that can resolve it. Add a case only if existing coverage misses that outcome. For example, the [IAM policy tests](../../tests/unit/aws/iam/inlinePolicy.test.ts) exercise how teardown handles a policy changed outside the stack. The fixture supplies the external change. Nomoss decides whether to remove the policy and its ownership record.

Use an integration test only when the unresolved outcome depends on the provider. For example, an SNS subscription can exist while its queue policy prevents delivery. Sending a message through the deployed subscription establishes whether it reaches the queue. Run [long workflows](#run-workflows-that-wait-for-provider-propagation) on demand when the question requires them.

### Nomoss runtime tests

Use the stack or state API to exercise behavior Nomoss owns across providers, such as dependency order, state persistence, or recovery after interruption. Give the runtime controlled provider results and check the resulting plan, saved state, or next operation. The [planner tests](../../tests/unit/core/stack/resourcePlanner.test.ts) and [stack lifecycle tests](../../tests/unit/core/stack/resourceStackLifecycle.test.ts) cover these contracts.

### Generator tests

Run the production generator on a known source and verify the public declaration, schema, or operation contract it emits. Record that result as generation coverage. Use an SDK test when the requirement includes executing the generated operation.

## Report test and verification results

For an automated test, give the suite or case, the command, and the result. Say whether it used fixtures or a live provider, and identify any new or changed case. Report an ad hoc SDK call as a manual check and name the operation and observed result. Keep that check separate from the automated test count. When existing tests pass, report the behavior those cases already cover.

## Structure resource management tests

Group resource management cases by the application workflow they exercise.

Give each independent outcome its own case. Keep successive actions together when a later action needs the identity saved by an earlier one. Each case owns its stack name, provider objects, and cleanup so Vitest can run resource files in parallel.

Exercise the resource relationships the application relies on. If an update or removal affects one part of the workflow, read the provider state to check the intended change and confirm that unrelated state survives. Use a provider authorization check when the requirement concerns effective permissions.

To verify a managed integration, create the resources and their supporting policies through the stack. Then exercise the application path they provide. For example, invoke the route after removing a Lambda environment variable and check that the function's response reflects the removal. A provider configuration read alone cannot establish what the application observes while the change propagates.

For the AWS suites, select the integration account and region as described in [Test AWS workflows](#test-aws-workflows). Run `yarn exec vitest run --config vitest.integration.config.ts tests/integration/aws/ --pool forks`. Use the path of a suite or service directory to limit the run.

Put the application declaration in a named fixture when its properties would obscure the workflow. Supply stable configuration there and let the case specify the change an application author makes.

Write the body in the order the application experiences the change. Establish the starting condition, call the public stack operation, then inspect the promised outcome. Separate these steps with blank lines. For an update that must preserve identity, retain the identity from the first apply and use it to read the changed resource. For an unsuccessful update, check what remains active and which operation the stack permits next.

## Check generated metadata

Run the catalog and resource input tests to check contracts generated from small OpenAPI documents through production services. These cases verify which fields source references and composed schemas make required, and which relationship alternatives and parameter types the contracts accept. They also check generated names, which data the contracts retain, and which inputs pass native Effect schemas. Their inputs are part of the tests, so they require neither a source checkout nor provider credentials.

```sh
yarn exec vitest run tests/unit/codegen/resourceCatalogs.test.ts tests/unit/stripe/stripeClientGenerator.test.ts --pool forks
```

To check AWS Queue output metadata against the CloudFormation Registry document, prepare the local reference checkout described in the [native AWS generation guide](../../tools/awsServiceResources/README.md). This test reads the local reference and requires no provider credentials.

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/codegen/resourceCatalogs.integration.test.ts --pool forks
```

After an intentional mapping change, run the same command with --update and review tests/integration/codegen/__snapshots__/resourceCatalogs.integration.test.ts.snap. Regenerate the affected declarations. If the mapping changes which identity the provider accepts on a subsequent read, run the integration case that reads the resource by its saved identity.

## Supply test dependencies through shared fixtures

A reusable fixture connects the production models and provider services needed to call a public operation, then supplies controlled data and external behavior for that call. Scenarios shared by tests of the same service belong with that service's domain. Reusable test Layers belong beside their live Layers with a TestLayer suffix. A single-use input can remain in its test.

Fixtures control external behavior while the production contracts continue to validate it. Use production ResourceStateStore with KeyValueStore.layerMemory in resource state tests so saved values pass through actual serialization and lifecycle transitions. HTTP fixtures capture native requests and return native responses through the generated provider request and response contracts.

Provide one Layer graph for each test group so operations within a constructed graph share the same stateful services. Layer.provide supplies a Layer's internal dependencies, and Layer.provideMerge also exposes those services to the test when assertions need to call them. Compose the graph with all required services available before a dependent Layer is constructed.

## Coordinate asynchronous work in Effect tests

The program returned to it.effect owns the work that the test needs to complete and the assertions about its result. Keep them in one terminating Effect.gen expression or declarative pipeline so the test runner waits for that work. For an expected tagged failure, use Effect failure combinators to obtain the error as a value that an assertion can inspect.

An asynchronous assertion needs evidence that the operation reached the state under examination. Coordinate that work with deterministic signals and the test clock, then observe completion and cleanup through the public operation. Direct fiber control is appropriate when the behavior under test is interruption or the lifetime of a shared fiber.

Run integration files with vitest.integration.config.ts because vitest.config.ts excludes them. The macOS Keychain test also requires that configuration. Its cleanup must remove the test credential and state file when the test scope ends.

## Compare SDK speed on AWS

The benchmarks compare Nomoss with the AWS SDK for JavaScript v3 on the same operations. The AWS SDK builds and live requests use `@aws-sdk/client-lambda` for `GetFunctionConfiguration`, `@aws-sdk/client-s3` for `HeadObject`, and `@aws-sdk/client-sts` for `GetCallerIdentity`.

Run `yarn exec vitest run tests/unit/aws/sdk/awsClientPerformance.test.ts --pool forks` from the repository root. It writes the minified size of one Node ESM build per SDK and operation to `.nomoss/aws-client-bundle-sizes.json`. A bundle includes the entry and files reachable through its imports, including credential code loaded on demand.

For live request timings, set `NOMOSS_AWS_INTEGRATION_PROFILE`, `NOMOSS_AWS_INTEGRATION_ACCOUNT`, and `NOMOSS_AWS_INTEGRATION_REGION`. Set `NOMOSS_AWS_BENCHMARK_BUCKET` and `NOMOSS_AWS_BENCHMARK_KEY` to an existing S3 object and `NOMOSS_AWS_BENCHMARK_FUNCTION` to an existing Lambda function in that region. The benchmark uses the same credential session for both SDKs.

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/sdk/aws/awsClientPerformance.integration.test.ts --pool forks
```

The first pair checks that both SDKs read the same target and warms up their connections. The benchmark alternates SDK order for the next 30 pairs and writes median and p95 request times to `.nomoss/aws-client-live-performance.json`. Start the [local report server](../../tools/README.md) and open the [benchmark report](http://127.0.0.1:3005/) to compare both measurements.

## Test AWS workflows

Give each native AWS case a name, a declaration that uses a unique name where AWS requires one, and the values AWS should report after creation. Use the saved identity to verify the resource in AWS. Teardown must remove both the AWS resource and its saved record. Use Vitest's `-t` option with the case name to select one resource.

For an in-place change, add the revised declaration and the expected provider values to the same case. Each phase reads the resource from saved state and verifies that its identity stayed the same. A rejection phase specifies the diagnostic and the provider values that must remain after the failed apply.

Set `NOMOSS_AWS_INTEGRATION_PROFILE` to your local AWS profile. Set `NOMOSS_AWS_INTEGRATION_REGION` to select a region; it defaults to `us-east-1`.

To validate the generated clients before using them in a stack, set `NOMOSS_AWS_INTEGRATION_ACCOUNT` and `NOMOSS_AWS_INTEGRATION_ARN` to the account and caller ARN you expect STS to return. Set `NOMOSS_AWS_INTEGRATION_ROLE_NAME` and `NOMOSS_AWS_INTEGRATION_ROLE_ARN` to an existing role the profile can read. The IAM check also looks up a fresh name to verify that AWS reports an absent role. Run the two read-only checks from the repository root:

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/sdk/aws/awsServiceResources.integration.test.ts -t 'Generated AWS client validation'
```

Omit the name filter to include the SQS SDK case. Use the [tracing procedure](../operations/observability-sop.md) to inspect the identity and role checks in Jaeger.

To run the Route 53 SDK test, set `NOMOSS_AWS_INTEGRATION_PROFILE` and `NOMOSS_AWS_INTEGRATION_ACCOUNT` for the test account. The test checks the account in STS before creating an undelegated `.test` hosted zone. It changes one TXT record and removes the zone when the test scope ends.

```sh
NOMOSS_LONG_INTEGRATION=1 yarn exec vitest run --config vitest.integration.config.ts tests/integration/aws/route53/sdk.integration.test.ts --tags-filter=long
```

```sh
NOMOSS_AWS_INTEGRATION_PROFILE=your-integration-profile yarn exec vitest run --config vitest.integration.config.ts tests/integration/aws/ --pool forks --reporter=verbose
```

Before you request credentials on a workstation already configured for integration tests, check `~/.codex/memories/nomoss-integration.md` for the selected AWS profile and Stripe secret reference.

To validate resources in AWS, supply live provider Layers and verify the resources through provider reads. Effect Vitest's it.live selects live test services, such as the clock. The Layers supplied to the test determine which provider it calls.

### Serve S3 content through the CloudFront fixture

Set `NOMOSS_AWS_INTEGRATION_PROFILE` and `NOMOSS_AWS_INTEGRATION_ACCOUNT` for the isolated integration account in `us-east-1`. Use a public hosted zone delegated to that account. Set `NOMOSS_AWS_INTEGRATION_DNS_NAME` to the delegated name and `NOMOSS_AWS_INTEGRATION_DNS_ZONE_ID` to its hosted zone ID.

To create the delegated zone, set `NOMOSS_AWS_INTEGRATION_DNS_PARENT_NAME`, `NOMOSS_AWS_INTEGRATION_DNS_PARENT_ZONE_ID`, `NOMOSS_AWS_INTEGRATION_DNS_PARENT_PROFILE`, and `NOMOSS_AWS_INTEGRATION_DNS_PARENT_ACCOUNT` for the parent zone. Run `node --import tsx tools/awsResources/integration/provisionAcmDnsIntegration.ts`. Nomoss creates the child zone in the integration account and writes its NS record in the parent account. The command prints the child zone name and ID for the test.

Run `node --import tsx tools/awsResources/integration/provisionCloudFrontIntegration.ts` to create the distribution through Nomoss. To adopt a disabled distribution that matches the fixture declaration, set `NOMOSS_AWS_INTEGRATION_CLOUDFRONT_DISTRIBUTION_ID` to that ID for setup and later tests. Keep `.nomoss/state` between runs. Subsequent setup runs return the saved distribution ID.

```sh
yarn exec vitest run --config vitest.integration.config.ts tests/integration/aws/cloudfront/distribution.integration.test.ts --pool forks
```

On the first run, Nomoss requests the ACM certificate and waits for CloudFront to deploy the origin configuration. Later runs reuse the distribution, certificate, bucket, and DNS alias. Each run uploads a fresh HTML object and reads it over HTTP and HTTPS at the delegated name. The test also checks that S3 denies direct access. It removes the object when it ends.

## Test Stripe workflows

The live Stripe suite exercises three billing applications to check resource updates and their application outputs. One has a single offer, and another exports three offers and a webhook. When a price amount changes, the suite follows the replacement price ID into the dependent portal configuration and exported application IDs.

The application cases also submit fractional price amounts and absent dependencies to verify rejection before saved resources change. Check saved state after those failures to establish that the rejected declaration left managed resources intact.

Live cases exercise the generated Coupon, TaxRate, and ShippingRate clients as well as the Customer, Product, and Price stack workflow. Their provider reads verify creation, updates, and removal against the service.

The billing export workflow reconciles provider resources and validates the published application file through production policies. It checks that a webhook's saved secret survives reconciliation when the provider omits that secret from its read response. Teardown removes the managed resources and the exported file.

Focused fixture tests check which provider observations justify a saved-state change. Reconciliation removes a saved resource after a 404 because the provider has confirmed absence. It preserves the resource after a denied read because absence remains unconfirmed. If a webhook response omits its secret, reconciliation preserves the saved secret for signature verification.

Supply STRIPE_API_KEY from your secret manager or shell environment. The suite accepts sandbox secret keys and sandbox restricted keys with the prefixes described in [Stripe's API key documentation](https://docs.stripe.com/keys). A restricted key must allow the provider operations exercised by the suite. Keep account identifiers, secret-manager locations, and credentials outside repository files. Run the suite explicitly in a trusted environment and keep provider credentials out of public pull-request jobs.

When AWS Secrets Manager holds the key, use the profile, region, secret identifier, and JSON field recorded in the workstation note. Extract that field from SecretString and pass it as STRIPE_API_KEY to the test command. Use the AWS profile to authorize secret retrieval and the extracted Stripe key to authorize provider requests.

```sh
yarn test:integration:stripe
```

Each run uses unique names and marks the objects it creates with an integration ID. If the run fails, cleanup destroys resources identified in saved state. It retains that state if teardown fails and removes the local state file after successful cleanup. If Nomoss cannot decode a creation response, the provider may have created an object whose ID was never saved. Locate that object by its integration metadata so you can remove it.

Cleanup deletes Stripe Customer objects, coupons, and webhooks and deactivates the other Stripe objects exercised by the suite. The workflows leave account settings and other resources unchanged and create no payments or subscriptions.

## Check the completed change

For implementation work, follow the [linting workflow](linting.md) to lint the files you changed and run the project compiler. For resource management, apply the [coverage criteria](#choose-resource-management-coverage) before running any behavior test. For other implementation work, run the smallest relevant behavior test.

For documentation changes, read the complete prose against the applicable contract and verify its links and examples. Biome, TypeScript, and Vitest are unnecessary for prose changes.
